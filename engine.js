var Jd=0,Ph=1,Xd=2;var js=1,Zd=2,oo=3,Tn=0,en=1,Ae=2,$s=0,ao=1,Oh=2,Gh=3,kh=4,co=5;var tr=100,jd=101,$d=102,tp=103,Ql=104,ep=200,Fa=201,np=202,ip=203,La=204,Na=205,sp=206,rp=207,op=208,ap=209,cp=210,lp=211,Ap=212,hp=213,up=214,tl=0,el=1,nl=2,Vr=3,il=4,sl=5,rl=6,ol=7,Ua=0,fp=1,dp=2,_i=0,zh=1,Hh=2,Vh=3,Kh=4,Yh=5,Wh=6,qh=7;var Jh=300,Ei=301,Is=302,Pa=303,Oa=304,ze=1e3,ni=1001,al=1002,Fe=1003,lo=1004;var Xh=1005;var de=1006,pp=1007;var Ue=1008;var oe=1009,Zh=1010,jh=1011,Ji=1012,Fl=1013,oi=1014,Je=1015,nn=1016,Ll=1017,Nl=1018,er=1020,Ao=35902,ho=35899,$h=1021,nr=1022,sn=1023,mi=1026,vi=1027,Ke=1028,Ul=1029,un=1030,Pl=1031;var Ol=1033,xs=33776,Xi=33777,Ga=33778,Zi=33779,uo=35840,Gl=35841,Cs=35842,ir=35843,fo=36196,sr=37492,rr=37496,po=37488,go=37489,or=37490,mo=37491,ji=37808,kl=37809,zl=37810,Hl=37811,ys=37812,Vl=37813,Kl=37814,Yl=37815,Wl=37816,ql=37817,Jl=37818,Xl=37819,Zl=37820,jl=37821,_s=36492,$l=36494,Io=36495,xo=36283,Co=36284,ar=36285,yo=36286;var ha=2300,cl=2301,jc=2302,wh=2303,bh=2400,Th=2401,Rh=2402;var gp=3200,tu=3201;var _o=0,mp=1,Yn="",xe="srgb",Hs="srgb-linear",Kr="linear",be="srgb";var $c=7680;var Ip=519,xp=512,Cp=513,yp=514,eu=515,_p=516,Ep=517,nu=518,iu=519,su=35044,He=35048;var ru="300 es",Gn=2e3,Yr=2001;function Nx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ux={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ux.Float16Array=Float16Array);function Px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vp(){let n=Wr("canvas");return n.style.display="block",n}var Ad={},qr=null;function ua(...n){let t="THREE."+n.shift();qr?qr("log",t,...n):console.log(t,...n)}function Mp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=Mp(n);let t="THREE."+n.shift();if(qr)qr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=Mp(n);let t="THREE."+n.shift();if(qr)qr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function kn(...n){let t=n.join(" ");t in Ad||(Ad[t]=!0,te(...n))}function Bp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sp={[tl]:tl,[nl]:rl,[il]:il,[Vr]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:Vr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,aa=Math.PI/180,Jr=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function ou(n,t){return(n%t+t)%t}function Ox(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gx(n,t,e){return n!==t?(e-n)/(t-n):0}function ca(n,t,e){return(1-e)*n+e*t}function kx(n,t,e,i){return ca(n,t,1-Math.exp(-e*i))}function zx(n,t=1){return t-Math.abs(ou(n,t*2)-t)}function Hx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Kx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Yx(n,t){return n+Math.random()*(t-n)}function Wx(n){return n*(.5-Math.random())}function qx(n){n!==void 0&&(hd=n);let t=hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jx(n){return n*aa}function Xx(n){return n*Jr}function Zx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ka(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $x(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),A=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*A,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*A,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*A,a*l);break;case"XZX":n.set(a*A,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*A,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*A,a*l);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tA(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var fn={DEG2RAD:aa,RAD2DEG:Jr,generateUUID:Es,clamp:ge,euclideanModulo:ou,mapLinear:Ox,inverseLerp:Gx,lerp:ca,damp:kx,pingpong:zx,smoothstep:Hx,smootherstep:Vx,randInt:Kx,randFloat:Yx,randFloatSpread:Wx,seededRandom:qx,degToRad:Jx,radToDeg:Xx,isPowerOfTwo:Zx,ceilPowerOfTwo:jx,floorPowerOfTwo:ka,setQuaternionFromProperEuler:$x,normalize:cu,denormalize:au},Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],A=i[s+2],h=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||c!==u||l!==f||A!==p){let g=c*u+l*f+A*p+h*m;g<0&&(u=-u,f=-f,p=-p,m=-m,g=-g);let d=1-a;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);d=Math.sin(d*x)/y,a=Math.sin(a*x)/y,c=c*d+u*a,l=l*d+f*a,A=A*d+p*a,h=h*d+m*a}else{c=c*d+u*a,l=l*d+f*a,A=A*d+p*a,h=h*d+m*a;let x=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=x,l*=x,A*=x,h*=x}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],A=i[s+3],h=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+A*h+c*f-l*u,t[e+1]=c*p+A*u+l*h-a*f,t[e+2]=l*p+A*f+a*u-c*h,t[e+3]=A*p-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),A=a(s/2),h=a(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*A*h+l*f*p,this._y=l*f*h-u*A*p,this._z=l*A*p+u*f*h,this._w=l*A*h-u*f*p;break;case"YXZ":this._x=u*A*h+l*f*p,this._y=l*f*h-u*A*p,this._z=l*A*p-u*f*h,this._w=l*A*h+u*f*p;break;case"ZXY":this._x=u*A*h-l*f*p,this._y=l*f*h+u*A*p,this._z=l*A*p+u*f*h,this._w=l*A*h-u*f*p;break;case"ZYX":this._x=u*A*h-l*f*p,this._y=l*f*h+u*A*p,this._z=l*A*p-u*f*h,this._w=l*A*h+u*f*p;break;case"YZX":this._x=u*A*h+l*f*p,this._y=l*f*h+u*A*p,this._z=l*A*p-u*f*h,this._w=l*A*h-u*f*p;break;case"XZY":this._x=u*A*h-l*f*p,this._y=l*f*h-u*A*p,this._z=l*A*p+u*f*h,this._w=l*A*h+u*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],h=e[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(A-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=i*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-i*l,this._z=r*A+o*l+i*c-s*a,this._w=o*A-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),A=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*A,this.y=i+c*A+a*l-r*h,this.z=s+c*h+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new U,ud=new ye,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=i,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],A=i[4],h=i[7],u=i[2],f=i[5],p=i[8],m=s[0],g=s[3],d=s[6],x=s[1],y=s[4],C=s[7],_=s[2],E=s[5],I=s[8];return r[0]=o*m+a*x+c*_,r[3]=o*g+a*y+c*E,r[6]=o*d+a*C+c*I,r[1]=l*m+A*x+h*_,r[4]=l*g+A*y+h*E,r[7]=l*d+A*C+h*I,r[2]=u*m+f*x+p*_,r[5]=u*g+f*y+p*E,r[8]=u*d+f*C+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-i*r*A+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=A*o-a*l,u=a*c-A*r,f=l*r-o*c,p=e*h+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*l-A*i)*m,t[2]=(a*i-s*o)*m,t[3]=u*m,t[4]=(A*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sh=new ne,fd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tC(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:i,transfer:be,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),n}var Ie=tC();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Sr===void 0&&(Sr=Wr("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eC=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eC++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rh(s[o].image)):r.push(rh(s[o]))}else r=rh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var nC=0,oh=new U,Ye=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,r=de,o=Ue,a=sn,c=oe,l=n.DEFAULT_ANISOTROPY,A=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nC++}),this.uuid=Es(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Jh;Ye.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],u=c[1],f=c[5],p=c[9],m=c[2],g=c[6],d=c[10];if(Math.abs(A-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,C=(f+1)/2,_=(d+1)/2,E=(A+u)/4,I=(h+m)/4,v=(p+g)/4;return y>C&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=I/i):C>_?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=E/s,r=v/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=I/r,s=v/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(u-A)*(u-A));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-m)/x,this.z=(u-A)/x,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fa=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xr=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,A,h,u,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,A,h,u,f,p,m,g)}set(t,e,i,s,r,o,a,c,l,A,h,u,f,p,m,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=A,d[10]=h,d[14]=u,d[3]=f,d[7]=p,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*A,f=o*h,p=a*A,m=a*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=f+p*l,e[5]=u-m*l,e[9]=-a*c,e[2]=m-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*A,f=c*h,p=l*A,m=l*h;e[0]=u+m*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*A,e[9]=-a,e[2]=f*a-p,e[6]=m+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*A,f=c*h,p=l*A,m=l*h;e[0]=u-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*A,e[9]=m-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*A,f=o*h,p=a*A,m=a*h;e[0]=c*A,e[4]=p*l-f,e[8]=u*l+m,e[1]=c*h,e[5]=m*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,m=a*l;e[0]=c*A,e[4]=m-u*h,e[8]=p*h+f,e[1]=h,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=f*h+p,e[10]=u-m*h}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,m=a*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=u*h+m,e[5]=o*A,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*A,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iC,t,sC)}lookAt(t,e,i){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ls.crossVectors(i,Qn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ls.crossVectors(i,Qn)),ls.normalize(),vc.crossVectors(Qn,ls),s[0]=ls.x,s[4]=vc.x,s[8]=Qn.x,s[1]=ls.y,s[5]=vc.y,s[9]=Qn.y,s[2]=ls.z,s[6]=vc.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],A=i[1],h=i[5],u=i[9],f=i[13],p=i[2],m=i[6],g=i[10],d=i[14],x=i[3],y=i[7],C=i[11],_=i[15],E=s[0],I=s[4],v=s[8],B=s[12],M=s[1],S=s[5],b=s[9],w=s[13],D=s[2],L=s[6],N=s[10],F=s[14],G=s[3],k=s[7],P=s[11],K=s[15];return r[0]=o*E+a*M+c*D+l*G,r[4]=o*I+a*S+c*L+l*k,r[8]=o*v+a*b+c*N+l*P,r[12]=o*B+a*w+c*F+l*K,r[1]=A*E+h*M+u*D+f*G,r[5]=A*I+h*S+u*L+f*k,r[9]=A*v+h*b+u*N+f*P,r[13]=A*B+h*w+u*F+f*K,r[2]=p*E+m*M+g*D+d*G,r[6]=p*I+m*S+g*L+d*k,r[10]=p*v+m*b+g*N+d*P,r[14]=p*B+m*w+g*F+d*K,r[3]=x*E+y*M+C*D+_*G,r[7]=x*I+y*S+C*L+_*k,r[11]=x*v+y*b+C*N+_*P,r[15]=x*B+y*w+C*F+_*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],h=t[6],u=t[10],f=t[14],p=t[3],m=t[7],g=t[11],d=t[15],x=c*f-l*u,y=a*f-l*h,C=a*u-c*h,_=o*f-l*A,E=o*u-c*A,I=o*h-a*A;return e*(m*x-g*y+d*C)-i*(p*x-g*_+d*E)+s*(p*y-m*_+d*I)-r*(p*C-m*E+g*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-i*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=t[9],u=t[10],f=t[11],p=t[12],m=t[13],g=t[14],d=t[15],x=e*a-i*o,y=e*c-s*o,C=e*l-r*o,_=i*c-s*a,E=i*l-r*a,I=s*l-r*c,v=A*m-h*p,B=A*g-u*p,M=A*d-f*p,S=h*g-u*m,b=h*d-f*m,w=u*d-f*g,D=x*w-y*b+C*S+_*M-E*B+I*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*w-c*b+l*S)*L,t[1]=(s*b-i*w-r*S)*L,t[2]=(m*I-g*E+d*_)*L,t[3]=(u*E-h*I-f*_)*L,t[4]=(c*M-o*w-l*B)*L,t[5]=(e*w-s*M+r*B)*L,t[6]=(g*C-p*I-d*y)*L,t[7]=(A*I-u*C+f*y)*L,t[8]=(o*b-a*M+l*v)*L,t[9]=(i*M-e*b-r*v)*L,t[10]=(p*E-m*C+d*x)*L,t[11]=(h*C-A*E-f*x)*L,t[12]=(a*B-o*S-c*v)*L,t[13]=(e*S-i*B+s*v)*L,t[14]=(m*y-p*_-g*x)*L,t[15]=(A*_-h*y+u*x)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+i,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,h=a+a,u=r*l,f=r*A,p=r*h,m=o*A,g=o*h,d=a*h,x=c*l,y=c*A,C=c*h,_=i.x,E=i.y,I=i.z;return s[0]=(1-(m+d))*_,s[1]=(f+C)*_,s[2]=(p-y)*_,s[3]=0,s[4]=(f-C)*E,s[5]=(1-(u+d))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(p+y)*I,s[9]=(g-x)*I,s[10]=(1-(u+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),c=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let l=1/o,A=1/a,h=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=A,Zn.elements[5]*=A,Zn.elements[6]*=A,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,e.setFromRotationMatrix(Zn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Gn,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Yr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gn,c=!1){let l=this.elements,A=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===Gn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Yr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},wr=new U,Zn=new le,iC=new U(0,0,0),sC=new U(1,1,1),ls=new U,vc=new U,Qn=new U,pd=new le,gd=new ye,hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rC=0,md=new U,br=new ye,Ni=new le,Mc=new U,ea=new U,oC=new U,aC=new ye,Id=new U(1,0,0),xd=new U(0,1,0),Cd=new U(0,0,1),yd={type:"added"},cC={type:"removed"},Tr={type:"childadded",child:null},ah={type:"childremoved",child:null},ch=!0,lh=!0,pn=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rC++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new hn,i=new ye,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ne}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=ch,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mc.copy(t):Mc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ea,Mc,this.up):Ni.lookAt(Mc,ea,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Ni),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cC),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,oC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,aC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),A.length>0&&(i.images=A),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=t}};pn.DEFAULT_UP=new U(0,1,0);var zn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lC={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),d=this._getHandJoint(l,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=A.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lC)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=ou(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=xe){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let i=wp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Ie.workingToColorSpace(xn.copy(this),t),Math.round(ge(xn.r*255,0,255))*65536+Math.round(ge(xn.g*255,0,255))*256+Math.round(ge(xn.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=A<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=xe){Ie.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Ps),jn.s===0&&(jn.h=Ps.h),Ps.s===0&&(Ps.h=jn.h);let i=ca(jn.h,Ps.h,e),s=ca(jn.s,Ps.s,e),r=ca(jn.l,Ps.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Mt;Mt.NAMES=wp;var da=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new U,Ui=new U,hh=new U,Pi=new U,Rr=new U,Dr=new U,_d=new U,uh=new U,fh=new U,dh=new U,ph=new Le,gh=new Le,mh=new Le,pa=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Ui.subVectors(i,e),hh.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ui),c=$n.dot(hh),l=Ui.dot(Ui),A=Ui.dot(hh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*A)*u,p=(o*A-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ph.setScalar(0),gh.setScalar(0),mh.setScalar(0),ph.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Ui.subVectors(t,e),$n.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),$n.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,i),Dr.subVectors(r,i),uh.subVectors(t,i);let c=Rr.dot(uh),l=Dr.dot(uh);if(c<=0&&l<=0)return e.copy(i);fh.subVectors(t,s);let A=Rr.dot(fh),h=Dr.dot(fh);if(A>=0&&h<=A)return e.copy(s);let u=c*h-A*l;if(u<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(i).addScaledVector(Rr,o);dh.subVectors(t,r);let f=Rr.dot(dh),p=Dr.dot(dh);if(p>=0&&f<=p)return e.copy(r);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Dr,a);let g=A*p-f*h;if(g<=0&&h-A>=0&&f-p>=0)return _d.subVectors(r,s),a=(h-A)/(h-A+(f-p)),e.copy(s).addScaledVector(_d,a);let d=1/(g+m+u);return o=m*d,a=u*d,e.copy(i).addScaledVector(Rr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bc.copy(i.boundingBox)),Bc.applyMatrix4(t.matrixWorld),this.union(Bc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),Sc.subVectors(this.max,na),Qr.subVectors(t.a,na),Fr.subVectors(t.b,na),Lr.subVectors(t.c,na),!Ih(AC,Qr,Fr,Lr,Sc)))return!1;As.subVectors(Fr,Qr),hs.subVectors(Lr,Fr),Os.subVectors(Qr,Lr);let e=[0,-As.z,As.y,0,-hs.z,hs.y,0,-Os.z,Os.y,As.z,0,-As.x,hs.z,0,-hs.x,Os.z,0,-Os.x,-As.y,As.x,0,-hs.y,hs.x,0,-Os.y,Os.x,0];return Ih(e,Qr,Fr,Lr,Sc)?(wc.crossVectors(As,hs),e=[wc.x,wc.y,wc.z],Ih(e,Qr,Fr,Lr,Sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,Bc=new xi,Qr=new U,Fr=new U,Lr=new U,As=new U,hs=new U,Os=new U,na=new U,Sc=new U,wc=new U,Gs=new U,AC=[1,0,0,0,1,0,0,0,1];function Ih(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),A=i.dot(Gs);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var Xe=new U,bc=new Rt,hC=0,Gt=class extends Ii{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?tA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bc.fromBufferAttribute(this,e),bc.applyMatrix3(t),this.setXY(e,bc.x,bc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.array)}},ga=class extends Gt{constructor(t,e,i){super(new Int8Array(t),e,i)}},ma=class extends Gt{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var fs=class extends Gt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends Gt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gt=class extends Gt{constructor(t,e,i){super(new Float32Array(t),e,i)}},uC=new xi,ia=new U,xh=new U,ii=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):uC.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(xh)),this.expandByPoint(ia.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fC=0,On=new le,Ch=new pn,Nr=new U,Fn=new xi,sa=new xi,pi=new U,Tc=new U,Rc=new U,Ft=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fC++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nx(t)?$r:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Ch.lookAt(t),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tc.addVectors(this.boundingBox.min,Fn.min),Rc.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Tc),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Tc.addVectors(Fn.min,sa.min),Rc.addVectors(Fn.max,sa.max),Fn.expandByPoint(Tc),Fn.expandByPoint(Rc)):(Fn.expandByPoint(sa.min),Fn.expandByPoint(sa.max))}Fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)pi.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(t,l),pi.add(Nr)),s=Math.max(s,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let B=0;B<i.count;B++)a[B]=new U,c[B]=new U;let A=new U,h=new U,u=new U,f=new Rt,p=new Rt,m=new Rt,g=new U,d=new U;function x(B,M,S){l[B]=l[M]=l[S]=1,A.fromBufferAttribute(i,B),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,S),h.sub(A),u.sub(A),p.sub(f),m.sub(f);let b=1/(p.x*m.y-m.x*p.y);isFinite(b)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(b),d.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(b),a[B].add(g),a[M].add(g),a[S].add(g),c[B].add(d),c[M].add(d),c[S].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,M=y.length;B<M;++B){let S=y[B],b=S.start,w=S.count;for(let D=b,L=Math.min(t.count,b+w);D<L;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let C=new U,_=new U,E=new U,I=new U;function v(B){E.fromBufferAttribute(s,B),I.copy(E);let M=a[B];C.copy(M),C.sub(E.multiplyScalar(E.dot(M))).normalize(),C.lengthSq()===0&&(Math.abs(I.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(I,C).normalize()),_.crossVectors(I,M);let b=_.dot(c[B])<0?-1:1;o.setXYZW(B,C.x,C.y,C.z,b)}for(let B=0,M=i.count;B<M;++B)l[B]&&v(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Gt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,A=new U,h=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),a.add(A),c.add(A),l.add(A),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),i.setXYZ(u+0,A.x,A.y,A.z),i.setXYZ(u+1,A.x,A.y,A.z),i.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,h=a.normalized,u=new l.constructor(c.length*A),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*A;for(let d=0;d<A;d++)u[p++]=l[f++]}return new Gt(u,A,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,h=l.length;A<h;A++){let u=l[A],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let u=0,f=h.length;u<f;u++)A.push(h[u].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ks=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _n=new U,Hn=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?tA(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Gt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.data.array)}},yh=new U,dC=new U,pC=new ne,ei=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yh.subVectors(i,e).cross(dC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pC.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gC=0,si=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gC++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ao,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Na,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$c,this.stencilZFail=$c,this.stencilZPass=$c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new U,_h=new U,Dc=new U,Qc=new U,to=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_h.copy(t).add(e).multiplyScalar(.5),Dc.copy(e).sub(t).normalize(),Qc.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dc),a=Qc.dot(this.direction),c=-Qc.dot(Dc),l=Qc.lengthSq(),A=Math.abs(1-o*o),h,u,f,p;if(A>0)if(h=o*c-a,u=o*a-c,p=r*A,h>=0)if(u>=-p)if(u<=p){let m=1/A;h*=m,u*=m,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_h).addScaledVector(Dc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),A>=0?(r=(t.min.y-u.y)*A,o=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,o=(t.min.y-u.y)*A),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,d=i.x-o.x,x=i.y-o.y,y=i.z-o.z,C=Math.abs(c),_=Math.abs(l),E=Math.abs(A),I,v,B,M,S,b,w,D,L,N,F,G;if(C>=_&&C>=E?(B=c,b=h,L=p,G=d,c>=0?(I=l,v=A,M=u,S=f,w=m,D=g,N=x,F=y):(I=A,v=l,M=f,S=u,w=g,D=m,N=y,F=x)):_>=E?(B=l,b=u,L=m,G=x,l>=0?(I=A,v=c,M=f,S=h,w=g,D=p,N=y,F=d):(I=c,v=A,M=h,S=f,w=p,D=g,N=d,F=y)):(B=A,b=f,L=g,G=y,A>=0?(I=c,v=l,M=h,S=u,w=p,D=m,N=d,F=x):(I=l,v=c,M=u,S=h,w=m,D=p,N=x,F=d)),B===0)return null;let k=I/B,P=v/B,K=1/B,q=M-k*b,it=S-P*b,H=w-k*L,et=D-P*L,W=N-k*G,J=F-P*G,V=W*et-J*H,j=q*J-it*W,ut=H*it-et*q;if(s){if(V<0||j<0||ut<0)return null}else if((V<0||j<0||ut<0)&&(V>0||j>0||ut>0))return null;let ht=V+j+ut;if(ht===0)return null;let _t=K*(V*b+j*L+ut*G);return(ht>0?_t<0:_t>0)?null:this.at(_t/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vd=new le,ks=new to,Fc=new ii,Md=new U,Lc=new U,Nc=new U,Uc=new U,Bd=new U,Sd=new U,wd=new U,Pc=new Rt,Oc=new Rt,Gc=new Rt,Eh=new Le,kc=new Le,bd=new U,zc=new U,Xt=class extends pn{constructor(t=new Ft,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){kc.setScalar(0);for(let l=0,A=o.length;l<A;l++){let h=c[l];h!==0&&(Eh.fromBufferAttribute(o[l],e),a?kc.addScaledVector(Eh,h):kc.addScaledVector(Eh.sub(i),h))}i.add(kc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Fc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Fc,Md)===null||ks.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(vd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(vd),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let g=u[p],d=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let C=x,_=y;C<_;C+=3){let E=a.getX(C),I=a.getX(C+1),v=a.getX(C+2);s=Hc(this,d,t,i,l,A,h,E,I,v),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,d=m;g<d;g+=3){let x=a.getX(g),y=a.getX(g+1),C=a.getX(g+2);s=Hc(this,o,t,i,l,A,h,x,y,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let g=u[p],d=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let C=x,_=y;C<_;C+=3){let E=C,I=C+1,v=C+2;s=Hc(this,d,t,i,l,A,h,E,I,v),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,d=m;g<d;g+=3){let x=g,y=g+1,C=g+2;s=Hc(this,o,t,i,l,A,h,x,y,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mC(n,t,e,i,s,r,o,a){let c;if(t.side===en?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Tn,a),c===null)return null;zc.copy(a),zc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zc);return l<e.near||l>e.far?null:{distance:l,point:zc.clone(),object:n}}function Hc(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,Lc),n.getVertexAttribute("position",c,Nc),n.getVertexAttribute("position",l,Uc);let A=mC(n,t,e,i,Lc,Nc,Uc,bd);if(A){let h=new U;pa.getBarycoord(bd,Lc,Nc,Uc,h),s&&(n.getVertexAttribute("uv",a,Pc),n.getVertexAttribute("uv",c,Oc),n.getVertexAttribute("uv",l,Gc),A.uv=new Rt().addScaledVector(Pc,h.x).addScaledVector(Oc,h.y).addScaledVector(Gc,h.z)),r&&(n.getVertexAttribute("uv1",a,Pc),n.getVertexAttribute("uv1",c,Oc),n.getVertexAttribute("uv1",l,Gc),A.uv1=new Rt().addScaledVector(Pc,h.x).addScaledVector(Oc,h.y).addScaledVector(Gc,h.z)),o&&(n.getVertexAttribute("normal",a,Bd),n.getVertexAttribute("normal",c,Sd),n.getVertexAttribute("normal",l,wd),A.normal=new U().addScaledVector(Bd,h.x).addScaledVector(Sd,h.y).addScaledVector(wd,h.z),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new U,materialIndex:0};pa.getNormal(Lc,Nc,Uc,u.normal),A.face=u,A.barycoord=h}return A}var Ne=class extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Fe,A=Fe,h,u){super(null,o,a,c,l,A,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class extends Gt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new le,Td=new le,Vc=[],Rd=new xi,IC=new le,ra=new Xt,oa=new ii,Vi=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ze(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,IC)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),Rd.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),oa.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Td.multiplyMatrices(i,Ur),ra.matrixWorld=Td,ra.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let c=Vc[o];c.instanceId=r,c.object=this,e.push(c)}Vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ne(new Float32Array(s*this.count),s,this.count,Ke,Je));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new ii,xC=new Rt(.5,.5),Kc=new U,Ci=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],h=r[5],u=r[6],f=r[7],p=r[8],m=r[9],g=r[10],d=r[11],x=r[12],y=r[13],C=r[14],_=r[15];if(s[0].setComponents(l-o,f-A,d-p,_-x).normalize(),s[1].setComponents(l+o,f+A,d+p,_+x).normalize(),s[2].setComponents(l+a,f+h,d+m,_+y).normalize(),s[3].setComponents(l-a,f-h,d-m,_-y).normalize(),i)s[4].setComponents(c,u,g,C).normalize(),s[5].setComponents(l-c,f-u,d-g,_-C).normalize();else if(s[4].setComponents(l-c,f-u,d-g,_-C).normalize(),e===Gn)s[5].setComponents(l+c,f+u,d+g,_+C).normalize();else if(e===Yr)s[5].setComponents(c,u,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=xC.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kc.x=s.normal.x>0?t.max.x:t.min.x,Kc.y=s.normal.y>0?t.max.y:t.min.y,Kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new le,hl=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ci),i[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var eo=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qd=new le,Dh=new to,Yc=new ii,Wc=new U,Ia=class extends pn{constructor(t=new Ft,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;Qd.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(Qd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,m=f;p<m;p++){let g=l.getX(p);Wc.fromBufferAttribute(h,g),Fd(Wc,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=u,m=f;p<m;p++)Wc.fromBufferAttribute(h,p),Fd(Wc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fd(n,t,e,i,s,r,o){let a=Dh.distanceSqToPoint(n);if(a<e){let c=new U;Dh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xa=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Fe,this.minFilter=Fe,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this}},ds=class extends Ye{constructor(t=[],e,i,s,r,o,a,c,l,A,h,u){super(null,o,a,c,l,A,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Ca=class extends ds{constructor(t,e,i,s,r,o){super(t,e,i,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ni,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},no=class extends ds{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,Ei),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ya=class extends Ye{constructor(t=[],e=Ei,i,s,r,o,a,c,l,A){super(t,e,i,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Ye{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Ye{constructor(t,e,i=oi,s,r,o,a=Fe,c=Fe,l,A=mi,h=1){if(A!==mi&&A!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,A,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends Ki{constructor(t,e=oi,i=Ei,s,r,o=Fe,a=Fe,c,l=mi){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class n extends Ft{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],h=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(h,2));function p(m,g,d,x,y,C,_,E,I,v,B){let M=C/I,S=_/v,b=C/2,w=_/2,D=E/2,L=I+1,N=v+1,F=0,G=0,k=new U;for(let P=0;P<N;P++){let K=P*S-w;for(let q=0;q<L;q++){let it=q*M-b;k[m]=it*x,k[g]=K*y,k[d]=D,l.push(k.x,k.y,k.z),k[m]=0,k[g]=0,k[d]=E>0?1:-1,A.push(k.x,k.y,k.z),h.push(q/I),h.push(1-P/v),F+=1}}for(let P=0;P<v;P++)for(let K=0;K<I;K++){let q=u+K+L*P,it=u+K+L*(P+1),H=u+(K+1)+L*(P+1),et=u+(K+1)+L*P;c.push(q,it,et),c.push(it,H,et),G+=6}a.addGroup(f,G,B),f+=G,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var va=class n extends Ft{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,A=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=i+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[u]/t+1)/2,A.y=(o[u+1]/t+1)/2,c.push(A.x,A.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends Ft{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],h=[],u=[],f=[],p=0,m=[],g=i/2,d=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(A),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function x(){let C=new U,_=new U,E=0,I=(e-t)/i;for(let v=0;v<=r;v++){let B=[],M=v/r,S=M*(e-t)+t;for(let b=0;b<=s;b++){let w=b/s,D=w*c+a,L=Math.sin(D),N=Math.cos(D);_.x=S*L,_.y=-M*i+g,_.z=S*N,h.push(_.x,_.y,_.z),C.set(L,I,N).normalize(),u.push(C.x,C.y,C.z),f.push(w,1-M),B.push(p++)}m.push(B)}for(let v=0;v<s;v++)for(let B=0;B<r;B++){let M=m[B][v],S=m[B+1][v],b=m[B+1][v+1],w=m[B][v+1];(t>0||B!==0)&&(A.push(M,S,w),E+=3),(e>0||B!==r-1)&&(A.push(S,b,w),E+=3)}l.addGroup(d,E,0),d+=E}function y(C){let _=p,E=new Rt,I=new U,v=0,B=C===!0?t:e,M=C===!0?1:-1;for(let b=1;b<=s;b++)h.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),p++;let S=p;for(let b=0;b<=s;b++){let D=b/s*c+a,L=Math.cos(D),N=Math.sin(D);I.x=B*N,I.y=g*M,I.z=B*L,h.push(I.x,I.y,I.z),u.push(0,M,0),E.x=L*.5+.5,E.y=N*.5*M+.5,f.push(E.x,E.y),p++}for(let b=0;b<s;b++){let w=_+b,D=S+b;C===!0?A.push(D,D+1,w):A.push(D+1,D,w),v+=3}l.addGroup(d,v,C===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let A=i[s],u=i[s+1]-A,f=(o-A)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,c=new le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,A=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);A<=l&&(l=A,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ma=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*A-f*h+this.aX,l=u*h+f*A+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Ma{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,A,h){let u=(o-r)/l-(a-r)/(l+A)+(a-o)/A,f=(a-o)/A-(c-o)/(A+h)+(c-a)/h;u*=A,f*=A,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ld=new U,Nd=new U,vh=new lu,Mh=new lu,Bh=new lu,Kn=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,A;this.closed||a>0?l=s[(a-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),l=Nd);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(A),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),vh.initNonuniformCatmullRom(l.x,h.x,u.x,A.x,p,m,g),Mh.initNonuniformCatmullRom(l.y,h.y,u.y,A.y,p,m,g),Bh.initNonuniformCatmullRom(l.z,h.z,u.z,A.z,p,m,g)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(l.x,h.x,u.x,A.x,this.tension),Mh.initCatmullRom(l.y,h.y,u.y,A.y,this.tension),Bh.initCatmullRom(l.z,h.z,u.z,A.z,this.tension));return i.set(vh.calc(c),Mh.calc(c),Bh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ud(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function CC(n,t){let e=1-n;return e*e*t}function yC(n,t){return 2*(1-n)*n*t}function _C(n,t){return n*n*t}function la(n,t,e,i){return CC(n,t)+yC(n,e)+_C(n,i)}function EC(n,t){let e=1-n;return e*e*e*t}function vC(n,t){let e=1-n;return 3*e*e*n*t}function MC(n,t){return 3*(1-n)*n*n*t}function BC(n,t){return n*n*n*t}function Aa(n,t,e,i,s){return EC(n,t)+vC(n,e)+MC(n,i)+BC(n,s)}var fl=class extends Vn{constructor(t=new Rt,e=new Rt,i=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Vn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y),Aa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends Vn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Vn{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Vn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y),la(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],A=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Ud(a,c.x,l.x,A.x,h.x),Ud(a,c.y,l.y,A.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},SC=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Kn,CubicBezierCurve:fl,CubicBezierCurve3:dl,EllipseCurve:Ma,LineCurve:pl,LineCurve3:gl,QuadraticBezierCurve:ml,QuadraticBezierCurve3:Ba,SplineCurve:Il});var Ys=class n extends Ft{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],A=1/e,h=new U,u=new Rt,f=new U,p=new U,m=new U,g=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,f.x=d*1,f.y=-g,f.z=d*0,m.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:g=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,f.x=d*1,f.y=-g,f.z=d*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),c.push(f.x,f.y,f.z),m.copy(p)}for(let x=0;x<=e;x++){let y=i+x*A*s,C=Math.sin(y),_=Math.cos(y);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*C,h.y=t[E].y,h.z=t[E].x*_,o.push(h.x,h.y,h.z),u.x=x/e,u.y=E/(t.length-1),a.push(u.x,u.y);let I=c[3*E+0]*C,v=c[3*E+1],B=c[3*E+0]*_;l.push(I,v,B)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let C=y+x*t.length,_=C,E=C+t.length,I=C+t.length+1,v=C+1;r.push(_,E,v),r.push(I,v,E)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var mn=class n extends Ft{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,A=c+1,h=t/a,u=e/c,f=[],p=[],m=[],g=[];for(let d=0;d<A;d++){let x=d*u-o;for(let y=0;y<l;y++){let C=y*h-r;p.push(C,-x,0),m.push(0,0,1),g.push(y/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){let y=x+l*d,C=x+l*(d+1),_=x+1+l*(d+1),E=x+1+l*d;f.push(y,C,E),f.push(C,_,E)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yi=class n extends Ft{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],A=[],h=t,u=(e-t)/s,f=new U,p=new Rt;for(let m=0;m<=s;m++){for(let g=0;g<=i;g++){let d=r+g/i*o;f.x=h*Math.cos(d),f.y=h*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,A.push(p.x,p.y)}h+=u}for(let m=0;m<s;m++){let g=m*(i+1);for(let d=0;d<i;d++){let x=d+g,y=x,C=x+i+1,_=x+i+2,E=x+1;a.push(y,C,E),a.push(C,_,E)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mn=class n extends Ft{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,A=[],h=new U,u=new U,f=[],p=[],m=[],g=[];for(let d=0;d<=i;d++){let x=[],y=d/i,C=o+y*a,_=t*Math.cos(C),E=Math.sqrt(t*t-_*_),I=0;d===0&&o===0?I=.5/e:d===i&&c===Math.PI&&(I=-.5/e);for(let v=0;v<=e;v++){let B=v/e,M=s+B*r;h.x=-E*Math.cos(M),h.y=_,h.z=E*Math.sin(M),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),g.push(B+I,1-y),x.push(l++)}A.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let y=A[d][x+1],C=A[d][x],_=A[d+1][x],E=A[d+1][x+1];(d!==0||o>0)&&f.push(y,C,E),(d!==i-1||c<Math.PI)&&f.push(C,_,E)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class n extends Ft{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],A=[],h=[],u=new U,f=new U,p=new U;for(let m=0;m<=i;m++){let g=o+m/i*a;for(let d=0;d<=s;d++){let x=d/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),A.push(p.x,p.y,p.z),h.push(d/s),h.push(m/i)}}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let d=(s+1)*m+g-1,x=(s+1)*(m-1)+g-1,y=(s+1)*(m-1)+g,C=(s+1)*m+g;c.push(d,x,C),c.push(x,y,C)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class n extends Ft{constructor(t=new Ba(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Rt,A=new U,h=[],u=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),d()}function g(y){A=t.getPointAt(y/e,A);let C=o.normals[y],_=o.binormals[y];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,v=Math.sin(I),B=-Math.cos(I);c.x=B*C.x+v*_.x,c.y=B*C.y+v*_.y,c.z=B*C.z+v*_.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=A.x+i*c.x,a.y=A.y+i*c.y,a.z=A.z+i*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let C=1;C<=s;C++){let _=(s+1)*(y-1)+(C-1),E=(s+1)*y+(C-1),I=(s+1)*y+C,v=(s+1)*(y-1)+C;p.push(_,E,v),p.push(E,I,v)}}function x(){for(let y=0;y<=e;y++)for(let C=0;C<=s;C++)l.x=y/e,l.y=C/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new SC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Pd(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Pd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=cr(n[e]);for(let s in i)t[s]=i[s]}return t}function Pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wC(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Au(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var bp={clone:cr,merge:Cn},bC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bC,this.fragmentShader=TC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=wC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},io=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qs=class extends io{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Te=class extends si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Re=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},so=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=t,a=2*e-i;break;case Rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:o=t,c=2*i-e;break;case Rh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),m=p*p,g=m*p,d=-u*g+2*u*m-u*p,x=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*p+1,y=(-1-f)*g+(1.5+f)*m+.5*p,C=f*g-f*m;for(let _=0;_!==a;++_)r[_]=d*o[A+_]+x*o[l+_]+y*o[c+_]+C*o[h+_];return r}},_l=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(i-e)/(s-e),h=1-A;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*A;return r}},El=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends ps{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,h=this.outTangents;if(!A||!h){let p=(i-e)/(s-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*m+o[c+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[l+p],g=o[c+p],d=f*u+p*2,x=h[d],y=h[d+1],C=t*u+p*2,_=A[C],E=A[C+1],I=DC(i,e,x,_,s);r[p]=Tp(I,m,y,E,g)}return r}};function Tp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function RC(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function DC(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=RC(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),qc(t.settings)&&(i.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return jc;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;qc(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;qc(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ee("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Px(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let p=0;p!==i;++p){let m=e[h+p];if(m!==e[u+p]||m!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=cl;var gs=class extends Ln{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ha;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="color";var Bl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="number";var Sl=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},Sa=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Ln{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ha;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="vector";var Hr={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(kd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!kd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function kd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(A))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new bl,Yi=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Qh=class extends Error{constructor(t,e){super(t),this.response=e}},Js=class extends Yi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Hr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ki[t]!==void 0){ki[t].push({onLoad:e,onProgress:i,onError:s});return}ki[t]=[],ki[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let A=ki[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,m=0,g=new ReadableStream({start(d){x();function x(){h.read().then(({done:y,value:C})=>{if(y)d.close();else{m+=C.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let E=0,I=A.length;E<I;E++){let v=A[E];v.onProgress&&v.onProgress(_)}d.enqueue(C),x()}},y=>{d.error(y)})}}});return new Response(g)}else throw new Qh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(A=>new DOMParser().parseFromString(A,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Hr.add(`file:${t}`,l);let A=ki[t];delete ki[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let A=ki[t];if(A===void 0)throw this.manager.itemError(t),l;delete ki[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Or=new WeakMap,Tl=class extends Yi{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Hr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Or.get(o);h===void 0&&(h=[],Or.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Wr("img");function c(){A(),e&&e(this);let h=Or.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}Or.delete(this),r.manager.itemEnd(t)}function l(h){A(),s&&s(h),Hr.remove(`image:${t}`);let u=Or.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(h)}Or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function A(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Xs=class extends Yi{constructor(t){super(t)}load(t,e,i,s){let r=new Ye,o=new Tl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},wa=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ba=class extends wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sh=new le,zd=new U,Hd=new U,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=oe,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(zd),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jc=new U,Xc=new ye,gi=new U,Wi=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jc,Xc,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,Xc,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Jc,Xc,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,Xc,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new U,Vd=new Rt,Kd=new Rt,En=class extends Wi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Kd),e.subVectors(Kd,Vd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ta=class extends Wi{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Rl{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qi=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Zs=class extends Ks{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Gr=-90,kr=1,ro=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Gr,kr,t,e);s.layers=this.layers,this.add(s);let r=new En(Gr,kr,t,e);r.layers=this.layers,this.add(r);let o=new En(Gr,kr,t,e);o.layers=this.layers,this.add(o);let a=new En(Gr,kr,t,e);a.layers=this.layers,this.add(a);let c=new En(Gr,kr,t,e);c.layers=this.layers,this.add(c);let l=new En(Gr,kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Dl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",QC=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",FC="[^"+hu.replace("\\.","")+"]",LC=/((?:WC+[\/:])*)/.source.replace("WC",uu),NC=/(WCOD+)?/.source.replace("WCOD",FC),UC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),PC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),OC=new RegExp("^"+LC+NC+UC+PC+"$"),GC=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],Lh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(QC,"")}static parseTrackName(t){let e=OC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);GC.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(i)||Zc.includes(e.objectIndex)||Zc.includes(s)||Zc.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Lh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N2=new Float32Array(1);var Yd=new le,Da=class{constructor(t,e,i=0,s=1/0){this.ray=new to(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(t,e=!0,i=[]){return Nh(t,this,i,e),i.sort(Wd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Nh(t[s],this,i,e);return i.sort(Wd),i}};function Wd(n,t){return n.distance-t.distance}function Nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],t,e,!0)}}var Uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},qd=new Rt,Qa=class{constructor(t=new Rt(1/0,1/0),e=new Rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function fu(n,t,e,i){let s=kC(i);switch(e){case $h:return n*t;case Ke:return n*t/s.components*s.byteLength;case Ul:return n*t/s.components*s.byteLength;case un:return n*t*2/s.components*s.byteLength;case Pl:return n*t*2/s.components*s.byteLength;case nr:return n*t*3/s.components*s.byteLength;case sn:return n*t*4/s.components*s.byteLength;case Ol:return n*t*4/s.components*s.byteLength;case xs:case Xi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Zi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gl:case ir:return Math.max(n,16)*Math.max(t,8)/4;case uo:case Cs:return Math.max(n,8)*Math.max(t,8)/2;case fo:case sr:case po:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ji:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ys:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _s:case $l:case Io:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xo:case Co:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ar:case yo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kC(n){switch(n){case oe:case Zh:return{byteLength:1,components:1};case Ji:case jh:case nn:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case oi:case Fl:case Je:return{byteLength:4,components:1};case Ao:case ho:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $p(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function YC(n){let t=new WeakMap;function e(c,l){let A=c.array,h=c.usage,u=A.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,A,h),c.onUploadCallback();let p;if(A instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)p=n.HALF_FLOAT;else if(A instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(A instanceof Int16Array)p=n.SHORT;else if(A instanceof Uint32Array)p=n.UNSIGNED_INT;else if(A instanceof Int32Array)p=n.INT;else if(A instanceof Int8Array)p=n.BYTE;else if(A instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:f,type:p,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,A){let h=l.array,u=l.updateRanges;if(n.bindBuffer(A,c),u.length===0)n.bufferSubData(A,0,h);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let m=u[f],g=u[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let g=u[p];n.bufferSubData(A,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=t.get(c);if(A===void 0)t.set(c,e(c,l));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,c,l),A.version=c.version}}return{get:r,remove:o,update:a}}var WC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qC=`#ifdef USE_ALPHAHASH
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
#endif`,JC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$C=`#ifdef USE_AOMAP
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
#endif`,ty=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ey=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oy=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,my=`vec3 transformedNormal = objectNormal;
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
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_y="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Py=`#ifdef USE_ANISOTROPY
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
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#endif`,Vy=`uniform sampler2D dfgLUT;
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
}`,Ky=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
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
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform float backgroundBlurriness;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,tE=`#define DISTANCE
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
}`,eE=`#define DISTANCE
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
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sE=`uniform float scale;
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
}`,rE=`uniform vec3 diffuse;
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
}`,oE=`#include <common>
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
}`,aE=`uniform vec3 diffuse;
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
}`,cE=`#define LAMBERT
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
}`,lE=`#define LAMBERT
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
}`,AE=`#define MATCAP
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
}`,hE=`#define MATCAP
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
}`,uE=`#define NORMAL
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
}`,fE=`#define NORMAL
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
}`,dE=`#define PHONG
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
}`,pE=`#define PHONG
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
}`,gE=`#define STANDARD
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
}`,mE=`#define STANDARD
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
}`,IE=`#define TOON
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
}`,xE=`#define TOON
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
}`,CE=`uniform float size;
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
}`,yE=`uniform vec3 diffuse;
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
}`,_E=`#include <common>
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
}`,EE=`uniform vec3 color;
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
}`,vE=`uniform float rotation;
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
}`,ME=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:WC,alphahash_pars_fragment:qC,alphamap_fragment:JC,alphamap_pars_fragment:XC,alphatest_fragment:ZC,alphatest_pars_fragment:jC,aomap_fragment:$C,aomap_pars_fragment:ty,batching_pars_vertex:ey,batching_vertex:ny,begin_vertex:iy,beginnormal_vertex:sy,bsdfs:ry,iridescence_fragment:oy,bumpmap_pars_fragment:ay,clipping_planes_fragment:cy,clipping_planes_pars_fragment:ly,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:hy,color_fragment:uy,color_pars_fragment:fy,color_pars_vertex:dy,color_vertex:py,common:gy,defaultnormal_vertex:my,displacementmap_pars_vertex:Iy,displacementmap_vertex:xy,emissivemap_fragment:Cy,emissivemap_pars_fragment:yy,colorspace_fragment:_y,colorspace_pars_fragment:Ey,envmap_fragment:vy,envmap_common_pars_fragment:My,envmap_pars_fragment:By,envmap_pars_vertex:Sy,envmap_physical_pars_fragment:Py,envmap_vertex:wy,fog_vertex:by,fog_pars_vertex:Ty,fog_fragment:Ry,fog_pars_fragment:Dy,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:Fy,lights_lambert_fragment:Ly,lights_lambert_pars_fragment:Ny,lights_pars_begin:Uy,lights_toon_fragment:Oy,lights_toon_pars_fragment:Gy,lights_phong_fragment:ky,lights_phong_pars_fragment:zy,lights_physical_fragment:Hy,lights_physical_pars_fragment:Vy,lights_fragment_begin:Ky,lights_fragment_maps:Yy,lights_fragment_end:Wy,lightprobes_pars_fragment:qy,logdepthbuf_fragment:Jy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:Zy,logdepthbuf_vertex:jy,map_fragment:$y,map_pars_fragment:t_,map_particle_fragment:e_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:c_,morphtarget_vertex:l_,normal_fragment_begin:A_,normal_fragment_maps:h_,normal_pars_fragment:u_,normal_pars_vertex:f_,normal_vertex:d_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:x_,opaque_fragment:C_,packing:y_,premultiplied_alpha_fragment:__,project_vertex:E_,dithering_fragment:v_,dithering_pars_fragment:M_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:b_,shadowmap_vertex:T_,shadowmask_pars_fragment:R_,skinbase_vertex:D_,skinning_pars_vertex:Q_,skinning_vertex:F_,skinnormal_vertex:L_,specularmap_fragment:N_,specularmap_pars_fragment:U_,tonemapping_fragment:P_,tonemapping_pars_fragment:O_,transmission_fragment:G_,transmission_pars_fragment:k_,uv_pars_fragment:z_,uv_pars_vertex:H_,uv_vertex:V_,worldpos_vertex:K_,background_vert:Y_,background_frag:W_,backgroundCube_vert:q_,backgroundCube_frag:J_,cube_vert:X_,cube_frag:Z_,depth_vert:j_,depth_frag:$_,distance_vert:tE,distance_frag:eE,equirect_vert:nE,equirect_frag:iE,linedashed_vert:sE,linedashed_frag:rE,meshbasic_vert:oE,meshbasic_frag:aE,meshlambert_vert:cE,meshlambert_frag:lE,meshmatcap_vert:AE,meshmatcap_frag:hE,meshnormal_vert:uE,meshnormal_frag:fE,meshphong_vert:dE,meshphong_frag:pE,meshphysical_vert:gE,meshphysical_frag:mE,meshtoon_vert:IE,meshtoon_frag:xE,points_vert:CE,points_frag:yE,shadow_vert:_E,shadow_frag:EE,sprite_vert:vE,sprite_frag:ME},Va=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:$s});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Ue&&(e.minFilter=de),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},iA=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ro(1,10,null),this._boxMesh=new Xt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ei||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sA(n,t,e){return new Va(n,{minFilter:Ue,generateMipmaps:t,type:nn,colorSpace:Hs,depthBuffer:e})}function vo(n,t,e){return new Qe({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:en,blending:$s,depthTest:!1,depthWrite:!1})}function Dp(n){return vo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(n){return vo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var BE=256,Fp=256,SE=512,gu=class{constructor(t){this._cubeMapGenerator=new iA(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ka(6/r),16),BE),a=Math.min(2*o,Fp),c=2/a,l=2/o,A=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=sA(o,!1,!1),i.texture.minFilter=de);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wE());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ei||t.mapping===Is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ka(s),Fp),SE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sA(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wE(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Bi={basic:{uniforms:Cn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Cn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Cn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Cn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Cn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Cn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Cn([Qt.points,Qt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Cn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Cn([Qt.common,Qt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Cn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Cn([Qt.sprite,Qt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Cn([Qt.common,Qt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Cn([Qt.lights,Qt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Bi.physical={uniforms:Cn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var eA={r:0,b:0,g:0},bE=new le,t0=new ne;t0.set(-1,0,0,0,1,0,0,0,1);function TE(n,t,e,i,s,r){let o=new Mt(0),a=s===!0?0:1,c,l,A=null,h=0,u=null,f=new WeakMap,p=null;function m(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let I=E.mapping;(I===Ei||I===Is||I===Pa||I===Oa)&&_.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(_):E=t.get(E)}return E}function g(_){let E=_.background,I=f.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},f.set(_,I));let v=_.backgroundBlurriness;if(I.texture!==E||I.version!==E.pmremVersion||I.blurriness!==v){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new gu(n)),I.renderTarget=p.fromTexture(E,v,I.renderTarget),I.texture!==E&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),E.addEventListener("dispose",I.onTextureDispose),I.texture=E),I.version=E.pmremVersion,I.blurriness=v}return I.renderTarget.texture}function d(_){let E=!1,I=m(_);I===null?y(o,a):I&&I.isColor&&(y(I,1),E=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,E){let I=m(E);I&&I.isCubeTexture?(l===void 0&&(l=new Xt(new vn(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:cr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,B,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=I,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bE.makeRotationFromEuler(E.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(t0),l.material.toneMapped=Ie.getTransfer(I.colorSpace)!==be,(A!==I||h!==I.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,A=I,h=I.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Xt(new mn(2,2),new Qe({name:"BackgroundMaterial",uniforms:cr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(I.colorSpace)!==be,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(A!==I||h!==I.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,A=I,h=I.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function y(_,E){_.getRGB(eA,Au(n)),e.buffers.color.setClear(eA.r,eA.g,eA.b,E,r)}function C(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),a=E,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,y(o,a)},render:d,addToRenderList:x,dispose:C}}function RE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,b,w,D,L){let N=!1,F=h(S,D,w,b);r!==F&&(r=F,l(r.object)),N=f(S,D,w,L),N&&p(S,D,w,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,C(S,b,w,D),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function A(S){return n.deleteVertexArray(S)}function h(S,b,w,D){let L=D.wireframe===!0,N=i[b.id];N===void 0&&(N={},i[b.id]=N);let F=S.isInstancedMesh===!0?S.id:0,G=N[F];G===void 0&&(G={},N[F]=G);let k=G[w.id];k===void 0&&(k={},G[w.id]=k);let P=k[L];return P===void 0&&(P=u(c()),k[L]=P),P}function u(S){let b=[],w=[],D=[];for(let L=0;L<e;L++)b[L]=0,w[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:w,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,b,w,D){let L=r.attributes,N=b.attributes,F=0,G=w.getAttributes();for(let k in G)if(G[k].location>=0){let K=L[k],q=N[k];if(q===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),K===void 0||K.attribute!==q||q&&K.data!==q.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(S,b,w,D){let L={},N=b.attributes,F=0,G=w.getAttributes();for(let k in G)if(G[k].location>=0){let K=N[k];K===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let q={};q.attribute=K,K&&K.data&&(q.data=K.data),L[k]=q,F++}r.attributes=L,r.attributesNum=F,r.index=D}function m(){let S=r.newAttributes;for(let b=0,w=S.length;b<w;b++)S[b]=0}function g(S){d(S,0)}function d(S,b){let w=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;w[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),L[S]!==b&&(n.vertexAttribDivisor(S,b),L[S]=b)}function x(){let S=r.newAttributes,b=r.enabledAttributes;for(let w=0,D=b.length;w<D;w++)b[w]!==S[w]&&(n.disableVertexAttribArray(w),b[w]=0)}function y(S,b,w,D,L,N,F){F===!0?n.vertexAttribIPointer(S,b,w,L,N):n.vertexAttribPointer(S,b,w,D,L,N)}function C(S,b,w,D){m();let L=D.attributes,N=w.getAttributes(),F=b.defaultAttributeValues;for(let G in N){let k=N[G];if(k.location>=0){let P=L[G];if(P===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(P=S.instanceColor)),P!==void 0){let K=P.normalized,q=P.itemSize,it=t.get(P);if(it===void 0)continue;let H=it.buffer,et=it.type,W=it.bytesPerElement,J=et===n.INT||et===n.UNSIGNED_INT||P.gpuType===Fl;if(P.isInterleavedBufferAttribute){let V=P.data,j=V.isInterleavedBuffer===!0?V.stride:V.itemSize,ut=P.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)d(k.location+ht,V.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ht=0;ht<k.locationSize;ht++)g(k.location+ht);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ht=0;ht<k.locationSize;ht++)y(k.location+ht,q/k.locationSize,et,K,j*W,(ut+q/k.locationSize*ht)*W,J)}else{if(P.isInstancedBufferAttribute){for(let V=0;V<k.locationSize;V++)d(k.location+V,P.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let V=0;V<k.locationSize;V++)g(k.location+V);n.bindBuffer(n.ARRAY_BUFFER,H);for(let V=0;V<k.locationSize;V++)y(k.location+V,q/k.locationSize,et,K,q*W,q/k.locationSize*V*W,J)}}else if(F!==void 0){let K=F[G];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(k.location,K);break;case 3:n.vertexAttrib3fv(k.location,K);break;case 4:n.vertexAttrib4fv(k.location,K);break;default:n.vertexAttrib1fv(k.location,K)}}}}x()}function _(){B();for(let S in i){let b=i[S];for(let w in b){let D=b[w];for(let L in D){let N=D[L];for(let F in N)A(N[F].object),delete N[F];delete D[L]}}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let b=i[S.id];for(let w in b){let D=b[w];for(let L in D){let N=D[L];for(let F in N)A(N[F].object),delete N[F];delete D[L]}}delete i[S.id]}function I(S){for(let b in i){let w=i[b];for(let D in w){let L=w[D];if(L[S.id]===void 0)continue;let N=L[S.id];for(let F in N)A(N[F].object),delete N[F];delete L[S.id]}}}function v(S){for(let b in i){let w=i[b],D=S.isInstancedMesh===!0?S.id:0,L=w[D];if(L!==void 0){for(let N in L){let F=L[N];for(let G in F)A(F[G].object),delete F[G];delete L[N]}delete w[D],Object.keys(w).length===0&&delete i[b]}}}function B(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:M,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function DE(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,A){A!==0&&(n.drawArraysInstanced(i,c,l,A),e.update(l,i,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,A);let u=0;for(let f=0;f<A;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function QE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==sn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let v=I===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==oe&&I!==Je&&!v&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(te("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:C,maxSamples:_,samples:E}}function FE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ei,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?A(null):l();else{let x=r?0:i,y=x*4,C=d.clippingState||null;c.value=C,C=A(p,u,y,f);for(let _=0;_!==y;++_)C[_]=e[_];d.clippingState=C,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function A(h,u,f,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=c.value,p!==!0||g===null){let d=f+m*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,C=f;y!==m;++y,C+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(g,C),g[C+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var Lp=256,LE=3,NE=20,e0=256,n0=16,UE=3,PE=new U,OE=new Mt,rA=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new iA(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=PE}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(OE));let g=new ro(i,s,A);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=m,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lp,ka(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===Is?this._setSize(t.image.length===0?Lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sA(t,!1,!1),i=Math.log2(t)-LE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sA(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=GE(),this._integrationMaterial=kE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/n0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-UE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(e0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function GE(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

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
	`)}function kE(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n0}},`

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
	`)}function zE(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NE}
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
	`)}function HE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Pa||f===Oa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let m=new Va(p.height);return m.fromEquirectangularTexture(n,u),t.set(u,m),u.addEventListener("dispose",l),a(m.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Pa||f===Oa,m=f===Ei||f===Is;if(p||m){let g=e.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new rA(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||m&&x&&c(x)?(i===null&&(i=new rA(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",A),g.texture):null}}}return u}function a(u,f){return f===Pa?u.mapping=Ei:f===Oa&&(u.mapping=Is),u}function c(u){let f=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function A(u){let f=u.target;f.removeEventListener("dispose",A);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function VE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&kn("WebGLRenderer: "+i+" extension not supported."),s}}}function KE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function A(p){let m=p.attributes;for(let g in m)t.update(m[g],n.ARRAY_BUFFER)}function h(p){let m=p.index,g=p.attributes.position,d=0;if(g===void 0)return;let x=m!==null?m.count:g.count-1,y=g.count>=65535?$r:fs,C=new y(Math.ceil(x/3)*6,1),_=C.array;if(m!==null){let I=m.array;d=m.version;for(let v=0,B=0;v<x;v+=3){let M=I[v+0],S=I[v+1],b=I[v+2];_[B++]=M,_[B++]=S,_[B++]=S,_[B++]=b,_[B++]=b,_[B++]=M}}else{d=g.version;for(let I=0,v=0;I<x;I+=3){let B=I+0,M=I+1,S=I+2;_[v++]=B,_[v++]=M,_[v++]=M,_[v++]=S,_[v++]=S,_[v++]=B}}C.version=d;let E=r.get(p);E&&t.remove(E),r.set(p,C)}function u(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let m=s[p].deref();m!==void 0&&c(m)}}return{get:l,update:A,getWireframeAttribute:u,dispose:f}}function YE(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function l(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,h*o,f),e.update(u,i,f))}function A(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function WE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qE(n,t,e){let i=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=A!==void 0?A.length:0,u=i.get(a);if(u===void 0||u.count!==h){let B=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let C=a.attributes.position.count*y,_=1;C>t.maxTextureSize&&(_=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let E=new Float32Array(C*_*4*h),I=new fa(E,C,_,h);I.type=Je,I.needsUpdate=!0;let v=y*4;for(let M=0;M<h;M++){let S=g[M],b=d[M],w=x[M],D=C*_*4*M;for(let L=0;L<S.count;L++){let N=L*v;f===!0&&(s.fromBufferAttribute(S,L),E[D+N+0]=s.x,E[D+N+1]=s.y,E[D+N+2]=s.z,E[D+N+3]=0),p===!0&&(s.fromBufferAttribute(b,L),E[D+N+4]=s.x,E[D+N+5]=s.y,E[D+N+6]=s.z,E[D+N+7]=0),m===!0&&(s.fromBufferAttribute(w,L),E[D+N+8]=s.x,E[D+N+9]=s.y,E[D+N+10]=s.z,E[D+N+11]=w.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Rt(C,_)},i.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function JE(n,t,e,i,s){let r=new WeakMap;function o(l){let A=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return u}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),i.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var XE={[zh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function ZE(n,t,e,i,s,r){let o=new dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new Ft;A.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(A,h),f=new Ta(-1,1,1,-1,0,1),p=null,m=null,g=!1,d,x=null,y=[],C=!1,_=performance.now();this.setSize=function(E,I){o.setSize(E,I),a!==null&&a.setSize(E,I),c!==null&&c.setSize(E,I);for(let v=0;v<y.length;v++){let B=y[v];B.setSize&&B.setSize(E,I)}},this.setEffects=function(E){y=E,C=y.length>0&&y[0].isRenderPass===!0;let I=o.width,v=o.height;y.length>0&&a===null&&(a=new dn(I,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}),c=new dn(I,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&y.some(M=>M.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new Ki(I,v),r===!0&&(l.format=vi,l.type=er)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let M=0;M<y.length;M++){let S=y[M];S.setSize&&S.setSize(I,v),B&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(E,I){if(g||E.toneMapping===_i&&y.length===0)return!1;if(x=I,I!==null){let v=I.width,B=I.height;(o.width!==v||o.height!==B)&&this.setSize(v,B)}return C===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=_i,!0},this.hasRenderPass=function(){return C},this.end=function(E){E.toneMapping=d,g=!0;let I=performance.now(),v=(I-_)/1e3;_=I;let B=o,M=a;for(let S=0;S<y.length;S++){let b=y[S];b.enabled!==!1&&(b.render(E,M,B,v),b.needsSwap!==!1&&(B=M,M=M===a?c:a))}if(p!==E.outputColorSpace||m!==E.toneMapping){p=E.outputColorSpace,m=E.toneMapping,h.defines={},Ie.getTransfer(p)===be&&(h.defines.SRGB_TRANSFER="");let S=XE[m];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(x),E.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),A.dispose(),h.dispose()}}var i0=new Ye,s0=new Ki(1,1),r0=new _a(1),o0=new fa,a0=new Xr,c0=new ya,Np=[],Up=[],Pp=new Float32Array(16),Op=new Float32Array(9),Gp=new Float32Array(4);function Mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Np[s];if(r===void 0&&(r=new Float32Array(s),Np[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function aA(n,t){let e=Up[t];e===void 0&&(e=new Int32Array(t),Up[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Gp.set(i),n.uniformMatrix2fv(this.addr,!1,Gp),on(e,i)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Op.set(i),n.uniformMatrix3fv(this.addr,!1,Op),on(e,i)}}function sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Pp.set(i),n.uniformMatrix4fv(this.addr,!1,Pp),on(e,i)}}function rv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function lv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function cA(n){return n.version===0&&(n.compareFunction=iu,n.needsUpdate=!0),n}function fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cA(s0):r=i0,e.setTexture2D(t||r,s)}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||a0,s)}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cA(r0):r=c0,e.setTextureCube(t||r,s)}function gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||o0,s)}function mv(n){switch(n){case 5126:return jE;case 35664:return $E;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return Av;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return gv}}function Iv(n,t){n.uniform1fv(this.addr,t)}function xv(n,t){let e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function Cv(n,t){let e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function yv(n,t){let e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function _v(n,t){let e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ev(n,t){let e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vv(n,t){let e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mv(n,t){n.uniform1iv(this.addr,t)}function Bv(n,t){n.uniform2iv(this.addr,t)}function Sv(n,t){n.uniform3iv(this.addr,t)}function wv(n,t){n.uniform4iv(this.addr,t)}function bv(n,t){n.uniform1uiv(this.addr,t)}function Tv(n,t){n.uniform2uiv(this.addr,t)}function Rv(n,t){n.uniform3uiv(this.addr,t)}function Dv(n,t){n.uniform4uiv(this.addr,t)}function Qv(n,t,e){let i=this.cache,s=t.length,r=aA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=cA(s0):o=i0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Fv(n,t,e){let i=this.cache,s=t.length,r=aA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||a0,r[o])}function Lv(n,t,e){let i=this.cache,s=t.length,r=aA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=cA(r0):o=c0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Nv(n,t,e){let i=this.cache,s=t.length,r=aA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||o0,r[o])}function Uv(n){switch(n){case 5126:return Iv;case 35664:return xv;case 35665:return Cv;case 35666:return yv;case 35674:return _v;case 35675:return Ev;case 35676:return vv;case 5124:case 35670:return Mv;case 35667:case 35671:return Bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return bv;case 36294:return Tv;case 36295:return Rv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Nv}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mv(e.type)}},Iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function kp(n,t){n.seq.push(t),n.map[t.id]=t}function Pv(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kp(e,l===void 0?new mu(a,n,t):new Iu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new xu(a),kp(e,h)),e=h}}}var Eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Pv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function zp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ov=37297,Gv=0;function kv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Hp=new ne;function zv(n){Ie._getMatrix(Hp,Ie.workingColorSpace,n);let t=`mat3( ${Hp.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kv(n.getShaderSource(t),a)}else return r}function Hv(n,t){let e=zv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[zh]:"Linear",[Hh]:"Reinhard",[Vh]:"Cineon",[Kh]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Yh]:"Custom"};function Kv(n,t){let e=Vv[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nA=new U;function Yv(){Ie.getLuminanceCoefficients(nA);let n=nA.x.toFixed(4),t=nA.y.toFixed(4),e=nA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function qv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ha(n){return n!==""}function Kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(n){return n.replace(Xv,Zv)}function Zv(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(n){return n.replace(jv,$v)}function $v(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tM={[js]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function eM(n){return tM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nM={[Is]:"ENVMAP_MODE_REFRACTION"};function iM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sM={[Ua]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sM[n.combine]||"ENVMAP_BLENDING_NONE"}function oM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=eM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=iM(e),h=rM(e),u=Wv(e),f=qv(r),p=s.createProgram(),m,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(m=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ue.tonemapping_pars_fragment:"",e.toneMapping!==_i?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),o=Cu(o),o=Kp(o,e),o=Yp(o,e),a=Cu(a),a=Kp(a,e),a=Yp(a,e),o=Wp(o),a=Wp(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+m+o,y=d+g+a,C=zp(s,s.VERTEX_SHADER,x),_=zp(s,s.FRAGMENT_SHADER,y);s.attachShader(p,C),s.attachShader(p,_),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(M){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(p)||"",b=s.getShaderInfoLog(C)||"",w=s.getShaderInfoLog(_)||"",D=S.trim(),L=b.trim(),N=w.trim(),F=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,C,_);else{let k=Vp(s,C,"vertex"),P=Vp(s,_,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+k+`
`+P)}else D!==""?te("WebGLProgram: Program Info Log:",D):(L===""||N==="")&&(G=!1);G&&(M.diagnostics={runnable:F,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:g}})}s.deleteShader(C),s.deleteShader(_),I=new Eo(s,p),v=Jv(s,p)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Ov)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=_,this}var aM=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _u(t),e.set(t,i)),i}},_u=class{constructor(t){this.id=aM++,this.code=t,this.usedTimes=0}};function cM(n){return n===un||n===or||n===ar}function lM(n,t,e,i,s,r){let o=new Zr,a=new yu,c=new Set,l=[],A=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(I){return c.add(I),I===0?"uv":`uv${I}`}function p(I,v,B,M,S,b){let w=M.fog,D=S.geometry,L=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?M.environment:null,N=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,F=t.get(I.envMap||L,N),G=u[I.type],k=i.precision;I.precision!==null&&(k=i.getMaxPrecision(I.precision),k!==I.precision&&te("WebGLProgram.getParameters:",I.precision,"not supported, using",k,"instead."));let P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=P!==void 0?P.length:0,q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let it,H,et,W;if(G){let St=Bi[G];it=St.vertexShader,H=St.fragmentShader}else{it=I.vertexShader,H=I.fragmentShader;let St=a.getVertexShaderStage(I),re=a.getFragmentShaderStage(I);a.update(I,St,re),et=St.id,W=re.id}let J=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),j=S.isInstancedMesh===!0,ut=S.isBatchedMesh===!0,ht=!!I.map,_t=!!I.matcap,Et=!!F,mt=Et&&F.isPMREMTexture===!0,Vt=!!I.aoMap,Lt=!!I.lightMap,qt=!!I.bumpMap&&I.wireframe===!1,Yt=!!I.normalMap,Se=!!I.displacementMap,Zt=!!I.emissiveMap,me=!!I.metalnessMap,Jt=!!I.roughnessMap,he=I.anisotropy>0,z=I.clearcoat>0,Ce=I.diffuseRoughness>0,fe=I.dispersion>0,ae=I.retroreflectivity>0,xt=I.iridescence>0,ce=I.sheen>0,Pt=I.transmission>0,Ht=he&&!!I.anisotropyMap,Q=z&&!!I.clearcoatMap,T=z&&!!I.clearcoatNormalMap,X=z&&!!I.clearcoatRoughnessMap,At=Ce&&!!I.diffuseRoughnessMap,at=xt&&!!I.iridescenceMap,nt=xt&&!!I.iridescenceThicknessMap,ct=ce&&!!I.sheenColorMap,st=ce&&!!I.sheenRoughnessMap,rt=!!I.specularMap,pt=!!I.specularColorMap,Ct=!!I.specularIntensityMap,O=Pt&&!!I.transmissionMap,Z=Pt&&!!I.thicknessMap,lt=!!I.gradientMap,ft=!!I.alphaMap,It=I.alphaTest>0,yt=!!I.alphaHash,Kt=!!I.extensions,dt=_i;I.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(dt=n.toneMapping);let se=mt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,zt={shaderID:G,shaderType:I.type,shaderName:I.name,vertexShader:it,fragmentShader:H,defines:I.defines,customVertexShaderID:et,customFragmentShaderID:W,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:k,batching:ut,batchingColor:ut&&S._colorsTexture!==null,instancing:j,instancingColor:j&&S.instanceColor!==null,instancingMorph:j&&S.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ht,matcap:_t,envMap:Et,envMapMode:Et&&F.mapping,envMapPMREM:mt,envMapMaxLod:mt?se.length-1:null,envMapSize:mt?se[0].width:null,aoMap:Vt,lightMap:Lt,bumpMap:qt,normalMap:Yt,displacementMap:Se,emissiveMap:Zt,normalMapObjectSpace:Yt&&I.normalMapType===mp,normalMapTangentSpace:Yt&&I.normalMapType===_o,packedNormalMap:Yt&&I.normalMapType===_o&&cM(I.normalMap.format),metalnessMap:me,roughnessMap:Jt,anisotropy:he,anisotropyMap:Ht,clearcoat:z,clearcoatMap:Q,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Ce,diffuseRoughnessMap:At,dispersion:fe,retroreflection:ae,iridescence:xt,iridescenceMap:at,iridescenceThicknessMap:nt,sheen:ce,sheenColorMap:ct,sheenRoughnessMap:st,specularMap:rt,specularColorMap:pt,specularIntensityMap:Ct,transmission:Pt,transmissionMap:O,thicknessMap:Z,gradientMap:lt,opaque:I.transparent===!1&&I.blending===ao&&I.alphaToCoverage===!1,alphaMap:ft,alphaTest:It,alphaHash:yt,combine:I.combine,mapUv:ht&&f(I.map.channel),aoMapUv:Vt&&f(I.aoMap.channel),lightMapUv:Lt&&f(I.lightMap.channel),bumpMapUv:qt&&f(I.bumpMap.channel),normalMapUv:Yt&&f(I.normalMap.channel),displacementMapUv:Se&&f(I.displacementMap.channel),emissiveMapUv:Zt&&f(I.emissiveMap.channel),metalnessMapUv:me&&f(I.metalnessMap.channel),roughnessMapUv:Jt&&f(I.roughnessMap.channel),anisotropyMapUv:Ht&&f(I.anisotropyMap.channel),clearcoatMapUv:Q&&f(I.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&f(I.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(I.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&f(I.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(I.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(I.sheenRoughnessMap.channel),specularMapUv:rt&&f(I.specularMap.channel),specularColorMapUv:pt&&f(I.specularColorMap.channel),specularIntensityMapUv:Ct&&f(I.specularIntensityMap.channel),transmissionMapUv:O&&f(I.transmissionMap.channel),thicknessMapUv:Z&&f(I.thicknessMap.channel),alphaMapUv:ft&&f(I.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Yt||he),vertexNormals:!!D.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!D.attributes.uv&&(ht||ft),fog:!!w,useFog:I.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||D.attributes.normal===void 0&&Yt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:V,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:q,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:ht&&I.map.isVideoTexture===!0&&Ie.getTransfer(I.map.colorSpace)===be,decodeVideoTextureEmissive:Zt&&I.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(I.emissiveMap.colorSpace)===be,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===Ae,flipSided:I.side===en,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Kt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&I.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function m(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let B in I.defines)v.push(B),v.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(g(v,I),d(v,I)),v.push(I.customProgramCacheKey),v.join()}function g(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapPMREM),I.push(v.envMapMaxLod),I.push(v.envMapSize),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.diffuseRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.numSunLights),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numSunLightShadows),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbeGrids),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function d(I,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function x(I){let v=u[I.type],B;if(v){let M=Bi[v];B=bp.clone(M.uniforms)}else B=I.uniforms;return B}function y(I,v){let B=A.get(v);return B!==void 0?++B.usedTimes:(B=new oM(n,v,I,s),l.push(B),A.set(v,B)),B}function C(I){if(--I.usedTimes===0){let v=l.indexOf(I);l[v]=l[l.length-1],l.pop(),A.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:y,releaseProgram:C,releaseShaderCache:_,programs:l,dispose:E}}function AM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Jp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,m,g,d){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:m,renderOrder:u.renderOrder,z:g,group:d},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=m,x.renderOrder=u.renderOrder,x.z=g,x.group=d),t++,x}function c(u,f,p,m,g,d,x){x.reversedDepth===!0&&(g=-g);let y=a(u,f,p,m,g,d);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function l(u,f,p,m,g,d){let x=a(u,f,p,m,g,d);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function A(u,f){e.length>1&&e.sort(u||hM),i.length>1&&i.sort(f||Jp),s.length>1&&s.sort(f||Jp)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function uM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xp,n.set(i,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Mt};break;case"SpotLight":e={position:new U,direction:new U,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function dM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var pM=0;function gM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mM(n){let t=new fM,e=dM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new le,o=new le;function a(l){let A=0,h=0,u=0,f=0,p=0,m=0,g=0,d=0,x=0,y=0,C=0,_=0,E=0,I=0,v=0,B=0;l.sort(gM);for(let S=0,b=l.length;S<b;S++){let w=l[S],D=w.color,L=w.intensity,N=w.distance,F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===un?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)A+=D.r*L,h+=D.g*L,u+=D.b*L;else if(w.isSunLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let k=w.shadow,P=e.get(w);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=P,i.sunShadowMap[p]=F;let K=k.getViewportCount();for(let q=0;q<K;q++)i.sunShadowMatrix[m+q]=k.getMatrix(q),i.sunShadowCascade[m+q]=k._cascadeData[q];m+=K,p++}i.sun[f]=G,f++}else if(w.isDirectionalLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let k=w.shadow,P=e.get(w);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize=k.mapSize,i.directionalShadow[g]=P,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=w.shadow.matrix,_++}i.directional[g]=G,g++}else if(w.isSpotLight){let G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(D).multiplyScalar(L),G.distance=N,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,i.spot[x]=G;let k=w.shadow;if(w.map&&(i.spotLightMap[v]=w.map,v++,k.updateMatrices(w),w.castShadow&&B++),i.spotLightMatrix[x]=k.matrix,w.castShadow){let P=e.get(w);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize=k.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=F,I++}x++}else if(w.isRectAreaLight){let G=t.get(w);G.color.copy(D).multiplyScalar(L),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),i.rectArea[y]=G,y++}else if(w.isPointLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let k=w.shadow,P=e.get(w);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize=k.mapSize,P.shadowCameraNear=k.camera.near,P.shadowCameraFar=k.camera.far,i.pointShadow[d]=P,i.pointShadowMap[d]=F,i.pointShadowMatrix[d]=w.shadow.matrix,E++}i.point[d]=G,d++}else if(w.isHemisphereLight){let G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(L),G.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[C]=G,C++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qt.LTC_FLOAT_1,i.rectAreaLTC2=Qt.LTC_FLOAT_2):(i.rectAreaLTC1=Qt.LTC_HALF_1,i.rectAreaLTC2=Qt.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=h,i.ambient[2]=u;let M=i.hash;(M.sunLength!==f||M.directionalLength!==g||M.pointLength!==d||M.spotLength!==x||M.rectAreaLength!==y||M.hemiLength!==C||M.numSunShadows!==p||M.numDirectionalShadows!==_||M.numPointShadows!==E||M.numSpotShadows!==I||M.numSpotMaps!==v)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=d,i.hemi.length=C,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+v-B,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=B,M.sunLength=f,M.directionalLength=g,M.pointLength=d,M.spotLength=x,M.rectAreaLength=y,M.hemiLength=C,M.numSunShadows=p,M.numDirectionalShadows=_,M.numPointShadows=E,M.numSpotShadows=I,M.numSpotMaps=v,i.version=pM++)}function c(l,A){let h=0,u=0,f=0,p=0,m=0,g=0,d=A.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let C=l[x];if(C.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(d),h++}else if(C.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(d),u++}else if(C.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(d),p++}else if(C.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(d),o.identity(),r.copy(C.matrixWorld),r.premultiply(d),o.extractRotation(r),_.halfWidth.set(C.width*.5,0,0),_.halfHeight.set(0,C.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(C.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(d),f++}else if(C.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:i}}function Zp(n){let t=new mM(n),e=[],i=[],s=[];function r(h){A.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function IM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zp(n),t.set(s,[a])):r>=o.length?(a=new Zp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,yM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_M=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],jp=new le,za=new U,pu=new U;function EM(n,t,e){let i=new Ci,s=new Rt,r=new Rt,o=new Le,a=new so,c=new Cl,l={},A=e.maxTextureSize,h={[Tn]:en,[en]:Tn,[Ae]:Ae},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:xM,fragmentShader:CM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ft;p.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Xt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let d=this.type;this.render=function(E,I,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Zd&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let B=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),b=n.state;b.setBlending($s),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let w=d!==this.type;w&&I.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=E.length;D<L;D++){let N=E[D],F=N.shadow;if(F===void 0){te("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||w===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===oo){if(N.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new dn(s.x,s.y,{format:un,type:nn,minFilter:de,magFilter:de,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Ki(s.x,s.y,Je),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=mi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe}else N.isPointLight?(F.map=new Va(s.x),F.map.depthTexture=new _a(s.x,oi)):(F.map=new dn(s.x,s.y),F.map.depthTexture=new Ki(s.x,s.y,oi)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=mi,this.type===js?(F.map.depthTexture.compareFunction=k?nu:eu,F.map.depthTexture.minFilter=de,F.map.depthTexture.magFilter=de):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let P=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,v);let K=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let q=0;q<P;q++){let it=F.getCamera(q);if(N.isPointLight){let H=F.camera,et=F.matrix,W=N.distance||H.far;W!==H.far&&(H.far=W,H.updateProjectionMatrix()),za.setFromMatrixPosition(N.matrixWorld),H.position.copy(za),pu.copy(H.position),pu.add(yM[q]),H.up.copy(_M[q]),H.lookAt(pu),H.updateMatrixWorld(),et.makeTranslation(-za.x,-za.y,-za.z),jp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F._frustum.setFromProjectionMatrix(jp,H.coordinateSystem,H.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,q),n.clear();else{q===0&&(n.setRenderTarget(F.map),n.clear());let H=F.getViewport(q);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),b.viewport(o)}i=F.getFrustum(q),C(I,v,it,N,K,this.type)}F.isPointLightShadow!==!0&&this.type===oo&&x(F,v),F.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(B,M,S)};function x(E,I){let v=t.update(m);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new dn(s.x,s.y,{format:un,type:nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,v,u,m,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,v,f,m,null)}function y(E,I,v,B){let M=null,S=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)M=S;else if(M=v.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let b=M.uuid,w=I.uuid,D=l[b];D===void 0&&(D={},l[b]=D);let L=D[w];L===void 0&&(L=M.clone(),D[w]=L,I.addEventListener("dispose",_)),M=L}if(M.visible=I.visible,M.wireframe=I.wireframe,B===oo?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let b=n.properties.get(M);b.light=v}return M}function C(E,I,v,B,M,S){if(E.visible===!1)return;if(E.layers.test(M)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===oo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let D=t.update(E),L=E.material;if(Array.isArray(L)){let N=D.groups;for(let F=0,G=N.length;F<G;F++){let k=N[F],P=L[k.materialIndex];if(P&&P.visible){let K=y(E,P,B,S);E.onBeforeShadow(n,E,I,v,D,K,k),n.renderBufferDirect(v,null,D,K,E,k),E.onAfterShadow(n,E,I,v,D,K,k)}}}else if(L.visible){let N=y(E,L,B,S);E.onBeforeShadow(n,E,I,v,D,N,null),n.renderBufferDirect(v,null,D,N,E,null),E.onAfterShadow(n,E,I,v,D,N,null)}}let w=E.children;for(let D=0,L=w.length;D<L;D++)C(w[D],I,v,B,M,S)}function _(E){E.target.removeEventListener("dispose",_);for(let v in l){let B=l[v],M=E.target.uuid;M in B&&(B[M].dispose(),delete B[M])}}}function vM(n,t){function e(){let O=!1,Z=new Le,lt=null,ft=new Le(0,0,0,0);return{setMask:function(It){lt!==It&&!O&&(n.colorMask(It,It,It,It),lt=It)},setLocked:function(It){O=It},setClear:function(It,yt,Kt,dt,se){se===!0&&(It*=dt,yt*=dt,Kt*=dt),Z.set(It,yt,Kt,dt),ft.equals(Z)===!1&&(n.clearColor(It,yt,Kt,dt),ft.copy(Z))},reset:function(){O=!1,lt=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,Z=!1,lt=null,ft=null,It=null;return{setReversed:function(yt){if(Z!==yt){let Kt=t.get("EXT_clip_control");yt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Z=yt;let dt=It;It=null,this.setClear(dt)}},getReversed:function(){return Z},setTest:function(yt){yt?V(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(yt){lt!==yt&&!O&&(n.depthMask(yt),lt=yt)},setFunc:function(yt){if(Z&&(yt=Sp[yt]),ft!==yt){switch(yt){case tl:n.depthFunc(n.NEVER);break;case el:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=yt}},setLocked:function(yt){O=yt},setClear:function(yt){It!==yt&&(It=yt,Z&&(yt=1-yt),n.clearDepth(yt))},reset:function(){O=!1,lt=null,ft=null,It=null,Z=!1}}}function s(){let O=!1,Z=null,lt=null,ft=null,It=null,yt=null,Kt=null,dt=null,se=null;return{setTest:function(zt){O||(zt?V(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(zt){Z!==zt&&!O&&(n.stencilMask(zt),Z=zt)},setFunc:function(zt,St,re){(lt!==zt||ft!==St||It!==re)&&(n.stencilFunc(zt,St,re),lt=zt,ft=St,It=re)},setOp:function(zt,St,re){(yt!==zt||Kt!==St||dt!==re)&&(n.stencilOp(zt,St,re),yt=zt,Kt=St,dt=re)},setLocked:function(zt){O=zt},setClear:function(zt){se!==zt&&(n.clearStencil(zt),se=zt)},reset:function(){O=!1,Z=null,lt=null,ft=null,It=null,yt=null,Kt=null,dt=null,se=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,A={},h={},u={},f=new WeakMap,p=[],m=null,g=!1,d=null,x=null,y=null,C=null,_=null,E=null,I=null,v=new Mt(0,0,0),B=0,M=!1,S=null,b=null,w=null,D=null,L=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=G>=2);let P=null,K={},q=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),H=new Le().fromArray(q),et=new Le().fromArray(it);function W(O,Z,lt,ft){let It=new Uint8Array(4),yt=n.createTexture();n.bindTexture(O,yt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<lt;Kt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(Z+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return yt}let J={};J[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(Vr),Yt(!1),Se(Ph),V(n.CULL_FACE),Lt($s);function V(O){A[O]!==!0&&(n.enable(O),A[O]=!0)}function j(O){A[O]!==!1&&(n.disable(O),A[O]=!1)}function ut(O,Z){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[O]===Z?!1:(n.bindFramebuffer(O,Z),u[O]=Z,!0)}function ht(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function _t(O,Z){let lt=p,ft=!1;if(O){lt=f.get(Z),lt===void 0&&(lt=[],f.set(Z,lt));let It=O.textures;if(lt.length!==It.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Kt=It.length;yt<Kt;yt++)lt[yt]=n.COLOR_ATTACHMENT0+yt;lt.length=It.length,ft=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(lt)}function Et(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let mt={[tr]:n.FUNC_ADD,[jd]:n.FUNC_SUBTRACT,[$d]:n.FUNC_REVERSE_SUBTRACT};mt[tp]=n.MIN,mt[Ql]=n.MAX;let Vt={[ep]:n.ZERO,[Fa]:n.ONE,[np]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[sp]:n.DST_ALPHA,[ip]:n.ONE_MINUS_SRC_COLOR,[Na]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[hp]:n.CONSTANT_ALPHA,[up]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(O,Z,lt,ft,It,yt,Kt,dt,se,zt){if(O===$s){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(V(n.BLEND),g=!0),O!==co){if(O!==d||zt!==M){if((x!==tr||_!==tr)&&(n.blendEquation(n.FUNC_ADD),x=tr,_=tr),zt)switch(O){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",O);break}else switch(O){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",O);break}y=null,C=null,E=null,I=null,v.set(0,0,0),B=0,d=O,M=zt}return}It=It||Z,yt=yt||lt,Kt=Kt||ft,(Z!==x||It!==_)&&(n.blendEquationSeparate(mt[Z],mt[It]),x=Z,_=It),(lt!==y||ft!==C||yt!==E||Kt!==I)&&(n.blendFuncSeparate(Vt[lt],Vt[ft],Vt[yt],Vt[Kt]),y=lt,C=ft,E=yt,I=Kt),(dt.equals(v)===!1||se!==B)&&(n.blendColor(dt.r,dt.g,dt.b,se),v.copy(dt),B=se),d=O,M=!1}function qt(O,Z){O.side===Ae?j(n.CULL_FACE):V(n.CULL_FACE);let lt=O.side===en;Z&&(lt=!lt),Yt(lt),O.blending===ao&&O.transparent===!1?Lt($s):Lt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;a.setTest(ft),ft&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function Se(O){O!==Jd?(V(n.CULL_FACE),O!==b&&(O===Ph?n.cullFace(n.BACK):O===Xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),b=O}function Zt(O){O!==w&&(F&&n.lineWidth(O),w=O)}function me(O,Z,lt){O?(V(n.POLYGON_OFFSET_FILL),(D!==Z||L!==lt)&&(D=Z,L=lt,o.getReversed()&&(Z=-Z,lt=-lt),n.polygonOffset(Z,lt))):j(n.POLYGON_OFFSET_FILL)}function Jt(O){O?V(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function he(O){O===void 0&&(O=n.TEXTURE0+N-1),P!==O&&(n.activeTexture(O),P=O)}function z(O,Z,lt){lt===void 0&&(P===null?lt=n.TEXTURE0+N-1:lt=P);let ft=K[lt];ft===void 0&&(ft={type:void 0,texture:void 0},K[lt]=ft),(ft.type!==O||ft.texture!==Z)&&(P!==lt&&(n.activeTexture(lt),P=lt),n.bindTexture(O,Z||J[O]),ft.type=O,ft.texture=Z)}function Ce(){let O=K[P];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function ae(){try{n.compressedTexImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function xt(){try{n.texSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function ce(){try{n.texSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Q(){try{n.texStorage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function At(){try{n.texImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function at(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function nt(O,Z){h[O]!==Z&&(n.pixelStorei(O,Z),h[O]=Z)}function ct(O){H.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function st(O){et.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function rt(O,Z){let lt=l.get(Z);lt===void 0&&(lt=new WeakMap,l.set(Z,lt));let ft=lt.get(O);ft===void 0&&(ft=n.getUniformBlockIndex(Z,O.name),n.uniformBlockBinding(Z,ft,ft),lt.set(O,ft))}function pt(O,Z,lt){let It=l.get(Z).get(O);c[It]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,lt),c[It]=lt)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),A={},h={},P=null,K={},u={},c={},f=new WeakMap,p=[],m=null,g=!1,d=null,x=null,y=null,C=null,_=null,E=null,I=null,v=new Mt(0,0,0),B=0,M=!1,S=null,b=null,w=null,D=null,L=null,H.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:j,bindFramebuffer:ut,getBoundFramebuffer:ht,drawBuffers:_t,useProgram:Et,setBlending:Lt,setMaterial:qt,setFlipSided:Yt,setCullFace:Se,setLineWidth:Zt,setPolygonOffset:me,setScissorTest:Jt,activeTexture:he,bindTexture:z,unbindTexture:Ce,compressedTexImage2D:fe,compressedTexImage3D:ae,texImage2D:X,texImage3D:At,pixelStorei:nt,getParameter:at,updateUBOMapping:rt,uniformBlockBinding:pt,texStorage2D:Q,texStorage3D:T,texSubImage2D:xt,texSubImage3D:ce,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ht,scissor:ct,viewport:st,reset:Ct}}function MM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,A=new WeakMap,h=new Set,u,f=new WeakMap,p=new Set,m=new FinalizationRegistry(Q=>p.delete(Q)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(Q,T){return g?new OffscreenCanvas(Q,T):Wr("canvas")}function x(Q,T,X){let At=1,at=Ht(Q);if((at.width>X||at.height>X)&&(At=X/Math.max(at.width,at.height)),At<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let nt=Math.floor(At*at.width),ct=Math.floor(At*at.height);u===void 0&&(u=d(nt,ct));let st=T?d(nt,ct):u;return st.width=nt,st.height=ct,st.getContext("2d").drawImage(Q,0,0,nt,ct),te("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+ct+")."),st}else return"data"in Q&&te("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),Q;return Q}function y(Q){return Q.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Q.generateMipmaps}function C(Q){n.generateMipmap(Q)}function _(Q){return Q.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?n.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(Q,T,X,At,at,nt=!1){if(Q!==null){if(n[Q]!==void 0)return n[Q];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let ct;At&&(ct=t.get("EXT_texture_norm16"),ct||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=T;if(T===n.RED&&(X===n.FLOAT&&(st=n.R32F),X===n.HALF_FLOAT&&(st=n.R16F),X===n.UNSIGNED_BYTE&&(st=n.R8),X===n.UNSIGNED_SHORT&&ct&&(st=ct.R16_EXT),X===n.SHORT&&ct&&(st=ct.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.R8UI),X===n.UNSIGNED_SHORT&&(st=n.R16UI),X===n.UNSIGNED_INT&&(st=n.R32UI),X===n.BYTE&&(st=n.R8I),X===n.SHORT&&(st=n.R16I),X===n.INT&&(st=n.R32I)),T===n.RG&&(X===n.FLOAT&&(st=n.RG32F),X===n.HALF_FLOAT&&(st=n.RG16F),X===n.UNSIGNED_BYTE&&(st=n.RG8),X===n.UNSIGNED_SHORT&&ct&&(st=ct.RG16_EXT),X===n.SHORT&&ct&&(st=ct.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RG8UI),X===n.UNSIGNED_SHORT&&(st=n.RG16UI),X===n.UNSIGNED_INT&&(st=n.RG32UI),X===n.BYTE&&(st=n.RG8I),X===n.SHORT&&(st=n.RG16I),X===n.INT&&(st=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RGB8UI),X===n.UNSIGNED_SHORT&&(st=n.RGB16UI),X===n.UNSIGNED_INT&&(st=n.RGB32UI),X===n.BYTE&&(st=n.RGB8I),X===n.SHORT&&(st=n.RGB16I),X===n.INT&&(st=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),X===n.UNSIGNED_INT&&(st=n.RGBA32UI),X===n.BYTE&&(st=n.RGBA8I),X===n.SHORT&&(st=n.RGBA16I),X===n.INT&&(st=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&ct&&(st=ct.RGB16_EXT),X===n.SHORT&&ct&&(st=ct.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),T===n.RGBA){let rt=nt?Kr:Ie.getTransfer(at);X===n.FLOAT&&(st=n.RGBA32F),X===n.HALF_FLOAT&&(st=n.RGBA16F),X===n.UNSIGNED_BYTE&&(st=rt===be?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ct&&(st=ct.RGBA16_EXT),X===n.SHORT&&ct&&(st=ct.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function I(Q,T){let X;return Q?T===null||T===oi||T===er?X=n.DEPTH24_STENCIL8:T===Je?X=n.DEPTH32F_STENCIL8:T===Ji&&(X=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===er?X=n.DEPTH_COMPONENT24:T===Je?X=n.DEPTH_COMPONENT32F:T===Ji&&(X=n.DEPTH_COMPONENT16),X}function v(Q,T){return y(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==Fe&&Q.minFilter!==de?Math.log2(Math.max(T.width,T.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?T.mipmaps.length:1}function B(Q){let T=new WeakRef(Q);i.get(Q).__ref=T,p.add(T),m.register(Q,T,T)}function M(Q){let T=i.get(Q).__ref;T!==void 0&&(p.delete(T),m.unregister(T))}function S(Q){w(Q.target)}function b(Q){D(Q.target)}function w(Q){Q.removeEventListener("dispose",S),M(Q),N(Q),Q.isVideoTexture&&A.delete(Q),Q.isHTMLTexture&&h.delete(Q)}function D(Q){Q.removeEventListener("dispose",b),M(Q),G(Q)}function L(){for(let Q of p){let T=Q.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):w(T))}p.clear(),h.clear()}function N(Q){let T=i.get(Q);if(T.__webglInit===void 0)return;let X=Q.source,At=f.get(X);if(At){let at=At[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&F(Q),Object.keys(At).length===0&&f.delete(X)}i.remove(Q)}function F(Q){let T=i.get(Q);n.deleteTexture(T.__webglTexture);let X=Q.source,At=f.get(X);delete At[T.__cacheKey],o.memory.textures--}function G(Q){let T=i.get(Q);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=Q.depthTexture;if(X&&X.renderTarget===Q&&w(X),Q.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let nt=0;nt<T.__webglFramebuffer[at].length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[at][nt]);else n.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)n.deleteFramebuffer(T.__webglFramebuffer[at]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let At=Q.textures;for(let at=0,nt=At.length;at<nt;at++){let ct=i.get(At[at]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),o.memory.textures--),i.remove(At[at])}i.remove(Q)}let k=0;function P(){k=0}function K(){return k}function q(Q){k=Q}function it(){let Q=k;return Q>=s.maxTextures&&te("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,Q}function H(Q){let T=[];return T.push(Q.wrapS),T.push(Q.wrapT),T.push(Q.wrapR||0),T.push(Q.magFilter),T.push(Q.minFilter),T.push(Q.anisotropy),T.push(Q.internalFormat),T.push(Q.format),T.push(Q.type),T.push(Q.generateMipmaps),T.push(Q.mipmapsAutoUpdate),T.push(Q.premultiplyAlpha),T.push(Q.flipY),T.push(Q.unpackAlignment),T.push(Q.colorSpace),T.join()}function et(Q,T){let X=i.get(Q);if(Q.isVideoTexture&&ce(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&X.__version!==Q.version){let At=Q.image;if(At===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(X,Q,T);return}}else Q.isExternalTexture&&(X.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function W(Q,T){let X=i.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&X.__version!==Q.version){Lt(X,Q,T);return}else Q.isExternalTexture&&(X.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function J(Q,T){let X=i.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&X.__version!==Q.version){Lt(X,Q,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function V(Q,T){let X=i.get(Q);if(Q.version>0&&X.__version!==Q.version){qt(X,Q,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let j={[ze]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},ut={[Fe]:n.NEAREST,[lo]:n.NEAREST_MIPMAP_NEAREST,[Xh]:n.NEAREST_MIPMAP_LINEAR,[de]:n.LINEAR,[pp]:n.LINEAR_MIPMAP_NEAREST,[Ue]:n.LINEAR_MIPMAP_LINEAR},ht={[xp]:n.NEVER,[iu]:n.ALWAYS,[Cp]:n.LESS,[eu]:n.LEQUAL,[yp]:n.EQUAL,[nu]:n.GEQUAL,[_p]:n.GREATER,[Ep]:n.NOTEQUAL};function _t(Q,T){let X=T.magFilter,At=T.minFilter;if(T.type===Je&&T.format!==mi&&T.format!==vi&&t.has("OES_texture_float_linear")===!1&&((X!==Fe||At!==Fe&&At!==lo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Fe,At=At!==Fe&&At!==de&&T.mipmaps.length>0?lo:Fe),n.texParameteri(Q,n.TEXTURE_WRAP_S,j[T.wrapS]),n.texParameteri(Q,n.TEXTURE_WRAP_T,j[T.wrapT]),(Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Q,n.TEXTURE_WRAP_R,j[T.wrapR]),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,ut[X]),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,ut[At]),T.compareFunction&&(n.texParameteri(Q,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Q,n.TEXTURE_COMPARE_FUNC,ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==Xh&&T.minFilter!==Ue||T.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(Q,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Et(Q,T){let X=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,T.addEventListener("dispose",S),B(T));let At=T.source,at=f.get(At);at===void 0&&(at={},f.set(At,at));let nt=H(T);if(nt!==Q.__cacheKey){at[nt]===void 0&&(at[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[nt].usedTimes++;let ct=at[Q.__cacheKey];ct!==void 0&&(at[Q.__cacheKey].usedTimes--,ct.usedTimes===0&&F(T)),Q.__cacheKey=nt,Q.__webglTexture=at[nt].texture}return X}function mt(Q,T,X){return Math.floor(Math.floor(Q/X)/T)}function Vt(Q,T,X,At){let nt=Q.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,At,T.data);else{nt.sort((Ct,O)=>Ct.start-O.start);let ct=0;for(let Ct=1;Ct<nt.length;Ct++){let O=nt[ct],Z=nt[Ct],lt=O.start+O.count,ft=mt(Z.start,T.width,4),It=mt(O.start,T.width,4);Z.start<=lt+1&&ft===It&&mt(Z.start+Z.count-1,T.width,4)===ft?O.count=Math.max(O.count,Z.start+Z.count-O.start):(++ct,nt[ct]=Z)}nt.length=ct+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,O=nt.length;Ct<O;Ct++){let Z=nt[Ct],lt=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),It=lt%T.width,yt=Math.floor(lt/T.width),Kt=ft,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,It,yt,Kt,dt,X,At,T.data)}Q.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function Lt(Q,T,X){let At=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(At=n.TEXTURE_3D);let at=Et(Q,T),nt=T.source;e.bindTexture(At,Q.__webglTexture,n.TEXTURE0+X);let ct=i.get(nt);if(nt.version!==ct.__version||at===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let dt=Ie.getPrimaries(Ie.workingColorSpace),se=T.colorSpace===Yn?null:Ie.getPrimaries(T.colorSpace),zt=T.colorSpace===Yn||dt===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=x(T.image,!1,s.maxTextureSize);rt=Pt(T,rt);let pt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),O=E(T.internalFormat,pt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);_t(At,T);let Z,lt=T.mipmaps,ft=T.isVideoTexture!==!0,It=ct.__version===void 0||at===!0,yt=nt.dataReady,Kt=v(T,rt);if(T.isDepthTexture)O=I(T.format===vi,T.type),It&&(ft?e.texStorage2D(n.TEXTURE_2D,1,O,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,O,rt.width,rt.height,0,pt,Ct,null));else if(T.isDataTexture)if(lt.length>0){ft&&It&&e.texStorage2D(n.TEXTURE_2D,Kt,O,lt[0].width,lt[0].height);for(let dt=0,se=lt.length;dt<se;dt++)Z=lt[dt],ft?yt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Z.width,Z.height,pt,Ct,Z.data):e.texImage2D(n.TEXTURE_2D,dt,O,Z.width,Z.height,0,pt,Ct,Z.data);T.generateMipmaps=!1}else ft?(It&&e.texStorage2D(n.TEXTURE_2D,Kt,O,rt.width,rt.height),yt&&Vt(T,rt,pt,Ct)):e.texImage2D(n.TEXTURE_2D,0,O,rt.width,rt.height,0,pt,Ct,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,O,lt[0].width,lt[0].height,rt.depth);for(let dt=0,se=lt.length;dt<se;dt++)if(Z=lt[dt],T.format!==sn)if(pt!==null)if(ft){if(yt)if(T.layerUpdates.size>0){let zt=fu(Z.width,Z.height,T.format,T.type);for(let St of T.layerUpdates){let re=Z.data.subarray(St*zt/Z.data.BYTES_PER_ELEMENT,(St+1)*zt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,St,Z.width,Z.height,1,pt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Z.width,Z.height,rt.depth,pt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,O,Z.width,Z.height,rt.depth,0,Z.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Z.width,Z.height,rt.depth,pt,Ct,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,O,Z.width,Z.height,rt.depth,0,pt,Ct,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&It&&e.texStorage2D(n.TEXTURE_2D,Kt,O,lt[0].width,lt[0].height);for(let dt=0,se=lt.length;dt<se;dt++)Z=lt[dt],T.format!==sn?pt!==null?ft?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Z.width,Z.height,pt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,O,Z.width,Z.height,0,Z.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?yt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Z.width,Z.height,pt,Ct,Z.data):e.texImage2D(n.TEXTURE_2D,dt,O,Z.width,Z.height,0,pt,Ct,Z.data)}else if(T.isDataArrayTexture)if(ft){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,O,rt.width,rt.height,rt.depth),yt)if(T.layerUpdates.size>0){let dt=fu(rt.width,rt.height,T.format,T.type);for(let se of T.layerUpdates){let zt=rt.data.subarray(se*dt/rt.data.BYTES_PER_ELEMENT,(se+1)*dt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,rt.width,rt.height,1,pt,Ct,zt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ct,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,rt.width,rt.height,rt.depth,0,pt,Ct,rt.data);else if(T.isData3DTexture)ft?(It&&e.texStorage3D(n.TEXTURE_3D,Kt,O,rt.width,rt.height,rt.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ct,rt.data)):e.texImage3D(n.TEXTURE_3D,0,O,rt.width,rt.height,rt.depth,0,pt,Ct,rt.data);else if(T.isFramebufferTexture){if(It)if(ft)e.texStorage2D(n.TEXTURE_2D,Kt,O,rt.width,rt.height);else{let dt=rt.width,se=rt.height;for(let zt=0;zt<Kt;zt++)e.texImage2D(n.TEXTURE_2D,zt,O,dt,se,0,pt,Ct,null),dt>>=1,se>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==dt){dt.appendChild(rt),h.add(T),dt.onpaint=re=>{let De=re.changedElements;for(let wn of h)De.includes(wn.image)&&(wn.needsUpdate=!0)},dt.requestPaint();return}let se;try{se=dt.getElementImageDefaultSize(rt)}catch(re){if(re.name!=="InvalidStateError")throw re;dt.requestPaint();return}let zt=Math.ceil(se.width),St=Math.ceil(se.height);if(zt===0||St===0)return;(It||Q.__width!==zt||Q.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,zt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),Q.__width=zt,Q.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,rt,{width:zt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&It){let dt=Ht(lt[0]);e.texStorage2D(n.TEXTURE_2D,Kt,O,dt.width,dt.height)}for(let dt=0,se=lt.length;dt<se;dt++)Z=lt[dt],ft?yt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,pt,Ct,Z):e.texImage2D(n.TEXTURE_2D,dt,O,pt,Ct,Z);T.generateMipmaps=!1}else if(ft){if(It){let dt=Ht(rt);e.texStorage2D(n.TEXTURE_2D,Kt,O,dt.width,dt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Ct,rt)}else e.texImage2D(n.TEXTURE_2D,0,O,pt,Ct,rt);y(T)&&T.mipmapsAutoUpdate===!0&&C(At),ct.__version=nt.version,T.onUpdate&&T.onUpdate(T)}Q.__version=T.version}function qt(Q,T,X){if(T.image.length!==6)return;let At=Et(Q,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+X);let nt=i.get(at);if(at.version!==nt.__version||At===!0){e.activeTexture(n.TEXTURE0+X);let ct=Ie.getPrimaries(Ie.workingColorSpace),st=T.colorSpace===Yn?null:Ie.getPrimaries(T.colorSpace),rt=T.colorSpace===Yn||ct===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,O=[];for(let St=0;St<6;St++)!pt&&!Ct?O[St]=x(T.image[St],!0,s.maxCubemapSize):O[St]=Ct?T.image[St].image:T.image[St],O[St]=Pt(T,O[St]);let Z=O[0],lt=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),It=E(T.internalFormat,lt,ft,T.normalized,T.colorSpace),yt=T.isVideoTexture!==!0,Kt=nt.__version===void 0||At===!0,dt=at.dataReady,se=v(T,Z);_t(n.TEXTURE_CUBE_MAP,T);let zt;if(T.isDepthTexture){if(It=I(T.format===vi,T.type),Kt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,Z.width,Z.height,0,lt,ft,null)}else if(pt){yt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,se,It,Z.width,Z.height);for(let St=0;St<6;St++){zt=O[St].mipmaps;for(let re=0;re<zt.length;re++){let De=zt[re];T.format!==sn?lt!==null?yt?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,De.width,De.height,lt,De.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,It,De.width,De.height,0,De.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,De.width,De.height,lt,ft,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,It,De.width,De.height,0,lt,ft,De.data)}}}else{if(zt=T.mipmaps,yt&&Kt){zt.length>0&&se++;let St=Ht(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,se,It,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,O[St].width,O[St].height,lt,ft,O[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,O[St].width,O[St].height,0,lt,ft,O[St].data);for(let re=0;re<zt.length;re++){let wn=zt[re].image[St].image;yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,wn.width,wn.height,lt,ft,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,It,wn.width,wn.height,0,lt,ft,wn.data)}}else{yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,ft,O[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,lt,ft,O[St]);for(let re=0;re<zt.length;re++){let De=zt[re];yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,lt,ft,De.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,It,lt,ft,De.image[St])}}}y(T)&&T.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),nt.__version=at.version,T.onUpdate&&T.onUpdate(T)}Q.__version=T.version}function Yt(Q,T,X,At,at,nt){let ct=r.convert(X.format,X.colorSpace),st=r.convert(X.type),rt=E(X.internalFormat,ct,st,X.normalized,X.colorSpace),pt=i.get(T),Ct=i.get(X);if(Ct.__renderTarget=T,!pt.__hasExternalTextures){let O=Math.max(1,T.width>>nt),Z=Math.max(1,T.height>>nt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,rt,O,Z,T.depth,0,ct,st,null):e.texImage2D(at,nt,rt,O,Z,0,ct,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,Q),xt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,at,Ct.__webglTexture,0,ae(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,at,Ct.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(Q,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,Q),T.depthBuffer){let At=T.depthTexture,at=At&&At.isDepthTexture?At.type:null,nt=I(T.stencilBuffer,at),ct=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(T),nt,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(T),nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,nt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,Q)}else{let At=T.textures;for(let at=0;at<At.length;at++){let nt=At[at],ct=r.convert(nt.format,nt.colorSpace),st=r.convert(nt.type),rt=E(nt.internalFormat,ct,st,nt.normalized,nt.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(T),rt,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(T),rt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,rt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(Q,T,X){let At=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,Q),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(T.depthTexture);at.__renderTarget=T;let nt=At?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||nt.width!==T.width||nt.height!==T.height)&&(nt.width=T.width,nt.height=T.height,T.depthTexture.needsUpdate=!0),At?V(T.depthTexture,0):et(T.depthTexture,0);let ct=at.__webglTexture,st=ae(T),rt=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pt=T.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===mi)xt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,rt,ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,pt,rt,ct,0);else if(T.depthTexture.format===vi)xt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,rt,ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,pt,rt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(Q){let T=i.get(Q),X=Q.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==Q.depthTexture){let At=Q.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),At){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,At.removeEventListener("dispose",at)};At.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=At}if(Q.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let At=0;At<6;At++)Zt(T.__webglFramebuffer[At],Q,At);else Q.texture.mipmaps.length>0?Zt(T.__webglFramebuffer[0],Q,0):Zt(T.__webglFramebuffer,Q,0);else if(X){T.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[At]),T.__webglDepthbuffer[At]===void 0)T.__webglDepthbuffer[At]=n.createRenderbuffer(),Se(T.__webglDepthbuffer[At],Q,!1);else{let at=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,nt)}}else if(Q.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Se(T.__webglDepthbuffer,Q,!1);else{let at=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(Q,T,X){let At=i.get(Q);T!==void 0&&Yt(At.__webglFramebuffer,Q,Q.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&me(Q)}function he(Q){let T=Q.texture,X=i.get(Q),At=i.get(T);Q.addEventListener("dispose",b),B(Q);let at=Q.textures,nt=Q.isWebGLCubeRenderTarget===!0,ct=at.length>1;if(ct||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=T.version,o.memory.textures++),nt){X.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps.length>0){X.__webglFramebuffer[st]=[];for(let rt=0;rt<T.mipmaps.length;rt++)X.__webglFramebuffer[st][rt]=n.createFramebuffer()}else X.__webglFramebuffer[st]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)X.__webglFramebuffer[st]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ct)for(let st=0,rt=at.length;st<rt;st++){let pt=i.get(at[st]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(Q.samples>0&&xt(Q)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];X.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[st]);let pt=r.convert(rt.format,rt.colorSpace),Ct=r.convert(rt.type),O=E(rt.internalFormat,pt,Ct,rt.normalized,rt.colorSpace,Q.isXRRenderTarget===!0),Z=ae(Q);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,O,Q.width,Q.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,X.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),Q.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(X.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),_t(n.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Yt(X.__webglFramebuffer[st][rt],Q,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Yt(X.__webglFramebuffer[st],Q,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);y(T)?C(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let st=0,rt=at.length;st<rt;st++){let pt=at[st],Ct=i.get(pt),O=n.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(O=Q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Ct.__webglTexture),_t(O,pt),Yt(X.__webglFramebuffer,Q,pt,n.COLOR_ATTACHMENT0+st,O,0),y(pt)&&C(O)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(st=Q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,At.__webglTexture),_t(st,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Yt(X.__webglFramebuffer[rt],Q,T,n.COLOR_ATTACHMENT0,st,rt);else Yt(X.__webglFramebuffer,Q,T,n.COLOR_ATTACHMENT0,st,0);y(T)?C(st):T.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}Q.depthBuffer&&me(Q)}function z(Q){let T=Q.textures;for(let X=0,At=T.length;X<At;X++){let at=T[X];if(y(at)&&at.mipmapsAutoUpdate===!0){let nt=_(Q),ct=i.get(at).__webglTexture;e.bindTexture(nt,ct),C(nt),e.unbindTexture()}}}let Ce=[];function fe(Q){if(Q.samples>0){if(xt(Q)===!1){let T=Q.textures,X=Q.width,At=Q.height,at=n.COLOR_BUFFER_BIT,nt=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(Q),st=T.length>1;if(st)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Ct=i.get(T[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,X,At,0,0,X,At,at,n.NEAREST),c===!0&&(Ce.length=0,Ce.push(n.COLOR_ATTACHMENT0+pt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&Ce.push(nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Ct=i.get(T[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&c){let T=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ae(Q){return Math.min(s.maxSamples,Q.samples)}function xt(Q){let T=i.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ce(Q){let T=o.render.frame;A.get(Q)!==T&&(A.set(Q,T),Q.update())}function Pt(Q,T){let X=Q.colorSpace,At=Q.format,at=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||X!==Hs&&X!==Yn&&(Ie.getTransfer(X)===be?(At!==sn||at!==oe)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",X)),T}function Ht(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(l.width=Q.naturalWidth||Q.width,l.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(l.width=Q.displayWidth,l.height=Q.displayHeight):(l.width=Q.width,l.height=Q.height),l}this.allocateTextureUnit=it,this.resetTextureUnits=P,this.getTextureUnits=K,this.setTextureUnits=q,this.setTexture2D=et,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Jt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=xt,this.dispose=L}function BM(n,t){function e(i,s=Yn){let r,o=Ie.getTransfer(s);if(i===oe)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ao)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ho)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===jh)return n.SHORT;if(i===Ji)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===Je)return n.FLOAT;if(i===nn)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===nr)return n.RGB;if(i===sn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===Ke)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===un)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===xs||i===Xi||i===Ga||i===Zi)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uo||i===Gl||i===Cs||i===ir)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ir)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===sr||i===rr||i===po||i===go||i===or||i===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fo||i===sr)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rr)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===po)return r.COMPRESSED_R11_EAC;if(i===go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===or)return r.COMPRESSED_RG11_EAC;if(i===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ji||i===kl||i===zl||i===Hl||i===ys||i===Vl||i===Kl||i===Yl||i===Wl||i===ql||i===Jl||i===Xl||i===Zl||i===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ji)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ys)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_s||i===$l||i===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_s)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xo||i===Co||i===ar||i===yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qe({vertexShader:SM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,h=null,u=null,f=null,p=null,m=typeof XRWebGLBinding<"u",g=new Eu,d={},x=e.getContextAttributes(),y=null,C=null,_=[],E=[],I=new Rt,v=null,B=null,M=new En;M.viewport=new Le;let S=new En;S.viewport=new Le;let b=[M,S],w=new Dl,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=_[H];return et===void 0&&(et=new jr,_[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=_[H];return et===void 0&&(et=new jr,_[H]=et),et.getGripSpace()},this.getHand=function(H){let et=_[H];return et===void 0&&(et=new jr,_[H]=et),et.getHandSpace()};function N(H){let et=E.indexOf(H.inputSource);if(et===-1)return;let W=_[et];W!==void 0&&(W.update(H.inputSource,H.frame,l||o),W.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let H=0;H<_.length;H++){let et=E[H];et!==null&&(E[H]=null,_[H].disconnect(et))}D=null,L=null,g.reset();for(let H in d)delete d[H];if(t.setRenderTarget(y),f=null,u=null,h=null,s=null,C=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(I.width,I.height,!1),B!==null){let H=B.camera;H.fov=B.fov,H.zoom=B.zoom,H.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,J=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=x.stencil?vi:mi,J=x.stencil?er:oi);let j={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(j),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new dn(u.textureWidth,u.textureHeight,{format:sn,type:oe,depthTexture:new Ki(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let W={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new dn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:oe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(H){for(let et=0;et<H.removed.length;et++){let W=H.removed[et],J=E.indexOf(W);J>=0&&(E[J]=null,_[J].disconnect(W))}for(let et=0;et<H.added.length;et++){let W=H.added[et],J=E.indexOf(W);if(J===-1){for(let j=0;j<_.length;j++)if(j>=E.length){E.push(W),J=j;break}else if(E[j]===null){E[j]=W,J=j;break}if(J===-1)break}let V=_[J];V&&V.connect(W)}}function k(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let et=H.near,W=H.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(W=g.depthFar)),w.near=S.near=M.near=et,w.far=S.far=M.far=W,(D!==w.near||L!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,L=w.far),w.layers.mask=H.layers.mask|6,M.layers.mask=w.layers.mask&-5,S.layers.mask=w.layers.mask&-3;let J=H.parent,V=w.cameras;k(w,J);for(let j=0;j<V.length;j++)k(V[j],J);w.projectionMatrix.copy(M.projectionMatrix),w.projectionMatrixInverse.copy(M.projectionMatrixInverse),B===null&&H.isPerspectiveCamera&&(B={camera:H,fov:H.fov,zoom:H.zoom}),P(H,w,J)};function P(H,et,W){W===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(W.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Jr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(H){return d[H]};let K=null;function q(H,et){if(A=et.getViewerPose(l||o),p=et,A!==null){let W=A.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let J=!1;W.length!==w.cameras.length&&(w.cameras.length=0,J=!0);for(let ht=0;ht<W.length;ht++){let _t=W[ht],Et=null;if(f!==null)Et=f.getViewport(_t);else{let Vt=h.getViewSubImage(u,_t);Et=Vt.viewport,ht===0&&(t.setRenderTargetTextures(C,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(C))}let mt=b[ht];mt===void 0&&(mt=new En,mt.layers.enable(ht),mt.viewport=new Le,b[ht]=mt),mt.matrix.fromArray(_t.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(_t.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Et.x,Et.y,Et.width,Et.height),ht===0&&(w.matrix.copy(mt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),J===!0&&w.cameras.push(mt)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let ht=h.getDepthInformation(W[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,s.renderState)}if(V&&V.includes("camera-access")&&m){t.state.unbindTexture(),h=i.getBinding();for(let ht=0;ht<W.length;ht++){let _t=W[ht].camera;if(_t){let Et=d[_t];Et||(Et=new Ea,d[_t]=Et);let mt=h.getCameraImage(_t);Et.sourceTexture=mt}}}}for(let W=0;W<_.length;W++){let J=E[W],V=_[W];J!==null&&V!==void 0&&V.update(J,et,l||o)}K&&K(H,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let it=new $p;it.setAnimationLoop(q),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}},bM=new le,l0=new ne;l0.set(-1,0,0,0,1,0,0,0,1);function TM(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Au(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,y,C){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),A(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&f(g,d,C)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),m(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,x,y):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===en&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===en&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),y=x.envMap,C=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(C)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(l0),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,x,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function A(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RM(n,t,e,i){let s={},r={};function o(x,y){let C=y.program;i.uniformBlockBinding(x,C,s[x.id])}function a(x,y){let C=s[x.id];C===void 0&&(p(x),C=c(x),s[x.id]=C,x.addEventListener("dispose",g));let _=y.program;i.updateUBOMapping(x,_);let E=t.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let y=n.createBuffer(),C=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],C=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,I=C.length;E<I;E++){let v=C[E];if(Array.isArray(v))for(let B=0,M=v.length;B<M;B++)A(v[B],E,B,_);else A(v,E,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function A(x,y,C,_){if(u(x,y,C,_)===!0){let E=x.__offset,I=x.value;if(Array.isArray(I)){let v=0;for(let B=0;B<I.length;B++){let M=I[B],S=m(M,!0);h(M,x.__data,v),v+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(I,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function h(x,y,C){typeof x=="number"||typeof x=="boolean"?y[C]=x:x.isMatrix3?(y[C]=x.elements[0],y[C+1]=x.elements[1],y[C+2]=x.elements[2],y[C+3]=0,y[C+4]=x.elements[3],y[C+5]=x.elements[4],y[C+6]=x.elements[5],y[C+7]=0,y[C+8]=x.elements[6],y[C+9]=x.elements[7],y[C+10]=x.elements[8],y[C+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-C),C):x.toArray(y,C)}function u(x,y,C,_){let E=x.value,I=y+"_"+C;if(Array.isArray(E)){_[I]===void 0&&(_[I]=[]);let v=_[I],B=!1;for(let M=0;M<E.length;M++)f(E[M],v,M)===!0&&(B=!0);return B}return f(E,_,I)}function f(x,y,C){if(y[C]===void 0)return typeof x=="number"||typeof x=="boolean"?y[C]=x:ArrayBuffer.isView(x)?y[C]=x.slice():y[C]=x.clone(),!0;{let _=y[C];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return y[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function p(x){let y=x.uniforms,C=0,_=16;for(let I=0,v=y.length;I<v;I++){let B=Array.isArray(y[I])?y[I]:[y[I]];for(let M=0,S=B.length;M<S;M++){let b=B[M],w=Array.isArray(b.value)?b.value:[b.value],D=Array.isArray(y[I])||Array.isArray(b.value),L=C;for(let F=0,G=w.length;F<G;F++){let k=w[F],P=m(k,D),K=C%_,q=K%P.boundary,it=K+q;C+=q,it!==0&&_-it<P.storage&&(C+=_-it),F===0&&(L=C),C+=P.storage}let N=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new N((C-L)/Float32Array.BYTES_PER_ELEMENT),b.__offset=L}}let E=C%_;return E>0&&(C+=_-E),x.__size=C,x.__cache={},this}function m(x,y){let C={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(C.boundary=4,C.storage=4):x.isVector2?(C.boundary=8,C.storage=8):x.isVector3||x.isColor?(C.boundary=16,C.storage=12):x.isVector4?(C.boundary=16,C.storage=16):x.isMatrix3?(C.boundary=16,C.storage=48):x.isMatrix4?(C.boundary=16,C.storage=64):x.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(C.boundary=16,C.storage=x.byteLength):te("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(x){let y=x.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}var DM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function QM(){return Mi===null&&(Mi=new Ne(DM,16,16,un,nn),Mi.name="DFG_LUT",Mi.minFilter=de,Mi.magFilter=de,Mi.wrapS=ni,Mi.wrapT=ni,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var oA=class{constructor(t={}){let{canvas:e=vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=oe}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=f,g=new Set([Ol,Pl,Ul]),d=new Set([oe,oi,Ji,er,Ll,Nl]),x=new Uint32Array(4),y=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,I=[],v=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1,b=null,w=null,D=null,L=null;this._outputColorSpace=xe;let N=0,F=0,G=null,k=-1,P=null,K=new Le,q=new Le,it=null,H=new Mt(0),et=0,W=e.width,J=e.height,V=1,j=null,ut=null,ht=new Le(0,0,W,J),_t=new Le(0,0,W,J),Et=!1,mt=new Ci,Vt=new hl,Lt=!1,qt=!1,Yt=new le,Se=new U,Zt=new Le,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function he(){return G===null?V:1}let z=i;function Ce(R,Y){return e.getContext(R,Y)}let fe,ae,xt,ce,Pt,Ht,Q,T,X,At,at,nt,ct,st,rt,pt,Ct,O,Z,lt,ft,It,yt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let Y="webgl2";if(z=Ce(Y,R),z===null)throw Ce(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(R){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),ee("WebGLRenderer: "+R.message),R}function Kt(){fe=new VE(z),fe.init(),ft=new BM(z,fe),ae=new QE(z,fe,t,ft),xt=new vM(z,fe),ae.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),w=z.createFramebuffer(),D=z.createFramebuffer(),L=z.createFramebuffer(),ce=new WE(z),Pt=new AM,Ht=new MM(z,fe,xt,Pt,ae,ft,ce),Q=new HE(M),T=new YC(z),It=new RE(z,T),X=new KE(z,T,ce,It),At=new JE(z,X,T,It,ce),O=new qE(z,ae,Ht),rt=new FE(Pt),at=new lM(M,Q,fe,ae,It,rt),nt=new TM(M,Pt),ct=new uM,st=new IM(fe),Ct=new TE(M,Q,xt,At,p,c),pt=new EM(M,At,ae),yt=new RM(z,ce,ae,xt),Z=new DE(z,fe,ce),lt=new YE(z,fe,ce),ce.programs=at.programs,M.capabilities=ae,M.extensions=fe,M.properties=Pt,M.renderLists=ct,M.shadowMap=pt,M.state=xt,M.info=ce}m!==oe&&(B=new ZE(m,e.width,e.height,a,s,r));let dt=new vu(M,z);this.xr=dt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R===void 0||R===V||(V=R,this.setSize(W,J,!1))},this.getSize=function(R){return R.set(W,J)},this.setSize=function(R,Y,ot=!0){if(dt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,J=Y,e.width=Math.floor(R*V),e.height=Math.floor(Y*V),ot===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(W*V,J*V).floor()},this.setDrawingBufferSize=function(R,Y,ot){W=R,J=Y,V=ot,e.width=Math.floor(R*ot),e.height=Math.floor(Y*ot),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(m===oe){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,Y,ot,tt){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,Y,ot,tt),xt.viewport(K.copy(ht).multiplyScalar(he()).round())},this.getScissor=function(R){return R.copy(_t)},this.setScissor=function(R,Y,ot,tt){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,Y,ot,tt),xt.scissor(q.copy(_t).multiplyScalar(he()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){xt.setScissorTest(Et=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ot=!0){let tt=0;if(R){let $=!1;if(G!==null){let Bt=G.texture.format;$=g.has(Bt)}if($){let Bt=G.texture.type,Nt=d.has(Bt),vt=Ct.getClearColor(),Tt=Ct.getClearAlpha(),Wt=vt.r,jt=vt.g,wt=vt.b;Nt?(x[0]=Wt,x[1]=jt,x[2]=wt,x[3]=Tt,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=Wt,y[1]=jt,y[2]=wt,y[3]=Tt,z.clearBufferiv(z.COLOR,0,y))}else tt|=z.COLOR_BUFFER_BIT}Y&&(tt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),b=R},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),B!==null&&B.dispose(),Ct.dispose(),ct.dispose(),st.dispose(),Ht.dispose(),Pt.dispose(),Q.dispose(),At.dispose(),X.dispose(),It.dispose(),yt.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Zo),dt.removeEventListener("sessionend",cn),Jn.stop()};function se(R){R.preventDefault(),ua("WebGLRenderer: Context Lost."),S=!0}function zt(){ua("WebGLRenderer: Context Restored."),S=!1;let R=ce.autoReset,Y=pt.enabled,ot=pt.autoUpdate,tt=pt.needsUpdate,$=pt.type;Kt(),ce.autoReset=R,pt.enabled=Y,pt.autoUpdate=ot,pt.needsUpdate=tt,pt.type=$}function St(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let Y=R.target;Y.removeEventListener("dispose",re),De(Y)}function De(R){wn(R),Pt.remove(R)}function wn(R){let Y=Pt.get(R).programs;Y!==void 0&&(Y.forEach(function(ot){at.releaseProgram(ot)}),(R.isShaderMaterial||R.isNodeMaterial)&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ot,tt,$,Bt){Y===null&&(Y=me);let Nt=$.isMesh&&$.matrixWorld.determinantAffine()<0,vt=$o(R,Y,ot,tt,$);xt.setMaterial(tt,Nt);let Tt=ot.index,Wt=1;if(tt.wireframe===!0){if(Tt=X.getWireframeAttribute(ot),Tt===void 0)return;Wt=2}let jt=ot.drawRange,wt=ot.attributes.position,Dt=jt.start*Wt,pe=(jt.start+jt.count)*Wt;Bt!==null&&(Dt=Math.max(Dt,Bt.start*Wt),pe=Math.min(pe,(Bt.start+Bt.count)*Wt)),Tt!==null?(Dt=Math.max(Dt,0),pe=Math.min(pe,Tt.count)):wt!=null&&(Dt=Math.max(Dt,0),pe=Math.min(pe,wt.count));let $t=pe-Dt;if($t<0||$t===1/0)return;It.setup($,tt,vt,ot,Tt);let Be,we=Z;if(Tt!==null&&(Be=T.get(Tt),we=lt,we.setIndex(Be)),$.isMesh)tt.wireframe===!0?(xt.setLineWidth(tt.wireframeLinewidth*he()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if($.isLine){let qe=tt.linewidth;qe===void 0&&(qe=1),xt.setLineWidth(qe*he()),$.isLineSegments?we.setMode(z.LINES):$.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else $.isPoints?we.setMode(z.POINTS):$.isSprite&&we.setMode(z.TRIANGLES);if($.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))we.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let qe=$._multiDrawStarts,Ot=$._multiDrawCounts,ln=$._multiDrawCount,Ee=Tt?T.get(Tt).bytesPerElement:1,fi=Pt.get(tt).currentProgram.getUniforms();for(let je=0;je<ln;je++)fi.setValue(z,"_gl_DrawID",je),we.render(qe[je]/Ee,Ot[je])}else if($.isInstancedMesh)we.renderInstances(Dt,$t,$.count);else if(ot.isInstancedBufferGeometry){let qe=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ot=Math.min(ot.instanceCount,qe);we.renderInstances(Dt,$t,Ot)}else we.render(Dt,$t)};function Jo(R,Y,ot,tt){b!==null&&R.isNodeMaterial&&b.setObject(tt,R),Lt===!0&&rt.setState(R,ot,!1),R.transparent===!0&&R.side===Ae&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Pn(R,Y,tt),R.side=Tn,R.needsUpdate=!0,Pn(R,Y,tt),R.side=Ae):Pn(R,Y,tt)}this.compile=function(R,Y,ot=null){ot===null&&(ot=R),b!==null&&b.renderStart(R,Y,ot),E=st.get(ot),E.init(Y),v.push(E),ot.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),R!==ot&&R.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),b!==null&&b.updateLights(E.state.lightsArray),qt=this.localClippingEnabled,Lt=rt.init(this.clippingPlanes,qt),Lt===!0&&rt.setGlobalState(this.clippingPlanes,Y),b!==null&&pt.render(E.state.shadowsArray,ot,Y);let tt=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Bt=$.material;if(Bt)if(Array.isArray(Bt))for(let Nt=0;Nt<Bt.length;Nt++){let vt=Bt[Nt];Jo(vt,ot,Y,$),tt.add(vt)}else Jo(Bt,ot,Y,$),tt.add(Bt)}),E=v.pop(),b!==null&&b.renderEnd(),tt},this.compileAsync=function(R,Y,ot=null){let tt=this.compile(R,Y,ot);return new Promise($=>{function Bt(){if(tt.forEach(function(Nt){let Tt=Pt.get(Nt).currentProgram;(Tt===void 0||Tt.isReady())&&tt.delete(Nt)}),tt.size===0){$(R);return}setTimeout(Bt,10)}fe.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Li=null;function Xo(R){Li&&Li(R)}function Zo(){Jn.stop()}function cn(){Jn.start()}let Jn=new $p;Jn.setAnimationLoop(Xo),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){Li=R,dt.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},dt.addEventListener("sessionstart",Zo),dt.addEventListener("sessionend",cn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b!==null&&b.renderStart(R,Y);let ot=dt.enabled===!0&&dt.isPresenting===!0,tt=B!==null&&(G===null||ot)&&B.begin(M,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Y),Y=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,Y,G),E=st.get(R,v.length),E.init(Y),E.state.textureUnits=Ht.getTextureUnits(),v.push(E),Yt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Vt.setFromArrayCamera(Y):mt.setFromProjectionMatrix(Yt,Gn,Y.reversedDepth),qt=this.localClippingEnabled,Lt=rt.init(this.clippingPlanes,qt),_=ct.get(R,I.length),_.init(),I.push(_),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Nt=M.xr.getDepthSensingMesh();Nt!==null&&Un(Nt,Y,-1/0,M.sortObjects)}Un(R,Y,0,M.sortObjects),_.finish(),b!==null&&b.updateLights(E.state.lightsArray),M.sortObjects===!0&&_.sort(j,ut),Jt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Jt&&Ct.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&rt.beginShadows();let $=E.state.shadowsArray;if(pt.render($,R,Y),Lt===!0&&rt.endShadows(),(tt&&B.hasRenderPass())===!1){let Nt=_.opaque,vt=_.transmissive;if(E.setupLights(),Y.isArrayCamera){let Tt=Y.cameras;if(vt.length>0)for(let Wt=0,jt=Tt.length;Wt<jt;Wt++){let wt=Tt[Wt];_c(Nt,vt,R,wt)}Jt&&Ct.render(R);for(let Wt=0,jt=Tt.length;Wt<jt;Wt++){let wt=Tt[Wt];Mr(_,R,wt,wt.viewport)}}else vt.length>0&&_c(Nt,vt,R,Y),Jt&&Ct.render(R),Mr(_,R,Y)}G!==null&&F===0&&(Ht.updateMultisampleRenderTarget(G),Ht.updateRenderTargetMipmap(G)),tt&&B.end(M),R.isScene===!0&&R.onAfterRender(M,R,Y),It.resetDefaultState(),k=-1,P=null,v.pop(),v.length>0?(E=v[v.length-1],Ht.setTextureUnits(E.state.textureUnits),Lt===!0&&rt.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,b!==null&&b.renderEnd()};function Un(R,Y,ot,tt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Nt=Y.isArrayCamera?Vt:mt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){tt&&Zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Yt);let vt=At.update(R),Tt=R.material;Tt.visible&&_.push(R,vt,Tt,ot,Zt.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=Y.isArrayCamera?Vt:mt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let vt=At.update(R),Tt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Zt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Zt.copy(vt.boundingSphere.center)),Zt.applyMatrix4(R.matrixWorld).applyMatrix4(Yt)),Array.isArray(Tt)){let Wt=vt.groups;for(let jt=0,wt=Wt.length;jt<wt;jt++){let Dt=Wt[jt],pe=Tt[Dt.materialIndex];pe&&pe.visible&&_.push(R,vt,pe,ot,Zt.z,Dt,Y)}}else Tt.visible&&_.push(R,vt,Tt,ot,Zt.z,null,Y)}}}let Bt=R.children;for(let Nt=0,vt=Bt.length;Nt<vt;Nt++)Un(Bt[Nt],Y,ot,tt)}function Mr(R,Y,ot,tt){let{opaque:$,transmissive:Bt,transparent:Nt}=R;E.setupLightsView(ot),Lt===!0&&rt.setGlobalState(M.clippingPlanes,ot),tt&&xt.viewport(K.copy(tt)),$.length>0&&Ls($,Y,ot),Bt.length>0&&Ls(Bt,Y,ot),Nt.length>0&&Ls(Nt,Y,ot),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function _c(R,Y,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[tt.id]===void 0){let Dt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[tt.id]=new dn(1,1,{generateMipmaps:!0,type:Dt?nn:oe,minFilter:Ue,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Bt=E.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||K;Bt.setSize(Nt.z*M.transmissionResolutionScale,Nt.w*M.transmissionResolutionScale);let vt=M.getRenderTarget(),Tt=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(Bt),M.getClearColor(H),et=M.getClearAlpha(),et<1&&M.setClearColor(16777215,.5),M.clear(),Jt&&Ct.render(ot);let jt=M.toneMapping;M.toneMapping=_i;let wt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),E.setupLightsView(tt),Lt===!0&&rt.setGlobalState(M.clippingPlanes,tt),Ls(R,ot,tt),Ht.updateMultisampleRenderTarget(Bt),Ht.updateRenderTargetMipmap(Bt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let pe=0,$t=Y.length;pe<$t;pe++){let Be=Y[pe],{object:we,geometry:qe,material:Ot,group:ln}=Be;if(Ot.side===Ae&&we.layers.test(tt.layers)){let Ee=Ot.side;Ot.side=en,Ot.needsUpdate=!0,os(we,ot,tt,qe,Ot,ln),Ot.side=Ee,Ot.needsUpdate=!0,Dt=!0}}Dt===!0&&(Ht.updateMultisampleRenderTarget(Bt),Ht.updateRenderTargetMipmap(Bt))}M.setRenderTarget(vt,Tt,Wt),M.setClearColor(H,et),wt!==void 0&&(tt.viewport=wt),M.toneMapping=jt}function Ls(R,Y,ot){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Bt=R.length;$<Bt;$++){let Nt=R[$],{object:vt,geometry:Tt,group:Wt}=Nt,jt=Nt.material;jt.allowOverride===!0&&tt!==null&&(jt=tt),vt.layers.test(ot.layers)&&os(vt,Y,ot,Tt,jt,Wt)}}function os(R,Y,ot,tt,$,Bt){b!==null&&$.isNodeMaterial&&b.setObject(R,$),R.onBeforeRender(M,Y,ot,tt,$,Bt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(M,Y,ot,tt,R,Bt),$.transparent===!0&&$.side===Ae&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,M.renderBufferDirect(ot,Y,tt,$,R,Bt),$.side=Tn,$.needsUpdate=!0,M.renderBufferDirect(ot,Y,tt,$,R,Bt),$.side=Ae):M.renderBufferDirect(ot,Y,tt,$,R,Bt),R.onAfterRender(M,Y,ot,tt,$,Bt)}function Ns(R){let Y=0;for(let ot of R)ot.texture!==null&&Y++;return Y}function Pn(R,Y,ot){Y.isScene!==!0&&(Y=me);let tt=Pt.get(R),$=E.state.lights,Bt=E.state.shadowsArray,Nt=$.state.version,vt=at.getParameters(R,$.state,Bt,Y,ot,E.state.lightProbeGridArray),Tt=at.getProgramCacheKey(vt),Wt=tt.programs;tt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;tt.envMap=Q.get(R.envMap||tt.environment,jt),tt.envMapRotation=tt.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",re),Wt=new Map,tt.programs=Wt,tt.programVariants=new Map);let wt=Wt.get(Tt);if(wt!==void 0){if(tt.currentProgram===wt&&tt.lightsStateVersion===Nt)return jo(R,vt),wt}else vt.uniforms=at.getUniforms(R),b!==null&&R.isNodeMaterial&&b.build(R,ot,vt),R.onBeforeCompile(vt,M),wt=at.acquireProgram(vt,Tt),Wt.set(Tt,wt),tt.uniforms=vt.uniforms;let Dt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=rt.uniform),jo(R,vt),tt.needsLights=nh(R),tt.lightsStateVersion=Nt,tt.needsLights&&(Dt.ambientLightColor.value=$.state.ambient,Dt.sunLights.value=$.state.sun,Dt.sunLightShadows.value=$.state.sunShadow,Dt.directionalLights.value=$.state.directional,Dt.directionalLightShadows.value=$.state.directionalShadow,Dt.spotLights.value=$.state.spot,Dt.spotLightShadows.value=$.state.spotShadow,Dt.rectAreaLights.value=$.state.rectArea,Dt.ltc_1.value=$.state.rectAreaLTC1,Dt.ltc_2.value=$.state.rectAreaLTC2,Dt.pointLights.value=$.state.point,Dt.pointLightShadows.value=$.state.pointShadow,Dt.hemisphereLights.value=$.state.hemi,Dt.sunShadowMatrix.value=$.state.sunShadowMatrix,Dt.sunShadowCascade.value=$.state.sunShadowCascade,Dt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Dt.spotLightMatrix.value=$.state.spotLightMatrix,Dt.spotLightMap.value=$.state.spotLightMap,Dt.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.numLightProbeGrids=Ns(E.state.lightProbeGridArray),tt.currentProgram=wt,tt.uniformsList=null,wt}function as(R,Y,ot,tt,$){let Bt=Pt.get(R),Nt=Bt.currentProgram.id+","+tt+","+$,vt=Bt.programVariants.get(Nt);return vt===void 0?(vt=Pn(R,Y,ot),Bt.programVariants.set(Nt,vt)):(Bt.currentProgram=vt,Bt.uniformsList=null,Bt.outputColorSpace=tt,Bt.toneMapping=$),vt}function ui(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Eo.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function jo(R,Y){let ot=Pt.get(R);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function $o(R,Y,ot,tt,$){Y.isScene!==!0&&(Y=me),Ht.resetTextureUnits();let Bt=Y.fog,Nt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,vt=G===null?M.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ie.workingColorSpace,Tt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Wt=Q.get(tt.envMap||Nt,Tt),jt=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,wt=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Dt=!!ot.morphAttributes.position,pe=!!ot.morphAttributes.normal,$t=!!ot.morphAttributes.color,Be=_i;tt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Be=M.toneMapping);let we=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,qe=we!==void 0?we.length:0,Ot=Pt.get(tt),ln=E.state.lights;if(Lt===!0&&(qt===!0||R!==P)){let Ge=R===P&&tt.id===k;rt.setState(tt,R,Ge)}let Ee=!1,fi=!1;tt.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==ln.state.version||$.isBatchedMesh&&Ot.batching===!1||!$.isBatchedMesh&&Ot.batching===!0||$.isBatchedMesh&&Ot.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ot.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ot.instancing===!1||!$.isInstancedMesh&&Ot.instancing===!0||$.isSkinnedMesh&&Ot.skinning===!1||!$.isSkinnedMesh&&Ot.skinning===!0||$.isInstancedMesh&&Ot.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ot.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ot.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ot.instancingMorph===!1&&$.morphTexture!==null||Ot.envMap!==Wt||tt.fog===!0&&Ot.fog!==Bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==rt.numPlanes||Ot.numIntersection!==rt.numIntersection)||Ot.vertexAlphas!==jt||Ot.vertexTangents!==wt||Ot.morphTargets!==Dt||Ot.morphNormals!==pe||Ot.morphColors!==$t||Ot.morphTargetsCount!==qe||Ot.numLightProbeGrids!==Ns(E.state.lightProbeGridArray)?Ee=!0:(Ot.outputColorSpace!==vt||Ot.toneMapping!==Be)&&(fi=!0):(Ee=!0,Ot.__version=tt.version);let je=Ot.currentProgram;(Ee===!0||fi===!0)&&(je=fi===!0?as(tt,Y,$,vt,Be):Pn(tt,Y,$),b&&tt.isNodeMaterial&&b.onUpdateProgram(tt,je,Ot));let Ec=!1,cs=!1,Us=!1,Me=je.getUniforms(),An=Ot.uniforms;if(xt.useProgram(je.program)&&(Ec=!0,cs=!0,Us=!0),tt.id!==k&&(k=tt.id,cs=!0),Ec||P!==R){xt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Me.setValue(z,"projectionMatrix",R.projectionMatrix),Me.setValue(z,"viewMatrix",R.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(z,Se.setFromMatrixPosition(R.matrixWorld)),ae.logarithmicDepthBuffer&&Me.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Me.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),P!==R&&(P=R,cs=!0,Us=!0)}if(Ot.needsLights&&(ln.state.sunShadowMap.length>0&&Me.setValue(z,"sunShadowMap",ln.state.sunShadowMap,Ht),ln.state.directionalShadowMap.length>0&&Me.setValue(z,"directionalShadowMap",ln.state.directionalShadowMap,Ht),ln.state.spotShadowMap.length>0&&Me.setValue(z,"spotShadowMap",ln.state.spotShadowMap,Ht),ln.state.pointShadowMap.length>0&&Me.setValue(z,"pointShadowMap",ln.state.pointShadowMap,Ht)),$.isSkinnedMesh){Me.setOptional(z,$,"bindMatrix"),Me.setOptional(z,$,"bindMatrixInverse");let Ge=$.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Me.setValue(z,"boneTexture",Ge.boneTexture,Ht))}$.isBatchedMesh&&(Me.setOptional(z,$,"batchingTexture"),Me.setValue(z,"batchingTexture",$._matricesTexture,Ht),Me.setOptional(z,$,"batchingIdTexture"),Me.setValue(z,"batchingIdTexture",$._indirectTexture,Ht),Me.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(z,"batchingColorTexture",$._colorsTexture,Ht));let Xn=ot.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&O.update($,ot,je),(cs||Ot.receiveShadow!==$.receiveShadow)&&(Ot.receiveShadow=$.receiveShadow,Me.setValue(z,"receiveShadow",$.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(An.envMapIntensity.value=Y.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=QM()),cs){if(Me.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ot.needsLights&&Br(An,Us),Bt&&tt.fog===!0&&nt.refreshFogUniforms(An,Bt),nt.refreshMaterialUniforms(An,tt,V,J,E.state.transmissionRenderTarget[R.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ge=C,$e=0;for(let di of E.state.lightProbeGridArray)di.texture!==null&&(Ge.textures[$e]=di.texture,Ge.min[$e]=di.boundingBox.min,Ge.max[$e]=di.boundingBox.max,Ge.resolution[$e]=di.resolution,Ge.intensity[$e]=di.intensity,$e++);for(let di in Ge)Ge[di].length=$e;An.probesSH.value=Ge.textures,An.probesMin.value=Ge.min,An.probesMax.value=Ge.max,An.probesResolution.value=Ge.resolution,An.probesIntensity.value=Ge.intensity}Eo.upload(z,ui(Ot),An,Ht)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Eo.upload(z,ui(Ot),An,Ht),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Me.setValue(z,"center",$.center),Me.setValue(z,"modelViewMatrix",$.modelViewMatrix),Me.setValue(z,"normalMatrix",$.normalMatrix),Me.setValue(z,"modelMatrix",$.matrixWorld),tt.uniformsGroups!==void 0){let Ge=tt.uniformsGroups;for(let $e=0,di=Ge.length;$e<di;$e++){let ld=Ge[$e];yt.update(ld,je),yt.bind(ld,je)}}return je}function Br(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function nh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,Y,ot){let tt=Pt.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Pt.get(R.texture).__webglTexture=Y,Pt.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let ot=Pt.get(R);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ot=0){G=R,N=Y,F=ot;let tt=null,$=!1,Bt=!1;if(R){let vt=Pt.get(R);if(vt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(z.FRAMEBUFFER,vt.__webglFramebuffer),K.copy(R.viewport),q.copy(R.scissor),it=R.scissorTest,xt.viewport(K),xt.scissor(q),xt.setScissorTest(it),k=-1;return}else if(vt.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(vt.__hasExternalTextures)Ht.rebindTextures(R,Pt.get(R.texture).__webglTexture,Pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let jt=R.depthTexture;if(vt.__boundDepthTexture!==jt){if(jt!==null&&Pt.has(jt)&&(R.width!==jt.image.width||R.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let Tt=R.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Bt=!0);let Wt=Pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[Y])?tt=Wt[Y][ot]:tt=Wt[Y],$=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?tt=Pt.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?tt=Wt[ot]:tt=Wt,K.copy(R.viewport),q.copy(R.scissor),it=R.scissorTest}else K.copy(ht).multiplyScalar(V).round(),q.copy(_t).multiplyScalar(V).round(),it=Et;if(ot!==0&&(tt=w),xt.bindFramebuffer(z.FRAMEBUFFER,tt)&&xt.drawBuffers(R,tt),xt.viewport(K),xt.scissor(q),xt.setScissorTest(it),$){let vt=Pt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt.__webglTexture,ot)}else if(Bt){let vt=Y;for(let Tt=0;Tt<R.textures.length;Tt++){let Wt=Pt.get(R.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,Wt.__webglTexture,ot,vt)}}else if(R!==null&&ot!==0){let vt=Pt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,ot)}k=-1};function ta(R){let Y=Pt.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=ae.textureFormatReadable(R.format),Y.__typeReadable=ae.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,ot,tt,$,Bt,Nt,vt=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Wt=xt.getBoundFramebuffer(z.READ_FRAMEBUFFER);xt.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);try{let jt=R.textures[vt],wt=jt.format,Dt=jt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let pe=ta(jt);if(pe.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-tt&&ot>=0&&ot<=R.height-$&&z.readPixels(Y,ot,tt,$,ft.convert(wt),ft.convert(Dt),Bt)}finally{xt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ot,tt,$,Bt,Nt,vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(Y>=0&&Y<=R.width-tt&&ot>=0&&ot<=R.height-$){let Wt=xt.getBoundFramebuffer(z.READ_FRAMEBUFFER);xt.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);let jt=R.textures[vt],wt=jt.format,Dt=jt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let pe=ta(jt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,Bt.byteLength,z.STREAM_READ),z.readPixels(Y,ot,tt,$,ft.convert(wt),ft.convert(Dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);let Be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bp(z,Be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($t),z.deleteSync(Be),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,ot=0){let tt=Math.pow(2,-ot),$=Math.floor(R.image.width*tt),Bt=Math.floor(R.image.height*tt),Nt=Y!==null?Y.x:0,vt=Y!==null?Y.y:0;Ht.setTexture2D(R,0),xt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ot,0,0,Nt,vt,$,Bt),xt.unbindTexture()},this.copyTextureToTexture=function(R,Y,ot=null,tt=null,$=0,Bt=0){let Nt,vt,Tt,Wt,jt,wt,Dt,pe,$t,Be=R.isCompressedTexture?R.mipmaps[Bt]:R.image;if(ot!==null)Nt=ot.max.x-ot.min.x,vt=ot.max.y-ot.min.y,Tt=ot.isBox3?ot.max.z-ot.min.z:1,Wt=ot.min.x,jt=ot.min.y,wt=ot.isBox3?ot.min.z:0;else{let Me=Math.pow(2,-$);Nt=Math.floor(R.width*Me),vt=Math.floor(R.height*Me),R.isDataArrayTexture?Tt=Be.depth:R.isData3DTexture?Tt=Math.floor(Be.depth*Me):Tt=1,Wt=0,jt=0,wt=0}tt!==null?(Dt=tt.x,pe=tt.y,$t=tt.z):(Dt=0,pe=0,$t=0);let we=ft.convert(Y.format),qe=ft.convert(Y.type),Ot;Y.isData3DTexture?(Ht.setTexture3D(Y,0),Ot=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ht.setTexture2DArray(Y,0),Ot=z.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Y,0),Ot=z.TEXTURE_2D),xt.activeTexture(z.TEXTURE0),xt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),xt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),xt.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let ln=xt.getParameter(z.UNPACK_ROW_LENGTH),Ee=xt.getParameter(z.UNPACK_IMAGE_HEIGHT),fi=xt.getParameter(z.UNPACK_SKIP_PIXELS),je=xt.getParameter(z.UNPACK_SKIP_ROWS),Ec=xt.getParameter(z.UNPACK_SKIP_IMAGES);xt.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),xt.pixelStorei(z.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,wt);let cs=R.isDataArrayTexture||R.isData3DTexture,Us=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Me=Pt.get(R),An=Pt.get(Y),Xn=Pt.get(Me.__renderTarget),Ge=Pt.get(An.__renderTarget);xt.bindFramebuffer(z.READ_FRAMEBUFFER,Xn.__webglFramebuffer),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let $e=0;$e<Tt;$e++)cs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.get(R).__webglTexture,$,wt+$e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.get(Y).__webglTexture,Bt,$t+$e)),z.blitFramebuffer(Wt,jt,Wt+Nt,jt+vt,Dt,pe,Dt+Nt,pe+vt,z.DEPTH_BUFFER_BIT,z.NEAREST);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Pt.has(R)){let Me=Pt.get(R),An=Pt.get(Y);xt.bindFramebuffer(z.READ_FRAMEBUFFER,D),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,L);for(let Xn=0;Xn<Tt;Xn++)cs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Me.__webglTexture,$,wt+Xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,$),Us?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,An.__webglTexture,Bt,$t+Xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,An.__webglTexture,Bt),$!==0?z.blitFramebuffer(Wt,jt,Wt+Nt,jt+vt,Dt,pe,Dt+Nt,pe+vt,z.COLOR_BUFFER_BIT,z.NEAREST):Us?z.copyTexSubImage3D(Ot,Bt,Dt,pe,$t+Xn,Wt,jt,Nt,vt):z.copyTexSubImage2D(Ot,Bt,Dt,pe,Wt,jt,Nt,vt);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Us?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ot,Bt,Dt,pe,$t,Nt,vt,Tt,we,qe,Be.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(Ot,Bt,Dt,pe,$t,Be.width,Be.height,Tt,we,Be.data):z.texSubImage3D(Ot,Bt,Dt,pe,$t,Nt,vt,Tt,we,qe,Be):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Bt,Dt,pe,Nt,vt,we,qe,Be.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Bt,Dt,pe,Be.width,Be.height,we,Be.data):z.texSubImage2D(z.TEXTURE_2D,Bt,Dt,pe,Nt,vt,we,qe,Be);xt.pixelStorei(z.UNPACK_ROW_LENGTH,ln),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,fi),xt.pixelStorei(z.UNPACK_SKIP_ROWS,je),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ec),Bt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&z.generateMipmap(Ot),xt.unbindTexture()},this.initRenderTarget=function(R){Pt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){N=0,F=0,G=null,xt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};import{windSpeed as FM}from"./road-profiles.js";var Bo=20,LM=`
  attribute vec4 seed;
  uniform vec3 offset, velocity;
  uniform float focal, snow, flutter;
  varying vec2 local;
  varying float opacity;
  void main(){
    vec3 cell=seed.xyz+offset;
    if(snow>.5){
      float phase=flutter+seed.w*6.2831853;
      cell.xz+=.012*vec2(sin(phase),cos(phase+seed.x*6.28));
    }
    vec3 point=(fract(cell)-.5)*${Bo}.;
    vec3 eye=mat3(viewMatrix)*point;
    float depth=-eye.z;
    float r2=dot(point,point);
    if(depth<.65 || r2>=100.){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    // Perspective motion on the sensor includes the oncoming rush as
    // the camera overtakes a flake. Limit streak length near the lens.
    vec2 flow=velocity.xy+eye.xy*(velocity.z/depth);
    float speed=length(flow);
    vec2 axis=speed>.001 ? flow/speed : vec2(0.,1.);
    float metres=depth/focal;
    float radius=mix(.0035,.010,snow)*(.62+.76*seed.w);
    float width=max(.9*metres,radius);
    float trail=min(speed*mix(.007,.0014,snow),metres*13.);
    vec2 size=vec2(width,width+trail);
    local=position.xy;
    eye.xy+=mat2(axis.y,-axis.x,axis.x,axis.y)*(local*size);
    gl_Position=projectionMatrix*vec4(eye,1.);
    float fade=smoothstep(.65,1.8,depth)*(1.-smoothstep(40.,100.,r2));
    opacity=fade*mix(.43,.88,snow)*min(1.,radius/width)*(.65+.35*seed.w);
  }
`,NM=`
  varying vec2 local;
  varying float opacity;
  void main(){
    float mask=1.-smoothstep(.04,1.,dot(local,local));
    gl_FragColor=vec4(.91,.96,1.,opacity*mask);
  }
`;function UM(n){let t=new qi;t.setAttribute("position",new gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=n?3072:6144;let e=127,i=new Uint16Array(t.instanceCount*4);for(let o=0;o<i.length;o++)e=Math.imul(1664525,e)+1013904223>>>0,i[o]=e>>>16;t.setAttribute("seed",new Ze(i,4,!0));let s=new Qe({uniforms:{offset:{value:new U},velocity:{value:new U},snow:{value:0},focal:{value:0},flutter:{value:0}},vertexShader:LM,fragmentShader:NM,transparent:!0,depthWrite:!1}),r=new Xt(t,s);return r.frustumCulled=!1,r.renderOrder=6,r}function A0(n,t){let e,i,s=0,r=new U,o=new U,a=new ne;return function(l,A,h,u,f){if(!l.weather||f){e&&(e.visible=!1),i=void 0;return}e||(e=UM(t),n.add(e)),e.visible=!0;let p=e.material.uniforms,m=l.time,g=m-i,d=l.weather===2,x=d?1.35:7.8,y=(l.wind||0)*FM(u),C=A.position,_=p.velocity.value;g>0&&g<=1?(s=(s+y*g)%Bo,o.subVectors(r,C).multiplyScalar(1/g),o.lengthSq()>2025&&o.set(0,0,0)):(g!==0||!r.equals(C))&&o.set(0,0,0),r.copy(C),i=m,_.copy(o),_.x+=y,_.y-=x,_.applyMatrix3(a.setFromMatrix4(A.matrixWorldInverse)),p.offset.value.set((s-C.x)%Bo,(-m*x-C.y)%Bo,-C.z%Bo).multiplyScalar(1/Bo),p.snow.value=+d,p.flutter.value=m*2.4%(2*Math.PI),p.focal.value=h*.5*A.projectionMatrix.elements[5]}}var So=`
vec3 groundCover(sampler2D turf, sampler2D rock, vec2 uv, vec3 base, float stone, float altitude, float depth){
  vec2 dx=dFdx(uv), dy=dFdy(uv);
  if(stone>0.)return mix(base,textureGrad(rock,uv,dx,dy).rgb,stone);
  if(depth>=36. || altitude>=1650.)return base;
  float weight=(1.-smoothstep(1450.,1650.,altitude))*(1.-smoothstep(10.,36.,depth));
  const mat2 turn=mat2(2.73,1.81,-1.81,2.73);
  float grain=textureGrad(turf,turn*uv,turn*dx*.68,turn*dy*.68).g;
  // Centre the modulation on the linear green mean of the grass scan.
  vec3 detail=clamp(1.+(grain-.23)*vec3(3.5,2.65,4.2),.44,1.72);
  return base*mix(vec3(1.),detail,weight);
}
`;import{at as Ka,angle as KM,direction as d0,shoulder as YM,stationAfter as WM}from"./race.js";import{at as OM,direction as GM,length as kM,roadXZ as Mu,roundabout as zM,section as u0,shoulder as HM,verge as f0}from"./race.js";import{spectatorZone as VM}from"./summit.js";var PM=[[-1,19822,19838],[-1,25660,25676],[-1,28424,28436],[-1,31694,31706],[1,35270,35286],[-1,41124,41136],[1,46974,46986],[-1,50324,50336],[-1,56924,56936],[1,57064,57078],[1,64444,64466]];function h0(n,t,e,i,s){let r=new Map;for(let[h,u,f]of PM){let p=[];for(let d=u-2;d<=f+2;d+=2){let x=t(d),y=h*e(d);p.push(n(d,0)+y*Math.cos(x),n(d,1)-y*Math.sin(x))}let m=p.slice(),g=p.slice();for(let d=0;d<4;d++){for(let x=2;x<p.length-2;x++)g[x]=(m[x-2]+2*m[x]+m[x+2])*.25;[m,g]=[g,m]}for(let d=u;d<=f;d+=2){let x=d-u+2;r.set(h*d,{x:m[x]-p[x],z:m[x+1]-p[x+1]})}}let o=-1,a,c,l,A;for(let h=6;h<s-5;h+=2){if(!(h%5)||!i(h)||r.has(h)||r.has(-h))continue;let u=h-h%5;u!==o&&(a=u===o+5?l:lA(n,u,0),c=u===o+5?A:lA(n,u,1),l=lA(n,u+5,0),A=lA(n,u+5,1),o=u);let f=(h-u)/5,p=-.5*f*(1-f),m=p*(a+f*(l-a)),g=p*(c+f*(A-c)),d=m*m+g*g;if(d<1e-4)continue;let x=d>.04?.2/Math.sqrt(d):1,y={x:m*x,z:g*x,street:!0};r.set(h,y),r.set(-h,y)}return r}function lA(n,t,e){return n(t-5,e)-2*n(t,e)+n(t+5,e)}var wo=n=>f0[u0(n+1)+5]===1&&!VM(n)&&!zM(n)&&(n<512||n>=816),Si=h0(OM,GM,HM,wo,kM);function AA(n,t){let e=Si.get((t||1)*n);if(t||n>0&&e?.street)return e}function lr(n,t){let e=2*Math.floor(n/2),i=AA(e,0),s=AA(e+2,0);if(!i&&!s)return Mu(n,t);Mu(e,t);let r=t.x+(i?.x??0),o=t.z+(i?.z??0),a=(n-e)*.5;return Mu(e+2,t),t.x=r+(t.x+(s?.x??0)-r)*a,t.z=o+(t.z+(s?.z??0)-o)*a,t}function Bu(n,t){return n>=16608&&n<17040&&n%12===0&&f0[u0(n)+(t>0?3:1)]<-12}import{corners as qM}from"./turn-guide.js";var Ya=new Map;for(let{start:n,end:t,side:e,hairpin:i}of qM){if(!i)continue;let s=e==="right"?1:-1,r=d0(n),o=0;for(let a=n+2;a<t&&o<3;a+=2){let c=d0(a);if(-s*KM(c-r)<.65+o*.74)continue;let l=-s*(YM(a)+(wo(a)?1.28:.83)),A=Si.get(-s*a),h=Ka(a,0)+l*Math.cos(c)+(A?.x??0),u=Ka(a,1)-l*Math.sin(c)+(A?.z??0),f=WM(a,-18),p=Math.atan2(Ka(f,0)-h,Ka(f,1)-u),m=a-a%160;Ya.has(m)||Ya.set(m,[]),Ya.get(m).push({s:a,x:h,y:Ka(a),z:u,yaw:p,arrow:s}),o++}}function hA(n,t,e=!1){let i=e?3.34:.74,s=e?1.42:1.49;for(let o of e?[-.88,.88]:[0])n("bar",7765119,o,.56,0,.045,1.65,.045);n("box",15066846,0,s,0,i,.87,.09),n("box",1133977,0,s,.053,i-.08,.78,.036);let r=e?2:0;for(let o=-r;o<=r;o++)for(let a of[-1,1])n("box",16184553,o*.63,s+a*.151,.083,.434,.137,.026,0,0,-t*a*.84)}import{markingAt as r2,pavementVertex as o2,scanOrigin as a2}from"./road-markings.js";import{carbonTyre as c2,raceTyre as l2}from"./bike-fit.js";function p0(n,t){t?(n[266838]=945,n[266840]=898,n[269396]=970,n[269398]=878,n[269400]=883,n[271956]=862,n[271958]=868,n[274396]=2110,n[274432]=1896,n[274514]=951,n[276956]=2159,n[276958]=2133,n[276992]=1822,n[276994]=1847,n[277074]=839,n[277076]=835,n[279554]=1821,n[279556]=1805,n[279566]=1645,n[279568]=1621,n[282114]=1785,n[282116]=1778,n[282124]=1634,n[282126]=1598,n[282128]=1602,n[284684]=1572,n[284686]=1583,n[287244]=1546,n[287246]=1467,n[289804]=1466,n[289806]=1451,n[315472]=819,n[318032]=807,n[318034]=824,n[325756]=1096,n[325836]=974,n[325838]=946,n[328316]=1115,n[328318]=1119,n[328394]=976,n[328396]=959,n[328398]=978,n[328422]=1121,n[330952]=977,n[330954]=947,n[330956]=982,n[330982]=1132,n[330984]=1168,n[333514]=962,n[336070]=994,n[336072]=948,n[338632]=972,n[343750]=993,n[346310]=1057,n[346312]=1002,n[346410]=1492,n[346412]=1462,n[348872]=1014,n[348970]=1453,n[348972]=1446,n[351474]=1361,n[351516]=1552,n[351518]=1546,n[353974]=1409,n[353984]=1259,n[354034]=1368,n[354036]=1351,n[354078]=1561,n[356534]=1460,n[356536]=1418,n[356544]=1290,n[356546]=1254,n[361652]=1486,n[361654]=1421,n[364214]=1445):(n[266839]=948,n[266840]=898,n[268118]=952,n[268119]=886,n[268120]=894,n[269398]=876,n[269399]=879,n[283404]=1620,n[284684]=1572,n[284685]=1585,n[327035]=1089,n[327036]=1080,n[328316]=1116,n[347591]=1007,n[348871]=1046,n[348872]=1012)}var Wa=[-3.7,0,3.7],JM=[0,-1,1,-2],XM=[-2,-1,0,1];function Su(n,t,e,i){let s=t*3;function r(a,c,l,A,h,u,f){let p=A-n[a],m=h-n[a+2],g=n[c]-n[a],d=n[c+2]-n[a+2],x=n[l]-n[a],y=n[l+2]-n[a+2],C=g*y-d*x;if(Math.abs(C)<1e-8)return;let _=(p*y-m*x)/C,E=(g*m-d*p)/C;if(_>=-1e-6&&E>=-1e-6&&_+E<=1.000001){if(u&&i){let I=n[c+1]-n[a+1],v=n[l+1]-n[a+1];u.slopeX=(I*y-v*d)/C,u.slopeZ=(v*g-I*x)/C;let B=a/3*2,M=c/3*2,S=l/3*2;u.station=e+2*(f+_+(l>c?E:0)),u.x=5*((1-_-E)*i[B]+_*i[M]+E*i[S]),u.metres=5*((1-_-E)*i[B+1]+_*i[M+1]+E*i[S+1])}return n[a+1]+_*(n[c+1]-n[a+1])+E*(n[l+1]-n[a+1])}}let o=t===Wa.length?JM:XM;return(a,c,l,A)=>{let h=(a-e)/2;for(let u=0;u<o.length;u++){let f=h+o[u];if(!(f<0||(f+1)*s>=n.length))for(let p=0;p<t-1;p++){let m=f*s+3*p,g=m+s,d=r(m,g,g+3,c,l,A,f)??r(m,g+3,m+3,c,l,A,f);if(d!==void 0)return d}}}}import{railProximity as ZM}from"./summit.js";function g0(n,t,e,i,s,r,o,a){let c=Wa.length*3,l=o>0?c-3:0,A=r>0?-2:2,h=2*Math.round(t/2)-A*2,u,f,p,m,g=1/0;for(let d=0;d<10;d++){let x=h+d*A,y=Math.max(0,Math.floor(x/160));p!==y&&(p=y,m=n.get(y)?.road.geometry.attributes.position.array);let C=(x-(y*160||-32))*(c/2)+l;if(!m||C<0||C>=m.length)continue;let _=m[C]-e.x,E=m[C+2]-e.z,I=(_*i+E*s)/r,v=o*(_*s-E*i)-.29-a*I;if(I>=1&&u<1){let B=f+(v-f)*(1-u)/(I-u);return Math.min(g,B)}I>0&&I<1&&(g=Math.min(g,v/I)),u=I,f=v}return g}function wu(n,t,e,i,s,r,o){let a=ZM(t,r),c=.06+.3*a,l=g0(n,t,e,i,s,r,1,c),A=g0(n,t,e,i,s,r,-1,c),h=Math.abs(r)*(.22+.24*a),u=Math.max(-A,Math.min(l,o));return Math.max(Math.min(-h,o),Math.min(Math.max(h,o),u))}var jM={sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]};function m0(n,t,e){for(let[r,o]of Object.entries(jM)){let a=e&&o.length>4?o.filter((l,A)=>A%2===0||A===o.length-1):o,c=e?r==="sleeve"?10:6:12;n[r]=new Ys(a.map(([l,A])=>new Rt(A,l-.5)),c)}let i=n.arm.attributes.position,s=new Float32Array(i.count*3);for(let r=0;r<i.count;r++){let o=i.getY(r)+.5,a=.66+.4*Math.sin(Math.PI*(.12+.88*o));s.fill(a,r*3,r*3+3)}n.arm.setAttribute("color",new Gt(s,3)),t.arm=new Re({vertexColors:!0})}import{at as I0,road as bo,length as x0}from"./race.js";var vs=40,wi=new Float32Array(x0/vs*4);for(let n=0;n<wi.length;n+=4){let t=n/4*(vs/5)*3,e=bo[t],i=e,s=bo[t+1],r=s;for(let o=t+3;o<=t+vs/5*3;o+=3)e=Math.min(e,bo[o]),i=Math.max(i,bo[o]),s=Math.min(s,bo[o+1]),r=Math.max(r,bo[o+1]);wi[n]=e,wi[n+1]=s,wi[n+2]=i,wi[n+3]=r}function C0(n,t,e,i,s,r,o){let a=Math.floor(n/s)*s,c=Math.floor((a-320)/vs)*vs;for(let l=c;l<=a+320;l+=vs){let A=Math.max(0,Math.min(wi.length-4,l/vs*4));if(t<wi[A]-i||e<wi[A+1]-i||t>wi[A+2]+i||e>wi[A+3]+i)continue;let h=Math.min(320,l-a+vs-s);for(let u=Math.max(-320,l-a);u<=h;u+=s){if(Math.abs(u)<r)continue;let f=n+u;if(o&&(f<0||f>x0))continue;let p=t-I0(f,0),m=e-I0(f,1);if(p*p+m*m<i*i)return!1}}return!0}function y0(n,t,e){return C0(n,t,e,7,5,15,!1)}function _0(n,t,e){return C0(n,t,e,11,10,20,!0)}function bu(n,t){let e=(n-1)**2*6,i=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<n;r++)for(let o=1;o<n;o++){let a=r*n+o;i[s++]=a-n-1,i[s++]=a-1,i[s++]=a,i[s++]=a-n-1,i[s++]=a,i[s++]=a-n}return t&&i.set(t,e),i}var uA=128*28.06,fA=5900;function $M(n){let t=new Set;for(let e=0;e<=65e3;e+=500){let i=n(e,0),s=n(e,1),r=Math.ceil((i-fA)/uA-.5),o=Math.floor((i+fA)/uA-.5),a=Math.ceil((s-fA)/uA-.5),c=Math.floor((s+fA)/uA-.5);for(let l=a;l<=c;l++)for(let A=r;A<=o;A++)t.add(l*32+A)}return(e,i)=>t.has(i/128*32+e/128)}var tB=[3363633,7569482,9078900,11842474].map(n=>new Mt(n));function E0(n,t,e){let i=t?4:2,s=128/i+1,r=s*s,o=i/2,a=i*640,c=6*i*28.06,l=$M(e),A=new Gt(bu(s),1),h=new Gt(new Int16Array(2*r),2),u=new Float32Array(r);function f(p,m){let g=new Ft,d=new Float32Array(r*3),x=new Float32Array(r*3),y=t?null:new Float32Array(r*2),C=t?null:new Float32Array(r*3),_=0;for(let I=0;I<=128;I+=i)for(let v=0;v<=128;v+=i){let B=(m+I)*640+(p+v)/2,M=n[B],S=n[B-o]-n[B+o],b=n[B-a]-n[B+a],w=n[B-a-o]-n[B+a+o],D=2*S+w-b,L=2*b+w-S,N=1/Math.sqrt(D*D+c*c+L*L);if(d[3*_]=D*N,d[3*_+1]=c*N,d[3*_+2]=L*N,u[_]=M,x[3*_]=(p+v)*28.06,x[3*_+1]=M,x[3*_+2]=(m+I)*28.06,!t){y[2*_]=(p+v-255.5)/2048,y[2*_+1]=1-(m+I+.5)/1024;let F=tB[M>2520?3:M>2080?2:M>1660?1:0],G=Math.imul(B,2654435761),P=.74+.4*((Math.imul(G^G>>>16,2246822507)>>>0)/4294967296);C[3*_]=F.r*P,C[3*_+1]=F.g*P,C[3*_+2]=F.b*P}_++}g.setAttribute("position",new Gt(x,3)),y&&g.setAttribute("uv",new Gt(y,2)),C&&g.setAttribute("color",new Gt(C,3));let E=l(p,m);return g.setIndex(E?A.clone():A),g.setAttribute("normal",new Gt(d,3)),E||g.setAttribute("ridgeDelta",h),{geometry:g,detailed:E}}return{cols:s,step:i,elevation:u,tile:f}}function qa(n,t,e){for(let i=0;i<e.length;i++){let{normal:s,constant:r}=e[i];if(s.x*n[s.x<0?t:t+3]+s.y*n[s.y<0?t+1:t+4]+s.z*n[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function Ar(n,t,e=0,i=t.count){let s=n.attributes.position.array,r=n.attributes.ridgeDelta?.array,o=t.array,a=3*(i>3e3?128:48),c=new Float32Array(6*Math.ceil(i/a)),l=e+i;for(let A=e,h=0;A<l;A+=a,h+=6){let u=1/0,f=1/0,p=1/0,m=-1/0,g=-1/0,d=-1/0,x=Math.min(l,A+a);for(let y=A;y<x;y++){let C=o[y],_=C*3,E=s[_],I=s[_+1],v=s[_+2];u=Math.min(u,E),m=Math.max(m,E),p=Math.min(p,v),d=Math.max(d,v);let B=r?r[C*2]/16:0,M=r?r[C*2+1]/16:0;f=Math.min(f,I+Math.min(0,B,M)),g=Math.max(g,I+Math.max(0,B,M))}c[h]=u,c[h+1]=f,c[h+2]=p,c[h+3]=m,c[h+4]=g,c[h+5]=d}return function({planes:h}){let u=0,f=c.length;for(;u<f&&qa(c,u,h);)u+=6;for(;f>u+6&&qa(c,f-6,h);)f-=6;let p=Math.min(i,u/6*a);n.setIndex(t),n.setDrawRange(e+p,Math.min(i,f/6*a)-p)}}import{wheelRadius as Ja}from"./gearing.js";function v0(n,t){let e=n.steerLoad??n.bank*9.81,i=(n.steerLoad==null?t:0)+e/Math.max(12,n.v*n.v);return Math.max(-.36,Math.min(.36,Math.atan(i*1.02)))}var bi=new U(0,Ja,-.51),Tu=new U(0,.868,-.395).sub(bi).normalize();function M0(){let n=new ye,t=new U,e=new ye;function i(l,A=0,h=1){let u=Math.sin(l);n.setFromAxisAngle(Tu,Math.atan2(u*h,Tu.y*Math.cos(l)+Tu.z*A*u)),t.copy(bi).applyQuaternion(n).negate().add(bi)}function s(l){return l.applyQuaternion(n).add(t)}function r(l,A=0){return A>=1?l:l.premultiply(A>0?e.identity().slerp(n,1-A):n)}let o=new U,a={x:0,z:0,yaw:0,rearX:0,rearZ:0,pitch:0,lift:0};function c(l,A,h){if(n.y===0)return a.x=a.rearX=-h*l,a.z=bi.z,a.rearZ=-bi.z,a.pitch=a.yaw=0,a.lift=h*(1-A),a;o.set(1,0,0).applyQuaternion(n);let u=A*o.x-l*o.y,f=l*o.x+A*o.y,p=o.z,m=Ja-h,g=Ja*A,d=Math.sqrt(u*u+p*p),x=h*(A-1),y=g-m*d-h,C=bi.z+m*f*p/d,_=(y-x)/(C+bi.z),E=1/Math.sqrt(1+_*_),I=_*E,v=E*f-I*p,B=I*f+E*p,M=m*v/Math.sqrt(u*u+B*B);a.x=M*u-Ja*l,a.z=bi.z*E+g*I+M*B,a.yaw=Math.atan2(-B,u);let S=Math.sqrt(A*A+l*l*I*I),b=m*l*E/S;return a.rearX=b*A-Ja*l,a.rearZ=-bi.z*E+g*I+b*l*I,a.pitch=Math.atan(_),a.lift=h-g*E-bi.z*I+m*S,a}return{rotation:n,offset:t,turn:i,point:s,orient:r,contact:c}}function Xa(n,t,e,i){let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+i,n.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",i+`
#include <opaque_fragment>`)}}function eB(){let n=document.createElement("canvas");n.width=512,n.height=64;let t=n.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let i=new gn(n);return i.anisotropy=2,i}function B0(n,t,e){let i=eB();for(let s of[n.carbonFrame,n.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,c){r.call(this,a,c),a.uniforms.bikeInk={value:i};let l=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=l+`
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
    `)},Xa(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function To(n,t){let e=new Xs;if(t)try{return await e.loadAsync("compact/"+n+".webp")}catch{console.warn("Loading original texture",n)}return e.loadAsync(n+".jpg")}function Ru(n,t,e,i,s,r){let o=e+Number(r),a=n.attributes.position.count/(t*o),c=n.index.array,l=(i.length-1)*(e/s)*6,A=new c.constructor(c.length+a*l);A.set(c);let h=c.length;for(let u=0;u<a;u++)for(let f=1;f<i.length;f++){let p=(u*t+i[f-1])*o,m=(u*t+i[f])*o;for(let g=0;g<e;g+=s){let d=r?g+s:(g+s)%e;A.set(r?[p+g,p+d,m+g,m+g,p+d,m+d]:[p+g,m+g,m+d,m+d,p+d,p+g],h),h+=6}}n.setIndex(new Gt(A,1)),n.setDrawRange(0,c.length),n.userData.shadowStart=c.length,n.userData.shadowIndices=l}function S0(n){Ru(n.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Ru(n.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function dA(n,t,e,i){let s=n.geometry;Ru(s,t,e,i,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,c;n.onBeforeShadow=()=>{c=s.drawRange.count,s.setDrawRange(o,Math.round(c/r)*a)},n.onAfterShadow=()=>s.setDrawRange(0,c)}import{spectatorZone as nB}from"./summit.js";function w0(n,t,e){let i=[],s=[],r=[],o=[],a=new Mt(11252149),c=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(y=>y.map(C=>new Mt(C))),l=new U;function A(y,C){return new U(C*(t(y)-.24),0,0).applyMatrix4(n(y))}function h(y,C,_,E,I,v,B){l.lerpVectors(y,C,_);let M=E/Math.hypot(C.z-y.z,C.x-y.x);i.push(l.x+(y.z-C.z)*M,l.y+I,l.z+(C.x-y.x)*M),s.push(v.r*B,v.g*B,v.b*B)}function u(y){let C=i.length/3-1;r.push(C-y-1,C-y,C,C-y-1,C,C-1)}let f=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function p(y,C,_){for(let E=0;E<=1;E++)for(let I=0;I<f.length;I++){let[v,B,M]=f[I];h(y,C,E,_*v,B,a,M),E&&I&&u(f.length)}}function m(y,C,_,E,I,v){let B=.65+.12*Math.sin(I);for(let M=0;M<3;M++)for(let S=0;S<=6;S++){let b=(M+S/6)/3,w=.19+b*1.62,D=Math.sin(b*27+I)+.45*Math.cos(b*48+I),L=.047*Math.sin(I*5)*(b-.5),N=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*D,.86+L,.88],[-.042+.013*D,1-B+.018*D+L,.81],[-.044+.013*D,.986-B+.018*D+L,.59]];for(let F=0;F<N.length;F++){let[G,k,P]=N[F];h(w<=1?y:C,w<=1?C:_,w<=1?w:w-1,E*G,k,v[E<0?M:2-M],P*(1-.09*D)),F&&S&&u(N.length)}}}for(let y=-16;y<e;y+=4){if(y>=0&&!nB(y))continue;let C=r.length;for(let _ of[-1,1]){let E=Array.from({length:5},(B,M)=>A(y+M,_));for(let B=0;B<4;B++)p(E[B],E[B+1],_);let I=Math.sin(y*39.71+_*7.6)*43831,v=I-Math.floor(I);v<.135&&m(E[1],E[2],E[3],_,y,c[v<.085?0:v<.115?1:2])}o.push({s:y,first:C,end:r.length})}let g=new Ft;g.setAttribute("position",new gt(i,3)),g.setAttribute("color",new gt(s,3)),g.setIndex(r),g.computeVertexNormals();let d=new Xt(g,new Te({side:Ae,vertexColors:!0,shininess:36,specular:3422267}));d.receiveShadow=!0,d.frustumCulled=!1;let x;return d.updateRange=y=>{let C=Math.floor(y/4)*4;if(C===x)return;x=C;let _=g.index.count,E=0;for(let I of o)Math.abs(I.s-C)<=48&&(_=Math.min(_,I.first),E=I.end);d.visible=E>_,g.setDrawRange(_,Math.max(0,E-_))},d}function b0(n,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],i=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[c,l,A,h]of e){let u=new Mt(h);for(let[f,[p,m]]of o.entries()){let g=i.length/3,d=f===7?g-7:g+1;i.push(l*p,c,A*m+85e-5*Math.sin(135*c+p*3)),s.push(u.r,u.g,u.b),g>=8&&r.push(g-8,g,d-8,d-8,g,d)}}let a=n.gelPacket=new Ft;a.setAttribute("position",new gt(i,3)),a.setAttribute("color",new gt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Te({vertexColors:!0,shininess:47,specular:5460057})}var hr=new hn,Du=new ye,Qu=new ye,T0=new ye,Ro=new U,iB=[.55,.854,1.157],Fu=[.036,.044,.039];function R0(n,t,e,i){let s=t+ +(n.nextFeed?.drink===!1);for(let r=0;r<s;r++)Lu(i,r,0,e)}function Lu(n,t,e,i){let s=iB[t];Du.setFromEuler(hr.set(n.pitch,n.twist,n.roll,"ZXY"));let r=Fu[t]+e*(.108-Fu[t]);return Ro.set(.161*Math.sin(s),.17*n.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Du),Ro.x+=n.sway,Ro.y+=1.063+n.lift,Ro.z+=.166-n.shift,Qu.copy(Du).multiply(T0.setFromEuler(hr.set(.08,s,-.06*(t-1),"XYZ"))),i&&Nu(i,Ro,0,0,r/.108),Ro}function Nu(n,t,e,i,s){Qu.slerp(T0.setFromEuler(hr.set(1.42,0,0,"XYZ")),e),hr.setFromQuaternion(Qu,"XYZ"),n("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*i),1-.77*i,hr.x,hr.y,hr.z)}function D0(n,t){return t+(1-t)*Fu[n]/.108}function Q0(n,t){let e=new DataView(n),i=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),c=t(o,a);if(c==null)continue;let l=Math.floor(o/192)*1e3+Math.floor(a/192);i.has(l)||i.set(l,[]);let A=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,h=e.getUint8(s+6)/10,u=Math.min(.92,.13*h);i.get(l).push({s:r,x:o,z:a,y:c-u,height:h+u,width:e.getUint8(s+7)/10,turn:A*Math.PI,flip:A<.5?-1:1,kind:2+Math.floor(A*157)%2,light:.78+.28*(A*33%1)})}return i}async function F0(){try{let n=await fetch("gardens.bin");if(!n.ok)throw Error(n.status);let t=await n.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(n){return console.warn("Village trees unavailable",n),new ArrayBuffer(0)}}function L0(n,t,e){let i=[],s=[];for(let[l,A]of n)t.has(l)||(s.push([Math.floor(l/1e3),l%1e3,i.length*12,A.length*12]),i.push(...A));if(!i.length)return()=>{};let r=e(i),o=r.geometry,a=o.index,c=a.array.slice();return r.frustumCulled=!1,(l,A)=>{let h=0;for(let[u,f,p,m]of s)Math.abs(u-l)>2||Math.abs(f-A)>2||(a.array.set(c.subarray(p,p+m),h),h+=m);r.visible=h>0,o.setDrawRange(0,h),h&&(a.clearUpdateRanges(),a.addUpdateRange(0,h),a.needsUpdate=!0)}}function sB(n){let t=new Map;for(let e of new Uint32Array(n)){let i=e&4095,s=e>>>12&4095,r=(i>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function N0(){try{let n=await fetch("crests.bin");if(!n.ok)throw Error(n.status);return sB(await n.arrayBuffer())}catch(n){return console.warn("Using regional grid for crests",n),new Map}}function U0(n,t,e,i){let s=t.get((e>>7)+32*(i>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=n.attributes,c=Object.entries(a).map(([m,g])=>{let d=new g.array.constructor((r+s.length)*g.itemSize);return d.set(g.array),n.setAttribute(m,new Gt(d,g.itemSize)),[d,g.itemSize]});for(let m=0;m<s.length;m++){let g=s[m],d=g&127,x=g>>>12&127,y=d&1,C=(x&1)*((d>>1)+(x>>1)&1?-1:1),_=(d-y+(x-C)*65)/2,E=(d+y+(x+C)*65)/2,I=r+m;o[d+129*x]=I;for(let[B,M]of c)for(let S=0;S<M;S++){let b=(B[M*_+S]+B[M*E+S])*.5;B[M*I+S]=B instanceof Int16Array?Math.round(b):b}let v=(g>>24)*.25;a.position.array[I*3+1]+=v,a.ridgeDelta.array[I*2]-=v*16}let l=n.index.array,A=new Uint16Array(l.length+6*s.length),h=0;function u(m,g,d){A[h++]=m,A[h++]=g,A[h++]=d}function f(m,g){return o[m+g+64*(Math.floor(m/65)+Math.floor(g/65))]}function p(m,g,d,x,y,C){if(!x&&!y&&!C)return u(m,g,d);if(!x||C&&!y)return p(g,d,m,y,C,x);u(m,x,C||d),C?(u(x,g,y),u(y,d,C),u(x,y,C)):y?(u(x,g,y),u(x,y,d)):u(x,g,d)}for(let m=0;m<l.length;m+=3){let g=l[m],d=l[m+1],x=l[m+2];p(g,d,x,f(g,d),f(d,x),f(x,g))}if(h!==A.length)throw Error("Inconsistent crest edges");n.setIndex(new Gt(A,1))}import{wheelRadius as rd}from"./gearing.js";function an(n,t,e){let i=t*n.itemSize,s=e*n.itemSize,r=n.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(i,r.start),r.count=o-r.start}else{let o=n.instanceSpan??={start:0,count:0};o.start=i,o.count=s-i,n.updateRanges.push(o)}n.needsUpdate=!0}function Uu(n,t){n.instanceMatrix.count!==t&&(P0(n.instanceMatrix,t),P0(n.instanceColor,t))}function P0(n,t){let e=t*n.itemSize,i=new Float32Array(e);i.set(n.array.subarray(0,e)),n.array=i,n.count=t}import{wheelRadius as rB}from"./gearing.js";function oB(n,t,e){return Math.min(.5,Math.max(0,n*t*e/(2*Math.PI*rB)))}function O0(n,t=1){let i=new yi(.05,1,n?16:32).rotateY(Math.PI/2),s=new Ze(new Float32Array(128/t*3),3,!1,t).setUsage(He);i.setAttribute("spokeParams",s);let r=new Qe({transparent:!0,depthWrite:!1,side:Ae,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Vi(i,r,128);o.instanceMatrix.setUsage(He),o.frustumCulled=!1,o.count=0;let a,c=1/60;function l(u){o.count=0,a==null||u<a?c=1/60:u>a&&(c=u-a),a=u}function A(u,f,p){if(o.count%t===0){let m=o.count/t,g=p?24:20,d=Math.fround(oB(f,c,g));(s.getY(m)!==g||s.getZ(m)!==d)&&(s.setXYZ(m,p?.289:n?.317:.282,g,d),an(s,m,m+1))}o.setMatrixAt(o.count++,u)}function h(){o.visible=o.count>0,o.visible&&an(o.instanceMatrix,0,o.count)}return{mesh:o,reset:l,add:A,finish:h}}import{bikeHeading as aB}from"./handling.js";import{riderWindow as cB}from"./field-order.js";import{at as G0,courseMetres as Pu,direction as pA,shoulder as k0,clamp as Ti,angle as H0,rollBend as lB,stationAfter as AB}from"./race.js";function Ou(n){return aB(n.crossSpeed,n.v,!!n.id)}var hB=60*Math.expm1(16/60);function V0(){let n,t=0;return function(i,s){if(n!==void 0){let r=i-n,o=Math.abs(r)>Math.PI?H0(r):r,a=s*hB,c=-Math.expm1(-a),l=a?c/a:1;t=Ti(t*(1-c)-o*l,-.024,.024)}return n=i,i+t}}function K0(n,t,e){let i=Ti(n,-.48,.48)+(t||0);return Ti(Math.atan2(.54*Math.sin(i),e),-.085,.085)}var yn=n=>{let t=Ti(n,0,1);return t*t*(3-2*t)};function Y0(){let n={offset:0,heading:0,curve:0,lean:0},t;return function(i,s,r,o,a){n.heading=i.finishHeading??Ou(i);let c=r?Ti(n.heading,-.16,.16):0,l=r?0:1;if(t===void 0)n.offset=c,t=l;else{let A=1.1*o;n.offset+=Ti(c-n.offset,-A,A),t+=Ti(l-t,-4*o,4*o)}if(t>0){let A=yn(t),h=lB(s,i.x,i.v,i.id,a);n.curve=A*h,n.lean=A*Ti(Math.atan(h*i.v*i.v/9.81),-.48,.48)}else n.curve=n.lean=0;return n}}var ur=1.35;function uB(n,t){let e=t>0?Math.min(4-ur,t*.4):0;return yn((n+ur+e)/(ur-1+.35*e))}function W0(n=new Float64Array(176)){let t={},e={first:0,end:0,origin:0,gaps:n,measure:i,lift:0,pressure:0,left:0,right:0};function i(s,r=-1){if(r>=e.first&&r<e.end)return n[s.id];let o=Pu(s.s)-e.origin;return n[s.id]=o,o}return function(r,o,a,c){let l=r.p,A=r.camera==="track",h=l.finishStation??l.s;e.origin=Pu(h),n[l.id]=0;let u=A?-4.5:c?-4.25:a?-4:-1.35,f=a?7:A?3:1.35,p=h-l.s;cB(r,o,p+2*u,p+2*f,t),e.first=t.first;let m=t.first,g=0,d=0,x=0,y=0;for(;m<o.length;m++){let C=o[m];if(C.previous<t.back)break;if(C===l||C.finish)continue;let _=i(C);if(_<=u||_>=f)continue;let E=C.x-l.x;if(a&&g<1&&Math.abs(E)<1.45){let I=_<0?uB(_,C.v-l.v):yn((7-_)/3.5);I&&(g=Math.max(g,I*yn((1.45-Math.abs(E))/.76)))}if(c&&E>0&&E<1.72){let I=yn((.3-_)/1.15)*yn((4.25+_)/1.95),v=yn(E/.38)*yn((1.72-E)/.74);d=Math.max(d,I*v)}A&&(x=Math.max(x,z0(_,-E)),y=Math.max(y,z0(_,E)))}return e.end=m,e.lift=g,e.pressure=d,e.left=x,e.right=y,e}}function q0(){let n,t=0;return function(i,s,r){if(r<.001)return n=void 0,t=0,0;if(n===void 0||Math.abs(n-i)<1e-4&&Math.abs(t)<.001)return t=0,n=i,n*r;let o=i>n?8:3,a=Math.exp(-o*s),c=n-i,l=t+o*c;return n=Ti(i+(c+s*l)*a,0,1),t=(t-o*s*l)*a,n*r}}function z0(n,t){return t<-.65||t>4?0:yn((n+4.5)/2.5)*yn((3-n)/2)*yn((t+.18)/.7)*yn((4-t)/1.35)}function J0(){let n=new U,t=0,e=0;return function(s,r,o,a){if(r.camera!=="track")return t=0,0;let{p:c}=r,{left:l,right:A}=a,h=c.finishStation??c.s,u=!t;u&&(t=l-A>=c.x*.38?1:-1);let f=Math.max(0,k0(h)-.68-t*c.x),p=Math.abs(H0(pA(h+5)-pA(h-5))),m=Math.max(t===1?A:l,yn((2.6-f)/2.2),yn((p-.21)/.72)),g=u?1:1-Math.exp(-o*(m>e?10:2.4));if(e+=(m-e)*g,r.rear)return 0;let d=yn((1.05-s.aspect)/.65),x=2.75+d*1.28+.82*e,y=t*Math.min(f,2.68)*(1-.89*e),C=Math.sqrt(x*x-y*y),_=AB(h,-C),E=pA(_),I=k0(_)-.61,v=Ti(c.x+y,-I,I),B=_?0:Math.max(0,C-Pu(h));lr(_,s.position),s.position.set(s.position.x+v*Math.cos(E)+B*Math.sin(E),G0(_)+1.23+1.64*e,s.position.z-v*Math.sin(E)+B*Math.cos(E));let M=pA(h),S=.32*(1-d)*(1-e);lr(h,n),n.set(n.x+c.x*Math.cos(M)-S*Math.sin(M),G0(h)+.91+.31*e,n.z-c.x*Math.sin(M)-S*Math.cos(M));let b=Math.hypot(s.position.x-n.x,s.position.z-n.z),w=yn((2.85-b)/1.9);return s.position.y+=2.65*w,n.y-=.36*w,s.lookAt(n),t}}import{at as Gu,direction as fB,roadSlope as dB}from"./race.js";function Za(n,t,e,i,s=Gu(e,0),r=Gu(e,1)){let o=fB(e);n[t]=s+i*Math.cos(o),n[t+1]=Gu(e),n[t+2]=r-i*Math.sin(o),n[t+3]=o}function ja(n,t,e,i,s=0,r=dB(i),o=0){n.position.fromArray(t,e),n.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),i<0&&n.translateZ(-i)}function X0(n,t,e,i){let s=n||-32,r=(n+160-s)/2+1,o=new Float64Array(r*17);function a(A){let h=(A-s)/2;return Number.isInteger(h)&&h>=0&&h<r?h*17:-1}function c(A){let h=a(A);if(h<0)return e(A);if(o[h+15])return t.fromArray(o,h);let u=e(A);return u.toArray(o,h),u}function l(A){let h=a(A);return h<0?i(A):o[h+16]||=i(A)}return{frame:c,edge:l}}import{at as ku,direction as pB,roadSlope as gB,rollBend as mB}from"./race.js";import{advanceCranks as IB}from"./cycling-motion.js";import{wheelRadius as xB}from"./gearing.js";var Ms=65040,gA=pB(65e3),fr=24,mA=(Math.PI+gA)*fr,Z0=gB(65e3);function zu(n,t,e=0,i=0,s=0){let r=gA-Math.min(t,mA)/fr,o=Math.max(0,t-mA),a=Math.max(0,t-22),c=Z0*(t-t*t/48)-.0014*a*a,l=Z0*(1-t/24)-.0028*a;n.position.set(ku(65e3,0)+fr*(Math.cos(gA)-Math.cos(r))+e*Math.cos(r),ku(65e3)+c,ku(65e3,1)+fr*(Math.sin(r)-Math.sin(gA))+o-e*Math.sin(r)),n.rotation.set(Math.atan(l),r+s,i,"YXZ"),n.updateMatrix()}function $0(n,t,e){let i=Math.min(1,Math.max(0,(t-(Ms-8))/8));n.y+=(e-n.y-.18)*i*i*(3-2*i)}var j0=new WeakMap;function tg(n,t){let e=Math.max(0,t-n.finish);if(!n.finishSpeed||e>10)return null;let i=Math.min(5,n.finishSpeed),s=n.finishSpeed-i,r=Math.exp(-.65*e),o=i*e+s*(1-r)/.65,a=.51+xB,c=o-a,l=fr-n.x,A=c+Math.min(mA,c*fr/l)*n.x/fr;if(A>31)return null;let h=j0.get(n);if((!h||h.age>e||h.finishTime!==n.finish)&&(h={...n,finish:void 0,finishStation:void 0,finishHeading:void 0,finishTime:n.finish,watts:0,attacking:!1,age:0,travel:0,entryBend:mB(n.finishStation,n.x,n.finishSpeed,n.id)},j0.set(n,h)),h.age===e&&h.coastBend!=null)return h;h.s=c<0?n.finishStation+(65e3-n.finishStation)*o/a:65e3+A,h.v=i+s*r;let u=Math.exp(-3*e);h.stand=(n.stand??0)*u,h.posture=(n.posture??0)*u,h.coastHeading=n.finishHeading*u;let f=Math.min(1,o/3),p=Math.max(0,Math.min(1,(mA+1.5-A)/3));h.coastBend=h.entryBend*(1-f)-f*p/l;let m=e-h.age;return m>0&&IB(h,m,0,h.coastBend,(o-h.travel)/m),h.age=e,h.travel=o,h}import{gears as Hu}from"./gearing.js";function eg(){let n=-1;return(t,e,i,s,r,o)=>{let a=1/0,c=-1;for(let l of t){if(l===e||!r[l.id])continue;let A=(o?o.gaps[l.id]:l.s-e.s)*i;if(A>3.3+(n===l.id?.4:0))continue;let h=l.x-e.x-s*.68,u=A+(o?o.bike[l.id]:.27*h*h)-(n===l.id?.62:0);u<a&&(a=u,c=l.id)}return n=c,c}}function ng(n,t,e,i,s){let r=n.carbonFrame,o=new Ft,a=Hu.map((g,d)=>n.driveChain.userData.select(d));a.push(n.driveChain);let c=r.attributes.position.count,l=c+Math.max(...a.map(g=>g.attributes.position.count)),A=["position","normal"];for(let g of[...A,"color"]){let d=new Float32Array(l*3);d.set(r.attributes[g].array),o.setAttribute(g,new Gt(d,3))}let h=o.attributes.color,u=new Uint8Array(l);u.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Gt(u,1));for(let g=c;g<l;g++)h.setXYZ(g,.37,.4,.45);let f=r.index.count,p=new Uint16Array(f+Math.max(...a.map(g=>g.index.count)));p.set(r.index.array),o.setIndex(new Gt(p,1)),o.userData.shadowIndices=f;let m=-1;o.userData.setGear=g=>{let d=Hu[g]?g:Hu.length;if(m===d)return;m=d;let x=a[d],y=i[d]??s;for(let C=0;C<A.length;C++){let _=A[C],E=o.attributes[_];E.array.set(y[C],e*3),E.array.set(x.attributes[_].array,c*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(l-e)*3),E.needsUpdate=!0}for(let C=0;C<x.index.count;C++)p[f+C]=c+x.index.array[C];o.index.clearUpdateRanges(),o.index.addUpdateRange(f,x.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,f+x.index.count)},o.userData.setGear(),n.rivalFrame=o,t.rivalFrame=$a(t.carbonFrame)}function $a(n){let t=n.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var ig=new Map;function ai(n){let t=ig.get(n);return t||(t=new Mt(n),ig.set(n,t)),t}function sg(n,t,e){let i=t*3;return n[i]===Math.fround(e.r)&&n[i+1]===Math.fround(e.g)&&n[i+2]===Math.fround(e.b)}function rg(n,t,e){let i=ai(e);n.instanceColor&&sg(n.instanceColor.array,t,i)||(n.setColorAt(t,i),an(n.instanceColor,t,t+1))}function og(n,t,e){if(n.meshPerAttribute===2){if(t&1)return;t>>=1}let i=ai(e);sg(n.array,t,i)||(n.setXYZ(t,i.r,i.g,i.b),an(n,t,t+1))}function Vu(n,t,e){n.array[t]!==e&&(n.setX(t,e),an(n,t,t+1))}import{kerbFlag as pg,markingCoordinates as vB,markingShader as MB}from"./road-markings.js";import{unpack as BB}from"./packed.js";var CB=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],ag=new Map;for(let[n,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((i,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(i),a=r===1||r===7?3.3:5.6;for(let c=-2;c<=2;c++)ag.set(n-i+2*c,{row:r,offset:o,width:a,j:c})});function cg(n,t,e){let i=ag.get(t);i?n.push(.5+(e-i.offset)/i.width,1-(i.row+.5-i.j*.25)/8,Math.abs(i.j)===2?0:1):n.push(0,0,0)}var yB={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Do={value:null};function lg(){if(Do.value)return;let n=document.createElement("canvas");n.width=512,n.height=1024;let t=n.getContext("2d"),e=1729,i=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",CB.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],c=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((l,A)=>{t.save(),t.translate((A-(r.length-1)/2)*c,(i()-.5)*7),t.rotate((i()-.5)*.12);let h=yB[l==="\xC9"?"E":l].split(" ");for(let u=0;u<5;u++){t.lineWidth=u===0?12:3+i()*6,t.globalAlpha=u===0?.68:.39,t.strokeStyle=a;for(let f of h){t.beginPath();for(let p=0;p<f.length;p+=2){let m=(+f[p]-1)*c*.315+(i()-.5)*6,g=(+f[p+1]-1.5)*22+(i()-.5)*5;t.lineTo(m,g)}t.stroke()}l==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+i()*.65,t.fillRect(i()*512,i()*1024,i()*3+.4,i()*1.7+.5);let s=new gn(n);s.colorSpace=xe,s.anisotropy=2,Do.value=s}var Ag=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as Ku,direction as _B,section as EB,verge as hg}from"./race.js";var ug=[0,.208,.472,.697,1],Qo=[-20,15,14],Bs=96,Ss=1024,Yu=407,ws=12;function fg(n,t,e){let i=EB(n),s=hg[i+(t>0?2:0)];if(n<460||n>=65e3||s<2)return;let r=(Math.imul(n+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(hg[i+5]===1&&o()>.3)return;let a=n+(o()-.5)*3.1,c=_B(a),l=t*(6.65+o()*7.5),A=Ku(a,0)+l*Math.cos(c),h=Ku(a,1)-l*Math.sin(c);if(!y0(a,A,h))return;let u=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),f=7.6+o()*10.5,p=f*((u<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:A,z:h,y:(e(A,h)??Ku(a))-.9,kind:u,height:f,width:p,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function dg(n,t=new Map){for(let e=0;e<n.length;e+=2403)t.set(n[e]*1e3+n[e+1],e+2);return(e,i)=>{let s=Math.floor(e/192),r=Math.floor(i/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,c=(i-r*192)/4;return o+=Math.floor(a)+49*Math.floor(c),a%=1,c%=1,((1-c)*((1-a)*n[o]+a*n[o+1])+c*((1-a)*n[o+49]+a*n[o+50]))/20}}var Wu=`
attribute vec4 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV, aggregateShift;
varying vec4 wearPlace;
varying float paintMetres, markingStyle, edgeInset, kerb;
`,qu=`
vChalk=chalkPlace;
float pavementMetres=uv.y*5.;
// Warp the 64 m repair tile independently of the paint and stone scan.
// The longitudinal derivative stays between .81 and 1.19. Leave the
// coordinate unwrapped for continuous mip selection across row seams.
vec4 wave=sin(pavementMetres*vec4(.127,.073,.19,.021));
wearPlace=vec4(.5+uv.x*.625+.026*wave.x,
               (pavementMetres+1.6*wave.y+3.4*wave.w)/64.,
               .09+.09*wave.z,
               .72+.28*wave.w);
// Use continuous stage distance on both copies of a section boundary.
// Interpolate shifts between road rows, leaving the paint and wear fixed.
aggregateShift=vec2(.089,.11)*sin(pavementMetres*vec2(.23,.31))
              +vec2(.037,.051)*sin(pavementMetres*vec2(.51,.57));
// Apply the scan orientation to its offset as well as its base UV.
#ifdef INVERT_T
  aggregateShift.y=-aggregateShift.y;
#elif defined(USE_MAP)
  aggregateShift.y*=mapTransform[1][1];
#endif
${vB}
kerb=step(${pg}.,roadPlace.z);
markingStyle=roadPlace.z-kerb*${pg}.;
edgeInset=roadPlace.x;
canopyUV=vec2(uv.x*5.,roadPlace.y)*vec2(1./${ws}.,1./640.)+vec2(.5,0.);
`,Ju=MB+Ag+`
varying vec2 canopyUV, aggregateShift;
varying vec4 wearPlace;
varying float paintMetres, markingStyle, edgeInset, kerb;
uniform sampler2D forestShade;
float roadLateral(){ return (canopyUV.x-.5)*${ws}.; }
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;async function gg(){try{let n=new Uint8Array(await BB("canopy.bin")),t=Bs*Ss*Yu/8;if(n.length<=t||(n.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:n.subarray(0,t),ground:n.subarray(t)}}catch(n){return console.warn("Roadside shade unavailable",n),null}}function mg(n,t){let e=t>=4*Ss?1:2,i=Bs*Ss/e,s=new Uint8Array(i*4),r=new Ne(s,Bs,Ss*4/e,Ke);r.wrapT=ze,r.generateMipmaps=!0,r.magFilter=de,r.minFilter=Ue,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(c,l){if(!n||Math.abs(l)>=ws/2||c<1||c>=65e3)return 0;let A=Math.floor((l/ws+.5)*Bs),h=Math.floor(c*Ss/160),u=0;for(let f=-4;f<=4;f+=2){let p=(h+f)*Bs+A;u+=n[p>>3]>>(p&7)&1}return u*.2*Math.min(1,ws/2-Math.abs(l))},update(c){if(!(!n||c===a)){a=c;for(let l=c-1;l<=c+2;l++){let A=l&3;if(o[A]===l)continue;o[A]=l;let h=A*i;if(l<0||l>=Yu)s.fill(0,h,h+i);else for(let u=0;u<Ss;u+=e){let f=(l*Ss+u)*Bs/8;for(let p=0;p<Bs/8;p++){let m=n[f++];for(let g=0;g<8;g++)s[h++]=(m>>g&1)*255}}r.needsUpdate=!0}}}}}var Xu=ue.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function Ig(n,t){n.uniforms.chalkMap=Do,n.uniforms.forestShade={value:t},n.vertexShader=Wu+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+qu+`vMapUv=(mapTransform*vec3(uv.x,roadPlace.w,1.)).xy;
`),n.fragmentShader=Ju+n.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+Xu)}import{at as Fo,direction as SB,roadSlope as wB}from"./race.js";function bB(n,t=new le){let e=SB(n),i=Math.cos(e),s=Math.sin(e),[r,o,a]=Qo;return t.set(i,-s,r,Fo(n,0),0,wB(n),o,Fo(n),-s,-i,a,Fo(n,1),0,0,0,1).invert()}function xg(n,t){let e=new le,i=new U,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:n},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(l,A){if(bB(l,e),r.leafCentre.value=l,r.leafStrength.value=A?.31:.89,!t)for(let h=0;h<9;h++){let u=(h-4)*4,f=l+u;if(f<0||f>65e3){s[h*2]=s[h*2+1]=0;continue}i.set(Fo(f,0),Fo(f),Fo(f,1)).applyMatrix4(e),s[h*2]=i.x,s[h*2+1]=i.y-u}}let a=new WeakSet;function c(l){if(a.has(l)||!l||!(l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial))return;a.add(l);let A=l.onBeforeCompile,h=l.customProgramCacheKey();l.customProgramCacheKey=()=>h+(t?"-leaf-fast":"-leaf"),l.onBeforeCompile=function(u,f){A.call(this,u,f),Object.assign(u.uniforms,r),u.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${ws}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),u.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+u.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${Xu}
      `)}}return{attach:c,update:o}}import{spectatorZone as TB}from"./summit.js";var Cg=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],tc={value:null},Lo={value:0},bs={value:1};function yg(){if(tc.value)return;let n=document.createElement("canvas");n.width=512,n.height=576;let t=n.getContext("2d"),e=93,i=()=>(e=Math.imul(e,16807)>>>0)/4294967296;Cg.forEach(([s,r,o,a,c],l)=>{t.save(),t.translate(256*(l%2),192*Math.floor(l/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let A=0;A<256;A+=3)t.fillStyle="rgba(69,45,17,"+i()*.085+")",t.fillRect(A,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[A,h]of[s,r].entries()){let u=Math.min(63,210/h.length);t.textAlign="center",t.fillStyle=A===0?a:c,t.font="italic 900 "+(A?83:74)+"px Arial";for(let[f,p]of[...h].entries())t.save(),t.translate(128+u*(f-(h.length-1)/2),78+A*78+i()*7),t.rotate((i()-.5)*.16),t.fillText(p,0,0,u*.98),t.restore()}t.restore()}),tc.value=new gn(n),tc.value.colorSpace=xe}function _g(n,t,e,i,s){let{pos:r,uv:o,wind:a,colors:c,indices:l}=n,A=new U;for(let h=t;h<e;h+=4){let u=Math.floor(h/32),f=u%2?-1:1;if(h%32!==20||!TB(h)||h<14480||u%4===0)continue;let p=Math.min(...[15e3,37e3,65e3].map(C=>Math.abs(h-C)));if(p<8||[100,200,300,500].some(C=>Math.abs(C-p)<6))continue;let m=i(h),g=(u*5+Math.floor(u/5))%Cg.length,d=2.31+.14*Math.sin(u*37),x=.15*Math.sin(u*11),y=f*(s(h)+.81);for(let C of[!1,!0]){let _=r.length/3;for(let E=0;E<4;E++){let I=E%2,v=Math.floor(E/2),B=(I-.5)*(C?1.08:.043),M=C?(v-.5)*.65:-1.19+v*.93,S=B*Math.cos(x)-M*Math.sin(x);A.set(y+.84*S,d+M*Math.cos(x)+B*Math.sin(x),f*.54*S+(C?.025:0)).applyMatrix4(m),r.push(...A.toArray()),c.push(...C?[.93,.91,.86]:[.26,.15,.07]),a.push(C?2:3,h,0,0),o.push((g%2+.017+.966*I)/2,(2-Math.floor(g/2)+.018+.964*v)/3)}l.push(_,_+1,_+2,_+2,_+1,_+3)}}}import{spectatorZone as RB}from"./summit.js";var Wn={value:0},$i={value:0},vg=new tn({side:Ae,vertexColors:!0});vg.onBeforeCompile=n=>{yg(),n.uniforms.signMap=tc,n.uniforms.passing=Lo,n.uniforms.motion=bs,n.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+n.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),n.uniforms.flagTime=Wn,n.uniforms.courseWind=$i,n.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
`+n.vertexShader.replace("#include <begin_vertex>",`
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
 `)};var DB=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],Eg=[0,1,0,2,0,3,0,0,4,2,0,5,0];function QB(n){return DB[Eg[n%Eg.length]]}function Mg(n,t,e,i,s){let r=[],o=[],a=[],c=[],l=[],A=new U;for(let u=t;u<e;u+=4){let f=Math.floor(u/32);if(!RB(u)||u%32!==4*((f*7+3)%5))continue;let p=f%2?1:-1,m=i(u),g=p*(s(u)+.48),d=new U(g,0,0).applyMatrix4(m),x=3.61+.43*Math.sin(f*43),y=QB(f),C=y[0],_=C?2:4,E=C?12:6,I=y[4]||[0,1/3,2/3,1];n.shape("bar",12764871,g,x/2,0,.021,x,.021);for(let v=0;v<3;v++){let B=new Mt(y[1+v]);for(let M=0;M<=E;M++)for(let S=0;S<=_;S++){let b=C?M/E:(v+M/E)/3,w=C?I[v]+(I[v+1]-I[v])*S/_:S/_,D=r.length/3;A.set(g+p*b*1.47,x-.04-.96*w-.25*b*b,.36*b+.09*Math.sin(9*b)*b).applyMatrix4(m),r.push(A.x,A.y,A.z),o.push(b,w),a.push(p,f%19,d.x,d.z),c.push(B.r,B.g,B.b),M&&S&&l.push(D-_-2,D-1,D,D-_-2,D,D-_-1)}}}if(_g({pos:r,uv:o,wind:a,colors:c,indices:l},t,e,i,s),!r.length)return;let h=new Ft;for(let[u,f,p]of[["position",r,3],["uv",o,2],["wind",a,4],["color",c,3]])h.setAttribute(u,new gt(f,p));h.setIndex(l),n.add(new Xt(h,vg))}var Bg=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(n=>n.map(t=>t/900));function Sg(n){Object.assign(n.uniforms,{raceStation:Lo,cheersEnabled:bs,cheerTime:Wn}),n.vertexShader=`
    attribute vec4 reaction;
    attribute vec2 relief;
    uniform float raceStation, cheersEnabled, cheerTime;
  `+n.vertexShader.replace("#include <begin_vertex>",`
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
  `)}function bg(n){n.vertexColors=!0,n.onBeforeCompile=Sg,n.map.anisotropy=4;let t=new so({depthPacking:tu,map:n.map,alphaTest:n.alphaTest,side:Ae});return t.onBeforeCompile=Sg,t}var Nn=n=>{let t=Math.sin(n*128.51+2.3)*39471.35;return t-Math.floor(t)};function Tg(n,t,e,i,s){let r=[],o=[],a=[],c=[],l=[],A=[],h=new U;function u(p,m,g,d,x,y){let C=r.length/3,_=Bg[n],E=new Mt(16774893),I=_.length;for(let v=0;v<=2*I;v++){let B=v>>1,M=!(v%2),S=M?B===0?0:B===I?1:(_[B-1]+_[B])/2:_[B],b=p+8*(d?1-S:S),w=y*31+B,D=M?w-1:w,L=(Nn(w)+Nn(D))*.5,N=x?.022:.057,F=x?-.095:.28+g*.66,G=(g?.24:0)+.1*L,k=i(b),P=s(b)+F,K=6.28*Nn(w+152);for(let q of[0,.37,1]){let it=N*(M?.38:-(.52+L*.48)),H=m*it*(q===0?.45:1);l.push(k.elements[0]*H,k.elements[2]*H),h.set(m*P,0,0).applyMatrix4(k),r.push(h.x,h.y+.68+G+2.12*q,h.z),a.push(S,q);let et=(g?.63:.96)*(M?.91:1)*(q===0?.43:1)*(.88+.16*Nn(w+89));o.push(E.r*et,E.g*et,E.b*et),c.push(b,K,q===0?0:q===1?1.27:.75,6.28*Nn(D+152))}}A.push({first:C,s:p,columns:2*I})}function f(){if(!A.length)return;let p=new Ft;for(let[x,y,C]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",c,4],["relief",l,2]])p.setAttribute(x,new gt(y,C));let m=new Gt(new Uint16Array(A.length*2*Bg[n].length*12),1).setUsage(He);p.setIndex(m);let g=new Xt(p,t);g.customDepthMaterial=e,g.frustumCulled=!0;let d;return g.updateCrowd=x=>{let y=Math.floor(x/8);if(d===y)return;if(d!==void 0&&!A.some(({s:E})=>Math.abs(E/8-d)<=5!=Math.abs(E/8-y)<=5)){d=y;return}d=y;let C=0,_=m.array;for(let{first:E,s:I,columns:v}of A){let B=Math.abs(I/8-y)<=5,M=B?v:8;for(let S=0;S<M;S++){let b=E+3*Math.round(S*v/M),w=E+3*Math.round((S+1)*v/M),D=B?1:2;for(let L=0;L<2;L+=D)_[C++]=b+L,_[C++]=w+L,_[C++]=w+L+D,_[C++]=b+L,_[C++]=w+L+D,_[C++]=b+L+D}}p.setDrawRange(0,C),m.clearUpdateRanges(),m.addUpdateRange(0,C),m.needsUpdate=!0},g}return{add:u,finish:f}}var wg=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function Rg(n,t,e){let i=[],s=[],r=[],o=[],a=[],c=[],l=[],A=new U;function h(f,p){let m=f/8+p*113,g=c.length,d=3+Math.floor(Nn(m)*3),x=wg.map((C,_)=>_);for(let C=x.length-1;C>0;C--){let _=Math.floor(Nn(f*3+C)*(C+1));[x[C],x[_]]=[x[_],x[C]]}let y=.65+Nn(m+159)*1.3;for(let C=0;C<d;C++){let _=x[(p<0?0:6)+C],[E,I,v,B]=wg[_],M=m*29+C,S=f+y+C*.78+(C>=2?1.32:0)+.11*Nn(M),b=t(S),w=e(S),D=.89+.17*Nn(M+99),L=D*(I-E)/(B-v),N=.42+.21*Nn(M+9),F=6.28*Nn(M+88),G=p<0,k=i.length/3;for(let P=0;P<3;P++){let K=P*.5,q=(K-.5)*L;for(let it=0;it<3;it++){let H=it*.5,et=.07+p*q*N+(P===1?-.046:.042)-.037*H;A.set(p*(w+et),0,p*q*Math.sqrt(1-N*N)).applyMatrix4(b),i.push(A.x,A.y+.84+D*H,A.z),s.push((E+(I-E)*(G?1-K:K))/1254,1-(B-(B-v)*H)/1254);let W=[.35,.92,1.03][it]*(P===1?1:.85)*(.86+.14*Nn(M+75));r.push(W,W*.96,W*.91),o.push(0,0);let J=[1,7,8].includes(_);if(a.push(S,F,H*(J?.23:1.05),F+.4),P&&it){let V=k+3*P+it;c.push(V-4,V-1,V,V-4,V,V-3)}}}}l.push({s:f,first:g,end:c.length})}function u(){if(!l.length)return;let f=new Ft;for(let[g,d,x]of[["position",i,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])f.setAttribute(g,new gt(d,x));f.setIndex(c);let p=new Xt(f,n);p.customDepthMaterial=n.userData.cheerDepth;let m;return p.updateCrowd=g=>{let d=Math.floor(g/8)*8;if(m===d)return;m=d;let x=f.index.count,y=0;for(let C of l)Math.abs(C.s-d)<=64&&(x=Math.min(x,C.first),y=C.end);p.visible=y>x,f.setDrawRange(x,Math.max(0,y-x))},p}return{add:h,finish:u}}import{frontGrid as A2}from"./start-grid.js";function Dg(n,t){let e=n<2,i=n===2,s=1359+733*n,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],c=[],l=[],A=[],h=(I,v,B)=>new U(I,v,B),u=(I,v,B)=>h(Math.cos(I)*v,B,Math.sin(I)*v),f=h(0,0,0),p=0;function m(I,v,B,M,S=1,b=0){c.push(Math.round(f.x*b),Math.round(f.y*b),Math.round(f.z*b),p),o.push(I.x,I.y,I.z),l.push(v,1-B),a.push(M,M*S,M*(S===1?1.04:.85))}let g=i?.75:.5;function d(I,v,B,M,S){let b=v.clone().sub(I).normalize(),w=b.clone().cross(h(0,0,1)).normalize(),D=b.clone().cross(w);for(let L=0;L<=S;L++){let N=L/S*2*Math.PI,F=w.clone().multiplyScalar(Math.cos(N)).addScaledVector(D,Math.sin(N)),G=(i?.66:1.22)*(.56+.73*Math.max(0,F.x*.62-F.z*.78)),k=g+.011+.228*L/S,P=o.length/3;m(I.clone().addScaledVector(F,B),k,.99,G*.71),m(v.clone().addScaledVector(F,M),k,.52,G,1,.67),L&&A.push(P-2,P,P-1,P,P+1,P-1)}}let x=h(0,-.015,0),y=h(e?.012:.048,e?.975:.83,e?0:.014);d(x,y,i?.017:.024,.004,t?5:8);function C(I,v,B,M,S,b,w){let D=v.clone().sub(I).normalize(),L=u(M+Math.PI*.5,B,0).applyAxisAngle(D,S),N=b%2*.5+.008,F=N+.484,G=b===2?.508:.008,k=G+.484,P=o.length/3,K=r()>.5;for(let[q,it,H,et]of[[I,-1,k,.56],[I,1,k,.64],[v,-1,G,1],[v,1,G,1.14]])m(q.clone().addScaledVector(L,it),K===(it===1)?N:F,H,w*et,e?1.04:.98,q===v?1:0);A.push(P,P+1,P+2,P+2,P+1,P+3)}let _=e?t?36:55:t?30:46;for(let I=0;I<_;I++){let v=(I+r()*.77)/_,B=I*2.39996+r()*.52,M=e?(n===0?.135:.265)+v*(n===0?.82:.69):.23+v*.55,S=x.clone().lerp(y,M/y.y),b=(.8+.29*r())*(e?.5*(1-.91*v):.54*Math.sqrt(1-(v-.34)**2*1.7)),w=e?.015+.08*r()+.07*v:.055+.2*r()+.064*v,D=S.clone().add(u(B,b,Math.min(1.014-M,w))),L=S.distanceTo(D);p=1+I*73%127,f.subVectors(S,D).multiplyScalar(.32),f.y=L*(e?.085:.14),f.multiplyScalar(127/.25);let N=1+.23*Math.sin(I*7.82+n),F=(e?.43:.39)*L*(t?1.18:1)*N,G=e?0:i?1:2,k=(e?1.52:1.12)*(.58+.6*v)*(.84+r()*.4);I%(t?5:3)===0&&d(S,S.clone().lerp(D,.67),e?.006:.011,.002,t?3:4);let P=(r()-.5)*1.45;C(S,D,F,B,P,G,k),(!t||I%3!==0)&&C(S,D,F*.9,B,P+1.44,G,k*.9)}let E=new Ft;for(let[I,v,B]of[["position",o,3],["uv",l,2],["color",a,3]])E.setAttribute(I,new gt(v,B));return E.setAttribute("growth",new ga(c,4,!0)),E.setIndex(A),E.computeVertexNormals(),E.computeBoundingSphere(),e||(E.boundingSphere.radius=Math.max(E.boundingSphere.radius,.8)),E}function Qg(n,t){let e=new tn({map:n,vertexColors:!0,side:Ae,alphaTest:.245});return e.onBeforeCompile=i=>{i.vertexShader=`uniform float weather; attribute vec4 growth;
`+i.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vec3 radial = mat3(instanceMatrix)*vec3(position.x,.06,position.z);
      vec3 sunDir = normalize(vec3(-20.,15.,14.));
      float sunlight = smoothstep(-.6,.93,dot(normalize(radial),sunDir));
      float sky = smoothstep(.05,.95,position.y);
      float direct = sunlight * (weather > .5 ? .42 : 1.);
      vColor.rgb *= vec3(.32,.38,.48) + vec3(.23,.23,.26)*sky
                      + vec3(1.26,1.11,.85)*direct;
      if (weather < 1.5 && (uv.x < .5 || uv.y > .5)) {
        // Let light through the thin outer leaves when looking toward
        // the sun. The branch bases and bark stay cool and occluded.
        vec3 ray = (instanceMatrix * vec4(position,1.)).xyz-cameraPosition;
        float through = smoothstep(.12,.94,dot(normalize(ray),sunDir));
        float thin = fract(uv.y*2.);
        float glow = through*thin*(.35+.65*sky)*(weather>.5?.14:1.);
        vColor.rgb *= vec3(1.+sunlight*.32,1.,.89)
                    + vec3(1.18,.87,.23)*glow;
      }
    `),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 habit = fract(instanceMatrix[3].xz * vec2(.319,.237)) - .5;
      // The same tree and branch always resolve to the same two values.
      // Move the whole tip together, including both sides of each spray.
      vec2 shape = fract((habit.xy + habit.yx*.47) * (growth.w*19.+1.));
      transformed.xz += .25*growth.xz*shape.x;
      transformed.y += .25*growth.y*(shape.y*2.-1.);
      float crownHeight = smoothstep(.18,.94,position.y);
      transformed.xz *= 1. + habit*.37*crownHeight;
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(i.uniforms.treeTime=Wn,i.uniforms.crosswind=$i,i.vertexShader=`uniform float treeTime,crosswind;
`+i.vertexShader.replace("#include <begin_vertex>",`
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function Fg(n){n.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function Lg(){let e=new Float32Array(131072);function i(o,a,c,l,A,h,u){let f=Math.abs(c);for(let p=0;p<=f;p++){let m=p/f,g=o+Math.sign(c)*p,d=a+l*m+A*4*m*(1-m),x=h*(1-.53*m),y=u*Math.sin(Math.PI*m)**.7;for(let C=Math.max(0,Math.floor(d-x*3));C<=Math.min(255,d+x*3);C++){let _=(C-d)/x;e[C*512+g]+=y*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[c,l,A,h,u,f]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])i(a,c+o*3,-o*l,A+o*6,h,u,f)}for(let o of[151,221,291])i(o,169,70,0,3,1.4,1.65),i(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),c=(e[o+512]||0)-(e[o-512]||0),l=127/Math.hypot(2,a,c);s[o*4]=128+a*l,s[o*4+1]=128+c*l,s[o*4+2]=128+2*l,s[o*4+3]=255}let r=new Ne(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Ue,r.magFilter=de,r.needsUpdate=!0,r}function Ng(n){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),i=s=>"#"+s.toString(16).padStart(6,"0");return n.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=i(r),e.fillRect(0,0,256,128),e.fillStyle=i(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let l of[64,192])e.save(),e.translate(l,67),e.rotate(Math.PI),e.fillStyle=i(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let l of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,l),e.lineTo(256,l),e.stroke(),e.fillStyle="#ffffff69";for(let A=0;A<256;A+=4)e.fillRect(A,l+1,2,1)}for(let l=0;l<256;l+=5)e.fillStyle="#ffffff0d",e.fillRect(l,0,1,128);let c=e.createLinearGradient(0,0,0,128);c.addColorStop(0,"#080d2544"),c.addColorStop(.17,"#00000000"),c.addColorStop(.48,"#ffffff14"),c.addColorStop(.8,"#11132516"),c.addColorStop(1,"#11132565"),e.fillStyle=c,e.fillRect(0,0,256,128),e.restore()}),t}var FB=new U(0,-1,0),LB=new ye(1,0,0,0);function Ug(n,t){return n.setFromUnitVectors(FB,t).multiply(LB)}function Pg(n){let t=n?24:40,e=[],i=[],s=[];[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]].forEach(([a,c,l],A)=>{for(let h=0;h<=t;h++){let u=(h/t-.5)*Math.PI*2,f=e.length/3,p=Math.max(0,Math.cos(u)),m=Math.abs(u)<1.32?Math.cos(u*Math.PI/.88)**2:0,g=A===5?1:A===4?.36:0,d=m*(A===5||A===6?.006:A===4?.002:0),x=m*(.007*g+.0025*Math.max(0,1-Math.abs(a-.098)/.065)),y=.002*Math.cos(u*7.14)*Math.max(0,1-a/.18),C=-.012*Math.exp(-u*u*7)*Math.exp(-((a-.39)**2)*90),_=.004*Math.sin(53*a+Math.abs(u)*5)*Math.sin(a*6);e.push(Math.sin(u)*(c+x),a-d,(l+x)*Math.cos(u)+.027*Math.sin(a*6)+p*(y+C+_)),s.push(h/t,a/.52),A&&h&&i.push(f-t-2,f-t-1,f-1,f-1,f-t-1,f)}});let o=new Ft;return o.userData.segments=t,o.setAttribute("position",new gt(e,3)),o.setAttribute("uv",new gt(s,2)),o.setIndex(i),o.computeVertexNormals(),o}function Gg(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createImageData(512,256),s=i.data,r=n.image.data,o=493;for(let c=0;c<256;c++)for(let l=0;l<512;l++){let A=(c*512+l)*4;o=Math.imul(o,1664525)+1013904223|0;let h=((o>>>24)-128)/128,u=(r[A+1]-128)*.88+(r[A]-128)*.25-(255-r[A+2])*.55,p=Math.abs(l-256)>94&&Math.abs(l-256)<157&&(l+(c>>1&1))%3===0&&c%2===0,m=u+h*10+((l+c)%3===0?5:-2)-(p?35:0);s[A]=m>0?255:10,s[A+1]=m>0?253:16,s[A+2]=m>0?242:34,s[A+3]=Math.min(88,Math.abs(m))}e.putImageData(i,0,0);for(let c of[-1,1])for(let[l,A,h]of[[63,.42,45],[132,-.29,39],[153,-.19,56]]){e.save(),e.translate(256+c*99,l),e.rotate(c*A),e.scale(h,6);let u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,"#08132969"),u.addColorStop(.52,"#08132926"),u.addColorStop(1,"#08132900"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let c of[-1,1])e.beginPath(),e.moveTo(256+c*34,0),e.quadraticCurveTo(256+c*52,50,256+c*106,72),e.lineTo(256+c*106,255),a();for(let c of[151,221,291])e.beginPath(),e.moveTo(c,169),e.quadraticCurveTo(c+35,176,c+70,169),a();for(let c of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(c,185,64,46);e.shadowBlur=0;for(let c of[12,237,251])e.beginPath(),e.moveTo(0,c),e.lineTo(512,c),a();return t}var Og=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function kg(n,t,e,i,s){n.save(),n.fillStyle=e,n.textAlign="center",n.font="italic 900 17px Arial",n.fillText(Og[t%Og.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(n.fillStyle=r,n.translate(256,35),n.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;n.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){n.lineWidth=5,n.strokeStyle=r;for(let o of[-7,7])n.beginPath(),n.arc(o,0,8,0,2*Math.PI),n.stroke()}else n.beginPath(),n.moveTo(-21,8),n.lineTo(-6,-10),n.lineTo(1,-1),n.lineTo(9,-12),n.lineTo(21,8),n.lineTo(11,8),n.lineTo(7,0),n.lineTo(1,8),n.lineTo(-6,0),n.lineTo(-12,8),n.fill();n.restore(),n.save(),n.fillStyle=e,n.font="900 10px Arial",n.textAlign="center";for(let o of[-1,1]){let a=256+o*77;n.fillStyle=e,n.fillRect(a-13,64,26,2),t%4===3&&(n.fillStyle=s),n.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])n.fillStyle=i,n.fillRect(o-19,240,38,8),n.fillStyle="#ecf1f3",n.fillRect(o-16,242,32,3);n.restore()}function zg(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+"-yarn",n.onBeforeCompile=(s,r)=>{e.call(n,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      // Keep the printed ink in the diffuse term. Skylight opens up the
      // shoulders even when the rider is turned away from the key light.
      vec3 fabricN=transformDirectionByInverseViewMatrix(normal,viewMatrix);
      float skyView=clamp(.48+.52*fabricN.y,0.,1.);
      vec3 fill=mix(vec3(.35,.27,.24),vec3(.93,1.,1.),skyView);
      outgoingLight=outgoingLight*(1.13-.14*rain)
        +diffuseColor.rgb*fill*(.29+.035*rain);
      // Grazing light glances off the knit. The hem underneath the
      // pockets faces the ground and gets very little of this sheen.
      vec3 fuzz=mix(vec3(.81,.91,1.),diffuseColor.rgb,.52);
      outgoingLight+=fuzz*nap*skyView*(.21+.085*rain);
      #include <opaque_fragment>
      `)}}function Zu(n,t){let e=n.material,i=n.geometry.userData.bareBand,s=i?`int row=(gl_VertexID / ${i.sides}) % ${i.rows};
     bare=float(row>=${i.first} && row<=${i.last});`:"bare=1.;";e.customProgramCacheKey=()=>"rider-skin"+s,e.onBeforeCompile=r=>{r.uniforms.riderWeather=t,r.vertexShader=`varying float bare;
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
        float sunFacing=dot(worldN,vec3(-.69,.52,.49));
        float wrap=1.-abs(sunFacing);
        // Warm reflected light at the transition to shadow and cooler
        // reflected skylight over curved, upward-facing skin.
        vec3 skin=outgoingLight*(.68+.48*sky);
        // A shallow backlit edge transmits more warm light than the
        // centre of a limb. Keep it weak under an overcast sky.
        float thin=rim*max(0.,-sunFacing);
        skin+=diffuseColor.rgb*vec3(.2,.073,.038)*(wrap*wrap+1.9*thin)*(1.-.72*wetSkin);
        skin+=vec3(.13,.15,.19)*rim*(.22+.78*sky)*(.57+.43*wetSkin);
        outgoingLight=mix(outgoingLight+vec3(.046,.054,.071)*rim*sky,skin,bare);
        #include <opaque_fragment>
      `)}}function IA(n,t,e,i){let s=new Ft,r=n*t,o=e*r,a=(n-1)*t*6,c=o>65535?Uint32Array:Uint16Array,l=new c(e*a),A=0;for(let y=0;y<e;y++)for(let C=1;C<n;C++){let _=y*r+C*t;for(let E=0;E<t;E++){let I=_+E,v=_+(E+1)%t;l[A++]=I-t,l[A++]=I,l[A++]=v,l[A++]=v,l[A++]=v-t,l[A++]=I-t}}s.setIndex(new Gt(l,1));for(let y of["position","normal","color"]){let C=new Gt(new Float32Array(o*3),3);s.setAttribute(y,C.setUsage(He))}let{position:h,normal:u,color:f}=s.attributes,p=Array.from({length:e},()=>({})),m=0;function g(y,C,_){if(m===e)throw new RangeError("Limb capacity exceeded");let E=p[m],I=m++*r;return(E.skin!==y||E.kit!==C||E.side!==_)&&(i(f,I,y,C,_),E.skin=y,E.kit=C,E.side=_,an(f,I,I+r)),I}function d(){m=0}function x(){s.setDrawRange(0,m*a),m&&(an(h,0,m*r),an(u,0,m*r))}return{geometry:s,position:h,normal:u,next:g,reset:d,finish:x}}var Hg=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.82,30,27,.89],[2.835,32,29,1],[2.94,32,28,1],[3,24,22,.86]];function Vg(n,t){let e=n?7:12,i=n?Hg.filter((S,b)=>![2,4,6,9,10].includes(b)):Hg,{geometry:s,position:r,normal:o,next:a,reset:c,finish:l}=IA(i.length,e,t,B),A=new Xt(s,new Te({vertexColors:!0,shininess:22,specular:1446673}));A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,A.renderOrder=-4,n||dA(A,i.length,e,[0,1,3,5,7,8,11,13,14]);let h=Array.from({length:e},(S,b)=>{let w=b*Math.PI*2/e;return[Math.sin(w),Math.cos(w)]}),u=new Float64Array(i.length*e);for(let S=0;S<i.length;S++){let b=Math.max(0,1-2*Math.abs(i[S][0]-1.5));for(let w=0;w<e;w++)u[S*e+w]=Math.max(0,h[w][1])*b}let f=new U,p=new U,m=new U,g=new U,d=new U,x=new U,y=new U,C=new U,_=new U,E=new U,I=new U,v=ai(1053985);function B(S,b,w){let D=ai(w),L=0;for(let[N,,,F]of i){let G=N>=2.835?v:D,k=Math.max(0,1-Math.abs(N-1.5)*1.6);for(let[,P]of h){let K=Math.max(0,-P)*k,q=u[L++],it=F*(1-.38*K-.12*Math.max(0,-P));S.setXYZ(b++,G.r*it,G.g*it*(1-.08*q),G.b*it*(1-.1*q))}}}function M(S,b,w,D,L,N){let F=a(L);F||A.position.setFromMatrixPosition(S),f.subVectors(w,b).normalize(),p.subVectors(D,w);let G=p.length();p.normalize(),m.crossVectors(f,p);let k=Math.atan2(m.length(),f.dot(p));m.lengthSq()<1e-10&&(m.set(1,0,0),Math.abs(f.x)>.88&&m.set(0,1,0),m.addScaledVector(f,-m.dot(f))),m.normalize(),g.crossVectors(f,m);let P=Math.tan(k*.5),K=fn.clamp(.052*P,.018,.091),q=K/Math.max(P,1e-6);y.copy(w).addScaledVector(f,-K);for(let it=0;it<i.length;it++){let[H,et,W]=i[it],J=k*Math.max(0,Math.min(H-1,1));d.copy(g).multiplyScalar(Math.cos(J)).addScaledVector(f,Math.sin(J)),H<=1?x.copy(y).addScaledVector(f,(H-1)*(.143-K)):H<2&&P<1e-6?x.copy(w).addScaledVector(f,2*(H-1.5)*K):H<2?x.copy(y).addScaledVector(d,q).addScaledVector(g,-q):x.copy(w).addScaledVector(p,K+(G-.013-K)*(H-2));let V=W*.001*N,j=H>=1&&H<=2?Math.min(q*.85,V):V;for(let ut=0;ut<e;ut++){let[ht,_t]=h[ut],Et=_t<0?j:V,mt=u[it*e+ut];C.copy(x).addScaledVector(m,ht*et*.001*N).addScaledVector(d,_t*Et+.004*mt*mt).applyMatrix4(S).sub(A.position);let Vt=F+it*e+ut;r.setXYZ(Vt,C.x,C.y,C.z)}}for(let it=0;it<i.length;it++)for(let H=0;H<e;H++){let et=F+it*e+H;E.fromBufferAttribute(r,it===i.length-1?et:et+e).sub(C.fromBufferAttribute(r,it===0?et:et-e)),I.fromBufferAttribute(r,H===e-1?et+1-e:et+1).sub(C.fromBufferAttribute(r,H===0?et+e-1:et-1)),_.crossVectors(E,I).normalize(),o.setXYZ(et,_.x,_.y,_.z)}}return{mesh:A,add:M,reset:c,finish:l}}var We={value:0},Yg={value:null};function ju(n,t,e="#include <map_fragment>"){let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.onBeforeCompile=function(r,o){i.call(this,r,o),r.uniforms.weather=We,r.uniforms.environmentSky=Yg,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},n.customProgramCacheKey=()=>s+t}function Wg(n,t,e,i,s,r=!1,o){if(Yg.value=s,ju(n,`
 if(weather>.5){
  vec3 V=normalize(vViewPosition);
  vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
  float ripple=texture2D(map,vMapUv*vec2(.56,.21)).g;
  float pool=waterFilm;
  vec2 st=vec2(.5+atan(R.x,-R.z)/6.283185,.5+asin(max(0.,R.y))*.3183);
  vec3 sky=texture2D(environmentSky,st+vec2(.012,.05)*(ripple-.17)*(1.-.8*pool),mix(3.5,1.2,pool)).rgb;
  sky=mix(sky,vec3(.88,.94,1.)*dot(sky,vec3(.21,.72,.07)),.49);
  float fresnel=pow(1.-clamp(dot(normal,V),0.,1.),3.);
  // At grazing angles even a thin film catches skylight. Broken
  // aggregate diffuses the reflection outside the smooth wheel paths.
  float sheen=max(pool,.47*burnish);
  float film=(.22+.78*sheen)*(.17+.78*fresnel);
  outgoingLight=mix(outgoingLight*.49,sky*sky*.62,film);
    if(weather<1.5){
     vec2 screen=.5+.5*reflectionClip.xy/reflectionClip.w;
     screen+=vec2(grit,ripple-.09)*vec2(.012,.04)*(1.-.83*sheen);
     vec4 image=texture2D(wetRiders,screen);
     float amount=(.25+.57*sheen)*(.69+.31*fresnel);
     outgoingLight=outgoingLight*(1.-image.a*amount)+image.rgb*amount;
    }
  if(weather>1.5){
   float lane=roadLateral();
   // Slush breaks up on the shoulders of the compressed tracks.
   float drift=.29*(wear.g-.5)+.28*grainContrast;
   float tracks=smoothstep(.08,.6,abs(abs(lane)-1.41+drift)+ripple*.56+grit*.14);
   float snow=clamp(.18+.59*tracks+.23*smoothstep(2.,3.,abs(lane))+drift,0.,1.);
   ${o?`
   float distanceAlong=station-trackFocus;
   float wear=texture2D(tyreMarks,vec2(.5+lane/8.,station/128.)).r;
   float nearField=1.-smoothstep(32.,47.,abs(distanceAlong));
   float resolved=1.-smoothstep(.035,.14,fwidth(lane));
   snow*=1.-wear*nearField*resolved*.79;
   `:""}
   outgoingLight=mix(outgoingLight,vec3(.73,.83,.96)*(.65+.55*ripple+grain*.33),snow);
  }
 }`,"#include <envmap_fragment>"),o){let c=n.onBeforeCompile;n.onBeforeCompile=function(l,A){c.call(this,l,A),l.uniforms.tyreMarks=o.texture,l.uniforms.trackFocus=o.focus,l.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+l.fragmentShader}}let a=[i.slate,i.paving];r||a.push(t,e);for(let c of a)ju(c,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let c of[i.leaf0,i.grove,i.crown0].filter(Boolean))ju(c,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function qg(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new tn({map:new gn(n),transparent:!0,depthWrite:!1,color:725273,opacity:.71})}function Jg(n){let t=new Gt(new Float32Array(1920),3).setUsage(He),e=new Ft;e.setAttribute("position",t);let i=new Gt(new Uint8Array(t.count),1,!0).setUsage(He);e.setAttribute("sprayStrength",i);let s=new eo({size:.025,transparent:!0,opacity:.46,depthWrite:!1});s.onBeforeCompile=d=>{d.vertexShader=`attribute float sprayStrength; varying float mist;
`+d.vertexShader.replace("gl_PointSize = size;",`
        mist = sprayStrength;
        // Fine mist spreads as it dissipates, with a bright wet core.
        gl_PointSize = size * (1.42 - .56 * mist);`),d.fragmentShader=`varying float mist;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 d=gl_PointCoord-.5;
 float radius2=dot(d,d);
 diffuseColor.a*=mist*(.76*(1.-smoothstep(.0,.075,radius2))+.24*(1.-smoothstep(.012,.25,radius2)));
 #include <opaque_fragment>`)};let r=new Ia(e,s);r.frustumCulled=!1,n.add(r);let o=Float32Array.from({length:1024},(d,x)=>Math.abs(Math.sin(29.351*x)*2187.113)%1),a=new WeakMap,c=0,l=0,A=0,h=1,u=0,f=0;function p(d){if(c=0,f++,u=d.weather,!u)return;let x=u===2;s.size=x?.038:.036,s.opacity=x?.8:.64,l=d.time*3,A=d.p.s,h=d.rear?-1:1}function m(d,x,y){if(!u||c===t.count||d.v<1.5||d.finish)return;let C=h*(d.s-A);if(C<-.6||C>18)return;let _=x.elements,E=y?.rearX??0,I=(y?.rearZ??.51)+.04,v=_[12]+E*_[0]+I*_[8],B=_[13]+E*_[1]+I*_[9],M=_[14]+E*_[2]+I*_[10],S=d.id?25:100,b=Math.min(S,Math.floor(d.v*(d.id?2.6:10)),t.count-c),w=a.get(d);w||(w={data:new Float32Array(S*7),frame:-1},a.set(d,w));let D=w.frame===f-1&&w.weather===u&&l>=w.phase&&l-w.phase<1&&Math.abs(d.s-w.station)<14,L=w.data,N=Math.min(d.v,18),F=Math.min(2.65,N*(u===2?.28:.32)),G=Math.min(1,N/9),k=d.id*29;for(let P=0;P<b;P++){let K=(P*7+k)%1020,q=l+o[K],it=Math.floor(q),H=(q-it)/3,et=P*7;if(!D||P>=w.count||L[et]!==it){let J=Math.abs(2*o[K+2]-1),V=d.v-N*(.16+.46*o[K+1]),j=F*(o[K+2]-.5),ut=G*(1.65+o[K+3]*(2.4-1.6*J)),ht=H*d.v;L[et]=it,L[et+1]=v+ht*_[8],L[et+2]=B+ht*_[9],L[et+3]=M+ht*_[10],L[et+4]=j*_[0]-V*_[8],L[et+5]=ut-V*_[9],L[et+6]=j*_[2]-V*_[10]}t.setXYZ(c,L[et+1]+H*L[et+4],L[et+2]+H*(L[et+5]-4.905*H),L[et+3]+H*L[et+6]);let W=1-3*H;i.array[c++]=255*W*(2-W)*(.5+.5*o[K+4])}w.frame=f,w.weather=u,w.phase=l,w.station=d.s,w.count=b}function g(){r.visible=c>0,e.setDrawRange(0,c),c&&(an(t,0,c),an(i,0,c))}return{reset:p,add:m,finish:g}}function NB(n,t,e){if(!t)return n.set(0,0,1);let i=t.elements,{x:s,y:r,z:o}=e;return n.set(.5*(i[0]*s+i[4]*r+i[8]*o),.5*(i[1]*s+i[5]*r+i[9]*o),-(i[3]*s+i[7]*r+i[11]*o))}var Kg=new WeakSet;function Xg(n){Zg(n,"rider","0.")}function $u(n){Zg(n,"scenery",".8+.2*clamp((9.*gl_FragCoord.w-.075)/.925,0.,1.)")}function Zg(n,t,e){if(n.transparent||Kg.has(n))return;Kg.add(n);let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-"+t+"-mask",n.onBeforeCompile=function(r,o){i.call(this,r,o),r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=${e};`)}}function jg(n,t){if(t)return n.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,i={frame:{value:null},speed:{value:0},flow:{value:new U},weather:We},s=new Qe({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform float speed,weather;uniform vec3 flow;
 // Reject samples landing on a rider, including partially covered edges.
 vec3 scenery(vec2 uv,vec3 fallback){
  vec4 tap=texture2D(frame,uv);
  return mix(fallback,tap.rgb,smoothstep(.75,.8,tap.a));
 }
 void main(){
 vec2 r=st-vec2(.5,.54);
 vec4 centre=texture2D(frame,st);
 vec3 c=centre.rgb;
 float outer=smoothstep(.2,.6,length(r))*smoothstep(.1,.34,abs(r.x));
 float motion=clamp(5.*centre.a-4.,0.,1.);
 vec2 offset=outer*speed*motion*clamp(flow.xy+(st-.5)*flow.z,vec2(-.55),vec2(.55))*.016;
 if(dot(offset,offset)>.00015*.00015){
  c=(c*2.+scenery(st+offset,c)+scenery(st-offset,c)
     +scenery(st+offset*2.,c)+scenery(st-offset*2.,c))/6.;
 }
 // Grade the resolved colour once. Anchor black and white so bright
 // helmet vents and the number panels retain their edge contrast.
 float luma=dot(c,vec3(.213,.715,.072));
 float day=1.-step(.5,weather);
 c=mix(vec3(luma),c,1.065);
 c+=c*(1.-c)*(.46*(luma-.36)+vec3(-.04,.014,.105)*(1.-luma)
     +day*vec3(.125,.035,-.15)*luma);
 c*=1.-.15*dot(r,r);
 gl_FragColor=vec4(c,1.);
 }`}),r=new Xt(new mn(2,2),s),o=new Wi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(c,l,A)=>{NB(i.flow.value,l,A);let{width:h,height:u}=n.domElement;(!e||e.image.width!==h||e.image.height!==u)&&(e?.dispose(),e=i.frame.value=new xa(h,u),e.magFilter=e.minFilter=de),i.speed.value=a.matches?0:c,n.copyFramebufferToTexture(e),n.render(r,o)}}var $g=n=>n?14:32,UB=n=>n?12:20;function tm(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function em(n,t){let e=new Uint8Array(160),i=$g(t),s,r;function o(c,l){e[c-n+(l>0?1:0)]=1}function a(c,l,A,h,u){let f=c>0?1:0;for(let p=n;p<n+160;p+=2){let m=p-n+f;if(!e[m])continue;let g=(p-l)/2*A;if((g+A+3)*3>=h.length)continue;s??=new Float32Array(160*i*8),r??=new Float32Array(960);let d=1/0,x=1/0,y=1/0,C=-1/0,_=-1/0,E=-1/0,I=tm(Math.imul(p+f+43,1655298541)),v=.5+.5*Math.sin(p*.52+c*1.8);for(let M=0;M<i;M++){let S=I()<.48?0:I()<.7?1:2,b=S?I():.43+.57*I(),w=I(),D=g+S,L=D+(b>w?1:A),N=D+A+1,F=1-Math.max(b,w),G=Math.abs(b-w),k=Math.min(b,w),P=(m*i+M)*8;for(let H=0;H<3;H++)s[P+H]=h[3*D+H]*F+h[3*L+H]*G+h[3*N+H]*k;let K=(S===0?.085+.065*b:.16+.12*v)*(.56+I()*.96),q=I()*Math.PI*2,it=1.34*K;d=Math.min(d,s[P]-it),C=Math.max(C,s[P]+it),x=Math.min(x,s[P+1]-.095*K),_=Math.max(_,s[P+1]+1.09*K),y=Math.min(y,s[P+2]-1.03*K),E=Math.max(E,s[P+2]+1.03*K),s[P+3]=K,s[P+4]=Math.cos(q),s[P+5]=Math.sin(q),s[P+6]=(u[D*3+1]*F+u[L*3+1]*G+u[N*3+1]*k)*(.76+.48*I()),s[P+7]=I()*.55+.26*v}let B=6*m;r[B]=d,r[B+1]=x,r[B+2]=y,r[B+3]=C,r[B+4]=_,r[B+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function nm(n){let t=new qi,e=tm(20975),i=[],s=[],r=[],o=n?7:13;for(let x=0;x<o;x++){let b=function(w,D){let L=E+(.1*w+.9*w*w)*v;for(let N of[-1,1])i.push(C*L-_*N*D,I*w,_*L+C*N*D),s.push(w,S*(N<0?.92:1.08))},y=x*2.39996,C=Math.cos(y),_=Math.sin(y),E=.49*Math.sqrt(e()),I=.54+.64*e(),v=.14+.39*e(),B=(n?.047:.035)*(.72+.55*e()),M=i.length/3,S=.69+.48*e();b(0,B),b(.55,B*.65),i.push(C*(E+v),I,_*(E+v)),s.push(1,S),r.push(M,M+1,M+2,M+2,M+1,M+3,M+2,M+3,M+4)}t.setIndex(r),t.setAttribute("position",new gt(i,3)),t.setAttribute("leaf",new gt(s,2));let a=UB(n),c=2*$g(n)*8,l=new Zs(new Float32Array(c*(a/2+6)),8);l.setUsage(He),t.setAttribute("root",new Hn(l,4,0)),t.setAttribute("aspect",new Hn(l,4,4));let A=new Qe({uniforms:{weather:We,clock:Wn,wind:$i},side:Ae,vertexShader:`
    attribute vec2 leaf;
    attribute vec4 root,aspect;
    uniform float weather,clock,wind;
    varying vec3 tone;
    void main(){
     vec4 anchor=modelViewMatrix*vec4(root.xyz,1.);
     float fade=1.-smoothstep(${n?"8.,13.":"13.,21."},-anchor.z);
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
     }`}),h=new Xt(t,A);h.frustumCulled=!1;let u=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),f=c/2,p=-1,m,g=0;function d(x,y,C,_){let E=Math.floor(y/2),I=E!==p||m!==C;if(I){p=E,m=C;let B=E-(C?a/2:5),M=E+(C?5:a/2),S=g;g=0;for(let b=Math.max(0,B);b<=M;b++){let w=x.get(Math.floor(b/80)),D=w?.grassRows;if(D)for(let L=0;L<2;L++){let N=b%80*2+L,F=N*f;if(!D[F+3])continue;let G=u[g++];G.source=D,G.bounds=w.grassBounds,G.offset=F,G.box=N*6}}for(let b=g;b<S;b++)u[b].source=u[b].bounds=null}for(let B=0;B<g;B++){let M=u[B],S=!_||!M.bounds||!qa(M.bounds,M.box,_.planes);M.visible!==S&&(M.visible=S,I=!0)}if(!I)return;let v=0;for(let B=0;B<g;B++){let{visible:M,source:S,offset:b}=u[B];if(M)for(let w=b;w<b+f;w++)l.array[v++]=S[w]}h.visible=v>0,t.instanceCount=v/8,v&&(l.clearUpdateRanges(),l.addUpdateRange(0,v),l.needsUpdate=!0)}return{mesh:h,update:d}}import{ringCentre as PB,ringInner as im,ringOuter as ec}from"./road-markings.js";function sm(n){let t=Math.min(1,Math.max(0,(Math.abs(n)-im)/(ec-im)));return t*t*(3-2*t)}function OB(n){let t=Array.from({length:8},()=>({index:NaN,x:0,y:0,age:0})),e=Math.fround;return i=>{let s=t[i&7];if(s.index!==i){let r=e(e(n(2*i)/5)*5),o=e(Math.sin(e(e(.021)*r)));s.index=i,s.x=.208*Math.sin(e(e(.127)*r)),s.y=e(e(r+e(1.6*Math.sin(e(e(.073)*r))))+e(3.4*o)),s.age=.72+.28*o}return s}}function rm(n,t,e,i,s){let r=Math.floor(e*.5),o=e*.5-r,a=s(r),c=s(r+1),l=(t+a.x+o*(c.x-a.x))*32+127.5,A=(a.y+o*(c.y-a.y))*32-.5;i*=a.age+o*(c.age-a.age);let h=Math.floor(l),u=Math.floor(A),f=(h&255)*2,p=(h+1&255)*2,m=(u&2047)*512,g=(u+1&2047)*512,d=l-h,x=A-u;return((1-d)*xA(n,m+f,i)+d*xA(n,m+p,i))*(1-x)+((1-d)*xA(n,g+f,i)+d*xA(n,g+p,i))*x}function xA(n,t,e){return(n[t]*e-.42*n[t+1])/255}function om(){return{x:0,metres:0,station:void 0,lastOffset:0,slopeX:0,slopeZ:0,lastX:0,lastStation:0,lastMetres:0,lastHeight:0,residual:0,pulse:0}}function am(n,t,e,i,s,r){let o=n.station??n.metres,a=(n.station??e)-PB,c=o-n.lastStation;n.lastStation=o;let l=n.lastOffset;n.lastOffset=a;let A=n.x-n.lastX,h=n.metres-n.lastMetres;if(n.lastX=n.x,n.lastMetres=n.metres,i)return n.lastHeight=rm(t,n.x,o,sm(a),r),n.residual=0,0;let u=Math.sqrt(A*A+h*h),f=n.residual+u,p=Math.floor(f*16+1e-7);if(!p)return n.residual=f,0;let m=Math.min(32,p),g=p>32?u/m:1/16,d=p>32?0:Math.max(0,f-m*g);n.residual=d;let x=16*s/u,y=m>1?Math.exp(-x*g):1,C=l>=ec&&a>=ec||l<=-ec&&a<=-ec,_=0;for(let E=m-1;E>=0;E--){let I=(d+E*g)/u,v=C?1:sm(a+(l-a)*I),B=rm(t,n.x-A*I,o-c*I,v,r);_=Math.max(_*y,Math.abs(B-n.lastHeight)-.045),n.lastHeight=B}return _&&d?_*Math.exp(-x*d):_}function cm(n,t){let e=Math.max(n,Math.min(1,t));return e<.001?0:e}function lm(n=t=>t){let t=OB(n),e=om(),i=om(),s;function r(){s=void 0,e.station=i.station=void 0,e.pulse=i.pulse=0}function o(a,c){let{s:l,v:A}=a.p,h=a.time-s;if(!c||c.length!==256*2048*2||!Number.isFinite(e.metres+i.metres))return r(),0;if(h===0)return Math.max(e.pulse,i.pulse);let u=!(h>0&&h<=.3)||Math.abs(e.metres-e.lastMetres)>8;s=a.time;let f=am(e,c,l,u,h,t),p=am(i,c,l,u,h,t),m=A<.5?0:Math.min(1,A/12)*(a.weather===2?.4:1),g=u||A<.5?0:Math.exp(-16*h);return e.pulse=cm(e.pulse*g,m*f),i.pulse=cm(i.pulse*g,m*.72*p),Math.max(e.pulse,i.pulse)}return{front:e,rear:i,update:o,reset:r}}import{halfWheelbase as GB}from"./bike-fit.js";function Am(n,t,e,i,s,r,o){return e?.roadY(i,s,r,o)??n.get(t-1)?.roadY(i,s,r,o)??n.get(t+1)?.roadY(i,s,r,o)??e?.roadY(i-8,s,r,o)??e?.roadY(i+8,s,r,o)}function hm(n,t,e,i){i&&(i.front.metres=i.rear.metres=NaN);let s=Math.max(0,Math.floor(t/160)),r=e.get(s),o=2*Math.floor(t/2),{x:a,z:c}=n.position,l=Math.sin(n.rotation.y),A=Math.cos(n.rotation.y),h=n.rotation.x;for(let u=0;u<5;u++){let f=GB*Math.cos(h),p=f*l,m=f*A,g=Am(e,s,r,o,a-p,c-m,i?.front),d=Am(e,s,r,o,a+p,c+m,i?.rear);if(g==null||d==null)break;let x=Math.atan2(g-d,2*f);n.position.y=.5*(g+d);let y=Math.abs(x-h);if(h=x,y<5e-4)break}h!==n.rotation.x&&(n.rotation.x=h)}function tf(n,t,e,i,s,r,o){let a=t.elements,c=s?Math.cos(s):1,l=s?Math.sin(s):0;if(n.set(.084*c,0,.235*l,e,0,1,0,.005,-.084*l,0,.235*c,i,0,0,0,1),n.premultiply(t),o&&Number.isFinite(o.metres)){let A=n.elements,{slopeX:h,slopeZ:u}=o,f=A[12]-a[12]-r*a[8],p=A[14]-a[14]-r*a[10],m=A[8]*h+A[10]*u,g=Math.abs(m-A[9]);if(A[13]=a[13]+r*a[9]+.005+f*h+p*u,A[1]=A[0]*h+A[2]*u,A[9]=m,g>.005){let d=Math.max(.35,.005/g);A[8]*=d,A[9]*=d,A[10]*=d}}return n}import{road as h2}from"./race.js";function um(n,t,e,i){let s=new Int16Array(2*n.length);function r(o,a){for(let c=0;c<o.length;c+=3){let l=o[c],A=o[c+1],h=o[c+2],u=l%t,f=Math.floor(l/t),p=A%t,m=Math.floor(A/t),g=h%t,d=Math.floor(h/t),x=(m-f)*(g-u)-(p-u)*(d-f);if(x===1)continue;let y=Math.min(u,p,g),C=Math.max(u,p,g),_=Math.min(f,m,d),E=Math.max(f,m,d);for(let I=_;I<=E;I++)for(let v=y;v<=C;v++){let B=(I-f)*(g-u)-(v-u)*(d-f),M=(m-f)*(v-u)-(p-u)*(I-f);if(B<0||M<0||B+M>x)continue;let S=I*t+v,b=n[l]+(B*(n[A]-n[l])+M*(n[h]-n[l]))/x;s[2*S+a]=Math.round((b-n[S])*16)}}}return e&&(r(e,0),r(i,1)),s}var ef=2310,nf=5500,sf=3850;function rf(n){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${n?3300:2080}.,${n?sf:ef}.,d);
  float farWeight=smoothstep(4640.,${nf}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var fm=rf(!1);function dm(n,t){let e=new Set,i=(s,r)=>2048*r+s;for(let s=0;s<n.length;s+=3){let r=Math.floor(n[s]/t),o=Math.floor(n[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)e.add(i(a,c))}return(s,r)=>e.has(i(s,r))}function pm(n,t,e,i,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let c=t[a],l=t[a+1],A=t[a+2],h=Math.min(c%e,l%e,A%e),u=Math.floor(Math.min(c,l,A)/e);if(Math.max(c%e,l%e,A%e)-h!==1||Math.floor(Math.max(c,l,A)/e)-u!==1||!(h+u&1)||!r(h+i,u+s))continue;let f=h+u*e,p=o[f];p===-1?o[f]=a:(t[p]=f,t[p+1]=f+e,t[p+2]=f+e+1,t[a]=f,t[a+1]=f+e+1,t[a+2]=f+1)}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){if(!(c+a&1)||r(i+c,s+a))continue;let l=6*(a*(e-1)+c),A=a*e+c;n[l+2]=A+1,n[l+3]=A+e}}var dr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let i=0;i<this.numTriangles;i++){let s=i+2,r=0,o=0,a=0,c=0,l=0,A=0;for(s&1?a=c=l=e:r=o=A=e;(s>>=1)>1;){let u=r+a>>1,f=o+c>>1;s&1?(a=r,c=o,r=l,o=A):(r=a,o=c,a=l,c=A),l=u,A=f}let h=i*4;this.coords[h+0]=r,this.coords[h+1]=o,this.coords[h+2]=a,this.coords[h+3]=c}}createTile(t){return new of(t,this)}},of=class{constructor(t,e){let i=e.gridSize;if(t.length!==i*i)throw new Error(`Expected terrain data of length ${i*i} (${i} x ${i}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:i,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let c=a*4,l=i[c+0],A=i[c+1],h=i[c+2],u=i[c+3],f=l+h>>1,p=A+u>>1,m=f+p-A,g=p+l-f,d=(r[A*s+l]+r[u*s+h])/2,x=p*s+f,y=Math.abs(d-r[x]);if(o[x]=Math.max(o[x],y),a<e){let C=(A+g>>1)*s+(l+m>>1),_=(u+g>>1)*s+(h+m>>1);o[x]=Math.max(o[x],o[C],o[_])}}}getMesh(t=0){let{gridSize:e,indices:i}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;i.fill(0);function c(f,p,m,g,d,x){let y=f+m>>1,C=p+g>>1;Math.abs(f-d)+Math.abs(p-x)>1&&s[C*e+y]>t?(c(d,x,f,p,y,C),c(m,g,d,x,y,C)):(i[p*e+f]=i[p*e+f]||++r,i[g*e+m]=i[g*e+m]||++r,i[x*e+d]=i[x*e+d]||++r,o++)}c(0,0,a,a,a,0),c(a,a,0,0,0,a);let l=new Uint16Array(r*2),A=new Uint32Array(o*3),h=0;function u(f,p,m,g,d,x){let y=f+m>>1,C=p+g>>1;if(Math.abs(f-d)+Math.abs(p-x)>1&&s[C*e+y]>t)u(d,x,f,p,y,C),u(m,g,d,x,y,C);else{let _=i[p*e+f]-1,E=i[g*e+m]-1,I=i[x*e+d]-1;l[2*_]=f,l[2*_+1]=p,l[2*E]=m,l[2*E+1]=g,l[2*I]=d,l[2*I+1]=x,A[h++]=_,A[h++]=E,A[h++]=I}}return u(0,0,a,a,a,0),u(a,a,0,0,0,a),{vertices:l,triangles:A}}};var af=new Map;function gm(n,t,e=t===65?55:90){af.has(t)||af.set(t,new dr(t));let i=af.get(t).createTile(n);cf(i,e)&&i.update();let{vertices:s,triangles:r}=i.getMesh(e),o=[],a=A=>s[A*2]+t*s[A*2+1];function c(A,h){return A<t&&h<t||A>=t*(t-1)&&h>=t*(t-1)?Math.abs(A-h):A%t===h%t&&(A%t===0||A%t===t-1)?Math.abs(A-h)/t:0}function l(A,h,u){if(c(A,h)>1){let f=(A+h)/2;l(A,f,u),l(f,h,u)}else c(h,u)>1?l(h,u,A):c(u,A)>1?l(u,A,h):o.push(A,h,u)}for(let A=0;A<r.length;A+=3)l(a(r[A]),a(r[A+1]),a(r[A+2]));return new Uint16Array(o)}function cf(n,t=n.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:i}}=n,s=0;for(let c=1;c<e.length;c++)e[c]>e[s]&&(s=c);let r=-1,o=t*.6,a=i===65?4:2;for(let c=a;c<i-a;c++)for(let l=a;l<i-a;l++){let A=c*i+l,h=e[A];if(h<1500||h<e[A+1]||h<=e[A-1]||h<e[A+i]||h<=e[A-i])continue;let u=h-Math.max(e[A-a],e[A+a],e[A-i*a],e[A+i*a]);u>o&&(o=u,r=A)}return s>=i&&s<i*(i-1)&&s%i&&s%i!==i-1&&(n.errors[s]=1/0),r>=0&&(n.errors[r]=1/0),r>=0||n.errors[s]===1/0}import{cycleMetres as kB,grainAlong as zB,ringCentre as HB,ringInner as VB,ringOuter as KB,strokeMetres as YB}from"./road-markings.js";import{unpack as WB}from"./packed.js";var pr={value:null};async function mm(){if(pr.value)return;let n;try{if(n=new Uint8Array(await WB("pavement.pack")),n.length!==256*2048*2)throw Error("Incomplete road data")}catch{n=new Uint8Array([0,128])}let t=new Ne(n,n.length===2?1:256,n.length===2?1:2048,un);t.wrapS=t.wrapT=ze,t.magFilter=de,t.minFilter=Ue,t.generateMipmaps=!0,t.needsUpdate=!0,pr.value=t}var Im=`
  // Traffic wears the stone peaks down. Use the same wear field to
  // narrow the highlight on tracks and suppress relief in sealed tar.
  float reliefHeight=(.007*grit+.004*(scan.r-.08))*(1.-.57*burnish)-.002*repair;
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.28+1.1*burnish,1.12,waterFilm);
`;function CA(n,t,e){return`
    float station=canopyUV.y*640.;
    float x=abs(${t}.x*5.);
    float circular=1.-smoothstep(${VB}.,${KB}.,abs(station-${HB}.));
    // Offset foreshortening at chase-camera angles. The broader grain
    // runs along the lane and stays filtered by the texture mip chain.
    float grain=texture2D(${n},${t}*vec2(.47,${zB})).r;
    float grainContrast=clamp(grain-.11,-.08,.095);
    // Slowly shift the aggregate and longitudinal cracks across the lane.
    // Tap a second scale for broken stone and flecks in the old paint.
    vec2 pavement=${t}+aggregateShift;
    // Preserve the larger cracks. Let the fine stone use the full
    // pixel footprint before taking its gradient for the normal.
    vec3 scan=texture2D(${n},pavement,-.16).rgb;
    float stone=texture2D(${n},pavement.yx*1.73+.36).g;
    float grit=clamp((stone-.082)*3.3,-.17,.31);
    // Follow each lane centre while keeping the tyre spacing fixed.
    float track=abs(abs(.5*(x-edgeInset)+wearPlace.z)-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,wearPlace.xy).rg;
    float repair=wear.r*wearPlace.w*(1.-circular);
    // Long bands of compacted aggregate wander with the wheel paths.
    // Reuse the mip-filtered scan for the grain within each band.
    float exposed=clamp(.5+2.5*grainContrast+1.8*grit,0.,1.);
    float burnish=max(polish*(.52+.48*exposed),.84*repair);
    float basin=wear.g+.13*burnish-.21*repair+.045*grit;
    float waterFilm=step(.5,weather)*smoothstep(.54,.76,basin);
    vec3 pavementColor=scan*(1.11+2.65*grainContrast+grit*1.06-.32*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    // Exposed aggregate in the wheel tracks and loose fines at the verge.
    float fines=smoothstep(2.92,3.76,3.7-edgeInset+.42*(wear.g-.5)+.32*grit)*(1.-circular);
    pavementColor*=vec3(.91,.98,1.08)*(1.+.62*(wear.g-.5));
    pavementColor+=vec3(.013,.017,.022)*burnish*(1.-repair);
    pavementColor=mix(pavementColor,vec3(.19,.166,.135)*(1.+grit),.48*fines);
    // The roundabout apron uses the same rain, snow and shadow passes.
    if(markingStyle<0.)pavementColor*=-markingStyle;
    else pavementColor=roadPaint(pavementColor,grain);

    // Integrate thin stripes over the projected pixel footprint so their
    // edges and the gaps between dashes don't flash as they recede.
    float laneMetres=roadLateral();
    float px=max(.006,fwidth(edgeInset));
    float py=max(.008,fwidth(paintMetres));
    float ringWidth=max(.008,fwidth(station));
    float cx=max(.006,fwidth(laneMetres));
    // Skip the paint model across the unmarked road. Include the full
    // pixel footprint in the test to retain distant subpixel stripes.
    if(abs(laneMetres)<.06+.5*cx || abs(edgeInset-.24)<.055+.5*px){
      float chips=smoothstep(.52,.76,wear.g-grit*.72+repair*.24);
      // Old paint breaks up first at its edges. Use the same filtered
      // grit and tar as the road, with up to 11 mm lost on each side.
      float loss=.011*chips;
      float edge=clamp((.055-loss-abs(edgeInset-.24))/px+.5,0.,min(1.,(.11-2.*loss)/px));
      float centre=clamp((.06-loss-abs(laneMetres))/cx+.5,0.,min(1.,(.12-2.*loss)/cx));
      if(centre>0. && markingStyle<1.5){
        float strokes=1.+2.*step(.5,markingStyle);
        centre*=paintCoverage(paintMetres,py,${kB}./strokes,${YB}.);
      }
      if(circular>0. && edge>0.)
        edge*=mix(1.,paintCoverage(station-1.725,ringWidth,2.,.55),circular);
      float line=max(centre*(1.-circular),edge);
      float pigment=clamp(.54+grain+grit*.92-.34*chips,.1,.9)*(1.-.78*repair);
      pavementColor=mix(pavementColor,vec3(.88,.875,.84),line*pigment);
    }
    float shoulder=smoothstep(3.28,3.83,3.7-edgeInset+grain*.56+grit*.16)*(1.-circular);
    pavementColor=mix(pavementColor,vec3(.30,.24,.165)*(1.+grit),shoulder*(1.-kerb));
    // A 15 cm drainage course between the paint and the raised kerb.
    // Match the kerbstone joints in survey coordinates. Fade subpixel
    // seams into the channel without another texture or geometry pass.
    if(kerb>0. && edgeInset<.19+.5*px){
      float d=edgeInset-.15+.013*grit+.009*(wear.g-.5);
      float channel=clamp(.5-d/px,0.,1.);
      float seal=clamp(.5+(.009-abs(d))/px,0.,min(1.,.018/px));
      float joint=abs(fract(station+.5)-.5);
      float mortar=clamp(.5+(.006-joint)/ringWidth,0.,min(1.,.012/ringWidth));
      float shade=1.-smoothstep(.0,.13,edgeInset);
      vec3 concrete=vec3(.26,.245,.22)*(.91+grit+.38*(wear.g-.5)-.42*mortar);
      pavementColor=mix(pavementColor,concrete,kerb*channel);
      pavementColor*=1.-kerb*(.76*shade+.62*seal);
      waterFilm=max(waterFilm,step(.5,weather)*kerb*channel*(.58+.34*wear.g));
    }
    ${e}=pavementColor;
  `}import{places as qB,at as No,roadXZ as JB,direction as XB,section as ZB,verge as lf,shoulder as xm}from"./race.js";var yA=new Map;for(let n of Object.values(qB.homes))for(let[,t,e,,i,s,r]of n){let o=Math.cos(r),a=Math.sin(r),c={x:t,z:e,w:i/2,d:s/2,c:o,s:a},l=Math.abs(o)*i/2+Math.abs(a)*s/2+7,A=Math.abs(a)*i/2+Math.abs(o)*s/2+7;for(let h=Math.floor((t-l)/32);h<=Math.floor((t+l)/32);h++)for(let u=Math.floor((e-A)/32);u<=Math.floor((e+A)/32);u++){let f=h*65536+u;yA.has(f)||yA.set(f,[]),yA.get(f).push(c)}}function Cm(n,t,e){let i=yA.get(Math.floor(n/32)*65536+Math.floor(t/32));if(!i)return!0;for(let s of i){let r=n-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),c=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+c*c<(e+.8)**2)return!1}return!0}var nc=new Map;for(let n=0;n<=65e3;n+=4){let t=No(n,0),e=No(n,1),i=Math.floor(t/16)*65536+Math.floor(e/16);nc.has(i)||nc.set(i,[]),nc.get(i).push(t,e,n)}function Af(n,t,e){if(!Cm(n,t,e))return!1;let i=Math.floor(n/16),s=Math.floor(t/16);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++){let a=nc.get(r*65536+o);if(a)for(let c=0;c<a.length;c+=3){let l=n-a[c],A=t-a[c+1];if(l*l+A*A<(7+e)**2)return!1}}return!0}function ym(n){let t=n.elements,e=t[12],i=t[14];if(!Cm(e,i,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(i/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let c=nc.get(o*65536+a);if(c)for(let l=0;l<c.length;l+=3){let A=e-c[l],h=i-c[l+1];if(!(A*A+h*h>225))for(let u=c[l+2];u<c[l+2]+4&&u<65e3;u+=2){let f=e-No(u+2,0),p=i-No(u+2,1),m=A-f,g=h-p,d=Math.min(1,Math.max(0,(A*m+h*g)/Math.max(1e-9,m*m+g*g))),x=A-d*m,y=h-d*g,C=Math.hypot(x,y),_=Math.abs(x*t[0]+y*t[2])+Math.abs(x*t[4]+y*t[6])+Math.abs(x*t[8]+y*t[10]);if(C*C<=_+C*(Math.max(xm(u),xm(u+2))+.05))return!1;A=f,h=p}}}return!0}function _m(n,t,e,i){if(No(n)<1280)return;let s={};for(let r=n;r<Math.min(65e3,n+160);r+=8){let o=ZB(r);if(lf[o+5]!==1)for(let a of[-1,1]){let c=o+(a>0?2:0);if(lf[c]>=2||lf[c+1]<15)continue;let l=Math.imul(r+a,2654435761)>>>0,A=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;if(A()>.61+.24*Math.sin(r*.073))continue;JB(r,s);let h=No(r),u=XB(r),f=Math.cos(u),p=Math.sin(u),m=12+A()*22,g=.56+A()**2*1.7,d=u+.25+A()*.42;for(let x=0;x<(e?4:7);x++){let y=x===0?g:g*(.12+.66*A()**2),C=a*(m-(x===0?0:A()*6)),_=x===0?0:(A()-.5)*11,E=s.x+f*C+p*_,I=s.z-p*C+f*_,v=t(E,I);if(v==null||v<h-.5||!Af(E,I,2.3*y))continue;let B=y*(.47+.55*A());i(E,v-B*.24,I,y*.81,B,y*(1.06+.49*A()),(A()-.5)*.52,d+A()*.41,a*(.1+.44*A()),A()>.5?14806001:12962754)}}}}var _A=`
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
`;function Em(n,t,e,i,s){let r=192/(i-1);function o(a,c){let l=t*192+a*r,A=e*192+c*r,h=s(l-r,A),u=s(l+r,A),f=s(l,A-r),p=s(l,A+r),m=h==null||u==null?0:h-u,g=f==null||p==null?0:f-p,d=1/Math.hypot(m,2*r,g);n.setXYZ(c*i+a,m*d,2*r*d,g*d)}for(let a=0;a<i;a++)o(a,0),o(a,i-1),a>0&&a<i-1&&(o(0,a),o(i-1,a))}var EA=`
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
}`;function hf(n){let t,e,i,s=n.geometry.userData.shadowIndices;n.sunCount=0,n.onBeforeShadow=()=>{t=n.count,n.count=n.sunCount,s&&(e=n.geometry.drawRange.start,i=n.geometry.drawRange.count,n.geometry.setDrawRange(n.geometry.userData.shadowStart??0,s))},n.onAfterShadow=()=>{n.count=t,s&&n.geometry.setDrawRange(e,i)}}var Ts=64;function vm(n,t,e,i){return n.length<Ts||t===e||i*(t.s-e.s)<i*(n[Ts-1].s-e.s)}function Mm(n,t,e,i,s){let r=s?1:0,o=t===e?-1/0:i*(t.s-e.s),a=n.length;for(;a>r&&n[a-1]!==e&&i*(n[a-1].s-e.s)>o;)a<Ts&&(n[a]=n[a-1]),a--;a<Ts&&(n[a]=t)}function uf(n){let t=n.count,e=n.instanceMatrix.array,i=n.instanceColor.array,s=e.slice(0,t*16),r=i.slice(0,t*3),o=n.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new le;return Array.from({length:t},(c,l)=>({sphere:o.boundingSphere.clone().applyMatrix4(a.fromArray(s,l*16)),original:s,colours:r,index:l}))}function Bm(n,t,e){let i=new Vi(n,t,e);i.instanceColor=new Ze(new Float32Array(e*3),3),i.receiveShadow=!0,i.frustumCulled=!1;let s=[];return i.selectRocks=ff(i,s),i.setSections=r=>{s.length=0;for(let{scree:o}of r)o&&s.push(...o);i.visible=s.length>0,i.visible||i.selectRocks(null,null)},i}function ff(n,t){let e=t??uf(n),i=n.instanceMatrix.array,s=n.instanceColor.array,r=t?new Array(n.instanceMatrix.count):e.slice(),o=new Int16Array(n.instanceMatrix.count);return hf(n),n.instanceMatrix.setUsage(He),n.instanceColor.setUsage(He),(a,c)=>{let l=e.length,A=0,h=l;for(let m=0;m<l;m++)c&&c.intersectsSphere(e[m].sphere)?o[A++]=m:a.intersectsSphere(e[m].sphere)&&(o[--h]=m);n.sunCount=A,n.castShadow=A>0;let u=A+l-h,f=u,p=-1;for(let m=0;m<u;m++){let g=m<A?o[m]:o[l-1-(m-A)],d=e[g];if(r[m]===d)continue;r[m]=d;let{original:x,colours:y,index:C}=d;m<f&&(f=m),p=m;for(let _=0;_<16;_++)i[m*16+_]=x[C*16+_];for(let _=0;_<3;_++)s[m*3+_]=y[C*3+_]}t&&u<n.count&&r.fill(null,u,n.count),n.count=u,p>=f&&(an(n.instanceMatrix,f,p+1),an(n.instanceColor,f,p+1))}}function vA(n){return new Zs(new Float32Array(3510*n),n).setUsage(He)}function MA(n,t){let e=new qi;e.setAttribute("position",new gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[i,s,r]of t)e.setAttribute(i,new Hn(n,s,r));return e}function BA(n,t){let{data:e,count:i}=t;n.instanceCount=i,i&&(e.clearUpdateRanges(),e.addUpdateRange(0,i*e.stride),e.needsUpdate=!0)}var gr=Array.from({length:17},(n,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),wm=new U,bm=new U;function Sm(n,t,e,i,s,r,o,a,c){let l=n.point(wm.set(e,i,s)),A=n.point(bm.set(r,o,a));t(l.x,l.y,l.z,A.x,A.y,A.z,c)}function SA(n,t,e){let i=t.point(wm.set(0,.344+gr[0][0],-.51+gr[0][1]));for(let s=1;s<gr.length;s++){let[r,o]=gr[s],a=t.point(bm.set(0,.344+r,-.51+o));n(i.x,i.y,i.z,a.x,a.y,a.z,.024),i.copy(a)}for(let s=1;s<gr.length;s++){let[r,o]=gr[s-1],[a,c]=gr[s];n(0,.344+r,.51+o,0,.344+a,.51+c,.024)}n(0,.344,.51,0,.32,.03,.021),n(0,.344,.51,0,.79,.13,.018),n(0,.32,.03,0,.98,.17,.026),n(0,.32,.03,0,.78,-.4,.034),n(0,.79,.13,0,.79,-.4,.024),n(0,.344,-.51,0,.94,-.37,.026),Sm(t,n,0,.94,-.37,0,.95,-.51,.019),Sm(t,n,-.21,.95,-.51,.21,.95,-.51,.022),n(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),n(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var Tm=10,jB=new U(1,-1,1),$B=new Mt(1646634);function tS(){let n=vA(Tm),t=new le,e=new le,i=new le,s,r,o=0,a=0,c=null,l=1;function A(m){o=0,t.copy(m.matrixWorldInverse)}function h(m,g,d,x,y){a=m,l=1-fn.smoothstep(x,9,15),s=ai(g),r=ai(d),c=y}function u(m,g,d,x,y,C,_,E){c?.segment(m,g,d,x,y,C,_);let I=e.elements,v=n.array,B=I[2]*m+I[6]*g+I[10]*d+I[14],M=I[2]*x+I[6]*y+I[10]*C+I[14];if(B>-.25||M>-.25||o>=n.count)return;let S=o++*Tm;v[S++]=I[0]*m+I[4]*g+I[8]*d+I[12],v[S++]=I[1]*m+I[5]*g+I[9]*d+I[13],v[S++]=B,v[S++]=I[0]*x+I[4]*y+I[8]*C+I[12],v[S++]=I[1]*x+I[5]*y+I[9]*C+I[13],v[S++]=M;let b=E===!0?s:E===r?r:$B;v[S++]=_*l,v[S++]=b.r,v[S++]=b.g,v[S]=b.b}function f(m,g,d){c?.begin(m),i.makeRotationZ(-2*a).scale(jB),e.multiplyMatrices(t,m).multiply(i),SA(u,g,d)}function p(m,g,d,x=!1){u(m.x,m.y,m.z,g.x,g.y,g.z,d,x?r:!1)}return{reset:A,select:h,bike:f,limb:p,data:n,get count(){return o}}}function Rm(n){let t=tS(),e=new Hi,i=new dn(n?320:512,n?192:320),s=MA(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new Qe({vertexShader:`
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
   }`}),o=new Xt(s,r);o.frustumCulled=!1,e.add(o);function a(l,A){A.aspect<1!=i.width<i.height&&i.setSize(i.height,i.width),BA(s,t);let h=l.getRenderTarget(),u=l.getClearAlpha();l.setRenderTarget(i),l.setClearAlpha(0),l.render(e,A),l.setRenderTarget(h),l.setClearAlpha(u)}function c(l){let A=l.onBeforeCompile;l.onBeforeCompile=function(h,u){A.call(this,h,u),h.uniforms.wetRiders={value:i.texture},h.vertexShader=`varying vec4 reflectionClip;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),h.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+h.fragmentShader}}return{batch:t,render:a,receive:c}}var df=512,pf=16,Dm=5;function eS(n){let t=new U(...n).normalize(),e=new U(t.z,0,-t.x).normalize(),i=t.clone().cross(e),s=new le().makeBasis(e,i,t).transpose(),r=vA(Dm),o=new le,a=o.elements,c=0;function l(p,m,g){c=0;let d=pf/df,x=y=>-d*Math.round((y.x*p+y.y*m+y.z*g)/d);s.setPosition(x(e),x(i),0)}function A(p,m,g,d,x,y,C){let _=r.array,E=c++*Dm;_[E++]=a[0]*p+a[4]*m+a[8]*g+a[12],_[E++]=a[1]*p+a[5]*m+a[9]*g+a[13],_[E++]=a[0]*d+a[4]*x+a[8]*y+a[12],_[E++]=a[1]*d+a[5]*x+a[9]*y+a[13],_[E]=C}function h(p,m,g){A(p.x,p.y,p.z,m.x,m.y,m.z,g)}function u(p){o.multiplyMatrices(s,p)}function f(p,m,g){u(p),SA(A,m,g)}return{field:s,reset:l,data:r,begin:u,segment:A,bike:f,limb:h,get count(){return c}}}function Qm(n){let t=eS(n),e=new dn(df,df,{format:Ke,depthBuffer:!1}),i=new Hi,s=new Wi;i.background=new Mt(0);let r=MA(t.data,[["ends",4,0],["radius",1,4]]),o=new Qe({depthWrite:!1,depthTest:!1,blending:co,blendEquation:Ql,blendSrc:Fa,blendDst:Fa,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/pf},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Xt(r,o);a.frustumCulled=!1,i.add(a);function c(A){BA(r,t),A.setRenderTarget(e),A.render(i,s),A.setRenderTarget(null)}function l(A){let h=A.onBeforeCompile,u=A.customProgramCacheKey();A.customProgramCacheKey=()=>u+"-peloton",A.onBeforeCompile=function(f,p){h.call(this,f,p),f.uniforms.riderMap={value:e.texture},f.uniforms.sunField={value:t.field},f.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+f.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+pf+".+vec2(.5);"),f.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+f.fragmentShader}}return{batch:t,render:c,receive:l}}import{at as Fm,courseMetres as nS}from"./race.js";import{ringCentre as iS,scanOrigin as sS}from"./road-markings.js";var wA={x:43313.4,z:16197.5,y:1607.4,r:9.8};function Lm(n,t,e,i,s){let{x:r,y:o,z:a,r:c}=wA,l=s?48:80,A=15.94,h=Math.atan2(Fm(16e3,1)-a,Fm(16e3,0)-r),u=nS(16e3),f=sS(u/5);function p(g,d){let x=d===e,y=[],C=[],_=[],E=[],I=[];for(let M=0;M<l+Number(x);M++){let S=2*Math.PI*M/l-2*Math.PI,b=Math.cos(S),w=Math.sin(S),D=(u+(h-S)*A)/5;for(let L=0;L<g.length;L++){let[N,F,G]=g[L],k=N*b,P=N*w;if(C.push(r+k,o+F-P*.003,a+P),x?(_.push((N-A)/5,D),y.push(0,iS,-G/.45,D-f)):(_.push(k/5,P/5),E.push(G,G,G)),L&&M<l){let K=M*g.length+L,q=(x?M+1:(M+1)%l)*g.length+L;I.push(K-1,q-1,K,q-1,q,K)}}}let v=new Ft;for(let[M,S,b]of[["position",C,3],["uv",_,2]])v.setAttribute(M,new gt(S,b));x?(v.setAttribute("roadPlace",new gt(y,4)),v.setAttribute("chalkPlace",new Gt(new Float32Array(C.length),3))):v.setAttribute("color",new gt(E,3)),v.setIndex(I),v.computeVertexNormals();let B=new Xt(v,d);B.receiveShadow=!0,n.add(B),x&&(n.apron=B)}p([[c-.45,.14,2.9],[c,.11,3.4],[c+.04,-.072,1.48],[c+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],e),p([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[c-.4,.08,.69]],i),p([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],i),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let m=(...g)=>n.shape(...g);for(let g=0;g<13;g++){let d=g*2.4,x=1+Math.sqrt(g)*1.47,y=.9+.36*Math.cos(g*13.23);for(let C=0;C<2;C++)m("leaf"+(2+g%2),9998182,x*Math.cos(d),.86+y*.22,x*Math.sin(d),2.7,y,1,0,d+C*Math.PI*.5)}for(let g of[0,1.52,2.96,4.48])for(let d=0;d<2;d++)m("leaf3",9539432,2*Math.cos(g),2.98,2*Math.sin(g),3.8,5.7,1,0,g+d*Math.PI*.5);for(let[g,d,x,y]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]])t.position.set(d,y,x),t.rotation.set(0,g,0),t.updateMatrix(),hA(m,1,!0)}function rS(n,t,e,i,s){let r=1/0;for(let o of s){let a=(o.x-n)*o.c-(o.z-t)*o.t,c=(o.x-n)*o.t+(o.z-t)*o.c,l=e*o.c-i*o.t,A=e*o.t+i*o.c;if(Math.abs(l)<1e-8&&Math.abs(a)>o.w||Math.abs(A)<1e-8&&Math.abs(c)>o.d)continue;let h=Math.abs(l)<1e-8?-1/0:(a-Math.sign(l)*o.w)/l,u=Math.abs(A)<1e-8?-1/0:(c-Math.sign(A)*o.d)/A,f=Math.max(0,h,u);if(f>=r)continue;Math.min(Math.abs(l)<1e-8?1/0:(a+Math.sign(l)*o.w)/l,Math.abs(A)<1e-8?1/0:(c+Math.sign(A)*o.d)/A)>f&&(r=f)}return r}function Nm({at:n,direction:t,shoulder:e,urban:i,edgeShift:s,homes:r,ground:o,shade:a}){function c(f,p,m){let g=f;for(let d=0;d<2;d++){let x=t(g);g-=(p-n(g,0))*Math.sin(x)+(m-n(g,1))*Math.cos(x)}return g}function l(f,p,m,g,d){let x=c(f,p,m);if(!i(x))return g;let y=n(x);return d-y<2.54||Math.abs(y-g)>2.35?g:Math.hypot(p-n(x,0),m-n(x,1))-e(x)<7.3?y+.075:g}function A(f,p,m,g,d,x){let y=c(f,g,d);if(!i(y)||x-n(y)<2.2||x-n(y)>4.8)return!1;let C=n(y,0)-g,_=n(y,1)-d,E=Math.hypot(C,_),I=E-e(y);return I<.45||I>7.4?!1:C*(g-p)+_*(d-m)>.64*E*Math.hypot(g-p,d-m)}let h=new Map;function u(f,p){let m=[];for(let y=f/160-1;y<=f/160+1;y++)for(let[C,_,E,,I,v,B]of r[y]??[])C<f-44||C>f+204||m.push({x:_,z:E,radius:Math.hypot(I,v)*.5+17,w:I/2,d:v/2,c:Math.cos(B),t:Math.sin(B)});if(!m.length)return;let g=[3,.014,.09,.235,.262],d=[3,.198,.569,.811,.597],x=14536634;for(let y of[-1,1]){let v=function(M){p([M.pt(1.68,-.43),M.pt(2.06,-.43),M.pt(2.06,M.top+.09),M.pt(1.68,M.top+.09)],x,g,[.22,.22,.74,.74])},B=function(){_&&v(_),_=null},C,_;for(let M=f;M<=f+160;M+=2){if(!i(M)){B(),C=null;continue}let S=s?.get(y*M),b=n(M,0)+(S?.x??0),w=n(M,1)+(S?.z??0),D=n(M),L=e(M),N=t(M),F=y*Math.cos(N),G=-y*Math.sin(N),k=(V,j)=>[b+F*(L+V),D+j,w+G*(L+V)],P=rS(b,w,F,G,m)-L,K=V=>o(b+F*(L+V),w+G*(L+V))??D,q=P<7.4&&K(P)<D+1.4,it=q?Math.max(1.48,P+.52):1.76,H=1-.46*a(M,y*(L+1.24)),et=K(12)-D,W=Math.min(1.96,.78+.34*Math.max(0,et));h.set(y*M,it);let J={pt:k,dist:P,approach:q,light:H,top:W,bank:et};if(C){let V=C,j=J;if(!(V.approach||j.approach)&&m.some(ht=>(ht.x-b)*F+(ht.z-w)*G>0&&(ht.x-b)**2+(ht.z-w)**2<ht.radius*ht.radius)&&Math.min(V.dist,j.dist)>2.5&&(Math.max(V.bank,j.bank)>.12||Math.floor((M+y*4)/2)%12<9)){_||v(V),_=j;let ht=(mt,Vt,Lt,qt,Yt,Se,Zt)=>p([V.pt(mt,Vt(V)),j.pt(mt,Vt(j)),j.pt(Lt,qt(j)),V.pt(Lt,qt(V))],Se,Yt,Zt),_t=mt=>mt.top,Et=mt=>mt.top+.092;ht(1.68,()=>-.43,1.68,_t,g,x,[.16,.16,j.light*.84,V.light*.84]),ht(1.68-.042,_t,1.68-.042,Et,d,11839642,[.53,.53,.8,.8]),ht(1.68-.042,Et,2.06,Et,d,15655633,[V.light,j.light,j.light,V.light]),ht(2.06,Et,2.06,()=>-1.4,g,9076334,[.85,.85,.28,.28])}else B()}C=J}B()}}return{threshold:l,shopClear:A,build:u,width:(f,p)=>h.get(p*f)??(i(f)&&f>960?1.76:void 0)}}import{elbowCue as u2}from"./relay.js";import{unpack as oS}from"./packed.js";var mf={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},gf=8192;function aS(n,t){let e=new Uint16Array(n),i=0,s=new Uint8Array(n),r=new Uint8Array(gf);for(let o=0;o<e.length;o+=gf){let a=Math.min(gf,e.length-o),c=2*o+a;r.set(s.subarray(2*o,c));for(let l=0;l<a;l++){i=i+r[l]+(s[c+l]<<8)-128&65535;let A=o+l;e[A]=i+(A<t?0:e[A-t])}}}function cS(n,t){let{Type:e,stride:i,size:s}=mf[n];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+n);if(e.BYTES_PER_ELEMENT===2)aS(t,i);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<i?0:r[a-i])}return t}async function bA(n){if(typeof DecompressionStream=="function")try{return cS(n,await oS(mf[n].pack))}catch(r){console.warn("Using raw terrain for "+n,r)}let t=await fetch(n+".bin"),e=await t.arrayBuffer(),{Type:i,size:s}=mf[n];if(!t.ok||e.byteLength!==s*i.BYTES_PER_ELEMENT)throw Error("Missing survey "+n);return e}function Um(n,t){let e=new Float32Array(n),i=new Int16Array(n),s=new Uint8Array(176);return function(o,a,c,l,A,h=1,u){e.fill(1/0),i.fill(-1);for(let f=0;f<o.length;f++){let p=o[f];if(p===a)continue;let m=s[p.id],g=h*(u?u.gaps[p.id]:p.s-a.s);if(p!==c&&g>=t+m*.65)continue;let d=p.x-a.x-l*.45,x=p===c?-1/0:g+(u?u.body[p.id]:d*d*(A<1?1.3:.56))-m*.85,y=n-1;if(!(x>=e[y])){for(;y>0&&x<e[y-1];)e[y]=e[y-1],i[y]=i[y-1],y--;e[y]=x,i[y]=p.id}}s.fill(0),s[a.id]=1;for(let f=0;f<n&&i[f]>=0;f++)s[i[f]]=1;return s}}function Pm(){let n=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,c){if(o<=0)return 1/0;let l=Math.abs(s),A=Math.abs(r);if(l>=o+a||A>=o+c)return 1/0;let h=Math.max(0,(l+a-o)/(2*a)),u=Math.max(0,(A+c-o)/(2*c));return 1.35*(l/o)**2+6*(h+u)}function i(s,r,o,a){let c=o.elements,l=a.elements,A=c[0]*r.x+c[4]*r.y+c[8]*r.z+c[12],h=c[1]*r.x+c[5]*r.y+c[9]*r.z+c[13],u=c[3]*r.x+c[7]*r.y+c[11]*r.z+c[15];n[s]=e(A+.34*c[4],h+.34*c[5],u+.34*c[7],.32*l[0],.54*l[5]),t[s]=e(A-.32*c[4],h-.32*c[5],u-.32*c[7],.21*l[0],.49*l[5])}return{body:n,bike:t,project:i,gaps:new Float64Array(176)}}var TA=1,RA=2,DA=4;function Om(n){let t=new Uint8Array(176),e=n?5:23;return function(s,r,o,a){let c=t[s],l=0;return(o||r<=e+(c&TA?.65:0))&&(l|=TA),r<15+(c&RA?1:0)&&(l|=RA),a&&r<10+(c&DA?.75:0)&&(l|=DA),t[s]=l,l}}function Gm(n,t,e){let i=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),c=t.get(o*1e3+a);if(c===void 0)return null;let l=(s-192*o)/(4*i),A=(r-192*a)/(4*i),h=c+i*(Math.floor(l)+49*Math.floor(A)),u=l%1,f=A%1;return((1-Math.max(u,f))*n[h]+Math.min(u,f)*n[h+50*i]+Math.max(0,u-f)*n[h+i]+Math.max(0,f-u)*n[h+49*i])/20}}function km(){let n=[],t=[],e=[],i=[],s=[],r=0;function o(c,l,A,h){let u=n.length/3,f=Math.min(c.y-.18,A-1.5);r=Math.max(r,c.y-A),n.push(c.x,c.y,c.z,c.x,f,c.z);let p=c.x/9,m=c.z/9;t.push(p,m,p,m),e.push(h[0],0,h[2],h[0],0,h[2]),s.push(1,1,1,.57,.57,.57),l||i.push(u-2,u-1,u,u,u-1,u+1)}function a(c,l){if(r<.03)return;let A=new Ft;for(let[u,f,p]of[["position",n,3],["normal",e,3],["uv",t,2],["color",s,3]])A.setAttribute(u,new gt(f,p));A.setIndex(i);let h=new Xt(A,l);h.receiveShadow=!0,c.add(h)}return{add:o,finish:a}}function zm(n,t,e,i,s,r){let o=s(n,t,e),a=r(t,e),c=o==null?a:a==null?o:Math.max(o,a);return c==null?null:c-i*.24}async function QA(n,t,e,i,s){async function r(o,a={}){let c=await fetch(o,{signal:e});if(!c.ok)throw Error("Photo "+o+" returned "+c.status);let l=await c.blob();if(e.aborted)throw e.reason;return createImageBitmap(l,a)}if(!t)return r(n);try{return await r("compact/"+n)}catch(o){if(e.aborted)throw o;return r(n,{resizeWidth:i,resizeHeight:s,resizeQuality:"high"})}}function ic(n){n.dispose(),n.image.close()}function FA(n,t,e,i,s,r){let o={},a=Array.from({length:i},(A,h)=>({id:-1,request:null,map:o[e+"Map"+h]={value:n},rect:o[e+"Rect"+h]={value:new U}}));async function c(A,h,u,f,p){if(A.request?.abort(),A.request=null,A.map.value!==n&&ic(A.map.value),A.map.value=n,A.rect.value.set(0,0,0),A.id=h,h<0)return;let m=A.request=new AbortController;try{let g=await QA(u,t,m.signal,s,r);if(A.request!==m){g.close();return}let d=new Ye(g);d.flipY=!1,d.colorSpace=xe,d.anisotropy=t?1:4,d.needsUpdate=!0,A.map.value=d,A.rect.value.set(f,p,0)}catch(g){m.signal.aborted||console.warn("Using regional imagery for "+u,g)}finally{A.request===m&&(A.request=null)}}function l(A,h){let u=A.rect.value;A.map.value!==n&&u.z<1&&(u.z=Math.min(1,u.z+h))}return{uniforms:o,slots:a,replace:c,fade:l}}var Hm=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var lS=new Set(Hm),Ri=768;function Vm(n,t){let{uniforms:e,slots:i,replace:s,fade:r}=FA(n,t,"valley",4,Ri,Ri);return{uniforms:e,update(o,a,c){let l=Math.floor(o/Ri-.5),A=Math.floor(a/Ri-.5);for(let h=l;h<l+2;h++)for(let u=A;u<A+2;u++){let f=i[(h&1)+2*(u&1)],p=h*1e3+u;if(r(f,c*2.5),f.id===p)continue;let m=Math.max(0,Math.abs(o-(h+.5)*Ri)-Ri/2),g=Math.max(0,Math.abs(a-(u+.5)*Ri)-Ri/2),x=m*m+g*g<=365*365&&lS.has(p)?p:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-h)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;x!==f.id&&s(f,x,"valley/"+h+"-"+u+".jpg",h*Ri,u*Ri)}}}}var LA=`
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
}`;function Km(n,t,e,i,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let c=[],l=[],A=[],h=[],u=new U,f=r?6:12;for(let g=o;g<=a;g+=r?2:1){let d=e(g),x=i(g),C=1.1+fn.smoothstep(g,512,578)*(1-fn.smoothstep(g,757,816))*(9+1.5*Math.sin(g*.142)+.6*Math.cos(g*.61));for(let _=0;_<=f;_++){let E=_/f,I=-.76+C*E,v=g+.55*I,B=.38*Math.sin(v*1.18)+.6*Math.sin(v*.42)+.13*Math.cos(g*6.72+I*3),M=x+1.82+E*E*3.6+B*(.6+E*.3)+.21*Math.sin(g*.07);u.set(M,I,0).applyMatrix4(d);let S=c.length/3;c.push(u.x,u.y,u.z),A.push((g+.26*I)/6.7,I/6);let b=(.84+.24*Math.sin(v*1.18))*(.44+.56*fn.smoothstep(I,-.45,1.1));if(h.push(b*.37,b*(.64+E*.22),b*(1.19-.34*E)),g>o&&_){let w=S-f-1;l.push(w-1,w,S,S,S-1,w-1)}}}let p=new Ft;for(let[g,d,x]of[["position",c,3],["uv",A,2],["color",h,3]])p.setAttribute(g,new gt(d,x));p.setIndex(l),p.computeVertexNormals(),s.cutting??=new Re({map:s.stone.map,side:Ae,vertexColors:!0,flatShading:!0});let m=new Xt(p,s.cutting);m.receiveShadow=!0,m.castShadow=!r,n.add(m)}import{balance as f2,brakeHand as d2,grip as p2,gripPitch as g2,topGrip as m2}from"./cycling-motion.js";import{spectatorZone as Er}from"./summit.js";var AS=[[[238,334,188,249,332,372],[40,148,58,104,192,250,332,371]],[[249,331,323,374],[42,139,54,106,-217,279,324,373]],[[247,345,182,233,331,378],[36,140,49,98,332,379]],[[193,406,109,326],[37,97,58,104,-181,264,339,377]],[[231,319,183,244,326,359],[37,112,51,101,208,265,344,375]],[[237,319,198,254,330,377]],[[236,341,200,253,331,368],[34,150,57,111,-187,261,330,371]],[[227,341,-311,373],[36,153,-48,108,-183,249,-328,380]],[[41,138,-19,51,59,109,-117,148,199,248,-292,321,329,373,-380,410]]];function Ym(n,t,e,i,s,r,o,a){let[c,l,A,h,u]=o,f=l>h,p=y=>e+(i-e)*((y/418-l)/(h-l)),m=y=>s+(r-s)*((y-A)/(u-A)),g=y=>a[0]+(a[2]-a[0])*((y-A)/(u-A));function d(y,C,_,E,I=0){let v=p(y),B=p(C),M=m(_),S=m(E),b=g(_),w=g(E),D=t(v,M,I),L=t(B,M,I),N=t(B,S,I),F=t(v,S,I),G=y/418,k=C/418;if(n([D,L,N,F],[c,G,_,k,E],I<0?[b*.87,b*.87,w*.61,w*.61]:[b,b,w,w]),!I)return;let P=t(v,M),K=t(B,M),q=t(B,S),it=t(v,S),H=[.68,.68,.48,.48];n([P,D,F,it],[c,G,_,G,E],H),n([L,K,q,N],[c,k,_,k,E],H),n([P,K,L,D],[c,G,_,k,_],I<0?null:H),n([F,N,q,it],[c,G,E,k,E],I<0?H:null)}let x=A;for(let y of AS[c]){let C=1-y[1]/418,_=1-y[0]/418;if(C<A||_>u)continue;d(l*418,h*418,x,C);let E=l*418;for(let I=2;I<y.length;I+=2){let v=f?y.length-I:I,B=Math.abs(y[v]),M=y[v+1],S=f?M:B,b=f?B:M;d(E,S,C,_),d(S,b,C,_,y[v]<0?.085:-.18),E=b}d(E,h*418,C,_),x=_}d(l*418,h*418,x,u)}var NA=[2,.024,.512,.091,.571];function Wm(n,t,e,i,s,r,o,a,c){let l=(i-e)*.864;if(l<3||r<2.75||r>4.5)return!1;let A=(e+i)/2,h=Math.min(1.45,l*.22),u=s+r*1.075,f=u-h*.31,p=f-.17;for(let x of[-.5,0,.5]){let y=A+x*l;if(!c(t(y,p),t(y,p,h)))return!1}let m=2*Math.round(l/.88)+1,g=[2314059,9318443,3231344][a],d=16775390;for(let x=0;x<m;x++){let y=A+l*(x/m-.5),C=A+l*((x+1)/m-.5),_=x%2?d:g,E=t(y,f,h),I=t(C,f,h);n([E,I,t(C,u,.025),t(y,u,.025)],NA,[.92,1,.67,.61],_);let v=t(y,p+.032,h),B=t(C,p+.032,h);n([v,B,I,E],NA,[.77,.74,.62,.64],_),o||n([B,v,t((y+C)/2,p,h)],NA,[.74,.77,.82],_)}for(let x of[A-l/2,A+l/2])n([t(x,f,.02),t(x,f,h),t(x,u,.02)],NA,[.34,.58,.68],g);return!0}var Uo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],mr=2226.6;function qm(n,t,e,i){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=mr-6.3,a=mr-13.7;for(let c=0;c<Uo.length;c++){let g=function(d,x,y,C,_,E=0,I=r,v=null){n([m(x,y,E),m(d,y,E),m(d,C,E),m(x,C,E)],I,v,_)},[l,A]=Uo[c],[h,u]=Uo[(c+1)%Uo.length],f=Math.hypot(h-l,u-A),p=Math.ceil(f/2.5),m=(d,x,y)=>[l+(h-l)*d+(u-A)*y/f,x,A+(u-A)*d-(h-l)*y/f];for(let d=0;d<p;d++){let x=d/p,y=(d+1)/p;g(x,y,e,o,11577242,0,s,[.29,.29,.75,.75]),g(x,y,o,mr,7830913,0,r,[.82,.82,.55,.55]),g(x,y,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),g(x,x+.135/f,o,mr,3553603,.12),i||(g(x,y,o+2.8,o+2.92,2436409,.1),g(x,y,o+4.16,o+4.34,2698806,.1),g(x,y,o+.2,o+.48,10367537,.1))}if(g(0,1,mr-.42,mr,2369077,.19),c===0||c===6)for(let d of[.12,.57])g(d,d+.28,a-.8,o-.46,3487283,.08),g(d+.015,d+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[c,l,A,h]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([c,l,A].map(u=>[Uo[u][0],mr,Uo[u][1]]),h,[0,0,4,3])}function eI(){let t=new Uint8Array(262144),e=1729,i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(256);for(let o=0;o<256;o++)s[o]=13*Math.sin(o*Math.PI/32)+15*i();for(let o=0;o<16;o++)for(let a=0;a<8;a++){let c=146+92*i(),l=i()<.16;for(let A=0;A<32;A++){let h=a*32+A+o%2*16&255,u=s[h]+17*i();for(let f=0;f<16;f++){let p=4*((o*16+f)*256+h),m=f===0?1.27:f>=13?.36:1.12-f*.026,g=Math.min(255,(c+u+22*i())*m*(A<2?.52:1));t[p]=l?g:g*.91,t[p+1]=g*.96,t[p+2]=l?g*.82:g,t[p+3]=255}}}let r=new Ne(t,256,256);return r.wrapS=r.wrapT=ze,r.generateMipmaps=!0,r.minFilter=Ue,r.magFilter=de,r.needsUpdate=!0,new Re({map:r,vertexColors:!0,side:Ae})}var If=[3,.012,.03,.165,.94],UA=[3,.012,.21,.158,.42],Jm=[3,.38,.63,.62,.91],Xm=[0,1,2,4,5,6,7,8],Zm=[16182754,14273977,14738394,16179659,13818590],jm=[6449528,4673114,6580601,5463142,7760995,9916473];function $m(){let n=[],t=[],e=[],i=[],s=new Mt,r,o,a,c;function l(u,f,p){r=u,o=f,a=Math.cos(p),c=Math.sin(p)}function A(u,f,p,m){let g=n.length/3;s.set(f);let[d,x,y,C]=p;for(let _=0;_<u.length;_++){let[E,I,v]=u[_];n.push(r+a*E+c*v,I,o+a*v-c*E);let B=m?.[_]??1;t.push(s.r*B,s.g*B,s.b*B),e.push(u.length===3&&_===2?(d+y)*.5:_===1||_===2?y:d,_<2?x:C)}i.push(g,g+1,g+2),u.length===4&&i.push(g,g+2,g+3)}function h(u,f){if(!i.length)return;let p=new Ft;for(let[g,d,x]of[["position",n,3],["uv",e,2],["color",t,3]])p.setAttribute(g,new gt(d,x));p.setIndex(i),p.computeVertexNormals();let m=new Xt(p,f);m.castShadow=m.receiveShadow=!0,u.add(m)}return{origin:l,face:A,add:h}}function tI([n,t,e,i,s]){let r=n%3,o=2-Math.floor(n/3);return[(r+t)/3,(o+e)/3,(r+i)/3,(o+s)/3]}function hS(n,t,e,i,s,r){let o=e>=7.5?2:1,a=1/Math.hypot(1,s);for(let c=0;c<o;c++){let A=function(h,u,f,p,m){let g=(d,x)=>{let y=i*.63-x*a;return[l+t*d,r-y*s+f,t*y]};n([g(-h,-u),g(h,-u),g(h,u),g(-h,u)],UA,m,p)},l=o===1?0:(c?1:-1)*e*.42;A(.63,.81,.045,3157547,[1.8,1.8,.7,.7]),A(.51,.68,.075,12113133,[.28,.38,1.4,1.1])}}function*nI(n,t,e,i,s,r,o,a,c){if(!t?.length&&!a)return;let l=$m(),A=$m(),h=0;for(let[u,f,p,m,g,d,x,y]of t??[]){let W=function(J,V,j,ut,ht,_t){for(let Et=0;Et<4;Et++){let mt=(Vt,Lt)=>[J+j*[1,1,-1,-1][Vt%4],Lt,V+j*[1,-1,-1,1][Vt%4]];if(P([mt(Et,ut),mt(Et+1,ut),mt(Et+1,ht),mt(Et,ht)],If,null,_t?E:11373429),_t){let Vt=mt(Et,ht),Lt=mt(Et+1,ht);A.face([Vt,Lt,[J,ht+j*2.75,V]],4212308,[0,0,1,2])}}_t||A.face([[J-j,ht,V+j],[J+j,ht,V+j],[J+j,ht,V-j],[J-j,ht,V-j]],3157289,[0,0,.25,.25])};++h%3===0&&(yield n);let C=e(),_=e(),E=Zm[Math.floor(C*Zm.length)],I=jm[Math.floor(_*jm.length)],v=Math.cos(x),B=Math.sin(x),M=(J,V)=>i(f+J*v+V*B,p-J*B+V*v)??s(u),S=g/2,b=d/2,w=[M(-S,-b),M(S,-b),M(S,b),M(-S,b)],D=M(0,0)-.14,L=Math.min(D-10,...w)-2.8,N=D+m,F=y?.86:Math.min(.53+.34*C,5.5/b),G=N+b*F,k=y?3:m<4.7?C<.6?3:7:Xm[Math.floor(_*73+C*51)%Xm.length];l.origin(f,p,x),A.origin(f,p,x);let P=(J,V,j,ut=E)=>l.face(J,ut,tI(V),j);if(u===64860&&Math.abs(f-26526.97)<.1){qm(P,A,L,o);continue}let K=o?0:s(u,0)-f,q=o?0:s(u,1)-p,it=K*v-q*B,H=K*B+q*v;for(let J=0;J<4;J++){let V=J%2?d:g,j=(Lt,qt,Yt=0)=>{switch(J){case 0:return[Lt,qt,b+Yt];case 1:return[S+Yt,qt,-Lt];case 2:return[-Lt,qt,-b-Yt];default:return[-S-Yt,qt,Lt]}},ut=(Lt,qt,Yt,Se,Zt,me,Jt,he)=>P([j(Lt,Yt,he),j(qt,Yt,he),j(qt,Se,he),j(Lt,Se,he)],Zt,me,Jt),ht=(J%2?it:H)*(J<2?1:-1)-(J%2?S:b),Et=!o&&ht>3.5&&ht<13&&K*K+q*q<676?(...Lt)=>Ym(P,j,...Lt):ut,mt=Math.max(1,Math.round(V/9.5)),Vt=V/mt;for(let Lt=0;Lt<mt;Lt++){let qt=-V/2+Lt*Vt,Yt=qt+Vt,[Se,,Zt]=j((qt+Yt)*.5,0),me=Math.min(D,Math.max(D-8,M(Se,Zt)-.18)),Jt=a&&!y?a.threshold(u,f+Se*v+Zt*B,p-Se*B+Zt*v,me,N):me,he=N-Jt,z=Math.max(1,Math.min(7,Math.round(he/3.05))),Ce=y?3:Lt===0||k===5?k:(k+Lt*2)%9,ae=(J+Lt)%2?.987:.013,xt=1-ae,ce=At=>{let[at,,nt]=j(At,0);return M(at,nt)},Pt=ce(qt),Ht=ce(Yt),Q=M(Se,Zt),T=Jt-Math.min(Pt,Q,Ht),X=T>.38?Math.max(L,Jt-T-.65):Jt;if(X>L+.001&&ut(qt,Yt,L,X,If,[.19,.19,.48,.48],11246477),T>.38){let At=Math.ceil((Jt-X)/(o?2.6:1.6)),at=Math.ceil(Vt/(o?3.8:2.6)),nt=(ct,st)=>.38+.49*fn.smoothstep(ct-st,-.05,.84);for(let ct=0;ct<at;ct++){let st=qt+Vt*ct/at,rt=qt+Vt*(ct+1)/at,pt=ce(st),Ct=ce(rt);for(let O=0;O<At;O++){let Z=X+(Jt-X)*O/At,lt=X+(Jt-X)*(O+1)/At,ft=.05+.105*((O+ct)%3);ut(st,rt,Z,lt,[3,.012,ft,.232,ft+.16],[nt(Z,pt),nt(Z,Ct),nt(lt,Ct),nt(lt,pt)],14602947)}}!o&&T>.83&&ut(qt,Yt,Jt-.14,Jt,[3,.204,.57,.82,.6],null,12104358,.034)}if(y){ut(qt,Yt,Jt,N,If,[.57,.57,.83,.83]);let At=(qt+Yt)/2;ut(At-.72,At+.72,Jt+he*.28,N-1.12,Jm,null,7563106,.045)}else{let At=z===1?N:Jt+he*2/z,at=he/z,nt=Math.max(Pt,Q,Ht)-Jt,ct=nt>.78?Math.min(z,Math.ceil((nt-.65)/at)):0;if(ct){let st=Jt+ct*at,rt=Math.ceil(Vt/(o?4.6:3.8));for(let pt=0;pt<rt;pt++){let Ct=qt+pt*Vt/rt,O=qt+(pt+1)*Vt/rt,Z=ce(Ct),lt=ce(O),ft=(It,yt)=>.32+.56*fn.smoothstep(It-yt,-.08,.95);for(let It=0;It<ct;It++){let yt=Jt+It*at,Kt=yt+at,dt=.02+.052*((pt+It)%3);ut(Ct,O,yt,Kt,[3,.012,dt,.235,dt+.335],[ft(yt,Z),ft(yt,lt),ft(Kt,lt),ft(Kt,Z)],14602947)}}ct<z&&!o&&ut(qt,Yt,st-.115,st,[3,.2,.57,.82,.6],null,12104358,.032)}else{let st=!1;Ce===8&&z>=2&&a?.shopClear&&(st=Wm(P,j,qt,Yt,Jt,at,o,Math.floor(C*3),([pt,Ct,O],[Z,,lt])=>a.shopClear(u,f+pt*v+O*B,p-pt*B+O*v,f+Z*v+lt*B,p-Z*B+lt*v,Ct)));let rt=z>2?1:.76;if(st){let pt=Jt+1.075*at,Ct=.012+.976*1.075/2;ut(qt,Yt,Jt,pt,[Ce,ae,.012,xt,Ct],[.62,.62,.38,.38]),Et(qt,Yt,pt,At,[Ce,ae,Ct,xt,.988],[.89,.89,rt,rt])}else Et(qt,Yt,Jt,At,[Ce,ae,.012,xt,z===1?.485:.988],[.63,.63,rt,rt])}for(let st=ct||2;st<z;st++)ut(qt,Yt,Jt+he*st/z,Jt+he*(st+1)/z,[Ce,ae,.52,xt,.987],[1,1,.78,.78])}}J%2&&(P([j(-b,N),j(b,N),j(0,G)],[0,.17,.51,.74,.596],[.71,.71,.52],k===4?14661797:k===1||k===3?11643553:E),G-N>1.65&&!o&&(ut(-.51,.51,N+.12,N+1.24,UA,null,4602164,.035),ut(-.43,.43,N+.18,N+1.17,Jm,null,11840163,.05))),!o&&!(J%2)&&ut(-S,S,N-.16,N,UA,null,4864304,.045)}let et=.31;for(let J of[-1,1]){let V=-J*(S+et),j=-V,ut=J*(b+et),ht=N-F*et,_t=(g+et*2)/3.2,Et=Math.hypot(b+et,G-ht)/3.2;A.face([[V,ht,ut],[j,ht,ut],[j,G,0],[V,G,0]],I,[0,0,_t,Et],[.69,.69,1.22,1.22]),P([[V,ht-.16,ut],[j,ht-.16,ut],[j,ht,ut],[V,ht,ut]],UA,null,4667698)}if(!y&&g>=9&&d>=6&&m>=4&&_<.83){let J=Math.max(0,u-24),V=s(J,0)-f,j=s(J,1)-p,ut=V*B+j*v;V*V+j*j<2116&&Math.abs(ut)>b+5&&hS(P,Math.sign(ut),S,b,F,G)}y&&t.some(([,J,V,,j,ut,,ht])=>ht&&j*ut>g*d&&Math.hypot(J-f,V-p)<26)||(y?W(S*.54,0,Math.min(.4*S,.65*b,2.4),D,G+3.2,!0):m>4.3&&W(g*(C-.5)*.74,.15*b,.32,N-.15,G+.45+_,!1))}a&&(yield n,l.origin(0,0,0),a.build(c,(u,f,p,m)=>l.face(u,f,tI(p),m))),yield n,l.add(n,r.wall),A.add(n,r.slate)}var Cf=.78,sc=[.175,.108,.48],xf=[1.32,.145,.7],uS=sc[1]+(Cf-sc[0])*(xf[1]-sc[1])/(xf[0]-sc[0]);function yf(n){return n>=960&&n%36===0}function iI(n,t,e,i){let s=n.elements,r=i*(t+Cf),o=uS,a=s[12]+r*s[0]+o*s[4]+(e?.x??0),c=s[13]+o*s[5],l=s[14]+r*s[2]+o*s[6]+(e?.z??0);n.set(s[0],0,-s[2],a,0,1,0,c,s[2],0,s[0],l,0,0,0,1)}function sI(n,t,e,i,s){iI(t,e,i,s),n("bar",4277063,0,.01,0,.137,.1,.137),n("bar",16118506,0,.46,0,.11,.88,.11),n("bar",12723476,0,.69,0,.115,.19,.115)}function rI(n,t,e,i){iI(t,e,i,1);let s=5265504;n("bar",3422524,0,.01,0,.148,.092,.148),n("bar",4410192,0,.36,0,.096,.64,.096),n("box",3160124,-.023,.36,.082,.094,.36,.024),n("bar",7897216,0,.68,0,.099,.044,.099),n("bar",s,0,3.05,0,.057,4.75,.057),n("bar",s,-.46,5.44,0,.038,1.02,.038,0,0,1.41),n("box",3160382,-1.07,5.54,0,.59,.112,.27),n("box",15656124,-1.07,5.475,0,.46,.034,.216)}function oI(n,t,e,i,s,r,o,a,c,l){let A;for(let C=0;C<=80;C++)s(t+2*C)&&(A??=new Uint8Array(81),A[C]=1);if(!A)return;let h=[],u=[],f=[],p=[],m=[],g=new U,d=[[.006,-.12,.32],[.006,.09,.63],[.024,.11,1],[.158,.115,.84],sc,xf,[1.35,.135,.69],[1.36,-1.5,.21]];for(let C of[-1,1]){let _=!1;for(let E=t;E<=t+160;E+=2){let I=A[(E-t)/2];if(!_&&!I)continue;let B=I&&(C>0&&yf(E)||l(E,C))?0:2,M=e(E),S=i(E),b=1-.57*o(E,C*(S+.7)),w=a?.width(E,C)??1.35,D=c?.get(C*E);d[6][0]=w,d[6][2]=w>1.76?.43:.52,d[7][0]=w+.01;for(let L=0;L<d.length;L++){let[N,F,G]=d[L],k=h.length/3;if(g.set(C*(S+N),F,0).applyMatrix4(M),D&&(g.x+=D.x,g.z+=D.z),h.push(g.x,g.y,g.z),u.push(G*.72*b,G*.69*b,G*.63*b),p.push(L<2?F-.093:N,E/2),f.push(B),_&&L){let P=k-d.length;m.push(P-1,k-1,k,P-1,k,P)}}_=I}}if(!m.length)return A;let x=new Ft;x.setAttribute("position",new gt(h,3)),x.setAttribute("color",new gt(u,3)),x.setAttribute("uv",new gt(p,2)),x.setAttribute("lampDistance",new ma(f,1)),x.setIndex(m),x.computeVertexNormals();let y=new Xt(x,r);return y.receiveShadow=!0,n.add(y),A}function aI(n){let t=new Re({side:Ae,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:n},e.vertexShader=`attribute float lampDistance; varying vec3 pathUv;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
pathUv=vec3(uv,lampDistance);`),e.fragmentShader=`uniform sampler2D pavingGrain; varying vec3 pathUv;
`+e.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 st=pathUv.xy;
     vec2 fromPost=vec2(st.x-${Cf},pathUv.z);
     float d2=dot(fromPost,fromPost);
     diffuseColor.rgb*=.36+.45*smoothstep(.012,.045,d2)+.19*smoothstep(.014,.26,d2);
     float grit=texture2D(pavingGrain,st*vec2(.28,.56)).r;
     diffuseColor.rgb*=clamp(.59+grit*2.7,.58,1.2);
     // One-metre kerbstones and two-metre slabs. Resolve mortar and
     // aggregate to their average tone before individual joints alias.
     float slab=st.x<.17?2.:1.;
     vec2 pixel=fwidth(st);
     float span=pixel.y*slab;
     float along=st.y*slab;
     float edge=abs(fract(along+.5)-.5);
     float joint=smoothstep(0.,.008+span,edge);
     float shade=fract(sin(mod(floor(along),125.)*31.73)*4291.);
     float detail=(.46+.5*joint)*(.81+.19*shade);
     diffuseColor.rgb*=mix(detail,.86,smoothstep(.035,.26,span));
     if(st.x<.18){
       // Staining at the gutter, worn top lip and dirt in the back
       // seam share the grain lookup used for the rest of the slab.
       float clear=smoothstep(-.10,-.015,st.x+.075*(grit-.15));
       float lip=1.-smoothstep(.002,.019+pixel.x,abs(st.x-.013));
       float seam=1.-smoothstep(.001,.012+pixel.x,abs(st.x-.167));
       float close=1.-smoothstep(.01,.09,pixel.x);
       diffuseColor.rgb*=mix(vec3(.45,.41,.35),vec3(1.),clear)
           *(1.+close*(.24*lip-.52*seam));
     }
     if(st.x>1.34){
       vec2 cell=vec2((st.x-1.34)*2.,st.y*6.);
       cell.x+=.5*mod(floor(cell.y),2.);
       vec2 seams=abs(fract(cell+.5)-.5);
       vec2 footprint=pixel*vec2(2.,6.);
       vec2 joints=smoothstep(vec2(.012),vec2(.033)+footprint,seams);
       float patina=fract(sin(dot(mod(floor(cell),119.),vec2(4.57,32.17)))*423.7);
       float coarse=(.74+.26*joints.x*joints.y)*(.91+.26*patina);
       diffuseColor.rgb*=vec3(1.02,.99,.942)*mix(coarse,.95,smoothstep(.14,.55,max(footprint.x,footprint.y)));
     }
     // Cast iron frame and eight slots. Resolve the bars into their
     // average tone before the slot spacing falls below two pixels.
     vec2 drain=vec2(st.x-.365,mod(st.y+4.375,9.)-4.5);
     vec2 inset=vec2(.175,.125)-abs(drain);
     vec2 aa=max(.5*pixel,vec2(.0001));
     if(all(greaterThan(inset,-aa))){
       vec2 cover=smoothstep(-aa,aa,inset);
       vec2 grate=smoothstep(-aa,aa,inset-vec2(.023,.012));
       float width=aa.y*32.;
       float slot=abs(fract(drain.y*32.)-.5);
       float bar=smoothstep(.24-width,.24+width,slot);
       bar=mix(bar,.52,smoothstep(.12,.32,width));
       float iron=mix(.34,.054+.21*bar,grate.x*grate.y);
       diffuseColor.rgb*=mix(vec3(1.),vec3(.85,.94,1.)*iron,cover.x*cover.y);
     }
   `)},t}var _f=new Map;function cI(n,t){_f.has(t)||_f.set(t,new dr(t));let e=_f.get(t).createTile(n);for(let i=0;i<t;i++)e.errors[i]=e.errors[t*(t-1)+i]=e.errors[t*i]=e.errors[t*i+t-1]=1/0;return cf(e),e.update(),i=>{let{vertices:s,triangles:r}=e.getMesh(i),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let c=r[a]*2;o[a]=s[c]+s[c+1]*t}return o}}var PA=`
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
  // Keep cloud shadows cool, with warm exposed pasture between them.
  colour*=mix(vec3(1.055,1.015,.95),vec3(.37,.49,.68),shade);
  float path=max(0.,depth-45.);
  // Aerosols concentrate on the valley floor. Average the elevations
  // along the sight line so the effect follows the rider uphill.
  float clearAir=smoothstep(900.,2090.,.5*(cameraPosition.y+h));
  // A blue layer collects below the peaks. Keep the roadside bank
  // crisp and let the distant fog shader take over at the horizon.
  float valley=1.-smoothstep(80.,650.,h-cameraPosition.y);
  float mist=mix(.32,.14,clearAir)*path/(path+1350.);
  mist+=.18*valley*smoothstep(180.,2400.,path);
  return mix(colour,vec3(.235,.405,.665),mist);
}
// Forest crowns retain roughly their physical size. Mix a rotated second
// stand with the first to avoid visible rows from the plantation survey.
vec3 woodLight(vec2 m,float h,float up,float depth,float storm,vec3 aerial){
  float mask=smoothstep(125.,380.,depth)*(1.-smoothstep(2800.,4900.,depth))
    *(1.-smoothstep(1550.,1930.,h))*smoothstep(.46,.77,up);
  // Keep mip selection tied to the survey footprint. Evaluate derivatives
  // before skipping open terrain, including pixels on a forest boundary.
  vec2 p=vec2(m.x,-m.y)+h*vec2(-.35,.42);
  vec2 dx=dFdx(p),dy=dFdy(p);
  if(mask<=0. || storm>1.5)return vec3(1.);
  float light=dot(aerial,vec3(.213,.715,.072));
  float trees=(1.-smoothstep(.063,.179,light))*smoothstep(-.006,.013,aerial.g-aerial.r);
  if(trees<=0.)return vec3(1.);
  // Displace the two stands in opposite directions over hundreds of
  // metres. The offsets change slowly enough to retain individual crowns.
  vec2 bend=14.*sin(mat2(.013,.008,-.010,.016)*p);
  mat2 rotate=mat2(.6,-.8,.8,.6);
  const float small=exp2(-.62)/285.,large=exp2(-.48)/493.;
  float tops=textureGrad(woodMap,(p+bend)/285.,dx*small,dy*small).r-.502;
  float group=textureGrad(woodMap,rotate*(p-bend)/493.,rotate*dx*large,rotate*dy*large).r-.502;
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
}`,Ef=new Map;function lI(n,t){let e=n*100+t;if(Ef.has(e))return Ef.get(e);let i=[];for(let r=0;r<n-1;r+=t)for(let o=0;o<n-1;o+=t){let a=r*n+o,c=a+t/2*(n+1),l=[];for(let A=0;A<t;A+=o===0?1:t)l.push(a+A*n);for(let A=0;A<t;A+=r+t===n-1?1:t)l.push(a+t*n+A);for(let A=t;A>0;A-=o+t===n-1?1:t)l.push(a+A*n+t);for(let A=t;A>0;A-=r===0?1:t)l.push(a+A);for(let A=0;A<l.length;A++)i.push(c,l[A],l[(A+1)%l.length])}let s=new fs(i,1);return Ef.set(e,s),s}var AI=()=>vf("woodlight",1,Ke),hI=()=>vf("crags",1,Ke),uI=()=>vf("pasture",2,un);async function vf(n,t,e){let i=[];try{let c=await fetch(n+".mip"),l=new Uint8Array(await c.arrayBuffer());if(!c.ok||l.length!==t*(1024*1024-1)/3)throw Error("Invalid "+n+" map");let A=0;for(let h=512;h>=1;h/=2){let u=A+h*h*t;i.push({data:l.subarray(A,u),width:h,height:h}),A=u}}catch(c){console.warn("Using neutral lighting for "+n,c),i.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=i[0],a=new Ne(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ze,a.magFilter=de,a.minFilter=Ue,a.mipmaps=i,a.generateMipmaps=!1,a.needsUpdate=!0,a}function fI(){let t=new Float32Array(16384),e=45173,i=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let c=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let l=0;l<128;l++){let A=l*o/128,h=Math.floor(A),u=i(A-h),f=h*o,p=(h+1)%o*o;for(let m=0;m<128;m++){let g=m*o/128,d=Math.floor(g),x=(d+1)%o,y=i(g-d),C=c[f+d]*(1-y)+c[f+x]*y,_=c[p+d]*(1-y)+c[p+x]*y;t[l*128+m]+=a*(C*(1-u)+_*u)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Ne(new Uint8Array(s.buffer),128,128,Ke);return r.wrapS=r.wrapT=ze,r.minFilter=r.magFilter=de,r.needsUpdate=!0,r}function dI(n,t,e){let i=n.jersey,s=i.userData.segments+1,r=8,o=[],a=[],c=[];for(let h of[0,1,4,8,11,13,14])for(let u=0;u<=r;u++){let f=h*s+u*(s-1)/r,p=o.length/3;o.push(...i.attributes.position.array.subarray(3*f,3*f+3)),a.push(...i.attributes.uv.array.subarray(2*f,2*f+2)),u&&h&&c.push(p-r-2,p-r-1,p-1,p-1,p-r-1,p)}let l=n.bunchJersey=new Ft;l.setAttribute("position",new gt(o,3)),l.setAttribute("uv",new gt(a,2)),l.setAttribute("tile",i.attributes.tile.clone()),l.setIndex(c),l.computeVertexNormals();let A=t.bunchJersey=new Re({map:t.jersey.map});A.onBeforeCompile=t.jersey.onBeforeCompile,A.customProgramCacheKey=t.jersey.customProgramCacheKey,fS(n,t,e)}function fS(n,t,e){let i=new Re({vertexColors:!0});i.onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let s=2435128,r=1645353,o=15527144;function a(A,h,u=e?5:6){let f=[],p=[],m=[],g;for(let[x,y,C]of h){let _=new Mt(C);for(let E=0;E<u;E++){let I=E*2*Math.PI/u,v=f.length/3,B=E===u-1?v-E:v+1;f.push(Math.sin(I)*y,x-.5,Math.cos(I)*y),p.push(_.r,_.g,_.b),v>=u&&x!==g&&m.push(v-u,B-u,v,v,B-u,B)}g=x}let d=n[A]=new Ft;d.setAttribute("position",new gt(f,3)),d.setAttribute("color",new gt(p,3)),d.setIndex(m),d.computeVertexNormals(),t[A]=i}let c=new Mt(-1,0,0);a("bunchThigh",[[-.14,.013,s],[-.04,.085,s],[.14,.1,s],[.59,.084,s],[.59,.084,c],[.65,.08,c],[.65,.08,0],[1,.062,0],[1.12,.004,0]]),n.bunchThigh.setAttribute("trim",new Ze(new Float32Array(Ts*3),3,!1,2).setUsage(He));let l=t.bunchThigh=i.clone();l.onBeforeCompile=A=>{A.vertexShader=`attribute vec3 trim;
`+A.vertexShader.replace("#include <color_vertex>",`vec3 fabric = color.r < 0.0 ? trim : color;
       vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : fabric, 1.0);`)},a("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,o],[.94,.033,o],[1.08,.036,o]]),a("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,r],[1.1,.044,r]],4),n.bunchSleeve=new bn(.052,.075,1,6,1,!0)}var pI=[7300,7900,9e3,9700,9800,10500,10400,10600];function gI(n,t){let{uniforms:e,slots:i,replace:s,fade:r}=FA(n,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let c=Math.floor((o+14.03-26400)/4e3);for(let l=c;l<=c+1;l++){let A=i[l&1],h=l>=0&&l<pI.length?l:-1;A.id!==h&&s(A,h,"ridges/"+h+".jpg",22400+4e3*h,pI[h]),r(A,a*2)}}}}var OA=`
uniform sampler2D ridgeMap0,ridgeMap1;
uniform vec3 ridgeRect0,ridgeRect1;
vec3 ridgePhoto(vec2 uv,vec3 base){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(57466.88,28733.44)+vec2(7183.36,0.);
 vec2 size=vec2(8000.,10000.);
 // Take gradients before divergent branches. Scaling by 2^(-.5)
 // preserves the half-level mip bias on slanted terrain.
 vec2 dx=dFdx(p)*.70710678/size,dy=dFdy(p)*.70710678/size;
 float fade=1.-smoothstep(2450.,3900.,length(p-cameraPosition.xz));
 vec3 colour=base;
 if(fade>0.){
   vec2 a=p-ridgeRect0.xy,b=p-ridgeRect1.xy;
   vec2 ea=min(a,size-a),eb=min(b,size-b);
   vec2 w=smoothstep(vec2(0.),vec2(400.),vec2(min(ea.x,ea.y),min(eb.x,eb.y)))*vec2(ridgeRect0.z,ridgeRect1.z);
   float sum=w.x+w.y;
   if(sum>0.){
     vec3 detail=vec3(0.);
     if(w.x>0.)detail+=textureGrad(ridgeMap0,a/size,dx,dy).rgb*w.x;
     if(w.y>0.)detail+=textureGrad(ridgeMap1,b/size,dx,dy).rgb*w.y;
     detail/=sum;
     // The regional photo resolves about 14 m per texel. Recover local
     // contrast without changing hue or magnifying survey mismatches.
     vec3 luma=vec3(.213,.715,.072);
     float local=dot(detail,luma),regional=dot(base,luma);
     float contrast=clamp((local-regional)/(.045+regional),-.48,.62);
     detail*=1.+.58*contrast;
     colour=mix(base,detail,fade*min(1.,sum));
   }
 }
 // Restore contrast lost to haze in the aerial survey before applying
 // the atmosphere from the rider's viewpoint.
 float light=dot(colour,vec3(.213,.715,.072));
 vec3 natural=mix(vec3(light),colour,1.18);
 return max(vec3(.004),natural*(.79+min(.43,light*2.1))-vec3(.002,.003,.005));
}`;function Mf(){let n=[],t,e;function i(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of n)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:n,update:i}}function mI(n,t,e,i){let s=Mf(),r=Mf(),o=Mf(),a=[],c=[];for(let l of n.children)l.selectRocks?a.push(l):l.isInstancedMesh?s.meshes.push(l):l.updateCrowd?c.push(l):l.material===e.paving?r.meshes.push(l):(l.material===e.wall||l.material===e.slate)&&o.meshes.push(l);return(l,A,h,u,f)=>{let p=t-l,m=p<(i?95:210)&&-p<(A?320:170),g=p<29;s.update(m,g),r.update(p<(i?88:155)&&-p<(A?320:176)),o.update(p<(i?175:320)&&!(h&&t<960&&l<960),p<52&&-p<212),n.updatePlants?.(l,A);for(let d of c)d.updateCrowd(l);for(let d of a)d.visible=m,m&&d.selectRocks(u,g?f:null)}}function II(n,t){let e,i,s,r=0,o=0,a=0,c=0,l=0;function A(u,f,p){let m=Math.min(p,1.45),g=n&&t?Math.sqrt(62e4/(u*f)):m;i=Math.min(m,g),e=Math.min(n?.55:.7,i);let d=Math.max(.68,Math.sqrt(1280*800*.68**2/(u*f)));return s=Math.max(e,Math.min(i,n?d:m)),r=l=o=c=0,a=5,s}function h(u){if(!(u>0)||u>.25){c=0;return}if(c=u>=.125?c+1:0,c>=4&&s>e)return r=l=o=c=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,u),++r<15)return;let f=o/r;o=r=0,l=f<.0175?l+1:0;let p=f>.045?Math.sqrt(.03/f):f>.026?.91:l>=6?1.055:1,m=Math.min(i,Math.max(e,s*p));if(m!==s)return l=0,a=3,s=m,s}return{reset:A,sample:h}}var dS=globalThis.requestIdleCallback?.bind(globalThis)??(n=>setTimeout(n,8));function xI(n,t,e=dS,i=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function c(p){let m=n(p);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function l(p){let m=p.iterator.next();p.value=m.value,p.done=m.done}function A(){a||s<0||!e||r?.done||(a=!0,e(h,{timeout:65}))}function h(p){if(a=!1,s<0)return;let m=p&&!p.didTimeout?p.timeRemaining()-.5:2;if(m>=.25||i()-o>=65){let g=i()+Math.min(2,m);for(r??=c(s);!r.done&&(l(r),!(i()>=g)););o=i()}A()}function u(p){p!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=p,o=i(),A())}function f(p){let m=p===s&&r?r:c(p);for(p===s&&(s=-1,r=null);!m.done;)l(m);return m.value}return{prepare:u,take:f}}var rc="vec3(188.,203.,216.)/255.",Ir=[18e-5,.0016,.0032],GA=`weather<1.5?${Ir[1]}:${Ir[2]}`,kA=`
  float terrainMist(float path,float weather){
    if(weather>.5){
      float farPath=max(0.,path-.5);
      path-=.91*farPath*farPath/(farPath+.55);
    }
    return 1.-exp(-path*path);
  }
`;function Bf(n,t,e=null,i=null){return new Qe({side:Ae,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...n.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:pr,chalkMap:Do,forestShade:{value:i},surface:{value:n},stoneMap:{value:e},weather:We},vertexShader:(t?Wu:"")+`
    varying vec2 st;
    varying vec3 tint;
    varying float haze;
    #ifdef GRASS
      varying vec3 bank;
    #endif
    uniform float weather;
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*eye;
      st=${t?"vec2(uv.x,roadPlace.w)":"uv"};
      ${t?qu:""}
      #ifdef INVERT_T
        st.y=1.-st.y;
      #endif
      vec3 n=normal.y<0.?-normal:normal;
      float light=max(0.,dot(n,normalize(vec3(-.6,.86,.58))));
      vec3 diffuse=vec3(.31,.38,.46)+light*vec3(1.10,.85,.61);
      #ifdef ASPHALT
        tint=diffuse*vec3(.56,.57,.59);
      #else
        diffuse*=color;
        #ifdef GRASS
          bank=vec3(smoothstep(1870.,2050.,position.y+95.*(1.-n.y)),position.y,-eye.z);
          float grade=clamp(.95+.18*dot(n,vec3(-.69,.52,.49)),.77,1.12);
          tint=grade*grade*color;
        #else
          tint=diffuse;
        #endif
      #endif
      float d=weather<.5?${Ir[0]}:${GA};
      haze=1.-exp(-d*d*dot(eye.xyz,eye.xyz));
    }`,fragmentShader:(t?Ju:e?So:"")+`
    uniform sampler2D surface,stoneMap,pavementField;
    uniform float weather;
    varying vec2 st;
    varying vec3 tint;
    varying float haze;
    #ifdef GRASS
      varying vec3 bank;
    #endif
    void main(){
      vec3 base;
      #ifdef ASPHALT
        ${t?CA("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=groundCover(surface,stoneMap,st,base*vec3(.72,.84,.67),bank.x,bank.y,bank.z);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${rc}:vec3(.92,.91,.9),haze),1.);
    }`})}function CI(n,t=!1){return new Qe({uniforms:{clouds:{value:n},weather:We},side:en,depthWrite:!1,vertexShader:`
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
       if(weather>.5){
         // Desaturate the panorama, retaining the changing cloud density.
         // A lower, brighter deck softens the contrast during snowfall.
         float light=dot(c,vec3(.24,.66,.10));
         vec3 cloud=vec3(.44,.50,.57)+.37*light;
         if(weather>1.5)cloud=mix(cloud,vec3(.86,.88,.91),.45);
         c=mix(${rc},cloud,smoothstep(.015,.36,d.y));
       }else{
         float sun=max(0.,dot(d,normalize(vec3(-20.,15.,14.))));
         c=mix(vec3(.89,.89,.88),c,smoothstep(-.12,.28,d.y));
         c+=vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.);
       }
       gl_FragColor=vec4(c,${t?".8":"1."});
     }`})}function pS(n,t,e,i){for(let s=0;s<3;s++){let r=n[s],o=n[s+4],a=n[s+8],c=r*(t[e]+t[e+9])+o*(t[e+1]+t[e+10])+a*(t[e+2]+t[e+11])+2*n[s+12],l=r*(t[e+3]-t[e])+o*(t[e+4]-t[e+1])+a*(t[e+5]-t[e+2]),A=r*(t[e+6]-t[e])+o*(t[e+7]-t[e+1])+a*(t[e+8]-t[e+2]);if(Math.abs(c)>2+Math.abs(l)+Math.abs(A)+2*i*Math.abs(r))return!1}return!0}function yI(n,t){let e=new Map;function i(r){let o=r.elements,a=Math.abs(o[0])+Math.abs(o[4])+Math.abs(o[8])+n+t,c=Math.abs(o[2])+Math.abs(o[6])+Math.abs(o[10])+n,l=r.clone().invert().elements,A=Math.floor((o[12]+a)/4),h=Math.floor((o[14]+c)/4);for(let u=Math.floor((o[12]-a)/4);u<=A;u++)for(let f=Math.floor((o[14]-c)/4);f<=h;f++){let p=u*65536+f,m=e.get(p);m?m.push(l):e.set(p,[l])}}function s(r,o){let a=Math.floor((r[o]+r[o+3])/8),c=Math.floor((r[o+2]+r[o+5])/8),l=e.get(a*65536+c);if(l){for(let A of l)if(pS(A,r,o,t))return!0}return!1}return{add:i,blocked:s}}async function _I(n,t,e){let[i,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),To("granite",e)]);s.colorSpace=xe,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ze,t.stone=new Re({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=We,a.vertexShader=`varying vec4 rockPosition;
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
      // Reuse the rock scan to break up lichen around the buried edge.
      float moss=1.-smoothstep(.23,.72,rockPosition.w+2.6*(grain-.12)+.13*faceNormal.y);
      stone=mix(stone,vec3(.83,.93,.42)*(.036+grain),.68*moss);
      if(rockWeather>.5)stone*=.64;
      if(rockWeather>1.5)stone=mix(stone,vec3(.79,.86,.94),
        smoothstep(.29,.68,faceNormal.y+grain*.65));
      diffuseColor.rgb*=stone*ambient;
    `)};let r=new Uint32Array(i),o=0;for(let a=0;a<6;a++){let c=r[o++],l=r[o++];if(a>=3===e||a===4){let A=new Ft,h=new Ks(new Float32Array(i,o*4,c*6),6);A.setAttribute("position",new Hn(h,3,0)),A.setAttribute("normal",new Hn(h,3,3)),A.setIndex(new Gt(new Uint16Array(i,(o+c*6)*4,l),1)),a===4&&!e?(n.scree=A,t.scree=t.stone):n["scan"+a%3]=A,t["scan"+a%3]=t.stone}o+=c*6+l/2}}function EI(n,t=!1){n.anisotropy=1;let e=new tn({map:n,vertexColors:!0,side:Ae,alphaTest:.26});return e.onBeforeCompile=i=>{i.uniforms.weather=We,i.vertexShader=`varying vec2 blade;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(i.uniforms.grassTime=Wn,i.uniforms.grassWind=$i,i.vertexShader=`uniform float grassTime,grassWind;
`+i.vertexShader.replace("blade=fract(uv*vec2(4.,2.));",`blade=fract(uv*vec2(4.,2.));
          if (blade.y > .5) {
            float phase=dot(position.xz,vec2(.17,.073));
            float gust=sin(grassTime*1.82+phase);
            float ripple=sin(grassTime*4.24+phase+position.z*1.19);
            transformed.x += .022*gust+.011*ripple+.048*grassWind;
          }`)),i.fragmentShader=`uniform float weather; varying vec2 blade;
`+i.fragmentShader.replace("#include <map_fragment>",`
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function vI(n,t,e){let i=t?0:.081,s=.1+i,r=0,o,a=n+47381,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],A=[],h=[],u=[],f=[],p=new U;function m(y,C,_,E,I,v,B,M){let S=t?5:10,b=.65+.25*Math.sin(.185*C+_)+.1*Math.sin(.047*C),w=B?Math.round(b*(t?5:11)):0,D=M&&v>.14?Math.round(b*(t?8:21)):0,L=9+5*(1+Math.sin(.17*C+_)),N;for(let F=0;F<S+w+D;F++){let G=F>=S+w;F===S+w&&(N=a,a=Math.imul(C+_,7585053));let k=F>=S,P=c()*2-1,K=G?L+c()*7:k?3.12+c()*c()*5.8:F===0?.12+.18*c():.42+c()*c()*2.3,q=K>.63&&(I>=2||k&&c()<.22),it=G?c()<.75?0:1:F===0?0:c()<.36?1:c()<.13?c()<.6?4:5:q?[2,3,6,7][Math.floor(c()*4)]:0,H=.5+.5*Math.sin(.41*C+1.7*_+.93*K);(it===4||it===5)&&H<.57&&(it=0);let et=(k?1:(.66+.34*H)*Math.min(1,.56+.48*K))*(it===4?.74:1)*(.41+c()*.58)*(F===0?.48:q?1.65:1)*(.52+b)*(G?.64:1),W=Math.min(1.34*et,.2+1.78*K),J=-.05-.055*Math.max(0,K-.36)**2-et*.1,V=c()*1.88-.94,j=Math.cos(V)*W*.5,ut=Math.sin(V)*W*.5,ht=k?K:Math.max(K,j+s+.35*(Math.abs(P)+Math.abs(ut))),_t=_*(E+ht),Et,mt;if(k&&(p.set(_t-j,0,P-ut).applyMatrix4(y),G&&!M(p.x,p.z,W)||(Et=B(p.x,p.z),p.set(_t+j,0,P+ut).applyMatrix4(y),mt=B(p.x,p.z),Et==null||mt==null||Math.abs(Et-mt)>et*.85)))continue;let Vt=it%4*.25,Lt=it<4?.5:0,qt=(1.35+c()*.79)*(I>=2?.9:1.14)*(it===1?.53:it===4?.38:it===5?.76:1),Yt=e&&!k?e(C-P+ut,_t-j):0,Se=e&&!k?e(C-P-ut,_t+j):0,Zt=l.length/3;k||f.push(Zt*3,_,C);for(let Jt=0;Jt<4;Jt++){let he=Jt%2?1:-1,z=Jt>=2?1:0;p.set(_t+he*j,J+z*et,P+he*ut).applyMatrix4(y),k&&(p.y=(he<0?Et:mt)+(z-.19)*et),l.push(p.x,p.y,p.z);let Ce=he<0?Yt:Se,fe=qt*(z?1.24:.46)*(t?1.22:1);A.push(fe*(v>.2?1.1:1)*(1-.58*Ce),fe*(1-.49*Ce),fe*.96*(1-.32*Ce)),h.push(Vt+(he>0?.247:.003),Lt+(z?.493:.007))}let me=k?0:Math.max(Math.abs(y.elements[4]),Math.abs(y.elements[6]));r=Math.max(r,W*.5+et*me)}N!==void 0&&(a=N)}function g(y,C,_){let E=_&&new Float32Array(_.pos.length/3);for(let I=0;I<f.length;I+=3){if(f[I+1]!==y)continue;let v=f[I],B=f[I+2],M=l[v+7]-l[v+1];if(_){let{pos:S,columns:b,begin:w}=_,D=(l[v]+l[v+3])*.5,L=(l[v+2]+l[v+5])*.5,N=.62+Math.min(1.18,M)*.94,F=(B-w)/2,G=Math.min(.56,.68*M);for(let k=F-1;k<=F+1;k++)if(!(k<=0||(k+1)*b>=E.length))for(let P=k*b;P<(k+1)*b;P++){let K=S[3*P]-D,q=S[3*P+2]-L,it=1-(K*K+q*q)/(N*N);it>0&&(E[P]=Math.max(E[P],G*it*it))}}for(let S=v;S<=v+3;S+=3){let b=C(B,l[S],l[S+2]);b!=null&&(l[S+1]=b-.18*M,l[S+7]=b+.82*M)}}if(_)for(let I=0;I<E.length;I++)_.colors[I*3]*=1-E[I],_.colors[I*3+1]*=1-.89*E[I],_.colors[I*3+2]*=1-.77*E[I]}function d(y){l.length&&(o??=yI(r,i)).add(y)}function x(y,C){if(!l.length)return;u.push(l.length);let _=new Uint16Array(l.length/12),E=0,I=0;for(let D=0;D<=l.length;D+=12){for(;u[I]===D;)u[I++]=E*6;D<l.length&&!o?.blocked(l,D)&&(_[E++]=D/12)}if(!E)return;let v=new Uint16Array(E*6),B=new Float32Array(E*12),M=new Float32Array(E*12),S=new Float32Array(E*8);for(let D=0;D<E;D++){let L=_[D];for(let G=0;G<12;G++)B[D*12+G]=l[L*12+G],M[D*12+G]=A[L*12+G];for(let G=0;G<8;G++)S[D*8+G]=h[L*8+G];let N=D*6,F=D*4;v[N]=F,v[N+1]=v[N+4]=F+1,v[N+2]=v[N+3]=F+2,v[N+5]=F+3}let b=new Ft;b.setAttribute("position",new Gt(B,3)),b.setAttribute("color",new Gt(M,3)),b.setAttribute("uv",new Gt(S,2)),b.setIndex(new Gt(v,1));let w=new Xt(b,C);y.updatePlants=gS(w,u,n,t?40:66),y.add(w)}return{add:m,finish:x,groundRoots:g,excludeRock:d,mark:()=>u.push(l.length)}}function gS(n,t,e,i){return(s,r=!1)=>{let o=Math.max(0,Math.floor((s-e-(r?i:7))/2)),a=Math.min(t.length-1,Math.ceil((s-e+(r?7:i))/2));n.visible=a>o&&t[a]>t[o],n.visible&&n.geometry.setDrawRange(t[o],t[a]-t[o])}}var MI=new Te({side:Ae,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});MI.onBeforeCompile=n=>{n.uniforms.weather=We,n.vertexShader=`varying vec2 panel;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=uv;`),n.fragmentShader=`uniform float weather; varying vec2 panel;
`+n.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float d=abs(mod(panel.x+2.,4.)-2.);
    float line=1.-smoothstep(.005,.018,d);
    float studs=length(vec2(d-.065,abs(panel.y-.658)-.072));
    float wear=sin(panel.y*127.+.34*sin(3.*panel.x))*sin(panel.x*19.);
    diffuseColor.rgb*=1.-.4*line+.056*wear-.41*(1.-smoothstep(.009,.019,studs));
    if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),smoothstep(.76,.81,panel.y));
    else if(weather>.5) diffuseColor.rgb*=.71;
  `)};var Sf=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function BI(){let n=[],t=[],e=[],i=[],s=new U;function r(a,c,l,A,h){for(let u=0;u<Sf.length;u++){let[f,p,m]=Sf[u],g=n.length/3;if(s.set((A+f)*a,p,0).applyMatrix4(l),n.push(s.x,s.y,s.z),t.push(m,m,m),e.push(c,p),h&&u){let d=g-Sf.length;i.push(d-1,d,g,g,g-1,d-1)}}}function o(a){if(!i.length)return;let c=new Ft;for(let[A,h,u]of[["position",n,3],["uv",e,2],["color",t,3]])c.setAttribute(A,new gt(h,u));c.setIndex(i),c.computeVertexNormals();let l=new Xt(c,MI);l.receiveShadow=!0,l.castShadow=!0,a.add(l)}return{add:r,finish:o}}var ve=(n,t,e)=>{let i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)};function FI(n,t,e,i){let s=t-n.glanceAt;if(!n.glanceYaw||s<0||s>1)return 0;let r=.69+n.id*7%9*.026,o=s/r;return n.glanceYaw*ve(o,0,.32)*(1-ve(o,.48,1))*(1-ve(Math.abs(e),.08,.29))*(1-.58*i)*(1-.35*(n.stand||0))}function LI(n){let t=n.feed;if(!t)return null;let e=t.delay||0,i=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(ve(i,0,.18),1-ve(i,.82,1)),r=Math.min(ve(i,.3,.47),1-ve(i,.53,.7)),o=Math.min(ve(i,0,.16),1-ve(i,.2,.37))+Math.min(ve(i,.63,.8),1-ve(i,.84,1)),a=t.drink?o*Rf(t.slot):0;return{u:i,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot,queuedBottle:n.nextFeed?.drink===!0}}var Rf=n=>n?1.47:1.69,ac=[[0,.61,.042,.229],[0,.558,-.128,-.85]],wf=new U,SI=new U,wI=new U,mS=new U,IS=[.119,1.22,.17,0];function NI(n,t,e,i,s,r,o=0,a=0,c,l=-.09){let A=(it,H,et,W)=>i("bidon",16777215,it,H,et,1,1,1,W),h=e+ +!!t?.queuedBottle;for(let it=0;it<h;it++)A(...ac[it]);if(!t)return;let{u,drink:f,reach:p,sip:m,slot:g}=t,d=Math.min(ve(u,.18,.44),1-ve(u,.56,.82)),x=ve(u,.54,.72),y=ve(d,0,.32),C=!f&&c?Lu(c,g,y):null,[_,E,I,v]=f?ac[g]:IS,B=v+(1.18-v)*d+.71*m,M=.065,S=M*(1-d),b=f?wf.set(_+.036,E+M*Math.cos(v),I+M*Math.sin(v)):C?wf.set(C.x+.012,C.y-.018,C.z):wf.set(_,E,I),w=l+.15*m,D=o+.075*Math.sin(a),L=-.075*Math.cos(a),N=s+.081+L*Math.cos(w)+.106*Math.sin(w),F=r-.122+L*Math.sin(w)-.106*Math.cos(w),G=.012+.012*d,k=.018+.014*d,P=f?SI.set(D+.036,N-.105*Math.cos(B),F-.105*Math.sin(B)):SI.set(D+G,N-k-.054*Math.cos(1.42),F-.054*Math.sin(1.42)),K=1-d,q=b.multiplyScalar(K*K*K).addScaledVector(wI.set(f?.33:.39,f?.86:1.01,f?-.17:.08),3*K*K*d).addScaledVector(wI.set(.32,1.04,r-.43),3*K*d*d).addScaledVector(P,d**3);if(n.lerp(q,p),n.x+=(f?.095:.14+(2-g)*.024)*4*p*(1-p),f||(n.y-=(2-g)*.021*4*p*(1-p)),f)u<.18||u>.82?A(_,E,I,v):A(n.x-.036,n.y-S*Math.cos(B),n.z-S*Math.sin(B),B);else if(C&&u<.82){let it=u<.18?C:mS.set(n.x-G,n.y+k,n.z),H=1-ve(u,.757,.82);Nu(i,it,d,x,D0(g,y)*H)}}var xS=new U(0,0,1),oc=new U,bI=new ye,TI=new ye,bf=new hn;function UI(n,t,e,i,s,r,o=!1){if(oc.subVectors(t,n).normalize(),o){let a=1-e;return bf.set(i*a+e*Math.atan2(-oc.y,oc.z),s*a+e*Math.asin(Math.max(-1,Math.min(1,oc.x))),r*a-e*Math.PI/2)}return bI.setFromUnitVectors(xS,oc),TI.setFromEuler(bf.set(i,s,r)).slerp(bI,e),bf.setFromQuaternion(TI)}function PI(n,t,e,i){if(i>=1.35)return;let s=e.x-t.x,r=Math.abs(s);if(r>=1.05||r<.35)return;let o=(1-ve(i,.25,1.35))*(1-ve(r,.68,1.05))*ve(r,.35,.58),a=s>0?1:0,c=2*t.id+a;n[c]=Math.max(n[c],o),n[2*e.id+1-a]=o}var CS=new U,yS=new U;function OI(n,t,e,i,s=0,r=0,o=0,a=0,c=0,l=0){let A=CS.subVectors(t,n),h=A.length();A.divideScalar(h||1);let u=ve(o,0,.42)*(1-ve(t.y,1.13,1.36)),f=-e*a,p=-e*c,m=(f*(f>0?.68:.32)+p*(p>0?.36:.12))*(1-r),g=l?.3*l*(1-Math.abs(a))*(1-r)*(1-s)*(1-o):0,d=yS.set(e*(.52-.42*s+1.25*r+.58*o+m-g),-1+.86*u,.86-1.35*s-.8*u);d.addScaledVector(A,-d.dot(A)).normalize();let x=.304,y=.315,C=(h*h+x*x-y*y)/(2*Math.max(.01,h));i.copy(n).addScaledVector(A,C).addScaledVector(d,Math.sqrt(Math.max(0,x*x-C*C)))}var ci=new U,Tf=new U,RI=new U,Po=new ye,DI=new ye,QI=new ye,Rs=new hn;function GI(n,t,e,i,s,r,o,a=QI){let c=ac[r],l=i*.135,A=ve(e,.19,.45),h=ve(e,.55,.7),u=ve(e,.7,.87),f;if(s)f=ve(e,0,.19)*(1-ve(e,.55,.86)),ci.set(l,1.19,.185).lerp(t,A),Po.identity().slerp(a,A);else if(f=ve(e,.16,.45)*(1-ve(e,.87,1)),ci.copy(t).lerp(Tf.set(i*.36,.96,.012),h),Po.copy(a),c){let[d,x,y,C]=c;DI.setFromEuler(Rs.set(C,0,0)),Po.slerp(DI,ve(e,.55,.8));let _=.14*(1-ve(e,.8,.87));ci.lerp(Tf.set(d,x+_*Math.cos(C),y+_*Math.sin(C)),ve(e,.7,.8))}else ci.lerp(Tf.set(l,1.19,.185),u),Po.slerp(QI,u);let p=c?.036:.023,m=c?s?-.046:.052+.013*h:s?-.033:.033,g=s?0:Math.PI*h;RI.set(-i*p*Math.cos(g),m,p*Math.sin(g)).applyQuaternion(Po),n.lerp(RI.add(ci),f),!(s?e<.19||e>=.5:e<.5)&&(Rs.setFromQuaternion(Po),c?o("bidon",16777215,ci.x,ci.y,ci.z,1,1,1,Rs.x,Rs.y,Rs.z):e<.87&&o("gelPacket",16777215,ci.x,ci.y,ci.z,1,1-ve(e,.81,.87),1,Rs.x,Rs.y,Rs.z))}function kI(n){return ve(n,.59,.78)*(1-ve(n,.87,1))}var HI=.449,VI=.439;function zA(){return{pedal:new U,ankle:new U,knee:new U,hip:new U,shoe:null,detached:new U,quad:0,calf:0,pitch:0}}var _S=new U,ES=new U,vS=new U;function KI(n,t,e,i,s=0,r=0,o=null,a=zA()){let c=n+(t>0?Math.PI:0),l=Math.cos(c),A=Math.sin(c),h=a.pedal.set(.095*t,.32+.169*l,.03-.169*A),f=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*A+.068*l+.062*A*l,p=-.055+(o?.ankleDrive??1)*(f+.055),m=t*(o?.footLoad||0);p+=.16*m*Math.max(0,m>0?-l:l);let g=o?.brakeBrace?o.brakeBrace*A*A*(.8+.2*A):0;p+=.17*g;let d=h;if(o?.support===t&&o.free>0){let{free:N,travel:F,rock:G}=o,k=4*N*(1-N),P=t*(.242+.012*(1-t)),K=(.038-P*Math.sin(G))/Math.cos(G);d=a.detached.set(P,K,-.066+Math.min(F,.21)),d.lerp(h,1-N),d.x+=t*.052*k,d.y+=.065*k,p+=(-.39-p)*N}let x=a.ankle.set(d.x,d.y+.063*Math.cos(p)-.065*Math.sin(p),d.z+.063*Math.sin(p)+.065*Math.cos(p)),y=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-i+t*(o?.hipZ??0)),C=_S.subVectors(y,x),_=C.length();C.normalize();let E=Math.max(0,-t*r)*Math.max(0,l),I=ES.set(t*(.045+.045*l+E),C.z,-C.y);I.addScaledVector(C,-I.dot(C)).normalize();let v=HI,B=VI,M=(_*_+B*B-v*v)/(2*_),S=Math.sqrt(Math.max(0,B*B-M*M)),b=a.knee.copy(x).addScaledVector(C,M);if(t*(b.x+S*I.x)<.087&&S>1e-6){let N=vS.set(t,0,0);N.addScaledVector(C,-N.dot(C)).normalize();let F=Math.min(1,(.087-t*b.x)/(S*Math.abs(N.x)));I.addScaledVector(N,-I.dot(N)).normalize().multiplyScalar(Math.sqrt(1-F*F)).addScaledVector(N,F)}b.addScaledVector(I,S);let w=o?.tension??0,D=Math.max(0,.866*A+.5*l),L=Math.max(0,.766*A-.643*l);return a.quad=w*D*D+.52*g,a.calf=w*L*L+.36*g,a.shoe=d,a.pitch=p,a}var zI=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function YI(n){let t=n?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(C=>zI[C]):zI.slice(),e=t.findIndex(([C])=>C===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let i=n?8:14,s=n?8:22,{geometry:r,position:o,normal:a,next:c,reset:l,finish:A}=IA(t.length,i,s,x);r.userData.bareBand={sides:i,rows:t.length,first:t.findIndex(C=>C[4]===2),last:t.findLastIndex(C=>C[4]===2)};let h=new Te({vertexColors:!0,shininess:15,specular:1513252}),u=new Xt(r,h);n||dA(u,t.length,i,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.renderOrder=-4;let f=[new Mt(2435128),null,null,new Mt(15658737)],p=Array.from({length:i},(C,_)=>[Math.sin(2*Math.PI*_/i),Math.cos(2*Math.PI*_/i)]),m=[-1,1].map(C=>{let _=new Float32Array(t.length*i);for(let[E,[I,,,,v]]of t.entries())for(let[B,[M,S]]of p.entries()){let b=Math.max(0,-C*M),w=Math.max(0,S),D=Math.exp(-(((I-1)/.105)**2)),L=Math.exp(-(((I-1.32)/.21)**2)),N=Math.exp(-(((I-.655)/.052)**2)),F=Math.exp(-(((I-1.56)/.048)**2)),G=v===0&&C*M>.55?1.52:1,k=v===2?.88-.3*D*w-.24*N-.15*F+L*(.29*w-.17*b)+.14*w*w:1;_[E*i+B]=G*k*(1-.36*b)*(I<.15?.72:1)*(I>1.93?.76:1)}return _}),g=[-1,1].map(C=>{let _=M=>t.map(([S,b,w,D])=>p.map(([L,N])=>{let F=C*L,G=Math.max(0,N),k=Math.max(0,-N),P=(_t,Et)=>Math.exp(-(((S-_t)/Et)**2)),K=P(1.36,.166)*Math.max(0,-F),q=P(1.275,.135)*Math.max(0,F),it=K+q,H=P(1.8,.123),et=P(.69,.184)*Math.max(0,-F),W=L*(b+.004*it+.003*et-.004*H*G+.003*P(1.94-.033*F,.05)),J=D+N*w+G*(.018*it-.005*P(1.32,.17)+.004*H*G)-k*(.005*et+.004*P(.99,.064)*k),V=S>1.06&&S<1.55?P(1.31-.036*F,.129):0,j=S>.15&&S<.94?P(.58-.07*F,.203):0,ut=L*(V*(.0027*G-.0012*k)+j*(.0027*k-.001*G)),ht=V*G*(.002+.005*it)-j*k*(.003+.002*et);return new U(W+M*ut,-.444*S,J+M*ht)})),E=_(0),I=_(1);function v(M,S,b){let w=M[Math.min(S+1,M.length-1)][b].clone().sub(M[Math.max(0,S-1)][b]),D=M[S][(b+1)%i].clone().sub(M[S][(b+i-1)%i]);return w.cross(D).normalize()}let B=new Float32Array(E.length*i*12);for(let M=0;M<E.length;M++)for(let S=0;S<i;S++){let b=E[M][S],w=v(E,M,S),D=v(I,M,S).sub(w),L=Math.max(0,.142-Math.abs(t[M][0]-1))**2/(4*.142)*(1-fn.smoothstep(b.z,-.025,.047)),N=M*i+S;B.set([b.x,b.z,w.x,w.y,w.z,L,I[M][S].x-b.x,I[M][S].z-b.z,D.x,D.y,D.z,m[C>0?1:0][N]],12*N)}return B}),d=t.map(([C])=>fn.smoothstep(C,.56,1.44));function x(C,_,E,I,v){let B=g[v>0?1:0];f[1]=ai(I),f[2]=ai(E);let M=11;for(let S of t){let b=f[S[4]];for(let w=0;w<i;w++,M+=12){let D=B[M];C.setXYZ(_++,D*b.r,D*b.g,D*b.b)}}}function y(C,_,E,I,v){let{hip:B,knee:M,ankle:S}=_,b=Math.atan2(M.z-B.z,B.y-M.y),w=Math.atan2(S.z-M.z,M.y-S.y),D=B.x+S.x-2*M.x,L=B.y+S.y-2*M.y,N=B.z+S.z-2*M.z,F=C.elements,G=g[E>0?1:0],k=(M.x-B.x)/HI,P=(S.x-M.x)/VI,K=F[0]*D+F[4]*L+F[8]*N,q=F[1]*D+F[5]*L+F[9]*N,it=F[2]*D+F[6]*L+F[10]*N,H=0,et=3*c(I,v,E),W=o.array,J=a.array;et||u.position.set(F[12],F[13],F[14]);let V=F[12]-u.position.x,j=F[13]-u.position.y,ut=F[14]-u.position.z;for(let ht=0;ht<t.length;ht++){let _t=t[ht][0],Et=_t<1?B:M,mt=_t<1?M:S,Vt=_t<1?_t:_t-1,Lt=Et.x+(mt.x-Et.x)*Vt,qt=Et.y+(mt.y-Et.y)*Vt,Yt=Et.z+(mt.z-Et.z)*Vt,Se=d[ht],Zt=b+(w-b)*Se,me=Math.sin(Zt),Jt=Math.cos(Zt),he=k+(P-k)*Se,z=Math.sqrt(Math.max(0,1-he*he)),Ce=F[4]*Jt-F[8]*me,fe=F[5]*Jt-F[9]*me,ae=F[6]*Jt-F[10]*me,xt=F[0]*z+Ce*he,ce=F[1]*z+fe*he,Pt=F[2]*z+ae*he,Ht=Ce*z-F[0]*he,Q=fe*z-F[1]*he,T=ae*z-F[2]*he,X=F[4]*me+F[8]*Jt,At=F[5]*me+F[9]*Jt,at=F[6]*me+F[10]*Jt,nt=F[0]*Lt+F[4]*qt+F[8]*Yt+V,ct=F[1]*Lt+F[5]*qt+F[9]*Yt+j,st=F[2]*Lt+F[6]*qt+F[10]*Yt+ut,rt=_t<1?_.quad:_.calf;for(let pt=0;pt<i;pt++,H+=12){let Ct=G[H]+rt*G[H+6],O=G[H+1]+rt*G[H+7],Z=G[H+2]+rt*G[H+8],lt=G[H+3]+rt*G[H+9],ft=G[H+4]+rt*G[H+10],It=G[H+5];W[et]=nt+xt*Ct+X*O+K*It,W[et+1]=ct+ce*Ct+At*O+q*It,W[et+2]=st+Pt*Ct+at*O+it*It,J[et]=xt*Z+Ht*lt+X*ft,J[et+1]=ce*Z+Q*lt+At*ft,J[et+2]=Pt*Z+T*lt+at*ft,et+=3}}}return{mesh:u,add:y,finish:A,reset:l,rivals:s/2-1}}function Ds(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ft;c.morphTargetsRelative=a;let l=0;for(let A=0;A<n.length;++A){let h=n[A],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,A),l+=p}}if(e){let A=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+A);A+=n[u].attributes.position.count}c.setIndex(h)}for(let A in r){let h=HA(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,h)}for(let A in o){let h=o[A][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let u=0;u<h;++u){let f=[];for(let m=0;m<o[A].length;++m)f.push(o[A][m][u]);let p=HA(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(p)}}}return c}function HA(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let A=n[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=A.isInterleavedBufferAttribute?Je:A.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new Gt(o,e,i),c=0;for(let l=0;l<n.length;++l){let A=n[l];if(A.isInterleavedBufferAttribute){let h=c/e;for(let u=0,f=A.count;u<f;u++)for(let p=0;p<e;p++){let m=A.getComponent(u,p);a.setComponent(u+h,p,m)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var MS=new Float64Array(1),PD=new Int32Array(MS.buffer);var Df=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],cc=1514277,VA=3290435,BS=16119023,Qf=10924734;function Ff(n,t=!1){let e=t||n,i=n&&t?[0,3,5,8,10,12,14,17].map(p=>Df[p]):e?[0,2,4,6,8,10,12,14,16,17].map(p=>Df[p]):Df,s=t&&n?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([p,m])=>[-p,m])),o=[],a=[],c=[],l=r.length;for(let[p,m,g,d]of i)for(let[x,[y,C]]of r.entries()){let _=o.length/3;o.push(y*m,g+(d-g)*C,p);let E=C<=.15?cc:C<.2||p>32&&p<117&&C>.85?VA:p>=128?cc:p>=117?Qf:BS;if(new Mt(E).multiplyScalar(C<.25?.68:1).toArray(a,_*3),_>=l){let I=x===l-1?_-l+1:_+1;c.push(_-l,_,I,I,I-l,_-l)}}for(let p=1;p<l-1;p++){let m=o.length/3-l;c.push(0,p,p+1,m,m+p+1,m+p)}let A=new Ft;A.setIndex(c),A.setAttribute("position",new gt(o,3)),A.setAttribute("color",new gt(a,3)),A.computeVertexNormals();let h=[A];function u(p,m,g,d,x){p.translate(g,d,x),p.deleteAttribute("uv");let y=[],C=new Mt(m);for(let _=0;_<p.attributes.position.count;_++)C.toArray(y,_*3);p.setAttribute("color",new gt(y,3)),h.push(p)}if(!t){u(new vn(44,7,45),VA,0,3,0),u(new vn(37,6,28),cc,0,8,99);for(let[g,d,x]of[[-34,73,51],[1,91,48]]){let y=new Kn([-1,-.74,0,.74,1].map(C=>new U(C*x,d+2-21*C*C,g)));u(new ri(y,n?4:8,3.4,5),Qf,0,0,0);for(let C of[-1,1]){let _=new bn(10,11,7,n?7:12).rotateZ(Math.PI/2);u(_,cc,C*(x-1),d-20,g),n||u(new bn(6,6,1,10).rotateZ(Math.PI/2),Qf,C*(x+2.5),d-20,g)}}let p=new Xt(A,null),m=new Da;m.ray.direction.set(0,-1,0),p.material={side:Tn};for(let g of[-1,1])if(u(new vn(6,8,41).rotateX(.41),cc,g*40,52,77),!n)for(let d=0;d<5;d++)for(let x=0;x<2;x++){let y=-92+d*7,C=g*(18+x*9);m.ray.origin.set(C,120,y);let _=m.intersectObject(p,!1)[0],E=new va(1.6,6);E.applyQuaternion(new ye().setFromUnitVectors(new U(0,0,1),_.face.normal)),u(E,VA,C,_.point.y+.45,y)}}let f=Ds(h);for(let p of h)p.dispose();return f.scale(.001,.001,.001)}var Lf=()=>new Te({vertexColors:!0,shininess:34,specular:2369072});function Nf(n,t){let e=[],i=[],s=[];function c(A,h,u=!1){let f=e.length/3;for(let[m,[g,d,x,y,C,_,E=0]]of A.entries()){let I=_===null?new Mt(0):new Mt(_),v=C*Math.cos(E),B=C*Math.sin(E);for(let M=0;M<h;M++){let S=2*Math.PI*M/h;if(e.push(n*(g+y*Math.cos(S)),d+v*Math.sin(S),x+B*Math.sin(S)),i.push(I.r,I.g,I.b),!m)continue;let b=f+m*h+M,w=f+m*h+(M+1)%h;s.push(b-h,w-h,b,b,w-h,w)}}let p=f+(A.length-1)*h;for(let m=1;m<h-1;m++)s.push(f,f+m+1,f+m),u||s.push(p,p+m,p+m+1)}c([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.01,.012,.038,.032,11581890],[.001,.01,.018,.035,.03,1053985]],t?6:8);for(let A=0;A<4;A++){let h=.033-A*.016,u=-.062+.002*A,f=-.037-.003*A;c([[h-.005,f,u+.005,.005,.005,null,-2.36],[h-.002,f+.006,u-.003,.007,.007,null,-2.04],[h,-.019,u,.0075,.008,null,-1.45],[h,-.004,u+.006,.008,.009,null,-.85],[h,.003,-.035,.008,.01,null]],t?4:5,!0)}c([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),n<0&&s.reverse();let l=new Ft;return l.setAttribute("position",new gt(e,3)),l.setAttribute("color",new gt(i,3)),l.setIndex(s),l.computeVertexNormals(),l}function WI(){let n=new Re({vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},n}var qI=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function JI(n,t){let e=n?t?16:24:36,i=new mn(1,1,e,qI.length-1),s=i.attributes.position,r=a=>Math.exp(-a*a);qI.forEach(([a,c,l,A],h)=>{for(let u=0;u<=e;u++){let f=2*u/e-1,p=Math.PI*f*(.41+.59*f*f),m=-Math.sin(p)*c,g=Math.cos(p),d=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),x=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),y=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),C=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(h*(e+1)+u,m,a,A-l*g-Math.max(0,g)*(d+x+y+C))}});let o=i.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return i.computeVertexNormals(),i.userData.region=1,i}function XI(n,t){let e=new Uint8Array(n.attributes.position.count),i=0;for(let r of t){let o=i+r.attributes.position.count;e.fill(r.userData.region||0,i,o),i=o}n.setAttribute("region",new Gt(e,1)),n.setAttribute("bib",new Ze(new Float32Array(160),1));let s=new Te({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var ZI=`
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
`;var YA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],KA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function jI(n,t,e){let i=new Ft;return i.setAttribute("position",new gt(n,3)),i.setAttribute("color",new gt(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function $I(n){let t=[],e=[],i=[],s=[],r=n?2:4;for(let a=0;a<7;a++)for(let c=0;c<YA.length;c++){let[l,A,h,u]=YA[c],f=KA[c],p=a===0?0:f,m=a===6?0:f;for(let g=-1;g<=r+1;g++){let d=g<0||g>r,x=Math.min(1,Math.max(0,g/r)),y=(a+p+x*(1-p-m))/7,C=(y-.5)*Math.PI,_=d?.013:g===0||g===r?.002:0,E=t.length/3;t.push(Math.sin(C)*(A-_),h+Math.cos(C)*(u-_),l-(d&&c>=5?.009:0));let I=d?.024:c===8?.18:g===0||g===r?.76:1;if(e.push(I,I,I),s.push(y,c/8),c&&g>=0){let v=E-r-3;i.push(v-1,E-1,E,v-1,E,v)}}}let o=jI(t,e,i);return o.setAttribute("uv",new gt(s,2)),o}function t1(n){let t=n?6:8,e=n?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],i=[],s=[],r=[],o=[];for(let A of e){let[h,u,f,p]=YA[A];for(let m=0;m<=t;m++){let g=m/t,d=Math.PI*(g-.5),x=i.length/3;i.push(u*Math.sin(d),f+p*Math.cos(d),h),o.push(g,A/8);let y=m===0||m===t?.38:1;s.push(y,y,y),A&&m&&r.push(x-t-2,x-1,x,x-t-2,x,x-t-1)}}let a=i.length/3;for(let A=0;A<e.length;A++){let[h,u,f]=YA[e[A]];for(let m of[-1,1])i.push(m*u,f,h),o.push(0,0),s.push(.025,.025,.025);let p=a+2*A;A&&r.push(p-2,p-1,p,p,p-1,p+1)}let c=(e.length-1)*(t+1);for(let A=1;A<t;A++)r.push(0,A,A+1,c,c+A+1,c+A);let l=jI(i,s,r);return l.setAttribute("uv",new gt(o,2)),l}function e1(){let t=new Uint8Array(262144);for(let i=0;i<256;i++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(i+.5)/256,a=r*7,c=Math.abs(a-3.5),l=o*8,A=Math.floor(l),h=KA[A]+(l-A)*(KA[A+1]-KA[A]),u=Math.abs(a-Math.round(a)),f=a>.5&&a<6.5&&u<h,p=1,m=0,g=0;(c>2.55&&o>.22+.17*(c-2.55)||c<.44&&o>.47+c*.32||c>1.6&&o>.68&&o<.76)&&(p=0,m=1),(c>2.55&&c<2.72&&o>.33&&o<.71||c<.41&&o>.73&&o<.76)&&(p=0,m=0,g=1);let d=f?.017:u<h+.048&&c<3?.54:1,x=4*(i*256+s);t[x]=Math.round(p*d*255),t[x+1]=Math.round(m*d*255),t[x+2]=Math.round(g*d*255),t[x+3]=255}let e=new Ne(t,256,256);return e.generateMipmaps=!0,e.minFilter=Ue,e.magFilter=de,e.needsUpdate=!0,e}function Uf(n,t,e,i){n.setAttribute("trim",new Ze(new Float32Array(480),3).setUsage(He));let s={vertexColors:!0,map:t,side:e?Ae:Tn},r=e&&!i?new qs({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Te({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function n1(n,t,e,i,s){n.leftGlove=Nf(-1,e),n.rightGlove=Nf(1,e),t.leftGlove=t.rightGlove=WI();let r=e?8:16,o=1579814,a=790297,c=4408404,l=12813145,A=new Te({vertexColors:!0,shininess:20,specular:2236970}),h=[];function u(x,y){let C=new Mt(y),_=new Float32Array(x.attributes.position.count*3);for(let E=0;E<_.length;E+=3)C.toArray(_,E);x.setAttribute("color",new Gt(_,3)),h.push(x)}function f(x,y=A){n[x]=Ds(h),t[x]=x==="head"||x==="packHead"?XI(n[x],h):y;for(let C of h)C.dispose();h.length=0}function p(x,y,C,_,E,I,v,B=0){u(new Mn(1,r,Math.max(5,r/2)).scale(E,I,v).rotateX(B).translate(y,C,_),x)}function m(x,y,C){u(new ri(new Kn(y.map(_=>new U(..._))),e?4:9,C,e?3:5),x)}function g(x,y){u(JI(x,e),y);let C=x?10:22,_=[.033,.026,.014,.005,-.017,-.024],E=new mn(1,1,C,_.length-1),I=[];for(let[v,B]of _.entries())for(let M=0;M<=C;M++){let S=2.82*(M/C-.5),b=Math.abs(Math.sin(S)),w=v>2?.016*Math.pow(b,4)+.014*Math.max(0,1-b*5):0;E.attributes.position.setXYZ(v*(C+1)+M,-.096*Math.sin(S),B+w,-.007-.116*Math.cos(S)+.05*B+4.8*B*B),I.push(0,v===0||v===_.length-1?0:1,0)}E.computeVertexNormals(),E.setAttribute("color",new gt(I,3)),E.userData.region=2,h.push(E)}g(!1,l),p(4139299,0,.015,.035,.092,.091,.085);for(let x of[-1,1]){let y=x*.087;p(l,y,-.021,.018,.016,.03,.019,-.2),m(o,[[y,.07,-.039],[y,-.022,-.009],[y*.77,-.071,.016],[y*.9,.069,.068]],.005),m(a,[[y*.77,-.071,.016],[y*.61,-.095,-.012],[y*.15,-.113,-.021]],.005),m(o,[[y,.019,-.065],[y*1.09,.019,-.026],[y*1.03,.005,.038]],.005)}p(a,0,.064,.012,.105,.086,.137,.18),p(o,0,.004,.115,.035,.015,.012),p(c,0,.004,.126,.015,.012,.005),f("head");{let x=(y,C,_,E,I,v,B)=>u(new Mn(1,e?6:8,e?4:5).scale(E,I,v).translate(y,C,_),B);g(!0,16777215),x(0,.006,.043,.09,.088,.077,4730935),x(0,.065,.015,.104,.083,.135,2368821),x(0,.005,.123,.03,.014,.009,6711420);for(let y of[-1,1]){let C=.087*y;x(C,-.024,.013,.013,.027,.018,15128008),h.at(-1).userData.region=3;for(let[_,E]of[[new U(C,.05,-.05),new U(C*.88,-.081,.005)],[new U(C*.88,-.081,.005),new U(C,.05,.075)]]){let I=new bn(.005,.005,_.distanceTo(E),4,1,!0);I.applyQuaternion(new ye().setFromUnitVectors(new U(0,1,0),E.clone().sub(_).normalize())),u(I.translate(..._.lerp(E,.5).toArray()),2434097)}}f("packHead")}n.helmet=t1(e),n.shell=$I(e);let d=e1();if(t.helmet=Uf(n.helmet,d,!1,e),t.shell=Uf(n.shell,d,!0,e),i){for(let x of[t.head,t.packHead])Xa(x,i,s,ZI);e||Xa(t.shell,i,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}n.shoe=Ff(e),t.shoe=Lf()}function i1(n,t,e,i,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],c=[],l=e?14:28;for(let p=0;p<r.length;p++){let[m,g,d,x]=r[p];for(let y=0;y<=l;y++){let C=y/l,_=(C-.5)*Math.PI*2,E=Math.sin(_),I=Math.cos(_),v=.014*Math.exp(-E*E*35)*Math.max(0,I),B=o.length/3;o.push(E*g,m,x+d*I-v),a.push(C,(m+.108)/.232),p&&y&&c.push(B-l-2,B-l-1,B-1,B-1,B-l-1,B)}}let A=new Ft;A.setAttribute("position",new gt(o,3)),A.setAttribute("uv",new gt(a,2)),A.setIndex(c),A.computeVertexNormals();let h=document.createElement("canvas"),u=e?256:512;h.width=4*u,h.height=6*u/4;let f=h.getContext("2d");i.forEach(([p,m,g],d)=>{f.save(),f.translate(d%4*u,Math.floor(d/4)*u/4),f.scale(u/1024,u/1024),f.beginPath(),f.rect(0,0,1024,256),f.clip(),f.fillStyle="#242739",f.fillRect(0,0,1024,256);for(let y of[-1,1]){f.beginPath(),f.moveTo(512+y*62,256),f.bezierCurveTo(512+y*145,164,512+y*87,70,512+y*78,0),f.lineTo(512+y*222,0),f.lineTo(512+y*230,256),f.closePath(),f.fillStyle="#32374c",f.fill(),f.strokeStyle="#151928",f.lineWidth=6,f.stroke(),f.lineWidth=1,f.strokeStyle="#53576a",f.stroke();let C=512+y*124;f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(C-21,112,42,8),f.fillStyle="#dae2e7",f.fillRect(C-13,125,26,4),f.beginPath(),f.moveTo(512+y*165,0),f.quadraticCurveTo(512+y*213,98,512+y*178,250),f.lineWidth=9,f.strokeStyle="#"+g.toString(16).padStart(6,"0"),f.stroke();let _=f.createRadialGradient(512+y*59,130,4,512+y*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),f.fillStyle=_,f.fillRect(300,0,424,256)}f.strokeStyle="#121626",f.lineWidth=3,f.beginPath(),f.moveTo(512,136),f.lineTo(512,256),f.stroke(),f.textAlign="center",f.fillStyle="#efeff4",f.font="italic 900 36px Arial",f.fillText(p,512,109,158),f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(470,115,84,4);let x=f.createLinearGradient(0,0,0,256);x.addColorStop(0,"#0a0f27bd"),x.addColorStop(.32,"#00000000"),x.addColorStop(.63,"#00000000"),x.addColorStop(.93,"#070916bc"),f.fillStyle=x,f.fillRect(0,0,1024,256),f.restore()}),t.bibPanel=s(A,new Te({shininess:13,specular:1513504}),h,4,6),e&&(t.bibPanel.map.anisotropy=1),n.bibPanel=A}function s1(n,t,e=!1){n.packShoe=Ff(e,!0),t.packShoe=Lf()}import{gears as SS,sprockets as wS}from"./gearing.js";var xr=Math.PI*2,Oo=.0127,lc=.057,Pf=50,o1=23,a1=Pf/o1,Of=n=>.039+wS.indexOf(n)*.00348,Gf=n=>n===50?lc:.048;function c1({front:n,rear:t}){let e=Gf(n),i=Of(t),s=[{x:e,y:.32,z:.03,r:n*Oo/xr},{x:i,y:.344,z:.51,r:t*Oo/xr},{x:i,y:0,z:.504,r:-11*Oo/xr},{x:i,y:0,z:0,r:12*Oo/xr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let c=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(c),s[3].z=s[2].z+.095*Math.sin(c),l1(!0,s).at(-1).distance<120*Oo?r=c:o=c}return s}var Go=c1({front:Pf,rear:o1}),kf=SS.map(c1);function l1(n,t=Go){let e=t.map(({y:r,z:o,r:a},c)=>{let l=t[(c+1)%t.length],A=l.y-r,h=l.z-o;return Math.atan2(h,A)-Math.acos((a-l.r)/Math.hypot(A,h))}),i=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:c}=t[r],l=e[(r+3)%4],A=Math.sign(c),h=A*((A*(e[r]-l)+xr)%xr),u=t[r].x??lc,f=Math.ceil(Math.abs(h)*(n?4:8));for(let p=0;p<=f;p++){let m=l+h*p/f,g=Math.cos(m),d=Math.sin(m),x=o+g*c,y=a+d*c;p?s+=Math.abs(h*c)/f:r&&(s+=Math.hypot(x-i.at(-1).y,y-i.at(-1).z,u-i.at(-1).x)),i.push({x:u,y:x,z:y,ny:g,nz:d,distance:s,wheel:r})}}return s+=Math.hypot(i[0].y-i.at(-1).y,i[0].z-i.at(-1).z,i[0].x-i.at(-1).x),i.push({...i[0],distance:s}),i}function bS(){let n=new Uint8Array(4096);for(let e=0;e<16;e++)for(let i=0;i<64;i++){let s=((i+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:i<32?182:145;n.set([a,a+2,a+5,255],(e*64+i)*4)}let t=new Ne(n,64,16);return t.colorSpace=xe,t.wrapS=ze,t.magFilter=de,t.minFilter=Ue,t.generateMipmaps=!0,t.needsUpdate=!0,t}function A1(n,t,e){n.driveChain=r1(e,Go);let i=kf.map(s=>r1(e,s));n.driveChain.userData.select=s=>i[s]??n.driveChain,t.driveChain=new Te({map:bS(),shininess:42,specular:3685698})}function r1(n,t){let e=l1(n,t),i=e.at(-1).distance,s=Math.round(i/(Oo*2)),r=[],o=[],a=[],c=[],l=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:h,y:u,z:f,ny:p,nz:m,distance:g}of e)for(let d=0;d<4;d++){let x=l[d],y=l[(d+1)%4],C=(x[0]+y[0])*.5,_=(x[1]+y[1])*.5,E=r.length/3;for(let[I,v]of[x,y])r.push(h+I*.0031,u+p*v*.0042,f+m*v*.0042),o.push(C,_*p,_*m),a.push(g*s/i,v*.5+.5);E>=8&&c.push(E-8,E-7,E,E,E-7,E+1)}let A=new Ft;return A.setAttribute("position",new gt(r,3)),A.setAttribute("normal",new gt(o,3)),A.setAttribute("uv",new gt(a,2)),A.setIndex(c),A}function h1(n){let t=n*Pf/(2*xr);return t-Math.floor(t)}import{saddleRise as Ac,carbonTyre as u1}from"./bike-fit.js";import{saddleRise as TS}from"./bike-fit.js";var zf=[[28,8,945,6,0,0],[36,18,946,11,0,0],[64,21,948,13,1,0],[114,22,950,14,3,0],[155,27,951,15,5,0],[187,40,952,16,7,0],[220,63,953,17,8,0],[244,73,954,16,9,0],[263,75,955,15,10,4],[282,70,958,13,10,10],[292,60,959,9,9,15],[296,49,959,5,7,16]];function WA(n,t=!1){let e=t?n?4:6:n?8:20,i=[],s=[],r=[],o=t?n?[1,7,11]:[1,4,7,11]:n?[0,1,3,4,6,8,10,11]:zf.keys(),a=0;for(let l of o){let[A,h,u,f,p,m]=zf[l];for(let g=0;g<e;g++){let d=2*Math.PI*g/e,x=Math.cos(d),y=Math.sin(d),C=p*Math.max(0,1-4*x*x),_=4*x*x*(1-x*x);if(i.push(h*x/1e3,TS+(u+f*y-C)/1e3,(A+m*_)/1e3),s.push(g/e,l/(zf.length-1)),a){let E=(a-1)*e+g,I=(a-1)*e+(g+1)%e;r.push(E,I,E+e,I,I+e,E+e)}}a++}for(let l of[0,a-1]){let A=l*e;for(let h=0;h<e/2;h++){let u=A+h,f=u+1,p=A+(e-h)%e,m=A+e-h-1;u!==p&&r.push(u,l?f:p,l?p:f),f!==m&&r.push(p,l?f:m,l?m:f)}}let c=new Ft;return c.setAttribute("position",new gt(i,3)),c.setAttribute("uv",new gt(s,2)),c.setIndex(r),c.computeVertexNormals(),c}import{sprockets as RS,wheelRadius as DS}from"./gearing.js";function qA(n){let t=new U(0,1,0),e=new U,i=new U,s=new ye,r={parts:[],frontParts:[],rotating:!1,paint:o,tube:a};function o(c,l){c.userData.tint=l,(r.rotating?r.frontParts:r.parts).push(c)}function a(c,l,A,h,u=A,f=n,p=!1){e.fromArray(l).sub(i.fromArray(c)),i.addScaledVector(e,.5);let m=new bn(u,A,e.length(),f,1,!p);m.applyQuaternion(s.setFromUnitVectors(t,e.normalize())),o(m.translate(i.x,i.y,i.z),h)}return r}function JA(n,t){let e=Ds(n),i=e.attributes.position.count,s=new Float32Array(i*3),r=t==null?null:new Uint8Array(i),o=new Mt,a=0;for(let c of n){let l=a+c.attributes.position.count,A=c.userData.tint;r&&A===t&&r.fill(1,a,l),o.set(A);for(let h=a;h<l;h++)o.toArray(s,h*3);a=l,c.dispose()}return n.length=0,e.setAttribute("color",new Gt(s,3)),r&&e.setAttribute("teamPaint",new Gt(r,1)),e}function f1(n,t,e){let i=U,s=Math.PI,r=2*s,o=1382691,a=3290691,c=1053207,l=15987695,A=9804450,h=16763909,u=e?6:12,f=e?24:48,p=qA(u),{parts:m,frontParts:g,paint:d,tube:x}=p,y=e?new Te({vertexColors:!0,shininess:50}):new qs({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Te({vertexColors:!0,shininess:21,specular:3684410});function _(W,J=C,V=m){let j=W==="carbonFork"||W==="carbonFrame"||W==="carbonWheel";n[W]=JA(V,j?h:null),t[W]=J}function E(W,J,V,j,ut=f){x([W-V/2,0,0],[W+V/2,0,0],J,j,J,ut,!0)}function I(W,J,V,j=10){let ut=new Kn(W.map(ht=>new i(...ht)));d(new ri(ut,e?Math.ceil(j*.65):j,J,u),V)}function v(W,J,V,j,ut,ht,_t,Et=0){d(new Mn(1,u+2,e?5:8).scale(j,ut,ht).rotateX(Et).translate(W,J,V),_t)}let B=[0,.32,.03],M=[0,.795,.147],S=[0,.712,-.442],b=[0,.868,-.395];x(B,M,.035,h,.022),x(M,[0,.93+Ac,.185],.017,o,.014),x(B,S,.039,h,.031),x(S,b,.03,o,.024),x(M,b,.019,o,.025),p.rotating=!0,x(b,[0,.91,-.382],.018,a),x([0,.91,-.382],[0,.93,-.528],.021,a,.016),x([-.185,.93,-.528],[.185,.93,-.528],.015,a),p.rotating=!1,x([-.065,.32,.03],[.065,.32,.03],.036,o,.036,u,!0);for(let W of[-1,1]){let J=[W*.074,.344,.51],V=[W*.045,.344,-.51],j=W*.207;x(J,[W*.019,.728,.132],.009,h,.014),x(J,[W*.039,.32,.03],.01,o,.019),p.rotating=!0,x(V,[W*.02,.712,-.442],.012,h,.021),p.rotating=!1,x([W*.019,.728,.132],M,.014,h,.017),x([W*.055,.344,.51],[W*.074,.344,.51],.015,A,.011,u,!0),p.rotating=!0,I([[W*.164,.93,-.528],[j,.93,-.557],[j,.914,-.607],[j,.84,-.612],[j,.789,-.535],[j,.785,-.438]],.015,c,15),x([j,.898,-.59],[j,.96,-.617],.021,a,.014),v(j,.952,-.613,.017,.016,.018,c),v(j,.917,-.602,.021,.023,.031,a,.3),x([j,.785,-.442],[j,.785,-.436],.015,a,.015,u,!0),x([j,.916,-.618],[j,.812,-.637],.009,A,.005),e||I([[j,.923,-.56],[W*.149,.86,-.54],[W*.072,.829,-.34],[0,.755,-.415]],.002,c),p.rotating=!1;let ut=[W*.021,.92+Ac,.185];x(ut,[W*.014,.945+Ac,.101],.0035,A,.0035,6),x(ut,[W*.042,.948+Ac,.267],.0035,A,.0035,6)}let w=.92+Ac;x([-.025,w,.185],[.025,w,.185],.01,a,.01,e?5:8,!0),d(WA(e),o);for(let[,W,J,V]of ac){let j=Math.cos(V),ut=Math.sin(V),ht=Math.sign(V),_t=(mt,Vt,Lt=0)=>[Lt,W+mt*j-ht*Vt*ut,J+mt*ut+ht*Vt*j],Et=(mt,Vt,Lt=.004,qt=a)=>x(mt,Vt,Lt,qt,Lt,e?4:6);Et(_t(-.135,.044),_t(.005,.044),.006),Et(_t(-.136,.044),_t(-.136,-.012));for(let mt of[-.105,-.041])Et(_t(mt,.04),_t(mt,.068),.006,A);for(let mt of[-1,1]){let Vt=_t(-.116,0,mt*.041),Lt=_t(-.012,0,mt*.041);Et(_t(-.127,.044),Vt),Et(Vt,Lt),Et(Lt,_t(.002,.044))}}let D=[.085,.302,.535];x([.078,.344,.51],D,.009,a,.013),x([.076,.344,.51],[.087,.344,.51],.011,A,.011,u,!0);for(let[W,J,V]of[[-.51,.18,-.04],[.51,-.79,-.066]]){p.rotating=W<0;let j=.344+.072*Math.cos(J),ut=W+.072*Math.sin(J),ht=(V-.034)/2;d(new vn(.028+Math.abs(V+.034),.026,.053).rotateX(J).translate(ht,j,ut),o),e||d(new vn(.004,.012,.032).rotateX(J).translate(V-.014,j,ut),A)}p.rotating=!1;let L=m.reduce((W,J)=>W+J.attributes.position.count,0);function N(W){let J=W[2].x??.057,V=[J+.016,W[2].y,W[2].z];for(let j of[-.011,.011])x([D[0],D[1],D[2]+j],[V[0],V[1],V[2]+j],.007,o);x([J+.008,W[2].y,W[2].z],V,.014,a,.017,u,!0);for(let j of[-1,1]){let ut=J+j*.007;x([ut,W[2].y,W[2].z],[ut,W[3].y,W[3].z],.006,a,.005)}for(let{y:j,z:ut,r:ht}of W.slice(2)){let _t=Math.abs(ht)-.003;x([J-.002,j,ut],[J+.002,j,ut],_t,c,_t,e?10:18,!0),x([J-.009,j,ut],[J+.009,j,ut],.007,A,.007,u,!0),x([J+.009,j,ut],[J+.011,j,ut],.004,c,.004,6,!0)}}N(Go),_("carbonFrame",y);let F=n.carbonFrame,G=["position","normal"],k=G.map(W=>F.attributes[W].array.slice(L*3)),P=kf.map(W=>{N(W);let J=G.map(V=>HA(m.map(j=>j.attributes[V])).array);for(let V of m)V.dispose();return m.length=0,J}),K;F.userData.setGear=W=>{if(K===W)return;K=W;let J=P[W]??k;for(let V=0;V<G.length;V++){let j=F.attributes[G[V]];j.array.set(J[V],L*3),j.clearUpdateRanges(),j.addUpdateRange(L*3,J[V].length),j.needsUpdate=!0}},A1(n,t,e),ng(n,t,L,P,k),_("carbonFork",t.rivalFrame,g);let q=W=>[0,W,0];x(q(-.134),q(.035),.037,l,.038,u,!0),x(q(-.102),q(-.045),.039,o),x(q(.014),q(.036),.039,h),x(q(.035),q(.067),.038,l,.029),x(q(.067),q(.085),.029,o,.016,u,!0),x(q(.085),q(.105),.009,h,.01,u,!0),_("bidon"),d(new Ws(DS-u1,u1,e?5:8,f).rotateY(s/2),c);let it=new Ys([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([W,J])=>new Rt(W,J)),f).rotateZ(s/2);d(it,a),E(0,.015,.085,A,u);for(let W of[-1,1]){let j=function(ut,ht){if(W>0){let _t=ut.index.array;for(let Et=0;Et<_t.length;Et+=3)[_t[Et],_t[Et+1]]=[_t[Et+1],_t[Et]];ut.computeVertexNormals()}d(ut,ht)},J=-.034+W*9e-4,V=(ut,ht,_t,Et=0,mt=r)=>new yi(ut,ht,_t,1,Et,mt).rotateY(-s/2).translate(J,0,0);j(V(.063,.08,e?18:36),11383477),j(V(.013,.027,e?12:24),a);for(let ut=0;ut<6;ut++){let ht=r*ut/6;j(V(.026,.064,3,ht,.17),5856868)}}for(let W=0;W<3;W++)for(let J of[-1,1]){let V=r*W/3;d(new yi(.296,.307,e?4:8,1,V,.39).rotateY(J*s/2).translate(J*.012,0,0),l),d(new yi(.296,.307,3,1,V+.42,.105).rotateY(J*s/2).translate(J*.012,0,0),h)}let H=m[0].index.count;_("carbonWheel",$a(C)),n.carbonWheel.userData.shadowIndices=H;for(let[W,J]of RS.entries())E(Of(J),J*.0127/r-.0016,.0016,W%2?A:7830918,e?10:20);E(.056,.016,.038,o,u);for(let W=0;W<5;W++){let J=r*W/5;x([.074,.013*Math.cos(J),.013*Math.sin(J)],[.076,.013*Math.cos(J),.013*Math.sin(J)],.003,A,.003,5,!0)}_("cassette");function et(W,J,V,j){for(let ut of[-1,1])d(new yi(W,J,f).rotateY(ut*s/2).translate(V+ut*.002,0,0),j);x([V-.002,0,0],[V+.002,0,0],J,j,J,f)}et(.073,.096,lc,c),et(.096,.1,lc,A),et(.056,.067,Gf(34),a),E(.06,.037,.022,a,u);for(let W=0;W<5;W++){let J=r*W/5,V=(j,ut)=>[j,ut*Math.cos(J),ut*Math.sin(J)];x(V(.063,.025),V(.06,.081),.014,a,.009),x(V(.051,.078),V(.07,.078),.004,A,.004,6,!0)}for(let W of[-1,1])x([W*.077,0,0],[W*.078,W*.169,0],.018,o,.012),x([W*.078,W*.169,0],[W*.114,W*.169,0],.007,A);_("crankset")}import{wheelRadius as Cr}from"./gearing.js";import{saddleRise as d1,raceTyre as Hf}from"./bike-fit.js";function QS(n){let t=[],e=[],i=[];for(let r=0;r<n;r++){let o=r*2*Math.PI/n,a=-Math.cos(o),c=-Math.sin(o),l=(r+1)%n;for(let A=0;A<3;A++){let h=A-1,u=Cr-(h?.042:0);t.push(h*Hf,u*a,u*c),h?e.push(h,0,0):e.push(0,a,c);let f=(A+1)%3,p=r*3,m=l*3;i.push(p+A,m+A,p+f,p+f,m+A,m+f)}}let s=new Ft;return s.setAttribute("position",new gt(t,3)),s.setAttribute("normal",new gt(e,3)),s.setIndex(i),s}function p1(n,t,e){let a=new Te({vertexColors:!0,shininess:39,specular:5133148}),c=qA(e?4:6),{parts:l,frontParts:A,paint:h,tube:u}=c;function f(w,D,L=l){for(let N of L)N.deleteAttribute("uv");n[w]=JA(L,D?16777215:null),t[w]=D?$a(D):a}let p=e?3:6,m=[0,.32,.03],g=[0,.79,.15],d=[0,.86,-.39],x=[0,.945,-.533];for(let w of[-1,1]){let D=[w*.062,.344,.51],L=[w*.046,.344,-.51];if(u(D,g,.009,16777215,.015,p),u(D,m,.012,2106411,.023,p),c.rotating=!0,u(L,d,.011,16777215,.024),u(x,[w*.208,.945,-.533],.017,1315606),!e){let N=w*.208,F=new Kn([new U(N,.945,-.533),new U(N,.922,-.603),new U(N,.85,-.613),new U(N,.795,-.54),new U(N,.79,-.435)]);h(new ri(F,7,.015,4),1315606),u([N,.911,-.599],[N,.962,-.62],.022,2106411,.014,5),u([N,.923,-.617],[N,.825,-.641],.008,8949396,.004,4)}c.rotating=!1}u(m,g,.033,16777215,.024,p),u(g,[0,.952+d1,.19],.018,2106411,.018,p),u(g,d,.02,2106411,.026,p),c.rotating=!0,u(d,x,.018,2106411),c.rotating=!1,f("raceFork",a,A),h(WA(e,!0),1315606),u(m,d,.039,16777215,.029,p),u([-.077,.32,.03],[.077,.32,.03],.022,2106411,.022,p);let[y,C,,_]=Go;u([y.x-.005,y.y,y.z],[y.x+.005,y.y,y.z],y.r,2106411,y.r,e?8:20),u([.039,C.y,C.z],[.065,C.y,C.z],.06,8949396,.022,e?6:14);let E=l.reduce((w,D)=>w+D.index.count,0),I=[C.x,C.y+C.r,C.z],v=[C.x,_.y-_.r,_.z],B=e?.005:.004;u([y.x,y.y+y.r,y.z],I,B,8949396,B,p),u([y.x,y.y-y.r,y.z],v,B,8949396,B,p),u(v,[C.x,C.y,C.z],.012,2106411,.014,p),f("frameset",a),n.frameset.userData.shadowIndices=E;let M=QS(e?10:12);for(let w of[-.51,.51]){h(M.clone().translate(0,Cr,w),1315606);let D=w<0?.046:.062;u([-D,Cr,w],[D,Cr,w],.017,8949396,.017,3)}for(let w of[-1,1]){let D=[w*.062,Cr,.51];u(D,[w*.014,g[1],g[2]],.01,16777215,.014,3),u(D,[w*.024,m[1],m[2]],.012,2106411,.017,3),u([w*.046,Cr,-.51],[w*.021,d[1],d[2]],.011,16777215,.018,3)}for(let[w,D,L,N=2106411]of[[g,d,.023],[g,m,.025,16777215],[m,d,.031,16777215],[g,[0,.95+d1,.19],.02],[d,x,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])u(w,D,L,N,L,3);f("bunchFrame",new Re({vertexColors:!0}));let S=e?16:28;h(new Ws(Cr-Hf,Hf,e?4:6,S).rotateY(Math.PI/2),1315606);let b=l[0].index.count;if(!e)for(let w of[-1,1]){u([w*.008,0,0],[w*.013,0,0],.278,3356483,.316,S);let D=l.at(-1),L=D.index.array;for(let N=0;N<L.length;N+=3){let F=L[N];L[N]=L[N+1],L[N+1]=F}D.computeVertexNormals()}u([-.05,0,0],[.05,0,0],.017,8949396),f("raceWheel"),n.raceWheel.userData.shadowIndices=b,n.distantBall=new Mn(1,e?5:6,e?3:4)}function XA(n,t,e,i){return new Qe({side:Tn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:n},stoneMap:{value:i?.map},surfaceMap:{value:e?.map},weather:We},defines:e?{NEAR_GROUND:1}:{},vertexShader:kA+(e?"":fm)+`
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
    float density=weather<.5?.000106:${GA};
    float mist=terrainMist(distanceToEye*density,weather);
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
  }`,fragmentShader:OA+(e?LA:"")+PA+(e?So+_A+EA:"")+`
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
      c=mix(groundCover(surfaceMap,stoneMap,detail,local*vec3(.72,.84,.67),stone,slope.x,slope.w),c,tint.z);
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
    gl_FragColor=vec4(mix(ground,weather>.5?${rc}:mix(vec3(.61,.72,.85),vec3(.88,.89,.89),smoothstep(.19,.74,tint.g)),tint.g),1.);
  }`})}import{firstAtOrBehind as FS}from"./field-order.js";var ts=256,li=512,g1=4,LS=48;function m1(){let n={value:null},t={value:0},e,i,s,r,o,a,c,l=0,A,h,u,f,p=!1;function m(y,C,_){h.min.x=Math.min(h.min.x,C),h.max.x=Math.max(h.max.x,_),h.min.y=Math.min(h.min.y,y),h.max.y=Math.max(h.max.y,y+1)}function g(y){if(!e)return;let C=n.value;if(p)C.needsUpdate=!0,y.initTexture(C),p=!1;else if(!h.isEmpty())y.copyTextureToTexture(A,C,h,h.min);else return;h.makeEmpty()}function d(){r=new Uint8Array(ts*li),o=new Float64Array(176),a=new Float32Array(176),c=new Uint32Array(176),u=new Uint16Array(li),f=new Uint16Array(li),h=new Qa,A=new Ne(r,ts,li,Ke);let y=new Ne(r,ts,li,Ke);y.wrapT=ze,y.magFilter=y.minFilter=de,n.value=y}function x(y,C=y.group){if(y.weather!==2){e=null;return}r||d();let _=Math.floor((y.p.s-LS)*g1),E=e!==y||y.time<i||_<s||_>=s+li;if(!E&&y.time===i&&_===s)return;if(E)p=!0,r.fill(0),u.fill(ts),f.fill(0),c.fill(0),l=1;else for(let b=s;b<_;b++){let w=b&li-1,D=u[w],L=f[w];if(D>=L)continue;let N=w*ts;r.fill(0,N+D,N+L),m(w,D,L),u[w]=ts,f[w]=0}s=_,t.value=y.p.s,e=y,i=y.time,l++;let I=t.value-50,v=t.value+84,B=!E&&y.maxAdvance!=null,M=B?FS(C,v):0,S=B?I-y.maxAdvance-.001:-1/0;for(let b=M;b<C.length;b++){let w=C[b];if(w.previous<S)break;if(w.s<I||w.s>v)continue;let D=w.id,L=Math.max(-.26,Math.min(.26,Math.atan2(w.crossSpeed||0,Math.max(3,w.v)))),N=(w.s-.51*Math.cos(L))*g1-.5,F=(w.x-.51*Math.sin(L))*32+ts/2-.5,G=c[D]===l-1?o[D]:NaN,k=a[D];if(c[D]=l,o[D]=N,a[D]=F,!(N>G)||G>=_+li||N<_||N-G>li)continue;let P=Math.min(Math.floor(N),_+li-1);for(let K=Math.max(_,Math.floor(G)+1);K<=P;K++){let q=k+(F-k)*((K-G)/(N-G)),it=K&li-1,H=it*ts,et=Math.max(0,Math.ceil(q-1.6)),W=Math.min(ts,Math.floor(q+1.6)+1);if(!(et>=W)){for(let J=et;J<W;J++){let V=(J-q)/1.6,j=H+J;r[j]=Math.min(255,r[j]+Math.round((1-V*V)*137))}u[it]=Math.min(u[it],et),f[it]=Math.max(f[it],W),m(it,et,W)}}}}return{texture:n,focus:t,update:x,flush:g}}import{at as Vf,direction as NS}from"./race.js";var Qs=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,775],hc=Qs.length-1,Kf=Qs[hc],US=new U(Vf(Kf,0),Vf(Kf)+2,Vf(Kf,1)),PS=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,0],I1=Qs.map((n,t)=>NS(n)+PS[t]*Math.PI/180),C1=900,ko=[...Qs.slice(0,hc),420,C1];function y1(n){return n<0||n>=C1}function x1(n){if(y1(n))return-1;let t=0;for(;ko[t+1]<=n;)t++;return t}function OS(n){let t=new Map;function e(i){for(let[s,r]of t)i>=0&&s>=i&&s<i+3||(r.controller.abort(),r.texture&&ic(r.texture),t.delete(s));if(!(i<0)){for(let s=i;s<Math.min(i+3,Qs.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=n(Qs[s],r.controller.signal).then(o=>{t.get(s)!==r?ic(o):r.texture=o}).catch(()=>{})}return t.get(i)?.ready}}return{move:e,get:i=>t.get(i)?.texture,count:()=>t.size}}function _1(n,t,e){let i=OS(async(A,h)=>{let u=await QA("d618/"+A+".webp",t,h,1280,736),f=new Ye(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=de,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},axis:{value:new Rt},travel:{value:new Rt},offset:{value:new U},progress:{value:0},ridge:{value:!1},entering:{value:!1}},r=new Xt(new Mn(450,32,18),new Qe({side:en,uniforms:s,depthWrite:!1,depthTest:!1,blending:co,blendSrc:La,blendDst:Na,vertexShader:`
 varying vec3 v, valleyRay;
 uniform vec3 offset;
 void main(){
   v=position;
   // Intersect a fixed sphere centred on the survey camera. Work in
   // units of the ridge radius so the calculation stays well conditioned.
   vec3 ray=normalize(position);
   float d=dot(ray,offset);
   valleyRay=offset+ray*(sqrt(max(0.,1.-dot(offset,offset)+d*d))-d);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec3 v,valleyRay;uniform sampler2D first,second;uniform float blend,progress;uniform vec2 axis,travel;
 uniform bool ridge,entering;
 vec4 valleyPhoto(sampler2D photo,float heading){
   vec3 p=normalize(valleyRay);
   float x=atan(p.x,-p.z)+heading;
   float y=asin(p.y)+.10;
   vec2 uv=vec2(.5,.60869565)+vec2(x/2.792527,-y/1.605703);
   float edge=min(min(uv.x,1.-uv.x),uv.y);
   float mask=smoothstep(.0,.045,edge);
   // Keep the photographic road below the 3D horizon. Lower the join
   // on the open forest side, where the bank falls away behind the rail.
   float forest=1.-smoothstep(-.30,-.10,x);
   mask*=1.-smoothstep(.54+.064*forest,.565+.083*forest,uv.y);
   // Clear the cliff first as the cutting ends, then the distant valley
   // behind the avenue of trees. Avoid two translucent skylines.
   float exitAt=mix(875.,828.,smoothstep(-.46,.38,x));
   mask*=1.-smoothstep(exitAt-25.,exitAt+25.,progress);
   return vec4(texture2D(photo,uv).rgb,mask);
 }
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
 if(ray.y<=-.24) discard;
 if(ridge){
   gl_FragColor=valleyPhoto(first,axis.x);
   return;
 }
 if(!entering && ray.y<=-.115) discard;
 vec2 angles=vec2(atan(ray.x,-ray.z),asin(ray.y)+.053);
 float ground=1.-smoothstep(.02,.44,angles.y);
 vec4 col=samplePhoto(first,angles,ground,axis.x,travel.x);
 if(entering) {
   col.a*=smoothstep(-.115,-.022,ray.y);
   gl_FragColor=mix(col,valleyPhoto(second,axis.y),blend);
   return;
 }
 if(blend>0.) {
   col=mix(col,samplePhoto(second,angles,ground,axis.y,travel.y),blend);
 }
 gl_FragColor=vec4(col.rgb,col.a*smoothstep(-.115,-.022,ray.y));
 }`}));r.renderOrder=-5;let o=new zn;o.renderOrder=-5,o.add(r),n.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let c=x1(e);a.hidden=!0,r.visible=!1;let l=(A,h,u=!1)=>{if(c<0&&y1(A))return!1;(c<0||A<ko[c]||A>=ko[c+1])&&(c=x1(A),i.move(c));let f=i.get(c),p=i.get(c+1),m=!u&&c>=0&&!!(f||p);if(m!==r.visible&&(r.visible=m,a.hidden=!m),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(h.position),r.updateMatrixWorld();let g=f&&p?fn.smoothstep((A-ko[c])/(ko[c+1]-ko[c]),.28,.72):0,d=!f||g===1,x=d?c+1:c;s.first.value=d?p:f,s.second.value=p||null,s.blend.value=d?0:g;let y=p?c+1:x;return s.axis.value.set(I1[x],I1[y]),s.travel.value.set(A-Qs[x],A-Qs[y]),s.ridge.value=x===hc,s.entering.value=y===hc&&s.blend.value>0,y===hc&&(s.offset.value.subVectors(h.position,US).multiplyScalar(1/1050),s.progress.value=A),A<817};return l.ready=i.move(c),l}var ZA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=i,this.workers[s].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var yr=class{constructor(t,e,i,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,s)}},UQ=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function E1(n){return new TextDecoder().decode(n)}function v1(n){let t=new Uint8Array(n.buffer,n.byteOffset,Bn.length);if(t[0]!==Bn[0]||t[1]!==Bn[1]||t[2]!==Bn[2]||t[3]!==Bn[3]||t[4]!==Bn[4]||t[5]!==Bn[5]||t[6]!==Bn[6]||t[7]!==Bn[7]||t[8]!==Bn[8]||t[9]!==Bn[9]||t[10]!==Bn[10]||t[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,s=new yr(n,Bn.length,i,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),l=s._nextUint64(),A=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new yr(n,Bn.length+i,h,!0);for(let K=0,q=Math.max(e.levelCount,1);K<q;K++)e.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new yr(n,r,o,!0);f._skip(4);let p=f._nextUint16(),m=f._nextUint16(),g=f._nextUint16(),d=f._nextUint16(),x={vendorId:p,descriptorType:m,versionNumber:g,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},y=(d/4-6)/4;for(let K=0;K<y;K++){let q={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&q.channelType?(q.sampleLower=f._nextInt32(),q.sampleUpper=f._nextInt32()):(q.sampleLower=f._nextUint32(),q.sampleUpper=f._nextUint32()),x.samples[K]=q}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(x);let C=new yr(n,a,c,!0);for(;C._offset<c;){let K=C._nextUint32(),q=C._scan(K),it=E1(q);if(e.keyValue[it]=C._nextUint8Array(K-q.byteLength-1),it.match(/^ktx/i)){let H=E1(e.keyValue[it]);e.keyValue[it]=H.substring(0,H.lastIndexOf("\0"))}C._skip(K%4?4-K%4:0)}if(A<=0)return e;let _=new yr(n,l,A,!0),E=_._nextUint16(),I=_._nextUint16(),v=_._nextUint32(),B=_._nextUint32(),M=_._nextUint32(),S=_._nextUint32(),b=[];for(let K=0,q=Math.max(e.levelCount,1);K<q;K++)b.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let w=l+_._offset,D=w+v,L=D+B,N=L+M,F=new Uint8Array(n.buffer,n.byteOffset+w,v),G=new Uint8Array(n.buffer,n.byteOffset+D,B),k=new Uint8Array(n.buffer,n.byteOffset+L,M),P=new Uint8Array(n.buffer,n.byteOffset+N,S);return e.globalData={endpointCount:E,selectorCount:I,imageDescs:b,endpointsData:F,selectorsData:G,tablesData:k,extendedData:P},e}var uc,Pe,zo,Di,Yf={env:{emscripten_notify_memory_growth:n=>{zo=new Uint8Array(Pe.exports.memory.buffer),Di=new DataView(zo.buffer)}}},B1=class{init(){return uc||(typeof fetch<"u"?uc=fetch(`data:application/wasm;base64,${M1}`).then(n=>n.arrayBuffer()).then(n=>WebAssembly.instantiate(n,Yf)).then(this._init):uc=WebAssembly.instantiate(Buffer.from(M1,"base64"),Yf).then(this._init),uc)}_init(n){Pe=n.instance,Yf.env.emscripten_notify_memory_growth(0)}decode(n,t=0){if(!Pe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=n.byteLength,i=Pe.exports.malloc(e);if(zo.set(n,i),t===0&&(t=Number(Pe.exports.ZSTD_findDecompressedSize(i,e))),t===-1){Pe.exports.free(i);let a=[];for(let h of this.decodeStreaming([n]))a.push(h);if(a.length===1)return a[0];let c=a.reduce((h,u)=>h+u.byteLength,0),l=new Uint8Array(c),A=0;for(let h of a)l.set(h,A),A+=h.byteLength;return l}let s=Pe.exports.malloc(t),r=Pe.exports.ZSTD_decompress(s,t,i,e),o=zo.slice(s,s+r);return Pe.exports.free(i),Pe.exports.free(s),o}*decodeStreaming(n){if(!Pe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Pe.exports.ZSTD_DStreamInSize(),e=Pe.exports.malloc(t),i=Pe.exports.ZSTD_DStreamOutSize(),s=Pe.exports.malloc(i),r=Pe.exports.ZSTD_createDCtx(),o=4,a=4,c=Pe.exports.malloc(12),l=Pe.exports.malloc(12),A=0;for(let h of n){let u=Pe.exports.malloc(h.byteLength);for(zo.set(h,u),Di.setInt32(c,u,!0),Di.setInt32(c+o,h.byteLength,!0),Di.setInt32(c+o+a,0,!0);Di.getUint32(c+o+a,!0)<Di.getUint32(c+o,!0);){Di.setInt32(l,s,!0),Di.setInt32(l+o,i,!0),Di.setInt32(l+o+a,0,!0),A=Pe.exports.ZSTD_decompressStream(r,l,c);let f=Di.getUint32(l+o+a,!0);yield zo.slice(s,s+f)}Pe.exports.free(u)}if(Pe.exports.ZSTD_freeDCtx(r),Pe.exports.free(e),Pe.exports.free(s),Pe.exports.free(c),Pe.exports.free(l),A!==0)throw new Error("Incomplete stream, more data expected.")}},M1="AGFzbQEAAAABpgEVYAF/AGADf39/AX9gA39/fwBgAX8Bf2AFf39/f38Bf2ACf38AYAABf2ACf38Bf2AEf39/fwF/YAd/f39/f39/AGAGf39/f39/AX9gB39/f39/f38Bf2AEf39/fwF+YAJ/fwF+YAF/AX5gDn9/f39/f39/f39/f39/AX9gCH9/f39/f39/AX9gCX9/f39/f39/fwF/YAN+f38BfmAFf39/f38AYAAAAicBA2Vudh9lbXNjcmlwdGVuX25vdGlmeV9tZW1vcnlfZ3Jvd3RoAAADPTwDAAMABgQLAQIHBwAICAkMBAQDBAIGAwEDAAgBDQEBAgMKBQAJAQoCDgAJDwICAhAREhMIBAcGBgEEABQEBQFwAQICBQcBAYICgIACBggBfwFBoJ8ECwepAg4GbWVtb3J5AgAPWlNURF9jcmVhdGVEQ3R4ABYNWlNURF9mcmVlREN0eAAZGVpTVERfZmluZERlY29tcHJlc3NlZFNpemUAHQ9aU1REX2RlY29tcHJlc3MANBJaU1REX0RTdHJlYW1JblNpemUANxNaU1REX0RTdHJlYW1PdXRTaXplADgVWlNURF9kZWNvbXByZXNzU3RyZWFtADkGbWFsbG9jAAEEZnJlZQACGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBABlfZW1zY3JpcHRlbl9zdGFja19yZXN0b3JlAAQcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudAAFIl9fY3hhX2luY3JlbWVudF9leGNlcHRpb25fcmVmY291bnQAOwkHAQBBAQsBPAwBCgrxtwM81ScBC38jAEEQayIKJAACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQagbKAIAIgRBECAAQQtqQfgDcSAAQQtJGyIGQQN2IgB2IgFBA3EEQAJAIAFBf3NBAXEgAGoiAkEDdCIBQdAbaiIAIAFB2BtqKAIAIgEoAggiBUYEQEGoGyAEQX4gAndxNgIADAELIAUgADYCDCAAIAU2AggLIAFBCGohACABIAJBA3QiAkEDcjYCBCABIAJqIgEgASgCBEEBcjYCBAwLCyAGQbAbKAIAIghNDQEgAQRAAkBBAiAAdCICQQAgAmtyIAEgAHRxaCIBQQN0IgBB0BtqIgIgAEHYG2ooAgAiACgCCCIFRgRAQagbIARBfiABd3EiBDYCAAwBCyAFIAI2AgwgAiAFNgIICyAAIAZBA3I2AgQgACAGaiIHIAFBA3QiASAGayIFQQFyNgIEIAAgAWogBTYCACAIBEAgCEF4cUHQG2ohAUG8GygCACECAn8gBEEBIAhBA3Z0IgNxRQRAQagbIAMgBHI2AgAgAQwBCyABKAIICyEDIAEgAjYCCCADIAI2AgwgAiABNgIMIAIgAzYCCAsgAEEIaiEAQbwbIAc2AgBBsBsgBTYCAAwLC0GsGygCACILRQ0BIAtoQQJ0QdgdaigCACICKAIEQXhxIAZrIQMgAiEBA0ACQCABKAIQIgBFBEAgASgCFCIARQ0BCyAAKAIEQXhxIAZrIgEgAyABIANJIgEbIQMgACACIAEbIQIgACEBDAELCyACKAIYIQkgAiACKAIMIgBHBEAgAigCCCIBIAA2AgwgACABNgIIDAoLIAIoAhQiAQR/IAJBFGoFIAIoAhAiAUUNAyACQRBqCyEFA0AgBSEHIAEiAEEUaiEFIAAoAhQiAQ0AIABBEGohBSAAKAIQIgENAAsgB0EANgIADAkLQX8hBiAAQb9/Sw0AIABBC2oiAUF4cSEGQawbKAIAIgdFDQBBHyEIQQAgBmshAyAAQfT//wdNBEAgBkEmIAFBCHZnIgBrdkEBcSAAQQF0a0E+aiEICwJAAkACQCAIQQJ0QdgdaigCACIBRQRAQQAhAAwBC0EAIQAgBkEZIAhBAXZrQQAgCEEfRxt0IQIDQAJAIAEoAgRBeHEgBmsiBCADTw0AIAEhBSAEIgMNAEEAIQMgASEADAMLIAAgASgCFCIEIAQgASACQR12QQRxaigCECIBRhsgACAEGyEAIAJBAXQhAiABDQALCyAAIAVyRQRAQQAhBUECIAh0IgBBACAAa3IgB3EiAEUNAyAAaEECdEHYHWooAgAhAAsgAEUNAQsDQCAAKAIEQXhxIAZrIgIgA0khASACIAMgARshAyAAIAUgARshBSAAKAIQIgEEfyABBSAAKAIUCyIADQALCyAFRQ0AIANBsBsoAgAgBmtPDQAgBSgCGCEIIAUgBSgCDCIARwRAIAUoAggiASAANgIMIAAgATYCCAwICyAFKAIUIgEEfyAFQRRqBSAFKAIQIgFFDQMgBUEQagshAgNAIAIhBCABIgBBFGohAiAAKAIUIgENACAAQRBqIQIgACgCECIBDQALIARBADYCAAwHCyAGQbAbKAIAIgVNBEBBvBsoAgAhAAJAIAUgBmsiAUEQTwRAIAAgBmoiAiABQQFyNgIEIAAgBWogATYCACAAIAZBA3I2AgQMAQsgACAFQQNyNgIEIAAgBWoiASABKAIEQQFyNgIEQQAhAkEAIQELQbAbIAE2AgBBvBsgAjYCACAAQQhqIQAMCQsgBkG0GygCACICSQRAQbQbIAIgBmsiATYCAEHAG0HAGygCACIAIAZqIgI2AgAgAiABQQFyNgIEIAAgBkEDcjYCBCAAQQhqIQAMCQtBACEAIAZBL2oiAwJ/QYAfKAIABEBBiB8oAgAMAQtBjB9CfzcCAEGEH0KAoICAgIAENwIAQYAfIApBDGpBcHFB2KrVqgVzNgIAQZQfQQA2AgBB5B5BADYCAEGAIAsiAWoiBEEAIAFrIgdxIgEgBk0NCEHgHigCACIFBEBB2B4oAgAiCCABaiIJIAhNIAUgCUlyDQkLAkBB5B4tAABBBHFFBEACQAJAAkACQEHAGygCACIFBEBB6B4hAANAIAAoAgAiCCAFTQRAIAUgCCAAKAIEakkNAwsgACgCCCIADQALC0EAEAMiAkF/Rg0DIAEhBEGEHygCACIAQQFrIgUgAnEEQCABIAJrIAIgBWpBACAAa3FqIQQLIAQgBk0NA0HgHigCACIABEBB2B4oAgAiBSAEaiIHIAVNIAAgB0lyDQQLIAQQAyIAIAJHDQEMBQsgBCACayAHcSIEEAMiAiAAKAIAIAAoAgRqRg0BIAIhAAsgAEF/Rg0BIAZBMGogBE0EQCAAIQIMBAtBiB8oAgAiAiADIARrakEAIAJrcSICEANBf0YNASACIARqIQQgACECDAMLIAJBf0cNAgtB5B5B5B4oAgBBBHI2AgALIAEQAyICQX9GQQAQAyIAQX9GciAAIAJNcg0FIAAgAmsiBCAGQShqTQ0FC0HYHkHYHigCACAEaiIANgIAQdweKAIAIABJBEBB3B4gADYCAAsCQEHAGygCACIDBEBB6B4hAANAIAIgACgCACIBIAAoAgQiBWpGDQIgACgCCCIADQALDAQLQbgbKAIAIgBBACAAIAJNG0UEQEG4GyACNgIAC0EAIQBB7B4gBDYCAEHoHiACNgIAQcgbQX82AgBBzBtBgB8oAgA2AgBB9B5BADYCAANAIABBA3QiAUHYG2ogAUHQG2oiBTYCACABQdwbaiAFNgIAIABBAWoiAEEgRw0AC0G0GyAEQShrIgBBeCACa0EHcSIBayIFNgIAQcAbIAEgAmoiATYCACABIAVBAXI2AgQgACACakEoNgIEQcQbQZAfKAIANgIADAQLIAIgA00gASADS3INAiAAKAIMQQhxDQIgACAEIAVqNgIEQcAbIANBeCADa0EHcSIAaiIBNgIAQbQbQbQbKAIAIARqIgIgAGsiADYCACABIABBAXI2AgQgAiADakEoNgIEQcQbQZAfKAIANgIADAMLQQAhAAwGC0EAIQAMBAtBuBsoAgAgAksEQEG4GyACNgIACyACIARqIQVB6B4hAAJAA0AgBSAAKAIAIgFHBEAgACgCCCIADQEMAgsLIAAtAAxBCHFFDQMLQegeIQADQAJAIAAoAgAiASADTQRAIAMgASAAKAIEaiIFSQ0BCyAAKAIIIQAMAQsLQbQbIARBKGsiAEF4IAJrQQdxIgFrIgc2AgBBwBsgASACaiIBNgIAIAEgB0EBcjYCBCAAIAJqQSg2AgRBxBtBkB8oAgA2AgAgAyAFQScgBWtBB3FqQS9rIgAgACADQRBqSRsiAUEbNgIEIAFB8B4pAgA3AhAgAUHoHikCADcCCEHwHiABQQhqNgIAQeweIAQ2AgBB6B4gAjYCAEH0HkEANgIAIAFBGGohAANAIABBBzYCBCAAQQhqIQIgAEEEaiEAIAIgBUkNAAsgASADRg0AIAEgASgCBEF+cTYCBCADIAEgA2siAkEBcjYCBCABIAI2AgACfyACQf8BTQRAIAJBeHFB0BtqIQACf0GoGygCACIBQQEgAkEDdnQiAnFFBEBBqBsgASACcjYCACAADAELIAAoAggLIQEgACADNgIIIAEgAzYCDEEMIQJBCAwBC0EfIQAgAkH///8HTQRAIAJBJiACQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgAyAANgIcIANCADcCECAAQQJ0QdgdaiEBAkACQEGsGygCACIFQQEgAHQiBHFFBEBBrBsgBCAFcjYCACABIAM2AgAMAQsgAkEZIABBAXZrQQAgAEEfRxt0IQAgASgCACEFA0AgBSIBKAIEQXhxIAJGDQIgAEEddiEFIABBAXQhACABIAVBBHFqIgQoAhAiBQ0ACyAEIAM2AhALIAMgATYCGEEIIQIgAyIBIQBBDAwBCyABKAIIIgAgAzYCDCABIAM2AgggAyAANgIIQQAhAEEYIQJBDAsgA2ogATYCACACIANqIAA2AgALQbQbKAIAIgAgBk0NAEG0GyAAIAZrIgE2AgBBwBtBwBsoAgAiACAGaiICNgIAIAIgAUEBcjYCBCAAIAZBA3I2AgQgAEEIaiEADAQLQaQbQTA2AgBBACEADAMLIAAgAjYCACAAIAAoAgQgBGo2AgQgAkF4IAJrQQdxaiIIIAZBA3I2AgQgAUF4IAFrQQdxaiIEIAYgCGoiA2shBwJAQcAbKAIAIARGBEBBwBsgAzYCAEG0G0G0GygCACAHaiIANgIAIAMgAEEBcjYCBAwBC0G8GygCACAERgRAQbwbIAM2AgBBsBtBsBsoAgAgB2oiADYCACADIABBAXI2AgQgACADaiAANgIADAELIAQoAgQiAEEDcUEBRgRAIABBeHEhCSAEKAIMIQICQCAAQf8BTQRAIAQoAggiASACRgRAQagbQagbKAIAQX4gAEEDdndxNgIADAILIAEgAjYCDCACIAE2AggMAQsgBCgCGCEGAkAgAiAERwRAIAQoAggiACACNgIMIAIgADYCCAwBCwJAIAQoAhQiAAR/IARBFGoFIAQoAhAiAEUNASAEQRBqCyEBA0AgASEFIAAiAkEUaiEBIAAoAhQiAA0AIAJBEGohASACKAIQIgANAAsgBUEANgIADAELQQAhAgsgBkUNAAJAIAQoAhwiAEECdEHYHWoiASgCACAERgRAIAEgAjYCACACDQFBrBtBrBsoAgBBfiAAd3E2AgAMAgsCQCAEIAYoAhBGBEAgBiACNgIQDAELIAYgAjYCFAsgAkUNAQsgAiAGNgIYIAQoAhAiAARAIAIgADYCECAAIAI2AhgLIAQoAhQiAEUNACACIAA2AhQgACACNgIYCyAHIAlqIQcgBCAJaiIEKAIEIQALIAQgAEF+cTYCBCADIAdBAXI2AgQgAyAHaiAHNgIAIAdB/wFNBEAgB0F4cUHQG2ohAAJ/QagbKAIAIgFBASAHQQN2dCICcUUEQEGoGyABIAJyNgIAIAAMAQsgACgCCAshASAAIAM2AgggASADNgIMIAMgADYCDCADIAE2AggMAQtBHyECIAdB////B00EQCAHQSYgB0EIdmciAGt2QQFxIABBAXRrQT5qIQILIAMgAjYCHCADQgA3AhAgAkECdEHYHWohAAJAAkBBrBsoAgAiAUEBIAJ0IgVxRQRAQawbIAEgBXI2AgAgACADNgIADAELIAdBGSACQQF2a0EAIAJBH0cbdCECIAAoAgAhAQNAIAEiACgCBEF4cSAHRg0CIAJBHXYhASACQQF0IQIgACABQQRxaiIFKAIQIgENAAsgBSADNgIQCyADIAA2AhggAyADNgIMIAMgAzYCCAwBCyAAKAIIIgEgAzYCDCAAIAM2AgggA0EANgIYIAMgADYCDCADIAE2AggLIAhBCGohAAwCCwJAIAhFDQACQCAFKAIcIgFBAnRB2B1qIgIoAgAgBUYEQCACIAA2AgAgAA0BQawbIAdBfiABd3EiBzYCAAwCCwJAIAUgCCgCEEYEQCAIIAA2AhAMAQsgCCAANgIUCyAARQ0BCyAAIAg2AhggBSgCECIBBEAgACABNgIQIAEgADYCGAsgBSgCFCIBRQ0AIAAgATYCFCABIAA2AhgLAkAgA0EPTQRAIAUgAyAGaiIAQQNyNgIEIAAgBWoiACAAKAIEQQFyNgIEDAELIAUgBkEDcjYCBCAFIAZqIgQgA0EBcjYCBCADIARqIAM2AgAgA0H/AU0EQCADQXhxQdAbaiEAAn9BqBsoAgAiAUEBIANBA3Z0IgJxRQRAQagbIAEgAnI2AgAgAAwBCyAAKAIICyEBIAAgBDYCCCABIAQ2AgwgBCAANgIMIAQgATYCCAwBC0EfIQAgA0H///8HTQRAIANBJiADQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgBCAANgIcIARCADcCECAAQQJ0QdgdaiEBAkACQCAHQQEgAHQiAnFFBEBBrBsgAiAHcjYCACABIAQ2AgAgBCABNgIYDAELIANBGSAAQQF2a0EAIABBH0cbdCEAIAEoAgAhAQNAIAEiAigCBEF4cSADRg0CIABBHXYhASAAQQF0IQAgAiABQQRxaiIHKAIQIgENAAsgByAENgIQIAQgAjYCGAsgBCAENgIMIAQgBDYCCAwBCyACKAIIIgAgBDYCDCACIAQ2AgggBEEANgIYIAQgAjYCDCAEIAA2AggLIAVBCGohAAwBCwJAIAlFDQACQCACKAIcIgFBAnRB2B1qIgUoAgAgAkYEQCAFIAA2AgAgAA0BQawbIAtBfiABd3E2AgAMAgsCQCACIAkoAhBGBEAgCSAANgIQDAELIAkgADYCFAsgAEUNAQsgACAJNgIYIAIoAhAiAQRAIAAgATYCECABIAA2AhgLIAIoAhQiAUUNACAAIAE2AhQgASAANgIYCwJAIANBD00EQCACIAMgBmoiAEEDcjYCBCAAIAJqIgAgACgCBEEBcjYCBAwBCyACIAZBA3I2AgQgAiAGaiIFIANBAXI2AgQgAyAFaiADNgIAIAgEQCAIQXhxQdAbaiEAQbwbKAIAIQECf0EBIAhBA3Z0IgcgBHFFBEBBqBsgBCAHcjYCACAADAELIAAoAggLIQQgACABNgIIIAQgATYCDCABIAA2AgwgASAENgIIC0G8GyAFNgIAQbAbIAM2AgALIAJBCGohAAsgCkEQaiQAIAAL3AsBCH8CQCAARQ0AIABBCGsiAyAAQQRrKAIAIgJBeHEiAGohBQJAIAJBAXENACACQQJxRQ0BIAMgAygCACIEayIDQbgbKAIASQ0BIAAgBGohAAJAAkACQEG8GygCACADRwRAIAMoAgwhASAEQf8BTQRAIAEgAygCCCICRw0CQagbQagbKAIAQX4gBEEDdndxNgIADAULIAMoAhghByABIANHBEAgAygCCCICIAE2AgwgASACNgIIDAQLIAMoAhQiAgR/IANBFGoFIAMoAhAiAkUNAyADQRBqCyEEA0AgBCEGIAIiAUEUaiEEIAEoAhQiAg0AIAFBEGohBCABKAIQIgINAAsgBkEANgIADAMLIAUoAgQiAkEDcUEDRw0DQbAbIAA2AgAgBSACQX5xNgIEIAMgAEEBcjYCBCAFIAA2AgAPCyACIAE2AgwgASACNgIIDAILQQAhAQsgB0UNAAJAIAMoAhwiBEECdEHYHWoiAigCACADRgRAIAIgATYCACABDQFBrBtBrBsoAgBBfiAEd3E2AgAMAgsCQCADIAcoAhBGBEAgByABNgIQDAELIAcgATYCFAsgAUUNAQsgASAHNgIYIAMoAhAiAgRAIAEgAjYCECACIAE2AhgLIAMoAhQiAkUNACABIAI2AhQgAiABNgIYCyADIAVPDQAgBSgCBCIEQQFxRQ0AAkACQAJAAkAgBEECcUUEQEHAGygCACAFRgRAQcAbIAM2AgBBtBtBtBsoAgAgAGoiADYCACADIABBAXI2AgQgA0G8GygCAEcNBkGwG0EANgIAQbwbQQA2AgAPC0G8GygCACIHIAVGBEBBvBsgAzYCAEGwG0GwGygCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyAEQXhxIABqIQAgBSgCDCEBIARB/wFNBEAgBSgCCCICIAFGBEBBqBtBqBsoAgBBfiAEQQN2d3E2AgAMBQsgAiABNgIMIAEgAjYCCAwECyAFKAIYIQggASAFRwRAIAUoAggiAiABNgIMIAEgAjYCCAwDCyAFKAIUIgIEfyAFQRRqBSAFKAIQIgJFDQIgBUEQagshBANAIAQhBiACIgFBFGohBCABKAIUIgINACABQRBqIQQgASgCECICDQALIAZBADYCAAwCCyAFIARBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAwDC0EAIQELIAhFDQACQCAFKAIcIgRBAnRB2B1qIgIoAgAgBUYEQCACIAE2AgAgAQ0BQawbQawbKAIAQX4gBHdxNgIADAILAkAgBSAIKAIQRgRAIAggATYCEAwBCyAIIAE2AhQLIAFFDQELIAEgCDYCGCAFKAIQIgIEQCABIAI2AhAgAiABNgIYCyAFKAIUIgJFDQAgASACNgIUIAIgATYCGAsgAyAAQQFyNgIEIAAgA2ogADYCACADIAdHDQBBsBsgADYCAA8LIABB/wFNBEAgAEF4cUHQG2ohAgJ/QagbKAIAIgRBASAAQQN2dCIAcUUEQEGoGyAAIARyNgIAIAIMAQsgAigCCAshACACIAM2AgggACADNgIMIAMgAjYCDCADIAA2AggPC0EfIQEgAEH///8HTQRAIABBJiAAQQh2ZyICa3ZBAXEgAkEBdGtBPmohAQsgAyABNgIcIANCADcCECABQQJ0QdgdaiEEAn8CQAJ/QawbKAIAIgZBASABdCICcUUEQEGsGyACIAZyNgIAIAQgAzYCAEEYIQFBCAwBCyAAQRkgAUEBdmtBACABQR9HG3QhASAEKAIAIQQDQCAEIgIoAgRBeHEgAEYNAiABQR12IQQgAUEBdCEBIAIgBEEEcWoiBigCECIEDQALIAYgAzYCEEEYIQEgAiEEQQgLIQAgAyICDAELIAIoAggiBCADNgIMIAIgAzYCCEEYIQBBCCEBQQALIQYgASADaiAENgIAIAMgAjYCDCAAIANqIAY2AgBByBtByBsoAgBBAWsiAEF/IAAbNgIACwtsAQJ/QaAbKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAPwBBEHRrQf//A2pBEHZAAEF/RgR/QQAFQQAQAEEBCw0BC0GkG0EwNgIAQX8PC0GgGyAANgIAIAELBgAgACQACwQAIwALuQUBDH8jAEEQayIMJAACQCAEQQdNBEAgDEIANwMIIAQEQCAMQQhqIAMgBPwKAAALQWwgACABIAIgDEEIakEIEAYiACAAIARLGyAAIABBiX9JGyEFDAELIAEoAgBBAWoiDkEBdCIIBEAgAEEAIAj8CwALIAMoAAAiBUEPcSIHQQpLBEBBVCEFDAELIAIgB0EFajYCACADIARqIgJBBGshCCACQQdrIQ0gB0EGaiEPQQQhBiAFQQR2IQVBICAHdCIJQQFyIQpBACECQQEhByADIQQDQAJAIAdBAXFFBEADQCAFQX9zQYCAgIB4cmgiB0EYSUUEQCACQSRqIQIgBCANTQR/IARBA2oFIAQgDWtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLIAYgB0EecSILakECaiEGIAdBAXZBA2wgAmogBSALdkEDcWoiAiAOTw0BAn8gBCANSyAGQQN2IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAQgCGtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQULIAUgCUEBa3EiByAJQQF0QQFrIgsgCmsiEEkEfyAPQQFrBSAFIAtxIgUgEEEAIAUgCU4bayEHIA8LIQUgACACQQF0aiAHQQFrIgs7AQAgAkEBaiECIAUgBmohBiAJQQEgB2sgCyAHQQBKGyAKaiIKSgRAIApBAkgNAUEgIApnIgVrIQ9BASAFQR9zdCEJCyACIA5PDQAgC0EARyEHAn8gBCANSyAGQQN1IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAYgBCAIa0EDdGpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLQWwhBSAKQQFHDQAgAiAOSwRAQVAhBQwBCyAGQSBKDQAgASACQQFrNgIAIAQgBkEHakEDdWogA2shBQsgDEEQaiQAIAULrRkCEX8BfiMAQTBrIgckAEG4fyEIAkAgBUUNACAELAAAIglB/wFxIQ0CQAJAIAlBAEgEQCANQf4Aa0EBdiIGIAVPDQMgDUH/AGsiCEH/AUsNAiAEQQFqIQRBACEFA0AgBSAITwRAIAYhDQwDBSAAIAVqIg0gBCAFQQF2aiIJLQAAQQR2OgAAIA0gCS0AAEEPcToAASAFQQJqIQUMAQsACwALIAUgDU0NAiAHQf8BNgIEIAYgB0EEaiAHQQhqIARBAWoiCiANEAYiBEGIf0sEQCAEIQgMAwtBVCEIIAcoAggiC0EGSw0CIAcoAgQiBUEBdCIMQQJqrUIBIAuthiIYQQQgC3QiCUEIaq18fEILfEL8//////////8Ag0LoAlYNAkFSIQggBUH/AUsNAkHoAiAJa60gBUEBaiIQQQF0rSAYfEIIfFQNAiANIARrIRQgBCAKaiEVIAwgBkGABGoiDCAJakEEaiIWakECaiERIAZBhARqIRcgBkGGBGohE0GAgAIgC3RBEHYhCEEAIQVBASEOQQEgC3QiCkEBayISIQQDQCAFIBBGRQRAAkAgBiAFQQF0Ig9qLwEAIglB//8DRgRAIBMgBEECdGogBToAACAEQQFrIQRBASEJDAELIA5BACAIIAnBShshDgsgDyAWaiAJOwEAIAVBAWohBQwBCwsgBiAOOwGCBCAGIAs7AYAEAkAgBCASRgRAQgAhGEEAIQlBACEIA0AgCSAQRgRAIApBA3YgCkEBdmpBA2oiBkEBdCEJQQAhBEEAIQgDQCAIIApPDQQgCCARaiEQQQAhBQNAIAVBAkZFBEAgEyAFIAZsIARqIBJxQQJ0aiAFIBBqLQAAOgAAIAVBAWohBQwBCwsgCEECaiEIIAQgCWogEnEhBAwACwAFIAYgCUEBdGouAQAhBCAIIBFqIg8gGDcAAEEIIQUDQCAEIAVMRQRAIAUgD2ogGDcAACAFQQhqIQUMAQsLIBhCgYKEiJCgwIABfCEYIAlBAWohCSAEIAhqIQgMAQsACwALIApBA3YgCkEBdmpBA2ohEUEAIQhBACEFA0AgCCAQRkUEQEEAIQkgBiAIQQF0ai4BACIPQQAgD0EAShshDwNAIAkgD0ZFBEAgEyAFQQJ0aiAIOgAAA0AgBSARaiAScSIFIARLDQALIAlBAWohCQwBCwsgCEEBaiEIDAELC0F/IQggBQ0DCyALQR9rIQhBACEFA0AgBSAKRkUEQCAWIBcgBUECdGoiBC0AAkEBdGoiBiAGLwEAIgZBAWo7AQAgBCAIIAZnaiIJOgADIAQgBiAJdCAKazsBACAFQQFqIQUMAQsLAkACQCAOQf//A3EEQCAHQRxqIgQgFSAUEAgiCEGIf0sNAiAHQRRqIAQgDBAJIAdBDGogBCAMEAkgBygCICIIQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAhBA3ZrIgU2AiQgCEEHcQwBCyAEIAcoAigiBUYNASAHIAQgBCAFayAIQQN2IgYgBCAGayAFSRsiBGsiBTYCJCAIIARBA3RrCyIINgIgIAcgBSgAADYCHAtBACEFA0ACQAJAIAhBIU8EQCAHQbAaNgIkDAELIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBDYCJEEBIQkgCEEHcQwBCyAEIAcoAigiBkYNASAHIAQgCEEDdiIJIAQgBmsgBCAJayAGTyIJGyIGayIENgIkIAggBkEDdGsLNgIgIAcgBCgAADYCHCAJRSAFQfsBS3INACAAIAVqIgggB0EUaiAHQRxqIgQQCjoAACAIIAdBDGogBBAKOgABAkAgBygCICIGQSFPBEAgB0GwGjYCJAwBCyAHKAIkIgQgBygCLE8EQCAHIAZBB3E2AiAgByAEIAZBA3ZrIgQ2AiQgByAEKAAANgIcDAMLIAQgBygCKCIJRg0AIAcgBiAEIAlrIAZBA3YiBiAEIAZrIgYgCUkbIgpBA3RrNgIgIAcgBCAKayIENgIkIAcgBCgAADYCHCAGIAlPDQILIAVBAnIhBQsgAEEBaiEMAn8CQANAQbp/IQggBUH9AUsNByAAIAVqIgogB0EUaiAHQRxqEAo6AAAgBSAMaiELIAcoAiAiBkEgSw0BAkAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIENgIkIAZBB3EMAQsgBCAHKAIoIglGDQEgByAEIAQgCWsgBkEDdiIOIAQgDmsgCUkbIglrIgQ2AiQgBiAJQQN0aws2AiAgByAEKAAANgIcCyAFQf0BRg0HIAsgB0EMaiAHQRxqEAo6AAAgBUECaiEFIAcoAiAiBkEgTQRAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgBkEDdmsiCDYCJCAGQQdxDAELIAQgBygCKCIIRg0CIAcgBCAEIAhrIAZBA3YiCSAEIAlrIAhJGyIEayIINgIkIAYgBEEDdGsLNgIgIAcgCCgAADYCHAwBCwsgB0GwGjYCJCAAIAVqIAdBFGogB0EcahAKOgAAIApBA2oMAQsgB0GwGjYCJCALIAdBDGogB0EcahAKOgAAIApBAmoLIABrIQgMBAsgCCAHQRRqIAdBHGoiBBAKOgACIAggB0EMaiAEEAo6AAMgBUEEaiEFIAcoAiAhCAwACwALIAdBHGoiBCAVIBQQCCIIQYh/Sw0BIAdBFGogBCAMEAkgB0EMaiAEIAwQCSAHKAIgIghBIEsNAAJAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBTYCJCAIQQdxDAELIAQgBygCKCIFRg0BIAcgBCAEIAVrIAhBA3YiBiAEIAZrIAVJGyIEayIFNgIkIAggBEEDdGsLIgg2AiAgByAFKAAANgIcC0EAIQUDQAJAAkAgCEEhTwRAIAdBsBo2AiQMAQsgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAIQQN2ayIENgIkQQEhCSAIQQdxDAELIAQgBygCKCIGRg0BIAcgBCAIQQN2IgkgBCAGayAEIAlrIAZPIgkbIgZrIgQ2AiQgCCAGQQN0aws2AiAgByAEKAAANgIcIAlFIAVB+wFLcg0AIAAgBWoiCCAHQRRqIAdBHGoiBBALOgAAIAggB0EMaiAEEAs6AAECQCAHKAIgIgZBIU8EQCAHQbAaNgIkDAELIAcoAiQiBCAHKAIsTwRAIAcgBkEHcTYCICAHIAQgBkEDdmsiBDYCJCAHIAQoAAA2AhwMAwsgBCAHKAIoIglGDQAgByAGIAQgCWsgBkEDdiIGIAQgBmsiBiAJSRsiCkEDdGs2AiAgByAEIAprIgQ2AiQgByAEKAAANgIcIAYgCU8NAgsgBUECciEFCyAAQQFqIQwCfwJAA0BBun8hCCAFQf0BSw0GIAAgBWoiCiAHQRRqIAdBHGoQCzoAACAFIAxqIQsgBygCICIGQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAZBA3ZrIgQ2AiQgBkEHcQwBCyAEIAcoAigiCUYNASAHIAQgBCAJayAGQQN2Ig4gBCAOayAJSRsiCWsiBDYCJCAGIAlBA3RrCzYCICAHIAQoAAA2AhwLIAVB/QFGDQYgCyAHQQxqIAdBHGoQCzoAACAFQQJqIQUgBygCICIGQSBNBEAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIINgIkIAZBB3EMAQsgBCAHKAIoIghGDQIgByAEIAQgCGsgBkEDdiIJIAQgCWsgCEkbIgRrIgg2AiQgBiAEQQN0aws2AiAgByAIKAAANgIcDAELCyAHQbAaNgIkIAAgBWogB0EUaiAHQRxqEAs6AAAgCkEDagwBCyAHQbAaNgIkIAsgB0EMaiAHQRxqEAs6AAAgCkECagsgAGshCAwDCyAIIAdBFGogB0EcaiIEEAs6AAIgCCAHQQxqIAQQCzoAAyAFQQRqIQUgBygCICEIDAALAAtBbCEICyAIQYh/Sw0CC0EAIQUgAUEAQTT8CwAgCCEGQQAhBANAIAUgBkcEQCAAIAVqIggtAAAiCUEMSw0CIAEgCUECdGoiCSAJKAIAQQFqNgIAIAVBAWohBUEBIAgtAAB0QQF1IARqIQQMAQsLQWwhCCAERQ0BIARnIgVBHHNBC0sNASADQSAgBWsiAzYCAEGAgICAeEEBIAN0IARrIgNnIgR2IANHDQEgACAGakEgIARrIgA6AAAgASAAQQJ0aiIAIAAoAgBBAWo2AgAgASgCBCIAQQJJIABBAXFyDQEgAiAGQQFqNgIAIA1BAWohCAwBC0FsIQgLIAdBMGokACAIC/UBAQF/IAJFBEAgAEIANwIAIABBADYCECAAQgA3AghBuH8PCyAAIAE2AgwgACABQQRqNgIQIAJBBE8EQCAAIAEgAmoiAUEEayIDNgIIIAAgAygAADYCACABQQFrLQAAIgEEQCAAQQggAWdBH3NrNgIEIAIPCyAAQQA2AgRBfw8LIAAgATYCCCAAIAEtAAAiAzYCAAJAAkACQCACQQJrDgIBAAILIAAgAS0AAkEQdCADciIDNgIACyAAIAEtAAFBCHQgA2o2AgALIAEgAmpBAWstAAAiAUUEQCAAQQA2AgRBbA8LIAAgAWcgAkEDdGtBCWo2AgQgAguuAQEEfyABIAIvAQAiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQRqNgIEC0wBBH8gACgCBCAAKAIAQQJ0aiICLQACIQMgAi8BACEEIAEgASgCBCIFIAItAAMiAmo2AgQgACAEIAEoAgAgBXRBACACa3ZqNgIAIAMLVgEEfyAAKAIEIAAoAgBBAnRqIgItAAIhAyACLwEAIQQgASACLQADIgIgASgCBGoiBTYCBCAAIAQgAkECdEGwGWooAgAgASgCAEEAIAVrdnFqNgIAIAMLLwEBfyAAIAAoAgQiAUEHcTYCBCAAIAAoAgggAUEDdmsiATYCCCAAIAEoAAA2AgALxQkCDX8CfiMAQRBrIgskACALQQA2AgwgC0EANgIIAn8CQCADQdQJaiIFIAMgC0EIaiALQQxqIAEgAiADQegAahAHIhBBiH9LDQAgCygCCCEIQQogACgCACIJQf8BcSIHIAdBCk8bQQFqIgQgCygCDCIBTwRAAkAgASAETw0AIAQgAWshAkEAIQEDQCABIAhGBEAgBCEBA0AgASACTQRAA0AgAkUNBSADIAJBAnRqQQA2AgAgAkEBayECDAALAAUgAyABQQJ0aiADIAEgAmtBAnRqKAIANgIAIAFBAWshAQwBCwALAAUgASAFaiIKIAJBACAKLQAAIgobIApqOgAAIAFBAWohAQwBCwALAAsgBCEBC0FUIAEgB0EBaksNARogAEEEaiEKIAAgCUH/gYB4cSABQRB0QYCA/AdxcjYCACABQQFqIQ4gA0E0aiEEQQAhAUEAIQIDQCACIA5GRQRAIAMgAkECdCIAaigCACEHIAAgBGogATYCACACQQFqIQIgASAHaiEBDAELCyADQdQHaiEHIAhBA2shAUEAIQADQAJAQQAhAiAAIAFOBEADQCAAIAhODQIgBCAAIAVqLQAAQQJ0aiIBIAEoAgAiAUEBajYCACABIAdqIAA6AAAgAEEBaiEADAALAAUDQCACQQRGRQRAIAQgBSAAIAJyIglqLQAAQQJ0aiIMIAwoAgAiDEEBajYCACAHIAxqIAk6AAAgAkEBaiECDAELCyAAQQRqIQAMAgsACwsgAygCACEIQQAhAEEBIQkDQCAJIA5GDQEgDiAJayEEIAMgCUECdGooAgAhBQJAAkACQAJAAkACQEEBIAl0QQF1IgxBAWsOCAABBAIEBAQDBAtBACECIAVBACAFQQBKGyEGIAAhAQNAIAIgBkYNBSAKIAFBAXRqIg0gByACIAhqai0AADoAASANIAQ6AAAgAkEBaiECIAFBAWohAQwACwALQQAhAiAFQQAgBUEAShshDSAAIQEDQCACIA1GDQQgCiABQQF0aiIGIAcgAiAIamotAAAiDzoAAyAGIAQ6AAIgBiAPOgABIAYgBDoAACACQQFqIQIgAUECaiEBDAALAAtBACECIAVBACAFQQBKGyEGIARB/wFxrSERIAAhAQNAIAIgBkYNAyAKIAFBAXRqIAcgAiAIamoxAABCCIYgEYRCgYCEgJCAwAB+NwAAIAJBAWohAiABQQRqIQEMAAsAC0EAIQIgBUEAIAVBAEobIQYgBEH/AXGtIREgACEBA0AgAiAGRg0CIAogAUEBdGoiBCAHIAIgCGpqMQAAQgiGIBGEQoGAhICQgMAAfiISNwAIIAQgEjcAACACQQFqIQIgAUEIaiEBDAALAAtBACEBIAVBACAFQQBKGyENIARB/wFxrSESIAAhBANAIAEgDUYNASAKIARBAXRqIQ8gByABIAhqajEAAEIIhiAShEKBgISAkIDAAH4hEUEAIQIDQCACIAxORQRAIA8gAkEBdGoiBiARNwAYIAYgETcAECAGIBE3AAggBiARNwAAIAJBEGohAgwBCwsgAUEBaiEBIAQgDGohBAwACwALIAlBAWohCSAFIAhqIQggBSAMbCAAaiEADAALAAsgEAshAiALQRBqJAAgAgu1CAIdfwF+IwBBEGsiDCQAIAAoAgAhBSADQfAEaiIHQQBB8AD8CwBBVCEEAkAgBUH/AXEiDUEMSw0AIANB4AdqIg4gByAMQQhqIAxBDGogASACIANB4AlqEAciFUGIf00EQCAMKAIMIgYgDUsNASADQagFaiEIIANBpAVqIQ8gAEEEaiESIAVBgICAeHEhFiAGQQFqIhAhBCAGIQIDQCAEIgFBAWshBCACIglBAWshAiAHIAlBAnRqKAIARQ0AC0EBIAEgAUEBTRshCkEAIQJBASEEA0AgBCAKRkUEQCAHIARBAnQiAWooAgAhCyABIAhqIAI2AgAgBEEBaiEEIAIgC2ohAgwBCwsgAyACNgKoBSAIIAlBAWoiE0ECdGogAjYCACADQeAFaiELQQAhBCAMKAIIIQEDQCABIARGRQRAIAggBCAOai0AAEECdGoiAiACKAIAIgJBAWo2AgAgAiALaiAEOgAAIARBAWohBAwBCwtBACEBIAhBADYCAEELIA0gBUH/AXFBDEYbIA0gBkEMSRsiCCAGQX9zaiECQQEhBANAIAQgCkZFBEAgByAEQQJ0IgZqKAIAIQUgAyAGaiABNgIAIAUgAiAEanQgAWohASAEQQFqIQQMAQsLIAggECAJayICa0EBaiEGIAIhAQNAIAEgBk9FBEAgAyABQTRsaiEHQQEhBANAIAQgCkZFBEAgByAEQQJ0IgVqIAMgBWooAgAgAXY2AgAgBEEBaiEEDAELCyABQQFqIQEMAQsLIBAgCGshFyAJQQAgCUEAShtBAWohGEEBIQkDQCAJIBhHBEAgECAJayEEIAMgCUECdCIBaigCACEHIAEgD2ooAgAhBiAPIAlBAWoiCUECdGooAgAhDiACIAggBGsiBU0EQCATIAQgF2oiAUEBIAFBAUoiGRsiASABIBNIGyEaIAMgBEE0bGoiGyABQQJ0aiEcIAQgEGohHSAEQRB0QYCAgAhqIR5BASAFdCIfQQJrISADQCAGIA5GDQMgEiAHQQJ0aiEFIAYgC2otAAAhFCABIQQgGQRAIBQgHnKtQoGAgIAQfiEhIBwoAgAhEUEAIQQCQAJAAkACQCAgDgMBAgACCyAFICE3AQgLIAUgITcBAAwBCwNAIAQgEU4NASAFIARBAnRqIgogITcBGCAKICE3ARAgCiAhNwEIIAogITcBACAEQQhqIQQMAAsACyABIQQLA0AgBCAaRkUEQCAdIARrIQogBSAbIARBAnQiEWooAgBBAnRqIAsgDyARaigCAGogCyAPIARBAWoiBEECdGooAgBqIAogCCAUQQIQDwwBCwsgBkEBaiEGIAcgH2ohBwwACwAFIBIgB0ECdGogBiALaiALIA5qIAQgCEEAQQEQDwwCCwALCyAAIAhBEHQgFnIgDXJBgAJyNgIACyAVIQQLIAxBEGokACAEC58DAgF+AX8CQAJAAkACQAJAAkBBASAEIANrdCIIQQFrDggAAQQCBAQEAwQLIAZBGHQgA0EQdGohAwNAIAEgAkYNBSAAIAEtAAAiBCAEQQh0IAVyIAZBAUYbIANyNgEAIAFBAWohASAAQQRqIQAMAAsACyAGQRh0IANBEHRqIQMDQCABIAJGDQQgACABLQAAIgQgBEEIdCAFciAGQQFGGyADciIENgEEIAAgBDYBACABQQFqIQEgAEEIaiEADAALAAsDQCABIAJGDQMgACABLQAAIAMgBSAGEBAiBzcBCCAAIAc3AQAgAUEBaiEBIABBEGohAAwACwALA0AgASACRg0CIAAgAS0AACADIAUgBhAQIgc3ARggACAHNwEQIAAgBzcBCCAAIAc3AQAgAUEBaiEBIABBIGohAAwACwALA0AgASACRg0BIAAgCEECdGohBCABLQAAIAMgBSAGEBAhBwNAIAAgBEZFBEAgACAHNwEYIAAgBzcBECAAIAc3AQggACAHNwEAIABBIGohAAwBCwsgAUEBaiEBIAQhAAwACwALCyYAIANBGHQgAUEQdGogACAAQQh0IAJyIANBAUYbcq1CgYCAgBB+C7sGAQp/IwBBIGsiBSQAIAQvAQIhCyAFQQxqIAIgAxAIIgNBiH9NBEAgBEEEaiEIIAAgAWohCQJAAkACQCABQQRPBEAgCUEDayENQQAgC2tBH3EhDCAFKAIUIQMgBSgCGCEHIAUoAhwhDiAFKAIMIQYgBSgCECEEA0AgBEEgSwRAQbAaIQMMBAsCQCADIA5PBEAgBEEHcSECIARBA3YhBkEBIQQMAQsgAyAHRg0EIAQgBEEDdiICIAMgB2sgAyACayAHTyIEGyIGQQN0ayECCyADIAZrIgMoAAAhBiAERSAAIA1Pcg0CIAggBiACdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAACAIIAYgAiAKaiICdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAASACIApqIQQgAEECaiEADAALAAsgBSgCECIEQSFPBEAgBUGwGjYCFAwDCyAFKAIUIgMgBSgCHE8EQCAFIARBB3EiAjYCECAFIAMgBEEDdmsiAzYCFCAFIAMoAAA2AgwgAiEEDAMLIAMgBSgCGCICRg0CIAUgBCADIAJrIARBA3YiBCADIARrIAJJGyICQQN0ayIENgIQIAUgAyACayICNgIUIAUgAigAADYCDAwCCyACIQQLIAUgBDYCECAFIAM2AhQgBSAGNgIMC0EAIAtrQR9xIQcDQAJAIARBIU8EQCAFQbAaNgIUDAELIAUCfyAFKAIUIgIgBSgCHE8EQCAFIAIgBEEDdmsiAzYCFEEBIQYgBEEHcQwBCyACIAUoAhgiA0YNASAFIAIgBEEDdiIGIAIgA2sgAiAGayADTyIGGyICayIDNgIUIAQgAkEDdGsLIgQ2AhAgBSADKAAAIgI2AgwgBkUgACAJT3INACAIIAIgBHQgB3ZBAXRqIgItAAEhAyAFIAQgAi0AAGo2AhAgACADOgAAIABBAWohACAFKAIQIQQMAQsLA0AgACAJT0UEQCAIIAUoAgwgBSgCECICdCAHdkEBdGoiAy0AASEEIAUgAiADLQAAajYCECAAIAQ6AAAgAEEBaiEADAELC0FsQWwgASAFKAIQQSBHGyAFKAIUIAUoAhhHGyEDCyAFQSBqJAAgAwv9IQEZfyMAQdAAayIFJABBbCEGAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgcgAi8AACIKIAIvAAIiCWpqQQZqIgtJDQAgACABQQNqQQJ2IgxqIgggDGoiDSAMaiIMIAAgAWoiEUsNACAELwECIQ4gBUE8aiACQQZqIgIgChAIIgZBiH9LDQEgBUEoaiACIApqIgIgCRAIIgZBiH9LDQEgBUEUaiACIAlqIgIgBxAIIgZBiH9LDQEgBSACIAdqIAMgC2sQCCIGQYh/Sw0BIARBBGohCiARQQNrIRICQCARIAxrQQRJBEAgDCEDIA0hAiAIIQQMAQtBACAOa0EfcSEGQQAhCSAMIQMgDSECIAghBANAIAlBAXEgAyAST3INASAAIAogBSgCPCIJIAUoAkAiC3QgBnZBAnRqIgcvAQA7AAAgBy0AAiEQIActAAMhDyAEIAogBSgCKCITIAUoAiwiFHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEVIActAAMhFiACIAogBSgCFCIXIAUoAhgiGHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEZIActAAMhGiADIAogBSgCACIbIAUoAgQiHHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEdIActAAMhByAAIA9qIg8gCiAJIAsgEGoiCXQgBnZBAnRqIgAvAQA7AAAgBSAJIAAtAAJqNgJAIAAtAAMhCSAEIBZqIgQgCiATIBQgFWoiC3QgBnZBAnRqIgAvAQA7AAAgBSALIAAtAAJqNgIsIAAtAAMhCyACIBpqIgIgCiAXIBggGWoiEHQgBnZBAnRqIgAvAQA7AAAgBSAQIAAtAAJqNgIYIAAtAAMhECADIAdqIgcgCiAbIBwgHWoiAHQgBnZBAnRqIgMvAQA7AAAgBSAAIAMtAAJqNgIEIAkgD2ohACAEIAtqIQQgAiAQaiECIAcgAy0AA2ohAyAFQTxqEBMgBUEoahATciAFQRRqEBNyIAUQE3JBAEchCQwACwALIAAgCEsgBCANS3INAEFsIQYgAiAMSw0BAkACQCAIIABrIglBBE8EQCAIQQNrIRBBACAOa0EfcSELIAUoAkAhBgNAIAZBIU8EQCAFQbAaNgJEDAMLIAUCfyAFKAJEIgcgBSgCTE8EQCAFIAcgBkEDdmsiCTYCREEBIQcgBkEHcQwBCyAHIAUoAkgiCUYNAyAFIAcgBkEDdiIPIAcgCWsgByAPayAJTyIHGyIPayIJNgJEIAYgD0EDdGsLIgY2AkAgBSAJKAAAIgk2AjwgB0UgACAQT3INAiAAIAogCSAGdCALdkECdGoiBi8BADsAACAFIAUoAkAgBi0AAmoiBzYCQCAAIAYtAANqIgkgCiAFKAI8IAd0IAt2QQJ0aiIALwEAOwAAIAUgBSgCQCAALQACaiIGNgJAIAkgAC0AA2ohAAwACwALIAUoAkAiBkEhTwRAIAVBsBo2AkQMAgsgBSgCRCILIAUoAkxPBEAgBSAGQQdxIgc2AkAgBSALIAZBA3ZrIgY2AkQgBSAGKAAANgI8IAchBgwCCyALIAUoAkgiB0YNASAFIAYgCyAHayAGQQN2IgYgCyAGayAHSRsiB0EDdGsiBjYCQCAFIAsgB2siBzYCRCAFIAcoAAA2AjwMAQsgCCAAayEJCwJAIAlBAkkNACAIQQJrIQtBACAOa0EfcSEQA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIHIAUoAkxPBEAgBSAHIAZBA3ZrIgk2AkRBASEHIAZBB3EMAQsgByAFKAJIIglGDQEgBSAHIAZBA3YiDyAHIAlrIAcgD2sgCU8iBxsiD2siCTYCRCAGIA9BA3RrCyIGNgJAIAUgCSgAACIJNgI8IAdFIAAgC0tyDQAgACAKIAkgBnQgEHZBAnRqIgcvAQA7AAAgBSAFKAJAIActAAJqIgY2AkAgACAHLQADaiEADAELCwNAIAAgC0sNASAAIAogBSgCPCAGdCAQdkECdGoiBy8BADsAACAFIAUoAkAgBy0AAmoiBjYCQCAAIActAANqIQAMAAsACwJAIAAgCE8NACAAIAogBSgCPCAGdEEAIA5rdkECdGoiAC0AADoAACAFAn8gAC0AA0EBRgRAIAUoAkAgAC0AAmoMAQsgBSgCQCIIQR9LDQFBICAIIAAtAAJqIgAgAEEgTxsLNgJACwJAAkAgDSAEayIGQQRPBEAgDUEDayEJQQAgDmtBH3EhByAFKAIsIQADQCAAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIIIAUoAjhPBEAgBSAIIABBA3ZrIgY2AjBBASEIIABBB3EMAQsgCCAFKAI0IgZGDQMgBSAIIABBA3YiCyAIIAZrIAggC2sgBk8iCBsiC2siBjYCMCAAIAtBA3RrCyIANgIsIAUgBigAACIGNgIoIAhFIAQgCU9yDQIgBCAKIAYgAHQgB3ZBAnRqIgAvAQA7AAAgBSAFKAIsIAAtAAJqIgg2AiwgBCAALQADaiIGIAogBSgCKCAIdCAHdkECdGoiBC8BADsAACAFIAUoAiwgBC0AAmoiADYCLCAGIAQtAANqIQQMAAsACyAFKAIsIgBBIU8EQCAFQbAaNgIwDAILIAUoAjAiByAFKAI4TwRAIAUgAEEHcSIINgIsIAUgByAAQQN2ayIANgIwIAUgACgAADYCKCAIIQAMAgsgByAFKAI0IghGDQEgBSAAIAcgCGsgAEEDdiIAIAcgAGsgCEkbIghBA3RrIgA2AiwgBSAHIAhrIgg2AjAgBSAIKAAANgIoDAELIA0gBGshBgsCQCAGQQJJDQAgDUECayEJQQAgDmtBH3EhCwNAAkAgAEEhTwRAIAVBsBo2AjAMAQsgBQJ/IAUoAjAiCCAFKAI4TwRAIAUgCCAAQQN2ayIGNgIwQQEhByAAQQdxDAELIAggBSgCNCIGRg0BIAUgCCAAQQN2IgcgCCAGayAIIAdrIAZPIgcbIghrIgY2AjAgACAIQQN0awsiADYCLCAFIAYoAAAiCDYCKCAHRSAEIAlLcg0AIAQgCiAIIAB0IAt2QQJ0aiIILwEAOwAAIAUgBSgCLCAILQACaiIANgIsIAQgCC0AA2ohBAwBCwsDQCAEIAlLDQEgBCAKIAUoAiggAHQgC3ZBAnRqIggvAQA7AAAgBSAFKAIsIAgtAAJqIgA2AiwgBCAILQADaiEEDAALAAsCQCAEIA1PDQAgBCAKIAUoAiggAHRBACAOa3ZBAnRqIgAtAAA6AAAgBQJ/IAAtAANBAUYEQCAFKAIsIAAtAAJqDAELIAUoAiwiBEEfSw0BQSAgBCAALQACaiIAIABBIE8bCzYCLAsCQAJAIAwgAmsiBkEETwRAIAxBA2shB0EAIA5rQR9xIQggBSgCGCEAA0AgAEEhTwRAIAVBsBo2AhwMAwsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIGNgIcQQEhCSAAQQdxDAELIAQgBSgCICINRg0DIAUgBCAAQQN2IgYgBCANayAEIAZrIA1PIgkbIgRrIgY2AhwgACAEQQN0awsiADYCGCAFIAYoAAAiBDYCFCAJRSACIAdPcg0CIAIgCiAEIAB0IAh2QQJ0aiIALwEAOwAAIAUgBSgCGCAALQACaiIENgIYIAIgAC0AA2oiDSAKIAUoAhQgBHQgCHZBAnRqIgIvAQA7AAAgBSAFKAIYIAItAAJqIgA2AhggDSACLQADaiECDAALAAsgBSgCGCIAQSFPBEAgBUGwGjYCHAwCCyAFKAIcIgggBSgCJE8EQCAFIABBB3EiBDYCGCAFIAggAEEDdmsiADYCHCAFIAAoAAA2AhQgBCEADAILIAggBSgCICIERg0BIAUgACAIIARrIABBA3YiACAIIABrIARJGyIEQQN0ayIANgIYIAUgCCAEayIENgIcIAUgBCgAADYCFAwBCyAMIAJrIQYLAkAgBkECSQ0AIAxBAmshDUEAIA5rQR9xIQcDQAJAIABBIU8EQCAFQbAaNgIcDAELIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBjYCHEEBIQggAEEHcQwBCyAEIAUoAiAiCEYNASAFIAQgAEEDdiIGIAQgCGsgBCAGayAITyIIGyIEayIGNgIcIAAgBEEDdGsLIgA2AhggBSAGKAAAIgQ2AhQgCEUgAiANS3INACACIAogBCAAdCAHdkECdGoiBC8BADsAACAFIAUoAhggBC0AAmoiADYCGCACIAQtAANqIQIMAQsLA0AgAiANSw0BIAIgCiAFKAIUIAB0IAd2QQJ0aiIELwEAOwAAIAUgBSgCGCAELQACaiIANgIYIAIgBC0AA2ohAgwACwALAkAgAiAMTw0AIAIgCiAFKAIUIAB0QQAgDmt2QQJ0aiIALQAAOgAAIAUCfyAALQADQQFGBEAgBSgCGCAALQACagwBCyAFKAIYIgJBH0sNAUEgIAIgAC0AAmoiACAAQSBPGws2AhgLAkAgESADa0EETwRAQQAgDmtBH3EhBCAFKAIEIQADQCAAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASECIABBB3EMAQsgAiAFKAIMIgxGDQMgBSACIABBA3YiCCACIAxrIAIgCGsgDE8iAhsiDGsiBjYCCCAAIAxBA3RrCyIANgIEIAUgBigAACIMNgIAIAJFIAMgEk9yDQIgAyAKIAwgAHQgBHZBAnRqIgAvAQA7AAAgBSAFKAIEIAAtAAJqIgI2AgQgAyAALQADaiIDIAogBSgCACACdCAEdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACyAFKAIEIgBBIU8EQCAFQbAaNgIIDAELIAUoAggiBCAFKAIQTwRAIAUgAEEHcSICNgIEIAUgBCAAQQN2ayIANgIIIAUgACgAADYCACACIQAMAQsgBCAFKAIMIgJGDQAgBSAAIAQgAmsgAEEDdiIAIAQgAGsgAkkbIgJBA3RrIgA2AgQgBSAEIAJrIgI2AgggBSACKAAANgIACwJAIBEgA2tBAkkNACARQQJrIQRBACAOa0EfcSEMA0ACQCAAQSFPBEAgBUGwGjYCCAwBCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASEJIABBB3EMAQsgAiAFKAIMIghGDQEgBSACIABBA3YiDSACIAhrIAIgDWsgCE8iCRsiAmsiBjYCCCAAIAJBA3RrCyIANgIEIAUgBigAACICNgIAIAlFIAMgBEtyDQAgAyAKIAIgAHQgDHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAELCwNAIAMgBEsNASADIAogBSgCACAAdCAMdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACwJAIAMgEU8NACADIAogBSgCACAAdEEAIA5rdkECdGoiAi0AADoAACACLQADQQFGBEAgBSgCBCACLQACaiEADAELIAUoAgQiAEEfSw0AQSAgACACLQACaiIAIABBIE8bIQALQWxBbEFsQWxBbEFsQWxBbCABIABBIEcbIAUoAgggBSgCDEcbIAUoAhhBIEcbIAUoAhwgBSgCIEcbIAUoAixBIEcbIAUoAjAgBSgCNEcbIAUoAkBBIEcbIAUoAkQgBSgCSEcbIQYMAQtBbCEGCyAFQdAAaiQAIAYLGQAgACgCCCAAKAIQSQRAQQMPCyAAEAxBAAvzHAEWfyMAQdAAayIFJABBbCEIAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgYgAi8AACIKIAIvAAIiCWpqQQZqIhJJDQAgACABQQNqQQJ2IgtqIgcgC2oiDiALaiILIAAgAWoiD0sNACAELwECIQwgBUE8aiACQQZqIgIgChAIIghBiH9LDQEgBUEoaiACIApqIgIgCRAIIghBiH9LDQEgBUEUaiACIAlqIgIgBhAIIghBiH9LDQEgBSACIAZqIAMgEmsQCCIIQYh/Sw0BIARBBGohCiAPQQNrIRICQCAPIAtrQQRJBEAgCyEDIA4hAiAHIQQMAQtBACAMa0EfcSEIQQAhBiALIQMgDiECIAchBANAIAZBAXEgAyAST3INASAKIAUoAjwiBiAFKAJAIgl0IAh2QQF0aiINLQAAIRAgACANLQABOgAAIAogBSgCKCINIAUoAiwiEXQgCHZBAXRqIhMtAAAhFSAEIBMtAAE6AAAgCiAFKAIUIhMgBSgCGCIWdCAIdkEBdGoiFC0AACEXIAIgFC0AAToAACAKIAUoAgAiFCAFKAIEIhh0IAh2QQF0aiIZLQAAIRogAyAZLQABOgAAIAogBiAJIBBqIgZ0IAh2QQF0aiIJLQABIRAgBSAGIAktAABqNgJAIAAgEDoAASAKIA0gESAVaiIGdCAIdkEBdGoiCS0AASENIAUgBiAJLQAAajYCLCAEIA06AAEgCiATIBYgF2oiBnQgCHZBAXRqIgktAAEhDSAFIAYgCS0AAGo2AhggAiANOgABIAogFCAYIBpqIgZ0IAh2QQF0aiIJLQABIQ0gBSAGIAktAABqNgIEIAMgDToAASADQQJqIQMgAkECaiECIARBAmohBCAAQQJqIQAgBUE8ahATIAVBKGoQE3IgBUEUahATciAFEBNyQQBHIQYMAAsACyAAIAdLIAQgDktyDQBBbCEIIAIgC0sNAQJAIAcgAGtBBE4EQCAHQQNrIRBBACAMa0EfcSENA0AgBSgCQCIGQSFPBEAgBUGwGjYCRAwDCyAFAn8gBSgCRCIIIAUoAkxPBEAgBSAIIAZBA3ZrIgg2AkRBASEJIAZBB3EMAQsgCCAFKAJIIglGDQMgBSAIIAZBA3YiESAIIAlrIAggEWsgCU8iCRsiEWsiCDYCRCAGIBFBA3RrCyIGNgJAIAUgCCgAACIINgI8IAlFIAAgEE9yDQIgCiAIIAZ0IA12QQF0aiIILQABIQkgBSAGIAgtAABqNgJAIAAgCToAACAKIAUoAjwgBSgCQCIGdCANdkEBdGoiCC0AASEJIAUgBiAILQAAajYCQCAAIAk6AAEgAEECaiEADAALAAsgBSgCQCIGQSFPBEAgBUGwGjYCRAwBCyAFKAJEIgkgBSgCTE8EQCAFIAZBB3EiCDYCQCAFIAkgBkEDdmsiBjYCRCAFIAYoAAA2AjwgCCEGDAELIAkgBSgCSCIIRg0AIAUgBiAJIAhrIAZBA3YiBiAJIAZrIAhJGyIIQQN0ayIGNgJAIAUgCSAIayIINgJEIAUgCCgAADYCPAtBACAMa0EfcSEIA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIJIAUoAkxPBEAgBSAJIAZBA3ZrIgw2AkRBASEJIAZBB3EMAQsgCSAFKAJIIgxGDQEgBSAJIAZBA3YiDSAJIAxrIAkgDWsgDE8iCRsiDWsiDDYCRCAGIA1BA3RrCyIGNgJAIAUgDCgAACIMNgI8IAlFIAAgB09yDQAgCiAMIAZ0IAh2QQF0aiIJLQABIQwgBSAGIAktAABqNgJAIAAgDDoAACAAQQFqIQAgBSgCQCEGDAELCwNAIAAgB09FBEAgCiAFKAI8IAUoAkAiBnQgCHZBAXRqIgktAAEhDCAFIAYgCS0AAGo2AkAgACAMOgAAIABBAWohAAwBCwsCQCAOIARrQQROBEAgDkEDayEJA0AgBSgCLCIAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIHIAUoAjhPBEAgBSAHIABBA3ZrIgY2AjBBASEHIABBB3EMAQsgByAFKAI0IgZGDQMgBSAHIABBA3YiDCAHIAZrIAcgDGsgBk8iBxsiDGsiBjYCMCAAIAxBA3RrCyIANgIsIAUgBigAACIGNgIoIAdFIAQgCU9yDQIgCiAGIAB0IAh2QQF0aiIHLQABIQYgBSAAIActAABqNgIsIAQgBjoAACAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAEgBEECaiEEDAALAAsgBSgCLCIAQSFPBEAgBUGwGjYCMAwBCyAFKAIwIgYgBSgCOE8EQCAFIABBB3EiBzYCLCAFIAYgAEEDdmsiADYCMCAFIAAoAAA2AiggByEADAELIAYgBSgCNCIHRg0AIAUgACAGIAdrIABBA3YiACAGIABrIAdJGyIHQQN0ayIANgIsIAUgBiAHayIHNgIwIAUgBygAADYCKAsDQAJAIABBIU8EQCAFQbAaNgIwDAELIAUCfyAFKAIwIgcgBSgCOE8EQCAFIAcgAEEDdmsiBjYCMEEBIQcgAEEHcQwBCyAHIAUoAjQiBkYNASAFIAcgAEEDdiIJIAcgBmsgByAJayAGTyIHGyIJayIGNgIwIAAgCUEDdGsLIgA2AiwgBSAGKAAAIgY2AiggB0UgBCAOT3INACAKIAYgAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgAAIARBAWohBCAFKAIsIQAMAQsLA0AgBCAOT0UEQCAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAAgBEEBaiEEDAELCwJAIAsgAmtBBE4EQCALQQNrIQ4DQCAFKAIYIgBBIU8EQCAFQbAaNgIcDAMLIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBDYCHEEBIQYgAEEHcQwBCyAEIAUoAiAiB0YNAyAFIAQgAEEDdiIGIAQgB2sgBCAGayAHTyIGGyIHayIENgIcIAAgB0EDdGsLIgA2AhggBSAEKAAAIgQ2AhQgBkUgAiAOT3INAiAKIAQgAHQgCHZBAXRqIgQtAAEhByAFIAAgBC0AAGo2AhggAiAHOgAAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAASACQQJqIQIMAAsACyAFKAIYIgBBIU8EQCAFQbAaNgIcDAELIAUoAhwiByAFKAIkTwRAIAUgAEEHcSIENgIYIAUgByAAQQN2ayIANgIcIAUgACgAADYCFCAEIQAMAQsgByAFKAIgIgRGDQAgBSAAIAcgBGsgAEEDdiIAIAcgAGsgBEkbIgRBA3RrIgA2AhggBSAHIARrIgQ2AhwgBSAEKAAANgIUCwNAAkAgAEEhTwRAIAVBsBo2AhwMAQsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIENgIcQQEhBiAAQQdxDAELIAQgBSgCICIHRg0BIAUgBCAAQQN2Ig4gBCAHayAEIA5rIAdPIgYbIgdrIgQ2AhwgACAHQQN0awsiADYCGCAFIAQoAAAiBDYCFCAGRSACIAtPcg0AIAogBCAAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAAgAkEBaiECIAUoAhghAAwBCwsDQCACIAtPRQRAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAACACQQFqIQIMAQsLAkAgDyADa0EETgRAA0AgBSgCBCIAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgQ2AghBASECIABBB3EMAQsgAiAFKAIMIgRGDQMgBSACIABBA3YiCyACIARrIAIgC2sgBE8iAhsiC2siBDYCCCAAIAtBA3RrCyIANgIEIAUgBCgAACIENgIAIAJFIAMgEk9yDQIgCiAEIAB0IAh2QQF0aiICLQABIQQgBSAAIAItAABqNgIEIAMgBDoAACAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAEgA0ECaiEDDAALAAsgBSgCBCIAQSFPBEAgBUGwGjYCCAwBCyAFKAIIIgQgBSgCEE8EQCAFIABBB3EiAjYCBCAFIAQgAEEDdmsiADYCCCAFIAAoAAA2AgAgAiEADAELIAQgBSgCDCICRg0AIAUgACAEIAJrIABBA3YiACAEIABrIAJJGyICQQN0ayIANgIEIAUgBCACayICNgIIIAUgAigAADYCAAsDQAJAIABBIU8EQCAFQbAaNgIIDAELIAUCfyAFKAIIIgIgBSgCEE8EQCAFIAIgAEEDdmsiBDYCCEEBIQIgAEEHcQwBCyACIAUoAgwiBEYNASAFIAIgAEEDdiILIAIgBGsgAiALayAETyICGyILayIENgIIIAAgC0EDdGsLIgA2AgQgBSAEKAAAIgQ2AgAgAkUgAyAPT3INACAKIAQgAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgAAIANBAWohAyAFKAIEIQAMAQsLA0AgAyAPT0UEQCAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAAgA0EBaiEDDAELC0FsQWxBbEFsQWxBbEFsQWwgASAFKAIEQSBHGyAFKAIIIAUoAgxHGyAFKAIYQSBHGyAFKAIcIAUoAiBHGyAFKAIsQSBHGyAFKAIwIAUoAjRHGyAFKAJAQSBHGyAFKAJEIAUoAkhHGyEIDAELQWwhCAsgBUHQAGokACAICxoAIAAEQCABBEAgAiAAIAERBQAPCyAAEAILCyoBAn8jAEEQayIAJAAgAEEANgIIIABCADcDACAAEBchASAAQRBqJAAgAQvWAQECfwJAIAAoAgAiAUUgACgCBEVzDQBBwOwFIAEgACgCCBAYIgFFDQAgASAAKQIANwL86gEgAUGE6wFqIAAoAgg2AgAgAUEANgKc6wEgAUEANgKQ6wEgAUEANgLU6wEgAUEANgLE6wEgAUIANwKk6wEgAUEANgK46QEgAUEANgK87AUgAUIANwK86wEgAUEANgKs6wEgAUIBNwKU6wEgAUIANwPo6wEgAUGBgIDAADYCzOsBIAFCADcC7OoBIAFBADYCuOsBIAFCADcDsOsBIAEhAgsgAgsVACABBEAgAiAAIAERBwAPCyAAEAELrgEBBH8CQCAARQ0AIAAoApDrAQRAQUAPCyAAKAKE6wEhAiAAKAKA6wEhASAAEBogACgCwOsBIAEgAhAVIABBADYCwOsBIAAoAqzrASIDBEACQAJAAkACQCADKAIAIgQEQCABRQ0CIAIgBCABEQUADAELIAFFDQILIAIgAyABEQUADAILIAQQAgsgAxACCyAAQQA2AqzrAQsgAQRAIAIgACABEQUADAELIAAQAgtBAAtSAQN/AkAgACgCmOsBIgFFDQAgASgCACABKAK01QEiAiABKAK41QEiAxAVIAIEQCADIAEgAhEFAAwBCyABEAILIABBADYCqOsBIABCADcDmOsBC5QFAgR/An4jAEEQayIGJAACQCABIAJFckUEQEF/IQQMAQsCQEEBQQUgAxsiBCACSwRAIAJFIANBAUZyDQIgBkGo6r5pNgIMIAJFIgBFBEAgBkEMaiABIAL8CgAACyAGKAIMQajqvmlGDQIgBkHQ1LTCATYCDCAARQRAIAZBDGogASAC/AoAAAsgBigCDEFwcUHQ1LTCAUYNAgwBCyAAQQBBMPwLAEEBIQUCQCADQQFGDQAgAyEFIAEoAAAiA0Go6r5pRg0AIANBcHFB0NS0wgFHDQFBCCEEIAJBCEkNAiAAQQE2AhQgASgAACECIABBCDYCGCAAIAJB0NS0wgFrNgIcIAAgATUABDcDAEEAIQQMAgsgAiABIAIgBRAcIgJJBEAgAiEEDAILIAAgAjYCGCABIARqIgVBAWstAAAiAkEIcQRAQXIhBAwCCyACQSBxIgNFBEAgBS0AACIFQacBSwRAQXAhBAwDCyAFQQdxrUIBIAVBA3ZBCmqthiIIQgOIfiAIfCEJIARBAWohBAsgAkEGdiEFIAJBAnYhBwJAAkACQAJAIAJBA3EiAkEBaw4DAAECAwsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAdBAXEhBwJ+AkACQAJAAkAgBUEBaw4DAQIDAAtCfyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshCCAAIAc2AiAgACACNgIcIAAgCDcDAEEAIQQgAEEANgIUIAAgCCAJIAMbIgg3AwggAEKAgAggCCAIQoCACFobPgIQDAELQXYhBAsgBkEQaiQAIAQLXwEBf0G4fyEDIAFBAUEFIAIbIgFPBH8gACABakEBay0AACIAQQNxQQJ0QcAaaigCACABaiAAQQR2QQxxQdAaaigCAGogAEEgcSIBRWogAUEFdiAAQcAASXFqBUG4fwsLzQECA38CfiMAQTBrIgMkAAJAA0AgAUEFTwRAAkAgACgAAEFwcUHQ1LTCAUYEQEJ+IQUgAUEISQ0EIAAoAAQiBEF3Sw0EIARBCGoiAiABSw0EIARBgX9JDQEMBAsgAyAAIAFBABAbIQJCfiADKQMAQgAgAygCFEEBRxsgAhsiBUJ9Vg0DIAUgBnwiBiAFVCECQn4hBSACDQMgACABQQAQHiICQYh/Sw0DCyABIAJrIQEgACACaiEADAELC0J+IAYgARshBQsgA0EwaiQAIAUL4gEBAn8jAEFAaiIDJAACQAJAIAFBCEkgAnINACAAKAAAQXBxQdDUtMIBRw0AQXJBuH8gACgABCIAQQhqIgIgASACSRsgAEF3SxshAgwBCyADQRBqIAAgASACEBsiAkGIf0sNAAJAIAINACABIAMoAigiAmshASAAIAJqIQQDQCAEIAEgA0EEahAfIgJBiH9LDQIgASACQQNqIgJJDQEgASACayEBIAIgBGohBCADKAIIRQ0ACyADKAIwBH8gAUEESQ0BIARBBGoFIAQLIABrIQIMAQtBuH8hAgsgA0FAayQAIAILZAEBf0G4fyEDAkAgAUEDSQ0AIAAtAAIhASACIAAvAAAiAEEBcTYCBCACIABBAXZBA3EiAzYCACACIAAgAUEQdHJBA3YiADYCCAJAAkAgA0EBaw4DAgEAAQtBbA8LIAAhAwsgAwtNAQF/AkAgAkUNACABIAAoAqzpASICRg0AIAAgAjYCuOkBIAAgATYCrOkBIAAoArDpASEDIAAgATYCsOkBIAAgASADIAJrajYCtOkBCwsyAAJAAkACQCAAKAKo6wFBAWoOAwIAAQALIAAQGkEADwsgAEEANgKo6wELIAAoApzrAQv4CgIXfwF+IwBBgAFrIgkkAAJ/IAVFBEBBAAwBCyAFKAIIIQ0gBSgCBAsiD0EARyANQQBHcSEXIABBrNABaiEYIABBoDBqIRkgAEG40AFqIRAgAEGYIGohGiANQQhrIRsgAEGo0ABqIRwgD0EIaiERIA0gD2ohDiAAQRBqIRIgAEGQ6gFqIRMgASEMAkACQAJAA0BBAUEFIAAoAuzqASIKGyELAkADQCAEIAtJDQECQCAEQQRJIApyDQAgAygAAEFwcUHQ1LTCAUcNAEG4fyEIIARBCEkNBiADKAAEIgdBd0sEQEFyIQgMBwsgBCAHQQhqIgZJDQYgB0GAf0sEQCAGIQgMBwsgBCAGayEEIAMgBmohAwwBCwsCQCAFBEAgACAFECMMAQsgABAkIBdFDQAgDyEHAkAgDUEISQ0AIAcoAABBt8jC4X5HDQAgACAHKAAENgKg6wFBYiEIIA1BCEYNBiAcIBEgGyASEA4iBkGIf0sNBiAJQR82AnwgCSAJQfwAaiIVIAlB+ABqIhYgBiARaiIGIA4gBmsQBiIHQYh/Sw0GIAkoAnwiCkEfSw0GIAkoAngiC0EJTw0GIBogCSAKQYAKQYALIAsgEBAlIAlBNDYCfCAJIBUgFiAGIAdqIgYgDiAGaxAGIgdBiH9LDQYgCSgCfCIKQTRLDQYgCSgCeCILQQpPDQYgGSAJIApBoAtBgA0gCyAQECUgCUEjNgJ8IAkgFSAWIAYgB2oiBiAOIAZrEAYiB0GIf0sNBiAJKAJ8IgpBI0sNBiAJKAJ4IgtBCk8NBiASIAkgCkHADUHQDiALIBAQJSAGIAdqIgZBDGoiByAOSw0GIA4gB2shCkEAIQcDQCAHQQNHBEAgBigAACILQQFrIApPDQggGCAHQQJ0aiALNgIAIAdBAWohByAGQQRqIQYMAQsLIAYgD2siBkGIf0sNBiAAQoGAgIAQNwOI6gEgBiAPaiEHCyAAIAAoAqzpASIGNgK46QEgACgCsOkBIQggACAHNgKw6QEgACAONgKs6QEgACAHIAggBmtqNgK06QELIAAgDCACECBBuH8hCCAEQQVBCSAAKALs6gEiBhtJDQQgA0EBQQUgBhsgBhAcIgdBiH9LBEAgByEGDAQLIAQgB0EDakkNBCAAIAMgBxAmIgZBiH9LDQMgACgCuOsBIgYEQCAAIAAoAtDpASIIIAYgBiAISxs2AtDpAQsgAiAMaiEKIAQgB2shBCADIAdqIQMgDCEHA0AgAyAEIAkQHyIIQYh/SwRAIAghBgwFCyAIIARBA2siC0sEQEG4fyEGDAULIANBA2oiAyAKIAMgCkkbIAogAyAHTxshBEFsIQYCQAJAAkACQAJAAkACQAJAIAkoAgAOAwECAAwLIAAgByAEIAdrIAMgCEEAECchBgwECyAIIAogB2tLDQkgB0UEQCAIDQIMBQsgCCIGRQ0FIAcgAyAG/AoAAAwFCyAJKAIIIgYgBCAHa0sNCCAHDQEgBkUNAwtBtn8hBgwICyAGRQ0AIAcgAy0AACAG/AsACyAGQYh/Sw0GDAELQQAhBgsgACgC9OoBBEAgEyAHIAYQKAsgCyAIayEEIAMgCGohAyAGIAdqIQcgCSgCBEUNAAsgACkDwOkBIh1Cf1EgHSAHIAxrrFFyRQRAQWwhCAwFCyAAKALg6QEEQEFqIQggBEEESQ0FIAAoAvDqAUUEQCADKAAAIBMQKadHDQYLIARBBGshBCADQQRqIQMLIAcgDGsiBkGJf08NAyACIAZrIQIgBiAMaiEMQQEhFAwBCwsgBARAQbh/IQgMAwsgDCABayEIDAILQbp/IQYLQbh/IAYgBkF2RhsgBiAUGyEICyAJQYABaiQAIAgL4gEBAX8gAQRAIAAgACgCuOkBIAEoAgQgASgCCGpHNgKk6wEgABAkIAAgASgCqNUBNgKg6wEgACABKAIEIgI2ArTpASAAIAI2ArDpASAAIAIgASgCCGoiAjYCrOkBIAAgAjYCuOkBIAEoAqzVAQRAIABCgYCAgBA3A4jqASAAIAFBpNAAajYCDCAAIAFBlCBqNgIIIAAgAUGcMGo2AgQgACABQQxqNgIAIAAgASgCqNABNgKs0AEgACABKAKs0AE2ArDQASAAIAEoArDQATYCtNABDwsgAEIANwOI6gEPCyAAECQLuAEAIABCADcCrOkBIABCADcD8OkBIABBjICA4AA2AqhQIABBADYCoOsBIABCADcDiOoBIABBATYClOsBIABCAzcDgOoBIABBtOkBakIANwIAIABB+OkBakIANwMAIABB9A4pAgA3AqzQASAAQbTQAWpB/A4oAgA2AgAgACAAQRBqNgIAIAAgAEGgMGo2AgQgACAAQZggajYCCCAAIABBqNAAajYCDCAAQQFBBSAAKALs6gEbNgK86QELnAUCCX8BfiAAQQxqIQ8gAkEBaiENQYCAAiAFdEEQdiEMQQAhAkEBIQdBASAFdCIKQQFrIg4hCQNAIAIgDUZFBEACQCABIAJBAXQiC2ovAQAiCEH//wNGBEAgDyAJQQN0aiACNgIAIAlBAWshCUEBIQgMAQsgB0EAIAwgCMFKGyEHCyAGIAtqIAg7AQAgAkEBaiECDAELCyAAIAU2AgQgACAHNgIAAkAgCSAORgRAIAZB6gBqIQxBACEJQQAhBwNAIAkgDUYEQCAKQQN2IApBAXZqQQNqIgFBAXQhCUEAIQhBACEHA0AgByAKTw0EIAcgDGohDUEAIQIDQCACQQJGRQRAIA8gASACbCAIaiAOcUEDdGogAiANai0AADYCACACQQFqIQIMAQsLIAdBAmohByAIIAlqIA5xIQgMAAsABSABIAlBAXRqLgEAIQggByAMaiILIBA3AABBCCECA0AgAiAITkUEQCACIAtqIBA3AAAgAkEIaiECDAELCyAQQoGChIiQoMCAAXwhECAJQQFqIQkgByAIaiEHDAELAAsACyAKQQN2IApBAXZqQQNqIQxBACEHQQAhCANAIAcgDUYNAUEAIQIgASAHQQF0ai4BACILQQAgC0EAShshCwNAIAIgC0ZFBEAgDyAIQQN0aiAHNgIAA0AgCCAMaiAOcSIIIAlLDQALIAJBAWohAgwBCwsgB0EBaiEHDAALAAsgAEEIaiEHIAVBH2shBUEAIQgDQCAIIApGRQRAIAYgByAIQQN0aiIAKAIEIgFBAXRqIgIgAi8BACICQQFqOwEAIAAgBSACZ2oiCToAAyAAIAIgCXQgCms7AQAgACABIARqLQAAOgACIAAgAyABQQJ0aigCADYCBCAIQQFqIQgMAQsLC+sBACAAQcDpAWogASACIAAoAuzqARAbIgFBiH9NBH8gAQRAQbh/DwsCQCAAKAKw6wFBAUcNACAAKAKs6wFFDQAgABAqCwJAIAAoAtzpASIBRQ0AIAAoAqDrASABRg0AQWAPCwJAIAAoAuDpAQRAIAAgACgC8OoBIgFFNgL06gEgAQ0BIABBkOoBakEAQdgA/AsAIABC+erQ0OfJoeThADcDsOoBIABCz9bTvtLHq9lCNwOg6gEgAELW64Lu6v2J9eAANwOY6gEMAQsgAEEANgL06gELIAAgACkD8OkBIAKtfDcD8OkBQQAFIAELC8WoAQIofwF+IwBB0AJrIgYkAAJAAkAgACgClOsBIgcEfyAAKALQ6QEFQYCACAsgBEkNAAJAIARBAkkNACADLQAAIg5BA3EhESAHBH8gACgC0OkBBUGAgAgLIQwCQAJAAkACQAJAAkACQAJAAkACQCARQQFrDgMDAQACCyAAKAKI6gENAEFiIQgMCwsgBEEFSQ0IQQMhByADKAAAIQgCfwJ/AkACQAJAIA5BAnZBA3EiDkECaw4CAQIACyAIQQ52Qf8HcSEKIAhBBHZB/wdxIQkgDkEARwwDCyAIQRJ2IQogCEEEdkH//wBxIQlBBAwBCyADLQAEQQp0IAhBFnZyIQogCEEEdkH//w9xIQlBBQshB0EBCyELQbp/IQggAUEBIAkbRQ0KIAkgDEsNCCAJQQZJIAtxBEBBaCEIDAsLIAcgCmoiDyAESw0IIAwgAiACIAxLGyIOIAlJDQogACABIAIgCSAFIA5BABArAkAgACgCpOsBRSAJQYEGSXINAEEAIQgDQCAIQYOAAUsNASAIQUBrIQgMAAsACyARQQNGBEAgAyAHaiEOIAAoAgwiBS0AAUEIdCEHIAAoAvzrASEIIAtFBEAgBwRAIAZB4AFqIA4gChAIIgxBiH9LDQkgBUEEaiEOIAggCWohDSAFLwECIRIgCUEETwRAIA1BA2shFkEAIBJrQR9xIRMgBigC6AEhBSAGKALsASEHIAYoAvABIRAgBigC4AEhCyAGKALkASEMA0AgDEEgSwRAQbAaIQUMCgsCQCAFIBBPBEAgDEEHcSEKIAxBA3YhC0EBIQwMAQsgBSAHRg0KIAwgDEEDdiIKIAUgB2sgBSAKayAHTyIMGyILQQN0ayEKCyAFIAtrIgUoAAAhCyAMRSAIIBZPcg0IIAggDiALIAp0IBN2QQJ0aiIMLwEAOwAAIAggDC0AA2oiCCAOIAsgCiAMLQACaiIMdCATdkECdGoiCi8BADsAACAIIAotAANqIQggDCAKLQACaiEMDAALAAsgBigC5AEiDEEhTwRAIAZBsBo2AugBDAkLIAYoAugBIgcgBigC8AFPBEAgBiAMQQdxIgU2AuQBIAYgByAMQQN2ayIHNgLoASAGIAcoAAA2AuABIAUhDAwJCyAHIAYoAuwBIgVGDQggBiAMIAcgBWsgDEEDdiIKIAcgCmsgBUkbIgVBA3RrIgw2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABDAgLIAggCSAOIAogBRARIQwMCAsgBwRAIAggCSAOIAogBRASIQwMCAsgCCAJIA4gCiAFEBQhDAwHCyAAQazVAWohDiADIAdqIQUgAEGo0ABqIQggACgC/OsBIQcgC0UEQCAIIAUgCiAOEA0iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBEhDAwHCyAJRQRAQbp/IQwMBwsgCkUEQEFsIQwMBwtBDyELIAlBCHYiDCAJIApLBH8gCkEEdCAJbgVBDwtBBHQiDUGMCGooAgBsIA1BiAhqKAIAaiILQQV2IAtqIA1BgAhqKAIAIA1BhAhqKAIAIAxsakkEQCAIIAUgCiAOEA4iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBIhDAwHCyAIIAUgCiAOEA0iDEGIf0sNBiAKIAxNDQIgByAJIAUgDGogCiAMayAIEBQhDAwGC0ECIQkCfwJAAkACQCAOQQJ2QQNxQQFrDgMBAAIAC0EBIQkgDkEDdgwCCyADLwAAQQR2DAELIARBAkYNCEEDIQkgAy8AACADLQACQRB0ckEEdgshEEG6fyEIIAFBASAQG0UNCSAMIBBJDQcgAiAQSQ0JIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAQgCSAQaiIPQSBqSQRAIAQgD0kNCCADIAlqIQUgACgC/OsBIQgCQCAAKAKE7AFBAkYEQCAQQYCABGsiDgRAIAggBSAO/AoAAAsgAEGI7AFqIAUgDmpBgIAE/AoAAAwBCyAQRQ0AIAggBSAQ/AoAAAsgACAQNgKI6wEgACAAKAL86wE2AvjqAQwHCyAAQQA2AoTsASAAIBA2AojrASAAIAMgCWoiBTYC+OoBIAAgBSAQajYCgOwBDAYLAn8CQAJAAkAgDkECdkEDcUEBaw4DAQACAAsgDkEDdiEQQQEMAgsgBEECRg0IIAMvAABBBHYhEEECDAELIARBBEkNByADLwAAIAMtAAJBEHRyQQR2IRBBAwshCUG6fyEIIAFBASAQG0UNCCAMIBBJDQYgAiAQSQ0IIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAMgCWoiDi0AACEFIAAoAvzrASEIAkAgACgChOwBQQJGBEAgEEGAgARrIgcEQCAIIAUgB/wLAAsgAEGI7AFqIA4tAABBgIAE/AsADAELIBBFDQAgCCAFIBD8CwALIAAgEDYCiOsBIAAgACgC/OsBNgL46gEgCUEBaiEPDAULQbh/IQwMAwsgCiEMCyAGIAw2AuQBIAYgBTYC6AEgBiALNgLgAQsCQCANIAhrQQJJDQAgDUECayEHQQAgEmtBH3EhCgNAAkAgDEEhTwRAIAZBsBo2AugBDAELIAYCfyAGKALoASIFIAYoAvABTwRAIAYgBSAMQQN2ayIFNgLoAUEBIRkgDEEHcQwBCyAFIAYoAuwBIgtGDQEgBiAFIAxBA3YiEyAFIAtrIAUgE2sgC08iGRsiC2siBTYC6AEgDCALQQN0awsiDDYC5AEgBiAFKAAAIgU2AuABIBlFIAcgCElyDQAgCCAOIAUgDHQgCnZBAnRqIgUvAQA7AAAgBiAGKALkASAFLQACaiIMNgLkASAIIAUtAANqIQgMAQsLA0AgByAISQ0BIAggDiAGKALgASAMdCAKdkECdGoiBS8BADsAACAGIAYoAuQBIAUtAAJqIgw2AuQBIAggBS0AA2ohCAwACwALAkAgCCANTw0AIAggDiAGKALgASAMdEEAIBJrdkECdGoiBS0AADoAACAFLQADQQFGBEAgBigC5AEgBS0AAmohDAwBCyAGKALkASIMQR9LDQBBICAMIAUtAAJqIgUgBUEgTxshDAtBbEFsIAkgDEEgRxsgBigC6AEgBigC7AFHGyEMCyAAKAKE7AFBAkYEQCAAQYjsAWogACgCgOwBQYCABGtBgIAE/AoAACAJQYCABGsiBQRAIAAoAvzrASIIQeD/A2ogCCAF/AoAAAsgACAAKAL86wFB4P8DajYC/OsBIAAgACgCgOwBQSBrNgKA7AELIAxBiH9LDQEgACAJNgKI6wEgAEEBNgKI6gEgACAAKAL86wE2AvjqASARQQJGBEAgACAAQajQAGo2AgwLIA8iCEGIf0sNAwsgACgClOsBBH8gACgC0OkBBUGAgAgLIQUgBCAPRg0BIAQgD2shDiAAKAK06QEhCyADIARqIQkgACgCpOsBIQcCfwJAAn8gAyAPaiIELQAAIgzAIgNBAE4EQCAEQQFqDAELIANBf0YEQCAOQQNJDQUgBEEDaiEDIAQvAAFBgP4BaiEMDAILIA5BAUYNBCAELQABIAxBCHRyQYCAAmshDCAEQQJqCyEDIAwNAEFsIQggAyAJRw0EQQAhDCAODAELQbh/IQggA0EBaiIKIAlLDQMgAy0AACIDQQNxDQEgAEEQaiAAIANBBnZBI0EJIAogCSAKa0HADUHQDkGADyAAKAKM6gEgByAMIABBrNUBaiINECwiCEGIf0sNASAAQZggaiAAQQhqIANBBHZBA3FBH0EIIAggCmoiCiAJIAprQYAKQYALQZATIAAoAozqASAAKAKk6wEgDCANECwiEUGIf0sNAUFsIQggAEGgMGogAEEEaiADQQJ2QQNxQTRBCSAKIBFqIgMgCSADa0GgC0GADUGgFSAAKAKM6gEgACgCpOsBIAwgDRAsIglBiH9LDQMgAyAJaiAEawsiCEGIf0sNAgJAIAFBAEcgAkEAR3FFIAxBAEpxDQACQAJAIAEgAiAFIAIgBUkbIgNBACADQQBKG2ogC2siA0H8//8fTQRAIAcgA0GBgIAISXIgDEEJSHINAiAGQeABaiAAKAIIIAwQLQwBCyAGQeABaiAAKAIIIAwQLSAGKALkAUEZSyEbIAcNAQsgBigC4AFBE0shBwsgDiAIayEDIAQgCGohBSAAQQA2AqTrASAAKAKE7AEhBAJAIAcEQAJ/IARBAUYEQCAAKAL86wEMAQsgASACQQAgAkEAShtqCyEVIAYgACgC+OoBIgg2AswCIAAoAoDsASESIAxFBEAgASECDAILIAAoArjpASEUIAAoArTpASEXIAAoArDpASEOIABBATYCjOoBIABBrNABaiEkIAZB1AFqIRxBACEEA0AgBEEDRkUEQCAcIARBAnQiAmogAiAkaigCADYCACAEQQFqIQQMAQsLQWwhCCAGQagBaiICIAUgAxAIQYh/Sw0FIAZBvAFqIAIgACgCABAuIAZBxAFqIAIgACgCCBAuIAZBzAFqIAIgACgCBBAuQQggDCAMQQhOGyIlQQAgJUEAShshGSAMQQFrISYgASAOayEdIAYoArABIQQgBigC2AEhByAGKALUASEPIAYoAqwBIQMgBigCtAEhCyAGKAK4ASEYIAYoAsgBIScgBigC0AEhKCAGKALAASEpIAYoAqgBIQIgBigCxAEhEyAGKALMASEWIAYoArwBIR8gG0UhKkEAIRADQCAPIREgECAZRgRAIAYgFjYCzAEgBiAfNgK8ASAGIAQ2ArABIAYgEzYCxAEgBiACNgKoASAAQZjsAWohEyAAQYjsBWohFiAAQYjsAWohGCAVQSBrIRogG0UhHyABIQIDQCAMIBlHBEAgBigCwAEgBigCvAFBA3RqIgMtAAIhCiAGKALQASAGKALMAUEDdGoiBC0AAiERIAYoAsgBIAYoAsQBQQN0aiIFLQADIQ8gBC0AAyEbIAMtAAMhHiAFLwEAISEgBC8BACEiIAMvAQAhIyAFKAIEIQ0gAygCBCEQIAQoAgQhCQJAIAUtAAIiA0ECTwRAAkAgHyADQRlJckUEQCANIAYoAqgBIg0gBigCrAEiBHRBBSADa3ZBBXRqIQsCQCADIARqQQVrIgRBIU8EQCAGQbAaNgKwAQwBCyAGKAKwASIFIAYoArgBTwRAIAYgBEEHcSIDNgKsASAGIAUgBEEDdmsiBDYCsAEgBiAEKAAAIg02AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAAiDTYCqAELIAYgBEEFaiIHNgKsASALIA0gBHRBG3ZqIQsMAQsgBiAGKAKsASIEIANqIgc2AqwBIAYoAqgBIAR0QQAgA2t2IA1qIQsgB0EhTwRAIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiAHQQdxIgM2AqwBIAYgBCAHQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBwwBCyAEIAYoArQBIgNGDQAgBiAHIAQgA2sgB0EDdiIFIAQgBWsgA0kbIgNBA3RrIgc2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCyAGKQLUASEuIAYgCzYC1AEgBiAuNwLYAQwBCyAQRSEEIANFBEAgHCAQQQBHQQJ0aigCACEDIAYgHCAEQQJ0aigCACILNgLUASAGIAM2AtgBIAYoAqwBIQcMAQsgBiAGKAKsASIDQQFqIgc2AqwBAkACQCAEIA1qIAYoAqgBIAN0QR92aiIDQQNGBEAgBigC1AFBAWsiA0F/IAMbIQsMAQsgHCADQQJ0aigCACIEQX8gBBshCyADQQFGDQELIAYgBigC2AE2AtwBCyAGIAYoAtQBNgLYASAGIAs2AtQBCyAKIBFqIQMCQCARRQRAIAchBAwBCyAGIAcgEWoiBDYCrAEgBigCqAEgB3RBACARa3YgCWohCQsCQCADQRRJDQAgBEEhTwRAIAZBsBo2ArABDAELIAYoArABIgUgBigCuAFPBEAgBiAEQQdxIgM2AqwBIAYgBSAEQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAA2AqgBCwJAIApFBEAgBCEDDAELIAYgBCAKaiIDNgKsASAGKAKoASAEdEEAIAprdiAQaiEQCwJAIANBIU8EQEGwGiEEIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiADQQdxIgU2AqwBIAYgBCADQQN2ayIENgKwASAGIAQoAAA2AqgBIAUhAwwBCyAEIAYoArQBIgVGDQAgBiAEIAQgBWsgA0EDdiIHIAQgB2sgBUkbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAA2AqgBCwJAIBkgJkYNACAGIB5BAnRBsBlqKAIAIAYoAqgBIgVBACADIB5qIgNrdnEgI2o2ArwBIAYgG0ECdEGwGWooAgAgBUEAIAMgG2oiA2t2cSAiajYCzAECQCADQSFPBEBBsBohBCAGQbAaNgKwAQwBCyAGKAK4ASAETQRAIAYgA0EHcSIHNgKsASAGIAQgA0EDdmsiBDYCsAEgBiAEKAAAIgU2AqgBIAchAwwBCyAEIAYoArQBIgdGDQAgBiAEIAQgB2sgA0EDdiIFIAQgBWsgB0kbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAAiBTYCqAELIAYgAyAPaiIDNgKsASAGIA9BAnRBsBlqKAIAIAVBACADa3ZxICFqNgLEASADQSFPBEAgBkGwGjYCsAEMAQsgBigCuAEgBE0EQCAGIANBB3E2AqwBIAYgBCADQQN2ayIDNgKwASAGIAMoAAA2AqgBDAELIAQgBigCtAEiBUYNACAGIAMgBCAFayADQQN2IgMgBCADayAFSRsiA0EDdGs2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCwJAAkAgACgChOwBQQJGBEAgBigCzAIiBSAGQeABaiAZQQdxQQxsaiIKKAIAIgRqIg0gACgCgOwBIgNLBEAgAyAFRwRAIAMgBWsiAyAVIAJrSw0LIAIgBSADEC8gCiAEIANrIgQ2AgAgAiADaiECCyAGIBg2AswCIABBADYChOwBAkACQAJAIARBgIAESg0AIAIgCigCBCIPIARqIgdqIBpLDQAgB0EgaiAVIAJrTQ0BCyAGIAooAgg2AoABIAYgCikCADcDeCACIBUgBkH4AGogBkHMAmogFiAOIBcgFBAwIQcMAQsgBCAYaiERIAIgBGohAyAKKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCAEQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgBEEQa0ERSA0AIAJBIGohBCATIQ0DQCANKQAQIS4gBCANKQAYNwAIIAQgLjcAACANKQAgIS4gBCANKQAoNwAYIAQgLjcAECANQSBqIQ0gBEEgaiIEIANJDQALCyADIAVrIQQgBiARNgLMAiADIA5rIAVJBEAgBSADIBdrSw0PIBQgFCAEIA5rIgRqIg0gD2pPBEAgD0UNAiADIA0gD/wKAAAMAgtBACAEayIRBEAgAyANIBH8CgAACyAEIA9qIQ8gAyAEayEDIA4hBAsgBUEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BEUgNASADIA9qIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIAVBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIA9BCUkNACADIA9qIQ0gA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIA1JDQAMAgsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACAPQRlIDQAgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyANSQ0ACwsgB0GIf0sEQCAHIQgMDgsgCiALNgIIIAogCTYCBCAKIBA2AgAgECAdaiEEIBYhEgwDCyANQSBrIQMCQAJAIA0gEksNACACIAooAgQiESAEaiIHaiADSw0AIAdBIGogFSACa00NAQsgBiAKKAIINgKQASAGIAopAgA3A4gBIAIgFSADIAZBiAFqIAZBzAJqIBIgDiAXIBQQMSEHDAILIAIgBGohAyAKKAIIIQogBSkAACEuIAIgBSkACDcACCACIC43AAACQCAEQRFJDQAgBSkAECEuIAIgBSkAGDcAGCACIC43ABAgBEEQa0ERSA0AIAVBEGohBCACQSBqIQUDQCAEKQAQIS4gBSAEKQAYNwAIIAUgLjcAACAEKQAgIS4gBSAEKQAoNwAYIAUgLjcAECAEQSBqIQQgBUEgaiIFIANJDQALCyADIAprIQQgBiANNgLMAiADIA5rIApJBEAgCiADIBdrSw0NIBQgFCAEIA5rIgRqIgUgEWpPBEAgEUUNAyADIAUgEfwKAAAMAwtBACAEayINBEAgAyAFIA38CgAACyAEIBFqIREgAyAEayEDIA4hBAsgCkEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIBFBEUgNAiADIBFqIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwCCwJAIApBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIApBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIBFBCUkNASADIBFqIQogA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIApJDQAMAwsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACARQRlIDQEgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAKSQ0ACwwBCwJAAkAgBigCzAIiBCAGQeABaiAZQQdxQQxsaiIFKAIAIg1qIhEgEksNACACIAUoAgQiCiANaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAFKAIINgKgASAGIAUpAgA3A5gBIAIgFSAGQZgBaiAGQcwCaiASIA4gFyAUEDAhBwwBCyACIA1qIQMgBSgCCCEFIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAAkAgDUERSQ0AIAQpABAhLiACIAQpABg3ABggAiAuNwAQIA1BEGtBEUgNACAEQRBqIQQgAkEgaiEPA0AgBCkAECEuIA8gBCkAGDcACCAPIC43AAAgBCkAICEuIA8gBCkAKDcAGCAPIC43ABAgBEEgaiEEIA9BIGoiDyADSQ0ACwsgAyAFayEEIAYgETYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiINIApqTwRAIApFDQIgAyANIAr8CgAADAILQQAgBGsiEQRAIAMgDSAR/AoAAAsgBCAKaiEKIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAKQRFIDQEgAyAKaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyAKQQlJDQAgAyAKaiENIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSANSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgCkEZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgDUkNAAsLIAdBiH9LBEAgByEIDAsLIAZB4AFqIBlBB3FBDGxqIgMgCzYCCCADIAk2AgQgAyAQNgIAIBAgHWohBAsgAiAHaiECIBlBAWohGSAEIAlqIR0MAQsLIAYoArABIAYoArQBRw0HIAYoAqwBQSBHDQcgDCAlayEQA0ACQCAMIBBMBEBBACEEA0AgBEEDRg0CICQgBEECdCIDaiADIBxqKAIANgIAIARBAWohBAwACwALIAZB4AFqIBBBB3FBDGxqIQQCfwJAIAAoAoTsAUECRgRAIAYoAswCIgUgBCgCACIDaiINIAAoAoDsASIHSwRAIAUgB0cEQCAHIAVrIgcgFSACa0sNCyACIAUgBxAvIAQgAyAHayIDNgIAIAIgB2ohAgsgBiAYNgLMAiAAQQA2AoTsAQJAAkACQCADQYCABEoNACACIAQoAgQiCyADaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAEKAIINgJQIAYgBCkCADcDSCACIBUgBkHIAGogBkHMAmogFiAOIBcgFBAwIQcMAQsgAyAYaiEKIAIgA2ohCSAEKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCADQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgA0EQa0ERSA0AIAJBIGohBCATIQMDQCADKQAQIS4gBCADKQAYNwAIIAQgLjcAACADKQAgIS4gBCADKQAoNwAYIAQgLjcAECADQSBqIQMgBEEgaiIEIAlJDQALCyAJIAVrIQQgBiAKNgLMAiAJIA5rIAVJBEAgBSAJIBdrSw0PIBQgFCAEIA5rIgNqIgQgC2pPBEAgC0UNAiAJIAQgC/wKAAAMAgtBACADayIKBEAgCSAEIAr8CgAACyADIAtqIQsgCSADayEJIA4hBAsgBUEQTwRAIAQpAAAhLiAJIAQpAAg3AAggCSAuNwAAIAtBEUgNASAJIAtqIQUgCUEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCAJIAQtAAA6AAAgCSAELQABOgABIAkgBC0AAjoAAiAJIAQtAAM6AAMgCSAEIAVBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAJIAQpAAA3AAALIAtBCUkNACAJIAtqIQUgCUEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAVJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRlIDQAgCUEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwsgB0GJf08EQCAHIQgMDgsgFiESIAIgB2oMAwsgDUEgayEHAkACQCANIBJLDQAgAiAEKAIEIg8gA2oiCWogB0sNACAJQSBqIBUgAmtNDQELIAYgBCgCCDYCYCAGIAQpAgA3A1ggAiAVIAcgBkHYAGogBkHMAmogEiAOIBcgFBAxIQkMAgsgAiADaiEHIAQoAgghCiAFKQAAIS4gAiAFKQAINwAIIAIgLjcAAAJAIANBEUkNACAFKQAQIS4gAiAFKQAYNwAYIAIgLjcAECADQRBrQRFIDQAgBUEQaiEEIAJBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgCmshBCAGIA02AswCIAcgDmsgCkkEQCAKIAcgF2tLDQ0gFCAUIAQgDmsiA2oiBCAPak8EQCAPRQ0DIAcgBCAP/AoAAAwDC0EAIANrIgUEQCAHIAQgBfwKAAALIAMgD2ohDyAHIANrIQcgDiEECyAKQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgD0ERSA0CIAcgD2ohBSAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAILAkAgCkEHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgCkECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgD0EJSQ0BIAcgD2ohBSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgBUkNAAwDCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BGUgNASAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAELAkACQCAGKALMAiIHIAQoAgAiCmoiDSASSw0AIAIgBCgCBCILIApqIglqIBpLDQAgCUEgaiAVIAJrTQ0BCyAGIAQoAgg2AnAgBiAEKQIANwNoIAIgFSAGQegAaiAGQcwCaiASIA4gFyAUEDAhCQwBCyACIApqIQMgBCgCCCEFIAcpAAAhLiACIAcpAAg3AAggAiAuNwAAAkAgCkERSQ0AIAcpABAhLiACIAcpABg3ABggAiAuNwAQIApBEGtBEUgNACAHQRBqIQQgAkEgaiEHA0AgBCkAECEuIAcgBCkAGDcACCAHIC43AAAgBCkAICEuIAcgBCkAKDcAGCAHIC43ABAgBEEgaiEEIAdBIGoiByADSQ0ACwsgAyAFayEEIAYgDTYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiIHIAtqTwRAIAtFDQIgAyAHIAv8CgAADAILQQAgBGsiCgRAIAMgByAK/AoAAAsgBCALaiELIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRFIDQEgAyALaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyALQQlJDQAgAyALaiEHIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSAHSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgC0EZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAlBiH9LBEAgCSEIDAsLIAIgCWoLIQIgEEEBaiEQDAELCyAAKAKE7AEhBCAGKALMAiEIDAMFICkgH0EDdGoiBS0AAiEaICggFkEDdGoiCS0AAiEeICcgE0EDdGoiDS0AAyEhIAktAAMhIiAFLQADISMgDS8BACErIAkvAQAhLCAFLwEAIS0gDSgCBCEPIAUoAgQhBSAJKAIEIQoCQAJAIA0tAAIiCUECTwRAIAIgA3QhICAqIAlBGUlyRQRAICBBBSAJa3ZBBXQgD2ohDwJAIAMgCWpBBWsiA0EgSwRAQbAaIQQMAQsgBCAYTwRAIAYgA0EHcSIJNgKsASAEIANBA3ZrIgQoAAAhAiAJIQMMAQsgBCALRg0AIAYgAyAEIAtrIANBA3YiAiAEIAJrIAtJGyICQQN0ayIDNgKsASAEIAJrIgQoAAAhAgsgBiADQQVqIg02AqwBIA8gAiADdEEbdmohDwwCCyAGIAMgCWoiDTYCrAEgIEEAIAlrdiAPaiEPIA1BIEsEQEGwGiEEDAILIAQgGE8EQCAGIA1BB3EiAzYCrAEgBCANQQN2ayIEKAAAIQIgAyENDAILIAQgC0YNASAGIA0gBCALayANQQN2IgIgBCACayALSRsiAkEDdGsiDTYCrAEgBCACayIEKAAAIQIMAQsgBUUhICAJRQRAIBwgIEECdGooAgAhDyAcIAVBAEdBAnRqKAIAIREgAyENDAILIAYgA0EBaiINNgKsASAPIAIgA3RBH3ZqICBqIgNBA0YEQCARQQFrIgNBfyADGyEPDAELIBwgA0ECdGooAgAiCUF/IAkbIQ8gA0EBRg0BCyAGIAc2AtwBCyAaIB5qIQMgBiAPNgLUASAGIBE2AtgBAkAgHkUEQCANIQkMAQsgBiANIB5qIgk2AqwBIAIgDXRBACAea3YgCmohCgsCQCADQRRJDQAgCUEgSwRAQbAaIQQMAQsgBCAYTwRAIAYgCUEHcSIDNgKsASAEIAlBA3ZrIgQoAAAhAiADIQkMAQsgBCALRg0AIAYgCSAEIAtrIAlBA3YiAiAEIAJrIAtJGyICQQN0ayIJNgKsASAEIAJrIgQoAAAhAgsCQCAaRQRAIAkhAwwBCyAGIAkgGmoiAzYCrAEgAiAJdEEAIBprdiAFaiEFCwJAIANBIEsEQEGwGiEEDAELIAQgGE8EQCAGIANBB3EiBzYCrAEgBCADQQN2ayIEKAAAIQIgByEDDAELIAQgC0YNACAGIAMgBCALayADQQN2IgIgBCACayALSRsiAkEDdGsiAzYCrAEgBCACayIEKAAAIQILAkAgECAmRg0AICNBAnRBsBlqKAIAIAJBACADICNqIgNrdnEhByAiQQJ0QbAZaigCACACQQAgAyAiaiIDa3ZxIQ0CQAJ/AkACQCADQSBLBEBBsBohBAwBCyAEIBhPBEAgBiADQQdxIgk2AqwBIAQgA0EDdmsMAwsgBCALRw0BCyADIQkMAgsgBiADIAQgC2sgA0EDdiICIAQgAmsgC0kbIgJBA3RrIgk2AqwBIAQgAmsLIgQoAAAhAgsgByAtaiEfIA0gLGohFiAGIAkgIWoiBzYCrAEgIUECdEGwGWooAgAgAkEAIAdrdnEgK2ohEwJ/AkACQCAHQSBLBEBBsBohBAwBCyAEIBhPBEAgBiAHQQdxIgM2AqwBIAQgB0EDdmsMAwsgBCALRw0BCyAHIQMMAgsgBiAHIAQgC2sgB0EDdiICIAQgAmsgC0kbIgJBA3RrIgM2AqwBIAQgAmsLIgQoAAAhAgsgBkHgAWogEEEMbGoiByAPNgIIIAcgCjYCBCAHIAU2AgAgEEEBaiEQIAUgHWogCmohHSARIQcMAQsACwALAn8CQAJAAkAgBA4DAQIAAgsgBiAAKAL46gEiCDYCzAJBACEEIAEgAkEAIAJBAEobaiENIAAoAoDsASERAn8CQCAMRQRAIAEhBQwBCyAAKAK46QEhDyAAKAK06QEhECAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiESA0AgBEEDRkUEQCASIARBAnQiAmogAiAVaigCADYCACAEQQFqIQQMAQsLIAZB4AFqIgIgBSADEAhBiH9LDQcgBkH0AWogAiAAKAIAEC4gBkH8AWogAiAAKAIIEC4gBkGEAmogAiAAKAIEEC4gG0UhHCABIQUCQANAIAxFDQEgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiEWIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRggBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhAgJAIAgtAAIiBEECTwRAAkAgHCAEQRlJckUEQCAGKALgASITIAYoAuQBIgh0QQUgBGt2QQV0IAdqIQsCQCAEIAhqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgBEEHcSIINgLkASAGIAcgBEEDdmsiBDYC6AEgBiAEKAAAIhM2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAAiEzYC4AELIAYgBEEFaiIKNgLkASALIBMgBHRBG3ZqIQsMAQsgBiAGKALkASIIIARqIgo2AuQBIAYoAuABIAh0QQAgBGt2IAdqIQsgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAKQQdxIgQ2AuQBIAYgCCAKQQN2ayIINgLoASAGIAgoAAA2AuABIAQhCgwBCyAIIAYoAuwBIgRGDQAgBiAKIAggBGsgCkEDdiIHIAggB2sgBEkbIgRBA3RrIgo2AuQBIAYgCCAEayIENgLoASAGIAQoAAA2AuABCyAGKQKMAiEuIAYgCzYCjAIgBiAuNwKQAgwBCyADRSEIIARFBEAgEiADQQBHQQJ0aigCACEEIAYgEiAIQQJ0aigCACILNgKMAiAGIAQ2ApACIAYoAuQBIQoMAQsgBiAGKALkASIEQQFqIgo2AuQBAkACQCAHIAhqIAYoAuABIAR0QR92aiIEQQNGBEAgBigCjAJBAWsiBEF/IAQbIQsMAQsgEiAEQQJ0aigCACIIQX8gCBshCyAEQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAs2AowCCyAJIBZqIQgCQCAWRQRAIAohBAwBCyAGIAogFmoiBDYC5AEgBigC4AEgCnRBACAWa3YgAmohAgsCQCAIQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAEQQdxIgg2AuQBIAYgByAEQQN2ayIENgLoASAGIAQoAAA2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgc2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAchCAwBCyAEIAYoAuwBIgdGDQAgBiAEIAQgB2sgCEEDdiIJIAQgCWsgB0kbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgdBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgB0EAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgc2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiIHIAQgB2sgCUkbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAAiBzYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAdBACAIa3ZxIBhqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABDAELIAQgBigC7AEiB0YNACAGIAggBCAHayAIQQN2IgggBCAIayAHSRsiCEEDdGs2AuQBIAYgBCAIayIENgLoASAGIAQoAAA2AuABCyAGKALMAiIEIANqIgkgACgCgOwBIgdNBEAgCUEgayEHIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIAkgEUsNACAFIAIgA2oiCGogB0sNACAIQSBqIA0gBWtNDQELIAZBQGsgBigCsAE2AgAgBiAGKQOoATcDOCAFIA0gByAGQThqIAZBzAJqIBEgDiAQIA8QMSEIDAELIAMgBWohByAEKQAAIS4gBSAEKQAINwAIIAUgLjcAAAJAIANBEUkNACAEKQAQIS4gBSAEKQAYNwAYIAUgLjcAECADQRBrQRFIDQAgBEEQaiEEIAVBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgC2shBCAGIAk2AswCIAcgDmsgC0kEQCALIAcgEGtLDQwgDyAPIAQgDmsiA2oiBCACak8EQCACRQ0CIAcgBCAC/AoAAAwCC0EAIANrIgkEQCAHIAQgCfwKAAALIAYgAiADaiICNgKsASAHIANrIQcgDiEECyALQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgAkERSA0BIAIgB2ohAiAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALDAELAkAgC0EHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgC0ECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgAkEJSQ0AIAIgB2ohCSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgCUkNAAwCCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIAJBGUgNACAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAlJDQALCyAIQYh/Sw0MIAxBAWshDCAFIAhqIQUMAQsLIAxBAEwNCCAEIAdHBEBBun8hCCAHIARrIgcgDSAFa0sNCyAFIAQgBxAvIAUgB2ohBSADIAdrIQMLIAYgAEGI7AFqIgQ2AswCIABBADYChOwBIABBiOwFaiERIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIANBgIAESg0AIAUgAiADaiIIaiANQSBrSw0AIAhBIGogDSAFa00NAQsgBiAGKAKwATYCMCAGIAYpA6gBNwMoIAUgDSAGQShqIAZBzAJqIBEgDiAQIA8QMCEIDAELIAMgBGohCSADIAVqIQcgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgACkAmOwBIS4gBSAAQaDsAWopAAA3ABggBSAuNwAQIANBEGtBEUgNACAAQZjsAWohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAdJDQALCyAHIAtrIQQgBiAJNgLMAiAHIA5rIAtJBEAgCyAHIBBrSw0KIA8gDyAEIA5rIgNqIgQgAmpPBEAgAkUNAiAHIAQgAvwKAAAMAgtBACADayIJBEAgByAEIAn8CgAACyAGIAIgA2oiAjYCrAEgByADayEHIA4hBAsgC0EQTwRAIAQpAAAhLiAHIAQpAAg3AAggByAuNwAAIAJBEUgNASACIAdqIQIgB0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyACSQ0ACwwBCwJAIAtBB00EQCAHIAQtAAA6AAAgByAELQABOgABIAcgBC0AAjoAAiAHIAQtAAM6AAMgByAEIAtBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAHIAQpAAA3AAALIAJBCUkNACACIAdqIQkgB0EIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAlJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACACQRlIDQAgB0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAJSQ0ACwsgCEGIf0sNCiAFIAhqIQUgDEEBayIKRQ0AIA1BIGshHCAbRSEYA0AgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiETIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRsgBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhDAJAIAgtAAIiAkECTwRAAkAgGCACQRlJckUEQCAGKALgASIWIAYoAuQBIgR0QQUgAmt2QQV0IAdqIQcCQCACIARqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIIIAYoAvABTwRAIAYgBEEHcSICNgLkASAGIAggBEEDdmsiBDYC6AEgBiAEKAAAIhY2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAAiFjYC4AELIAYgBEEFaiILNgLkASAHIBYgBHRBG3ZqIQcMAQsgBiAGKALkASIEIAJqIgs2AuQBIAYoAuABIAR0QQAgAmt2IAdqIQcgC0EhTwRAIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiALQQdxIgI2AuQBIAYgBCALQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCwwBCyAEIAYoAuwBIgJGDQAgBiALIAQgAmsgC0EDdiIIIAQgCGsgAkkbIgJBA3RrIgs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGKQKMAiEuIAYgBzYCjAIgBiAuNwKQAgwBCyADRSEEIAJFBEAgEiADQQBHQQJ0aigCACECIAYgEiAEQQJ0aigCACIHNgKMAiAGIAI2ApACIAYoAuQBIQsMAQsgBiAGKALkASICQQFqIgs2AuQBAkACQCAEIAdqIAYoAuABIAJ0QR92aiICQQNGBEAgBigCjAJBAWsiAkF/IAIbIQcMAQsgEiACQQJ0aigCACIEQX8gBBshByACQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAc2AowCCyAJIBNqIQICQCATRQRAIAshBAwBCyAGIAsgE2oiBDYC5AEgBigC4AEgC3RBACATa3YgDGohDAsCQCACQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAEQQdxIgI2AuQBIAYgCCAEQQN2ayIENgLoASAGIAQoAAA2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgI2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCAwBCyAEIAYoAuwBIgJGDQAgBiAEIAQgAmsgCEEDdiIJIAQgCWsgAkkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIApBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgJBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgAkEAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgI2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiICIAQgAmsgCUkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAAiAjYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAJBACAIa3ZxIBtqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayICNgLoASAGIAIoAAA2AuABDAELIAQgBigC7AEiAkYNACAGIAggBCACayAIQQN2IgggBCAIayACSRsiAkEDdGs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGIAM2AqgBIAYgDDYCrAEgBiAHNgKwAQJAAkACQCAGKALMAiIEIANqIgkgEUsNACAFIAMgDGoiCGogHEsNACAIQSBqIA0gBWtNDQELIAYgBigCsAE2AiAgBiAGKQOoATcDGCAFIA0gBkEYaiAGQcwCaiARIA4gECAPEDAhCAwBCyADIAVqIQIgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgBCkAECEuIAUgBCkAGDcAGCAFIC43ABAgA0EQa0ERSA0AIARBEGohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALCyACIAdrIQQgBiAJNgLMAiACIA5rIAdJBEAgByACIBBrSw0LIA8gDyAEIA5rIgNqIgQgDGpPBEAgDEUNAiACIAQgDPwKAAAMAgtBACADayIJBEAgAiAEIAn8CgAACyAGIAMgDGoiDDYCrAEgDiEEIAIgA2shAgsgB0EQTwRAIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAIAxBEUgNASACIAxqIQcgAkEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwwBCwJAIAdBB00EQCACIAQtAAA6AAAgAiAELQABOgABIAIgBC0AAjoAAiACIAQtAAM6AAMgAiAEIAdBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyACIAQpAAA3AAALIAxBCUkNACACIAxqIQcgAkEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAdJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAMQRlIDQAgAkEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwsgCEGIf0sNCyAFIAhqIQUgCkEBayIKDQALCyAGKALoASAGKALsAUcNB0FsIQggBigC5AFBIEcNCUEAIQQDQCAEQQNGRQRAIBUgBEECdCICaiACIBJqKAIANgIAIARBAWohBAwBCwsgBigCzAIiCCAAKAKE7AFBAkcNARoLIBEgCGsiAiANIAVrSw0FQQAhAyAFBEAgAgRAIAUgCCAC/AoAAAsgAiAFaiEDCyAAQQA2AoTsASAAQYjsBWohESADIQUgAEGI7AFqCyEIIBEgCGsiACANIAVrSw0EIAUEfyAABEAgBSAIIAD8CgAACyAAIAVqBUEACyABayEIDAcLIAEgAkEAIAJBAEobagwBCyAAKAL86wELIQkgBiAAKAL46gEiBDYCzAIgBCAAKAKI6wFqIQ8CQCAMRQRAIAEhAgwBCyAAKAK46QEhEiAAKAK06QEhFiAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiENQQAhBANAIARBA0ZFBEAgDSAEQQJ0IgJqIAIgFWooAgA2AgAgBEEBaiEEDAELC0FsIQggBkHgAWoiAiAFIAMQCEGIf0sNBSAGQfQBaiACIAAoAgAQLiAGQfwBaiACIAAoAggQLiAGQYQCaiACIAAoAgQQLiAJQSBrIRwgG0UhGCABIQIDQCAMBEAgBigC+AEgBigC9AFBA3RqIgAtAAIhCyAGKAKIAiAGKAKEAkEDdGoiAy0AAiERIAYoAoACIAYoAvwBQQN0aiIFLQADIRQgAy0AAyEXIAAtAAMhGSAFLwEAIRsgAy8BACEdIAAvAQAhGiAFKAIEIQcgACgCBCEEIAMoAgQhAwJAIAUtAAIiAEECTwRAAkAgGCAAQRlJckUEQCAGKALgASITIAYoAuQBIgV0QQUgAGt2QQV0IAdqIRACQCAAIAVqQQVrIgBBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgAEEHcSIFNgLkASAGIAcgAEEDdmsiADYC6AEgBiAAKAAAIhM2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAAiEzYC4AELIAYgAEEFaiIKNgLkASAQIBMgAHRBG3ZqIRAMAQsgBiAGKALkASIFIABqIgo2AuQBIAYoAuABIAV0QQAgAGt2IAdqIRAgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgUgBigC8AFPBEAgBiAKQQdxIgA2AuQBIAYgBSAKQQN2ayIFNgLoASAGIAUoAAA2AuABIAAhCgwBCyAFIAYoAuwBIgBGDQAgBiAKIAUgAGsgCkEDdiIHIAUgB2sgAEkbIgBBA3RrIgo2AuQBIAYgBSAAayIANgLoASAGIAAoAAA2AuABCyAGKQKMAiEuIAYgEDYCjAIgBiAuNwKQAgwBCyAERSEFIABFBEAgDSAEQQBHQQJ0aigCACEAIAYgDSAFQQJ0aigCACIQNgKMAiAGIAA2ApACIAYoAuQBIQoMAQsgBiAGKALkASIAQQFqIgo2AuQBAkACQCAFIAdqIAYoAuABIAB0QR92aiIAQQNGBEAgBigCjAJBAWsiAEF/IAAbIRAMAQsgDSAAQQJ0aigCACIFQX8gBRshECAAQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIBA2AowCCyALIBFqIQUCQCARRQRAIAohAAwBCyAGIAogEWoiADYC5AEgBigC4AEgCnRBACARa3YgA2ohAwsCQCAFQRRJDQAgAEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAAQQdxIgU2AuQBIAYgByAAQQN2ayIANgLoASAGIAAoAAA2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABCwJAIAtFBEAgACEFDAELIAYgACALaiIFNgLkASAGKALgASAAdEEAIAtrdiAEaiEECwJAIAVBIU8EQEGwGiEAIAZBsBo2AugBDAELIAYoAugBIgAgBigC8AFPBEAgBiAFQQdxIgc2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgtBACAFIBlqIgVrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgC0EAIAUgF2oiBWt2cSAdajYChAICQCAFQSFPBEBBsBohACAGQbAaNgLoAQwBCyAGKALwASAATQRAIAYgBUEHcSIHNgLkASAGIAAgBUEDdmsiADYC6AEgBiAAKAAAIgs2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAAiCzYC4AELIAYgBSAUaiIFNgLkASAGIBRBAnRBsBlqKAIAIAtBACAFa3ZxIBtqNgL8ASAFQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgAE0EQCAGIAVBB3E2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABDAELIAAgBigC7AEiB0YNACAGIAUgACAHayAFQQN2IgUgACAFayAHSRsiBUEDdGs2AuQBIAYgACAFayIANgLoASAGIAAoAAA2AuABCyAGIAQ2AqgBIAYgAzYCrAEgBiAQNgKwAQJAAkACQCAGKALMAiIAIARqIgcgD0sNACACIAMgBGoiC2ogHEsNACALQSBqIAkgAmtNDQELIAYgBigCsAE2AhAgBiAGKQOoATcDCCACIAkgBkEIaiAGQcwCaiAPIA4gFiASEDAhCwwBCyACIARqIQUgACkAACEuIAIgACkACDcACCACIC43AAACQCAEQRFJDQAgACkAECEuIAIgACkAGDcAGCACIC43ABAgBEEQa0ERSA0AIABBEGohACACQSBqIQQDQCAAKQAQIS4gBCAAKQAYNwAIIAQgLjcAACAAKQAgIS4gBCAAKQAoNwAYIAQgLjcAECAAQSBqIQAgBEEgaiIEIAVJDQALCyAFIBBrIQAgBiAHNgLMAiAFIA5rIBBJBEAgECAFIBZrSw0JIBIgEiAAIA5rIgBqIgQgA2pPBEAgA0UNAiAFIAQgA/wKAAAMAgtBACAAayIHBEAgBSAEIAf8CgAACyAGIAAgA2oiAzYCrAEgBSAAayEFIA4hAAsgEEEQTwRAIAApAAAhLiAFIAApAAg3AAggBSAuNwAAIANBEUgNASADIAVqIQMgBUEQaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCADSQ0ACwwBCwJAIBBBB00EQCAFIAAtAAA6AAAgBSAALQABOgABIAUgAC0AAjoAAiAFIAAtAAM6AAMgBSAAIBBBAnQiBEHgGmooAgBqIgAoAAA2AAQgACAEQYAbaigCAGshAAwBCyAFIAApAAA3AAALIANBCUkNACADIAVqIQcgBUEIaiIEIABBCGoiAGtBD0wEQANAIAQgACkAADcAACAAQQhqIQAgBEEIaiIEIAdJDQAMAgsACyAAKQAAIS4gBCAAKQAINwAIIAQgLjcAACADQRlIDQAgBUEYaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCAHSQ0ACwsgC0GIf0sEQCALIQgMCAUgDEEBayEMIAIgC2ohAgwCCwALCyAGKALoASAGKALsAUcNBSAGKALkAUEgRw0FQQAhAANAIABBA0ZFBEAgFSAAQQJ0IgNqIAMgDWooAgA2AgAgAEEBaiEADAELCyAGKALMAiEEC0G6fyEIIA8gBGsiACAJIAJrSw0EIAIEfyAABEAgAiAEIAD8CgAACyAAIAJqBUEACyABayEIDAQLIARBAkYEQCASIAhrIgMgFSACa0sNASACBH8gAwRAIAIgCCAD/AoAAAsgAiADagVBAAshAiAAQYjsBWohEiAAQYjsAWohCAsgEiAIayIAIBUgAmtLDQAgAgR/IAAEQCACIAggAPwKAAALIAAgAmoFQQALIAFrIQgMAwtBun8hCAwCC0FsIQgMAQtBuH8hCAsgBkHQAmokACAIC7sEAgJ/BH4CQCABRQ0AIAAgACkDACACrXw3AwAgACgCSCIDIAJqQR9NBEAgAgRAIAAgA2pBKGogASAC/AoAAAsgACAAKAJIIAJqNgJIDwsgASACaiECIAMEQEEgIANrIgQEQCAAQShqIANqIAEgBPwKAAALIAAoAkghAyAAQQA2AkggACAAKQMIIAApAChCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AwggACAAKQMQIAApADBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxAgACAAKQMYIAApADhCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxggACAAKQMgIAApAEBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AyAgASADa0EgaiEBCyACIAFBIGpPBEAgAkEgayEDIAApAyAhBSAAKQMYIQYgACkDECEHIAApAwghCANAIAAgASkAAELP1tO+0ser2UJ+IAh8Qh+JQoeVr6+Ytt6bnn9+Igg3AwggACABKQAIQs/W077Sx6vZQn4gB3xCH4lCh5Wvr5i23puef34iBzcDECAAIAEpABBCz9bTvtLHq9lCfiAGfEIfiUKHla+vmLbem55/fiIGNwMYIAAgASkAGELP1tO+0ser2UJ+IAV8Qh+JQoeVr6+Ytt6bnn9+IgU3AyAgAUEgaiIBIANNDQALCyABIAJPDQAgAiABayICBEAgAEEoaiABIAL8CgAACyAAIAI2AkgLC7YCAQV+An4gACkDACICQiBaBEAgACkDECIBQgeJIAApAwgiA0IBiXwgACkDGCIEQgyJfCAAKQMgIgVCEol8IANCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0gAULP1tO+0ser2UJ+Qh+JQoeVr6+Ytt6bnn9+hUKHla+vmLbem55/fkKdo7Xqg7GNivoAfSAEQs/W077Sx6vZQn5CH4lCh5Wvr5i23puef36FQoeVr6+Ytt6bnn9+Qp2jteqDsY2K+gB9IAVCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0MAQsgACkDGELFz9my8eW66id8CyEBIAEgAnwgAEEoaiACpxAyC74BAQd/IwBBEGsiAyQAAkAgACgCnOsBRQ0AIAAoAqzrASIBKAIEIQIgAyAAKALc6QEiBDYCDCACQQFrIgVCyc/ZsvHluuonIANBDGpBBBAyp3EhAiABKAIAIQYDQCAEIAYgAkECdGooAgAiAQR/IAEoAqjVAQVBAAsiB0cEQCACIAVxQQFqIQIgBw0BCwsgAUUNACAAEBogAEF/NgKo6wEgACABNgKc6wEgACAAKALc6QE2AqDrAQsgA0EQaiQAC7IBAQF/IAACfyAEIAIgACgClOsBBH8gACgC0OkBBUGAgAgLIgcgA2pBQGtNckUEQCAAIAEgB2pBIGoiATYC/OsBIAEgA2ohA0EBDAELIANBgIAETQRAIAAgAEGI7AFqIgE2AvzrASABIANqIQNBAAwBCyAAIAEgBWoiASADayICQeD/A2oiBCACIAYbNgL86wEgAyAEakGAgARrIAEgBhshA0ECCzYChOwBIAAgAzYCgOwBC68CAQF/IwBBgAFrIg4kACAOIAM2AnwCQAJAAkACQAJAAkAgAkEBaw4DAAMCAQsgBkUEQEG4fyEKDAULIAMgBS0AACICSQ0DIAIgCGotAAAhAyAHIAJBAnRqKAIAIQIgAEEAOgALIABCADcCACAAIAI2AgwgACADOgAKIABBADsBCCABIAA2AgBBASEKDAQLIAEgCTYCAEEAIQoMAwsgCkUNAUEAIQogC0UgDEEZSXINAkEIIAR0QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDMLIA0hCgsgCgvrAQEGf0G6fyELAkAgAygCBCIJIAMoAgAiCmoiDSABIABrSw0AIAUgBCgCACIFayAKSQRAQWwPCyADKAIIIQwgACAFSyAFIApqIg4gAEtxDQAgACAKaiIDIAxrIQEgACAFIAoQLyAEIA42AgACQAJAIAMgBmsgDE8EQCABIQYMAQtBbCELIAwgAyAHa0sNAiAIIAggASAGayIAaiIBIAlqTwRAIAlFDQIgAyABIAn8CgAADAILQQAgAGsiBARAIAMgASAE/AoAAAsgACAJaiEJIAMgAGshAwsgAyACIAYgCUEBEDMLIA0hCwsgCwurAgECfyACQR9xIQMgASEEA0AgA0EISUUEQCADQQhrIQMgBCkAAELP1tO+0ser2UJ+Qh+JQoeVr6+Ytt6bnn9+IACFQhuJQoeVr6+Ytt6bnn9+Qp2jteqDsY2K+gB9IQAgBEEIaiEEDAELCyABIAJBGHFqIQEgAkEHcSIDQQRJBH8gAQUgA0EEayEDIAE1AABCh5Wvr5i23puef34gAIVCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQAgAUEEagshBANAIAMEQCADQQFrIQMgBDEAAELFz9my8eW66id+IACFQguJQoeVr6+Ytt6bnn9+IQAgBEEBaiEEDAELCyAAQiGIIACFQs/W077Sx6vZQn4iAEIdiCAAhUL5893xmfaZqxZ+IgBCIIggAIUL4QQCAX4CfyAAIANqIQcCQCADQQdMBEADQCAAIAdPDQIgACACLQAAOgAAIABBAWohACACQQFqIQIMAAsACyAEBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgACACIAZBAnQiBkHgGmooAgBqIgIoAAA2AAQgAiAGQYAbaigCAGshAgwBCyAAIAIpAAA3AAALIANBCGshAyACQQhqIQIgAEEIaiEACyABIAdPBEAgACADaiEBIARFIAAgAmtBD0pyRQRAA0AgACACKQAANwAAIAJBCGohAiAAQQhqIgAgAUkNAAwDCwALIAIpAAAhBSAAIAIpAAg3AAggACAFNwAAIANBEUkNASAAQRBqIQADQCACKQAQIQUgACACKQAYNwAIIAAgBTcAACACKQAgIQUgACACKQAoNwAYIAAgBTcAECACQSBqIQIgAEEgaiIAIAFJDQALDAELAkAgACABSwRAIAAhAQwBCyABIABrIQYCQCAERSAAIAJrQQ9KckUEQCACIQMDQCAAIAMpAAA3AAAgA0EIaiEDIABBCGoiACABSQ0ACwwBCyACKQAAIQUgACACKQAINwAIIAAgBTcAACAGQRFIDQAgAEEQaiEAIAIhAwNAIAMpABAhBSAAIAMpABg3AAggACAFNwAAIAMpACAhBSAAIAMpACg3ABggACAFNwAQIANBIGohAyAAQSBqIgAgAUkNAAsLIAIgBmohAgsDQCABIAdPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAsACwtOAQJ/IwBBEGsiBCQAIARBADYCCCAEQgA3AwACQCAEEBciBUUEQEFAIQMMAQsgBSAAIAEgAiADIAUQIRAiIQMgBRAZGgsgBEEQaiQAIAMLrwgCAn8BfiMAQRBrIgYkAAJAIAAgBBA2IARHBEBBuH8hBQwBCyAAIAEgAhAgIAAgACkD8OkBIAStfDcD8OkBQX8hBQJAAkACQAJAAkACQAJAAkAgACgChOoBDggAAQIDAwQFBggLAkAgACgC7OoBIgUNAEEAIQUgAygAAEFwcUHQ1LTCAUcNACAEBEAgAEGo7AVqIAMgBPwKAAALIABBBjYChOoBIABBCCAEazYCvOkBDAgLIAAgAyAEIAUQHCIFNgLo6gEgBUGIf0sNByAEBEAgAEGo7AVqIAMgBPwKAAALIABBATYChOoBIAAgBSAEazYCvOkBQQAhBQwHCyAAQajsBWohASAAKALo6gEhAiAEBEAgASACIARraiADIAT8CgAACyAAIAEgAhAmIgVBiH9LDQYgAEECNgKE6gEgAEEDNgK86QFBACEFDAYLIANBAyAGQQRqEB8iAUGIf0sEQCABIQUMBgtBbCEFIAEgACgC0OkBSw0FIAAgATYCvOkBIAAgBigCBDYCgOoBIAAgBigCDDYCjOsBIAYoAgghAiAAAn9BBEEDIAIbIAENABogAgRAIAAoAuDpAQRAIABBBDYCvOkBQQUMAgsgAEEANgK86QFBAAwBCyAAQQM2ArzpAUECCzYChOoBQQAhBQwFC0FsIQUCQAJAAkACQAJAAkACQCAAKAKA6gEOAwABAgsLIAIgBEkEQEG6fyEFDAsLAkAgAUUEQCAERQ0BQbZ/IQUMDAsgBARAIAEgAyAE/AoAAAsgBEGIf00NACAEIQUMCwsgACAAKAK86QEgBGsiAjYCvOkBIAQhBQwDCwJAIAIgACgCjOsBIgVJBH9Bun8FIAENASAFRQ0FQbZ/CyEFIABBADYCvOkBDAoLIAVFDQEgASADLQAAIAX8CwAMAQsgACABIAIgAyAEQQEQJyEFC0EAIQIgAEEANgK86QEgBUGIf0sNBwsgBSAAKALQ6QFNDQFBbCEFDAYLQQAhAiAAQQA2ArzpAUEAIQULIAAgACkD+OkBIAUiA618NwP46QEgACgC9OoBBEAgAEGQ6gFqIAEgAxAoIAAoArzpASECCyAAIAEgA2o2AqzpASACDQMgACgChOoBQQRGBEAgACkDwOkBIgdCf1IEQEFsIQUgACkD+OkBIAdSDQYLIAAoAuDpAQRAIABBBTYChOoBIABBBDYCvOkBDAULIABBADYChOoBIABBADYCvOkBDAQLIABBAzYCvOkBIABBAjYChOoBDAMLIAAoAvTqAUUNASADKAAAIABBkOoBahApp0YNAUFqIQUMAwsgBARAIAAgBGtBsOwFaiADIAT8CgAACyAAQQc2AoTqASAAIAAoAKzsBTYCvOkBQQAhBQwCC0EAIQUgAEEANgKE6gEgAEEANgK86QEMAQsgAyEFCyAGQRBqJAAgBQtGAQF/IAAoAoTqAUEDa0ECTwRAIAAoArzpAQ8LIAAoArzpASECIAAoAoDqAQR/IAIFQQEgASACIAEgAkkbIgAgAEEBTRsLCwYAQYOACAsGAEGAgAgLxBACGH8CfiMAQRBrIggkACACKAIIIQ4gAigCBCEPIAIoAgAhBCABKAIEIRAgCCABKAIAIgYgASgCCCITaiIYNgIMAkAgDiAPSwRAQbh/IQMMAQsCQCAQIBNJDQACQCAAKALs6wFBAUcNACAAKAK86wFFDQBBmH8hAyAAKALw6wEgBkcNAiAAKAL46wEgE0cNAiAAKAL06wEgEEcNAgsgBiAQaiEMIAQgD2ohCSAAQfDrAWohESAPIA5rIRUgAEGo7AVqIQogAEHA6QFqIQ0gAEHY6wFqIRQgAEGE6gFqIRYgAEGE6wFqIRcgAEGA6wFqIRkgBCAOaiISIQQDQAJAIAQhBgJ/AkAgBUEBcUUEQEF/IQMCQAJAAkAgDSAKAn8CQAJAIAAoArzrAQ4FAQADBAUMCyAAKALg6wEMAQsgAEEANgLI6wEgAEEBNgK86wEgFEIANwMIIBRCADcDACARIAEoAgg2AgggESABKQIANwIAQQALIAAoAuzqARAbIQQCQCAAKAKw6wFFDQAgACgCrOsBRQ0AIAAQKgsgBEGIf0sEQCAEIQMMCgsgBARAIAQgACgC4OsBIgNrIgUgCSAGayIHSwRAIAYgCUcEQCAHBEAgAyAKaiAGIAf8CgAACyAAIAMgB2oiAzYC4OsBCyACIAIoAgQ2AgggDSAKIAMgACgC7OoBEBsiA0GIf0sNC0ECQQYgACgC7OoBGyIBIAQgASAESxsgACgC4OsBa0EDaiEDDAsLIAUEQCADIApqIAYgBfwKAAALIAAgBDYC4OsBIAUgBmohBEEAIQUMCAsCQCANKQMAIhtCf1ENACAAKALU6QFBAUYNACAbIAwgCCgCDCIEayIDrVYNACASIBUgACgC7OoBEB4iBSAVSw0AIAAgBCADIBIgBSAAECEQIiIDQYh/Sw0KIAggAyAEakEAIAQbNgIMIABBADYCvOsBIABBADYCvOkBIAUgEmohBEEBIQUMCAsCQCAAKALs6wFBAUcNACAAKALU6QFBAUYNACANKQMAIhtCf1ENACAbIAwgCCgCDGutVg0JCyAAIAAQIRAjAn8CQCAAKALs6gENACAKKAAAQXBxQdDUtMIBRw0AIAAoAKzsBSEFQQcMAQsgACAKIAAoAuDrARAmIgNBiH9LDQpBAyEFQQILIQQgACAFNgK86QEgFiAENgIAIABCgAggACkDyOkBIhsgG0KACFgbIhs3A8jpASAANQLM6wEgG1QEQEFwIQMMCgsgACgC0OkBIQUgACgCuOsBIgQEQCAAIAUgBCAEIAVLGyIFNgLQ6QELQQAhB0EAIQMgACgC7OsBRQRAQXAgDSkDACIcIBsgBUKAgAggGyAbQoCACFobpyIEIAQgBUsbQQF0rXxCQH0iGyAbIBxWGyIbpyAbQoCAgIAQWhshAwsgACgC1OsBIgsgACgCxOsBIhpqQQQgBSAFQQRNGyIEIANqIgVBA2xPBEAgACgCvOwFQQFqIQcLIAAgBzYCvOwFIAQgGksgAyALS3JFIAdBgAFJcUUEQAJAAkAgACgCkOsBIgcEQCAFIAdBwOwFa00NAQwKCyAAKALA6wEgGSgCACAXKAIAEBUgAEEANgLU6wEgAEEANgLE6wEgACAFIAAoAvzqASAXKAIAEBgiBTYCwOsBIAVFDQkMAQsgACgCwOsBIQULIAAgAzYC1OsBIAAgBDYCxOsBIAAgBCAFajYC0OsBCyAAQQI2ArzrAQsgACAJIAZrIgQQNiIDRQRAIABBADYCvOsBQQEhBSAGIQQMBwsgAyAETQRAIAMgBmohBEEAIQUgACAIQQxqIAwgBiADEDoiA0GJf0kNBwwJC0EBIQUgBiAJIgRGDQYgAEEDNgK86wELIAAoArzpASILIAAoAsjrASIFayEDAkAgFigCAEEHRwRAIAAoAsTrASAFayADSQRAQWwhAwwKCyADIAkgBmsiBCADIARJGyIHRQ0EIAcEQCAAKALA6wEgBWogBiAH/AoAAAsgACgCyOsBIQUMAQsgAyAJIAZrIgQgAyAESRsiB0UNAwsgACAFIAdqNgLI6wEgBiAHagwDCyAMIAgoAgwiA2siByAAKALc6wEgACgC2OsBIgVrIgsgByALSRsiBARAIAQEQCADIAAoAtDrASAFaiAE/AoAAAsgACgC2OsBIQULIAggAyAEakEAIAMbNgIMIBQgBCAFaiIDNgIAQQEhBSAGIQQgByALSQ0EIABBAjYCvOsBQQAhBSAAKQPA6QEgACgC1OsBIgatWA0EIAAoAtDpASADaiAGTQ0EIABCADcD2OsBDAQLIAIgBiACKAIAazYCCCABIAgoAgwiBCABKAIAayIDNgIIIBEgAzYCCCARIAEpAgA3AgACQCAGIBJHIAQgGEdyRQRAIAAgACgC6OsBIgFBAWo2AujrASABQQ9IDQEgECATRgRAQbB/IQMMCAsgDiAPRw0BQa5/IQMMBwsgAEEANgLo6wELIAAoArzpASIBRQRAIAAoAuTrASEBAkACQCAAKALc6wEgACgC2OsBRgRAQQAhAyABRQ0JIAIoAggiASACKAIETwRAIABBAjYCvOsBDAILIAIgAUEBajYCCAwJCyABRQ0BC0EBIQMMBwsgAiACKAIIQQFrNgIIQQEhAyAAQQE2AuTrAQwGCyABIAAoAsjrAWtBA0EAIABBhOoBaigCAEEDRhtqIQMMBQtBACEHIAYLIQRBASEFIAMgB0sNAUEAIQUgAEEANgLI6wEgACAIQQxqIAwgACgCwOsBIAsQOiIDQYl/SQ0BDAMLC0FAIQMMAQtBun8hAwsgCEEQaiQAIAMLxwEBAn8gACgChOoBIgVBB0YhBgJAIAACfwJAIAAoAuzrAUUEQAJ/IAVBB0YEQCAAKALY6wEhAUEADAELIAAoAtTrASAAKALY6wEiAWsLIQIgACAAKALQ6wEgAWogAiADIAQQNSIEQYh/Sw0DIAQgBnJFDQEgACAAKALY6wEgBGo2AtzrAUEEDAILIAAgASgCACIFQQAgAiAFayAGGyADIAQQNSIEQYh/Sw0CIAEgASgCACAEajYCAAtBAgs2ArzrAUEAIQQLIAQLCgAgAARAEDwACwsDAAALC80SCgBBiAgLBQEAAAABAEGYCAvbBAEAAAABAAAAlgAAANgAAAB9AQAAdwAAAKoAAADNAAAAAgIAAHAAAACxAAAAxwAAABsCAABuAAAAxQAAAMIAAACEAgAAawAAAN0AAADAAAAA3wIAAGsAAAAAAQAAvQAAAHEDAABqAAAAZwEAALwAAACPBAAAbQAAAEYCAAC7AAAAIgYAAHIAAACwAgAAuwAAALAGAAB6AAAAOQMAALoAAACtBwAAiAAAANADAAC5AAAAUwgAAJYAAACcBAAAugAAABYIAACvAAAAYQUAALkAAADDBgAAygAAAIQFAAC5AAAAnwYAAMoAAAAAAAAAAQAAAAEAAAAFAAAADQAAAB0AAAA9AAAAfQAAAP0AAAD9AQAA/QMAAP0HAAD9DwAA/R8AAP0/AAD9fwAA/f8AAP3/AQD9/wMA/f8HAP3/DwD9/x8A/f8/AP3/fwD9//8A/f//Af3//wP9//8H/f//D/3//x/9//8//f//fwABAgMEBQYHCAkKCwwNDg8QERITFBUWFxgZGhscHR4fAwAAAAQAAAAFAAAABgAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAAAARAAAAEgAAABMAAAAUAAAAFQAAABYAAAAXAAAAGAAAABkAAAAaAAAAGwAAABwAAAAdAAAAHgAAAB8AAAAgAAAAIQAAACIAAAAjAAAAJQAAACcAAAApAAAAKwAAAC8AAAAzAAAAOwAAAEMAAABTAAAAYwAAAIMAAAADAQAAAwIAAAMEAAADCAAAAxAAAAMgAAADQAAAA4AAAAMAAQBBoA0LFQEBAQECAgMDBAQFBwgJCgsMDQ4PEABBxA0LiwEBAAAAAgAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEgAAABQAAAAWAAAAGAAAABwAAAAgAAAAKAAAADAAAABAAAAAgAAAAAABAAAAAgAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAAABAEHgDgumBAEBAQECAgMDBAYHCAkKCwwNDg8QAQAAAAQAAAAIAAAAAQABAQYAAAAAAAAEAAAAABAAAAQAAAAAIAAABQEAAAAAAAAFAwAAAAAAAAUEAAAAAAAABQYAAAAAAAAFBwAAAAAAAAUJAAAAAAAABQoAAAAAAAAFDAAAAAAAAAYOAAAAAAABBRAAAAAAAAEFFAAAAAAAAQUWAAAAAAACBRwAAAAAAAMFIAAAAAAABAUwAAAAIAAGBUAAAAAAAAcFgAAAAAAACAYAAQAAAAAKBgAEAAAAAAwGABAAACAAAAQAAAAAAAAABAEAAAAAAAAFAgAAACAAAAUEAAAAAAAABQUAAAAgAAAFBwAAAAAAAAUIAAAAIAAABQoAAAAAAAAFCwAAAAAAAAYNAAAAIAABBRAAAAAAAAEFEgAAACAAAQUWAAAAAAACBRgAAAAgAAMFIAAAAAAAAwUoAAAAAAAGBEAAAAAQAAYEQAAAACAABwWAAAAAAAAJBgACAAAAAAsGAAgAADAAAAQAAAAAEAAABAEAAAAgAAAFAgAAACAAAAUDAAAAIAAABQUAAAAgAAAFBgAAACAAAAUIAAAAIAAABQkAAAAgAAAFCwAAACAAAAUMAAAAAAAABg8AAAAgAAEFEgAAACAAAQUUAAAAIAACBRgAAAAgAAIFHAAAACAAAwUoAAAAIAAEBTAAAAAAABAGAAABAAAADwYAgAAAAAAOBgBAAAAAAA0GACAAQZATC4cCAQABAQUAAAAAAAAFAAAAAAAABgQ9AAAAAAAJBf0BAAAAAA8F/X8AAAAAFQX9/x8AAAADBQUAAAAAAAcEfQAAAAAADAX9DwAAAAASBf3/AwAAABcF/f9/AAAABQUdAAAAAAAIBP0AAAAAAA4F/T8AAAAAFAX9/w8AAAACBQEAAAAQAAcEfQAAAAAACwX9BwAAAAARBf3/AQAAABYF/f8/AAAABAUNAAAAEAAIBP0AAAAAAA0F/R8AAAAAEwX9/wcAAAABBQEAAAAQAAYEPQAAAAAACgX9AwAAAAAQBf3/AAAAABwF/f//DwAAGwX9//8HAAAaBf3//wMAABkF/f//AQAAGAX9//8AQaAVC4YEAQABAQYAAAAAAAAGAwAAAAAAAAQEAAAAIAAABQUAAAAAAAAFBgAAAAAAAAUIAAAAAAAABQkAAAAAAAAFCwAAAAAAAAYNAAAAAAAABhAAAAAAAAAGEwAAAAAAAAYWAAAAAAAABhkAAAAAAAAGHAAAAAAAAAYfAAAAAAAABiIAAAAAAAEGJQAAAAAAAQYpAAAAAAACBi8AAAAAAAMGOwAAAAAABAZTAAAAAAAHBoMAAAAAAAkGAwIAABAAAAQEAAAAAAAABAUAAAAgAAAFBgAAAAAAAAUHAAAAIAAABQkAAAAAAAAFCgAAAAAAAAYMAAAAAAAABg8AAAAAAAAGEgAAAAAAAAYVAAAAAAAABhgAAAAAAAAGGwAAAAAAAAYeAAAAAAAABiEAAAAAAAEGIwAAAAAAAQYnAAAAAAACBisAAAAAAAMGMwAAAAAABAZDAAAAAAAFBmMAAAAAAAgGAwEAACAAAAQEAAAAMAAABAQAAAAQAAAEBQAAACAAAAUHAAAAIAAABQgAAAAgAAAFCgAAACAAAAULAAAAAAAABg4AAAAAAAAGEQAAAAAAAAYUAAAAAAAABhcAAAAAAAAGGgAAAAAAAAYdAAAAAAAABiAAAAAAABAGAwABAAAADwYDgAAAAAAOBgNAAAAAAA0GAyAAAAAADAYDEAAAAAALBgMIAAAAAAoGAwQAQbQZC3wBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AEHEGgtZAQAAAAIAAAAEAAAAAAAAAAIAAAAEAAAACAAAAAAAAAABAAAAAgAAAAEAAAAEAAAABAAAAAQAAAAEAAAACAAAAAgAAAAIAAAABwAAAAgAAAAJAAAACgAAAAsAQaAbCwOgDwE=";var S1="display-p3",w1="display-p3-linear";var zQ={...Ie.spaces[xe],outputColorSpaceConfig:{drawingBufferColorSpace:xe,toneMappingMode:"extended"}};var YS=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),WS=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Wf=new WeakMap,qf=0,Jf,es=class n extends Yi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new ZA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Js(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Js(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,s;this.transcoderPath===""?(i=t.loadAsync(WS),s=e.loadAsync(YS)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,s]).then(([r,o])=>{let a=n.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(n.EngineFormat),"let _EngineType = "+JSON.stringify(n.EngineType),"let _TranscoderFormat = "+JSON.stringify(n.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(n.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),l})}),qf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),qf++}return this.transcoderPending}load(t,e,i,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Js(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},i,s)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Wf.has(t))return Wf.get(t).promise.then(e).catch(i);this._createTexture(t).then(s=>e?e(s):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:s,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:A}}=t;if(i==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new no(r,c,l);else{let u=r[0].mipmaps;h=e.layerCount>1?new Ca(u,o,a,e.layerCount,c,l):new ds(u,o,a,c,l)}return h.minFilter=r[0].mipmaps.length===1?de:Ue,h.magFilter=de,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=Ix(e),h.premultiplyAlpha=!!(A&1),h}async _createTexture(t,e={}){let i=v1(new Uint8Array(t)),s=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return XS(i);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,i));return Wf.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),qf--}};es.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};es.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};es.EngineFormat={RGBAFormat:sn,RGBA_ASTC_4x4_Format:ji,RGB_BPTC_UNSIGNED_Format:Io,RGBA_BPTC_Format:_s,RGBA_ETC2_EAC_Format:rr,RGBA_PVRTC_4BPPV1_Format:Cs,RGBA_S3TC_DXT5_Format:Zi,RGB_ETC1_Format:fo,RGB_ETC2_Format:sr,RGB_PVRTC_4BPPV1_Format:uo,RGBA_S3TC_DXT1_Format:Xi};es.EngineType={UnsignedByteType:oe,HalfFloatType:nn,FloatType:Je};es.BasisWorker=function(){let n,t,e,i=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let m=p.data;switch(m.type){case"init":n=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:g,buffers:d,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}},d)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function a(p){t=new Promise(m=>{e={wasmBinary:p,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(p){let m=new e.KTX2File(new Uint8Array(p));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let d;if(m.isUASTC())d=o.UASTC;else if(m.isETC1S())d=o.ETC1S;else if(m.isHDR())d=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let x=m.getWidth(),y=m.getHeight(),C=m.getLayers()||1,_=m.getLevels(),E=m.getFaces(),I=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:B,engineFormat:M,engineType:S}=h(d,x,y,I);if(!x||!y||!_)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let b=[],w=[];for(let D=0;D<E;D++){let L=[];for(let N=0;N<_;N++){let F=[],G,k;for(let K=0;K<C;K++){let q=m.getImageLevelInfo(N,K,D);D===0&&N===0&&K===0&&(q.origWidth%4!==0||q.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(G=q.origWidth,k=q.origHeight):(G=q.width,k=q.height);let it=new Uint8Array(m.getImageTranscodedSizeInBytes(N,K,0,B)),H=m.transcodeImage(it,N,K,D,B,0,-1,-1);if(S===s.HalfFloatType&&(it=new Uint16Array(it.buffer,it.byteOffset,it.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");F.push(it)}let P=f(F);L.push({data:P,width:G,height:k}),w.push(P.buffer)}b.push({mipmaps:L,width:x,height:y,format:M,type:S})}return g(),{faces:b,buffers:w,width:x,height:y,hasAlpha:I,dfdFlags:v,format:M,type:S}}let l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[o.ETC1S]:l.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,m)=>p.priorityETC1S-m.priorityETC1S),[o.UASTC]:l.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,m)=>p.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,m)=>p.priorityHDR-m.priorityHDR)};function h(p,m,g,d){let x=A[p];for(let y=0;y<x.length;y++){let C=x[y];if(C.if&&!n[C.if]||!C.basisFormat.includes(p)||d&&C.transcoderFormat.length<2||C.needsPowerOfTwo&&!(u(m)&&u(g)))continue;let _=C.transcoderFormat[d?1:0],E=C.engineFormat[d?1:0],I=C.engineType[0];return{transcoderFormat:_,engineFormat:E,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(p){return p<=2?!0:(p&p-1)===0&&p!==0}function f(p){if(p.length===1)return p[0];let m=0;for(let x=0;x<p.length;x++){let y=p[x];m+=y.byteLength}let g=new Uint8Array(m),d=0;for(let x=0;x<p.length;x++){let y=p[x];g.set(y,d),d+=y.byteLength}return g}};var qS=new Set([sn,nr,un,Ke]),JS=new Set([91]),Xf={109:sn,103:un,100:Ke,97:sn,83:un,76:Ke,91:sn,43:sn,37:sn,22:un,16:un,15:Ke,9:Ke,123:nr,122:nr,152:rr,148:sr,153:po,154:go,155:or,156:mo,1000066e3:ji,158:ji,157:ji,1000066004:ys,166:ys,165:ys,134:Xi,133:Xi,132:xs,131:xs,138:Zi,137:Zi,140:Co,139:xo,142:yo,141:ar,146:_s,145:_s,1000054005:Cs,1000054001:Cs,1000054004:ir,1000054e3:ir},_r={109:Je,103:Je,100:Je,97:nn,83:nn,76:nn,91:Ji,43:oe,37:oe,22:oe,16:oe,15:oe,9:oe,123:Ao,122:ho,152:oe,148:oe,153:oe,154:oe,155:oe,156:oe,1000066e3:nn,158:oe,157:oe,1000066004:nn,166:oe,165:oe,134:oe,133:oe,132:oe,131:oe,138:oe,137:oe,140:oe,139:oe,142:oe,141:oe,146:oe,145:oe,1000054005:oe,1000054001:oe,1000054004:oe,1000054e3:oe};async function XS(n){let{vkFormat:t}=n;if(Xf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);_r[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;n.supercompressionScheme===2&&(Jf||(Jf=new Promise((o,a)=>{let c=new B1;c.init().then(()=>o(c),a)})),e=await Jf);let i=[];for(let o=0;o<n.levels.length;o++){let a=Math.max(1,n.pixelWidth>>o),c=Math.max(1,n.pixelHeight>>o),l=n.pixelDepth?Math.max(1,n.pixelDepth>>o):0,A=n.levels[o],h;if(n.supercompressionScheme===0)h=A.levelData;else if(n.supercompressionScheme===2)h=e.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;_r[t]===Je?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):_r[t]===nn||_r[t]===Ji?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):_r[t]===Ao||_r[t]===ho?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,i.push({data:u,width:a,height:c,depth:l})}let s=n.levelCount===0||i.length>1,r;if(qS.has(Xf[t]))r=n.pixelDepth===0?new Ne(i[0].data,n.pixelWidth,n.pixelHeight):new Xr(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth),r.mipmaps=i,r.minFilter=s?lo:Fe,r.magFilter=Fe,r.generateMipmaps=n.levelCount===0,r.normalized=JS.has(t);else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(n.faceCount===6){let o=[];for(let a=0;a<6;a++){let c=[];for(let l of i){let A=l.data.length/6;c.push({data:l.data.subarray(a*A,(a+1)*A),width:l.width,height:l.height})}o.push({mipmaps:c,width:n.pixelWidth,height:n.pixelHeight})}r=new no(o)}else r=new ds(i,n.pixelWidth,n.pixelHeight);r.minFilter=s?Ue:de,r.magFilter=de}return r.type=_r[t],r.format=Xf[t],r.colorSpace=Ix(n),r.needsUpdate=!0,r}function Ix(n){let t=n.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?xe:Hs:t.colorPrimaries===10?t.transferFunction===2?S1:w1:t.colorPrimaries===0?Yn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Yn)}import{bib as ZS}from"./teams.js";var fc=16,$f=11,Ho=128,dc=88;function jS(){let n=document.createElement("canvas");n.width=Ho,n.height=dc;let t=n.getContext("2d");t.fillStyle="#faf8ee",t.fillRect(0,0,Ho,dc),t.fillStyle="#cd301b",t.fillRect(0,0,Ho,13),t.textAlign="center",t.fillStyle="white",t.font="900 10px Arial",t.fillText("PYR\xC9N\xC9ES",64,11);for(let i of[7,121])for(let s of[6,81])t.fillStyle="#333746",t.beginPath(),t.arc(i,s,3,0,2*Math.PI),t.fill(),t.fillStyle="#ffffff",t.fillRect(i-1.5,s-1.5,3,1.5);let e=t.createLinearGradient(0,0,65,32);return e.addColorStop(0,"#20202938"),e.addColorStop(.39,"#00000000"),e.addColorStop(.47,"#21243a22"),e.addColorStop(.6,"#00000000"),t.fillStyle=e,t.fillRect(0,0,Ho,dc),n}function $S(){let n=document.createElement("canvas");n.width=fc*Ho,n.height=$f*dc;let t=n.getContext("2d");t.fillStyle=t.createPattern(jS(),"repeat"),t.fillRect(0,0,n.width,n.height),t.fillStyle="#101421",t.textAlign="center",t.font="900 72px Arial";for(let e=0;e<fc*$f;e++){let i=e%fc*Ho,s=Math.floor(e/fc)*dc;t.fillText(String(ZS(e)),i+64,s+78,114)}return n}function t2(n,t){let{position:e,uv:i}=n.attributes,s=n.userData.segments,r=s+1,o=new U,a=new U,c=[-1,1].map(l=>{let A=new mn(1,1,t?5:8,t?3:6),h=A.attributes.position;for(let u=0;u<h.count;u++){let f=h.getX(u),p=h.getY(u),m=(.101+p*.095+l*f*.008)/.52,g=l*.475+f*.81,d=(.5+g/(2*Math.PI))*s,x=Math.floor(d);for(;i.getY(x+r)<m;)x+=r;let y=d-Math.floor(d),C=(m-i.getY(x))/(i.getY(x+r)-i.getY(x)),_=y+C>1;o.fromBufferAttribute(e,_?x+r+1:x).multiplyScalar(Math.abs(1-y-C)).addScaledVector(a.fromBufferAttribute(e,x+1),_?1-C:y).addScaledVector(a.fromBufferAttribute(e,x+r),_?1-y:C);let E=.003+.003*Math.cos(f*Math.PI)*(.6+.4*Math.sin(12*f+5*p));h.setXYZ(u,o.x+E*Math.sin(g),o.y,o.z+E*Math.cos(g))}return A.computeVertexNormals(),A});return Ds(c)}function xx(n,t,e,i){n.number=t2(n.jersey,e),t.number=i(n.number,new Re,$S(),fc,$f)}import{teams as Fs}from"./teams.js";var Ut={};function pc(n,t,e,i=0,s=1){let r=new mn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,i+(s-i)*o.getX(a));n[t]=r,Ut[t]=e}function gc(n,t,e,i,s){return n.setAttribute("tile",new Ze(new Float32Array(160),1)),t.map=new gn(e),t.map.colorSpace=xe,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+i+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${i}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function Cx(n,t){let{uv:e,position:i}=n.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(i.getY(r)+.76)/1.26);let s=gc(n.sleeve,new Re,Ng(Fs),4,6);t&&(s.map.anisotropy=1),Ut.sleeve=s}function e2(n,t){let e=Lg(),i=Gg(e);n.jersey=Pg(t);let s=document.createElement("canvas");s.width=2048,s.height=1536;let r=s.getContext("2d"),o=a=>"#"+a.toString(16).padStart(6,"0");Fs.forEach(([a,c,l],A)=>{r.save(),r.translate(A%4*512,Math.floor(A/4)*256),r.beginPath(),r.rect(0,0,512,256),r.clip(),r.fillStyle=o(c),r.fillRect(0,0,512,256),r.fillStyle=o(l),r.fillRect(0,0,512,11),r.save();for(let p of[-1,1])r.save(),r.translate(256,0),r.scale(p,1),r.beginPath(),r.moveTo(107,256),r.bezierCurveTo(81,173,155,95,37,0),r.lineTo(169,0),r.lineTo(214,256),r.closePath(),r.fill(),r.lineWidth=2,r.strokeStyle="rgba(250,252,255,.65)",r.stroke(),r.restore();if(A%4===1)for(let p=0;p<5;p++)r.beginPath(),r.moveTo(123+p*17,0),r.lineTo(218+p*9,74),r.lineTo(132+p*17,0),r.fill();else if(A%4===2)r.fillRect(0,24,512,26),r.fillRect(0,54,512,5);else if(A%4===3){r.globalAlpha=.17;for(let p=14;p<236;p+=17)for(let m=151;m<386;m+=15)r.beginPath(),r.arc(m+Math.sin(p)*5,p,2+p*.008,0,2*Math.PI),r.fill()}r.restore(),r.fillRect(0,236,512,20),r.save(),A%4===1&&r.transform(1,-.17,0,1,0,46),A%4===2&&r.transform(1,.12,0,1,0,-30),r.fillRect(0,148,512,9+A%3*6),r.fillRect(0,141,512,3),A%4===3&&(r.fillRect(0,8,512,51),r.fillRect(0,60,512,2)),r.restore();let h=r.createLinearGradient(161,0,351,0);h.addColorStop(0,"rgba(0,0,18,.28)"),h.addColorStop(.5,"rgba(3,3,3,0)"),h.addColorStop(1,"rgba(0,0,18,.28)"),r.fillStyle=h,r.fillRect(0,0,512,256);let u=p=>(p>>16)*.3+(p>>8&255)*.59+(p&255)*.11>143?"#111423":"#fffdf7";r.fillStyle=u(c),r.textAlign="center",r.font="italic 900 38px Arial",r.save(),r.translate(256,112),r.scale(153/r.measureText(a).width,1),r.fillText(a,0,0),r.restore(),r.font="bold 10px Arial",r.fillText("R A C I N G",256,125);for(let p of[6,506])r.save(),r.translate(p,0),r.font="italic 900 29px Arial",r.fillText(a,0,107,124),r.font="bold 10px Arial",r.fillText("C Y C L I S M E",0,121,80),r.fillRect(-58,70,25,4),r.fillRect(33,70,25,4),r.fillStyle="rgba(9,15,30,.43)",r.fillRect(-1.5,11,3,226),r.fillStyle="rgba(255,255,255,.36)",r.fillRect(1.5,11,1.5,226),r.fillRect(-3,22,6,11),r.restore();kg(r,A,r.fillStyle,o(l),u(l));let f=r.createLinearGradient(0,163,0,241);f.addColorStop(0,"#050d2600"),f.addColorStop(.07,"#05102666"),f.addColorStop(.13,"#ffffff24"),f.addColorStop(1,"#080c292e"),r.fillStyle=f,r.fillRect(147,163,218,78),r.fillStyle="rgba(0,0,0,.16)",r.fillRect(150,168,212,3);for(let p of[221,291])r.fillRect(p,168,2,70);r.fillStyle="rgba(255,255,255,.2)",r.fillRect(150,171,212,2),r.drawImage(i,0,0),r.restore()}),Ut.jersey=gc(n.jersey,new io({roughness:.8,side:Ae}),s,4,6),t||(Ut.jersey.normalMap=e,Ut.jersey.normalScale.set(.85,.85)),xx(n,Ut,t,gc)}async function yx(n,t,e,i){let s=new es().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(n);s.init().catch(()=>{});let r=async d=>{try{return await s.loadAsync(d+".ktx2")}catch(x){return console.warn(x),new Xs().loadAsync(d+(d==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),mm()]);e2(t,i),n2(t),i2(t);let[a,c,l,A,h,u,f,p]=await o;s.dispose();for(let d of[a,c,l,A,h,u,f,p])d&&(d.isCompressedTexture&&(d.repeat.y=-1,d.offset.y=1),d.colorSpace=xe,d.anisotropy=4);u.wrapS=u.wrapT=ze,e.map=u,Ut.meadow=EI(f,i);let m=new tn({map:a,alphaTest:.33,side:Ae,vertexColors:!0});if(c){c.anisotropy=i?1:4;let d=Qg(c,i);for(let x=0;x<4;x++)t["crown"+x]=Dg(x,i),Ut["crown"+x]=d}let g=ug;for(let d=0;d<4;d++)pc(t,"leaf"+d,m,g[d]+.009,g[d+1]-.009),t["leaf"+d].setAttribute("color",new gt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));pc(t,"fans",new tn({map:l,alphaTest:.35,side:Ae})),Ut.supporters=Ut.fans.clone(),Ut.supporters.map=A,Ut.railfans=p&&Ut.fans.clone(),p&&(Ut.railfans.map=p),Ut.wall=new Re({map:h,side:Ae,vertexColors:!0}),Ut.slate=eI(),Ut.paving=aI(u)}function n2(n){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let i=new gn(t);i.colorSpace=xe,i.anisotropy=4,pc(n,"banner",new Re({map:i}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,c,l])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=c,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(l,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let A=r.createLinearGradient(0,0,0,256);for(let[h,u]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])A.addColorStop(h,"rgba(10,13,27,"+u+")");r.fillStyle=A,r.fillRect(0,0,1024,256);for(let h of[17,256,512,768,1007])for(let u of[18,238]){r.save(),r.translate(h,u),r.scale(1,u===18?1:-1);for(let f of[-1,1]){let p=f*68,m=r.createLinearGradient(0,0,p,78);m.addColorStop(0,"#11152945"),m.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(p*.15,39,p,78),r.quadraticCurveTo(p*.32,33,0,0),r.fillStyle=m,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[f,p]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,f,0,2*Math.PI),r.fillStyle=p,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new gn(s);o.colorSpace=xe,o.anisotropy=4,Ut.sponsor=new Re({map:o,side:Ae,vertexColors:!0}),Ut.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function i2(n){for(let[t,e,i]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,c=r.height,l=t==="gate64000";o.fillStyle=l?"#bd122b":"#ffcf00",o.fillRect(0,0,a,c),o.fillStyle=l?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,c*.66,a,c*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(i,a/2,c-14);let A=new gn(r);A.colorSpace=xe,A.anisotropy=4,pc(n,t,new tn({map:A}))}}function _x(n,t,e,i,s){let r="borne"+t;if(n[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(i)+" m",96,242);let c=new gn(o);return c.colorSpace=xe,c.anisotropy=4,pc(n,r,new tn({map:c})),r}import{at as mc,courseMetres as Dx,markings as I2,roundabout as Ex,roadSlope as Qx,rollBend as x2,direction as ss,angle as $A,clamp as Fi,places as vx,verge as Ai,section as td,shoulder as yc}from"./race.js";var Sn=U,qo=Math.PI,Dn=1382439,Oe=16119278,C2=16764672,Mx=Fs.map(n=>n[1]),kt=new pn,ns=new Sn,Ko=new Sn,is=new ye,ed=new ye,Fx=new hn,Bx=new le,Wo=new le,Ic=new Mt,y2=new Sn(0,1,0),_e=new Sn,Sx=new Float64Array(4);function th(n,t=0,e=0,i=0){if(n>65e3)return zu(kt,n-65e3,t,e,i);Za(Sx,0,n,t),ja(kt,Sx,0,n,i,Qx(n),e),kt.updateMatrix()}function od(n){return th(n),kt.matrix}var Ve={box:new vn,shadow:new mn(2,2).rotateX(-qo/2)},jA=new Re,_2=qg(),E2={bunchFrame:1,number:1,bar:7,ball:6,distantBall:5,shadow:5,bidon:4},eh=class extends zn{constructor(t){super(),this.riders=t==="riders",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){if(!this.riders){Uu(t,t.count),t.computeBoundingSphere(),(t.material===Ut.stone||t.material===Ut.crown0)&&(t.selectRocks=ff(t)),t.frustumCulled=!0;continue}an(t.instanceMatrix,0,t.count)}}prepareRiderMaterial(t){this.lighting?.attach(t),bt||Xg(t)}transform(){return Bx.compose(ns,is,Ko),Wo.multiplyMatrices(kt.matrix,Bx)}addPart(t,e,i=this.transform()){let s=this.parts[t];if(s)!this.riders&&s.count===s.instanceMatrix.count&&Uu(s,s.count*2);else{let l=this.riders?Ts*(E2[t]??2):16;s=this.parts[t]=new Vi(Ve[t],Ut[t]||(t==="shadow"?_2:jA),l),this.riders&&t!=="shadow"&&(s.material===jA&&(s.material=this.riderPaint??=jA.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number";let A=s.geometry.userData.shadowIndices;!bt&&this.riders&&s.castShadow?hf(s):A&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,A),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,i);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&og(r,s.count,this.trim),o&&Vu(o,s.count,this.riderId),a&&Vu(a,s.count,e);let c=a?Oe:e;return this.riders?rg(s,s.count++,c):s.setColorAt(s.count++,Ic.set(c)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),i}wheels(t,e,i){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/rd);ed.set(Math.sin(r),0,0,Math.cos(r)),Ko.setScalar(1),ns.set(0,rd,-.51),Qi.orient(is.copy(ed)),this.spokes.add(this.addPart(s,i),t.v,e),ns.z=.51,is.copy(ed),this.spokes.add(this.addPart(s,i),t.v,e)}shape(t,e,i,s,r,o,a,c,l=0,A=0,h=0,u=0){if(Ko.set(o,a,c),t==="carbonFork"||t==="raceFork")ns.copy(Qi.offset),is.copy(Qi.rotation);else{ns.set(i,s,r);let f=t==="leftGlove"||t==="rightGlove";if(l===0&&A===0&&h===0&&!f)return ns.applyMatrix4(kt.matrix),Wo.copy(kt.matrix).scale(Ko).setPosition(ns),this.addPart(t,e,Wo);let p=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";is.setFromEuler(Fx.set(l,A,h,p)),f&&Qi.orient(is,u)}return this.addPart(t,e)}rod(t,e,i,s,r="bar"){_e.subVectors(i,e);let o=_e.length();ns.lerpVectors(e,i,.5),Ko.set(s,o,s),_e.divideScalar(o||1),r==="sleeve"?Ug(is,_e):is.setFromUnitVectors(y2,_e),this.addPart(r,t)}},Vo={point:new Sn,orientation:new ye},wx=new ye;function v2(n,{mission:t,helper:e}){if(!t?.elapsed||!e||n.p.feed)return null;let{p:i}=n;return th((e.s+i.s)*.5,(e.x+i.x)*.5),Vo.point.set(0,1.294,.018).applyMatrix4(kt.matrix),Vo.orientation.copy(kt.quaternion),Vo.helper=e,Vo.side=t.side,Vo.u=t.elapsed/t.duration,Vo}var Qi=M0(),M2=zA(),B2=zA(),nd=new Sn(0,.32,.03),id=new Sn,bx=new Sn,S2=new Sn,w2=new Sn,b2=new Sn,T2=new Sn;function R2(n,t,e,i,s,r,o,a,c,l,A,h){let u=A&&t===e.p,f=o?d2(t,e):0;n.riderId=t.id;let p=t.finishStation??t.s,m=t.phase,g=Mx[t.team%Mx.length],d=[12813145,15838849,9721139,14259559][t.id%4],x=Fs[t.team][t.id%2?1:2],y=h.gaps[t.id],C=Math.abs(y),_=t===e.p?c.curve:t.coastBend??x2(p,t.x,t.v,t.id,h.origin+y),E=t===e.p?c.heading:t.coastHeading??Ou(t),I=t===r?.helper,v=r&&(I||!t.id)?r.side*(I?-1:1):0,B=v?Math.sin(Math.PI*r.u):0,M=LI(t),S=M?.reach||0,b=t.id?.925+t.id*37%15*.01:1,w=t.id?.955+t.id*11%10*.01:1,D=v&&!I&&e.bottles<2?kI(r.u):0,L=(t.posture??(t.tuck?1:0))*(1-S)*(1-D)+Rf(e.bottles)*D+(M?.lean??0),N=t===e.p?c.lean:Fi(Math.atan(_*t.v*t.v/9.81),-.48,.48),F=t.id?v||M?0:FI(t,e.time,N,L):xc*(1-S)*(1-B)*(1-.55*L),G=t.id*4;ja(kt,l,G,p,E);let k=t===e.p?n.surface:null;hm(kt,p,n.roadSections,k),k&&(n.impact=k.update(e,pr.value?.image.data));let P=f2(t,L,Math.max(S,D,B),w,e.time,F,N,k&&bs.value?k.front.pulse:0,u,k&&bs.value?k.rear.pulse:0),{sway:K,lift:q,shift:it,pitch:H,roll:et,twist:W,torso:J,headX:V}=P,j=P.sy+.036,ut=P.sz,ht=N+P.rock+(t.bank||0)+(t.windLean||0),_t=Math.sin(ht),Et=n.features(t.id,C,o,e.rear),mt=!(Et&TA);kt.updateMatrix(),k&&n.rearward&&n.rearward.setFromMatrixColumn(kt.matrix,2);let Vt=t.id===n.closeBike,Lt=n.mirror&&C<15,qt=!mt||a||Lt,Yt=qt?Math.cos(ht):1;qt&&Qi.turn(v0(t,_),_t,Yt);let Se=(P.sx+K)*.5-1.08*_t;if(n.shape("shadow",Oe,Se,.03,(ut+P.z)*.5,.49,1,1.1),!mt){n.shape("shadow",Oe,-.34*_t,.016,0,.17,1,.89);let Q=!t.id||Vt?c2:l2,T=Qi.contact(_t,Yt,Q);e.weather&&n.spray.add(t,kt.matrix,T),n.addPart("shadow",Oe,tf(Wo,kt.matrix,T.x,T.z,T.yaw,-.51,k?.front)),n.addPart("shadow",Oe,tf(Wo,kt.matrix,T.rearX,T.rearZ,0,.51,k?.rear));let X=kt.matrix.elements;kt.position.x+=X[4]*T.lift,kt.position.y+=X[5]*T.lift,kt.position.z+=X[6]*T.lift,kt.rotation.set(kt.rotation.x+T.pitch,kt.rotation.y,ht)}if(P.free>0&&!mt){let Q=.098*P.free*P.free;n.shape("shadow",Oe,.25*P.support,.036,-.14+Math.min(P.travel,.21),Q,1,1.55*Q)}mt&&(e.weather&&n.spray.add(t,kt.matrix),kt.rotation.z=ht),kt.updateMatrix();let{shape:Zt,rod:me,ball:Jt}=n;t.id||R0(t,e.gels,Zt,P),Lt&&(n.mirror.select(kt.rotation.z,g,d,C,a),a=n.mirror),a&&a.bike(kt.matrix,Qi,P),mt||Zt(!t.id||Vt?"carbonFork":"raceFork",t.id?x:16763909,0,0,0,1,1,1),mt?n.addPart("bunchFrame",x,kt.matrix):!t.id||Vt?(Vt?(Ve.rivalFrame.userData.setGear(t.gear),n.addPart("rivalFrame",x,kt.matrix)):(Ve.carbonFrame.userData.setGear(t.gear),n.addPart("carbonFrame",Oe,kt.matrix),Ut.driveChain.map.offset.x=t.links==null?h1(m):t.links/2,n.addPart("driveChain",Oe,kt.matrix),n.parts.driveChain.geometry=Ve.driveChain.userData.select(t.gear)),Zt("cassette",Oe,0,rd,.51,1,1,1,-(t.cassetteAngle??m*a1)),Zt("crankset",Oe,0,.32,.03,1,1,1,qo-m),n.wheels(t,!0,Vt?x:16763909)):(n.addPart("frameset",x,kt.matrix),n.wheels(t,!1,Oe)),mt?Zt("distantBall",Dn,K,1.024+q,.158-it,.176,.125,.14):Zt("bibPanel",t.team,K,1.034+q,.158-it,1,1,1,P.hipPitch,P.hipYaw,P.hipRoll);let he=Zt(mt||bt&&!o?"bunchJersey":"jersey",t.team,K,1.063+q,.166-it,b,J,1,H,W,et);Et&RA&&n.addPart("number",t.id,he),n.trim=g;for(let Q of[-1,1]){let T=KI(m,Q,q,it,K,P.kneeOpen,P,Q<0?M2:B2),{hip:X,knee:At,ankle:at,pedal:nt,shoe:ct,pitch:st}=T;nd.x=Q*.077,a&&(a.limb(X,At,.081),a.limb(At,at,.053,!0),a.limb(at,ct,.052),a.limb(nd,nt,.019)),o?i.add(kt.matrix,T,Q,d,g):(me(d,X,At,1,"bunchThigh"),me(d,At,at,1,"bunchCalf")),mt?Zt("distantBall",Oe,ct.x,ct.y+.025,ct.z+.021,.052,.049,.137,st):Zt(t.id?"packShoe":"shoe",Oe,ct.x,ct.y,ct.z,1,1,1,st),ct!==nt&&!mt&&Zt("box",Dn,nt.x,nt.y,nt.z,.067,.016,.083),t.id&&!Vt&&!mt&&me(Dn,nd,nt,.017);let rt=Q*.175*b,pt=S2.set(P.sx+P.rightX*rt,P.sy+P.rightY*rt,P.sz+P.rightZ*rt),Ct=w2,O=t.tops||0,Z=p2(b2,Q,O?-O:(t.posture??(t.tuck?1:0))*(1-S)*(1-B)),lt=o&&!O?Fi((.958-Z.y)/.117,0,1):0;if(mt||Qi.point(Z),Q===1&&(!t.id||M)&&NI(Z,M,t.id?0:e.bottles,Zt,t.id?j-.018:j,ut,V,P.headRoll,P,t.id?-.11:-.09),Q===1&&t.id&&!mt&&!M?.drink&&Zt("bidon",Oe,0,.558,-.128,1,1,1,-.85),v===Q){let yt=T2.copy(r.point).applyMatrix4(Wo.copy(kt.matrix).invert());wx.copy(kt.quaternion).invert().multiply(r.orientation),GI(Z,yt,r.u,Q,I,e.bottles,Zt,wx)}let ft=u2(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Q,e.time);if(OI(pt,Z,Q,Ct,v===Q?B:0,ft,Q===1?S:0,P.footLoad,P.barPull,n.closeArms[2*t.id+(Q>0?1:0)]),a&&(a.limb(pt,Ct,.052),a.limb(Ct,Z,.041,!0)),mt){me(g,pt,Ct,b,"bunchSleeve"),me(d,Ct,Z,1,"bunchArm");continue}let It=id.lerpVectors(pt,Ct,.74);if(me(t.team,pt,It,b,"sleeve"),o?s.add(kt.matrix,pt,Ct,Z,d,b):(me(d,pt,Ct,.048),Jt(d,Ct.x,Ct.y,Ct.z,.047,.047,.047),me(d,Ct,Z,1,"arm")),o){let yt=v===Q?B:Q===1?S:0,Kt=m2(Q,O)*(1-yt),dt=lt*(1-yt),se=M?.drink?0:yt,zt=g2(Kt,dt,yt,f),St=Q*(.2*se+.24*Kt),re=Q*(.18*dt+1.14*se),De=Q===1&&S?UI(Z,Ct,S,zt,St,re,M.drink):null;Zt(Q===1?"rightGlove":"leftGlove",d,Z.x,Z.y,Z.z,1,1,1,De?.x??zt,De?.y??St,De?.z??re,yt)}else Jt(Dn,Z.x,Z.y,Z.z,.05,.047,.065);t.id&&!Vt&&bt&&me(Dn,Qi.point(id.set(Q*.208,.958,-.579)),Qi.point(bx.set(Q*.208,.82,-.51)),.019)}let z=-.14*L+.42*P.rise+.15*(M?.sip||0),Ce=j+.081,fe=ut-.122,ae=t.team%5===2?Oe:t.team%5===4?x:g;if(n.trim=ae===Fs[t.team][2]?g:Fs[t.team][2],mt){Zt("distantBall",d,V,Ce-.05,fe+.031,.094,.122,.121,-.53),e.rear&&Zt("distantBall",1717326,V,Ce-.023,fe-.063,.098,.034,.061,-.14),Zt("helmet",ae,V,Ce-.018,fe,1,1,1,-.11+z,0,P.headRoll);return}let xt=P.turnYaw;if(!u){let Q=Fi($A(ss(p+8)-l[G+3])*.62,-.39,.39),T=t.id?.027*Math.sin(m*.47+t.id):Cc*1.8;xt=(Q*(1-Math.abs(F))+T)*(1-S)}xt+=(1.3*F-.52*v*B)*(1-S),me(d,id.set(P.sx,j-.064,ut+.02),bx.set(V,Ce-.03,fe+.046),.067);let ce=o?"shell":"helmet",Pt=t.id?o||M||Et&DA?"packHead":null:"head";Pt||(Jt(d,V,Ce-.035,fe,.092,.103,.106,-.35),e.rear&&Jt(1717326,V,Ce-.023,fe-.063,.098,.034,.061,-.14));let Ht=Zt(Pt??ce,Pt?t.id?d:Oe:ae,V,Ce-(t.id?.018:0),fe,1,1,1,(t.id?-.11:-.09)+z,xt,P.headRoll);Pt&&n.addPart(ce,ae,Ht)}var xc=0,bt=!1,Cc=0,Tx=async n=>{let t=await To(n,bt);return t.wrapS=t.wrapT=ze,t.colorSpace=xe,t.anisotropy=bt?1:4,t},rs,Rn=new Te({specular:3420206,shininess:11,color:11775917,side:Ae});Rn.onBeforeCompile=n=>{Ig(n,rs.map),n.uniforms.pavementField=pr,n.fragmentShader=`uniform sampler2D pavementField;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",Im).replace("#include <lights_phong_fragment>",`#include <lights_phong_fragment>
      material.specularShininess*=mix(.74,1.64,max(burnish,waterFilm));`),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",CA("map","vMapUv","diffuseColor.rgb"))};var qn=new Re({vertexColors:!0,color:12241025,side:Ae}),hi=new Re({vertexColors:!0,side:Ae});function cd(n,t,e,i,s){let r=new Ft;for(let[a,c,l]of[["position",n,3],["uv",e,2],["color",s,3]])c&&r.setAttribute(a,new gt(c,l));r.setIndex(t),r.computeVertexNormals();let o=new Xt(r,i);return o.receiveShadow=i===Rn||i===qn||i===hi,o}var Yo,vr,Lx,sd,ad;function Rx(n=[],t,e,i=[]){let s=[],r=[],o=[],a=[];for(let c=0;c<n.length;c+=bt?6:3){let l=t+n[c],A=e+n[c+1],h=((l*73856093^A*19349663)>>>0)%997/997,u=vr(l,A)-2.6,f=n[c+2],p=Math.floor(h*(f===0?4:2))+(f===2?2:0),m=h*73.63%1,g=11+m*10,d=g*((p<2?.235:.31)+.1*(h*149.73%1)),x=Ve["leaf"+p].attributes.uv;for(let y of[h*3,h*3+1.571]){let C=d*Math.cos(y),_=d*Math.sin(y),E=s.length/3;for(let I=0;I<4;I++){let v=I%2?1:-1;s.push(l+C*v,u+(I<2?g:0),A+_*v),o.push(x.getX(m<.5?I^1:I),x.getY(I));let B=(I<2?.84:.23)*(.73+h*.27);a.push(.85*B,B,.88*B)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let c of i){let l=Ve["leaf"+c.kind].attributes.uv;for(let A of[c.turn,c.turn+Math.PI/2]){let h=Math.cos(A)*c.width*.5,u=-Math.sin(A)*c.width*.5,f=s.length/3;for(let p=0;p<4;p++){let m=p%2?1:-1;s.push(c.x+h*m,c.y+(p<2?c.height:0),c.z+u*m),o.push(l.getX(c.flip<0?p^1:p),l.getY(p));let g=c.light*(p<2?1:.27);a.push(.98*g,1.06*g,.84*g)}r.push(f,f+2,f+1,f+1,f+2,f+3)}}return cd(s,r,o,Ut.grove,a)}async function D2(n,t,e){let[i,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),bA("near"),F0()]),o=new DataView(i),a=new Map;for(let _=0;_<o.byteLength;){let E=o.getUint16(_+4,!0);E&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,E*3)),_+=6+E*3}let c=new Uint16Array(s),l=new Map,A=new Map;vr=dg(c,l);let h=Q0(r,vr);Yo=Gm(c,l,bt);let u=(await t)?.ground,f=bt?2:1,p=48/f+1,m=lI(p,bt?4:2),g=(p-1)**2*6,d=bu(p,m.array),x,y,C;return function(E,I){let v=Math.floor(E/192),B=Math.floor(I/192);if(!(x===v&&y===B)){x=v,y=B,C??=L0(h,a,M=>{let S=Rx([],0,0,M);return S.geometry.index.setUsage(He),n.add(S),S}),C(v,B);for(let[M,S]of A)if(Math.abs(Math.floor(M/1e3)-v)>2||Math.abs(M%1e3-B)>2){A.delete(M),n.remove(S),S.geometry.dispose();for(let b of S.children)b.geometry.dispose()}for(let M=v-2;M<=v+2;M++)for(let S=B-2;S<=B+2;S++){let b=M*1e3+S,w=l.get(b);if(!w||A.has(b))continue;let D=new Float32Array(p*p*3),L=new Float32Array(p*p*2),N=new Uint8Array(p*p*3),F=0;for(let q=0;q<49;q+=f)for(let it=0;it<49;it+=f){let H=M*192+it*4,et=S*192+q*4;D[F*3]=H,D[F*3+1]=c[w+q*49+it]/20,D[F*3+2]=et;let W=(u?.[w+q*49+it]||0)/255;N[F*3]=255-180*W,N[F*3+1]=255-160*W,N[F*3+2]=255-121*W,L[F*2]=H/9,L[F*2+1]=et/9,F++}let G=new Ft;G.setAttribute("position",new Gt(D,3)),G.setAttribute("uv",new Gt(L,2)),G.setAttribute("color",new Gt(N,3,!0)),G.setIndex(new Gt(d.subarray(0,g),1)),G.computeVertexNormals(),Em(G.attributes.normal,M,S,p,vr),G.setIndex(new Gt(d,1));let k=Ar(G,G.index,0,g),P=Ar(G,G.index,g,m.count),K=new Xt(G,Lx??qn);K.receiveShadow=!bt,K.onBeforeRender=(q,it,H)=>{Math.max(Math.abs(H.position.x-(M+.5)*192),Math.abs(H.position.z-(S+.5)*192))>(bt?212:272)?P(e):k(e)},K.renderOrder=-3,a.has(b)&&K.add(Rx(a.get(b),M*192,S*192,h.get(b))),n.add(K),A.set(b,K)}}}}async function Q2(n,t,e){let[i,s,r,o,a,c,l]=await Promise.all([To("france",bt),bA("relief"),bA("terrain"),hI(),uI(),AI(),bt?null:N0(),t]),A=new Ne(new Uint8Array(s),2048,1024,Ke);A.magFilter=de,A.minFilter=Ue,A.generateMipmaps=!0,A.needsUpdate=!0,i.colorSpace=xe,i.anisotropy=bt?1:4;let h=gI(i,bt),u=Vm(i,bt);Object.assign(h.uniforms,u.uniforms),h.valley=u,h.uniforms.cloudMap={value:fI()},h.uniforms.cloudTime=Wn,h.uniforms.woodMap={value:c},h.uniforms.pastureMap={value:a},h.uniforms.cragMap={value:o},h.uniforms.reliefMap={value:A};let f=bt?XA(i,h,null,hi):null;bt&&(Lx=XA(i,h,qn,hi),Ut.bank=XA(i,h,qn,hi),Ut.bank.side=Ae);let p=OA+PA+`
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
  `,m=ue.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of bt?[]:[hi,qn])I.onBeforeCompile=v=>{Object.assign(v.uniforms,h.uniforms,{mountainWeather:We}),v.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),v.uniforms.outcrop={value:hi.map},v.uniforms.aerial={value:i},v.vertexShader=`varying vec2 photoUv; varying float altitude;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),v.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+v.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",p+LA+So+_A+EA+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
      vec3 colour=valleyPhoto(photoUv,ridgePhoto(photoUv,texture2D(aerial,photoUv).rgb));
      vec4 snow=snowLayer(photoUv,altitude,surveyNormal,mountainWeather);
      float stone=smoothstep(1870.,2050.,altitude+95.*(1.-abs(incline))+90.*(colour.r-colour.g));
      diffuseColor.rgb=groundCover(map,outcrop,vMapUv,diffuseColor.rgb,stone,altitude,vFogDepth);
      float mottling=texture2D(map,vMapUv*.137).g;
      float amount=(.12+.68*smoothstep(5.,92.,vFogDepth))*(1.-smoothstep(.65,.9,colour.b));
      diffuseColor.rgb=mix(diffuseColor.rgb,colour*(.68+mottling*2.1),amount);
      diffuseColor.rgb=alpineTurf(diffuseColor.rgb,photoUv*vec2(57466.88,28733.44),altitude,abs(incline),vFogDepth,mountainWeather);
      diffuseColor.rgb=cutFace(outcrop,diffuseColor.rgb,vMapUv,altitude,surveyNormal,vFogDepth,mountainWeather);
      if(mountainWeather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb*.66,snow.rgb*.83,snow.a);
      else if(mountainWeather>.5)diffuseColor.rgb*=.66;
      `).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,shadeTerrain(photoUv,colour,snow),smoothstep(15.,78.,vFogDepth));
        #include <opaque_fragment>`)};let g=new Int16Array(r);p0(g,bt);let d=new tn({vertexColors:!0,map:i,side:Ae});d.onBeforeCompile=I=>{Object.assign(I.uniforms,h.uniforms,{mountainWeather:We}),I.vertexShader=rf(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:hi.map},I.fragmentShader=I.fragmentShader.replace("void main() {",kA+p+"void main() {").replace("#include <fog_fragment>",`
      #ifdef USE_FOG
      float density=fogDensity*(mountainWeather<.5?.57:1.);
      float amount=terrainMist(density*vFogDepth,mountainWeather);
      vec3 haze=mountainWeather<.5?mix(vec3(.61,.72,.85),vec3(.88,.89,.89),smoothstep(4500.,10800.,vFogDepth)):fogColor;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,haze,amount);
      #endif`).replace("#include <color_fragment>","").replace("#include <map_fragment>",`
 diffuseColor.rgb=vColor.rgb;
 vec3 ground=ridgePhoto(vMapUv,texture2D(map,vMapUv).rgb);
 float coverage=step(.001,vMapUv.x)*step(vMapUv.x,.999)*step(.001,vMapUv.y)*step(vMapUv.y,.999)*(1.-smoothstep(.72,.91,ground.b));
 diffuseColor.rgb=mix(diffuseColor.rgb,shadeTerrain(vMapUv,ground,snowLayer(vMapUv,rockHeight,surveyNormal,mountainWeather)),coverage);
 `)},bt||$u(d);let{cols:x,step:y,elevation:C,tile:_}=E0(g,bt,mc),E=dm(h2,y*28.06);for(let I=128;I<=896;I+=128)for(let v=384;v<=2176;v+=128){let{geometry:B,detailed:M}=_(v,I),S=new Xt(B,f??d),b=new Gt(gm(C,x),1);if(M){let w=new Gt(cI(C,x)(bt?28:12),1);pm(B.index.array,w.array,x,v/y,I/y,E);let D=um(C,x,w.array,b.array);B.setAttribute("ridgeDelta",new Gt(D,2)),l&&U0(B,l,v,I);let L=Ar(B,B.index),N=Ar(B,w),F=Ar(B,b),G=(v+64)*28.06,k=(I+64)*28.06;S.onBeforeRender=(P,K,q)=>{let it=Math.max(Math.abs(G-q.position.x),Math.abs(k-q.position.z));it<(bt?ef:sf)?L(e):it<nf?N(e):F(e)}}else{B.setIndex(b);let w=Ar(B,b);S.onBeforeRender=()=>w(e)}S.renderOrder=2,n.add(S)}return h}function*F2(n,t,e,i){let s=Math.min(t+160,Ms);if(!(!Er(t)&&!Er(s))){Mg(n,t,s,e,i);for(let r of[0,1,2]){yield n;let o=r!==0,a=[],c=[],l=[],A=[],h=o?8:4,u=Ut[["sponsor","fans","supporters"][r]],f=o&&Tg(r-1,u,u.userData.cheerDepth,e,i);for(let m of[-1,1])for(let g=t||-16;g<s;g+=h)for(let d=0;d<=(o&&!bt?1:0);d++){let x=g;if(x>=0&&!Er(x))continue;let y=Math.floor(x/h)+m*17+d*213,C=.5+.5*Math.sin(y*107.14),_=(2+g/8+d+(m>0?1:0))%2;if(o&&r!==1+_)continue;let E=$A(ss(x+h)-ss(x)),I=m*$A(ss(x+h+10)-ss(x-10))<-.38;if(d&&I||o&&(E*m<-.61||d&&(C<.37||Math.abs(E)>.32)))continue;let v=o?C>.5:m>0;if(o){f.add(x,m,d,v,I,y);continue}let B=-.05,M=1.08,S=new Mt(Oe).multiplyScalar(.86+.14*C),b=(Math.floor(x/12)+3)%3;for(let w=0;w<=h;w++){let D=x+w;e(D);let L=a.length/3;_e.set((i(D)-.24)*m,0,0).applyMatrix4(kt.matrix);for(let N of[0,1]){a.push(_e.x,_e.y+B+N*M,_e.z);let F=v?1-w/h:w/h;c.push(F,(2-b+.007+.986*N)/3),A.push(S.r,S.g,S.b)}if(w){let N=L-2,F=L,G=L+1,k=L-1;m>0?l.push(N,G,F,N,k,G):l.push(N,F,G,N,G,k)}}}if(!o&&!a.length)continue;u.vertexColors=!0;let p=o?f.finish():cd(a,l,c,u,A);p&&(p.castShadow=!bt,p.receiveShadow=!o,n.add(p))}}}function*L2(n){let t=new eh("section"),e=n+814,i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=n*160,r=s<960?null:Nm({at:mc,direction:ss,shoulder:yc,urban:wo,edgeShift:Si,homes:vx.homes,ground:vr,shade:rs.verge});yield*nI(t,vx.homes[n],i,vr,mc,Ut,bt,r,s),yield t;let{frame:o,edge:a}=X0(s,kt.matrix,od,yc),c=oI(t,s,o,a,wo,Ut.paving,rs.verge,r,Si,Bu);Km(t,s,o,a,Ut,bt),yield t,yield*F2(t,s,o,a),yield t;let l=BI();for(let d of[-1,1]){let x=!1;for(let y=s;y<Math.min(s+160,65e3);y+=4){let C=td(y);if(Er(y)||Ai[C+5]===1&&!(y>=460&&y<904&&d===-1)||Ai[C+(d>0?3:1)]>=-17){x=!1;continue}for(let _=x?2:0;_<=4;_+=2)l.add(d,y+_,o(y+_),a(y+_),_!==0);x=!0}}l.finish(t);let A=em(s,bt),h=vI(s,bt,rs.verge);for(let d=s;d<Math.min(s+160,65e3);d+=2){(d-s)%16===0&&(yield t),h.mark();let x=td(d);if(Er(d)||Ex(d))continue;let y=o(d),C=a(d),_=Ai[x+5]===1&&(d<512||d>=816);for(let E of[-1,1]){let I=x+(E>0?2:0),v=Si.get(E*d);if(v&&!v.street||r?.width(d,E)>1.76||_&&Ai[I]<2&&(Math.cos(d*.146+E)<-.08||(d+E*4)%26<6))continue;let B=!_&&d>910&&Ai[I]<2;B&&(_e.set(E*(C+6),0,0).applyMatrix4(y),B=_0(d,_e.x,_e.z)),!_&&d>910&&A.allow(d,E),h.add(y,d,E,C+(_?1.83:0),_?Math.max(2,Ai[I]):Ai[I],Ai[I+1]*.01,B?Yo:null,B&&y.elements[13]>1350?Af:null)}}let u=km(),f=[];for(let d of[0,-1,1]){yield t;let x=[],y=[],C=[],_=[],E=[],I=d?[]:null,v=d?[3.65,4.15,4.82,5.48,6.05,6.57]:Wa,B=s||-32,M;for(let b=B;b<=Math.min(s+160,Ms);b+=2){o(b);let w=a(b),D=d?0:Dx(b),L=D/5;!d&&b===B&&(M=a2(L));let N=d?0:r2(I2,D,c?.[(b-s)/2]),F=d&&.47+.53*Fi((b-770)/120,0,1),G=d&&.065*Math.cos(b/41),k=d&&Ex(b),P=d&&Si.get(d*b);for(let K=0;K<v.length;K++){let q=d?(w+(v[K]-3.7)*F)*d:w*Math.sign(v[K]),it=x.length/3,H=Math.max(0,Math.abs(q)-w-.36),et=d?-.035+H*(G+.04*i())-H**2*.053:0;_e.set(q,et,0).applyMatrix4(kt.matrix);let W=d?P:AA(b,Math.sign(q));if(W){let J=d?Math.max(0,1-H*.5):1;_e.x+=J*W.x,_e.z+=J*W.z}if(b>Ms-8&&$0(_e,b,Yo(_e.x,_e.z)??_e.y),d&&K>=3){let J=Yo(_e.x,_e.z)??_e.y-1,V=(K-2)/3,j=Fi(J-.28-_e.y,-1.25,.18);_e.y+=j*V*V,K===v.length-1&&u.add(_e,b===B,J,kt.matrix.elements)}if(k&&Math.hypot(_e.x-wA.x,_e.z-wA.z)<20&&(_e.y-=.36),x.push(_e.x,_e.y,_e.z),!d)o2(y,_,q,w,L,b,N,M),cg(E,b,q);else{y.push(_e.x/9,_e.z/9);let J=rs.verge(b,q);I.push(1-.52*J,1-.46*J,1-.33*J)}if(K&&b>B){let J=it-v.length;C.push(J-1,it-1,it,J-1,it,J)}}}if(yield t,d){let b=Su(x,v.length,B);f[d>0?1:0]=b,h.groundRoots(d,b,{pos:x,columns:v.length,begin:B,colors:I}),yield t,A.scatter(d,B,v.length,x,I),t.grassRows=A.rows,t.grassBounds=A.bounds}let S=cd(x,C,y,d?ad??qn:Rn,I);d||(t.road=S,S.geometry.setAttribute("roadPlace",new gt(_,4)),S.geometry.setAttribute("chalkPlace",new gt(E,3)),t.roadY=Su(S.geometry.attributes.position.array,v.length,B,S.geometry.attributes.uv.array)),t.add(S)}yield t,u.finish(t,bt?Ut.bank:qn),yield t,kt.position.set(0,0,0),kt.rotation.set(0,0,0),kt.updateMatrix();let p=bt?"scan1":"scree";if(_m(s,Yo,bt,(d,x,y,C,_,E,I,v,B,M)=>h.excludeRock(t.shape(p,M,d,x,y,C,_,E,I,v,B))),t.parts.scree){let d=t.parts.scree;t.scree=uf(d),t.remove(d),delete t.parts.scree}let m=(...d)=>t.shape(...d);function g(d,x,y,C,_,E,I,v,B,M,S=0){ns.set(C,0,_),Ko.set(E,I,v),is.setFromEuler(Fx.set(B,M,S,"XYZ"));let b=t.transform();if(!ym(b))return;let w=b.elements,D=zm(d,w[12],w[14],I,f[C>0?1:0],Yo);D!=null&&(w[13]=D,h.excludeRock(b),t.addPart(x,y,b))}for(let d=s;d<Math.min(s+160,Ms);d+=4){(d-s)%32===0&&(yield t),o(d);let x=a(d),y=td(d),C=Ai[y+5]===1&&(d<512||d>=816),_=Er(d);for(let I of[-1,1]){let v=y+(I>0?2:0),B=Ai[v],M=Ai[v+1]*.01,S=I*(x-.24);if(_?m("box",Dn,S,.51,0,.08,1.04,.065):I===1&&yf(d)&&c?.[(d-s)/2]?(rI(m,kt.matrix,x,Si.get(d)),o(d)):c?.[(d-s)/2]&&Bu(d,I)?(sI(m,kt.matrix,x,Si.get(I*d),I),o(d)):(!C||I===-1&&d>=460&&d<904)&&M<-.17?(m("box",8817032,I*(x+.265),.3,-.065,.099,.93,.128),d%12===0&&(m("box",2633010,I*(x+.113),.731,-.05,.095,.19,.035),m("box",I===1?16774621:14848322,I*(x+.113),.739,-.027,.062,.125,.015))):!C&&d%40===0&&M<.08&&(m("bar",Oe,S+I*.81,.43,0,.095,.94,.095),m("bar",12723476,S+I*.81,.75,0,.098,.15,.098)),I===-1&&d>=510&&d<816){let w=.5+.5*Math.sin(d*.073),D=3.4+w*1.1+.4*Math.cos(d*3),L=8.2+1.7*Math.cos(d*.53),N=1.7+.6*Math.sin(d*.23)+.5*Math.cos(d);m(d%12?"leaf3":"leaf2",11978948,-x-L,N-5,-1,8.8+Math.sin(d),10,1,0,1.02+.32*Math.cos(d)),m("leaf3",12109230,-x-3.2,-1.26+w*.62,0,D*1.22,4.87,1,0,1.15+.28*Math.sin(d)),Ve.crown3&&d%8===0?m("crown3",12438957,-x-2.85,-1.68,-1.8,D*.73,2.48+w+.25*Math.sin(d),D,0,d):m("leaf2",11648158,-x-2.3,-1.17,-1.95,D*.83,4.45+w,1,0,.99+.24*Math.sin(d))}let b=fg(d,I,vr);if(b){let{x:w,y:D,z:L,kind:N,width:F,height:G,turn:k,flip:P,light:K,warmth:q}=b;if(kt.position.set(w,D,L),kt.rotation.set(0,0,0),kt.updateMatrix(),Ve["crown"+N])Ic.setRGB(K*(.78+.24*q),K,K*(.95-.23*q)),m("crown"+N,Ic.getHex(),0,0,0,F,G,F,0,k+(P<0?Math.PI:0));else for(let it of[k,k+Math.PI/2])Ic.setRGB(K*(.78+.24*q),K,K*(.95-.23*q)),m("leaf"+N,Ic.getHex(),0,G*.5,0,F*P,G,1,0,it);o(d)}if(!C&&d>=910){if(M>.19&&!_&&B<2&&i()>.15){let w=Math.min(3.8,.6+M*5.4),D=Math.sin(d*.097+I)+.65*Math.sin(d*.253),L=Fi(.48+.42*D+.32*(i()-.5),.1,1),N=Math.floor(i()*3),F=3.54+i()*.93,G=.83+i()*.82,k=1.31+i()*1.54,P=.52*(i()-.5),K=i()*.84-.42+(d%8?qo:0),q=-I*(.08+i()*.23);L>.21&&g(d,"scan"+N,L>.65?14278886:12371379,I*(x+F),P*3.8,G*(.58+.42*L),Math.min(w*(.18+.67*L),G*1.17),k*(.46+.54*L),P,K,q)}if(!_&&i()<.46){let w=.18+i()*.64;g(d,"scan"+Math.floor(i()*3),15000792,I*(x+w+.35+i()*1.2),i()*2,w,w*.78,w*1.24,i()*.24,i()*3)}}}if([15e3,37e3,64e3,65e3].includes(d)){let I=d===64e3,v=I?13769778:C2,B=2*x+.4;for(let M of[-1,1]){let S=M*B/2;m("box",Dn,S,2.2,0,.56,4.5,.7),m("box",v,S,2.35,.36,.46,3,.04),m("banner",Oe,S,2.35,.395,2.86,.45,1,0,0,M*qo/2);for(let b=0;b<3;b++)m("box",Oe,S,.24+b*.19,.37,.48,.09,.025)}if(m("box",Dn,0,4.4,0,B+.58,1.42,.73),m("gate"+d,Oe,0,4.4,.38,B+.5,1.31,1),d===65e3){for(let M=0;M<36;M++){let S=(B+.5)/36;m("box",M%2?Oe:Dn,(M-17.5)*S,3.66,.33,S,.15,.1)}for(let M of[-1,1]){let S=M*B*.5;m("box",Dn,S,5.31,0,.42,.49,.39),m("ball",16468022,S,5.34,.2,.11,.11,.06)}}if(I)for(let M=0;M<10;M++)m("box",v,0,3.65-M*.088,0,1-.096*M,.093,.08);else m("box",Oe,0,.015,0,B-.55,.021,.48),m("box",Dn,0,.029,0,B-.55,.012,.06)}if(d%1e3===0&&(d>=1e3&&d<15e3||d>=29e3&&d<37e3||d>=49e3&&d<64e3)){let I=d<15e3?15e3:d<37e3?37e3:65e3,v=mc(d),B=_x(Ve,d,I,v,mc(d+1e3)-v),M=x+.18;m("bar",12435385,M,1.13,0,.048,2.38,.048),m("box",Dn,M,2.31,0,.8,1.06,.085),m(B,Oe,M,2.31,.05,.765,1.02,1)}let E=(d<15e3?15e3:d<37e3?37e3:65e3)-d;if([5e3,3e3,1e3,500,300,200,100].includes(E)&&d!==64e3)for(let I of[-1,1]){if(I===1&&E>=1e3)continue;let v=I*(x-.12);m("bar",Dn,v,1.23,0,.05,2.5,.05),m("box",Dn,v,2.55,0,1.05,.79,.1),m("sign"+E,Oe,v,2.55,.062,1,.75,1)}}if(s===0){for(let[d,x]of A2.entries()){th(x.s+.93,x.x);let y=d===0?16763426:15197142;m("box",y,0,.012,0,.83,.006,.075);for(let C of[-1,1])m("box",y,.38*C,.012,.21,.07,.006,.42)}th(10.8),m("box",Oe,0,.014,0,6.76,.006,.18)}for(let d of Ya.get(s)??[])kt.position.set(d.x,d.y,d.z),kt.rotation.set(0,d.yaw,0),kt.updateMatrix(),hA(m,d.arrow);return s===16e3&&Lm(t,kt,Rn,ad??qn,bt),yield t,h.finish(t,Ut.meadow),yield t,t.renderOrder=-2,t.finish(),t.updateVisibility=mI(t,s,Ut,bt),t}async function OL(n="auto",t=0,e){lg();let i=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));bt=n==="performance"||n!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),i.dataset.quality=bt?"Performance":"High detail";let a=i.getContext("webgl2",{antialias:!bt,alpha:!bt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let c=new oA({canvas:i,context:a});c.setClearAlpha(1),document.body.prepend(c.domElement);let l=new Hi,A=new En(58,1,.09,13400),h=new eh("riders");h.shape=h.shape.bind(h),h.rod=h.rod.bind(h),h.ball=h.shape.bind(null,"ball"),h.renderOrder=-4,l.fog=new da(15787735,Ir[0]);let u=Promise.all([Tx("grass_path_2"),Tx("rocky_terrain_02"),To("sky",bt)]).then(([nt,ct,st])=>(qn.map=nt,hi.map=ct,st)),f=_1(l,bt,t),p=new zn,m=new Ci;p.renderOrder=0,l.add(p),l.add(new ba(12967679,16766384,1.58),h);let g=new Ra(16771273,3.74);g.position.set(...Qo),l.add(g),Ve.ball=new Mn(1,bt?6:10,bt?3:7),Ve.bar=new bn(1,1,1,bt?5:7,1,bt),bt||(c.shadowMap.enabled=!0,c.shadowMap.type=js,g.castShadow=!0,g.shadow.mapSize.set(1024,1024),Object.assign(g.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),g.shadow.camera.updateProjectionMatrix(),g.shadow.radius=1.35,g.shadow.normalBias=.021,g.shadow.bias=-28e-5,l.add(g.target));let d=gg(),x=[D2(p,d,m),_I(Ve,Ut,bt),Q2(p,u,m),yx(c,Ve,Rn,bt),f.ready,d],y=0;e?.(y,x.length);let[C,,_,,,E]=await Promise.all(x.map(async nt=>{let ct=await nt;return e?.(++y,x.length),ct})),I=await u;I.wrapS=ze;let v=new Xt(new Mn(11300,bt?32:64,bt?16:32),CI(I,!bt));if(v.renderOrder=5,p.add(v),rs=mg(E?.bits,c.capabilities.maxTextureSize),bt){for(let nt of[Ut.leaf0,Ut.wall,Ut.jersey,Ut.number])nt.map.anisotropy=1;Rn.map.anisotropy=o?1:2,sd=Bf(Rn.map,!0,!1,rs.map),ad=Bf(qn.map,!1,hi.map)}m0(Ve,Ut,bt),Cx(Ve,bt),n1(Ve,Ut,bt,I,We),b0(Ve,Ut),i1(Ve,Ut,bt,Fs,gc),s1(Ve,Ut,bt);let B=YI(bt),M=[],S=new Uint8Array(176),b={},w=new Float64Array(4*S.length);h.closeArms=new Float32Array(2*S.length);let D=new ii(new Sn,1.9),L,N,F=bt?4.35:9,G=Pm(),k=new le,P=Vg(bt,2*(B.rivals+1));Zu(B.mesh,We),Zu(P.mesh,We),l.add(B.mesh,P.mesh),h.spokes=O0(bt,2),l.add(h.spokes.mesh),f1(Ve,Ut,bt),B0(Ut,I,We),p1(Ve,Ut,bt),dI(Ve,Ut,bt),bt||S0(Ve);for(let nt of[Ut.jersey,Ut.sleeve,Ut.bibPanel])zg(nt,We);for(let nt of[Ut.fans,Ut.supporters,Ut.railfans])nt&&(nt.userData.cheerDepth=bg(nt));Ut.grove=Ut.leaf0.clone(),Ut.grove.vertexColors=!0,Fg(Ut.grove);let K=m1();Wg(Rn,qn,hi,Ut,I,!0,K),E?.bits&&(h.lighting=xg(rs.map,bt)),h.prepareRiderMaterial(B.mesh.material),h.prepareRiderMaterial(P.mesh.material);let q=bt?Qm(Qo):null;q&&(q.receive(sd),q.receive(Rn));let it=Rm(bt);if(it.receive(Rn),!bt)for(let nt of[jA,Rn,qn,hi,Ut.grove,Ut.leaf0,Ut.crown0,Ut.meadow,Ut.stone,Ut.wall,Ut.paving,Ut.slate])nt&&$u(nt);let H=jg(c,bt),et=-1,W=new Map,J=II(bt,o);function V(nt){for(let ct of nt.children)ct.isInstancedMesh?ct.dispose():ct.geometry.dispose()}h.roadSections=W,h.surface=lm(Dx),h.rearward=bt?null:new Sn(0,0,1),h.spray=Jg(l);let j=A0(l,bt),ut=xI(L2,V),ht=nm(bt);l.add(ht.mesh);let _t=w0(od,yc,Ms);l.add(_t);let Et;if(Ut.railfans){let nt=Rg(Ut.railfans,od,yc);for(let ct=-16;ct<Ms;ct+=8){if(ct>=0&&!Er(ct))continue;let st=$A(ss(ct+18)-ss(ct-10));for(let rt of[-1,1])rt*st>=-.38&&nt.add(ct,rt)}Et=nt.finish(),Et&&(Et.castShadow=!bt,l.add(Et))}let mt=bt?null:Bm(Ve.scree,Ut.scree,640);mt&&l.add(mt),l.updateMatrixWorld(!0),l.matrixWorldAutoUpdate=!1;let Vt=-1,Lt=new Sn,qt,Yt,Se;function Zt(){qt===innerWidth&&Yt===innerHeight&&Se===devicePixelRatio||(qt=innerWidth,Yt=innerHeight,Se=devicePixelRatio,A.aspect=innerWidth/innerHeight,A.updateProjectionMatrix(),c.setDrawingBufferSize(innerWidth,innerHeight,J.reset(innerWidth,innerHeight,devicePixelRatio)))}let me=W0(G.gaps),Jt=A.fov,he,z,Ce,fe,ae,xt,ce,Pt,Ht,Q,T;function X(){h.surface.reset(),h.features=Om(bt),L=eg(),N=Um(B.rivals,F),he=J0(),z=q0(),Ce=Y0(),fe=V0(),ae=null,xt=ce=Pt=Ht=xc=Cc=0,Q=1,T=Jt,A.fov!==T&&(A.fov=T,A.updateProjectionMatrix())}X(),at.resetRide=X;let At=matchMedia("(prefers-reduced-motion: reduce)");return at.sampleSnow=K.update,at;function at(nt,ct,st=!0,rt=nt.bridgeId,pt=nt.support(),Ct=nt.group){Zt(),K.update(nt,Ct),nt.weather===2&&K.flush(c),Lo.value=nt.p.s,bs.value=At.matches?0:1,$i.value=nt.wind??0,At.matches||(Wn.value+=Math.min(.1,ct));let O=nt.p,Z=O.finishStation??O.s,lt=Math.floor(Z/160),ft=!!nt.rear,It=ft?-1:1;Math.abs(xc)<.01&&(Q=O.x<0?-1:1),xc+=((ft?Q:0)-xc)*(1-Math.exp(-ct*11)),rs.update(lt),h.lighting?.update(Z,nt.weather);let{x:yt,z:Kt}=lr(Z,b),dt=Qx(Z);C(yt,Kt),nt.countdown>2.4&&Z<20&&!nt.weather&&!ft||(_.update(yt,ct),_.valley.update(yt,Kt,ct));let se=Vt!==lt;if(se){Vt=lt;for(let[wt,Dt]of W)(wt<lt-1||wt>lt+2)&&(l.remove(Dt),W.delete(wt),V(Dt));for(let wt=Math.max(lt-1,0);wt<=Math.min(lt+2,406);wt++)if(!W.has(wt)){let Dt=ut.take(wt);l.add(Dt),W.set(wt,Dt)}ut.prepare(lt+3<=406?lt+3:-1)}mt&&se&&mt.setSections(W.values()),Et?.updateCrowd(Z),_t.updateRange(Z),h.reset(),h.spokes.reset(nt.time),h.spray.reset(nt),B.reset(),P.reset();let zt=Math.tan(A.fov*qo/360)*A.aspect,St=ss(Z+1.4),re=Math.sin(St),De=Math.cos(St),wn=yt+O.x*De,Jo=Kt-O.x*re,Li=O.id*4;Za(w,Li,Z,O.x,yt,Kt);let Xo=nt.direct&&nt.followId===null&&nt.bridgeId===null&&nt.lineTarget===null;if(Xo)Cc=0;else{let wt=Fi(-(O.crossSpeed||0)*.062,-.1,.1);Cc+=(wt-Cc)*(1-Math.exp(-ct*8))}let Zo=ae===null?1:1-Math.exp(-ct*5);ce+=((nt.camera==="shoulder"?1:0)-ce)*Zo,Ht+=((nt.camera==="pack"?1:0)-Ht)*Zo;let cn=A.aspect<1,Jn=nt.camera==="track"||ft||At.matches?0:1-ce-Ht,Un=me(nt,Ct,Jn>=.001,ce>.01),Mr=Ce(O,Z,Xo,ct,Un.origin),_c=w[Li+3]+Mr.offset,Ls=Mr.lean,os=Fi(O.v/(10+O.v)*1.4,0,1);xt+=(Fi(Ls*.04,-.02,.02)-xt)*(1-Math.exp(-ct*6));let Ns=Jn*Fi(O.v/7,0,1);T+=((cn?70:54)+os*(cn?7:12)+Ht*4+Ns*(cn?6:10)-T)*(1-Math.exp(-ct*4)),Math.abs(A.fov-T)>.04&&(A.fov=T,A.updateProjectionMatrix()),ae=fe(_c,ct);let Pn=Math.sin(ae),as=Math.cos(ae);ja(kt,w,Li,Z,0,dt);let ui=(cn?3.86:3.27)-ce*(cn?.89:.82)+Ht*1.25-os*(1-ce-Ht)*(cn?.3:.52)-Ns*(cn?.38:.49),jo=Un.pressure;Pt+=(jo-Pt)*(1-Math.exp(-ct*(jo>Pt?9:3)));let $o=ce*(1-.78*Pt)*Math.min(cn?.61:1.28,Math.max(0,yc(Z)-O.x-.55)),Br=ft||nt.camera==="track"?$o:wu(W,Z,kt.position,Pn,as,ui,$o),nh=Math.atan2(Br,ui)*(Br<0||$o===0?1:cn?.8:.55),ta=1.93-ce*(.49-.24*Pt)+Ht*.86-Ns*(cn?.29:.42)-(.32-.09*ce+.22*(1-ce-Ht))*os,R=z(Un.lift,ct,Jn)*(2.54-ta),Y=R?Math.atan2(R,ui+.6):0;A.position.copy(kt.position).add(_e.set(Pn*ui+as*Br,ta+R-dt*ui+.004*(O.frameLoad??O.drive??1)*Math.sin(O.phase*2),as*ui-Pn*Br)),A.rotation.set(Math.atan(dt)-Y-(A.aspect<1?.284:.156)+.069*os+Ns*(cn?.024:.045)-Ht*.089-ce*(cn?-.023:.031)-ce*Pt*.065,ae+nh+K0(Ls,O.bank+(O.windLean||0),ui),xt,"YXZ");let ot=he(A,nt,ct,Un);if(ft){let wt=cn?4.25:3.18,Dt=wu(W,Z,kt.position,Pn,as,-wt,-Q*(cn?.81:1.43));A.position.copy(kt.position).add(_e.set(-Pn*wt+as*Dt,1.69+dt*wt,-as*wt-Pn*Dt)),A.rotation.set(-Math.atan(dt)-(cn?.187:.132),ae+qo-Math.atan2(Dt,wt)*.62,-xt,"YXZ")}bt||(g.target.position.copy(kt.position),g.position.copy(kt.position).add(_e.set(...Qo))),A.updateMatrixWorld(),m.setFromProjectionMatrix(k.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),ht.update(W,Z,ft,m);let tt=null;bt||(g.updateMatrixWorld(),g.target.updateMatrixWorld(),g.shadow.updateMatrices(g),tt=g.shadow.getFrustum());let $=nt.weather||0,Bt=f($?901:Z,A,ft||!!ot);for(let wt of W.values())wt.updateVisibility(Z,ft,Bt,m,tt),bt&&(se||$!==et)&&(wt.road.material=$?Rn:sd,wt.apron&&(wt.apron.material=wt.road.material));mt?.visible&&mt.selectRocks(m,tt);let Nt=v2(nt,pt),vt=null;if(M.length=0,h.closeArms.fill(0),Nt){let wt=Nt.helper;lr(wt.s,b),Za(w,wt.id*4,wt.s,wt.x,b.x,b.z),M.push(wt),Un.measure(wt),G.bike[wt.id]=0,S[wt.id]=1}for(let wt=Ct.length-1;wt>=0;wt--){let Dt=ft?Ct.length-1-wt:wt,pe=Ct[Dt],$t=pe;if($t===Nt?.helper||$t.finish&&$t!==O&&(ft||Z<64830||($t=tg($t,O.finish||nt.time),!$t)))continue;let Be=It*($t.s-Z);if(Be<(ot?-10:-2*ur)||Be>=(ft?155:170))continue;let we=$t===O?0:It*Un.measure($t,pe.finish?-1:Dt);if($t!==O&&PI(h.closeArms,O,$t,Math.abs(we)),(ot||we>=(ft?-.25:-ur))&&$t.s>=(ft?-29:0)&&vm(M,$t,O,It)){let qe=$t.id*4;if($t.s>65e3)zu(kt,$t.s-65e3,$t.x),kt.position.toArray(w,qe),w[qe+3]=kt.rotation.y;else if($t!==O){let{x:Ot,z:ln}=lr($t.s,b);if(!ot||Be>12){let Ee=Ot+$t.x*De-wn,fi=ln-$t.x*re-Jo,je=4-It*(Ee*re+fi*De);if(je<-1||Math.abs(Ee*De-fi*re)>2+je*(zt+.16))continue}Za(w,qe,$t.s,$t.x,Ot,ln)}if(D.center.fromArray(w,qe),D.center.y+=.8,S[$t.id]=tt?.intersectsSphere(D)?1:0,(Be>16||ot&&Be<-ur)&&!S[$t.id]&&!m.intersectsSphere(D))continue;$t!==O&&we<F+.65&&G.project($t.id,D.center,k,A.projectionMatrix),Mm(M,$t,O,It,Nt?.helper)}}let Tt=ft?-Q:ot||(nt.camera==="shoulder"?1:0),Wt=N(M,O,Nt?.helper,Tt,A.aspect,It,G);h.closeBike=L(M,O,It,Tt,Wt,G),h.mirror=nt.weather===1?it.batch:null,h.mirror?.reset(A),q&&q.batch.reset(wn,w[Li+1],Jo),h.impact=0;for(let wt of M){wt.id===rt&&wt!==Nt?.helper&&(vt=wt),h.inSun=S[wt.id];let Dt=q&&Math.abs(Un.gaps[wt.id])<16?q.batch:null;R2(h,wt,nt,B,P,Nt,Wt[wt.id],Dt,Mr,w,Xo,Un)}at.impact=h.impact,q&&q.render(c),h.mirror&&it.render(c,A),h.finish(),h.spokes.finish(),B.finish(),P.finish(),$!==et&&(et=We.value=$,g.color.set($?15267327:16771273),g.intensity=[3.74,1.48,1.96][$],l.fog.density=Ir[$],l.fog.color.set($?12372952:15787735),Rn.specular.set($?10001824:3420206),Rn.shininess=$?52:11),h.spray.finish(),p.renderOrder=!ft&&!$&&Z<900?-7:0,v.position.copy(A.position),v.updateMatrixWorld(),B.mesh.updateMatrixWorld(),P.mesh.updateMatrixWorld();let jt=st&&J.sample(ct);if(jt&&c.setDrawingBufferSize(innerWidth,innerHeight,jt),j(nt,A,c.domElement.height,w[Li+1],At.matches),c.render(l,A),H(os,k,h.rearward),vt&&(ja(kt,w,vt.id*4,vt.s),Lt.copy(kt.position),Lt.y+=1.86,Lt.project(A),Math.abs(Lt.z)<1&&Math.abs(Lt.x)<.93&&Math.abs(Lt.y)<.85))return Lt}}export{OL as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
