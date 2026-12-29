var zd=0,Lh=1,Hd=2;var Zs=1,Vd=2,io=3,bn=0,tn=1,oe=2,js=0,so=1,Nh=2,Uh=3,Ph=4,ro=5;var $s=100,Kd=101,Yd=102,Wd=103,Rl=104,qd=200,Ta=201,Jd=202,Xd=203,Ra=204,Da=205,Zd=206,jd=207,$d=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,jc=0,$c=1,tl=2,kr=3,el=4,nl=5,il=6,sl=7,Qa=0,op=1,ap=2,Ci=0,Oh=1,Gh=2,kh=3,zh=4,Hh=5,Vh=6,Kh=7;var Yh=300,yi=301,ms=302,Fa=303,La=304,ke=1e3,ni=1001,rl=1002,De=1003,oo=1004;var Wh=1005;var ue=1006,cp=1007;var Le=1008;var ie=1009,qh=1010,Jh=1011,Ji=1012,Dl=1013,oi=1014,qe=1015,en=1016,Ql=1017,Fl=1018,tr=1020,ao=35902,co=35899,Xh=1021,er=1022,nn=1023,pi=1026,_i=1027,Ve=1028,Ll=1029,hn=1030,Nl=1031;var Ul=1033,Is=33776,Xi=33777,Na=33778,Zi=33779,lo=35840,Pl=35841,xs=35842,nr=35843,Ao=36196,ir=37492,sr=37496,ho=37488,uo=37489,rr=37490,fo=37491,ji=37808,Ol=37809,Gl=37810,kl=37811,Cs=37812,zl=37813,Hl=37814,Vl=37815,Kl=37816,Yl=37817,Wl=37818,ql=37819,Jl=37820,Xl=37821,ys=36492,Zl=36494,po=36495,go=36283,mo=36284,or=36285,Io=36286;var aa=2300,ol=2301,Xc=2302,Mh=2303,Bh=2400,Sh=2401,wh=2402;var lp=3200,Zh=3201;var xo=0,Ap=1,Kn="",ge="srgb",zs="srgb-linear",zr="linear",Be="srgb";var Zc=7680;var hp=519,up=512,fp=513,dp=514,jh=515,pp=516,gp=517,$h=518,tu=519,eu=35044,ze=35048;var nu="300 es",On=2e3,Hr=2001;function Tx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Rx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rx.Float16Array=Float16Array);function Dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mp(){let n=Vr("canvas");return n.style.display="block",n}var id={},Kr=null;function ca(...n){let t="THREE."+n.shift();Kr?Kr("log",t,...n):console.log(t,...n)}function Ip(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Ip(n);let t="THREE."+n.shift();if(Kr)Kr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Ip(n);let t="THREE."+n.shift();if(Kr)Kr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gn(...n){let t=n.join(" ");t in id||(id[t]=!0,jt(...n))}function xp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cp={[jc]:jc,[tl]:il,[el]:el,[kr]:nl,[$c]:$c,[il]:tl,[sl]:sl,[nl]:kr},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,ia=Math.PI/180,Yr=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function Qx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fx(n,t,e){return n!==t?(e-n)/(t-n):0}function sa(n,t,e){return(1-e)*n+e*t}function Lx(n,t,e,i){return sa(n,t,1-Math.exp(-e*i))}function Nx(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function Ux(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Px(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ox(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gx(n,t){return n+Math.random()*(t-n)}function kx(n){return n*(.5-Math.random())}function zx(n){n!==void 0&&(sd=n);let t=sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hx(n){return n*ia}function Vx(n){return n*Yr}function Kx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Yx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ua(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),A=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*A,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*A,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*A,a*l);break;case"XZX":n.set(a*A,c*d,c*f,a*l);break;case"YXY":n.set(c*f,a*A,c*d,a*l);break;case"ZYZ":n.set(c*d,c*f,a*A,a*l);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ru(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var sn={DEG2RAD:ia,RAD2DEG:Yr,generateUUID:_s,clamp:de,euclideanModulo:iu,mapLinear:Qx,inverseLerp:Fx,lerp:sa,damp:Lx,pingpong:Nx,smoothstep:Ux,smootherstep:Px,randInt:Ox,randFloat:Gx,randFloatSpread:kx,seededRandom:zx,degToRad:Hx,radToDeg:Vx,isPowerOfTwo:Kx,ceilPowerOfTwo:Yx,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:Wx,normalize:ru,denormalize:su},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],A=i[s+2],h=i[s+3],u=r[o+0],f=r[o+1],d=r[o+2],m=r[o+3];if(h!==m||c!==u||l!==f||A!==d){let g=c*u+l*f+A*d+h*m;g<0&&(u=-u,f=-f,d=-d,m=-m,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);p=Math.sin(p*x)/y,a=Math.sin(a*x)/y,c=c*p+u*a,l=l*p+f*a,A=A*p+d*a,h=h*p+m*a}else{c=c*p+u*a,l=l*p+f*a,A=A*p+d*a,h=h*p+m*a;let x=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=x,l*=x,A*=x,h*=x}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],A=i[s+3],h=r[o],u=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+A*h+c*f-l*u,t[e+1]=c*d+A*u+l*h-a*f,t[e+2]=l*d+A*f+a*u-c*h,t[e+3]=A*d-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),A=a(s/2),h=a(r/2),u=c(i/2),f=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=u*A*h+l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h-u*f*d;break;case"YXZ":this._x=u*A*h+l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h+u*f*d;break;case"ZXY":this._x=u*A*h-l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h-u*f*d;break;case"ZYX":this._x=u*A*h-l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h+u*f*d;break;case"YZX":this._x=u*A*h+l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h-u*f*d;break;case"XZY":this._x=u*A*h-l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h+u*f*d;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],h=e[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(A-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=i*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-i*l,this._z=r*A+o*l+i*c-s*a,this._w=o*A-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),A=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*A,this.y=i+c*A+a*l-r*h,this.z=s+c*h+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new N,rd=new Ie,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=i,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],A=i[4],h=i[7],u=i[2],f=i[5],d=i[8],m=s[0],g=s[3],p=s[6],x=s[1],y=s[4],C=s[7],_=s[2],E=s[5],I=s[8];return r[0]=o*m+a*x+c*_,r[3]=o*g+a*y+c*E,r[6]=o*p+a*C+c*I,r[1]=l*m+A*x+h*_,r[4]=l*g+A*y+h*E,r[7]=l*p+A*C+h*I,r[2]=u*m+f*x+d*_,r[5]=u*g+f*y+d*E,r[8]=u*p+f*C+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-i*r*A+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=A*o-a*l,u=a*c-A*r,f=l*r-o*c,d=e*h+i*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=h*m,t[1]=(s*l-A*i)*m,t[2]=(a*i-s*o)*m,t[3]=u*m,t[4]=(A*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(i*c-l*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new ee,od=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){let n={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zs]:{primaries:t,whitePoint:i,transfer:zr,toXYZ:od,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:od,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),n}var pe=qx();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=Vr("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jx=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nh(s[o].image)):r.push(nh(s[o]))}else r=nh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Xx=0,ih=new N,Ye=class n extends gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,r=ue,o=Le,a=nn,c=ie,l=n.DEFAULT_ANISOTROPY,A=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=_s(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ke:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ke:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Yh;Ye.DEFAULT_ANISOTROPY=1;var Qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],u=c[1],f=c[5],d=c[9],m=c[2],g=c[6],p=c[10];if(Math.abs(A-u)<.01&&Math.abs(h-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+m)<.1&&Math.abs(d+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,C=(f+1)/2,_=(p+1)/2,E=(A+u)/4,I=(h+m)/4,v=(d+g)/4;return y>C&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=I/i):C>_?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=E/s,r=v/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=I/r,s=v/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-d)*(g-d)+(h-m)*(h-m)+(u-A)*(u-A));return Math.abs(x)<.001&&(x=1),this.x=(g-d)/x,this.y=(h-m)/x,this.z=(u-A)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,A,h,u,f,d,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,A,h,u,f,d,m,g)}set(t,e,i,s,r,o,a,c,l,A,h,u,f,d,m,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=A,p[10]=h,p[14]=u,p[3]=f,p[7]=d,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*A,f=o*h,d=a*A,m=a*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=f+d*l,e[5]=u-m*l,e[9]=-a*c,e[2]=m-u*l,e[6]=d+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*A,f=c*h,d=l*A,m=l*h;e[0]=u+m*a,e[4]=d*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*A,e[9]=-a,e[2]=f*a-d,e[6]=m+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*A,f=c*h,d=l*A,m=l*h;e[0]=u-m*a,e[4]=-o*h,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*A,e[9]=m-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*A,f=o*h,d=a*A,m=a*h;e[0]=c*A,e[4]=d*l-f,e[8]=u*l+m,e[1]=c*h,e[5]=m*l+u,e[9]=f*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,d=a*c,m=a*l;e[0]=c*A,e[4]=m-u*h,e[8]=d*h+f,e[1]=h,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=f*h+d,e[10]=u-m*h}else if(t.order==="XZY"){let u=o*c,f=o*l,d=a*c,m=a*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=u*h+m,e[5]=o*A,e[9]=f*h-d,e[2]=d*h-f,e[6]=a*A,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zx,t,jx)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),cs.crossVectors(i,Fn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),cs.crossVectors(i,Fn)),cs.normalize(),_c.crossVectors(Fn,cs),s[0]=cs.x,s[4]=_c.x,s[8]=Fn.x,s[1]=cs.y,s[5]=_c.y,s[9]=Fn.y,s[2]=cs.z,s[6]=_c.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],A=i[1],h=i[5],u=i[9],f=i[13],d=i[2],m=i[6],g=i[10],p=i[14],x=i[3],y=i[7],C=i[11],_=i[15],E=s[0],I=s[4],v=s[8],B=s[12],M=s[1],S=s[5],b=s[9],w=s[13],R=s[2],F=s[6],L=s[10],Q=s[14],P=s[3],k=s[7],G=s[11],W=s[15];return r[0]=o*E+a*M+c*R+l*P,r[4]=o*I+a*S+c*F+l*k,r[8]=o*v+a*b+c*L+l*G,r[12]=o*B+a*w+c*Q+l*W,r[1]=A*E+h*M+u*R+f*P,r[5]=A*I+h*S+u*F+f*k,r[9]=A*v+h*b+u*L+f*G,r[13]=A*B+h*w+u*Q+f*W,r[2]=d*E+m*M+g*R+p*P,r[6]=d*I+m*S+g*F+p*k,r[10]=d*v+m*b+g*L+p*G,r[14]=d*B+m*w+g*Q+p*W,r[3]=x*E+y*M+C*R+_*P,r[7]=x*I+y*S+C*F+_*k,r[11]=x*v+y*b+C*L+_*G,r[15]=x*B+y*w+C*Q+_*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],h=t[6],u=t[10],f=t[14],d=t[3],m=t[7],g=t[11],p=t[15],x=c*f-l*u,y=a*f-l*h,C=a*u-c*h,_=o*f-l*A,E=o*u-c*A,I=o*h-a*A;return e*(m*x-g*y+p*C)-i*(d*x-g*_+p*E)+s*(d*y-m*_+p*I)-r*(d*C-m*E+g*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-i*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=t[9],u=t[10],f=t[11],d=t[12],m=t[13],g=t[14],p=t[15],x=e*a-i*o,y=e*c-s*o,C=e*l-r*o,_=i*c-s*a,E=i*l-r*a,I=s*l-r*c,v=A*m-h*d,B=A*g-u*d,M=A*p-f*d,S=h*g-u*m,b=h*p-f*m,w=u*p-f*g,R=x*w-y*b+C*S+_*M-E*B+I*v;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(a*w-c*b+l*S)*F,t[1]=(s*b-i*w-r*S)*F,t[2]=(m*I-g*E+p*_)*F,t[3]=(u*E-h*I-f*_)*F,t[4]=(c*M-o*w-l*B)*F,t[5]=(e*w-s*M+r*B)*F,t[6]=(g*C-d*I-p*y)*F,t[7]=(A*I-u*C+f*y)*F,t[8]=(o*b-a*M+l*v)*F,t[9]=(i*M-e*b-r*v)*F,t[10]=(d*E-m*C+p*x)*F,t[11]=(h*C-A*E-f*x)*F,t[12]=(a*B-o*S-c*v)*F,t[13]=(e*S-i*B+s*v)*F,t[14]=(m*y-d*_-g*x)*F,t[15]=(A*_-h*y+u*x)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+i,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,h=a+a,u=r*l,f=r*A,d=r*h,m=o*A,g=o*h,p=a*h,x=c*l,y=c*A,C=c*h,_=i.x,E=i.y,I=i.z;return s[0]=(1-(m+p))*_,s[1]=(f+C)*_,s[2]=(d-y)*_,s[3]=0,s[4]=(f-C)*E,s[5]=(1-(u+p))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(d+y)*I,s[9]=(g-x)*I,s[10]=(1-(u+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),c=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let l=1/o,A=1/a,h=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=A,Zn.elements[5]*=A,Zn.elements[6]*=A,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,e.setFromRotationMatrix(Zn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=On,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,m;if(c)d=r/(o-r),m=o*r/(o-r);else if(a===On)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=On,c=!1){let l=this.elements,A=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),d,m;if(c)d=1/(o-r),m=o/(o-r);else if(a===On)d=-2/(o-r),m=-(o+r)/(o-r);else if(a===Hr)d=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mr=new N,Zn=new re,Zx=new N(0,0,0),jx=new N(1,1,1),cs=new N,_c=new N,Fn=new N,cd=new re,ld=new Ie,An=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$x=0,Ad=new N,Br=new Ie,Ni=new re,Ec=new N,Zo=new N,tC=new N,eC=new Ie,hd=new N(1,0,0),ud=new N(0,1,0),fd=new N(0,0,1),dd={type:"added"},nC={type:"removed"},Sr={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,oh=!0,fn=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new An,i=new Ie,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ee}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=oh,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ec.copy(t):Ec.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Zo,Ec,this.up):Ni.lookAt(Ec,Zo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Ni),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nC),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,tC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,eC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),A.length>0&&(i.images=A),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh=t}};fn.DEFAULT_UP=new N(0,1,0);var kn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},iC={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=A.position.distanceTo(h.position),f=.02,d=.005;l.inputState.pinching&&u>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iC)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=iu(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ah(o,r,t+1/3),this.g=ah(o,r,t),this.b=ah(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let i=yp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return pe.workingToColorSpace(In.copy(this),t),Math.round(de(In.r*255,0,255))*65536+Math.round(de(In.g*255,0,255))*256+Math.round(de(In.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=A<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ge){pe.workingToColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Us),jn.s===0&&(jn.h=Us.h),Us.s===0&&(Us.h=jn.h);let i=sa(jn.h,Us.h,e),s=sa(jn.s,Us.s,e),r=sa(jn.l,Us.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new St;St.NAMES=yp;var Aa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new N,Ui=new N,ch=new N,Pi=new N,wr=new N,br=new N,pd=new N,lh=new N,Ah=new N,hh=new N,uh=new Qe,fh=new Qe,dh=new Qe,ha=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Ui.subVectors(i,e),ch.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ui),c=$n.dot(ch),l=Ui.dot(Ui),A=Ui.dot(ch),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*A)*u,d=(o*A-a*c)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Ui.subVectors(t,e),$n.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),$n.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,i),br.subVectors(r,i),lh.subVectors(t,i);let c=wr.dot(lh),l=br.dot(lh);if(c<=0&&l<=0)return e.copy(i);Ah.subVectors(t,s);let A=wr.dot(Ah),h=br.dot(Ah);if(A>=0&&h<=A)return e.copy(s);let u=c*h-A*l;if(u<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(i).addScaledVector(wr,o);hh.subVectors(t,r);let f=wr.dot(hh),d=br.dot(hh);if(d>=0&&f<=d)return e.copy(r);let m=f*l-c*d;if(m<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(i).addScaledVector(br,a);let g=A*d-f*h;if(g<=0&&h-A>=0&&f-d>=0)return pd.subVectors(r,s),a=(h-A)/(h-A+(f-d)),e.copy(s).addScaledVector(pd,a);let p=1/(g+m+u);return o=m*p,a=u*p,e.copy(i).addScaledVector(wr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vc.copy(i.boundingBox)),vc.applyMatrix4(t.matrixWorld),this.union(vc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jo),Mc.subVectors(this.max,jo),Tr.subVectors(t.a,jo),Rr.subVectors(t.b,jo),Dr.subVectors(t.c,jo),!ph(sC,Tr,Rr,Dr,Mc)))return!1;ls.subVectors(Rr,Tr),As.subVectors(Dr,Rr),Ps.subVectors(Tr,Dr);let e=[0,-ls.z,ls.y,0,-As.z,As.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,As.z,0,-As.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-As.y,As.x,0,-Ps.y,Ps.x,0];return ph(e,Tr,Rr,Dr,Mc)?(Bc.crossVectors(ls,As),e=[Bc.x,Bc.y,Bc.z],ph(e,Tr,Rr,Dr,Mc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,vc=new mi,Tr=new N,Rr=new N,Dr=new N,ls=new N,As=new N,Ps=new N,jo=new N,Mc=new N,Bc=new N,Os=new N,sC=[1,0,0,0,1,0,0,0,1];function ph(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=t.dot(Os),l=e.dot(Os),A=i.dot(Os);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var Je=new N,Sc=new Dt,rC=0,Ht=class extends gi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):su(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ru(t,this.array)}},ua=class extends Ht{constructor(t,e,i){super(new Int8Array(t),e,i)}},fa=class extends Ht{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var us=class extends Ht{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends Ht{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var mt=class extends Ht{constructor(t,e,i){super(new Float32Array(t),e,i)}},oC=new mi,$o=new N,gh=new N,ii=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):oC.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(gh)),this.expandByPoint($o.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},aC=0,Pn=new re,mh=new fn,Qr=new N,Ln=new mi,ta=new mi,fi=new N,wc=new N,bc=new N,Lt=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aC++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tx(t)?Xr:us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(wc.addVectors(this.boundingBox.min,Ln.min),bc.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(wc),this.boundingBox.expandByPoint(bc)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(wc.addVectors(Ln.min,ta.min),bc.addVectors(Ln.max,ta.max),Ln.expandByPoint(wc),Ln.expandByPoint(bc)):(Ln.expandByPoint(ta.min),Ln.expandByPoint(ta.max))}Ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)fi.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(t,l),fi.add(Qr)),s=Math.max(s,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let B=0;B<i.count;B++)a[B]=new N,c[B]=new N;let A=new N,h=new N,u=new N,f=new Dt,d=new Dt,m=new Dt,g=new N,p=new N;function x(B,M,S){l[B]=l[M]=l[S]=1,A.fromBufferAttribute(i,B),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,B),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,S),h.sub(A),u.sub(A),d.sub(f),m.sub(f);let b=1/(d.x*m.y-m.x*d.y);isFinite(b)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(b),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(b),a[B].add(g),a[M].add(g),a[S].add(g),c[B].add(p),c[M].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,M=y.length;B<M;++B){let S=y[B],b=S.start,w=S.count;for(let R=b,F=Math.min(t.count,b+w);R<F;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let C=new N,_=new N,E=new N,I=new N;function v(B){E.fromBufferAttribute(s,B),I.copy(E);let M=a[B];C.copy(M),C.sub(E.multiplyScalar(E.dot(M))).normalize(),C.lengthSq()===0&&(Math.abs(I.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(I,C).normalize()),_.crossVectors(I,M);let b=_.dot(c[B])<0?-1:1;o.setXYZW(B,C.x,C.y,C.z,b)}for(let B=0,M=i.count;B<M;++B)l[B]&&v(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,A=new N,h=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),a.fromBufferAttribute(i,d),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),a.add(A),c.add(A),l.add(A),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),i.setXYZ(u+0,A.x,A.y,A.z),i.setXYZ(u+1,A.x,A.y,A.z),i.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,h=a.normalized,u=new l.constructor(c.length*A),f=0,d=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*A;for(let p=0;p<A;p++)u[d++]=l[f++]}return new Ht(u,A,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,h=l.length;A<h;A++){let u=l[A],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let u=0,f=h.length;u<f;u++)A.push(h[u].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var yn=new N,zn=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ht(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):su(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ru(t,this.data.array)}},Ih=new N,cC=new N,lC=new ee,ei=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ih.subVectors(i,e).cross(cC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lC.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},AC=0,si=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AC++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=so,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Da,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zc,this.stencilZFail=Zc,this.stencilZPass=Zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new N,xh=new N,Tc=new N,Rc=new N,Zr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xh.copy(t).add(e).multiplyScalar(.5),Tc.copy(e).sub(t).normalize(),Rc.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tc),a=Rc.dot(this.direction),c=-Rc.dot(Tc),l=Rc.lengthSq(),A=Math.abs(1-o*o),h,u,f,d;if(A>0)if(h=o*c-a,u=o*a-c,d=r*A,h>=0)if(u>=-d)if(u<=d){let m=1/A;h*=m,u*=m,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-d?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=d?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xh).addScaledVector(Tc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),A>=0?(r=(t.min.y-u.y)*A,o=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,o=(t.min.y-u.y)*A),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,d=e.x-o.x,m=e.y-o.y,g=e.z-o.z,p=i.x-o.x,x=i.y-o.y,y=i.z-o.z,C=Math.abs(c),_=Math.abs(l),E=Math.abs(A),I,v,B,M,S,b,w,R,F,L,Q,P;if(C>=_&&C>=E?(B=c,b=h,F=d,P=p,c>=0?(I=l,v=A,M=u,S=f,w=m,R=g,L=x,Q=y):(I=A,v=l,M=f,S=u,w=g,R=m,L=y,Q=x)):_>=E?(B=l,b=u,F=m,P=x,l>=0?(I=A,v=c,M=f,S=h,w=g,R=d,L=y,Q=p):(I=c,v=A,M=h,S=f,w=d,R=g,L=p,Q=y)):(B=A,b=f,F=g,P=y,A>=0?(I=c,v=l,M=h,S=u,w=d,R=m,L=p,Q=x):(I=l,v=c,M=u,S=h,w=m,R=d,L=x,Q=p)),B===0)return null;let k=I/B,G=v/B,W=1/B,q=M-k*b,rt=S-G*b,H=w-k*F,$=R-G*F,Y=L-k*P,X=Q-G*P,K=Y*$-X*H,j=q*X-rt*Y,ut=H*rt-$*q;if(s){if(K<0||j<0||ut<0)return null}else if((K<0||j<0||ut<0)&&(K>0||j>0||ut>0))return null;let ct=K+j+ut;if(ct===0)return null;let yt=W*(K*b+j*F+ut*P);return(ct>0?yt<0:yt>0)?null:this.at(yt/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},md=new re,Gs=new Zr,Dc=new ii,Id=new N,Qc=new N,Fc=new N,Lc=new N,xd=new N,Cd=new N,yd=new N,Nc=new Dt,Uc=new Dt,Pc=new Dt,Ch=new Qe,Oc=new Qe,_d=new N,Gc=new N,Zt=class extends fn{constructor(t=new Lt,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Oc.setScalar(0);for(let l=0,A=o.length;l<A;l++){let h=c[l];h!==0&&(Ch.fromBufferAttribute(o[l],e),a?Oc.addScaledVector(Ch,h):Oc.addScaledVector(Ch.sub(i),h))}i.add(Oc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(Dc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Dc,Id)===null||Gs.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(md.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(md),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=u.length;d<m;d++){let g=u[d],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let C=x,_=y;C<_;C+=3){let E=a.getX(C),I=a.getX(C+1),v=a.getX(C+2);s=kc(this,p,t,i,l,A,h,E,I,v),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=d,p=m;g<p;g+=3){let x=a.getX(g),y=a.getX(g+1),C=a.getX(g+2);s=kc(this,o,t,i,l,A,h,x,y,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,m=u.length;d<m;d++){let g=u[d],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let C=x,_=y;C<_;C+=3){let E=C,I=C+1,v=C+2;s=kc(this,p,t,i,l,A,h,E,I,v),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=d,p=m;g<p;g+=3){let x=g,y=g+1,C=g+2;s=kc(this,o,t,i,l,A,h,x,y,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hC(n,t,e,i,s,r,o,a){let c;if(t.side===tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===bn,a),c===null)return null;Gc.copy(a),Gc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Gc);return l<e.near||l>e.far?null:{distance:l,point:Gc.clone(),object:n}}function kc(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,Qc),n.getVertexAttribute("position",c,Fc),n.getVertexAttribute("position",l,Lc);let A=hC(n,t,e,i,Qc,Fc,Lc,_d);if(A){let h=new N;ha.getBarycoord(_d,Qc,Fc,Lc,h),s&&(n.getVertexAttribute("uv",a,Nc),n.getVertexAttribute("uv",c,Uc),n.getVertexAttribute("uv",l,Pc),A.uv=new Dt().addScaledVector(Nc,h.x).addScaledVector(Uc,h.y).addScaledVector(Pc,h.z)),r&&(n.getVertexAttribute("uv1",a,Nc),n.getVertexAttribute("uv1",c,Uc),n.getVertexAttribute("uv1",l,Pc),A.uv1=new Dt().addScaledVector(Nc,h.x).addScaledVector(Uc,h.y).addScaledVector(Pc,h.z)),o&&(n.getVertexAttribute("normal",a,xd),n.getVertexAttribute("normal",c,Cd),n.getVertexAttribute("normal",l,yd),A.normal=new N().addScaledVector(xd,h.x).addScaledVector(Cd,h.y).addScaledVector(yd,h.z),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};ha.getNormal(Qc,Fc,Lc,u.normal),A.face=u,A.barycoord=h}return A}var Fe=class extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,c,l=De,A=De,h,u){super(null,o,a,c,l,A,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xe=class extends Ht{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new re,Ed=new re,zc=[],vd=new mi,uC=new re,ea=new Zt,na=new ii,Vi=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xe(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uC)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),vd.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),na.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Ed.multiplyMatrices(i,Fr),ea.matrixWorld=Ed,ea.raycast(t,zc);for(let o=0,a=zc.length;o<a;o++){let c=zc[o];c.instanceId=r,c.object=this,e.push(c)}zc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fe(new Float32Array(s*this.count),s,this.count,Ve,qe));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new ii,fC=new Dt(.5,.5),Hc=new N,Ii=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],h=r[5],u=r[6],f=r[7],d=r[8],m=r[9],g=r[10],p=r[11],x=r[12],y=r[13],C=r[14],_=r[15];if(s[0].setComponents(l-o,f-A,p-d,_-x).normalize(),s[1].setComponents(l+o,f+A,p+d,_+x).normalize(),s[2].setComponents(l+a,f+h,p+m,_+y).normalize(),s[3].setComponents(l-a,f-h,p-m,_-y).normalize(),i)s[4].setComponents(c,u,g,C).normalize(),s[5].setComponents(l-c,f-u,p-g,_-C).normalize();else if(s[4].setComponents(l-c,f-u,p-g,_-C).normalize(),e===On)s[5].setComponents(l+c,f+u,p+g,_+C).normalize();else if(e===Hr)s[5].setComponents(c,u,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=fC.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new re,ll=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ii),i[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ii),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var jr=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bd=new re,bh=new Zr,Vc=new ii,Kc=new N,da=class extends fn{constructor(t=new Lt,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(s),Vc.radius+=r,t.ray.intersectsSphere(Vc)===!1)return;Bd.copy(s).invert(),bh.copy(t.ray).applyMatrix4(Bd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let d=u,m=f;d<m;d++){let g=l.getX(d);Kc.fromBufferAttribute(h,g),Sd(Kc,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let d=u,m=f;d<m;d++)Kc.fromBufferAttribute(h,d),Sd(Kc,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(n,t,e,i,s,r,o){let a=bh.distanceSqToPoint(n);if(a<e){let c=new N;bh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pa=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=De,this.minFilter=De,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this}},fs=class extends Ye{constructor(t=[],e,i,s,r,o,a,c,l,A,h,u){super(null,o,a,c,l,A,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ga=class extends fs{constructor(t,e,i,s,r,o){super(t,e,i,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ni,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$r=class extends fs{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,yi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ma=class extends Ye{constructor(t=[],e=yi,i,s,r,o,a,c,l,A){super(t,e,i,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends Ye{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Ye{constructor(t,e,i=oi,s,r,o,a=De,c=De,l,A=pi,h=1){if(A!==pi&&A!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,A,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends Ki{constructor(t,e=oi,i=yi,s,r,o=De,a=De,c,l=pi){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xa=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class n extends Lt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],h=[],u=0,f=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(A,3)),this.setAttribute("uv",new mt(h,2));function d(m,g,p,x,y,C,_,E,I,v,B){let M=C/I,S=_/v,b=C/2,w=_/2,R=E/2,F=I+1,L=v+1,Q=0,P=0,k=new N;for(let G=0;G<L;G++){let W=G*S-w;for(let q=0;q<F;q++){let rt=q*M-b;k[m]=rt*x,k[g]=W*y,k[p]=R,l.push(k.x,k.y,k.z),k[m]=0,k[g]=0,k[p]=E>0?1:-1,A.push(k.x,k.y,k.z),h.push(q/I),h.push(1-G/v),Q+=1}}for(let G=0;G<v;G++)for(let W=0;W<I;W++){let q=u+W+F*G,rt=u+W+F*(G+1),H=u+(W+1)+F*(G+1),$=u+(W+1)+F*G;c.push(q,rt,$),c.push(rt,H,$),P+=6}a.addGroup(f,P,B),f+=P,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ca=class n extends Lt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,A=new Dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=i+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[u]/t+1)/2,A.y=(o[u+1]/t+1)/2,c.push(A.x,A.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class n extends Lt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],h=[],u=[],f=[],d=0,m=[],g=i/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(A),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function x(){let C=new N,_=new N,E=0,I=(e-t)/i;for(let v=0;v<=r;v++){let B=[],M=v/r,S=M*(e-t)+t;for(let b=0;b<=s;b++){let w=b/s,R=w*c+a,F=Math.sin(R),L=Math.cos(R);_.x=S*F,_.y=-M*i+g,_.z=S*L,h.push(_.x,_.y,_.z),C.set(F,I,L).normalize(),u.push(C.x,C.y,C.z),f.push(w,1-M),B.push(d++)}m.push(B)}for(let v=0;v<s;v++)for(let B=0;B<r;B++){let M=m[B][v],S=m[B+1][v],b=m[B+1][v+1],w=m[B][v+1];(t>0||B!==0)&&(A.push(M,S,w),E+=3),(e>0||B!==r-1)&&(A.push(S,b,w),E+=3)}l.addGroup(p,E,0),p+=E}function y(C){let _=d,E=new Dt,I=new N,v=0,B=C===!0?t:e,M=C===!0?1:-1;for(let b=1;b<=s;b++)h.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),d++;let S=d;for(let b=0;b<=s;b++){let R=b/s*c+a,F=Math.cos(R),L=Math.sin(R);I.x=B*L,I.y=g*M,I.z=B*F,h.push(I.x,I.y,I.z),u.push(0,M,0),E.x=F*.5+.5,E.y=L*.5*M+.5,f.push(E.x,E.y),d++}for(let b=0;b<s;b++){let w=_+b,R=S+b;C===!0?A.push(R,R+1,w):A.push(R+1,R,w),v+=3}l.addGroup(p,v,C===!0?1:2),p+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let A=i[s],u=i[s+1]-A,f=(o-A)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Dt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new re;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,A=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);A<=l&&(l=A,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,d))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends Hn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*A-f*h+this.aX,l=u*h+f*A+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends ya{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,A,h){let u=(o-r)/l-(a-r)/(l+A)+(a-o)/A,f=(a-o)/A-(c-o)/(A+h)+(c-a)/h;u*=A,f*=A,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var wd=new N,bd=new N,yh=new ou,_h=new ou,Eh=new ou,Vn=class extends Hn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,A;this.closed||a>0?l=s[(a-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),l=bd);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(A),f);m<1e-4&&(m=1),d<1e-4&&(d=m),g<1e-4&&(g=m),yh.initNonuniformCatmullRom(l.x,h.x,u.x,A.x,d,m,g),_h.initNonuniformCatmullRom(l.y,h.y,u.y,A.y,d,m,g),Eh.initNonuniformCatmullRom(l.z,h.z,u.z,A.z,d,m,g)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(l.x,h.x,u.x,A.x,this.tension),_h.initCatmullRom(l.y,h.y,u.y,A.y,this.tension),Eh.initCatmullRom(l.z,h.z,u.z,A.z,this.tension));return i.set(yh.calc(c),_h.calc(c),Eh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Td(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function dC(n,t){let e=1-n;return e*e*t}function pC(n,t){return 2*(1-n)*n*t}function gC(n,t){return n*n*t}function ra(n,t,e,i){return dC(n,t)+pC(n,e)+gC(n,i)}function mC(n,t){let e=1-n;return e*e*e*t}function IC(n,t){let e=1-n;return 3*e*e*n*t}function xC(n,t){return 3*(1-n)*n*n*t}function CC(n,t){return n*n*n*t}function oa(n,t,e,i,s){return mC(n,t)+IC(n,e)+xC(n,i)+CC(n,s)}var hl=class extends Hn{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends Hn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y),oa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Hn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Hn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Hn{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Hn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y),ra(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],A=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Td(a,c.x,l.x,A.x,h.x),Td(a,c.y,l.y,A.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},yC=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Vn,CubicBezierCurve:hl,CubicBezierCurve3:ul,EllipseCurve:ya,LineCurve:fl,LineCurve3:dl,QuadraticBezierCurve:pl,QuadraticBezierCurve3:_a,SplineCurve:gl});var Ks=class n extends Lt{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],A=1/e,h=new N,u=new Dt,f=new N,d=new N,m=new N,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,d.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),c.push(f.x,f.y,f.z),m.copy(d)}for(let x=0;x<=e;x++){let y=i+x*A*s,C=Math.sin(y),_=Math.cos(y);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*C,h.y=t[E].y,h.z=t[E].x*_,o.push(h.x,h.y,h.z),u.x=x/e,u.y=E/(t.length-1),a.push(u.x,u.y);let I=c[3*E+0]*C,v=c[3*E+1],B=c[3*E+0]*_;l.push(I,v,B)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let C=y+x*t.length,_=C,E=C+t.length,I=C+t.length+1,v=C+1;r.push(_,E,v),r.push(I,v,E)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var pn=class n extends Lt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,A=c+1,h=t/a,u=e/c,f=[],d=[],m=[],g=[];for(let p=0;p<A;p++){let x=p*u-o;for(let y=0;y<l;y++){let C=y*h-r;d.push(C,-x,0),m.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,C=x+l*(p+1),_=x+1+l*(p+1),E=x+1+l*p;f.push(y,C,E),f.push(C,_,E)}this.setIndex(f),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xi=class n extends Lt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],A=[],h=t,u=(e-t)/s,f=new N,d=new Dt;for(let m=0;m<=s;m++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,A.push(d.x,d.y)}h+=u}for(let m=0;m<s;m++){let g=m*(i+1);for(let p=0;p<i;p++){let x=p+g,y=x,C=x+i+1,_=x+i+2,E=x+1;a.push(y,C,E),a.push(C,_,E)}}this.setIndex(a),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class n extends Lt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,A=[],h=new N,u=new N,f=[],d=[],m=[],g=[];for(let p=0;p<=i;p++){let x=[],y=p/i,C=o+y*a,_=t*Math.cos(C),E=Math.sqrt(t*t-_*_),I=0;p===0&&o===0?I=.5/e:p===i&&c===Math.PI&&(I=-.5/e);for(let v=0;v<=e;v++){let B=v/e,M=s+B*r;h.x=-E*Math.cos(M),h.y=_,h.z=E*Math.sin(M),d.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),g.push(B+I,1-y),x.push(l++)}A.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let y=A[p][x+1],C=A[p][x],_=A[p+1][x],E=A[p+1][x+1];(p!==0||o>0)&&f.push(y,C,E),(p!==i-1||c<Math.PI)&&f.push(C,_,E)}this.setIndex(f),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ys=class n extends Lt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],A=[],h=[],u=new N,f=new N,d=new N;for(let m=0;m<=i;m++){let g=o+m/i*a;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),A.push(d.x,d.y,d.z),h.push(p/s),h.push(m/i)}}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let p=(s+1)*m+g-1,x=(s+1)*(m-1)+g-1,y=(s+1)*(m-1)+g,C=(s+1)*m+g;c.push(p,x,C),c.push(x,y,C)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(A,3)),this.setAttribute("uv",new mt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class n extends Lt{constructor(t=new _a(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Dt,A=new N,h=[],u=[],f=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),p()}function g(y){A=t.getPointAt(y/e,A);let C=o.normals[y],_=o.binormals[y];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,v=Math.sin(I),B=-Math.cos(I);c.x=B*C.x+v*_.x,c.y=B*C.y+v*_.y,c.z=B*C.z+v*_.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=A.x+i*c.x,a.y=A.y+i*c.y,a.z=A.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let C=1;C<=s;C++){let _=(s+1)*(y-1)+(C-1),E=(s+1)*y+(C-1),I=(s+1)*y+C,v=(s+1)*(y-1)+C;d.push(_,E,v),d.push(E,I,v)}}function x(){for(let y=0;y<=e;y++)for(let C=0;C<=s;C++)l.x=y/e,l.y=C/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new yC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Rd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _C(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function au(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var _p={clone:ar,merge:xn},EC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EC,this.fragmentShader=vC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=_C(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ml=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ws=class extends to{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Se=class extends si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new St(16777215),this.specular=new St(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var be=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},eo=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,a=2*e-i;break;case wh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sh:o=t,c=2*i-e;break;case wh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(i-e)/(s-e),m=d*d,g=m*d,p=-u*g+2*u*m-u*d,x=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*d+1,y=(-1-f)*g+(1.5+f)*m+.5*d,C=f*g-f*m;for(let _=0;_!==a;++_)r[_]=p*o[A+_]+x*o[l+_]+y*o[c+_]+C*o[h+_];return r}},Cl=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(i-e)/(s-e),h=1-A;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*A;return r}},yl=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends ds{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,h=this.outTangents;if(!A||!h){let d=(i-e)/(s-e),m=1-d;for(let g=0;g!==a;++g)r[g]=o[l+g]*m+o[c+g]*d;return r}let u=a*2,f=t-1;for(let d=0;d!==a;++d){let m=o[l+d],g=o[c+d],p=f*u+d*2,x=h[p],y=h[p+1],C=t*u+d*2,_=A[C],E=A[C+1],I=BC(i,e,x,_,s);r[d]=Ep(I,m,y,E,g)}return r}};function Ep(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function MC(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function BC(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ep(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=MC(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yc(t.settings)&&(i.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Xc:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Xc;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yc(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yc(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){te("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Dx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let d=0;d!==i;++d){let m=e[h+d];if(m!==e[u+d]||m!==e[f+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Qd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=ol;var ps=class extends Nn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=aa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="color";var vl=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="number";var Ml=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ea=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Nn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=aa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="vector";var Gr={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Fd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Fd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Fd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],d=l[h+1];if(f.global&&(f.lastIndex=0),f.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new Sl,Yi=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Th=class extends Error{constructor(t,e){super(t),this.response=e}},qs=class extends Yi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Gr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ki[t]!==void 0){ki[t].push({onLoad:e,onProgress:i,onError:s});return}ki[t]=[],ki[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let A=ki[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,d=f!==0,m=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:C})=>{if(y)p.close();else{m+=C.byteLength;let _=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:f});for(let E=0,I=A.length;E<I;E++){let v=A[E];v.onProgress&&v.onProgress(_)}p.enqueue(C),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(A=>new DOMParser().parseFromString(A,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(d=>f.decode(d))}}}).then(l=>{Gr.add(`file:${t}`,l);let A=ki[t];delete ki[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let A=ki[t];if(A===void 0)throw this.manager.itemError(t),l;delete ki[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,wl=class extends Yi{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Gr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Nr.get(o);h===void 0&&(h=[],Nr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Vr("img");function c(){A(),e&&e(this);let h=Nr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function l(h){A(),s&&s(h),Gr.remove(`image:${t}`);let u=Nr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onError&&d.onError(h)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function A(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Js=class extends Yi{constructor(t){super(t)}load(t,e,i,s){let r=new Ye,o=new wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},va=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vh=new re,Ld=new N,Nd=new N,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=ie,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wc=new N,qc=new Ie,di=new N,Wi=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wc,qc,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,qc,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Wc,qc,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,qc,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new N,Ud=new Dt,Pd=new Dt,_n=class extends Wi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Ud,Pd),e.subVectors(Pd,Ud)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ba=class extends Wi{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends bl{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qi=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Xs=class extends Vs{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ur=-90,Pr=1,no=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Ur,Pr,t,e);s.layers=this.layers,this.add(s);let r=new _n(Ur,Pr,t,e);r.layers=this.layers,this.add(r);let o=new _n(Ur,Pr,t,e);o.layers=this.layers,this.add(o);let a=new _n(Ur,Pr,t,e);a.layers=this.layers,this.add(a);let c=new _n(Ur,Pr,t,e);c.layers=this.layers,this.add(c);let l=new _n(Ur,Pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,f),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Tl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",SC=new RegExp("["+cu+"]","g"),lu="[^"+cu+"]",wC="[^"+cu.replace("\\.","")+"]",bC=/((?:WC+[\/:])*)/.source.replace("WC",lu),TC=/(WCOD+)?/.source.replace("WCOD",wC),RC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),DC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),QC=new RegExp("^"+bC+TC+RC+DC+"$"),FC=["material","materials","bones","map"],Jc=["__proto__","constructor","prototype"],Dh=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(SC,"")}static parseTrackName(t){let e=QC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);FC.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jc.includes(i)||Jc.includes(e.objectIndex)||Jc.includes(s)||Jc.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Dh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w2=new Float32Array(1);var Od=new re,wa=class{constructor(t,e,i=0,s=1/0){this.ray=new Zr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Od.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(t,e=!0,i=[]){return Qh(t,this,i,e),i.sort(Gd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qh(t[s],this,i,e);return i.sort(Gd),i}};function Gd(n,t){return n.distance-t.distance}function Qh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],t,e,!0)}}var Fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},kd=new Dt,ba=class{constructor(t=new Dt(1/0,1/0),e=new Dt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Au(n,t,e,i){let s=LC(i);switch(e){case Xh:return n*t;case Ve:return n*t/s.components*s.byteLength;case Ll:return n*t/s.components*s.byteLength;case hn:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case er:return n*t*3/s.components*s.byteLength;case nn:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case Is:case Xi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Zi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:case nr:return Math.max(n,16)*Math.max(t,8)/4;case lo:case xs:return Math.max(n,8)*Math.max(t,8)/2;case Ao:case ir:case ho:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ji:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cs:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ys:case Zl:case po:return Math.ceil(n/4)*Math.ceil(t/4)*16;case go:case mo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case or:case Io:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function LC(n){switch(n){case ie:case qh:return{byteLength:1,components:1};case Ji:case Jh:case en:return{byteLength:2,components:1};case Ql:case Fl:return{byteLength:2,components:4};case oi:case Dl:case qe:return{byteLength:4,components:1};case ao:case co:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function GC(n){let t=new WeakMap;function e(c,l){let A=c.array,h=c.usage,u=A.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,A,h),c.onUploadCallback();let d;if(A instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)d=n.HALF_FLOAT;else if(A instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(A instanceof Int16Array)d=n.SHORT;else if(A instanceof Uint32Array)d=n.UNSIGNED_INT;else if(A instanceof Int32Array)d=n.INT;else if(A instanceof Int8Array)d=n.BYTE;else if(A instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:f,type:d,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,A){let h=l.array,u=l.updateRanges;if(n.bindBuffer(A,c),u.length===0)n.bufferSubData(A,0,h);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];n.bufferSubData(A,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=t.get(c);if(A===void 0)t.set(c,e(c,l));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,c,l),A.version=c.version}}return{get:r,remove:o,update:a}}var kC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zC=`#ifdef USE_ALPHAHASH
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
#endif`,HC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WC=`#ifdef USE_AOMAP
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
#endif`,qC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,JC=`#ifdef USE_BATCHING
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
#endif`,XC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$C=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ay=`#define PI 3.141592653589793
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
} // validated`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",my=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,By=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dy=`#ifdef USE_ANISOTROPY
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
#endif`,Qy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uy=`PhysicalMaterial material;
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
#endif`,Py=`uniform sampler2D dfgLUT;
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
}`,Oy=`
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xy=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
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
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,$_=`uniform vec3 diffuse;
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
}`,tE=`#include <common>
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
}`,eE=`uniform vec3 diffuse;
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
}`,nE=`#define LAMBERT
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
}`,iE=`#define LAMBERT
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
}`,sE=`#define MATCAP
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
}`,rE=`#define MATCAP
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
}`,oE=`#define NORMAL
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
}`,aE=`#define NORMAL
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
}`,cE=`#define PHONG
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
}`,lE=`#define PHONG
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
}`,AE=`#define STANDARD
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
}`,hE=`#define STANDARD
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
}`,uE=`#define TOON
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
}`,fE=`#define TOON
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
}`,dE=`uniform float size;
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
}`,pE=`uniform vec3 diffuse;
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
}`,gE=`#include <common>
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
}`,mE=`uniform vec3 color;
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
}`,IE=`uniform float rotation;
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
}`,xE=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:kC,alphahash_pars_fragment:zC,alphamap_fragment:HC,alphamap_pars_fragment:VC,alphatest_fragment:KC,alphatest_pars_fragment:YC,aomap_fragment:WC,aomap_pars_fragment:qC,batching_pars_vertex:JC,batching_vertex:XC,begin_vertex:ZC,beginnormal_vertex:jC,bsdfs:$C,iridescence_fragment:ty,bumpmap_pars_fragment:ey,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:oy,color_pars_fragment:ay,color_pars_vertex:cy,color_vertex:ly,common:Ay,defaultnormal_vertex:hy,displacementmap_pars_vertex:uy,displacementmap_vertex:fy,emissivemap_fragment:dy,emissivemap_pars_fragment:py,colorspace_fragment:gy,colorspace_pars_fragment:my,envmap_fragment:Iy,envmap_common_pars_fragment:xy,envmap_pars_fragment:Cy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Dy,envmap_vertex:_y,fog_vertex:Ey,fog_pars_vertex:vy,fog_fragment:My,fog_pars_fragment:By,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:wy,lights_lambert_fragment:by,lights_lambert_pars_fragment:Ty,lights_pars_begin:Ry,lights_toon_fragment:Qy,lights_toon_pars_fragment:Fy,lights_phong_fragment:Ly,lights_phong_pars_fragment:Ny,lights_physical_fragment:Uy,lights_physical_pars_fragment:Py,lights_fragment_begin:Oy,lights_fragment_maps:Gy,lights_fragment_end:ky,lightprobes_pars_fragment:zy,logdepthbuf_fragment:Hy,logdepthbuf_pars_fragment:Vy,logdepthbuf_pars_vertex:Ky,logdepthbuf_vertex:Yy,map_fragment:Wy,map_pars_fragment:qy,map_particle_fragment:Jy,map_particle_pars_fragment:Xy,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:jy,morphinstance_vertex:$y,morphcolor_vertex:t_,morphnormal_vertex:e_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:c_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:f_,opaque_fragment:d_,packing:p_,premultiplied_alpha_fragment:g_,project_vertex:m_,dithering_fragment:I_,dithering_pars_fragment:x_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:__,shadowmap_pars_vertex:E_,shadowmap_vertex:v_,shadowmask_pars_fragment:M_,skinbase_vertex:B_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:b_,specularmap_fragment:T_,specularmap_pars_fragment:R_,tonemapping_fragment:D_,tonemapping_pars_fragment:Q_,transmission_fragment:F_,transmission_pars_fragment:L_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:P_,worldpos_vertex:O_,background_vert:G_,background_frag:k_,backgroundCube_vert:z_,backgroundCube_frag:H_,cube_vert:V_,cube_frag:K_,depth_vert:Y_,depth_frag:W_,distance_vert:q_,distance_frag:J_,equirect_vert:X_,equirect_frag:Z_,linedashed_vert:j_,linedashed_frag:$_,meshbasic_vert:tE,meshbasic_frag:eE,meshlambert_vert:nE,meshlambert_frag:iE,meshmatcap_vert:sE,meshmatcap_frag:rE,meshnormal_vert:oE,meshnormal_frag:aE,meshphong_vert:cE,meshphong_frag:lE,meshphysical_vert:AE,meshphysical_frag:hE,meshtoon_vert:uE,meshtoon_frag:fE,points_vert:dE,points_frag:pE,shadow_vert:gE,shadow_frag:mE,sprite_vert:IE,sprite_frag:xE},Ga=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:js});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===Le&&(e.minFilter=ue),new no(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},eA=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new no(1,10,null),this._boxMesh=new Zt(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===yi||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nA(n,t,e){return new Ga(n,{minFilter:Le,generateMipmaps:t,type:en,colorSpace:zs,depthBuffer:e})}function yo(n,t,e){return new Re({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:tn,blending:js,depthTest:!1,depthWrite:!1})}function Mp(n){return yo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bp(n){return yo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var CE=256,Sp=256,yE=512,fu=class{constructor(t){this._cubeMapGenerator=new eA(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ua(6/r),16),CE),a=Math.min(2*o,Sp),c=2/a,l=2/o,A=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=nA(o,!1,!1),i.texture.minFilter=ue);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_E());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),Sp),yE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nA(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _E(){return yo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},vi={basic:{uniforms:xn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:xn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:xn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:xn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:xn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:xn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:xn([Ft.points,Ft.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:xn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:xn([Ft.common,Ft.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:xn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:xn([Ft.sprite,Ft.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:xn([Ft.common,Ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:xn([Ft.lights,Ft.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};vi.physical={uniforms:xn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var $l={r:0,b:0,g:0},EE=new re,Wp=new ee;Wp.set(-1,0,0,0,1,0,0,0,1);function vE(n,t,e,i,s,r){let o=new St(0),a=s===!0?0:1,c,l,A=null,h=0,u=null,f=new WeakMap,d=null;function m(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let I=E.mapping;(I===yi||I===ms||I===Fa||I===La)&&_.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(_):E=t.get(E)}return E}function g(_){let E=_.background,I=f.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},f.set(_,I));let v=_.backgroundBlurriness;if(I.texture!==E||I.version!==E.pmremVersion||I.blurriness!==v){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;d===null&&(d=new fu(n)),I.renderTarget=d.fromTexture(E,v,I.renderTarget),I.texture!==E&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),E.addEventListener("dispose",I.onTextureDispose),I.texture=E),I.version=E.pmremVersion,I.blurriness=v}return I.renderTarget.texture}function p(_){let E=!1,I=m(_);I===null?y(o,a):I&&I.isColor&&(y(I,1),E=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,E){let I=m(E);I&&I.isCubeTexture?(l===void 0&&(l=new Zt(new En(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:ar(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,B,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=I,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(EE.makeRotationFromEuler(E.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wp),l.material.toneMapped=pe.getTransfer(I.colorSpace)!==Be,(A!==I||h!==I.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,A=I,h=I.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Zt(new pn(2,2),new Re({name:"BackgroundMaterial",uniforms:ar(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=pe.getTransfer(I.colorSpace)!==Be,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(A!==I||h!==I.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,A=I,h=I.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function y(_,E){_.getRGB($l,au(n)),e.buffers.color.setClear($l.r,$l.g,$l.b,E,r)}function C(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),a=E,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,y(o,a)},render:p,addToRenderList:x,dispose:C}}function ME(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,b,w,R,F){let L=!1,Q=h(S,R,w,b);r!==Q&&(r=Q,l(r.object)),L=f(S,R,w,F),L&&d(S,R,w,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,C(S,b,w,R),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function A(S){return n.deleteVertexArray(S)}function h(S,b,w,R){let F=R.wireframe===!0,L=i[b.id];L===void 0&&(L={},i[b.id]=L);let Q=S.isInstancedMesh===!0?S.id:0,P=L[Q];P===void 0&&(P={},L[Q]=P);let k=P[w.id];k===void 0&&(k={},P[w.id]=k);let G=k[F];return G===void 0&&(G=u(c()),k[F]=G),G}function u(S){let b=[],w=[],R=[];for(let F=0;F<e;F++)b[F]=0,w[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:w,attributeDivisors:R,object:S,attributes:{},index:null}}function f(S,b,w,R){let F=r.attributes,L=b.attributes,Q=0,P=w.getAttributes();for(let k in P)if(P[k].location>=0){let W=F[k],q=L[k];if(q===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;Q++}return r.attributesNum!==Q||r.index!==R}function d(S,b,w,R){let F={},L=b.attributes,Q=0,P=w.getAttributes();for(let k in P)if(P[k].location>=0){let W=L[k];W===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),F[k]=q,Q++}r.attributes=F,r.attributesNum=Q,r.index=R}function m(){let S=r.newAttributes;for(let b=0,w=S.length;b<w;b++)S[b]=0}function g(S){p(S,0)}function p(S,b){let w=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;w[S]=1,R[S]===0&&(n.enableVertexAttribArray(S),R[S]=1),F[S]!==b&&(n.vertexAttribDivisor(S,b),F[S]=b)}function x(){let S=r.newAttributes,b=r.enabledAttributes;for(let w=0,R=b.length;w<R;w++)b[w]!==S[w]&&(n.disableVertexAttribArray(w),b[w]=0)}function y(S,b,w,R,F,L,Q){Q===!0?n.vertexAttribIPointer(S,b,w,F,L):n.vertexAttribPointer(S,b,w,R,F,L)}function C(S,b,w,R){m();let F=R.attributes,L=w.getAttributes(),Q=b.defaultAttributeValues;for(let P in L){let k=L[P];if(k.location>=0){let G=F[P];if(G===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let W=G.normalized,q=G.itemSize,rt=t.get(G);if(rt===void 0)continue;let H=rt.buffer,$=rt.type,Y=rt.bytesPerElement,X=$===n.INT||$===n.UNSIGNED_INT||G.gpuType===Dl;if(G.isInterleavedBufferAttribute){let K=G.data,j=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ut=G.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct,K.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ct=0;ct<k.locationSize;ct++)y(k.location+ct,q/k.locationSize,$,W,j*Y,(ut+q/k.locationSize*ct)*Y,X)}else{if(G.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,G.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);n.bindBuffer(n.ARRAY_BUFFER,H);for(let K=0;K<k.locationSize;K++)y(k.location+K,q/k.locationSize,$,W,q*Y,q/k.locationSize*K*Y,X)}}else if(Q!==void 0){let W=Q[P];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(k.location,W);break;case 3:n.vertexAttrib3fv(k.location,W);break;case 4:n.vertexAttrib4fv(k.location,W);break;default:n.vertexAttrib1fv(k.location,W)}}}}x()}function _(){B();for(let S in i){let b=i[S];for(let w in b){let R=b[w];for(let F in R){let L=R[F];for(let Q in L)A(L[Q].object),delete L[Q];delete R[F]}}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let b=i[S.id];for(let w in b){let R=b[w];for(let F in R){let L=R[F];for(let Q in L)A(L[Q].object),delete L[Q];delete R[F]}}delete i[S.id]}function I(S){for(let b in i){let w=i[b];for(let R in w){let F=w[R];if(F[S.id]===void 0)continue;let L=F[S.id];for(let Q in L)A(L[Q].object),delete L[Q];delete F[S.id]}}}function v(S){for(let b in i){let w=i[b],R=S.isInstancedMesh===!0?S.id:0,F=w[R];if(F!==void 0){for(let L in F){let Q=F[L];for(let P in Q)A(Q[P].object),delete Q[P];delete F[L]}delete w[R],Object.keys(w).length===0&&delete i[b]}}}function B(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:M,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function BE(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,A){A!==0&&(n.drawArraysInstanced(i,c,l,A),e.update(l,i,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,A);let u=0;for(let f=0;f<A;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function SE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==nn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let v=I===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ie&&I!==qe&&!v&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(jt("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:C,maxSamples:_,samples:E}}function wE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ei,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,f){let d=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||d===null||d.length===0||r&&!g)r?A(null):l();else{let x=r?0:i,y=x*4,C=p.clippingState||null;c.value=C,C=A(d,u,y,f);for(let _=0;_!==y;++_)C[_]=e[_];p.clippingState=C,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function A(h,u,f,d){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=c.value,d!==!0||g===null){let p=f+m*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,C=f;y!==m;++y,C+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(g,C),g[C+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var wp=256,bE=3,TE=20,qp=256,Jp=16,RE=3,DE=new N,QE=new St,iA=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eA(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=DE}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(QE));let g=new no(i,s,A);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=d,t.background=m,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wp,Ua(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===ms?this._setSize(t.image.length===0?wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nA(t,!1,!1),i=Math.log2(t)-bE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nA(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=FE(),this._integrationMaterial=LE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-RE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=NE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function FE(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function LE(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function NE(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TE}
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
	`)}function UE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Fa||f===La)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let m=new Ga(d.height);return m.fromEquirectangularTexture(n,u),t.set(u,m),u.addEventListener("dispose",l),a(m.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Fa||f===La,m=f===yi||f===ms;if(d||m){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new iA(n)),g=d?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return d&&x&&x.height>0||m&&x&&c(x)?(i===null&&(i=new iA(n)),g=d?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",A),g.texture):null}}}return u}function a(u,f){return f===Fa?u.mapping=yi:f===La&&(u.mapping=ms),u}function c(u){let f=0,d=6;for(let m=0;m<d;m++)u[m]!==void 0&&f++;return f===d}function l(u){let f=u.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function A(u){let f=u.target;f.removeEventListener("dispose",A);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function PE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gn("WebGLRenderer: "+i+" extension not supported."),s}}}function OE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function A(d){let m=d.attributes;for(let g in m)t.update(m[g],n.ARRAY_BUFFER)}function h(d){let m=d.index,g=d.attributes.position,p=0;if(g===void 0)return;let x=m!==null?m.count:g.count-1,y=g.count>=65535?Xr:us,C=new y(Math.ceil(x/3)*6,1),_=C.array;if(m!==null){let I=m.array;p=m.version;for(let v=0,B=0;v<x;v+=3){let M=I[v+0],S=I[v+1],b=I[v+2];_[B++]=M,_[B++]=S,_[B++]=S,_[B++]=b,_[B++]=b,_[B++]=M}}else{p=g.version;for(let I=0,v=0;I<x;I+=3){let B=I+0,M=I+1,S=I+2;_[v++]=B,_[v++]=M,_[v++]=M,_[v++]=S,_[v++]=S,_[v++]=B}}C.version=p;let E=r.get(d);E&&t.remove(E),r.set(d,C)}function u(d){let m=r.get(d);if(m){let g=d.index;g!==null&&m.version<g.version&&h(d)}else h(d);return r.get(d)}function f(){for(let d in s){let m=s[d].deref();m!==void 0&&c(m)}}return{get:l,update:A,getWireframeAttribute:u,dispose:f}}function GE(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function l(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,h*o,f),e.update(u,i,f))}function A(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function kE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function zE(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=A!==void 0?A.length:0,u=i.get(a);if(u===void 0||u.count!==h){let B=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),d===!0&&(y=2),m===!0&&(y=3);let C=a.attributes.position.count*y,_=1;C>t.maxTextureSize&&(_=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let E=new Float32Array(C*_*4*h),I=new la(E,C,_,h);I.type=qe,I.needsUpdate=!0;let v=y*4;for(let M=0;M<h;M++){let S=g[M],b=p[M],w=x[M],R=C*_*4*M;for(let F=0;F<S.count;F++){let L=F*v;f===!0&&(s.fromBufferAttribute(S,F),E[R+L+0]=s.x,E[R+L+1]=s.y,E[R+L+2]=s.z,E[R+L+3]=0),d===!0&&(s.fromBufferAttribute(b,F),E[R+L+4]=s.x,E[R+L+5]=s.y,E[R+L+6]=s.z,E[R+L+7]=0),m===!0&&(s.fromBufferAttribute(w,F),E[R+L+8]=s.x,E[R+L+9]=s.y,E[R+L+10]=s.z,E[R+L+11]=w.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Dt(C,_)},i.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let d=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function HE(n,t,e,i,s){let r=new WeakMap;function o(l){let A=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return u}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),i.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var VE={[Oh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function KE(n,t,e,i,s,r){let o=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new Lt;A.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(A,h),f=new Ba(-1,1,1,-1,0,1),d=null,m=null,g=!1,p,x=null,y=[],C=!1,_=performance.now();this.setSize=function(E,I){o.setSize(E,I),a!==null&&a.setSize(E,I),c!==null&&c.setSize(E,I);for(let v=0;v<y.length;v++){let B=y[v];B.setSize&&B.setSize(E,I)}},this.setEffects=function(E){y=E,C=y.length>0&&y[0].isRenderPass===!0;let I=o.width,v=o.height;y.length>0&&a===null&&(a=new un(I,v,{type:en,depthBuffer:!1,stencilBuffer:!1}),c=new un(I,v,{type:en,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&y.some(M=>M.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new Ki(I,v),r===!0&&(l.format=_i,l.type=tr)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let M=0;M<y.length;M++){let S=y[M];S.setSize&&S.setSize(I,v),B&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(E,I){if(g||E.toneMapping===Ci&&y.length===0)return!1;if(x=I,I!==null){let v=I.width,B=I.height;(o.width!==v||o.height!==B)&&this.setSize(v,B)}return C===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Ci,!0},this.hasRenderPass=function(){return C},this.end=function(E){E.toneMapping=p,g=!0;let I=performance.now(),v=(I-_)/1e3;_=I;let B=o,M=a;for(let S=0;S<y.length;S++){let b=y[S];b.enabled!==!1&&(b.render(E,M,B,v),b.needsSwap!==!1&&(B=M,M=M===a?c:a))}if(d!==E.outputColorSpace||m!==E.toneMapping){d=E.outputColorSpace,m=E.toneMapping,h.defines={},pe.getTransfer(d)===Be&&(h.defines.SRGB_TRANSFER="");let S=VE[m];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(x),E.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),A.dispose(),h.dispose()}}var Xp=new Ye,Zp=new Ki(1,1),jp=new Ia(1),$p=new la,t0=new Wr,e0=new ma,bp=[],Tp=[],Rp=new Float32Array(16),Dp=new Float32Array(9),Qp=new Float32Array(4);function _o(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rA(n,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function YE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function WE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function qE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function JE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function XE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),on(e,i)}}function ZE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),on(e,i)}}function jE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),on(e,i)}}function $E(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function oA(n){return n.version===0&&(n.compareFunction=tu,n.needsUpdate=!0),n}function av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oA(Zp):r=Xp,e.setTexture2D(t||r,s)}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||t0,s)}function lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oA(jp):r=e0,e.setTextureCube(t||r,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$p,s)}function hv(n){switch(n){case 5126:return YE;case 35664:return WE;case 35665:return qE;case 35666:return JE;case 35674:return XE;case 35675:return ZE;case 35676:return jE;case 5124:case 35670:return $E;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return Av}}function uv(n,t){n.uniform1fv(this.addr,t)}function fv(n,t){let e=_o(t,this.size,2);n.uniform2fv(this.addr,e)}function dv(n,t){let e=_o(t,this.size,3);n.uniform3fv(this.addr,e)}function pv(n,t){let e=_o(t,this.size,4);n.uniform4fv(this.addr,e)}function gv(n,t){let e=_o(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mv(n,t){let e=_o(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Iv(n,t){let e=_o(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xv(n,t){n.uniform1iv(this.addr,t)}function Cv(n,t){n.uniform2iv(this.addr,t)}function yv(n,t){n.uniform3iv(this.addr,t)}function _v(n,t){n.uniform4iv(this.addr,t)}function Ev(n,t){n.uniform1uiv(this.addr,t)}function vv(n,t){n.uniform2uiv(this.addr,t)}function Mv(n,t){n.uniform3uiv(this.addr,t)}function Bv(n,t){n.uniform4uiv(this.addr,t)}function Sv(n,t,e){let i=this.cache,s=t.length,r=rA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=oA(Zp):o=Xp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function wv(n,t,e){let i=this.cache,s=t.length,r=rA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||t0,r[o])}function bv(n,t,e){let i=this.cache,s=t.length,r=rA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oA(jp):o=e0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Tv(n,t,e){let i=this.cache,s=t.length,r=rA(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function Rv(n){switch(n){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return gv;case 35675:return mv;case 35676:return Iv;case 5124:case 35670:return xv;case 35667:case 35671:return Cv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return Ev;case 36294:return vv;case 36295:return Mv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Tv}}var du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}},pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Fp(n,t){n.seq.push(t),n.map[t.id]=t}function Dv(n,t,e){let i=n.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),o=hu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fp(e,l===void 0?new du(a,n,t):new pu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new gu(a),Fp(e,h)),e=h}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Dv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Lp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qv=37297,Fv=0;function Lv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Np=new ee;function Nv(n){pe._getMatrix(Np,pe.workingColorSpace,n);let t=`mat3( ${Np.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case zr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Up(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lv(n.getShaderSource(t),a)}else return r}function Uv(n,t){let e=Nv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[Oh]:"Linear",[Gh]:"Reinhard",[kh]:"Cineon",[zh]:"ACESFilmic",[Vh]:"AgX",[Kh]:"Neutral",[Hh]:"Custom"};function Ov(n,t){let e=Pv[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tA=new N;function Gv(){pe.getLuminanceCoefficients(tA);let n=tA.x.toFixed(4),t=tA.y.toFixed(4),e=tA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function zv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Oa(n){return n!==""}function Pp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Op(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace(Vv,Kv)}function Kv(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(n){return n.replace(Yv,Wv)}function Wv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var qv={[Zs]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function Jv(n){return qv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xv={[ms]:"ENVMAP_MODE_REFRACTION"};function Zv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jv={[Qa]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function $v(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jv[n.combine]||"ENVMAP_BLENDING_NONE"}function tM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Zv(e),h=$v(e),u=kv(e),f=zv(r),d=s.createProgram(),m,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(m=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=mu(o),o=Pp(o,e),o=Op(o,e),a=mu(a),a=Pp(a,e),a=Op(a,e),o=Gp(o),a=Gp(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+m+o,y=p+g+a,C=Lp(s,s.VERTEX_SHADER,x),_=Lp(s,s.FRAGMENT_SHADER,y);s.attachShader(d,C),s.attachShader(d,_),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(M){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(d)||"",b=s.getShaderInfoLog(C)||"",w=s.getShaderInfoLog(_)||"",R=S.trim(),F=b.trim(),L=w.trim(),Q=!0,P=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,C,_);else{let k=Up(s,C,"vertex"),G=Up(s,_,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+R+`
`+k+`
`+G)}else R!==""?jt("WebGLProgram: Program Info Log:",R):(F===""||L==="")&&(P=!1);P&&(M.diagnostics={runnable:Q,programLog:R,vertexShader:{log:F,prefix:m},fragmentShader:{log:L,prefix:g}})}s.deleteShader(C),s.deleteShader(_),I=new Co(s,d),v=Hv(s,d)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,Qv)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=_,this}var eM=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xu(t),e.set(t,i)),i}},xu=class{constructor(t){this.id=eM++,this.code=t,this.usedTimes=0}};function nM(n){return n===hn||n===rr||n===or}function iM(n,t,e,i,s,r){let o=new qr,a=new Iu,c=new Set,l=[],A=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(I){return c.add(I),I===0?"uv":`uv${I}`}function d(I,v,B,M,S,b){let w=M.fog,R=S.geometry,F=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?M.environment:null,L=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Q=t.get(I.envMap||F,L),P=u[I.type],k=i.precision;I.precision!==null&&(k=i.getMaxPrecision(I.precision),k!==I.precision&&jt("WebGLProgram.getParameters:",I.precision,"not supported, using",k,"instead."));let G=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=G!==void 0?G.length:0,q=0;R.morphAttributes.position!==void 0&&(q=1),R.morphAttributes.normal!==void 0&&(q=2),R.morphAttributes.color!==void 0&&(q=3);let rt,H,$,Y;if(P){let Tt=vi[P];rt=Tt.vertexShader,H=Tt.fragmentShader}else{rt=I.vertexShader,H=I.fragmentShader;let Tt=a.getVertexShaderStage(I),ae=a.getFragmentShaderStage(I);a.update(I,Tt,ae),$=Tt.id,Y=ae.id}let X=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),j=S.isInstancedMesh===!0,ut=S.isBatchedMesh===!0,ct=!!I.map,yt=!!I.matcap,Mt=!!Q,Et=Mt&&Q.isPMREMTexture===!0,Xt=!!I.aoMap,Ut=!!I.lightMap,Nt=!!I.bumpMap&&I.wireframe===!1,Gt=!!I.normalMap,ye=!!I.displacementMap,Ce=!!I.emissiveMap,Ee=!!I.metalnessMap,Jt=!!I.roughnessMap,$t=I.anisotropy>0,z=I.clearcoat>0,ve=I.diffuseRoughness>0,he=I.dispersion>0,ce=I.retroreflectivity>0,It=I.iridescence>0,Ot=I.sheen>0,bt=I.transmission>0,Yt=$t&&!!I.anisotropyMap,U=z&&!!I.clearcoatMap,T=z&&!!I.clearcoatNormalMap,Z=z&&!!I.clearcoatRoughnessMap,lt=ve&&!!I.diffuseRoughnessMap,J=It&&!!I.iridescenceMap,At=It&&!!I.iridescenceThicknessMap,dt=Ot&&!!I.sheenColorMap,nt=Ot&&!!I.sheenRoughnessMap,ot=!!I.specularMap,ht=!!I.specularColorMap,pt=!!I.specularIntensityMap,O=bt&&!!I.transmissionMap,st=bt&&!!I.thicknessMap,at=!!I.gradientMap,gt=!!I.alphaMap,xt=I.alphaTest>0,_t=!!I.alphaHash,qt=!!I.extensions,ft=Ci;I.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ft=n.toneMapping);let se=Et?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,kt={shaderID:P,shaderType:I.type,shaderName:I.name,vertexShader:rt,fragmentShader:H,defines:I.defines,customVertexShaderID:$,customFragmentShaderID:Y,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:k,batching:ut,batchingColor:ut&&S._colorsTexture!==null,instancing:j,instancingColor:j&&S.instanceColor!==null,instancingMorph:j&&S.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ct,matcap:yt,envMap:Mt,envMapMode:Mt&&Q.mapping,envMapPMREM:Et,envMapMaxLod:Et?se.length-1:null,envMapSize:Et?se[0].width:null,aoMap:Xt,lightMap:Ut,bumpMap:Nt,normalMap:Gt,displacementMap:ye,emissiveMap:Ce,normalMapObjectSpace:Gt&&I.normalMapType===Ap,normalMapTangentSpace:Gt&&I.normalMapType===xo,packedNormalMap:Gt&&I.normalMapType===xo&&nM(I.normalMap.format),metalnessMap:Ee,roughnessMap:Jt,anisotropy:$t,anisotropyMap:Yt,clearcoat:z,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:ve,diffuseRoughnessMap:lt,dispersion:he,retroreflection:ce,iridescence:It,iridescenceMap:J,iridescenceThicknessMap:At,sheen:Ot,sheenColorMap:dt,sheenRoughnessMap:nt,specularMap:ot,specularColorMap:ht,specularIntensityMap:pt,transmission:bt,transmissionMap:O,thicknessMap:st,gradientMap:at,opaque:I.transparent===!1&&I.blending===so&&I.alphaToCoverage===!1,alphaMap:gt,alphaTest:xt,alphaHash:_t,combine:I.combine,mapUv:ct&&f(I.map.channel),aoMapUv:Xt&&f(I.aoMap.channel),lightMapUv:Ut&&f(I.lightMap.channel),bumpMapUv:Nt&&f(I.bumpMap.channel),normalMapUv:Gt&&f(I.normalMap.channel),displacementMapUv:ye&&f(I.displacementMap.channel),emissiveMapUv:Ce&&f(I.emissiveMap.channel),metalnessMapUv:Ee&&f(I.metalnessMap.channel),roughnessMapUv:Jt&&f(I.roughnessMap.channel),anisotropyMapUv:Yt&&f(I.anisotropyMap.channel),clearcoatMapUv:U&&f(I.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(I.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(I.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(I.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(I.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(I.sheenRoughnessMap.channel),specularMapUv:ot&&f(I.specularMap.channel),specularColorMapUv:ht&&f(I.specularColorMap.channel),specularIntensityMapUv:pt&&f(I.specularIntensityMap.channel),transmissionMapUv:O&&f(I.transmissionMap.channel),thicknessMapUv:st&&f(I.thicknessMap.channel),alphaMapUv:gt&&f(I.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Gt||$t),vertexNormals:!!R.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!R.attributes.uv&&(ct||gt),fog:!!w,useFog:I.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||R.attributes.normal===void 0&&Gt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:q,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:ct&&I.map.isVideoTexture===!0&&pe.getTransfer(I.map.colorSpace)===Be,decodeVideoTextureEmissive:Ce&&I.emissiveMap.isVideoTexture===!0&&pe.getTransfer(I.emissiveMap.colorSpace)===Be,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===oe,flipSided:I.side===tn,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:qt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&I.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function m(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let B in I.defines)v.push(B),v.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(g(v,I),p(v,I)),v.push(I.customProgramCacheKey),v.join()}function g(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapPMREM),I.push(v.envMapMaxLod),I.push(v.envMapSize),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.diffuseRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.numSunLights),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numSunLightShadows),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbeGrids),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function p(I,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function x(I){let v=u[I.type],B;if(v){let M=vi[v];B=_p.clone(M.uniforms)}else B=I.uniforms;return B}function y(I,v){let B=A.get(v);return B!==void 0?++B.usedTimes:(B=new tM(n,v,I,s),l.push(B),A.set(v,B)),B}function C(I){if(--I.usedTimes===0){let v=l.indexOf(I);l[v]=l[l.length-1],l.pop(),A.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:x,acquireProgram:y,releaseProgram:C,releaseShaderCache:_,programs:l,dispose:E}}function sM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,d,m,g,p){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,materialVariant:o(u),groupOrder:m,renderOrder:u.renderOrder,z:g,group:p},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.materialVariant=o(u),x.groupOrder=m,x.renderOrder=u.renderOrder,x.z=g,x.group=p),t++,x}function c(u,f,d,m,g,p,x){x.reversedDepth===!0&&(g=-g);let y=a(u,f,d,m,g,p);d.transmission>0?i.push(y):d.transparent===!0?s.push(y):e.push(y)}function l(u,f,d,m,g,p){let x=a(u,f,d,m,g,p);d.transmission>0?i.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function A(u,f){e.length>1&&e.sort(u||rM),i.length>1&&i.sort(f||zp),s.length>1&&s.sort(f||zp)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function oM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hp,n.set(i,[o])):s>=r.length?(o=new Hp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function aM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new St};break;case"SpotLight":e={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function cM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lM=0;function AM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hM(n){let t=new aM,e=cM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new re,o=new re;function a(l){let A=0,h=0,u=0,f=0,d=0,m=0,g=0,p=0,x=0,y=0,C=0,_=0,E=0,I=0,v=0,B=0;l.sort(AM);for(let S=0,b=l.length;S<b;S++){let w=l[S],R=w.color,F=w.intensity,L=w.distance,Q=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===hn?Q=w.shadow.map.texture:Q=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)A+=R.r*F,h+=R.g*F,u+=R.b*F;else if(w.isSunLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let k=w.shadow,G=e.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[d]=G,i.sunShadowMap[d]=Q;let W=k.getViewportCount();for(let q=0;q<W;q++)i.sunShadowMatrix[m+q]=k.getMatrix(q),i.sunShadowCascade[m+q]=k._cascadeData[q];m+=W,d++}i.sun[f]=P,f++}else if(w.isDirectionalLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let k=w.shadow,G=e.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=w.shadow.matrix,_++}i.directional[g]=P,g++}else if(w.isSpotLight){let P=t.get(w);P.position.setFromMatrixPosition(w.matrixWorld),P.color.copy(R).multiplyScalar(F),P.distance=L,P.coneCos=Math.cos(w.angle),P.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),P.decay=w.decay,i.spot[x]=P;let k=w.shadow;if(w.map&&(i.spotLightMap[v]=w.map,v++,k.updateMatrices(w),w.castShadow&&B++),i.spotLightMatrix[x]=k.matrix,w.castShadow){let G=e.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=Q,I++}x++}else if(w.isRectAreaLight){let P=t.get(w);P.color.copy(R).multiplyScalar(F),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),i.rectArea[y]=P,y++}else if(w.isPointLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),P.distance=w.distance,P.decay=w.decay,w.castShadow){let k=w.shadow,G=e.get(w);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=w.shadow.matrix,E++}i.point[p]=P,p++}else if(w.isHemisphereLight){let P=t.get(w);P.skyColor.copy(w.color).multiplyScalar(F),P.groundColor.copy(w.groundColor).multiplyScalar(F),i.hemi[C]=P,C++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=h,i.ambient[2]=u;let M=i.hash;(M.sunLength!==f||M.directionalLength!==g||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==y||M.hemiLength!==C||M.numSunShadows!==d||M.numDirectionalShadows!==_||M.numPointShadows!==E||M.numSpotShadows!==I||M.numSpotMaps!==v)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=p,i.hemi.length=C,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+v-B,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=B,M.sunLength=f,M.directionalLength=g,M.pointLength=p,M.spotLength=x,M.rectAreaLength=y,M.hemiLength=C,M.numSunShadows=d,M.numDirectionalShadows=_,M.numPointShadows=E,M.numSpotShadows=I,M.numSpotMaps=v,i.version=lM++)}function c(l,A){let h=0,u=0,f=0,d=0,m=0,g=0,p=A.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let C=l[x];if(C.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(p),h++}else if(C.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(C.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(C.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(C.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(C.width*.5,0,0),_.halfHeight.set(0,C.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(C.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(p),f++}else if(C.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Vp(n){let t=new hM(n),e=[],i=[],s=[];function r(h){A.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function uM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vp(n),t.set(s,[a])):r>=o.length?(a=new Vp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var fM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`,pM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],gM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Kp=new re,Pa=new N,uu=new N;function mM(n,t,e){let i=new Ii,s=new Dt,r=new Dt,o=new Qe,a=new eo,c=new Il,l={},A=e.maxTextureSize,h={[bn]:tn,[tn]:bn,[oe]:oe},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:fM,fragmentShader:dM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new Lt;d.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Zt(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(E,I,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Vd&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let B=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),b=n.state;b.setBlending(js),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let w=p!==this.type;w&&I.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=E.length;R<F;R++){let L=E[R],Q=L.shadow;if(Q===void 0){jt("WebGLShadowMap:",L,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let P=Q.getFrameExtents();s.multiply(P),r.copy(Q.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/P.x),s.x=r.x*P.x,Q.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/P.y),s.y=r.y*P.y,Q.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=k,Q.map===null||w===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===io){if(L.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new un(s.x,s.y,{format:hn,type:en,minFilter:ue,magFilter:ue,generateMipmaps:!1}),Q.map.texture.name=L.name+".shadowMap",Q.map.depthTexture=new Ki(s.x,s.y,qe),Q.map.depthTexture.name=L.name+".shadowMapDepth",Q.map.depthTexture.format=pi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=De,Q.map.depthTexture.magFilter=De}else L.isPointLight?(Q.map=new Ga(s.x),Q.map.depthTexture=new Ia(s.x,oi)):(Q.map=new un(s.x,s.y),Q.map.depthTexture=new Ki(s.x,s.y,oi)),Q.map.depthTexture.name=L.name+".shadowMap",Q.map.depthTexture.format=pi,this.type===Zs?(Q.map.depthTexture.compareFunction=k?$h:jh,Q.map.depthTexture.minFilter=ue,Q.map.depthTexture.magFilter=ue):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=De,Q.map.depthTexture.magFilter=De);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let G=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();L.isPointLight!==!0&&Q.updateMatrices(L,v);let W=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:v.layers;for(let q=0;q<G;q++){let rt=Q.getCamera(q);if(L.isPointLight){let H=Q.camera,$=Q.matrix,Y=L.distance||H.far;Y!==H.far&&(H.far=Y,H.updateProjectionMatrix()),Pa.setFromMatrixPosition(L.matrixWorld),H.position.copy(Pa),uu.copy(H.position),uu.add(pM[q]),H.up.copy(gM[q]),H.lookAt(uu),H.updateMatrixWorld(),$.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Kp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Kp,H.coordinateSystem,H.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,q),n.clear();else{q===0&&(n.setRenderTarget(Q.map),n.clear());let H=Q.getViewport(q);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),b.viewport(o)}i=Q.getFrustum(q),C(I,v,rt,L,W,this.type)}Q.isPointLightShadow!==!0&&this.type===io&&x(Q,v),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(B,M,S)};function x(E,I){let v=t.update(m);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new un(s.x,s.y,{format:hn,type:en}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,v,u,m,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,v,f,m,null)}function y(E,I,v,B){let M=null,S=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)M=S;else if(M=v.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let b=M.uuid,w=I.uuid,R=l[b];R===void 0&&(R={},l[b]=R);let F=R[w];F===void 0&&(F=M.clone(),R[w]=F,I.addEventListener("dispose",_)),M=F}if(M.visible=I.visible,M.wireframe=I.wireframe,B===io?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let b=n.properties.get(M);b.light=v}return M}function C(E,I,v,B,M,S){if(E.visible===!1)return;if(E.layers.test(M)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===io)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let R=t.update(E),F=E.material;if(Array.isArray(F)){let L=R.groups;for(let Q=0,P=L.length;Q<P;Q++){let k=L[Q],G=F[k.materialIndex];if(G&&G.visible){let W=y(E,G,B,S);E.onBeforeShadow(n,E,I,v,R,W,k),n.renderBufferDirect(v,null,R,W,E,k),E.onAfterShadow(n,E,I,v,R,W,k)}}}else if(F.visible){let L=y(E,F,B,S);E.onBeforeShadow(n,E,I,v,R,L,null),n.renderBufferDirect(v,null,R,L,E,null),E.onAfterShadow(n,E,I,v,R,L,null)}}let w=E.children;for(let R=0,F=w.length;R<F;R++)C(w[R],I,v,B,M,S)}function _(E){E.target.removeEventListener("dispose",_);for(let v in l){let B=l[v],M=E.target.uuid;M in B&&(B[M].dispose(),delete B[M])}}}function IM(n,t){function e(){let O=!1,st=new Qe,at=null,gt=new Qe(0,0,0,0);return{setMask:function(xt){at!==xt&&!O&&(n.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){O=xt},setClear:function(xt,_t,qt,ft,se){se===!0&&(xt*=ft,_t*=ft,qt*=ft),st.set(xt,_t,qt,ft),gt.equals(st)===!1&&(n.clearColor(xt,_t,qt,ft),gt.copy(st))},reset:function(){O=!1,at=null,gt.set(-1,0,0,0)}}}function i(){let O=!1,st=!1,at=null,gt=null,xt=null;return{setReversed:function(_t){if(st!==_t){let qt=t.get("EXT_clip_control");_t?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),st=_t;let ft=xt;xt=null,this.setClear(ft)}},getReversed:function(){return st},setTest:function(_t){_t?K(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(_t){at!==_t&&!O&&(n.depthMask(_t),at=_t)},setFunc:function(_t){if(st&&(_t=Cp[_t]),gt!==_t){switch(_t){case jc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case nl:n.depthFunc(n.GEQUAL);break;case il:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=_t}},setLocked:function(_t){O=_t},setClear:function(_t){xt!==_t&&(xt=_t,st&&(_t=1-_t),n.clearDepth(_t))},reset:function(){O=!1,at=null,gt=null,xt=null,st=!1}}}function s(){let O=!1,st=null,at=null,gt=null,xt=null,_t=null,qt=null,ft=null,se=null;return{setTest:function(kt){O||(kt?K(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(kt){st!==kt&&!O&&(n.stencilMask(kt),st=kt)},setFunc:function(kt,Tt,ae){(at!==kt||gt!==Tt||xt!==ae)&&(n.stencilFunc(kt,Tt,ae),at=kt,gt=Tt,xt=ae)},setOp:function(kt,Tt,ae){(_t!==kt||qt!==Tt||ft!==ae)&&(n.stencilOp(kt,Tt,ae),_t=kt,qt=Tt,ft=ae)},setLocked:function(kt){O=kt},setClear:function(kt){se!==kt&&(n.clearStencil(kt),se=kt)},reset:function(){O=!1,st=null,at=null,gt=null,xt=null,_t=null,qt=null,ft=null,se=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,A={},h={},u={},f=new WeakMap,d=[],m=null,g=!1,p=null,x=null,y=null,C=null,_=null,E=null,I=null,v=new St(0,0,0),B=0,M=!1,S=null,b=null,w=null,R=null,F=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,P=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(k)[1]),Q=P>=1):k.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Q=P>=2);let G=null,W={},q=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),H=new Qe().fromArray(q),$=new Qe().fromArray(rt);function Y(O,st,at,gt){let xt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(O,_t),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<at;qt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(st+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return _t}let X={};X[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(kr),Gt(!1),ye(Lh),K(n.CULL_FACE),Ut(js);function K(O){A[O]!==!0&&(n.enable(O),A[O]=!0)}function j(O){A[O]!==!1&&(n.disable(O),A[O]=!1)}function ut(O,st){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===st&&u[n.READ_FRAMEBUFFER]===st?!1:(n.bindFramebuffer(n.FRAMEBUFFER,st),u[n.DRAW_FRAMEBUFFER]=st,u[n.READ_FRAMEBUFFER]=st,!0):u[O]===st?!1:(n.bindFramebuffer(O,st),u[O]=st,!0)}function ct(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function yt(O,st){let at=d,gt=!1;if(O){at=f.get(st),at===void 0&&(at=[],f.set(st,at));let xt=O.textures;if(at.length!==xt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,qt=xt.length;_t<qt;_t++)at[_t]=n.COLOR_ATTACHMENT0+_t;at.length=xt.length,gt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,gt=!0);gt&&n.drawBuffers(at)}function Mt(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Et={[$s]:n.FUNC_ADD,[Kd]:n.FUNC_SUBTRACT,[Yd]:n.FUNC_REVERSE_SUBTRACT};Et[Wd]=n.MIN,Et[Rl]=n.MAX;let Xt={[qd]:n.ZERO,[Ta]:n.ONE,[Jd]:n.SRC_COLOR,[Ra]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[$d]:n.DST_COLOR,[Zd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[jd]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(O,st,at,gt,xt,_t,qt,ft,se,kt){if(O===js){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),O!==ro){if(O!==p||kt!==M){if((x!==$s||_!==$s)&&(n.blendEquation(n.FUNC_ADD),x=$s,_=$s),kt)switch(O){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nh:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",O);break}else switch(O){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",O);break}y=null,C=null,E=null,I=null,v.set(0,0,0),B=0,p=O,M=kt}return}xt=xt||st,_t=_t||at,qt=qt||gt,(st!==x||xt!==_)&&(n.blendEquationSeparate(Et[st],Et[xt]),x=st,_=xt),(at!==y||gt!==C||_t!==E||qt!==I)&&(n.blendFuncSeparate(Xt[at],Xt[gt],Xt[_t],Xt[qt]),y=at,C=gt,E=_t,I=qt),(ft.equals(v)===!1||se!==B)&&(n.blendColor(ft.r,ft.g,ft.b,se),v.copy(ft),B=se),p=O,M=!1}function Nt(O,st){O.side===oe?j(n.CULL_FACE):K(n.CULL_FACE);let at=O.side===tn;st&&(at=!at),Gt(at),O.blending===so&&O.transparent===!1?Ut(js):Ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let gt=O.stencilWrite;a.setTest(gt),gt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ee(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function ye(O){O!==zd?(K(n.CULL_FACE),O!==b&&(O===Lh?n.cullFace(n.BACK):O===Hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),b=O}function Ce(O){O!==w&&(Q&&n.lineWidth(O),w=O)}function Ee(O,st,at){O?(K(n.POLYGON_OFFSET_FILL),(R!==st||F!==at)&&(R=st,F=at,o.getReversed()&&(st=-st,at=-at),n.polygonOffset(st,at))):j(n.POLYGON_OFFSET_FILL)}function Jt(O){O?K(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function $t(O){O===void 0&&(O=n.TEXTURE0+L-1),G!==O&&(n.activeTexture(O),G=O)}function z(O,st,at){at===void 0&&(G===null?at=n.TEXTURE0+L-1:at=G);let gt=W[at];gt===void 0&&(gt={type:void 0,texture:void 0},W[at]=gt),(gt.type!==O||gt.texture!==st)&&(G!==at&&(n.activeTexture(at),G=at),n.bindTexture(O,st||X[O]),gt.type=O,gt.texture=st)}function ve(){let O=W[G];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function It(){try{n.texSubImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function Ot(){try{n.texSubImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function bt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function U(){try{n.texStorage2D(...arguments)}catch(O){te("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){te("WebGLState:",O)}}function Z(){try{n.texImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function lt(){try{n.texImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function J(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function At(O,st){h[O]!==st&&(n.pixelStorei(O,st),h[O]=st)}function dt(O){H.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function nt(O){$.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function ot(O,st){let at=l.get(st);at===void 0&&(at=new WeakMap,l.set(st,at));let gt=at.get(O);gt===void 0&&(gt=n.getUniformBlockIndex(st,O.name),n.uniformBlockBinding(st,gt,gt),at.set(O,gt))}function ht(O,st,at){let xt=l.get(st).get(O);c[xt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,at),c[xt]=at)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),A={},h={},G=null,W={},u={},c={},f=new WeakMap,d=[],m=null,g=!1,p=null,x=null,y=null,C=null,_=null,E=null,I=null,v=new St(0,0,0),B=0,M=!1,S=null,b=null,w=null,R=null,F=null,H.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:j,bindFramebuffer:ut,getBoundFramebuffer:ct,drawBuffers:yt,useProgram:Mt,setBlending:Ut,setMaterial:Nt,setFlipSided:Gt,setCullFace:ye,setLineWidth:Ce,setPolygonOffset:Ee,setScissorTest:Jt,activeTexture:$t,bindTexture:z,unbindTexture:ve,compressedTexImage2D:he,compressedTexImage3D:ce,texImage2D:Z,texImage3D:lt,pixelStorei:At,getParameter:J,updateUBOMapping:ot,uniformBlockBinding:ht,texStorage2D:U,texStorage3D:T,texSubImage2D:It,texSubImage3D:Ot,compressedTexSubImage2D:bt,compressedTexSubImage3D:Yt,scissor:dt,viewport:nt,reset:pt}}function xM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,A=new WeakMap,h=new Set,u,f=new WeakMap,d=new Set,m=new FinalizationRegistry(U=>d.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,T){return g?new OffscreenCanvas(U,T):Vr("canvas")}function x(U,T,Z){let lt=1,J=Yt(U);if((J.width>Z||J.height>Z)&&(lt=Z/Math.max(J.width,J.height)),lt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let At=Math.floor(lt*J.width),dt=Math.floor(lt*J.height);u===void 0&&(u=p(At,dt));let nt=T?p(At,dt):u;return nt.width=At,nt.height=dt,nt.getContext("2d").drawImage(U,0,0,At,dt),jt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+At+"x"+dt+")."),nt}else return"data"in U&&jt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),U;return U}function y(U){return U.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function C(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(U,T,Z,lt,J,At=!1){if(U!==null){if(n[U]!==void 0)return n[U];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt;lt&&(dt=t.get("EXT_texture_norm16"),dt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===n.RED&&(Z===n.FLOAT&&(nt=n.R32F),Z===n.HALF_FLOAT&&(nt=n.R16F),Z===n.UNSIGNED_BYTE&&(nt=n.R8),Z===n.UNSIGNED_SHORT&&dt&&(nt=dt.R16_EXT),Z===n.SHORT&&dt&&(nt=dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.R8UI),Z===n.UNSIGNED_SHORT&&(nt=n.R16UI),Z===n.UNSIGNED_INT&&(nt=n.R32UI),Z===n.BYTE&&(nt=n.R8I),Z===n.SHORT&&(nt=n.R16I),Z===n.INT&&(nt=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(nt=n.RG32F),Z===n.HALF_FLOAT&&(nt=n.RG16F),Z===n.UNSIGNED_BYTE&&(nt=n.RG8),Z===n.UNSIGNED_SHORT&&dt&&(nt=dt.RG16_EXT),Z===n.SHORT&&dt&&(nt=dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Z===n.UNSIGNED_INT&&(nt=n.RG32UI),Z===n.BYTE&&(nt=n.RG8I),Z===n.SHORT&&(nt=n.RG16I),Z===n.INT&&(nt=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Z===n.UNSIGNED_INT&&(nt=n.RGB32UI),Z===n.BYTE&&(nt=n.RGB8I),Z===n.SHORT&&(nt=n.RGB16I),Z===n.INT&&(nt=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Z===n.BYTE&&(nt=n.RGBA8I),Z===n.SHORT&&(nt=n.RGBA16I),Z===n.INT&&(nt=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&dt&&(nt=dt.RGB16_EXT),Z===n.SHORT&&dt&&(nt=dt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),T===n.RGBA){let ot=At?zr:pe.getTransfer(J);Z===n.FLOAT&&(nt=n.RGBA32F),Z===n.HALF_FLOAT&&(nt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(nt=ot===Be?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&dt&&(nt=dt.RGBA16_EXT),Z===n.SHORT&&dt&&(nt=dt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function I(U,T){let Z;return U?T===null||T===oi||T===tr?Z=n.DEPTH24_STENCIL8:T===qe?Z=n.DEPTH32F_STENCIL8:T===Ji&&(Z=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===tr?Z=n.DEPTH_COMPONENT24:T===qe?Z=n.DEPTH_COMPONENT32F:T===Ji&&(Z=n.DEPTH_COMPONENT16),Z}function v(U,T){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==De&&U.minFilter!==ue?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function B(U){let T=new WeakRef(U);i.get(U).__ref=T,d.add(T),m.register(U,T,T)}function M(U){let T=i.get(U).__ref;T!==void 0&&(d.delete(T),m.unregister(T))}function S(U){w(U.target)}function b(U){R(U.target)}function w(U){U.removeEventListener("dispose",S),M(U),L(U),U.isVideoTexture&&A.delete(U),U.isHTMLTexture&&h.delete(U)}function R(U){U.removeEventListener("dispose",b),M(U),P(U)}function F(){for(let U of d){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):w(T))}d.clear(),h.clear()}function L(U){let T=i.get(U);if(T.__webglInit===void 0)return;let Z=U.source,lt=f.get(Z);if(lt){let J=lt[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&Q(U),Object.keys(lt).length===0&&f.delete(Z)}i.remove(U)}function Q(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let Z=U.source,lt=f.get(Z);delete lt[T.__cacheKey],o.memory.textures--}function P(U){let T=i.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=U.depthTexture;if(Z&&Z.renderTarget===U&&w(Z),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let At=0;At<T.__webglFramebuffer[J].length;At++)n.deleteFramebuffer(T.__webglFramebuffer[J][At]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let lt=U.textures;for(let J=0,At=lt.length;J<At;J++){let dt=i.get(lt[J]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(lt[J])}i.remove(U)}let k=0;function G(){k=0}function W(){return k}function q(U){k=U}function rt(){let U=k;return U>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,U}function H(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function $(U,T){let Z=i.get(U);if(U.isVideoTexture&&Ot(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let lt=U.image;if(lt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(Z,U,T);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function Y(U,T){let Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Ut(Z,U,T);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function X(U,T){let Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Ut(Z,U,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function K(U,T){let Z=i.get(U);if(U.version>0&&Z.__version!==U.version){Nt(Z,U,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let j={[ke]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},ut={[De]:n.NEAREST,[oo]:n.NEAREST_MIPMAP_NEAREST,[Wh]:n.NEAREST_MIPMAP_LINEAR,[ue]:n.LINEAR,[cp]:n.LINEAR_MIPMAP_NEAREST,[Le]:n.LINEAR_MIPMAP_LINEAR},ct={[up]:n.NEVER,[tu]:n.ALWAYS,[fp]:n.LESS,[jh]:n.LEQUAL,[dp]:n.EQUAL,[$h]:n.GEQUAL,[pp]:n.GREATER,[gp]:n.NOTEQUAL};function yt(U,T){let Z=T.magFilter,lt=T.minFilter;if(T.type===qe&&T.format!==pi&&T.format!==_i&&t.has("OES_texture_float_linear")===!1&&((Z!==De||lt!==De&&lt!==oo)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=De,lt=lt!==De&&lt!==ue&&T.mipmaps.length>0?oo:De),n.texParameteri(U,n.TEXTURE_WRAP_S,j[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,j[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,j[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ut[Z]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ut[lt]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==Wh&&T.minFilter!==Le||T.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Mt(U,T){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",S),B(T));let lt=T.source,J=f.get(lt);J===void 0&&(J={},f.set(lt,J));let At=H(T);if(At!==U.__cacheKey){J[At]===void 0&&(J[At]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),J[At].usedTimes++;let dt=J[U.__cacheKey];dt!==void 0&&(J[U.__cacheKey].usedTimes--,dt.usedTimes===0&&Q(T)),U.__cacheKey=At,U.__webglTexture=J[At].texture}return Z}function Et(U,T,Z){return Math.floor(Math.floor(U/Z)/T)}function Xt(U,T,Z,lt){let At=U.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,lt,T.data);else{At.sort((pt,O)=>pt.start-O.start);let dt=0;for(let pt=1;pt<At.length;pt++){let O=At[dt],st=At[pt],at=O.start+O.count,gt=Et(st.start,T.width,4),xt=Et(O.start,T.width,4);st.start<=at+1&&gt===xt&&Et(st.start+st.count-1,T.width,4)===gt?O.count=Math.max(O.count,st.start+st.count-O.start):(++dt,At[dt]=st)}At.length=dt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let pt=0,O=At.length;pt<O;pt++){let st=At[pt],at=Math.floor(st.start/4),gt=Math.ceil(st.count/4),xt=at%T.width,_t=Math.floor(at/T.width),qt=gt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,xt,_t,qt,ft,Z,lt,T.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Ut(U,T,Z){let lt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=n.TEXTURE_3D);let J=Mt(U,T),At=T.source;e.bindTexture(lt,U.__webglTexture,n.TEXTURE0+Z);let dt=i.get(At);if(At.version!==dt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=pe.getPrimaries(pe.workingColorSpace),se=T.colorSpace===Kn?null:pe.getPrimaries(T.colorSpace),kt=T.colorSpace===Kn||ft===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=x(T.image,!1,s.maxTextureSize);ot=bt(T,ot);let ht=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),O=E(T.internalFormat,ht,pt,T.normalized,T.colorSpace,T.isVideoTexture);yt(lt,T);let st,at=T.mipmaps,gt=T.isVideoTexture!==!0,xt=dt.__version===void 0||J===!0,_t=At.dataReady,qt=v(T,ot);if(T.isDepthTexture)O=I(T.format===_i,T.type),xt&&(gt?e.texStorage2D(n.TEXTURE_2D,1,O,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,O,ot.width,ot.height,0,ht,pt,null));else if(T.isDataTexture)if(at.length>0){gt&&xt&&e.texStorage2D(n.TEXTURE_2D,qt,O,at[0].width,at[0].height);for(let ft=0,se=at.length;ft<se;ft++)st=at[ft],gt?_t&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,st.width,st.height,ht,pt,st.data):e.texImage2D(n.TEXTURE_2D,ft,O,st.width,st.height,0,ht,pt,st.data);T.generateMipmaps=!1}else gt?(xt&&e.texStorage2D(n.TEXTURE_2D,qt,O,ot.width,ot.height),_t&&Xt(T,ot,ht,pt)):e.texImage2D(n.TEXTURE_2D,0,O,ot.width,ot.height,0,ht,pt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){gt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,O,at[0].width,at[0].height,ot.depth);for(let ft=0,se=at.length;ft<se;ft++)if(st=at[ft],T.format!==nn)if(ht!==null)if(gt){if(_t)if(T.layerUpdates.size>0){let kt=Au(st.width,st.height,T.format,T.type);for(let Tt of T.layerUpdates){let ae=st.data.subarray(Tt*kt/st.data.BYTES_PER_ELEMENT,(Tt+1)*kt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Tt,st.width,st.height,1,ht,ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,ot.depth,ht,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,O,st.width,st.height,ot.depth,0,st.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,ot.depth,ht,pt,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,O,st.width,st.height,ot.depth,0,ht,pt,st.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{gt&&xt&&e.texStorage2D(n.TEXTURE_2D,qt,O,at[0].width,at[0].height);for(let ft=0,se=at.length;ft<se;ft++)st=at[ft],T.format!==nn?ht!==null?gt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,st.width,st.height,ht,st.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,O,st.width,st.height,0,st.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?_t&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,st.width,st.height,ht,pt,st.data):e.texImage2D(n.TEXTURE_2D,ft,O,st.width,st.height,0,ht,pt,st.data)}else if(T.isDataArrayTexture)if(gt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,O,ot.width,ot.height,ot.depth),_t)if(T.layerUpdates.size>0){let ft=Au(ot.width,ot.height,T.format,T.type);for(let se of T.layerUpdates){let kt=ot.data.subarray(se*ft/ot.data.BYTES_PER_ELEMENT,(se+1)*ft/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ot.width,ot.height,1,ht,pt,kt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,ht,pt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ot.width,ot.height,ot.depth,0,ht,pt,ot.data);else if(T.isData3DTexture)gt?(xt&&e.texStorage3D(n.TEXTURE_3D,qt,O,ot.width,ot.height,ot.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,ht,pt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,O,ot.width,ot.height,ot.depth,0,ht,pt,ot.data);else if(T.isFramebufferTexture){if(xt)if(gt)e.texStorage2D(n.TEXTURE_2D,qt,O,ot.width,ot.height);else{let ft=ot.width,se=ot.height;for(let kt=0;kt<qt;kt++)e.texImage2D(n.TEXTURE_2D,kt,O,ft,se,0,ht,pt,null),ft>>=1,se>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==ft){ft.appendChild(ot),h.add(T),ft.onpaint=ae=>{let He=ae.changedElements;for(let Sn of h)He.includes(Sn.image)&&(Sn.needsUpdate=!0)},ft.requestPaint();return}let se;try{se=ft.getElementImageDefaultSize(ot)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ft.requestPaint();return}let kt=Math.ceil(se.width),Tt=Math.ceil(se.height);if(kt===0||Tt===0)return;(xt||U.__width!==kt||U.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=kt,U.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ot,{width:kt,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(gt&&xt){let ft=Yt(at[0]);e.texStorage2D(n.TEXTURE_2D,qt,O,ft.width,ft.height)}for(let ft=0,se=at.length;ft<se;ft++)st=at[ft],gt?_t&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,ht,pt,st):e.texImage2D(n.TEXTURE_2D,ft,O,ht,pt,st);T.generateMipmaps=!1}else if(gt){if(xt){let ft=Yt(ot);e.texStorage2D(n.TEXTURE_2D,qt,O,ft.width,ft.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,pt,ot)}else e.texImage2D(n.TEXTURE_2D,0,O,ht,pt,ot);y(T)&&T.mipmapsAutoUpdate===!0&&C(lt),dt.__version=At.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Nt(U,T,Z){if(T.image.length!==6)return;let lt=Mt(U,T),J=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);let At=i.get(J);if(J.version!==At.__version||lt===!0){e.activeTexture(n.TEXTURE0+Z);let dt=pe.getPrimaries(pe.workingColorSpace),nt=T.colorSpace===Kn?null:pe.getPrimaries(T.colorSpace),ot=T.colorSpace===Kn||dt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Tt=0;Tt<6;Tt++)!ht&&!pt?O[Tt]=x(T.image[Tt],!0,s.maxCubemapSize):O[Tt]=pt?T.image[Tt].image:T.image[Tt],O[Tt]=bt(T,O[Tt]);let st=O[0],at=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),xt=E(T.internalFormat,at,gt,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,qt=At.__version===void 0||lt===!0,ft=J.dataReady,se=v(T,st);yt(n.TEXTURE_CUBE_MAP,T);let kt;if(T.isDepthTexture){if(xt=I(T.format===_i,T.type),qt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,st.width,st.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,st.width,st.height,0,at,gt,null)}else if(ht){_t&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,se,xt,st.width,st.height);for(let Tt=0;Tt<6;Tt++){kt=O[Tt].mipmaps;for(let ae=0;ae<kt.length;ae++){let He=kt[ae];T.format!==nn?at!==null?_t?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae,0,0,He.width,He.height,at,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae,xt,He.width,He.height,0,He.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae,0,0,He.width,He.height,at,gt,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae,xt,He.width,He.height,0,at,gt,He.data)}}}else{if(kt=T.mipmaps,_t&&qt){kt.length>0&&se++;let Tt=Yt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,se,xt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(pt){_t?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,O[Tt].width,O[Tt].height,at,gt,O[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,O[Tt].width,O[Tt].height,0,at,gt,O[Tt].data);for(let ae=0;ae<kt.length;ae++){let Sn=kt[ae].image[Tt].image;_t?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae+1,0,0,Sn.width,Sn.height,at,gt,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae+1,xt,Sn.width,Sn.height,0,at,gt,Sn.data)}}else{_t?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,gt,O[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,at,gt,O[Tt]);for(let ae=0;ae<kt.length;ae++){let He=kt[ae];_t?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae+1,0,0,at,gt,He.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ae+1,xt,at,gt,He.image[Tt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),At.__version=J.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Gt(U,T,Z,lt,J,At){let dt=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),ot=E(Z.internalFormat,dt,nt,Z.normalized,Z.colorSpace),ht=i.get(T),pt=i.get(Z);if(pt.__renderTarget=T,!ht.__hasExternalTextures){let O=Math.max(1,T.width>>At),st=Math.max(1,T.height>>At);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,At,ot,O,st,T.depth,0,dt,nt,null):e.texImage2D(J,At,ot,O,st,0,dt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),It(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,J,pt.__webglTexture,0,ce(T)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,J,pt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(U,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let lt=T.depthTexture,J=lt&&lt.isDepthTexture?lt.type:null,At=I(T.stencilBuffer,J),dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;It(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(T),At,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(T),At,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,At,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,U)}else{let lt=T.textures;for(let J=0;J<lt.length;J++){let At=lt[J],dt=r.convert(At.format,At.colorSpace),nt=r.convert(At.type),ot=E(At.internalFormat,dt,nt,At.normalized,At.colorSpace);It(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(T),ot,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(T),ot,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ot,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(U,T,Z){let lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(T.depthTexture);J.__renderTarget=T;let At=lt?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||At.width!==T.width||At.height!==T.height)&&(At.width=T.width,At.height=T.height,T.depthTexture.needsUpdate=!0),lt?K(T.depthTexture,0):$(T.depthTexture,0);let dt=J.__webglTexture,nt=ce(T),ot=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,ht=T.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)It(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,ot,dt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,ht,ot,dt,0);else if(T.depthTexture.format===_i)It(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,ot,dt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,ht,ot,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(U){let T=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let lt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",J)};lt.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=lt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let lt=0;lt<6;lt++)Ce(T.__webglFramebuffer[lt],U,lt);else U.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],U,0):Ce(T.__webglFramebuffer,U,0);else if(Z){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=n.createRenderbuffer(),ye(T.__webglDepthbuffer[lt],U,!1);else{let J=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=T.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,At)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ye(T.__webglDepthbuffer,U,!1);else{let J=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(U,T,Z){let lt=i.get(U);T!==void 0&&Gt(lt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ee(U)}function $t(U){let T=U.texture,Z=i.get(U),lt=i.get(T);U.addEventListener("dispose",b),B(U);let J=U.textures,At=U.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=T.version,o.memory.textures++),At){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let ot=0;ot<T.mipmaps.length;ot++)Z.__webglFramebuffer[nt][ot]=n.createFramebuffer()}else Z.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let nt=0,ot=J.length;nt<ot;nt++){let ht=i.get(J[nt]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&It(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<J.length;nt++){let ot=J[nt];Z.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let ht=r.convert(ot.format,ot.colorSpace),pt=r.convert(ot.type),O=E(ot.internalFormat,ht,pt,ot.normalized,ot.colorSpace,U.isXRRenderTarget===!0),st=ce(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,O,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),yt(n.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Gt(Z.__webglFramebuffer[nt][ot],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ot);else Gt(Z.__webglFramebuffer[nt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(T)?C(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let nt=0,ot=J.length;nt<ot;nt++){let ht=J[nt],pt=i.get(ht),O=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,pt.__webglTexture),yt(O,ht),Gt(Z.__webglFramebuffer,U,ht,n.COLOR_ATTACHMENT0+nt,O,0),y(ht)&&C(O)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(nt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,lt.__webglTexture),yt(nt,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Gt(Z.__webglFramebuffer[ot],U,T,n.COLOR_ATTACHMENT0,nt,ot);else Gt(Z.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,nt,0);y(T)?C(nt):T.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Ee(U)}function z(U){let T=U.textures;for(let Z=0,lt=T.length;Z<lt;Z++){let J=T[Z];if(y(J)&&J.mipmapsAutoUpdate===!0){let At=_(U),dt=i.get(J).__webglTexture;e.bindTexture(At,dt),C(At),e.unbindTexture()}}}let ve=[];function he(U){if(U.samples>0){if(It(U)===!1){let T=U.textures,Z=U.width,lt=U.height,J=n.COLOR_BUFFER_BIT,At=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(U),nt=T.length>1;if(nt)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let pt=i.get(T[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,Z,lt,0,0,Z,lt,J,n.NEAREST),c===!0&&(ve.length=0,ve.push(n.COLOR_ATTACHMENT0+ht),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ve.push(At),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let pt=i.get(T[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ce(U){return Math.min(s.maxSamples,U.samples)}function It(U){let T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ot(U){let T=o.render.frame;A.get(U)!==T&&(A.set(U,T),U.update())}function bt(U,T){let Z=U.colorSpace,lt=U.format,J=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==zs&&Z!==Kn&&(pe.getTransfer(Z)===Be?(lt!==nn||J!==ie)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Z)),T}function Yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=rt,this.resetTextureUnits=G,this.getTextureUnits=W,this.setTextureUnits=q,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=X,this.setTextureCube=K,this.rebindTextures=Jt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=It,this.dispose=F}function CM(n,t){function e(i,s=Kn){let r,o=pe.getTransfer(s);if(i===ie)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ao)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===co)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Ji)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===qe)return n.FLOAT;if(i===en)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===er)return n.RGB;if(i===nn)return n.RGBA;if(i===pi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===Ve)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===hn)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===Is||i===Xi||i===Na||i===Zi)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===Pl||i===xs||i===nr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===ir||i===sr||i===ho||i===uo||i===rr||i===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ao||i===ir)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sr)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ho)return r.COMPRESSED_R11_EAC;if(i===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rr)return r.COMPRESSED_RG11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ji||i===Ol||i===Gl||i===kl||i===Cs||i===zl||i===Hl||i===Vl||i===Kl||i===Yl||i===Wl||i===ql||i===Jl||i===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ji)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cs)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ys||i===Zl||i===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ys)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===go||i===mo||i===or||i===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:yM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,h=null,u=null,f=null,d=null,m=typeof XRWebGLBinding<"u",g=new Cu,p={},x=e.getContextAttributes(),y=null,C=null,_=[],E=[],I=new Dt,v=null,B=null,M=new _n;M.viewport=new Qe;let S=new _n;S.viewport=new Qe;let b=[M,S],w=new Tl,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let $=_[H];return $===void 0&&($=new Jr,_[H]=$),$.getTargetRaySpace()},this.getControllerGrip=function(H){let $=_[H];return $===void 0&&($=new Jr,_[H]=$),$.getGripSpace()},this.getHand=function(H){let $=_[H];return $===void 0&&($=new Jr,_[H]=$),$.getHandSpace()};function L(H){let $=E.indexOf(H.inputSource);if($===-1)return;let Y=_[$];Y!==void 0&&(Y.update(H.inputSource,H.frame,l||o),Y.dispatchEvent({type:H.type,data:H.inputSource}))}function Q(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",P);for(let H=0;H<_.length;H++){let $=E[H];$!==null&&(E[H]=null,_[H].disconnect($))}R=null,F=null,g.reset();for(let H in p)delete p[H];if(t.setRenderTarget(y),f=null,u=null,h=null,s=null,C=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(I.width,I.height,!1),B!==null){let H=B.camera;H.fov=B.fov,H.zoom=B.zoom,H.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,X=null,K=null;x.depth&&(K=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=x.stencil?_i:pi,X=x.stencil?tr:oi);let j={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(j),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new un(u.textureWidth,u.textureHeight,{format:nn,type:ie,depthTexture:new Ki(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new un(f.framebufferWidth,f.framebufferHeight,{format:nn,type:ie,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(H){for(let $=0;$<H.removed.length;$++){let Y=H.removed[$],X=E.indexOf(Y);X>=0&&(E[X]=null,_[X].disconnect(Y))}for(let $=0;$<H.added.length;$++){let Y=H.added[$],X=E.indexOf(Y);if(X===-1){for(let j=0;j<_.length;j++)if(j>=E.length){E.push(Y),X=j;break}else if(E[j]===null){E[j]=Y,X=j;break}if(X===-1)break}let K=_[X];K&&K.connect(Y)}}function k(H,$){$===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices($.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let $=H.near,Y=H.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),w.near=S.near=M.near=$,w.far=S.far=M.far=Y,(R!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,F=w.far),w.layers.mask=H.layers.mask|6,M.layers.mask=w.layers.mask&-5,S.layers.mask=w.layers.mask&-3;let X=H.parent,K=w.cameras;k(w,X);for(let j=0;j<K.length;j++)k(K[j],X);w.projectionMatrix.copy(M.projectionMatrix),w.projectionMatrixInverse.copy(M.projectionMatrixInverse),B===null&&H.isPerspectiveCamera&&(B={camera:H,fov:H.fov,zoom:H.zoom}),G(H,w,X)};function G(H,$,Y){Y===null?H.matrix.copy($.matrixWorld):(H.matrix.copy(Y.matrixWorld),H.matrix.invert(),H.matrix.multiply($.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Yr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(H){return p[H]};let W=null;function q(H,$){if(A=$.getViewerPose(l||o),d=$,A!==null){let Y=A.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let X=!1;Y.length!==w.cameras.length&&(w.cameras.length=0,X=!0);for(let ct=0;ct<Y.length;ct++){let yt=Y[ct],Mt=null;if(f!==null)Mt=f.getViewport(yt);else{let Xt=h.getViewSubImage(u,yt);Mt=Xt.viewport,ct===0&&(t.setRenderTargetTextures(C,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(C))}let Et=b[ct];Et===void 0&&(Et=new _n,Et.layers.enable(ct),Et.viewport=new Qe,b[ct]=Et),Et.matrix.fromArray(yt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(yt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ct===0&&(w.matrix.copy(Et.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),X===!0&&w.cameras.push(Et)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let ct=h.getDepthInformation(Y[0]);ct&&ct.isValid&&ct.texture&&g.init(ct,s.renderState)}if(K&&K.includes("camera-access")&&m){t.state.unbindTexture(),h=i.getBinding();for(let ct=0;ct<Y.length;ct++){let yt=Y[ct].camera;if(yt){let Mt=p[yt];Mt||(Mt=new xa,p[yt]=Mt);let Et=h.getCameraImage(yt);Mt.sourceTexture=Et}}}}for(let Y=0;Y<_.length;Y++){let X=E[Y],K=_[Y];X!==null&&K!==void 0&&K.update(X,$,l||o)}W&&W(H,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),d=null}let rt=new Yp;rt.setAnimationLoop(q),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}},EM=new re,n0=new ee;n0.set(-1,0,0,0,1,0,0,0,1);function vM(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,au(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,C){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),A(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,C)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,C=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(C)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(n0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function A(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function MM(n,t,e,i){let s={},r={};function o(x,y){let C=y.program;i.uniformBlockBinding(x,C,s[x.id])}function a(x,y){let C=s[x.id];C===void 0&&(d(x),C=c(x),s[x.id]=C,x.addEventListener("dispose",g));let _=y.program;i.updateUBOMapping(x,_);let E=t.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let y=n.createBuffer(),C=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],C=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,I=C.length;E<I;E++){let v=C[E];if(Array.isArray(v))for(let B=0,M=v.length;B<M;B++)A(v[B],E,B,_);else A(v,E,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function A(x,y,C,_){if(u(x,y,C,_)===!0){let E=x.__offset,I=x.value;if(Array.isArray(I)){let v=0;for(let B=0;B<I.length;B++){let M=I[B],S=m(M,!0);h(M,x.__data,v),v+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(I,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function h(x,y,C){typeof x=="number"||typeof x=="boolean"?y[C]=x:x.isMatrix3?(y[C]=x.elements[0],y[C+1]=x.elements[1],y[C+2]=x.elements[2],y[C+3]=0,y[C+4]=x.elements[3],y[C+5]=x.elements[4],y[C+6]=x.elements[5],y[C+7]=0,y[C+8]=x.elements[6],y[C+9]=x.elements[7],y[C+10]=x.elements[8],y[C+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-C),C):x.toArray(y,C)}function u(x,y,C,_){let E=x.value,I=y+"_"+C;if(Array.isArray(E)){_[I]===void 0&&(_[I]=[]);let v=_[I],B=!1;for(let M=0;M<E.length;M++)f(E[M],v,M)===!0&&(B=!0);return B}return f(E,_,I)}function f(x,y,C){if(y[C]===void 0)return typeof x=="number"||typeof x=="boolean"?y[C]=x:ArrayBuffer.isView(x)?y[C]=x.slice():y[C]=x.clone(),!0;{let _=y[C];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return y[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function d(x){let y=x.uniforms,C=0,_=16;for(let I=0,v=y.length;I<v;I++){let B=Array.isArray(y[I])?y[I]:[y[I]];for(let M=0,S=B.length;M<S;M++){let b=B[M],w=Array.isArray(b.value)?b.value:[b.value],R=Array.isArray(y[I])||Array.isArray(b.value),F=C;for(let Q=0,P=w.length;Q<P;Q++){let k=w[Q],G=m(k,R),W=C%_,q=W%G.boundary,rt=W+q;C+=q,rt!==0&&_-rt<G.storage&&(C+=_-rt),Q===0&&(F=C),C+=G.storage}let L=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new L((C-F)/Float32Array.BYTES_PER_ELEMENT),b.__offset=F}}let E=C%_;return E>0&&(C+=_-E),x.__size=C,x.__cache={},this}function m(x,y){let C={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(C.boundary=4,C.storage=4):x.isVector2?(C.boundary=8,C.storage=8):x.isVector3||x.isColor?(C.boundary=16,C.storage=12):x.isVector4?(C.boundary=16,C.storage=16):x.isMatrix3?(C.boundary=16,C.storage=48):x.isMatrix4?(C.boundary=16,C.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(C.boundary=16,C.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(x){let y=x.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function SM(){return Ei===null&&(Ei=new Fe(BM,16,16,hn,en),Ei.name="DFG_LUT",Ei.minFilter=ue,Ei.magFilter=ue,Ei.wrapS=ni,Ei.wrapT=ni,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var sA=class{constructor(t={}){let{canvas:e=mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ie}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=f,g=new Set([Ul,Nl,Ll]),p=new Set([ie,oi,Ji,tr,Ql,Fl]),x=new Uint32Array(4),y=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,I=[],v=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1,b=null,w=null,R=null,F=null;this._outputColorSpace=ge;let L=0,Q=0,P=null,k=-1,G=null,W=new Qe,q=new Qe,rt=null,H=new St(0),$=0,Y=e.width,X=e.height,K=1,j=null,ut=null,ct=new Qe(0,0,Y,X),yt=new Qe(0,0,Y,X),Mt=!1,Et=new Ii,Xt=new ll,Ut=!1,Nt=!1,Gt=new re,ye=new N,Ce=new Qe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function $t(){return P===null?K:1}let z=i;function ve(D,V){return e.getContext(D,V)}let he,ce,It,Ot,bt,Yt,U,T,Z,lt,J,At,dt,nt,ot,ht,pt,O,st,at,gt,xt,_t;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){let V="webgl2";if(z=ve(V,D),z===null)throw ve(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(D){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),te("WebGLRenderer: "+D.message),D}function qt(){he=new PE(z),he.init(),gt=new CM(z,he),ce=new SE(z,he,t,gt),It=new IM(z,he),ce.reversedDepthBuffer&&u&&It.buffers.depth.setReversed(!0),w=z.createFramebuffer(),R=z.createFramebuffer(),F=z.createFramebuffer(),Ot=new kE(z),bt=new sM,Yt=new xM(z,he,It,bt,ce,gt,Ot),U=new UE(M),T=new GC(z),xt=new ME(z,T),Z=new OE(z,T,Ot,xt),lt=new HE(z,Z,T,xt,Ot),O=new zE(z,ce,Yt),ot=new wE(bt),J=new iM(M,U,he,ce,xt,ot),At=new vM(M,bt),dt=new oM,nt=new uM(he),pt=new vE(M,U,It,lt,d,c),ht=new mM(M,lt,ce),_t=new MM(z,Ot,ce,It),st=new BE(z,he,Ot),at=new GE(z,he,Ot),Ot.programs=J.programs,M.capabilities=ce,M.extensions=he,M.properties=bt,M.renderLists=dt,M.shadowMap=ht,M.state=It,M.info=Ot}m!==ie&&(B=new KE(m,e.width,e.height,a,s,r));let ft=new yu(M,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let D=he.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=he.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(D){D===void 0||D===K||(K=D,this.setSize(Y,X,!1))},this.getSize=function(D){return D.set(Y,X)},this.setSize=function(D,V,it=!0){if(ft.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=D,X=V,e.width=Math.floor(D*K),e.height=Math.floor(V*K),it===!0&&(e.style.width=D+"px",e.style.height=V+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,D,V)},this.getDrawingBufferSize=function(D){return D.set(Y*K,X*K).floor()},this.setDrawingBufferSize=function(D,V,it){Y=D,X=V,K=it,e.width=Math.floor(D*it),e.height=Math.floor(V*it),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,D,V)},this.setEffects=function(D){if(m===ie){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let V=0;V<D.length;V++)if(D[V].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(W)},this.getViewport=function(D){return D.copy(ct)},this.setViewport=function(D,V,it,et){D.isVector4?ct.set(D.x,D.y,D.z,D.w):ct.set(D,V,it,et),It.viewport(W.copy(ct).multiplyScalar($t()).round())},this.getScissor=function(D){return D.copy(yt)},this.setScissor=function(D,V,it,et){D.isVector4?yt.set(D.x,D.y,D.z,D.w):yt.set(D,V,it,et),It.scissor(q.copy(yt).multiplyScalar($t()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(D){It.setScissorTest(Mt=D)},this.setOpaqueSort=function(D){j=D},this.setTransparentSort=function(D){ut=D},this.getClearColor=function(D){return D.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(D=!0,V=!0,it=!0){let et=0;if(D){let tt=!1;if(P!==null){let Bt=P.texture.format;tt=g.has(Bt)}if(tt){let Bt=P.texture.type,zt=p.has(Bt),wt=pt.getClearColor(),Qt=pt.getClearAlpha(),Ct=wt.r,vt=wt.g,le=wt.b;zt?(x[0]=Ct,x[1]=vt,x[2]=le,x[3]=Qt,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=Ct,y[1]=vt,y[2]=le,y[3]=Qt,z.clearBufferiv(z.COLOR,0,y))}else et|=z.COLOR_BUFFER_BIT}V&&(et|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(et|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),b=D},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),B!==null&&B.dispose(),pt.dispose(),dt.dispose(),nt.dispose(),Yt.dispose(),bt.dispose(),U.dispose(),lt.dispose(),Z.dispose(),xt.dispose(),_t.dispose(),J.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",mc),ft.removeEventListener("sessionend",qo),Dn.stop()};function se(D){D.preventDefault(),ca("WebGLRenderer: Context Lost."),S=!0}function kt(){ca("WebGLRenderer: Context Restored."),S=!1;let D=Ot.autoReset,V=ht.enabled,it=ht.autoUpdate,et=ht.needsUpdate,tt=ht.type;qt(),Ot.autoReset=D,ht.enabled=V,ht.autoUpdate=it,ht.needsUpdate=et,ht.type=tt}function Tt(D){te("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){let V=D.target;V.removeEventListener("dispose",ae),He(V)}function He(D){Sn(D),bt.remove(D)}function Sn(D){let V=bt.get(D).programs;V!==void 0&&(V.forEach(function(it){J.releaseProgram(it)}),(D.isShaderMaterial||D.isNodeMaterial)&&J.releaseShaderCache(D))}this.renderBufferDirect=function(D,V,it,et,tt,Bt){V===null&&(V=Ee);let zt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,wt=$A(D,V,it,et,tt);It.setMaterial(et,zt);let Qt=it.index,Ct=1;if(et.wireframe===!0){if(Qt=Z.getWireframeAttribute(it),Qt===void 0)return;Ct=2}let vt=it.drawRange,le=it.attributes.position,Vt=vt.start*Ct,fe=(vt.start+vt.count)*Ct;Bt!==null&&(Vt=Math.max(Vt,Bt.start*Ct),fe=Math.min(fe,(Bt.start+Bt.count)*Ct)),Qt!==null?(Vt=Math.max(Vt,0),fe=Math.min(fe,Qt.count)):le!=null&&(Vt=Math.max(Vt,0),fe=Math.min(fe,le.count));let Pe=fe-Vt;if(Pe<0||Pe===1/0)return;xt.setup(tt,et,wt,it,Qt);let Te,we=st;if(Qt!==null&&(Te=T.get(Qt),we=at,we.setIndex(Te)),tt.isMesh)et.wireframe===!0?(It.setLineWidth(et.wireframeLinewidth*$t()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(tt.isLine){let Ze=et.linewidth;Ze===void 0&&(Ze=1),It.setLineWidth(Ze*$t()),tt.isLineSegments?we.setMode(z.LINES):tt.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else tt.isPoints?we.setMode(z.POINTS):tt.isSprite&&we.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(he.get("WEBGL_multi_draw"))we.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Ze=tt._multiDrawStarts,Wt=tt._multiDrawCounts,Cn=tt._multiDrawCount,Me=Qt?T.get(Qt).bytesPerElement:1,Ls=bt.get(et).currentProgram.getUniforms();for(let gn=0;gn<Cn;gn++)Ls.setValue(z,"_gl_DrawID",gn),we.render(Ze[gn]/Me,Wt[gn])}else if(tt.isInstancedMesh)we.renderInstances(Vt,Pe,tt.count);else if(it.isInstancedBufferGeometry){let Ze=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Wt=Math.min(it.instanceCount,Ze);we.renderInstances(Vt,Pe,Wt)}else we.render(Vt,Pe)};function os(D,V,it,et){b!==null&&D.isNodeMaterial&&b.setObject(et,D),Ut===!0&&ot.setState(D,it,!1),D.transparent===!0&&D.side===oe&&D.forceSinglePass===!1?(D.side=tn,D.needsUpdate=!0,Qn(D,V,et),D.side=bn,D.needsUpdate=!0,Qn(D,V,et),D.side=oe):Qn(D,V,et)}this.compile=function(D,V,it=null){it===null&&(it=D),b!==null&&b.renderStart(D,V,it),E=nt.get(it),E.init(V),v.push(E),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),D!==it&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights(),b!==null&&b.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,Ut=ot.init(this.clippingPlanes,Nt),Ut===!0&&ot.setGlobalState(this.clippingPlanes,V),b!==null&&ht.render(E.state.shadowsArray,it,V);let et=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Bt=tt.material;if(Bt)if(Array.isArray(Bt))for(let zt=0;zt<Bt.length;zt++){let wt=Bt[zt];os(wt,it,V,tt),et.add(wt)}else os(Bt,it,V,tt),et.add(Bt)}),E=v.pop(),b!==null&&b.renderEnd(),et},this.compileAsync=function(D,V,it=null){let et=this.compile(D,V,it);return new Promise(tt=>{function Bt(){if(et.forEach(function(zt){let Qt=bt.get(zt).currentProgram;(Qt===void 0||Qt.isReady())&&et.delete(zt)}),et.size===0){tt(D);return}setTimeout(Bt,10)}he.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Qs=null;function Wo(D){Qs&&Qs(D)}function mc(){Dn.stop()}function qo(){Dn.start()}let Dn=new Yp;Dn.setAnimationLoop(Wo),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(D){Qs=D,ft.setAnimationLoop(D),D===null?Dn.stop():Dn.start()},ft.addEventListener("sessionstart",mc),ft.addEventListener("sessionend",qo),this.render=function(D,V){if(V!==void 0&&V.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b!==null&&b.renderStart(D,V);let it=ft.enabled===!0&&ft.isPresenting===!0,et=B!==null&&(P===null||it)&&B.begin(M,P);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(V),V=ft.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,V,P),E=nt.get(D,v.length),E.init(V),E.state.textureUnits=Yt.getTextureUnits(),v.push(E),Gt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Xt.setFromArrayCamera(V):Et.setFromProjectionMatrix(Gt,On,V.reversedDepth),Nt=this.localClippingEnabled,Ut=ot.init(this.clippingPlanes,Nt),_=dt.get(D,I.length),_.init(),I.push(_),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=M.xr.getDepthSensingMesh();zt!==null&&_r(zt,V,-1/0,M.sortObjects)}_r(D,V,0,M.sortObjects),_.finish(),b!==null&&b.updateLights(E.state.lightsArray),M.sortObjects===!0&&_.sort(j,ut),Jt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Jt&&pt.addToRenderList(_,D),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&ot.beginShadows();let tt=E.state.shadowsArray;if(ht.render(tt,D,V),Ut===!0&&ot.endShadows(),(et&&B.hasRenderPass())===!1){let zt=_.opaque,wt=_.transmissive;if(E.setupLights(),V.isArrayCamera){let Qt=V.cameras;if(wt.length>0)for(let Ct=0,vt=Qt.length;Ct<vt;Ct++){let le=Qt[Ct];Jo(zt,wt,D,le)}Jt&&pt.render(D);for(let Ct=0,vt=Qt.length;Ct<vt;Ct++){let le=Qt[Ct];cn(_,D,le,le.viewport)}}else wt.length>0&&Jo(zt,wt,D,V),Jt&&pt.render(D),cn(_,D,V)}P!==null&&Q===0&&(Yt.updateMultisampleRenderTarget(P),Yt.updateRenderTargetMipmap(P)),et&&B.end(M),D.isScene===!0&&D.onAfterRender(M,D,V),xt.resetDefaultState(),k=-1,G=null,v.pop(),v.length>0?(E=v[v.length-1],Yt.setTextureUnits(E.state.textureUnits),Ut===!0&&ot.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,b!==null&&b.renderEnd()};function _r(D,V,it,et){if(D.visible===!1)return;if(D.layers.test(V.layers)){if(D.isGroup)it=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(V);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){let zt=V.isArrayCamera?Xt:Et;if(!D.frustumCulled||D.intersectsFrustum(zt)){et&&Ce.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Gt);let wt=lt.update(D),Qt=D.material;Qt.visible&&_.push(D,wt,Qt,it,Ce.z,null,V)}}else if(D.isMesh||D.isLine||D.isPoints){let zt=V.isArrayCamera?Xt:Et;if(!D.frustumCulled||D.intersectsFrustum(zt)){let wt=lt.update(D),Qt=D.material;if(et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ce.copy(D.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ce.copy(wt.boundingSphere.center)),Ce.applyMatrix4(D.matrixWorld).applyMatrix4(Gt)),Array.isArray(Qt)){let Ct=wt.groups;for(let vt=0,le=Ct.length;vt<le;vt++){let Vt=Ct[vt],fe=Qt[Vt.materialIndex];fe&&fe.visible&&_.push(D,wt,fe,it,Ce.z,Vt,V)}}else Qt.visible&&_.push(D,wt,Qt,it,Ce.z,null,V)}}}let Bt=D.children;for(let zt=0,wt=Bt.length;zt<wt;zt++)_r(Bt[zt],V,it,et)}function cn(D,V,it,et){let{opaque:tt,transmissive:Bt,transparent:zt}=D;E.setupLightsView(it),Ut===!0&&ot.setGlobalState(M.clippingPlanes,it),et&&It.viewport(W.copy(et)),tt.length>0&&Qi(tt,V,it),Bt.length>0&&Qi(Bt,V,it),zt.length>0&&Qi(zt,V,it),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Jo(D,V,it,et){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[et.id]===void 0){let Vt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[et.id]=new un(1,1,{generateMipmaps:!0,type:Vt?en:ie,minFilter:Le,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Bt=E.state.transmissionRenderTarget[et.id],zt=et.viewport||W;Bt.setSize(zt.z*M.transmissionResolutionScale,zt.w*M.transmissionResolutionScale);let wt=M.getRenderTarget(),Qt=M.getActiveCubeFace(),Ct=M.getActiveMipmapLevel();M.setRenderTarget(Bt),M.getClearColor(H),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Jt&&pt.render(it);let vt=M.toneMapping;M.toneMapping=Ci;let le=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),E.setupLightsView(et),Ut===!0&&ot.setGlobalState(M.clippingPlanes,et),Qi(D,it,et),Yt.updateMultisampleRenderTarget(Bt),Yt.updateRenderTargetMipmap(Bt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let fe=0,Pe=V.length;fe<Pe;fe++){let Te=V[fe],{object:we,geometry:Ze,material:Wt,group:Cn}=Te;if(Wt.side===oe&&we.layers.test(et.layers)){let Me=Wt.side;Wt.side=tn,Wt.needsUpdate=!0,Fi(we,it,et,Ze,Wt,Cn),Wt.side=Me,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Yt.updateMultisampleRenderTarget(Bt),Yt.updateRenderTargetMipmap(Bt))}M.setRenderTarget(wt,Qt,Ct),M.setClearColor(H,$),le!==void 0&&(et.viewport=le),M.toneMapping=vt}function Qi(D,V,it){let et=V.isScene===!0?V.overrideMaterial:null;for(let tt=0,Bt=D.length;tt<Bt;tt++){let zt=D[tt],{object:wt,geometry:Qt,group:Ct}=zt,vt=zt.material;vt.allowOverride===!0&&et!==null&&(vt=et),wt.layers.test(it.layers)&&Fi(wt,V,it,Qt,vt,Ct)}}function Fi(D,V,it,et,tt,Bt){b!==null&&tt.isNodeMaterial&&b.setObject(D,tt),D.onBeforeRender(M,V,it,et,tt,Bt),D.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(M,V,it,et,D,Bt),tt.transparent===!0&&tt.side===oe&&tt.forceSinglePass===!1?(tt.side=tn,tt.needsUpdate=!0,M.renderBufferDirect(it,V,et,tt,D,Bt),tt.side=bn,tt.needsUpdate=!0,M.renderBufferDirect(it,V,et,tt,D,Bt),tt.side=oe):M.renderBufferDirect(it,V,et,tt,D,Bt),D.onAfterRender(M,V,it,et,tt,Bt)}function Li(D){let V=0;for(let it of D)it.texture!==null&&V++;return V}function Qn(D,V,it){V.isScene!==!0&&(V=Ee);let et=bt.get(D),tt=E.state.lights,Bt=E.state.shadowsArray,zt=tt.state.version,wt=J.getParameters(D,tt.state,Bt,V,it,E.state.lightProbeGridArray),Qt=J.getProgramCacheKey(wt),Ct=et.programs;et.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?V.environment:null,et.fog=V.fog;let vt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;et.envMap=U.get(D.envMap||et.environment,vt),et.envMapRotation=et.environment!==null&&D.envMap===null?V.environmentRotation:D.envMapRotation,Ct===void 0&&(D.addEventListener("dispose",ae),Ct=new Map,et.programs=Ct,et.programVariants=new Map);let le=Ct.get(Qt);if(le!==void 0){if(et.currentProgram===le&&et.lightsStateVersion===zt)return Fs(D,wt),le}else wt.uniforms=J.getUniforms(D),b!==null&&D.isNodeMaterial&&b.build(D,it,wt),D.onBeforeCompile(wt,M),le=J.acquireProgram(wt,Qt),Ct.set(Qt,le),et.uniforms=wt.uniforms;let Vt=et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Vt.clippingPlanes=ot.uniform),Fs(D,wt),et.needsLights=Xo(D),et.lightsStateVersion=zt,et.needsLights&&(Vt.ambientLightColor.value=tt.state.ambient,Vt.sunLights.value=tt.state.sun,Vt.sunLightShadows.value=tt.state.sunShadow,Vt.directionalLights.value=tt.state.directional,Vt.directionalLightShadows.value=tt.state.directionalShadow,Vt.spotLights.value=tt.state.spot,Vt.spotLightShadows.value=tt.state.spotShadow,Vt.rectAreaLights.value=tt.state.rectArea,Vt.ltc_1.value=tt.state.rectAreaLTC1,Vt.ltc_2.value=tt.state.rectAreaLTC2,Vt.pointLights.value=tt.state.point,Vt.pointLightShadows.value=tt.state.pointShadow,Vt.hemisphereLights.value=tt.state.hemi,Vt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Vt.sunShadowCascade.value=tt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=tt.state.spotLightMatrix,Vt.spotLightMap.value=tt.state.spotLightMap,Vt.pointShadowMatrix.value=tt.state.pointShadowMatrix),et.numLightProbeGrids=Li(E.state.lightProbeGridArray),et.currentProgram=le,et.uniformsList=null,le}function Ic(D,V,it,et,tt){let Bt=bt.get(D),zt=Bt.currentProgram.id+","+et+","+tt,wt=Bt.programVariants.get(zt);return wt===void 0?(wt=Qn(D,V,it),Bt.programVariants.set(zt,wt)):(Bt.currentProgram=wt,Bt.uniformsList=null,Bt.outputColorSpace=et,Bt.toneMapping=tt),wt}function Er(D){if(D.uniformsList===null){let V=D.currentProgram.getUniforms();D.uniformsList=Co.seqWithValue(V.seq,D.uniforms)}return D.uniformsList}function Fs(D,V){let it=bt.get(D);it.outputColorSpace=V.outputColorSpace,it.batching=V.batching,it.batchingColor=V.batchingColor,it.instancing=V.instancing,it.instancingColor=V.instancingColor,it.instancingMorph=V.instancingMorph,it.skinning=V.skinning,it.morphTargets=V.morphTargets,it.morphNormals=V.morphNormals,it.morphColors=V.morphColors,it.morphTargetsCount=V.morphTargetsCount,it.numClippingPlanes=V.numClippingPlanes,it.numIntersection=V.numClipIntersection,it.vertexAlphas=V.vertexAlphas,it.vertexTangents=V.vertexTangents,it.toneMapping=V.toneMapping}function $A(D,V,it,et,tt){V.isScene!==!0&&(V=Ee),Yt.resetTextureUnits();let Bt=V.fog,zt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?V.environment:null,wt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:pe.workingColorSpace,Qt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Ct=U.get(et.envMap||zt,Qt),vt=et.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Vt=!!it.morphAttributes.position,fe=!!it.morphAttributes.normal,Pe=!!it.morphAttributes.color,Te=Ci;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=M.toneMapping);let we=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ze=we!==void 0?we.length:0,Wt=bt.get(et),Cn=E.state.lights;if(Ut===!0&&(Nt===!0||D!==G)){let Oe=D===G&&et.id===k;ot.setState(et,D,Oe)}let Me=!1,Ls=!1;et.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Cn.state.version||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Ct||et.fog===!0&&Wt.fog!==Bt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ot.numPlanes||Wt.numIntersection!==ot.numIntersection)||Wt.vertexAlphas!==vt||Wt.vertexTangents!==le||Wt.morphTargets!==Vt||Wt.morphNormals!==fe||Wt.morphColors!==Pe||Wt.morphTargetsCount!==Ze||Wt.numLightProbeGrids!==Li(E.state.lightProbeGridArray)?Me=!0:(Wt.outputColorSpace!==wt||Wt.toneMapping!==Te)&&(Ls=!0):(Me=!0,Wt.__version=et.version);let gn=Wt.currentProgram;(Me===!0||Ls===!0)&&(gn=Ls===!0?Ic(et,V,tt,wt,Te):Qn(et,V,tt),b&&et.isNodeMaterial&&b.onUpdateProgram(et,gn,Wt));let yc=!1,as=!1,Ns=!1,_e=gn.getUniforms(),ln=Wt.uniforms;if(It.useProgram(gn.program)&&(yc=!0,as=!0,Ns=!0),et.id!==k&&(k=et.id,as=!0),yc||G!==D){It.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),_e.setValue(z,"projectionMatrix",D.projectionMatrix),_e.setValue(z,"viewMatrix",D.matrixWorldInverse);let je=_e.map.cameraPosition;je!==void 0&&je.setValue(z,ye.setFromMatrixPosition(D.matrixWorld)),ce.logarithmicDepthBuffer&&_e.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&_e.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),G!==D&&(G=D,as=!0,Ns=!0)}if(Wt.needsLights&&(Cn.state.sunShadowMap.length>0&&_e.setValue(z,"sunShadowMap",Cn.state.sunShadowMap,Yt),Cn.state.directionalShadowMap.length>0&&_e.setValue(z,"directionalShadowMap",Cn.state.directionalShadowMap,Yt),Cn.state.spotShadowMap.length>0&&_e.setValue(z,"spotShadowMap",Cn.state.spotShadowMap,Yt),Cn.state.pointShadowMap.length>0&&_e.setValue(z,"pointShadowMap",Cn.state.pointShadowMap,Yt)),tt.isSkinnedMesh){_e.setOptional(z,tt,"bindMatrix"),_e.setOptional(z,tt,"bindMatrixInverse");let Oe=tt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(z,"boneTexture",Oe.boneTexture,Yt))}tt.isBatchedMesh&&(_e.setOptional(z,tt,"batchingTexture"),_e.setValue(z,"batchingTexture",tt._matricesTexture,Yt),_e.setOptional(z,tt,"batchingIdTexture"),_e.setValue(z,"batchingIdTexture",tt._indirectTexture,Yt),_e.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&_e.setValue(z,"batchingColorTexture",tt._colorsTexture,Yt));let Xn=it.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&O.update(tt,it,gn),(as||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,_e.setValue(z,"receiveShadow",tt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=SM()),as){if(_e.setValue(z,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&xc(ln,Ns),Bt&&et.fog===!0&&At.refreshFogUniforms(ln,Bt),At.refreshMaterialUniforms(ln,et,K,X,E.state.transmissionRenderTarget[D.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Oe=C,je=0;for(let ui of E.state.lightProbeGridArray)ui.texture!==null&&(Oe.textures[je]=ui.texture,Oe.min[je]=ui.boundingBox.min,Oe.max[je]=ui.boundingBox.max,Oe.resolution[je]=ui.resolution,Oe.intensity[je]=ui.intensity,je++);for(let ui in Oe)Oe[ui].length=je;ln.probesSH.value=Oe.textures,ln.probesMin.value=Oe.min,ln.probesMax.value=Oe.max,ln.probesResolution.value=Oe.resolution,ln.probesIntensity.value=Oe.intensity}Co.upload(z,Er(Wt),ln,Yt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Co.upload(z,Er(Wt),ln,Yt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&_e.setValue(z,"center",tt.center),_e.setValue(z,"modelViewMatrix",tt.modelViewMatrix),_e.setValue(z,"normalMatrix",tt.normalMatrix),_e.setValue(z,"modelMatrix",tt.matrixWorld),et.uniformsGroups!==void 0){let Oe=et.uniformsGroups;for(let je=0,ui=Oe.length;je<ui;je++){let nd=Oe[je];_t.update(nd,gn),_t.bind(nd,gn)}}return gn}function xc(D,V){D.ambientLightColor.needsUpdate=V,D.sunLights.needsUpdate=V,D.sunLightShadows.needsUpdate=V,D.directionalLights.needsUpdate=V,D.directionalLightShadows.needsUpdate=V,D.pointLights.needsUpdate=V,D.pointLightShadows.needsUpdate=V,D.spotLights.needsUpdate=V,D.spotLightShadows.needsUpdate=V,D.rectAreaLights.needsUpdate=V,D.hemisphereLights.needsUpdate=V}function Xo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(D,V,it){let et=bt.get(D);et.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),bt.get(D.texture).__webglTexture=V,bt.get(D.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:it,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,V){let it=bt.get(D);it.__webglFramebuffer=V,it.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(D,V=0,it=0){P=D,L=V,Q=it;let et=null,tt=!1,Bt=!1;if(D){let wt=bt.get(D);if(wt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(z.FRAMEBUFFER,wt.__webglFramebuffer),W.copy(D.viewport),q.copy(D.scissor),rt=D.scissorTest,It.viewport(W),It.scissor(q),It.setScissorTest(rt),k=-1;return}else if(wt.__webglFramebuffer===void 0)Yt.setupRenderTarget(D);else if(wt.__hasExternalTextures)Yt.rebindTextures(D,bt.get(D.texture).__webglTexture,bt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let vt=D.depthTexture;if(wt.__boundDepthTexture!==vt){if(vt!==null&&bt.has(vt)&&(D.width!==vt.image.width||D.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(D)}}let Qt=D.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Bt=!0);let Ct=bt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ct[V])?et=Ct[V][it]:et=Ct[V],tt=!0):D.samples>0&&Yt.useMultisampledRTT(D)===!1?et=bt.get(D).__webglMultisampledFramebuffer:Array.isArray(Ct)?et=Ct[it]:et=Ct,W.copy(D.viewport),q.copy(D.scissor),rt=D.scissorTest}else W.copy(ct).multiplyScalar(K).round(),q.copy(yt).multiplyScalar(K).round(),rt=Mt;if(it!==0&&(et=w),It.bindFramebuffer(z.FRAMEBUFFER,et)&&It.drawBuffers(D,et),It.viewport(W),It.scissor(q),It.setScissorTest(rt),tt){let wt=bt.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,it)}else if(Bt){let wt=V;for(let Qt=0;Qt<D.textures.length;Qt++){let Ct=bt.get(D.textures[Qt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Qt,Ct.__webglTexture,it,wt)}}else if(D!==null&&it!==0){let wt=bt.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,it)}k=-1};function Cc(D){let V=bt.get(D);return(V.__readFormat!==D.format||V.__readType!==D.type)&&(V.__readFormat=D.format,V.__readType=D.type,V.__formatReadable=ce.textureFormatReadable(D.format),V.__typeReadable=ce.textureTypeReadable(D.type)),V}this.readRenderTargetPixels=function(D,V,it,et,tt,Bt,zt,wt=0){if(!(D&&D.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&zt!==void 0&&(Qt=Qt[zt]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt){let Ct=It.getBoundFramebuffer(z.READ_FRAMEBUFFER);It.bindFramebuffer(z.READ_FRAMEBUFFER,Qt);try{let vt=D.textures[wt],le=vt.format,Vt=vt.type;D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let fe=Cc(vt);if(fe.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=D.width-et&&it>=0&&it<=D.height-tt&&z.readPixels(V,it,et,tt,gt.convert(le),gt.convert(Vt),Bt)}finally{It.bindFramebuffer(z.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(D,V,it,et,tt,Bt,zt,wt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&zt!==void 0&&(Qt=Qt[zt]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt)if(V>=0&&V<=D.width-et&&it>=0&&it<=D.height-tt){let Ct=It.getBoundFramebuffer(z.READ_FRAMEBUFFER);It.bindFramebuffer(z.READ_FRAMEBUFFER,Qt);let vt=D.textures[wt],le=vt.format,Vt=vt.type;D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let fe=Cc(vt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.bufferData(z.PIXEL_PACK_BUFFER,Bt.byteLength,z.STREAM_READ),z.readPixels(V,it,et,tt,gt.convert(le),gt.convert(Vt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),It.bindFramebuffer(z.READ_FRAMEBUFFER,Ct);let Te=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xp(z,Te,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Pe),z.deleteSync(Te),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,V=null,it=0){let et=Math.pow(2,-it),tt=Math.floor(D.image.width*et),Bt=Math.floor(D.image.height*et),zt=V!==null?V.x:0,wt=V!==null?V.y:0;Yt.setTexture2D(D,0),It.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,it,0,0,zt,wt,tt,Bt),It.unbindTexture()},this.copyTextureToTexture=function(D,V,it=null,et=null,tt=0,Bt=0){let zt,wt,Qt,Ct,vt,le,Vt,fe,Pe,Te=D.isCompressedTexture?D.mipmaps[Bt]:D.image;if(it!==null)zt=it.max.x-it.min.x,wt=it.max.y-it.min.y,Qt=it.isBox3?it.max.z-it.min.z:1,Ct=it.min.x,vt=it.min.y,le=it.isBox3?it.min.z:0;else{let _e=Math.pow(2,-tt);zt=Math.floor(D.width*_e),wt=Math.floor(D.height*_e),D.isDataArrayTexture?Qt=Te.depth:D.isData3DTexture?Qt=Math.floor(Te.depth*_e):Qt=1,Ct=0,vt=0,le=0}et!==null?(Vt=et.x,fe=et.y,Pe=et.z):(Vt=0,fe=0,Pe=0);let we=gt.convert(V.format),Ze=gt.convert(V.type),Wt;V.isData3DTexture?(Yt.setTexture3D(V,0),Wt=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Yt.setTexture2DArray(V,0),Wt=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(V,0),Wt=z.TEXTURE_2D),It.activeTexture(z.TEXTURE0),It.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),It.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),It.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let Cn=It.getParameter(z.UNPACK_ROW_LENGTH),Me=It.getParameter(z.UNPACK_IMAGE_HEIGHT),Ls=It.getParameter(z.UNPACK_SKIP_PIXELS),gn=It.getParameter(z.UNPACK_SKIP_ROWS),yc=It.getParameter(z.UNPACK_SKIP_IMAGES);It.pixelStorei(z.UNPACK_ROW_LENGTH,Te.width),It.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te.height),It.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),It.pixelStorei(z.UNPACK_SKIP_ROWS,vt),It.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let as=D.isDataArrayTexture||D.isData3DTexture,Ns=V.isDataArrayTexture||V.isData3DTexture;if(D.isDepthTexture){let _e=bt.get(D),ln=bt.get(V),Xn=bt.get(_e.__renderTarget),Oe=bt.get(ln.__renderTarget);It.bindFramebuffer(z.READ_FRAMEBUFFER,Xn.__webglFramebuffer),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let je=0;je<Qt;je++)as&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,tt,le+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(V).__webglTexture,Bt,Pe+je)),z.blitFramebuffer(Ct,vt,Ct+zt,vt+wt,Vt,fe,Vt+zt,fe+wt,z.DEPTH_BUFFER_BIT,z.NEAREST);It.bindFramebuffer(z.READ_FRAMEBUFFER,null),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||bt.has(D)){let _e=bt.get(D),ln=bt.get(V);It.bindFramebuffer(z.READ_FRAMEBUFFER,R),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Xn=0;Xn<Qt;Xn++)as?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.__webglTexture,tt,le+Xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,tt),Ns?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,Bt,Pe+Xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,Bt),tt!==0?z.blitFramebuffer(Ct,vt,Ct+zt,vt+wt,Vt,fe,Vt+zt,fe+wt,z.COLOR_BUFFER_BIT,z.NEAREST):Ns?z.copyTexSubImage3D(Wt,Bt,Vt,fe,Pe+Xn,Ct,vt,zt,wt):z.copyTexSubImage2D(Wt,Bt,Vt,fe,Ct,vt,zt,wt);It.bindFramebuffer(z.READ_FRAMEBUFFER,null),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ns?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Wt,Bt,Vt,fe,Pe,zt,wt,Qt,we,Ze,Te.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,Bt,Vt,fe,Pe,Te.width,Te.height,Qt,we,Te.data):z.texSubImage3D(Wt,Bt,Vt,fe,Pe,zt,wt,Qt,we,Ze,Te):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Bt,Vt,fe,zt,wt,we,Ze,Te.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Bt,Vt,fe,Te.width,Te.height,we,Te.data):z.texSubImage2D(z.TEXTURE_2D,Bt,Vt,fe,zt,wt,we,Ze,Te);It.pixelStorei(z.UNPACK_ROW_LENGTH,Cn),It.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),It.pixelStorei(z.UNPACK_SKIP_PIXELS,Ls),It.pixelStorei(z.UNPACK_SKIP_ROWS,gn),It.pixelStorei(z.UNPACK_SKIP_IMAGES,yc),Bt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Wt),It.unbindTexture()},this.initRenderTarget=function(D){bt.get(D).__webglFramebuffer===void 0&&Yt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Yt.setTextureCube(D,0):D.isData3DTexture?Yt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Yt.setTexture2DArray(D,0):Yt.setTexture2D(D,0),It.unbindTexture()},this.resetState=function(){L=0,Q=0,P=null,It.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};import{windSpeed as wM}from"./road-profiles.js";var Eo=20,bM=`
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
    vec3 point=(fract(cell)-.5)*${Eo}.;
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
`,TM=`
  varying vec2 local;
  varying float opacity;
  void main(){
    float mask=1.-smoothstep(.04,1.,dot(local,local));
    gl_FragColor=vec4(.91,.96,1.,opacity*mask);
  }
`;function RM(n){let t=new qi;t.setAttribute("position",new mt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=n?3072:6144;let e=127,i=new Uint16Array(t.instanceCount*4);for(let o=0;o<i.length;o++)e=Math.imul(1664525,e)+1013904223>>>0,i[o]=e>>>16;t.setAttribute("seed",new Xe(i,4,!0));let s=new Re({uniforms:{offset:{value:new N},velocity:{value:new N},snow:{value:0},focal:{value:0},flutter:{value:0}},vertexShader:bM,fragmentShader:TM,transparent:!0,depthWrite:!1}),r=new Zt(t,s);return r.frustumCulled=!1,r.renderOrder=6,r}function i0(n,t){let e,i,s=0,r=new N,o=new N,a=new ee;return function(l,A,h,u,f){if(!l.weather||f){e&&(e.visible=!1),i=void 0;return}e||(e=RM(t),n.add(e)),e.visible=!0;let d=e.material.uniforms,m=l.time,g=m-i,p=l.weather===2,x=p?1.35:7.8,y=(l.wind||0)*wM(u),C=A.position,_=d.velocity.value;g>0&&g<=1?(s=(s+y*g)%Eo,o.subVectors(r,C).multiplyScalar(1/g),o.lengthSq()>2025&&o.set(0,0,0)):(g!==0||!r.equals(C))&&o.set(0,0,0),r.copy(C),i=m,_.copy(o),_.x+=y,_.y-=x,_.applyMatrix3(a.setFromMatrix4(A.matrixWorldInverse)),d.offset.value.set((s-C.x)%Eo,(-m*x-C.y)%Eo,-C.z%Eo).multiplyScalar(1/Eo),d.snow.value=+p,d.flutter.value=m*2.4%(2*Math.PI),d.focal.value=h*.5*A.projectionMatrix.elements[5]}}var vo=`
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
`;import{at as ka,angle as OM,direction as a0,shoulder as GM,stationAfter as kM}from"./race.js";import{at as QM,direction as FM,length as LM,roundabout as NM,section as r0,shoulder as UM,verge as o0}from"./race.js";import{spectatorZone as PM}from"./summit.js";var DM=[[-1,19822,19838],[-1,25660,25676],[-1,28424,28436],[-1,31694,31706],[1,35270,35286],[-1,41124,41136],[1,46974,46986],[-1,50324,50336],[-1,56924,56936],[1,57064,57078],[1,64444,64466]];function s0(n,t,e,i,s){let r=new Map;for(let[h,u,f]of DM){let d=[];for(let p=u-2;p<=f+2;p+=2){let x=t(p),y=h*e(p);d.push(n(p,0)+y*Math.cos(x),n(p,1)-y*Math.sin(x))}let m=d.slice(),g=d.slice();for(let p=0;p<4;p++){for(let x=2;x<d.length-2;x++)g[x]=(m[x-2]+2*m[x]+m[x+2])*.25;[m,g]=[g,m]}for(let p=u;p<=f;p+=2){let x=p-u+2;r.set(h*p,{x:m[x]-d[x],z:m[x+1]-d[x+1]})}}let o=-1,a,c,l,A;for(let h=6;h<s-5;h+=2){if(!(h%5)||!i(h)||r.has(h)||r.has(-h))continue;let u=h-h%5;u!==o&&(a=u===o+5?l:aA(n,u,0),c=u===o+5?A:aA(n,u,1),l=aA(n,u+5,0),A=aA(n,u+5,1),o=u);let f=(h-u)/5,d=-.5*f*(1-f),m=d*(a+f*(l-a)),g=d*(c+f*(A-c)),p=m*m+g*g;if(p<1e-4)continue;let x=p>.04?.2/Math.sqrt(p):1,y={x:m*x,z:g*x,street:!0};r.set(h,y),r.set(-h,y)}return r}function aA(n,t,e){return n(t-5,e)-2*n(t,e)+n(t+5,e)}var Mo=n=>o0[r0(n+1)+5]===1&&!PM(n)&&!NM(n)&&(n<512||n>=816),Mi=s0(QM,FM,UM,Mo,LM);function _u(n,t){return n>=16608&&n<17040&&n%12===0&&o0[r0(n)+(t>0?3:1)]<-12}import{corners as zM}from"./turn-guide.js";var za=new Map;for(let{start:n,end:t,side:e,hairpin:i}of zM){if(!i)continue;let s=e==="right"?1:-1,r=a0(n),o=0;for(let a=n+2;a<t&&o<3;a+=2){let c=a0(a);if(-s*OM(c-r)<.65+o*.74)continue;let l=-s*(GM(a)+(Mo(a)?1.28:.83)),A=Mi.get(-s*a),h=ka(a,0)+l*Math.cos(c)+(A?.x??0),u=ka(a,1)-l*Math.sin(c)+(A?.z??0),f=kM(a,-18),d=Math.atan2(ka(f,0)-h,ka(f,1)-u),m=a-a%160;za.has(m)||za.set(m,[]),za.get(m).push({s:a,x:h,y:ka(a),z:u,yaw:d,arrow:s}),o++}}function cA(n,t,e=!1){let i=e?3.34:.74,s=e?1.42:1.49;for(let o of e?[-.88,.88]:[0])n("bar",7765119,o,.56,0,.045,1.65,.045);n("box",15066846,0,s,0,i,.87,.09),n("box",1133977,0,s,.053,i-.08,.78,.036);let r=e?2:0;for(let o=-r;o<=r;o++)for(let a of[-1,1])n("box",16184553,o*.63,s+a*.151,.083,.434,.137,.026,0,0,-t*a*.84)}import{markingAt as ZS,pavementVertex as jS,scanOrigin as $S}from"./road-markings.js";import{carbonTyre as t2,raceTyre as e2}from"./bike-fit.js";function c0(n,t){t?(n[266838]=945,n[266840]=898,n[269396]=970,n[269398]=878,n[269400]=883,n[271956]=862,n[271958]=868,n[274396]=2110,n[274432]=1896,n[274514]=951,n[276956]=2159,n[276958]=2133,n[276992]=1822,n[276994]=1847,n[277074]=839,n[277076]=835,n[279554]=1821,n[279556]=1805,n[279566]=1645,n[279568]=1621,n[282114]=1785,n[282116]=1778,n[282124]=1634,n[282126]=1598,n[282128]=1602,n[284684]=1572,n[284686]=1583,n[287244]=1546,n[287246]=1467,n[289804]=1466,n[289806]=1451,n[315472]=819,n[318032]=807,n[318034]=824,n[325756]=1096,n[325836]=974,n[325838]=946,n[328316]=1115,n[328318]=1119,n[328394]=976,n[328396]=959,n[328398]=978,n[328422]=1121,n[330952]=977,n[330954]=947,n[330956]=982,n[330982]=1132,n[330984]=1168,n[333514]=962,n[336070]=994,n[336072]=948,n[338632]=972,n[343750]=993,n[346310]=1057,n[346312]=1002,n[346410]=1492,n[346412]=1462,n[348872]=1014,n[348970]=1453,n[348972]=1446,n[351474]=1361,n[351516]=1552,n[351518]=1546,n[353974]=1409,n[353984]=1259,n[354034]=1368,n[354036]=1351,n[354078]=1561,n[356534]=1460,n[356536]=1418,n[356544]=1290,n[356546]=1254,n[361652]=1486,n[361654]=1421,n[364214]=1445):(n[266839]=948,n[266840]=898,n[268118]=952,n[268119]=886,n[268120]=894,n[269398]=876,n[269399]=879,n[283404]=1620,n[284684]=1572,n[284685]=1585,n[327035]=1089,n[327036]=1080,n[328316]=1116,n[347591]=1007,n[348871]=1046,n[348872]=1012)}var Ha=[-3.7,0,3.7],HM=[0,-1,1,-2],VM=[-2,-1,0,1];function Eu(n,t,e,i){let s=t*3;function r(a,c,l,A,h,u,f){let d=A-n[a],m=h-n[a+2],g=n[c]-n[a],p=n[c+2]-n[a+2],x=n[l]-n[a],y=n[l+2]-n[a+2],C=g*y-p*x;if(Math.abs(C)<1e-8)return;let _=(d*y-m*x)/C,E=(g*m-p*d)/C;if(_>=-1e-6&&E>=-1e-6&&_+E<=1.000001){if(u&&i){let I=n[c+1]-n[a+1],v=n[l+1]-n[a+1];u.slopeX=(I*y-v*p)/C,u.slopeZ=(v*g-I*x)/C;let B=a/3*2,M=c/3*2,S=l/3*2;u.station=e+2*(f+_+(l>c?E:0)),u.x=5*((1-_-E)*i[B]+_*i[M]+E*i[S]),u.metres=5*((1-_-E)*i[B+1]+_*i[M+1]+E*i[S+1])}return n[a+1]+_*(n[c+1]-n[a+1])+E*(n[l+1]-n[a+1])}}let o=t===Ha.length?HM:VM;return(a,c,l,A)=>{let h=(a-e)/2;for(let u=0;u<o.length;u++){let f=h+o[u];if(!(f<0||(f+1)*s>=n.length))for(let d=0;d<t-1;d++){let m=f*s+3*d,g=m+s,p=r(m,g,g+3,c,l,A,f)??r(m,g+3,m+3,c,l,A,f);if(p!==void 0)return p}}}}import{railProximity as KM}from"./summit.js";function l0(n,t,e,i,s,r,o,a){let c=Ha.length*3,l=o>0?c-3:0,A=r>0?-2:2,h=2*Math.round(t/2)-A*2,u,f,d,m,g=1/0;for(let p=0;p<10;p++){let x=h+p*A,y=Math.max(0,Math.floor(x/160));d!==y&&(d=y,m=n.get(y)?.road.geometry.attributes.position.array);let C=(x-(y*160||-32))*(c/2)+l;if(!m||C<0||C>=m.length)continue;let _=m[C]-e.x,E=m[C+2]-e.z,I=(_*i+E*s)/r,v=o*(_*s-E*i)-.29-a*I;if(I>=1&&u<1){let B=f+(v-f)*(1-u)/(I-u);return Math.min(g,B)}I>0&&I<1&&(g=Math.min(g,v/I)),u=I,f=v}return g}function vu(n,t,e,i,s,r,o){let a=KM(t,r),c=.06+.3*a,l=l0(n,t,e,i,s,r,1,c),A=l0(n,t,e,i,s,r,-1,c),h=Math.abs(r)*(.22+.24*a),u=Math.max(-A,Math.min(l,o));return Math.max(Math.min(-h,o),Math.min(Math.max(h,o),u))}var YM={sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]};function A0(n,t,e){for(let[r,o]of Object.entries(YM)){let a=e&&o.length>4?o.filter((l,A)=>A%2===0||A===o.length-1):o,c=e?r==="sleeve"?10:6:12;n[r]=new Ks(a.map(([l,A])=>new Dt(A,l-.5)),c)}let i=n.arm.attributes.position,s=new Float32Array(i.count*3);for(let r=0;r<i.count;r++){let o=i.getY(r)+.5,a=.66+.4*Math.sin(Math.PI*(.12+.88*o));s.fill(a,r*3,r*3+3)}n.arm.setAttribute("color",new Ht(s,3)),t.arm=new be({vertexColors:!0})}import{at as h0,road as Bo,length as u0}from"./race.js";var Es=40,Bi=new Float32Array(u0/Es*4);for(let n=0;n<Bi.length;n+=4){let t=n/4*(Es/5)*3,e=Bo[t],i=e,s=Bo[t+1],r=s;for(let o=t+3;o<=t+Es/5*3;o+=3)e=Math.min(e,Bo[o]),i=Math.max(i,Bo[o]),s=Math.min(s,Bo[o+1]),r=Math.max(r,Bo[o+1]);Bi[n]=e,Bi[n+1]=s,Bi[n+2]=i,Bi[n+3]=r}function f0(n,t,e,i,s,r,o){let a=Math.floor(n/s)*s,c=Math.floor((a-320)/Es)*Es;for(let l=c;l<=a+320;l+=Es){let A=Math.max(0,Math.min(Bi.length-4,l/Es*4));if(t<Bi[A]-i||e<Bi[A+1]-i||t>Bi[A+2]+i||e>Bi[A+3]+i)continue;let h=Math.min(320,l-a+Es-s);for(let u=Math.max(-320,l-a);u<=h;u+=s){if(Math.abs(u)<r)continue;let f=n+u;if(o&&(f<0||f>u0))continue;let d=t-h0(f,0),m=e-h0(f,1);if(d*d+m*m<i*i)return!1}}return!0}function d0(n,t,e){return f0(n,t,e,7,5,15,!1)}function p0(n,t,e){return f0(n,t,e,11,10,20,!0)}function Mu(n,t){let e=(n-1)**2*6,i=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<n;r++)for(let o=1;o<n;o++){let a=r*n+o;i[s++]=a-n-1,i[s++]=a-1,i[s++]=a,i[s++]=a-n-1,i[s++]=a,i[s++]=a-n}return t&&i.set(t,e),i}var lA=128*28.06,AA=5900;function WM(n){let t=new Set;for(let e=0;e<=65e3;e+=500){let i=n(e,0),s=n(e,1),r=Math.ceil((i-AA)/lA-.5),o=Math.floor((i+AA)/lA-.5),a=Math.ceil((s-AA)/lA-.5),c=Math.floor((s+AA)/lA-.5);for(let l=a;l<=c;l++)for(let A=r;A<=o;A++)t.add(l*32+A)}return(e,i)=>t.has(i/128*32+e/128)}var qM=[3363633,7569482,9078900,11842474].map(n=>new St(n));function g0(n,t,e){let i=t?4:2,s=128/i+1,r=s*s,o=i/2,a=i*640,c=6*i*28.06,l=WM(e),A=new Ht(Mu(s),1),h=new Ht(new Int16Array(2*r),2),u=new Float32Array(r);function f(d,m){let g=new Lt,p=new Float32Array(r*3),x=new Float32Array(r*3),y=t?null:new Float32Array(r*2),C=t?null:new Float32Array(r*3),_=0;for(let I=0;I<=128;I+=i)for(let v=0;v<=128;v+=i){let B=(m+I)*640+(d+v)/2,M=n[B],S=n[B-o]-n[B+o],b=n[B-a]-n[B+a],w=n[B-a-o]-n[B+a+o],R=2*S+w-b,F=2*b+w-S,L=1/Math.sqrt(R*R+c*c+F*F);if(p[3*_]=R*L,p[3*_+1]=c*L,p[3*_+2]=F*L,u[_]=M,x[3*_]=(d+v)*28.06,x[3*_+1]=M,x[3*_+2]=(m+I)*28.06,!t){y[2*_]=(d+v-255.5)/2048,y[2*_+1]=1-(m+I+.5)/1024;let Q=qM[M>2520?3:M>2080?2:M>1660?1:0],P=Math.imul(B,2654435761),G=.74+.4*((Math.imul(P^P>>>16,2246822507)>>>0)/4294967296);C[3*_]=Q.r*G,C[3*_+1]=Q.g*G,C[3*_+2]=Q.b*G}_++}g.setAttribute("position",new Ht(x,3)),y&&g.setAttribute("uv",new Ht(y,2)),C&&g.setAttribute("color",new Ht(C,3));let E=l(d,m);return g.setIndex(E?A.clone():A),g.setAttribute("normal",new Ht(p,3)),E||g.setAttribute("ridgeDelta",h),{geometry:g,detailed:E}}return{cols:s,step:i,elevation:u,tile:f}}function Va(n,t,e){for(let i=0;i<e.length;i++){let{normal:s,constant:r}=e[i];if(s.x*n[s.x<0?t:t+3]+s.y*n[s.y<0?t+1:t+4]+s.z*n[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function cr(n,t,e=0,i=t.count){let s=n.attributes.position.array,r=n.attributes.ridgeDelta?.array,o=t.array,a=3*(i>3e3?128:48),c=new Float32Array(6*Math.ceil(i/a)),l=e+i;for(let A=e,h=0;A<l;A+=a,h+=6){let u=1/0,f=1/0,d=1/0,m=-1/0,g=-1/0,p=-1/0,x=Math.min(l,A+a);for(let y=A;y<x;y++){let C=o[y],_=C*3,E=s[_],I=s[_+1],v=s[_+2];u=Math.min(u,E),m=Math.max(m,E),d=Math.min(d,v),p=Math.max(p,v);let B=r?r[C*2]/16:0,M=r?r[C*2+1]/16:0;f=Math.min(f,I+Math.min(0,B,M)),g=Math.max(g,I+Math.max(0,B,M))}c[h]=u,c[h+1]=f,c[h+2]=d,c[h+3]=m,c[h+4]=g,c[h+5]=p}return function({planes:h}){let u=0,f=c.length;for(;u<f&&Va(c,u,h);)u+=6;for(;f>u+6&&Va(c,f-6,h);)f-=6;let d=Math.min(i,u/6*a);n.setIndex(t),n.setDrawRange(e+d,Math.min(i,f/6*a)-d)}}import{wheelRadius as Ka}from"./gearing.js";function m0(n,t){let e=n.steerLoad??n.bank*9.81,i=(n.steerLoad==null?t:0)+e/Math.max(12,n.v*n.v);return Math.max(-.36,Math.min(.36,Math.atan(i*1.02)))}var Si=new N(0,Ka,-.51),Bu=new N(0,.868,-.395).sub(Si).normalize();function I0(){let n=new Ie,t=new N,e=new Ie;function i(l,A=0,h=1){let u=Math.sin(l);n.setFromAxisAngle(Bu,Math.atan2(u*h,Bu.y*Math.cos(l)+Bu.z*A*u)),t.copy(Si).applyQuaternion(n).negate().add(Si)}function s(l){return l.applyQuaternion(n).add(t)}function r(l,A=0){return A>=1?l:l.premultiply(A>0?e.identity().slerp(n,1-A):n)}let o=new N,a={x:0,z:0,yaw:0,rearX:0,rearZ:0,pitch:0,lift:0};function c(l,A,h){if(n.y===0)return a.x=a.rearX=-h*l,a.z=Si.z,a.rearZ=-Si.z,a.pitch=a.yaw=0,a.lift=h*(1-A),a;o.set(1,0,0).applyQuaternion(n);let u=A*o.x-l*o.y,f=l*o.x+A*o.y,d=o.z,m=Ka-h,g=Ka*A,p=Math.sqrt(u*u+d*d),x=h*(A-1),y=g-m*p-h,C=Si.z+m*f*d/p,_=(y-x)/(C+Si.z),E=1/Math.sqrt(1+_*_),I=_*E,v=E*f-I*d,B=I*f+E*d,M=m*v/Math.sqrt(u*u+B*B);a.x=M*u-Ka*l,a.z=Si.z*E+g*I+M*B,a.yaw=Math.atan2(-B,u);let S=Math.sqrt(A*A+l*l*I*I),b=m*l*E/S;return a.rearX=b*A-Ka*l,a.rearZ=-Si.z*E+g*I+b*l*I,a.pitch=Math.atan(_),a.lift=h-g*E-Si.z*I+m*S,a}return{rotation:n,offset:t,turn:i,point:s,orient:r,contact:c}}function Ya(n,t,e,i){let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+i,n.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",i+`
#include <opaque_fragment>`)}}function JM(){let n=document.createElement("canvas");n.width=512,n.height=64;let t=n.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let i=new dn(n);return i.anisotropy=2,i}function x0(n,t,e){let i=JM();for(let s of[n.carbonFrame,n.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,c){r.call(this,a,c),a.uniforms.bikeInk={value:i};let l=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=l+`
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
    `)},Ya(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function So(n,t){let e=new Js;if(t)try{return await e.loadAsync("compact/"+n+".webp")}catch{console.warn("Loading original texture",n)}return e.loadAsync(n+".jpg")}function Su(n,t,e,i,s,r){let o=e+Number(r),a=n.attributes.position.count/(t*o),c=n.index.array,l=(i.length-1)*(e/s)*6,A=new c.constructor(c.length+a*l);A.set(c);let h=c.length;for(let u=0;u<a;u++)for(let f=1;f<i.length;f++){let d=(u*t+i[f-1])*o,m=(u*t+i[f])*o;for(let g=0;g<e;g+=s){let p=r?g+s:(g+s)%e;A.set(r?[d+g,d+p,m+g,m+g,d+p,m+p]:[d+g,m+g,m+p,m+p,d+p,d+g],h),h+=6}}n.setIndex(new Ht(A,1)),n.setDrawRange(0,c.length),n.userData.shadowStart=c.length,n.userData.shadowIndices=l}function C0(n){Su(n.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Su(n.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function hA(n,t,e,i){let s=n.geometry;Su(s,t,e,i,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,c;n.onBeforeShadow=()=>{c=s.drawRange.count,s.setDrawRange(o,Math.round(c/r)*a)},n.onAfterShadow=()=>s.setDrawRange(0,c)}import{spectatorZone as XM}from"./summit.js";function y0(n,t,e){let i=[],s=[],r=[],o=[],a=new St(11252149),c=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(y=>y.map(C=>new St(C))),l=new N;function A(y,C){return new N(C*(t(y)-.24),0,0).applyMatrix4(n(y))}function h(y,C,_,E,I,v,B){l.lerpVectors(y,C,_);let M=E/Math.hypot(C.z-y.z,C.x-y.x);i.push(l.x+(y.z-C.z)*M,l.y+I,l.z+(C.x-y.x)*M),s.push(v.r*B,v.g*B,v.b*B)}function u(y){let C=i.length/3-1;r.push(C-y-1,C-y,C,C-y-1,C,C-1)}let f=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(y,C,_){for(let E=0;E<=1;E++)for(let I=0;I<f.length;I++){let[v,B,M]=f[I];h(y,C,E,_*v,B,a,M),E&&I&&u(f.length)}}function m(y,C,_,E,I,v){let B=.65+.12*Math.sin(I);for(let M=0;M<3;M++)for(let S=0;S<=6;S++){let b=(M+S/6)/3,w=.19+b*1.62,R=Math.sin(b*27+I)+.45*Math.cos(b*48+I),F=.047*Math.sin(I*5)*(b-.5),L=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*R,.86+F,.88],[-.042+.013*R,1-B+.018*R+F,.81],[-.044+.013*R,.986-B+.018*R+F,.59]];for(let Q=0;Q<L.length;Q++){let[P,k,G]=L[Q];h(w<=1?y:C,w<=1?C:_,w<=1?w:w-1,E*P,k,v[E<0?M:2-M],G*(1-.09*R)),Q&&S&&u(L.length)}}}for(let y=-16;y<e;y+=4){if(y>=0&&!XM(y))continue;let C=r.length;for(let _ of[-1,1]){let E=Array.from({length:5},(B,M)=>A(y+M,_));for(let B=0;B<4;B++)d(E[B],E[B+1],_);let I=Math.sin(y*39.71+_*7.6)*43831,v=I-Math.floor(I);v<.135&&m(E[1],E[2],E[3],_,y,c[v<.085?0:v<.115?1:2])}o.push({s:y,first:C,end:r.length})}let g=new Lt;g.setAttribute("position",new mt(i,3)),g.setAttribute("color",new mt(s,3)),g.setIndex(r),g.computeVertexNormals();let p=new Zt(g,new Se({side:oe,vertexColors:!0,shininess:36,specular:3422267}));p.receiveShadow=!0,p.frustumCulled=!1;let x;return p.updateRange=y=>{let C=Math.floor(y/4)*4;if(C===x)return;x=C;let _=g.index.count,E=0;for(let I of o)Math.abs(I.s-C)<=48&&(_=Math.min(_,I.first),E=I.end);p.visible=E>_,g.setDrawRange(_,Math.max(0,E-_))},p}function _0(n,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],i=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[c,l,A,h]of e){let u=new St(h);for(let[f,[d,m]]of o.entries()){let g=i.length/3,p=f===7?g-7:g+1;i.push(l*d,c,A*m+85e-5*Math.sin(135*c+d*3)),s.push(u.r,u.g,u.b),g>=8&&r.push(g-8,g,p-8,p-8,g,p)}}let a=n.gelPacket=new Lt;a.setAttribute("position",new mt(i,3)),a.setAttribute("color",new mt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Se({vertexColors:!0,shininess:47,specular:5460057})}var lr=new An,wu=new Ie,bu=new Ie,E0=new Ie,wo=new N,ZM=[.55,.854,1.157],Tu=[.036,.044,.039];function v0(n,t,e,i){let s=t+ +(n.nextFeed?.drink===!1);for(let r=0;r<s;r++)Ru(i,r,0,e)}function Ru(n,t,e,i){let s=ZM[t];wu.setFromEuler(lr.set(n.pitch,n.twist,n.roll,"ZXY"));let r=Tu[t]+e*(.108-Tu[t]);return wo.set(.161*Math.sin(s),.17*n.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(wu),wo.x+=n.sway,wo.y+=1.063+n.lift,wo.z+=.166-n.shift,bu.copy(wu).multiply(E0.setFromEuler(lr.set(.08,s,-.06*(t-1),"XYZ"))),i&&Du(i,wo,0,0,r/.108),wo}function Du(n,t,e,i,s){bu.slerp(E0.setFromEuler(lr.set(1.42,0,0,"XYZ")),e),lr.setFromQuaternion(bu,"XYZ"),n("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*i),1-.77*i,lr.x,lr.y,lr.z)}function M0(n,t){return t+(1-t)*Tu[n]/.108}function B0(n,t){let e=new DataView(n),i=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),c=t(o,a);if(c==null)continue;let l=Math.floor(o/192)*1e3+Math.floor(a/192);i.has(l)||i.set(l,[]);let A=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,h=e.getUint8(s+6)/10,u=Math.min(.92,.13*h);i.get(l).push({s:r,x:o,z:a,y:c-u,height:h+u,width:e.getUint8(s+7)/10,turn:A*Math.PI,flip:A<.5?-1:1,kind:2+Math.floor(A*157)%2,light:.78+.28*(A*33%1)})}return i}async function S0(){try{let n=await fetch("gardens.bin");if(!n.ok)throw Error(n.status);let t=await n.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(n){return console.warn("Village trees unavailable",n),new ArrayBuffer(0)}}function w0(n,t,e){let i=[],s=[];for(let[l,A]of n)t.has(l)||(s.push([Math.floor(l/1e3),l%1e3,i.length*12,A.length*12]),i.push(...A));if(!i.length)return()=>{};let r=e(i),o=r.geometry,a=o.index,c=a.array.slice();return r.frustumCulled=!1,(l,A)=>{let h=0;for(let[u,f,d,m]of s)Math.abs(u-l)>2||Math.abs(f-A)>2||(a.array.set(c.subarray(d,d+m),h),h+=m);r.visible=h>0,o.setDrawRange(0,h),h&&(a.clearUpdateRanges(),a.addUpdateRange(0,h),a.needsUpdate=!0)}}function jM(n){let t=new Map;for(let e of new Uint32Array(n)){let i=e&4095,s=e>>>12&4095,r=(i>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function b0(){try{let n=await fetch("crests.bin");if(!n.ok)throw Error(n.status);return jM(await n.arrayBuffer())}catch(n){return console.warn("Using regional grid for crests",n),new Map}}function T0(n,t,e,i){let s=t.get((e>>7)+32*(i>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=n.attributes,c=Object.entries(a).map(([m,g])=>{let p=new g.array.constructor((r+s.length)*g.itemSize);return p.set(g.array),n.setAttribute(m,new Ht(p,g.itemSize)),[p,g.itemSize]});for(let m=0;m<s.length;m++){let g=s[m],p=g&127,x=g>>>12&127,y=p&1,C=(x&1)*((p>>1)+(x>>1)&1?-1:1),_=(p-y+(x-C)*65)/2,E=(p+y+(x+C)*65)/2,I=r+m;o[p+129*x]=I;for(let[B,M]of c)for(let S=0;S<M;S++){let b=(B[M*_+S]+B[M*E+S])*.5;B[M*I+S]=B instanceof Int16Array?Math.round(b):b}let v=(g>>24)*.25;a.position.array[I*3+1]+=v,a.ridgeDelta.array[I*2]-=v*16}let l=n.index.array,A=new Uint16Array(l.length+6*s.length),h=0;function u(m,g,p){A[h++]=m,A[h++]=g,A[h++]=p}function f(m,g){return o[m+g+64*(Math.floor(m/65)+Math.floor(g/65))]}function d(m,g,p,x,y,C){if(!x&&!y&&!C)return u(m,g,p);if(!x||C&&!y)return d(g,p,m,y,C,x);u(m,x,C||p),C?(u(x,g,y),u(y,p,C),u(x,y,C)):y?(u(x,g,y),u(x,y,p)):u(x,g,p)}for(let m=0;m<l.length;m+=3){let g=l[m],p=l[m+1],x=l[m+2];d(g,p,x,f(g,p),f(p,x),f(x,g))}if(h!==A.length)throw Error("Inconsistent crest edges");n.setIndex(new Ht(A,1))}import{wheelRadius as jf}from"./gearing.js";function an(n,t,e){let i=t*n.itemSize,s=e*n.itemSize,r=n.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(i,r.start),r.count=o-r.start}else{let o=n.instanceSpan??={start:0,count:0};o.start=i,o.count=s-i,n.updateRanges.push(o)}n.needsUpdate=!0}function Qu(n,t){n.instanceMatrix.count!==t&&(R0(n.instanceMatrix,t),R0(n.instanceColor,t))}function R0(n,t){let e=t*n.itemSize,i=new Float32Array(e);i.set(n.array.subarray(0,e)),n.array=i,n.count=t}import{wheelRadius as $M}from"./gearing.js";function tB(n,t,e){return Math.min(.5,Math.max(0,n*t*e/(2*Math.PI*$M)))}function D0(n,t=1){let i=new xi(.05,1,n?16:32).rotateY(Math.PI/2),s=new Xe(new Float32Array(128/t*3),3,!1,t).setUsage(ze);i.setAttribute("spokeParams",s);let r=new Re({transparent:!0,depthWrite:!1,side:oe,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Vi(i,r,128);o.instanceMatrix.setUsage(ze),o.frustumCulled=!1,o.count=0;let a,c=1/60;function l(u){o.count=0,a==null||u<a?c=1/60:u>a&&(c=u-a),a=u}function A(u,f,d){if(o.count%t===0){let m=o.count/t,g=d?24:20,p=Math.fround(tB(f,c,g));(s.getY(m)!==g||s.getZ(m)!==p)&&(s.setXYZ(m,d?.289:n?.317:.282,g,p),an(s,m,m+1))}o.setMatrixAt(o.count++,u)}function h(){o.visible=o.count>0,o.visible&&an(o.instanceMatrix,0,o.count)}return{mesh:o,reset:l,add:A,finish:h}}import{bikeHeading as eB}from"./handling.js";import{riderWindow as nB}from"./field-order.js";import{at as bo,direction as uA,shoulder as Q0,clamp as wi,angle as L0,rollBend as iB}from"./race.js";function Fu(n){return eB(n.crossSpeed,n.v,!!n.id)}var sB=60*Math.expm1(16/60);function N0(){let n,t=0;return function(i,s){if(n!==void 0){let r=i-n,o=Math.abs(r)>Math.PI?L0(r):r,a=s*sB,c=-Math.expm1(-a),l=a?c/a:1;t=wi(t*(1-c)-o*l,-.024,.024)}return n=i,i+t}}function U0(n,t,e){let i=wi(n,-.48,.48)+(t||0);return wi(Math.atan2(.54*Math.sin(i),e),-.085,.085)}var Yn=n=>{let t=wi(n,0,1);return t*t*(3-2*t)};function P0(){let n={offset:0,heading:0,curve:0,lean:0},t;return function(i,s,r,o){n.heading=i.finishHeading??Fu(i);let a=r?wi(n.heading,-.16,.16):0,c=r?0:1;if(t===void 0)n.offset=a,t=c;else{let l=1.1*o;n.offset+=wi(a-n.offset,-l,l),t+=wi(c-t,-4*o,4*o)}if(t>0){let l=Yn(t),A=iB(s,i.x,i.v,i.id);n.curve=l*A,n.lean=l*wi(Math.atan(A*i.v*i.v/9.81),-.48,.48)}else n.curve=n.lean=0;return n}}var To=1.35;function rB(n,t){let e=t>0?Math.min(4-To,t*.4):0;return Yn((n+To+e)/(To-1+.35*e))}function O0(){let n={},t,e=0;return function(s,r,o,a){if(a<.001)return t=void 0,e=0,0;let c=s.p;nB(s,r,-4,7,n);let l=0;for(let d=n.first;d<r.length;d++){let m=r[d];if(m.previous<n.back)break;if(m===c||m.finish)continue;let g=m.s-c.s;if(g<=-4||g>=7)continue;let p=Math.abs(m.x-c.x);if(p>=1.45)continue;let x=g<0?rB(g,m.v-c.v):Yn((7-g)/3.5);if(!x)continue;let y=Yn((1.45-p)/.76);if(l=Math.max(l,x*y),l===1)break}if(t===void 0||Math.abs(t-l)<1e-4&&Math.abs(e)<.001)return e=0,t=l,t*a;let A=l>t?8:3,h=Math.exp(-A*o),u=t-l,f=e+A*u;return t=wi(l+(u+o*f)*h,0,1),e=(e-A*o*f)*h,t*a}}function F0(n,t){return t<-.65||t>4?0:Yn((n+4.5)/2.5)*Yn((3-n)/2)*Yn((t+.18)/.7)*Yn((4-t)/1.35)}function G0(){let n=new N,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:c}=r,l=a.s,A=!t,h=0,u=0;for(let R of c){if(R===a||R.finish)continue;let F=R.s-l;if(F<-6||F>3)continue;let L=R.x-a.x;t<=0&&(h=Math.max(h,F0(F,-L))),t>=0&&(u=Math.max(u,F0(F,L)))}A&&(t=h-u>=a.x*.38?1:-1);let f=Math.max(0,Q0(l)-.68-t*a.x),d=Math.abs(L0(uA(l+5)-uA(l-5))),m=Math.max(t===1?u:h,Yn((2.6-f)/2.2),Yn((d-.21)/.72)),g=A?1:1-Math.exp(-o*(m>e?10:2.4));if(e+=(m-e)*g,r.rear)return 0;let p=Yn((1.05-s.aspect)/.65),x=2.75+p*1.28+.82*e,y=t*Math.min(f,2.68)*(1-.89*e),C=Math.sqrt(x*x-y*y),_=Math.max(0,l-C),E=uA(_),I=Q0(_)-.61,v=wi(a.x+y,-I,I),B=C-(l-_);s.position.set(bo(_,0)+v*Math.cos(E)+B*Math.sin(E),bo(_)+1.23+1.64*e,bo(_,1)-v*Math.sin(E)+B*Math.cos(E));let M=uA(l),S=.32*(1-p)*(1-e);n.set(bo(l,0)+a.x*Math.cos(M)-S*Math.sin(M),bo(l)+.91+.31*e,bo(l,1)-a.x*Math.sin(M)-S*Math.cos(M));let b=Math.hypot(s.position.x-n.x,s.position.z-n.z),w=Yn((2.85-b)/1.9);return s.position.y+=2.65*w,n.y-=.36*w,s.lookAt(n),t}}import{at as Lu,direction as oB,roadSlope as aB}from"./race.js";function Wa(n,t,e,i,s=Lu(e,0),r=Lu(e,1)){let o=oB(e);n[t]=s+i*Math.cos(o),n[t+1]=Lu(e),n[t+2]=r-i*Math.sin(o),n[t+3]=o}function qa(n,t,e,i,s=0,r=aB(i),o=0){n.position.fromArray(t,e),n.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),i<0&&n.translateZ(-i)}function k0(n,t,e,i){let s=n||-32,r=(n+160-s)/2+1,o=new Float64Array(r*17);function a(A){let h=(A-s)/2;return Number.isInteger(h)&&h>=0&&h<r?h*17:-1}function c(A){let h=a(A);if(h<0)return e(A);if(o[h+15])return t.fromArray(o,h);let u=e(A);return u.toArray(o,h),u}function l(A){let h=a(A);return h<0?i(A):o[h+16]||=i(A)}return{frame:c,edge:l}}import{at as Nu,direction as cB,roadSlope as lB,rollBend as AB}from"./race.js";import{advanceCranks as hB}from"./cycling-motion.js";import{wheelRadius as uB}from"./gearing.js";var vs=65040,fA=cB(65e3),Ar=24,dA=(Math.PI+fA)*Ar,z0=lB(65e3);function Uu(n,t,e=0,i=0,s=0){let r=fA-Math.min(t,dA)/Ar,o=Math.max(0,t-dA),a=Math.max(0,t-22),c=z0*(t-t*t/48)-.0014*a*a,l=z0*(1-t/24)-.0028*a;n.position.set(Nu(65e3,0)+Ar*(Math.cos(fA)-Math.cos(r))+e*Math.cos(r),Nu(65e3)+c,Nu(65e3,1)+Ar*(Math.sin(r)-Math.sin(fA))+o-e*Math.sin(r)),n.rotation.set(Math.atan(l),r+s,i,"YXZ"),n.updateMatrix()}function V0(n,t,e){let i=Math.min(1,Math.max(0,(t-(vs-8))/8));n.y+=(e-n.y-.18)*i*i*(3-2*i)}var H0=new WeakMap;function K0(n,t){let e=Math.max(0,t-n.finish);if(!n.finishSpeed||e>10)return null;let i=Math.min(5,n.finishSpeed),s=n.finishSpeed-i,r=Math.exp(-.65*e),o=i*e+s*(1-r)/.65,a=.51+uB,c=o-a,l=Ar-n.x,A=c+Math.min(dA,c*Ar/l)*n.x/Ar;if(A>31)return null;let h=H0.get(n);if((!h||h.age>e||h.finishTime!==n.finish)&&(h={...n,finish:void 0,finishStation:void 0,finishHeading:void 0,finishTime:n.finish,watts:0,attacking:!1,age:0,travel:0,entryBend:AB(n.finishStation,n.x,n.finishSpeed,n.id)},H0.set(n,h)),h.age===e&&h.coastBend!=null)return h;h.s=c<0?n.finishStation+(65e3-n.finishStation)*o/a:65e3+A,h.v=i+s*r;let u=Math.exp(-3*e);h.stand=(n.stand??0)*u,h.posture=(n.posture??0)*u,h.coastHeading=n.finishHeading*u;let f=Math.min(1,o/3),d=Math.max(0,Math.min(1,(dA+1.5-A)/3));h.coastBend=h.entryBend*(1-f)-f*d/l;let m=e-h.age;return m>0&&hB(h,m,0,h.coastBend,(o-h.travel)/m),h.age=e,h.travel=o,h}import{gears as Pu}from"./gearing.js";function Y0(){let n=-1;return(t,e,i,s,r,o)=>{let a=1/0,c=-1;for(let l of t){if(l===e||!r[l.id])continue;let A=(l.s-e.s)*i;if(A>3.3+(n===l.id?.4:0))continue;let h=l.x-e.x-s*.68,u=A+(o?o.bike[l.id]:.27*h*h)-(n===l.id?.62:0);u<a&&(a=u,c=l.id)}return n=c,c}}function W0(n,t,e,i,s){let r=n.carbonFrame,o=new Lt,a=Pu.map((g,p)=>n.driveChain.userData.select(p));a.push(n.driveChain);let c=r.attributes.position.count,l=c+Math.max(...a.map(g=>g.attributes.position.count)),A=["position","normal"];for(let g of[...A,"color"]){let p=new Float32Array(l*3);p.set(r.attributes[g].array),o.setAttribute(g,new Ht(p,3))}let h=o.attributes.color,u=new Uint8Array(l);u.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Ht(u,1));for(let g=c;g<l;g++)h.setXYZ(g,.37,.4,.45);let f=r.index.count,d=new Uint16Array(f+Math.max(...a.map(g=>g.index.count)));d.set(r.index.array),o.setIndex(new Ht(d,1)),o.userData.shadowIndices=f;let m=-1;o.userData.setGear=g=>{let p=Pu[g]?g:Pu.length;if(m===p)return;m=p;let x=a[p],y=i[p]??s;for(let C=0;C<A.length;C++){let _=A[C],E=o.attributes[_];E.array.set(y[C],e*3),E.array.set(x.attributes[_].array,c*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(l-e)*3),E.needsUpdate=!0}for(let C=0;C<x.index.count;C++)d[f+C]=c+x.index.array[C];o.index.clearUpdateRanges(),o.index.addUpdateRange(f,x.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,f+x.index.count)},o.userData.setGear(),n.rivalFrame=o,t.rivalFrame=Ja(t.carbonFrame)}function Ja(n){let t=n.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var q0=new Map;function ai(n){let t=q0.get(n);return t||(t=new St(n),q0.set(n,t)),t}function J0(n,t,e){let i=t*3;return n[i]===Math.fround(e.r)&&n[i+1]===Math.fround(e.g)&&n[i+2]===Math.fround(e.b)}function X0(n,t,e){let i=ai(e);n.instanceColor&&J0(n.instanceColor.array,t,i)||(n.setColorAt(t,i),an(n.instanceColor,t,t+1))}function Z0(n,t,e){if(n.meshPerAttribute===2){if(t&1)return;t>>=1}let i=ai(e);J0(n.array,t,i)||(n.setXYZ(t,i.r,i.g,i.b),an(n,t,t+1))}function Ou(n,t,e){n.array[t]!==e&&(n.setX(t,e),an(n,t,t+1))}import{kerbFlag as og,markingCoordinates as mB,markingShader as IB}from"./road-markings.js";import{unpack as xB}from"./packed.js";var fB=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],j0=new Map;for(let[n,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((i,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(i),a=r===1||r===7?3.3:5.6;for(let c=-2;c<=2;c++)j0.set(n-i+2*c,{row:r,offset:o,width:a,j:c})});function $0(n,t,e){let i=j0.get(t);i?n.push(.5+(e-i.offset)/i.width,1-(i.row+.5-i.j*.25)/8,Math.abs(i.j)===2?0:1):n.push(0,0,0)}var dB={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Ro={value:null};function tg(){if(Ro.value)return;let n=document.createElement("canvas");n.width=512,n.height=1024;let t=n.getContext("2d"),e=1729,i=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",fB.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],c=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((l,A)=>{t.save(),t.translate((A-(r.length-1)/2)*c,(i()-.5)*7),t.rotate((i()-.5)*.12);let h=dB[l==="\xC9"?"E":l].split(" ");for(let u=0;u<5;u++){t.lineWidth=u===0?12:3+i()*6,t.globalAlpha=u===0?.68:.39,t.strokeStyle=a;for(let f of h){t.beginPath();for(let d=0;d<f.length;d+=2){let m=(+f[d]-1)*c*.315+(i()-.5)*6,g=(+f[d+1]-1.5)*22+(i()-.5)*5;t.lineTo(m,g)}t.stroke()}l==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+i()*.65,t.fillRect(i()*512,i()*1024,i()*3+.4,i()*1.7+.5);let s=new dn(n);s.colorSpace=ge,s.anisotropy=2,Ro.value=s}var eg=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as Gu,direction as pB,section as gB,verge as ng}from"./race.js";var ig=[0,.208,.472,.697,1],Do=[-20,15,14],Ms=96,Bs=1024,ku=407,Ss=12;function sg(n,t,e){let i=gB(n),s=ng[i+(t>0?2:0)];if(n<460||n>=65e3||s<2)return;let r=(Math.imul(n+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(ng[i+5]===1&&o()>.3)return;let a=n+(o()-.5)*3.1,c=pB(a),l=t*(6.65+o()*7.5),A=Gu(a,0)+l*Math.cos(c),h=Gu(a,1)-l*Math.sin(c);if(!d0(a,A,h))return;let u=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),f=7.6+o()*10.5,d=f*((u<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:A,z:h,y:(e(A,h)??Gu(a))-.9,kind:u,height:f,width:d,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function rg(n,t=new Map){for(let e=0;e<n.length;e+=2403)t.set(n[e]*1e3+n[e+1],e+2);return(e,i)=>{let s=Math.floor(e/192),r=Math.floor(i/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,c=(i-r*192)/4;return o+=Math.floor(a)+49*Math.floor(c),a%=1,c%=1,((1-c)*((1-a)*n[o]+a*n[o+1])+c*((1-a)*n[o+49]+a*n[o+50]))/20}}var zu=`
attribute vec4 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV, aggregateShift;
varying vec4 wearPlace;
varying float paintMetres, markingStyle, edgeInset, kerb;
`,Hu=`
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
${mB}
kerb=step(${og}.,roadPlace.z);
markingStyle=roadPlace.z-kerb*${og}.;
edgeInset=roadPlace.x;
canopyUV=vec2(uv.x*5.,roadPlace.y)*vec2(1./${Ss}.,1./640.)+vec2(.5,0.);
`,Vu=IB+eg+`
varying vec2 canopyUV, aggregateShift;
varying vec4 wearPlace;
varying float paintMetres, markingStyle, edgeInset, kerb;
uniform sampler2D forestShade;
float roadLateral(){ return (canopyUV.x-.5)*${Ss}.; }
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;async function ag(){try{let n=new Uint8Array(await xB("canopy.bin")),t=Ms*Bs*ku/8;if(n.length<=t||(n.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:n.subarray(0,t),ground:n.subarray(t)}}catch(n){return console.warn("Roadside shade unavailable",n),null}}function cg(n,t){let e=t>=4*Bs?1:2,i=Ms*Bs/e,s=new Uint8Array(i*4),r=new Fe(s,Ms,Bs*4/e,Ve);r.wrapT=ke,r.generateMipmaps=!0,r.magFilter=ue,r.minFilter=Le,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(c,l){if(!n||Math.abs(l)>=Ss/2||c<1||c>=65e3)return 0;let A=Math.floor((l/Ss+.5)*Ms),h=Math.floor(c*Bs/160),u=0;for(let f=-4;f<=4;f+=2){let d=(h+f)*Ms+A;u+=n[d>>3]>>(d&7)&1}return u*.2*Math.min(1,Ss/2-Math.abs(l))},update(c){if(!(!n||c===a)){a=c;for(let l=c-1;l<=c+2;l++){let A=l&3;if(o[A]===l)continue;o[A]=l;let h=A*i;if(l<0||l>=ku)s.fill(0,h,h+i);else for(let u=0;u<Bs;u+=e){let f=(l*Bs+u)*Ms/8;for(let d=0;d<Ms/8;d++){let m=n[f++];for(let g=0;g<8;g++)s[h++]=(m>>g&1)*255}}r.needsUpdate=!0}}}}}var Ku=Ae.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function lg(n,t){n.uniforms.chalkMap=Ro,n.uniforms.forestShade={value:t},n.vertexShader=zu+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Hu+`vMapUv=(mapTransform*vec3(uv.x,roadPlace.w,1.)).xy;
`),n.fragmentShader=Vu+n.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+Ku)}import{at as Qo,direction as CB,roadSlope as yB}from"./race.js";function _B(n,t=new re){let e=CB(n),i=Math.cos(e),s=Math.sin(e),[r,o,a]=Do;return t.set(i,-s,r,Qo(n,0),0,yB(n),o,Qo(n),-s,-i,a,Qo(n,1),0,0,0,1).invert()}function Ag(n,t){let e=new re,i=new N,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:n},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(l,A){if(_B(l,e),r.leafCentre.value=l,r.leafStrength.value=A?.31:.89,!t)for(let h=0;h<9;h++){let u=(h-4)*4,f=l+u;if(f<0||f>65e3){s[h*2]=s[h*2+1]=0;continue}i.set(Qo(f,0),Qo(f),Qo(f,1)).applyMatrix4(e),s[h*2]=i.x,s[h*2+1]=i.y-u}}let a=new WeakSet;function c(l){if(a.has(l)||!l||!(l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial))return;a.add(l);let A=l.onBeforeCompile,h=l.customProgramCacheKey();l.customProgramCacheKey=()=>h+(t?"-leaf-fast":"-leaf"),l.onBeforeCompile=function(u,f){A.call(this,u,f),Object.assign(u.uniforms,r),u.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${Ss}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),u.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+u.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${Ku}
      `)}}return{attach:c,update:o}}import{spectatorZone as EB}from"./summit.js";var hg=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],Xa={value:null},Fo={value:0},ws={value:1};function ug(){if(Xa.value)return;let n=document.createElement("canvas");n.width=512,n.height=576;let t=n.getContext("2d"),e=93,i=()=>(e=Math.imul(e,16807)>>>0)/4294967296;hg.forEach(([s,r,o,a,c],l)=>{t.save(),t.translate(256*(l%2),192*Math.floor(l/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let A=0;A<256;A+=3)t.fillStyle="rgba(69,45,17,"+i()*.085+")",t.fillRect(A,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[A,h]of[s,r].entries()){let u=Math.min(63,210/h.length);t.textAlign="center",t.fillStyle=A===0?a:c,t.font="italic 900 "+(A?83:74)+"px Arial";for(let[f,d]of[...h].entries())t.save(),t.translate(128+u*(f-(h.length-1)/2),78+A*78+i()*7),t.rotate((i()-.5)*.16),t.fillText(d,0,0,u*.98),t.restore()}t.restore()}),Xa.value=new dn(n),Xa.value.colorSpace=ge}function fg(n,t,e,i,s){let{pos:r,uv:o,wind:a,colors:c,indices:l}=n,A=new N;for(let h=t;h<e;h+=4){let u=Math.floor(h/32),f=u%2?-1:1;if(h%32!==20||!EB(h)||h<14480||u%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(C=>Math.abs(h-C)));if(d<8||[100,200,300,500].some(C=>Math.abs(C-d)<6))continue;let m=i(h),g=(u*5+Math.floor(u/5))%hg.length,p=2.31+.14*Math.sin(u*37),x=.15*Math.sin(u*11),y=f*(s(h)+.81);for(let C of[!1,!0]){let _=r.length/3;for(let E=0;E<4;E++){let I=E%2,v=Math.floor(E/2),B=(I-.5)*(C?1.08:.043),M=C?(v-.5)*.65:-1.19+v*.93,S=B*Math.cos(x)-M*Math.sin(x);A.set(y+.84*S,p+M*Math.cos(x)+B*Math.sin(x),f*.54*S+(C?.025:0)).applyMatrix4(m),r.push(...A.toArray()),c.push(...C?[.93,.91,.86]:[.26,.15,.07]),a.push(C?2:3,h,0,0),o.push((g%2+.017+.966*I)/2,(2-Math.floor(g/2)+.018+.964*v)/3)}l.push(_,_+1,_+2,_+2,_+1,_+3)}}}import{spectatorZone as vB}from"./summit.js";var Wn={value:0},$i={value:0},pg=new $e({side:oe,vertexColors:!0});pg.onBeforeCompile=n=>{ug(),n.uniforms.signMap=Xa,n.uniforms.passing=Fo,n.uniforms.motion=ws,n.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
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
 `)};var MB=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],dg=[0,1,0,2,0,3,0,0,4,2,0,5,0];function BB(n){return MB[dg[n%dg.length]]}function gg(n,t,e,i,s){let r=[],o=[],a=[],c=[],l=[],A=new N;for(let u=t;u<e;u+=4){let f=Math.floor(u/32);if(!vB(u)||u%32!==4*((f*7+3)%5))continue;let d=f%2?1:-1,m=i(u),g=d*(s(u)+.48),p=new N(g,0,0).applyMatrix4(m),x=3.61+.43*Math.sin(f*43),y=BB(f),C=y[0],_=C?2:4,E=C?12:6,I=y[4]||[0,1/3,2/3,1];n.shape("bar",12764871,g,x/2,0,.021,x,.021);for(let v=0;v<3;v++){let B=new St(y[1+v]);for(let M=0;M<=E;M++)for(let S=0;S<=_;S++){let b=C?M/E:(v+M/E)/3,w=C?I[v]+(I[v+1]-I[v])*S/_:S/_,R=r.length/3;A.set(g+d*b*1.47,x-.04-.96*w-.25*b*b,.36*b+.09*Math.sin(9*b)*b).applyMatrix4(m),r.push(A.x,A.y,A.z),o.push(b,w),a.push(d,f%19,p.x,p.z),c.push(B.r,B.g,B.b),M&&S&&l.push(R-_-2,R-1,R,R-_-2,R,R-_-1)}}}if(fg({pos:r,uv:o,wind:a,colors:c,indices:l},t,e,i,s),!r.length)return;let h=new Lt;for(let[u,f,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",c,3]])h.setAttribute(u,new mt(f,d));h.setIndex(l),n.add(new Zt(h,pg))}var mg=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(n=>n.map(t=>t/900));function Ig(n){Object.assign(n.uniforms,{raceStation:Fo,cheersEnabled:ws,cheerTime:Wn}),n.vertexShader=`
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
  `)}function Cg(n){n.vertexColors=!0,n.onBeforeCompile=Ig,n.map.anisotropy=4;let t=new eo({depthPacking:Zh,map:n.map,alphaTest:n.alphaTest,side:oe});return t.onBeforeCompile=Ig,t}var Un=n=>{let t=Math.sin(n*128.51+2.3)*39471.35;return t-Math.floor(t)};function yg(n,t,e,i,s){let r=[],o=[],a=[],c=[],l=[],A=[],h=new N;function u(d,m,g,p,x,y){let C=r.length/3,_=mg[n],E=new St(16774893),I=_.length;for(let v=0;v<=2*I;v++){let B=v>>1,M=!(v%2),S=M?B===0?0:B===I?1:(_[B-1]+_[B])/2:_[B],b=d+8*(p?1-S:S),w=y*31+B,R=M?w-1:w,F=(Un(w)+Un(R))*.5,L=x?.022:.057,Q=x?-.095:.28+g*.66,P=(g?.24:0)+.1*F,k=i(b),G=s(b)+Q,W=6.28*Un(w+152);for(let q of[0,.37,1]){let rt=L*(M?.38:-(.52+F*.48)),H=m*rt*(q===0?.45:1);l.push(k.elements[0]*H,k.elements[2]*H),h.set(m*G,0,0).applyMatrix4(k),r.push(h.x,h.y+.68+P+2.12*q,h.z),a.push(S,q);let $=(g?.63:.96)*(M?.91:1)*(q===0?.43:1)*(.88+.16*Un(w+89));o.push(E.r*$,E.g*$,E.b*$),c.push(b,W,q===0?0:q===1?1.27:.75,6.28*Un(R+152))}}A.push({first:C,s:d,columns:2*I})}function f(){if(!A.length)return;let d=new Lt;for(let[x,y,C]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",c,4],["relief",l,2]])d.setAttribute(x,new mt(y,C));let m=new Ht(new Uint16Array(A.length*2*mg[n].length*12),1).setUsage(ze);d.setIndex(m);let g=new Zt(d,t);g.customDepthMaterial=e,g.frustumCulled=!0;let p;return g.updateCrowd=x=>{let y=Math.floor(x/8);if(p===y)return;if(p!==void 0&&!A.some(({s:E})=>Math.abs(E/8-p)<=5!=Math.abs(E/8-y)<=5)){p=y;return}p=y;let C=0,_=m.array;for(let{first:E,s:I,columns:v}of A){let B=Math.abs(I/8-y)<=5,M=B?v:8;for(let S=0;S<M;S++){let b=E+3*Math.round(S*v/M),w=E+3*Math.round((S+1)*v/M),R=B?1:2;for(let F=0;F<2;F+=R)_[C++]=b+F,_[C++]=w+F,_[C++]=w+F+R,_[C++]=b+F,_[C++]=w+F+R,_[C++]=b+F+R}}d.setDrawRange(0,C),m.clearUpdateRanges(),m.addUpdateRange(0,C),m.needsUpdate=!0},g}return{add:u,finish:f}}var xg=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function _g(n,t,e){let i=[],s=[],r=[],o=[],a=[],c=[],l=[],A=new N;function h(f,d){let m=f/8+d*113,g=c.length,p=3+Math.floor(Un(m)*3),x=xg.map((C,_)=>_);for(let C=x.length-1;C>0;C--){let _=Math.floor(Un(f*3+C)*(C+1));[x[C],x[_]]=[x[_],x[C]]}let y=.65+Un(m+159)*1.3;for(let C=0;C<p;C++){let _=x[(d<0?0:6)+C],[E,I,v,B]=xg[_],M=m*29+C,S=f+y+C*.78+(C>=2?1.32:0)+.11*Un(M),b=t(S),w=e(S),R=.89+.17*Un(M+99),F=R*(I-E)/(B-v),L=.42+.21*Un(M+9),Q=6.28*Un(M+88),P=d<0,k=i.length/3;for(let G=0;G<3;G++){let W=G*.5,q=(W-.5)*F;for(let rt=0;rt<3;rt++){let H=rt*.5,$=.07+d*q*L+(G===1?-.046:.042)-.037*H;A.set(d*(w+$),0,d*q*Math.sqrt(1-L*L)).applyMatrix4(b),i.push(A.x,A.y+.84+R*H,A.z),s.push((E+(I-E)*(P?1-W:W))/1254,1-(B-(B-v)*H)/1254);let Y=[.35,.92,1.03][rt]*(G===1?1:.85)*(.86+.14*Un(M+75));r.push(Y,Y*.96,Y*.91),o.push(0,0);let X=[1,7,8].includes(_);if(a.push(S,Q,H*(X?.23:1.05),Q+.4),G&&rt){let K=k+3*G+rt;c.push(K-4,K-1,K,K-4,K,K-3)}}}}l.push({s:f,first:g,end:c.length})}function u(){if(!l.length)return;let f=new Lt;for(let[g,p,x]of[["position",i,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])f.setAttribute(g,new mt(p,x));f.setIndex(c);let d=new Zt(f,n);d.customDepthMaterial=n.userData.cheerDepth;let m;return d.updateCrowd=g=>{let p=Math.floor(g/8)*8;if(m===p)return;m=p;let x=f.index.count,y=0;for(let C of l)Math.abs(C.s-p)<=64&&(x=Math.min(x,C.first),y=C.end);d.visible=y>x,f.setDrawRange(x,Math.max(0,y-x))},d}return{add:h,finish:u}}import{frontGrid as n2}from"./start-grid.js";function Eg(n,t){let e=n<2,i=n===2,s=1359+733*n,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],c=[],l=[],A=[],h=(I,v,B)=>new N(I,v,B),u=(I,v,B)=>h(Math.cos(I)*v,B,Math.sin(I)*v),f=h(0,0,0),d=0;function m(I,v,B,M,S=1,b=0){c.push(Math.round(f.x*b),Math.round(f.y*b),Math.round(f.z*b),d),o.push(I.x,I.y,I.z),l.push(v,1-B),a.push(M,M*S,M*(S===1?1.04:.85))}let g=i?.75:.5;function p(I,v,B,M,S){let b=v.clone().sub(I).normalize(),w=b.clone().cross(h(0,0,1)).normalize(),R=b.clone().cross(w);for(let F=0;F<=S;F++){let L=F/S*2*Math.PI,Q=w.clone().multiplyScalar(Math.cos(L)).addScaledVector(R,Math.sin(L)),P=(i?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),k=g+.011+.228*F/S,G=o.length/3;m(I.clone().addScaledVector(Q,B),k,.99,P*.71),m(v.clone().addScaledVector(Q,M),k,.52,P,1,.67),F&&A.push(G-2,G,G-1,G,G+1,G-1)}}let x=h(0,-.015,0),y=h(e?.012:.048,e?.975:.83,e?0:.014);p(x,y,i?.017:.024,.004,t?5:8);function C(I,v,B,M,S,b,w){let R=v.clone().sub(I).normalize(),F=u(M+Math.PI*.5,B,0).applyAxisAngle(R,S),L=b%2*.5+.008,Q=L+.484,P=b===2?.508:.008,k=P+.484,G=o.length/3,W=r()>.5;for(let[q,rt,H,$]of[[I,-1,k,.56],[I,1,k,.64],[v,-1,P,1],[v,1,P,1.14]])m(q.clone().addScaledVector(F,rt),W===(rt===1)?L:Q,H,w*$,e?1.04:.98,q===v?1:0);A.push(G,G+1,G+2,G+2,G+1,G+3)}let _=e?t?36:55:t?30:46;for(let I=0;I<_;I++){let v=(I+r()*.77)/_,B=I*2.39996+r()*.52,M=e?(n===0?.135:.265)+v*(n===0?.82:.69):.23+v*.55,S=x.clone().lerp(y,M/y.y),b=(.8+.29*r())*(e?.5*(1-.91*v):.54*Math.sqrt(1-(v-.34)**2*1.7)),w=e?.015+.08*r()+.07*v:.055+.2*r()+.064*v,R=S.clone().add(u(B,b,Math.min(1.014-M,w))),F=S.distanceTo(R);d=1+I*73%127,f.subVectors(S,R).multiplyScalar(.32),f.y=F*(e?.085:.14),f.multiplyScalar(127/.25);let L=1+.23*Math.sin(I*7.82+n),Q=(e?.43:.39)*F*(t?1.18:1)*L,P=e?0:i?1:2,k=(e?1.52:1.12)*(.58+.6*v)*(.84+r()*.4);I%(t?5:3)===0&&p(S,S.clone().lerp(R,.67),e?.006:.011,.002,t?3:4);let G=(r()-.5)*1.45;C(S,R,Q,B,G,P,k),(!t||I%3!==0)&&C(S,R,Q*.9,B,G+1.44,P,k*.9)}let E=new Lt;for(let[I,v,B]of[["position",o,3],["uv",l,2],["color",a,3]])E.setAttribute(I,new mt(v,B));return E.setAttribute("growth",new ua(c,4,!0)),E.setIndex(A),E.computeVertexNormals(),E.computeBoundingSphere(),e||(E.boundingSphere.radius=Math.max(E.boundingSphere.radius,.8)),E}function vg(n,t){let e=new $e({map:n,vertexColors:!0,side:oe,alphaTest:.245});return e.onBeforeCompile=i=>{i.vertexShader=`uniform float weather; attribute vec4 growth;
`+i.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vec3 radial = mat3(instanceMatrix)*vec3(position.x,.06,position.z);
      float sunlight = smoothstep(-.6,.93,dot(normalize(radial),normalize(vec3(-20.,15.,14.))));
      float sky = smoothstep(.05,.95,position.y);
      float direct = sunlight * (weather > .5 ? .42 : 1.);
      vColor.rgb *= vec3(.32,.38,.48) + vec3(.23,.23,.26)*sky
                      + vec3(1.26,1.11,.85)*direct;
      if (weather < 1.5 && (uv.x < .5 || uv.y > .5))
        vColor.rgb *= vec3(1.09 + sunlight*.27,1.,.84);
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function Mg(n){n.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function Bg(){let e=new Float32Array(131072);function i(o,a,c,l,A,h,u){let f=Math.abs(c);for(let d=0;d<=f;d++){let m=d/f,g=o+Math.sign(c)*d,p=a+l*m+A*4*m*(1-m),x=h*(1-.53*m),y=u*Math.sin(Math.PI*m)**.7;for(let C=Math.max(0,Math.floor(p-x*3));C<=Math.min(255,p+x*3);C++){let _=(C-p)/x;e[C*512+g]+=y*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[c,l,A,h,u,f]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])i(a,c+o*3,-o*l,A+o*6,h,u,f)}for(let o of[151,221,291])i(o,169,70,0,3,1.4,1.65),i(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),c=(e[o+512]||0)-(e[o-512]||0),l=127/Math.hypot(2,a,c);s[o*4]=128+a*l,s[o*4+1]=128+c*l,s[o*4+2]=128+2*l,s[o*4+3]=255}let r=new Fe(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Le,r.magFilter=ue,r.needsUpdate=!0,r}function Sg(n){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),i=s=>"#"+s.toString(16).padStart(6,"0");return n.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=i(r),e.fillRect(0,0,256,128),e.fillStyle=i(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let l of[64,192])e.save(),e.translate(l,67),e.rotate(Math.PI),e.fillStyle=i(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let l of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,l),e.lineTo(256,l),e.stroke(),e.fillStyle="#ffffff69";for(let A=0;A<256;A+=4)e.fillRect(A,l+1,2,1)}for(let l=0;l<256;l+=5)e.fillStyle="#ffffff0d",e.fillRect(l,0,1,128);let c=e.createLinearGradient(0,0,0,128);c.addColorStop(0,"#080d2544"),c.addColorStop(.17,"#00000000"),c.addColorStop(.48,"#ffffff14"),c.addColorStop(.8,"#11132516"),c.addColorStop(1,"#11132565"),e.fillStyle=c,e.fillRect(0,0,256,128),e.restore()}),t}var SB=new N(0,-1,0),wB=new Ie(1,0,0,0);function wg(n,t){return n.setFromUnitVectors(SB,t).multiply(wB)}function bg(n){let t=n?24:40,e=[],i=[],s=[];[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]].forEach(([a,c,l],A)=>{for(let h=0;h<=t;h++){let u=(h/t-.5)*Math.PI*2,f=e.length/3,d=Math.max(0,Math.cos(u)),m=Math.abs(u)<1.32?Math.cos(u*Math.PI/.88)**2:0,g=A===5?1:A===4?.36:0,p=m*(A===5||A===6?.006:A===4?.002:0),x=m*(.007*g+.0025*Math.max(0,1-Math.abs(a-.098)/.065)),y=.002*Math.cos(u*7.14)*Math.max(0,1-a/.18),C=-.012*Math.exp(-u*u*7)*Math.exp(-((a-.39)**2)*90),_=.004*Math.sin(53*a+Math.abs(u)*5)*Math.sin(a*6);e.push(Math.sin(u)*(c+x),a-p,(l+x)*Math.cos(u)+.027*Math.sin(a*6)+d*(y+C+_)),s.push(h/t,a/.52),A&&h&&i.push(f-t-2,f-t-1,f-1,f-1,f-t-1,f)}});let o=new Lt;return o.userData.segments=t,o.setAttribute("position",new mt(e,3)),o.setAttribute("uv",new mt(s,2)),o.setIndex(i),o.computeVertexNormals(),o}function Rg(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createImageData(512,256),s=i.data,r=n.image.data,o=493;for(let c=0;c<256;c++)for(let l=0;l<512;l++){let A=(c*512+l)*4;o=Math.imul(o,1664525)+1013904223|0;let h=((o>>>24)-128)/128,u=(r[A+1]-128)*.88+(r[A]-128)*.25-(255-r[A+2])*.55,d=Math.abs(l-256)>94&&Math.abs(l-256)<157&&(l+(c>>1&1))%3===0&&c%2===0,m=u+h*10+((l+c)%3===0?5:-2)-(d?35:0);s[A]=m>0?255:10,s[A+1]=m>0?253:16,s[A+2]=m>0?242:34,s[A+3]=Math.min(88,Math.abs(m))}e.putImageData(i,0,0);for(let c of[-1,1])for(let[l,A,h]of[[63,.42,45],[132,-.29,39],[153,-.19,56]]){e.save(),e.translate(256+c*99,l),e.rotate(c*A),e.scale(h,6);let u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,"#08132969"),u.addColorStop(.52,"#08132926"),u.addColorStop(1,"#08132900"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let c of[-1,1])e.beginPath(),e.moveTo(256+c*34,0),e.quadraticCurveTo(256+c*52,50,256+c*106,72),e.lineTo(256+c*106,255),a();for(let c of[151,221,291])e.beginPath(),e.moveTo(c,169),e.quadraticCurveTo(c+35,176,c+70,169),a();for(let c of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(c,185,64,46);e.shadowBlur=0;for(let c of[12,237,251])e.beginPath(),e.moveTo(0,c),e.lineTo(512,c),a();return t}var Tg=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function Dg(n,t,e,i,s){n.save(),n.fillStyle=e,n.textAlign="center",n.font="italic 900 17px Arial",n.fillText(Tg[t%Tg.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(n.fillStyle=r,n.translate(256,35),n.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;n.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){n.lineWidth=5,n.strokeStyle=r;for(let o of[-7,7])n.beginPath(),n.arc(o,0,8,0,2*Math.PI),n.stroke()}else n.beginPath(),n.moveTo(-21,8),n.lineTo(-6,-10),n.lineTo(1,-1),n.lineTo(9,-12),n.lineTo(21,8),n.lineTo(11,8),n.lineTo(7,0),n.lineTo(1,8),n.lineTo(-6,0),n.lineTo(-12,8),n.fill();n.restore(),n.save(),n.fillStyle=e,n.font="900 10px Arial",n.textAlign="center";for(let o of[-1,1]){let a=256+o*77;n.fillStyle=e,n.fillRect(a-13,64,26,2),t%4===3&&(n.fillStyle=s),n.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])n.fillStyle=i,n.fillRect(o-19,240,38,8),n.fillStyle="#ecf1f3",n.fillRect(o-16,242,32,3);n.restore()}function Qg(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+"-yarn",n.onBeforeCompile=(s,r)=>{e.call(n,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function Yu(n,t){let e=n.material,i=n.geometry.userData.bareBand,s=i?`int row=(gl_VertexID / ${i.sides}) % ${i.rows};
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
        float wrap=1.-abs(dot(worldN,vec3(-.69,.52,.49)));
        // Warm reflected light at the transition to shadow and cooler
        // reflected skylight over curved, upward-facing skin.
        vec3 skin=outgoingLight*(.70+.39*sky);
        skin+=diffuseColor.rgb*vec3(.15,.067,.043)*wrap*wrap*(1.-.6*wetSkin);
        skin+=vec3(.13,.15,.19)*rim*(.22+.78*sky)*(.57+.43*wetSkin);
        outgoingLight=mix(outgoingLight+vec3(.046,.054,.071)*rim*sky,skin,bare);
        #include <opaque_fragment>
      `)}}function pA(n,t,e,i){let s=new Lt,r=n*t,o=e*r,a=(n-1)*t*6,c=o>65535?Uint32Array:Uint16Array,l=new c(e*a),A=0;for(let y=0;y<e;y++)for(let C=1;C<n;C++){let _=y*r+C*t;for(let E=0;E<t;E++){let I=_+E,v=_+(E+1)%t;l[A++]=I-t,l[A++]=I,l[A++]=v,l[A++]=v,l[A++]=v-t,l[A++]=I-t}}s.setIndex(new Ht(l,1));for(let y of["position","normal","color"]){let C=new Ht(new Float32Array(o*3),3);s.setAttribute(y,C.setUsage(ze))}let{position:h,normal:u,color:f}=s.attributes,d=Array.from({length:e},()=>({})),m=0;function g(y,C,_){if(m===e)throw new RangeError("Limb capacity exceeded");let E=d[m],I=m++*r;return(E.skin!==y||E.kit!==C||E.side!==_)&&(i(f,I,y,C,_),E.skin=y,E.kit=C,E.side=_,an(f,I,I+r)),I}function p(){m=0}function x(){s.setDrawRange(0,m*a),m&&(an(h,0,m*r),an(u,0,m*r))}return{geometry:s,position:h,normal:u,next:g,reset:p,finish:x}}var Fg=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.82,30,27,.89],[2.835,32,29,1],[2.94,32,28,1],[3,24,22,.86]];function Lg(n,t){let e=n?7:12,i=n?Fg.filter((S,b)=>![2,4,6,9,10].includes(b)):Fg,{geometry:s,position:r,normal:o,next:a,reset:c,finish:l}=pA(i.length,e,t,B),A=new Zt(s,new Se({vertexColors:!0,shininess:22,specular:1446673}));A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,A.renderOrder=-4,n||hA(A,i.length,e,[0,1,3,5,7,8,11,13,14]);let h=Array.from({length:e},(S,b)=>{let w=b*Math.PI*2/e;return[Math.sin(w),Math.cos(w)]}),u=new Float64Array(i.length*e);for(let S=0;S<i.length;S++){let b=Math.max(0,1-2*Math.abs(i[S][0]-1.5));for(let w=0;w<e;w++)u[S*e+w]=Math.max(0,h[w][1])*b}let f=new N,d=new N,m=new N,g=new N,p=new N,x=new N,y=new N,C=new N,_=new N,E=new N,I=new N,v=ai(1053985);function B(S,b,w){let R=ai(w),F=0;for(let[L,,,Q]of i){let P=L>=2.835?v:R,k=Math.max(0,1-Math.abs(L-1.5)*1.6);for(let[,G]of h){let W=Math.max(0,-G)*k,q=u[F++],rt=Q*(1-.38*W-.12*Math.max(0,-G));S.setXYZ(b++,P.r*rt,P.g*rt*(1-.08*q),P.b*rt*(1-.1*q))}}}function M(S,b,w,R,F,L){let Q=a(F);Q||A.position.setFromMatrixPosition(S),f.subVectors(w,b).normalize(),d.subVectors(R,w);let P=d.length();d.normalize(),m.crossVectors(f,d);let k=Math.atan2(m.length(),f.dot(d));m.lengthSq()<1e-10&&(m.set(1,0,0),Math.abs(f.x)>.88&&m.set(0,1,0),m.addScaledVector(f,-m.dot(f))),m.normalize(),g.crossVectors(f,m);let G=Math.tan(k*.5),W=sn.clamp(.052*G,.018,.091),q=W/Math.max(G,1e-6);y.copy(w).addScaledVector(f,-W);for(let rt=0;rt<i.length;rt++){let[H,$,Y]=i[rt],X=k*Math.max(0,Math.min(H-1,1));p.copy(g).multiplyScalar(Math.cos(X)).addScaledVector(f,Math.sin(X)),H<=1?x.copy(y).addScaledVector(f,(H-1)*(.143-W)):H<2&&G<1e-6?x.copy(w).addScaledVector(f,2*(H-1.5)*W):H<2?x.copy(y).addScaledVector(p,q).addScaledVector(g,-q):x.copy(w).addScaledVector(d,W+(P-.013-W)*(H-2));let K=Y*.001*L,j=H>=1&&H<=2?Math.min(q*.85,K):K;for(let ut=0;ut<e;ut++){let[ct,yt]=h[ut],Mt=yt<0?j:K,Et=u[rt*e+ut];C.copy(x).addScaledVector(m,ct*$*.001*L).addScaledVector(p,yt*Mt+.004*Et*Et).applyMatrix4(S).sub(A.position);let Xt=Q+rt*e+ut;r.setXYZ(Xt,C.x,C.y,C.z)}}for(let rt=0;rt<i.length;rt++)for(let H=0;H<e;H++){let $=Q+rt*e+H;E.fromBufferAttribute(r,rt===i.length-1?$:$+e).sub(C.fromBufferAttribute(r,rt===0?$:$-e)),I.fromBufferAttribute(r,H===e-1?$+1-e:$+1).sub(C.fromBufferAttribute(r,H===0?$+e-1:$-1)),_.crossVectors(E,I).normalize(),o.setXYZ($,_.x,_.y,_.z)}}return{mesh:A,add:M,reset:c,finish:l}}var We={value:0},Ug={value:null};function Wu(n,t,e="#include <map_fragment>"){let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.onBeforeCompile=function(r,o){i.call(this,r,o),r.uniforms.weather=We,r.uniforms.environmentSky=Ug,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},n.customProgramCacheKey=()=>s+t}function Pg(n,t,e,i,s,r=!1,o){if(Ug.value=s,Wu(n,`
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
   float lane=roadLateral();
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
 }`,"#include <envmap_fragment>"),o){let c=n.onBeforeCompile;n.onBeforeCompile=function(l,A){c.call(this,l,A),l.uniforms.tyreMarks=o.texture,l.uniforms.trackFocus=o.focus,l.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+l.fragmentShader}}let a=[i.slate,i.paving];r||a.push(t,e);for(let c of a)Wu(c,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let c of[i.leaf0,i.grove,i.crown0].filter(Boolean))Wu(c,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function Og(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new $e({map:new dn(n),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function Gg(n){let t=new Ht(new Float32Array(1920),3).setUsage(ze),e=new Lt;e.setAttribute("position",t);let i=new Ht(new Uint8Array(t.count),1,!0).setUsage(ze);e.setAttribute("sprayStrength",i);let s=new jr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});s.onBeforeCompile=p=>{p.vertexShader=`attribute float sprayStrength; varying float mist;
`+p.vertexShader.replace("gl_PointSize = size;",`
        mist = sprayStrength;
        gl_PointSize = size * (.6 + .4 * mist);`),p.fragmentShader=`varying float mist;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=mist*(1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5)));
 #include <opaque_fragment>`)};let r=new da(e,s);r.frustumCulled=!1,n.add(r);let o=Float32Array.from({length:1024},(p,x)=>Math.abs(Math.sin(29.351*x)*2187.113)%1),a=new WeakMap,c=0,l=0,A=0,h=1,u=0,f=0;function d(p){if(c=0,f++,u=p.weather,!u)return;let x=u===2;s.size=x?.038:.021,s.opacity=x?.72:.44,l=p.time*3,A=p.p.s,h=p.rear?-1:1}function m(p,x,y){if(!u||c===t.count||p.v<1.5||p.finish)return;let C=h*(p.s-A);if(C<-.6||C>18)return;let _=x.elements,E=y?.rearX??0,I=(y?.rearZ??.51)+.04,v=_[12]+E*_[0]+I*_[8],B=_[13]+E*_[1]+I*_[9],M=_[14]+E*_[2]+I*_[10],S=p.id?25:100,b=Math.min(S,Math.floor(p.v*(p.id?2.6:10)),t.count-c),w=a.get(p);w||(w={data:new Float32Array(S*7),frame:-1},a.set(p,w));let R=w.frame===f-1&&w.weather===u&&l>=w.phase&&l-w.phase<1&&Math.abs(p.s-w.station)<14,F=w.data,L=Math.min(p.v,18),Q=Math.min(1.95,L*.19),P=Math.min(1,L/10),k=p.id*29;for(let G=0;G<b;G++){let W=(G*7+k)%1020,q=l+o[W],rt=Math.floor(q),H=(q-rt)/3,$=G*7;if(!R||G>=w.count||F[$]!==rt){let X=p.v-L*(.08+.38*o[W+1]),K=Q*(o[W+2]-.5),j=P*(1.7+o[W+3]*1.9),ut=H*p.v;F[$]=rt,F[$+1]=v+ut*_[8],F[$+2]=B+ut*_[9],F[$+3]=M+ut*_[10],F[$+4]=K*_[0]-X*_[8],F[$+5]=j-X*_[9],F[$+6]=K*_[2]-X*_[10]}t.setXYZ(c,F[$+1]+H*F[$+4],F[$+2]+H*(F[$+5]-4.905*H),F[$+3]+H*F[$+6]);let Y=1-3*H;i.array[c++]=255*Y*(2-Y)*(.5+.5*o[W+4])}w.frame=f,w.weather=u,w.phase=l,w.station=p.s,w.count=b}function g(){r.visible=c>0,e.setDrawRange(0,c),c&&(an(t,0,c),an(i,0,c))}return{reset:d,add:m,finish:g}}function bB(n,t,e){if(!t)return n.set(0,0,1);let i=t.elements,{x:s,y:r,z:o}=e;return n.set(.5*(i[0]*s+i[4]*r+i[8]*o),.5*(i[1]*s+i[5]*r+i[9]*o),-(i[3]*s+i[7]*r+i[11]*o))}var Ng=new WeakSet;function kg(n){zg(n,"rider","0.")}function qu(n){zg(n,"scenery",".8+.2*clamp((9.*gl_FragCoord.w-.075)/.925,0.,1.)")}function zg(n,t,e){if(n.transparent||Ng.has(n))return;Ng.add(n);let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-"+t+"-mask",n.onBeforeCompile=function(r,o){i.call(this,r,o),r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=${e};`)}}function Hg(n,t){if(t)return n.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,i={frame:{value:null},texel:{value:new Dt},speed:{value:0},flow:{value:new N},weather:We},s=new Re({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
 // Reject samples landing on a rider, including partially covered edges.
 vec3 scenery(vec2 uv,vec3 fallback){
  vec4 tap=texture2D(frame,uv);
  return mix(fallback,tap.rgb,smoothstep(.75,.8,tap.a));
 }
 vec3 glare(vec2 uv){vec3 v=texture2D(frame,uv).rgb;return max(v-.77,0.);}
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
 vec2 d=texel*3.;
 c+=.16*(glare(st+d)+glare(st-d)+glare(st+vec2(-d.x,d.y))+glare(st+vec2(d.x,-d.y)));
 c=(c-.43)*1.057+.43;
 c+=vec3(-.007,.007,.021)*(1.-c)+vec3(.024,.003,-.024)*c*float(weather<.5);
 c*=1.-.22*dot(r,r);
 gl_FragColor=vec4(c,1.);
 }`}),r=new Zt(new pn(2,2),s),o=new Wi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(c,l,A)=>{bB(i.flow.value,l,A);let{width:h,height:u}=n.domElement;(!e||e.image.width!==h||e.image.height!==u)&&(e?.dispose(),e=i.frame.value=new pa(h,u),e.magFilter=e.minFilter=ue,i.texel.value.set(1/h,1/u)),i.speed.value=a.matches?0:c,n.copyFramebufferToTexture(e),n.render(r,o)}}var Vg=n=>n?14:32,TB=n=>n?12:20;function Kg(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Yg(n,t){let e=new Uint8Array(160),i=Vg(t),s,r;function o(c,l){e[c-n+(l>0?1:0)]=1}function a(c,l,A,h,u){let f=c>0?1:0;for(let d=n;d<n+160;d+=2){let m=d-n+f;if(!e[m])continue;let g=(d-l)/2*A;if((g+A+3)*3>=h.length)continue;s??=new Float32Array(160*i*8),r??=new Float32Array(960);let p=1/0,x=1/0,y=1/0,C=-1/0,_=-1/0,E=-1/0,I=Kg(Math.imul(d+f+43,1655298541)),v=.5+.5*Math.sin(d*.52+c*1.8);for(let M=0;M<i;M++){let S=I()<.48?0:I()<.7?1:2,b=S?I():.43+.57*I(),w=I(),R=g+S,F=R+(b>w?1:A),L=R+A+1,Q=1-Math.max(b,w),P=Math.abs(b-w),k=Math.min(b,w),G=(m*i+M)*8;for(let H=0;H<3;H++)s[G+H]=h[3*R+H]*Q+h[3*F+H]*P+h[3*L+H]*k;let W=(S===0?.085+.065*b:.16+.12*v)*(.56+I()*.96),q=I()*Math.PI*2,rt=1.34*W;p=Math.min(p,s[G]-rt),C=Math.max(C,s[G]+rt),x=Math.min(x,s[G+1]-.095*W),_=Math.max(_,s[G+1]+1.09*W),y=Math.min(y,s[G+2]-1.03*W),E=Math.max(E,s[G+2]+1.03*W),s[G+3]=W,s[G+4]=Math.cos(q),s[G+5]=Math.sin(q),s[G+6]=(u[R*3+1]*Q+u[F*3+1]*P+u[L*3+1]*k)*(.76+.48*I()),s[G+7]=I()*.55+.26*v}let B=6*m;r[B]=p,r[B+1]=x,r[B+2]=y,r[B+3]=C,r[B+4]=_,r[B+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function Wg(n){let t=new qi,e=Kg(20975),i=[],s=[],r=[],o=n?7:13;for(let x=0;x<o;x++){let b=function(w,R){let F=E+(.1*w+.9*w*w)*v;for(let L of[-1,1])i.push(C*F-_*L*R,I*w,_*F+C*L*R),s.push(w,S*(L<0?.92:1.08))},y=x*2.39996,C=Math.cos(y),_=Math.sin(y),E=.49*Math.sqrt(e()),I=.54+.64*e(),v=.14+.39*e(),B=(n?.047:.035)*(.72+.55*e()),M=i.length/3,S=.69+.48*e();b(0,B),b(.55,B*.65),i.push(C*(E+v),I,_*(E+v)),s.push(1,S),r.push(M,M+1,M+2,M+2,M+1,M+3,M+2,M+3,M+4)}t.setIndex(r),t.setAttribute("position",new mt(i,3)),t.setAttribute("leaf",new mt(s,2));let a=TB(n),c=2*Vg(n)*8,l=new Xs(new Float32Array(c*(a/2+6)),8);l.setUsage(ze),t.setAttribute("root",new zn(l,4,0)),t.setAttribute("aspect",new zn(l,4,4));let A=new Re({uniforms:{weather:We,clock:Wn,wind:$i},side:oe,vertexShader:`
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
     }`}),h=new Zt(t,A);h.frustumCulled=!1;let u=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),f=c/2,d=-1,m,g=0;function p(x,y,C,_){let E=Math.floor(y/2),I=E!==d||m!==C;if(I){d=E,m=C;let B=E-(C?a/2:5),M=E+(C?5:a/2),S=g;g=0;for(let b=Math.max(0,B);b<=M;b++){let w=x.get(Math.floor(b/80)),R=w?.grassRows;if(R)for(let F=0;F<2;F++){let L=b%80*2+F,Q=L*f;if(!R[Q+3])continue;let P=u[g++];P.source=R,P.bounds=w.grassBounds,P.offset=Q,P.box=L*6}}for(let b=g;b<S;b++)u[b].source=u[b].bounds=null}for(let B=0;B<g;B++){let M=u[B],S=!_||!M.bounds||!Va(M.bounds,M.box,_.planes);M.visible!==S&&(M.visible=S,I=!0)}if(!I)return;let v=0;for(let B=0;B<g;B++){let{visible:M,source:S,offset:b}=u[B];if(M)for(let w=b;w<b+f;w++)l.array[v++]=S[w]}h.visible=v>0,t.instanceCount=v/8,v&&(l.clearUpdateRanges(),l.addUpdateRange(0,v),l.needsUpdate=!0)}return{mesh:h,update:p}}import{ringCentre as RB,ringInner as qg,ringOuter as Za}from"./road-markings.js";function Jg(n){let t=Math.min(1,Math.max(0,(Math.abs(n)-qg)/(Za-qg)));return t*t*(3-2*t)}function DB(n){let t=Array.from({length:8},()=>({index:NaN,x:0,y:0,age:0})),e=Math.fround;return i=>{let s=t[i&7];if(s.index!==i){let r=e(e(n(2*i)/5)*5),o=e(Math.sin(e(e(.021)*r)));s.index=i,s.x=.208*Math.sin(e(e(.127)*r)),s.y=e(e(r+e(1.6*Math.sin(e(e(.073)*r))))+e(3.4*o)),s.age=.72+.28*o}return s}}function Xg(n,t,e,i,s){let r=Math.floor(e*.5),o=e*.5-r,a=s(r),c=s(r+1),l=(t+a.x+o*(c.x-a.x))*32+127.5,A=(a.y+o*(c.y-a.y))*32-.5;i*=a.age+o*(c.age-a.age);let h=Math.floor(l),u=Math.floor(A),f=(h&255)*2,d=(h+1&255)*2,m=(u&2047)*512,g=(u+1&2047)*512,p=l-h,x=A-u;return((1-p)*gA(n,m+f,i)+p*gA(n,m+d,i))*(1-x)+((1-p)*gA(n,g+f,i)+p*gA(n,g+d,i))*x}function gA(n,t,e){return(n[t]*e-.42*n[t+1])/255}function Zg(){return{x:0,metres:0,station:void 0,lastOffset:0,slopeX:0,slopeZ:0,lastX:0,lastStation:0,lastMetres:0,lastHeight:0,residual:0,pulse:0}}function jg(n,t,e,i,s,r){let o=n.station??n.metres,a=(n.station??e)-RB,c=o-n.lastStation;n.lastStation=o;let l=n.lastOffset;n.lastOffset=a;let A=n.x-n.lastX,h=n.metres-n.lastMetres;if(n.lastX=n.x,n.lastMetres=n.metres,i)return n.lastHeight=Xg(t,n.x,o,Jg(a),r),n.residual=0,0;let u=Math.sqrt(A*A+h*h),f=n.residual+u,d=Math.floor(f*16+1e-7);if(!d)return n.residual=f,0;let m=Math.min(32,d),g=d>32?u/m:1/16,p=d>32?0:Math.max(0,f-m*g);n.residual=p;let x=16*s/u,y=m>1?Math.exp(-x*g):1,C=l>=Za&&a>=Za||l<=-Za&&a<=-Za,_=0;for(let E=m-1;E>=0;E--){let I=(p+E*g)/u,v=C?1:Jg(a+(l-a)*I),B=Xg(t,n.x-A*I,o-c*I,v,r);_=Math.max(_*y,Math.abs(B-n.lastHeight)-.045),n.lastHeight=B}return _&&p?_*Math.exp(-x*p):_}function $g(n,t){let e=Math.max(n,Math.min(1,t));return e<.001?0:e}function tm(n=t=>t){let t=DB(n),e=Zg(),i=Zg(),s;function r(){s=void 0,e.station=i.station=void 0,e.pulse=i.pulse=0}function o(a,c){let{s:l,v:A}=a.p,h=a.time-s;if(!c||c.length!==256*2048*2||!Number.isFinite(e.metres+i.metres))return r(),0;if(h===0)return Math.max(e.pulse,i.pulse);let u=!(h>0&&h<=.3)||Math.abs(e.metres-e.lastMetres)>8;s=a.time;let f=jg(e,c,l,u,h,t),d=jg(i,c,l,u,h,t),m=A<.5?0:Math.min(1,A/12)*(a.weather===2?.4:1),g=u||A<.5?0:Math.exp(-16*h);return e.pulse=$g(e.pulse*g,m*f),i.pulse=$g(i.pulse*g,m*.72*d),Math.max(e.pulse,i.pulse)}return{front:e,rear:i,update:o,reset:r}}import{halfWheelbase as QB}from"./bike-fit.js";function em(n,t,e,i,s,r,o){return e?.roadY(i,s,r,o)??n.get(t-1)?.roadY(i,s,r,o)??n.get(t+1)?.roadY(i,s,r,o)??e?.roadY(i-8,s,r,o)??e?.roadY(i+8,s,r,o)}function nm(n,t,e,i){i&&(i.front.metres=i.rear.metres=NaN);let s=Math.max(0,Math.floor(t/160)),r=e.get(s),o=2*Math.floor(t/2),{x:a,z:c}=n.position,l=Math.sin(n.rotation.y),A=Math.cos(n.rotation.y),h=n.rotation.x;for(let u=0;u<5;u++){let f=QB*Math.cos(h),d=f*l,m=f*A,g=em(e,s,r,o,a-d,c-m,i?.front),p=em(e,s,r,o,a+d,c+m,i?.rear);if(g==null||p==null)break;let x=Math.atan2(g-p,2*f);n.position.y=.5*(g+p);let y=Math.abs(x-h);if(h=x,y<5e-4)break}h!==n.rotation.x&&(n.rotation.x=h)}function Ju(n,t,e,i,s,r,o){let a=t.elements,c=s?Math.cos(s):1,l=s?Math.sin(s):0;if(n.set(.084*c,0,.235*l,e,0,1,0,.005,-.084*l,0,.235*c,i,0,0,0,1),n.premultiply(t),o&&Number.isFinite(o.metres)){let A=n.elements,{slopeX:h,slopeZ:u}=o,f=A[12]-a[12]-r*a[8],d=A[14]-a[14]-r*a[10],m=A[8]*h+A[10]*u,g=Math.abs(m-A[9]);if(A[13]=a[13]+r*a[9]+.005+f*h+d*u,A[1]=A[0]*h+A[2]*u,A[9]=m,g>.005){let p=Math.max(.35,.005/g);A[8]*=p,A[9]*=p,A[10]*=p}}return n}import{road as i2}from"./race.js";function im(n,t,e,i){let s=new Int16Array(2*n.length);function r(o,a){for(let c=0;c<o.length;c+=3){let l=o[c],A=o[c+1],h=o[c+2],u=l%t,f=Math.floor(l/t),d=A%t,m=Math.floor(A/t),g=h%t,p=Math.floor(h/t),x=(m-f)*(g-u)-(d-u)*(p-f);if(x===1)continue;let y=Math.min(u,d,g),C=Math.max(u,d,g),_=Math.min(f,m,p),E=Math.max(f,m,p);for(let I=_;I<=E;I++)for(let v=y;v<=C;v++){let B=(I-f)*(g-u)-(v-u)*(p-f),M=(m-f)*(v-u)-(d-u)*(I-f);if(B<0||M<0||B+M>x)continue;let S=I*t+v,b=n[l]+(B*(n[A]-n[l])+M*(n[h]-n[l]))/x;s[2*S+a]=Math.round((b-n[S])*16)}}}return e&&(r(e,0),r(i,1)),s}var Xu=2310,Zu=5500,ju=3850;function $u(n){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${n?3300:2080}.,${n?ju:Xu}.,d);
  float farWeight=smoothstep(4640.,${Zu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var sm=$u(!1);function rm(n,t){let e=new Set,i=(s,r)=>2048*r+s;for(let s=0;s<n.length;s+=3){let r=Math.floor(n[s]/t),o=Math.floor(n[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)e.add(i(a,c))}return(s,r)=>e.has(i(s,r))}function om(n,t,e,i,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let c=t[a],l=t[a+1],A=t[a+2],h=Math.min(c%e,l%e,A%e),u=Math.floor(Math.min(c,l,A)/e);if(Math.max(c%e,l%e,A%e)-h!==1||Math.floor(Math.max(c,l,A)/e)-u!==1||!(h+u&1)||!r(h+i,u+s))continue;let f=h+u*e,d=o[f];d===-1?o[f]=a:(t[d]=f,t[d+1]=f+e,t[d+2]=f+e+1,t[a]=f,t[a+1]=f+e+1,t[a+2]=f+1)}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){if(!(c+a&1)||r(i+c,s+a))continue;let l=6*(a*(e-1)+c),A=a*e+c;n[l+2]=A+1,n[l+3]=A+e}}var hr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let i=0;i<this.numTriangles;i++){let s=i+2,r=0,o=0,a=0,c=0,l=0,A=0;for(s&1?a=c=l=e:r=o=A=e;(s>>=1)>1;){let u=r+a>>1,f=o+c>>1;s&1?(a=r,c=o,r=l,o=A):(r=a,o=c,a=l,c=A),l=u,A=f}let h=i*4;this.coords[h+0]=r,this.coords[h+1]=o,this.coords[h+2]=a,this.coords[h+3]=c}}createTile(t){return new tf(t,this)}},tf=class{constructor(t,e){let i=e.gridSize;if(t.length!==i*i)throw new Error(`Expected terrain data of length ${i*i} (${i} x ${i}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:i,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let c=a*4,l=i[c+0],A=i[c+1],h=i[c+2],u=i[c+3],f=l+h>>1,d=A+u>>1,m=f+d-A,g=d+l-f,p=(r[A*s+l]+r[u*s+h])/2,x=d*s+f,y=Math.abs(p-r[x]);if(o[x]=Math.max(o[x],y),a<e){let C=(A+g>>1)*s+(l+m>>1),_=(u+g>>1)*s+(h+m>>1);o[x]=Math.max(o[x],o[C],o[_])}}}getMesh(t=0){let{gridSize:e,indices:i}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;i.fill(0);function c(f,d,m,g,p,x){let y=f+m>>1,C=d+g>>1;Math.abs(f-p)+Math.abs(d-x)>1&&s[C*e+y]>t?(c(p,x,f,d,y,C),c(m,g,p,x,y,C)):(i[d*e+f]=i[d*e+f]||++r,i[g*e+m]=i[g*e+m]||++r,i[x*e+p]=i[x*e+p]||++r,o++)}c(0,0,a,a,a,0),c(a,a,0,0,0,a);let l=new Uint16Array(r*2),A=new Uint32Array(o*3),h=0;function u(f,d,m,g,p,x){let y=f+m>>1,C=d+g>>1;if(Math.abs(f-p)+Math.abs(d-x)>1&&s[C*e+y]>t)u(p,x,f,d,y,C),u(m,g,p,x,y,C);else{let _=i[d*e+f]-1,E=i[g*e+m]-1,I=i[x*e+p]-1;l[2*_]=f,l[2*_+1]=d,l[2*E]=m,l[2*E+1]=g,l[2*I]=p,l[2*I+1]=x,A[h++]=_,A[h++]=E,A[h++]=I}}return u(0,0,a,a,a,0),u(a,a,0,0,0,a),{vertices:l,triangles:A}}};var ef=new Map;function am(n,t,e=t===65?55:90){ef.has(t)||ef.set(t,new hr(t));let i=ef.get(t).createTile(n);nf(i,e)&&i.update();let{vertices:s,triangles:r}=i.getMesh(e),o=[],a=A=>s[A*2]+t*s[A*2+1];function c(A,h){return A<t&&h<t||A>=t*(t-1)&&h>=t*(t-1)?Math.abs(A-h):A%t===h%t&&(A%t===0||A%t===t-1)?Math.abs(A-h)/t:0}function l(A,h,u){if(c(A,h)>1){let f=(A+h)/2;l(A,f,u),l(f,h,u)}else c(h,u)>1?l(h,u,A):c(u,A)>1?l(u,A,h):o.push(A,h,u)}for(let A=0;A<r.length;A+=3)l(a(r[A]),a(r[A+1]),a(r[A+2]));return new Uint16Array(o)}function nf(n,t=n.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:i}}=n,s=0;for(let c=1;c<e.length;c++)e[c]>e[s]&&(s=c);let r=-1,o=t*.6,a=i===65?4:2;for(let c=a;c<i-a;c++)for(let l=a;l<i-a;l++){let A=c*i+l,h=e[A];if(h<1500||h<e[A+1]||h<=e[A-1]||h<e[A+i]||h<=e[A-i])continue;let u=h-Math.max(e[A-a],e[A+a],e[A-i*a],e[A+i*a]);u>o&&(o=u,r=A)}return s>=i&&s<i*(i-1)&&s%i&&s%i!==i-1&&(n.errors[s]=1/0),r>=0&&(n.errors[r]=1/0),r>=0||n.errors[s]===1/0}import{cycleMetres as FB,grainAlong as LB,ringCentre as NB,ringInner as UB,ringOuter as PB,strokeMetres as OB}from"./road-markings.js";import{unpack as GB}from"./packed.js";var ur={value:null};async function cm(){if(ur.value)return;let n;try{if(n=new Uint8Array(await GB("pavement.pack")),n.length!==256*2048*2)throw Error("Incomplete road data")}catch{n=new Uint8Array([0,128])}let t=new Fe(n,n.length===2?1:256,n.length===2?1:2048,hn);t.wrapS=t.wrapT=ke,t.magFilter=ue,t.minFilter=Le,t.generateMipmaps=!0,t.needsUpdate=!0,ur.value=t}var lm=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function mA(n,t,e){return`
    float station=canopyUV.y*640.;
    float x=abs(${t}.x*5.);
    float circular=1.-smoothstep(${UB}.,${PB}.,abs(station-${NB}.));
    // Offset foreshortening at chase-camera angles. The broader grain
    // runs along the lane and stays filtered by the texture mip chain.
    float grain=texture2D(${n},${t}*vec2(.47,${LB})).r;
    float grainContrast=clamp(grain-.11,-.08,.095);
    // Slowly shift the aggregate and longitudinal cracks across the lane.
    // Tap a second scale for broken stone and flecks in the old paint.
    vec2 pavement=${t}+aggregateShift;
    vec3 scan=texture2D(${n},pavement,-.28).rgb;
    float stone=texture2D(${n},pavement.yx*1.73+.36,-.35).g;
    float grit=clamp((stone-.082)*3.3,-.17,.31);
    // Follow each lane centre while keeping the tyre spacing fixed.
    float track=abs(abs(.5*(x-edgeInset)+wearPlace.z)-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,wearPlace.xy).rg;
    float repair=wear.r*wearPlace.w*(1.-circular);
    float basin=wear.g+.091*polish-.16*repair+.10*grit;
    float waterFilm=step(.5,weather)*smoothstep(.56,.78,basin);
    vec3 pavementColor=scan*(1.11+3.1*grainContrast+grit*1.26-.24*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    // Exposed aggregate in the wheel tracks and loose fines at the verge.
    float fines=smoothstep(2.92,3.76,3.7-edgeInset+.42*(wear.g-.5)+.32*grit)*(1.-circular);
    pavementColor*=vec3(.97,.99,1.03)*(1.+.48*(wear.g-.5));
    pavementColor+=vec3(.011,.013,.016)*polish*(1.-repair);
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
        centre*=paintCoverage(paintMetres,py,${FB}./strokes,${OB}.);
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
      pavementColor*=1.-kerb*(.67*shade+.62*seal);
      waterFilm=max(waterFilm,step(.5,weather)*kerb*channel*(.58+.34*wear.g));
    }
    ${e}=pavementColor;
  `}import{places as kB,at as Lo,roadXZ as zB,direction as HB,section as VB,verge as sf,shoulder as Am}from"./race.js";var IA=new Map;for(let n of Object.values(kB.homes))for(let[,t,e,,i,s,r]of n){let o=Math.cos(r),a=Math.sin(r),c={x:t,z:e,w:i/2,d:s/2,c:o,s:a},l=Math.abs(o)*i/2+Math.abs(a)*s/2+7,A=Math.abs(a)*i/2+Math.abs(o)*s/2+7;for(let h=Math.floor((t-l)/32);h<=Math.floor((t+l)/32);h++)for(let u=Math.floor((e-A)/32);u<=Math.floor((e+A)/32);u++){let f=h*65536+u;IA.has(f)||IA.set(f,[]),IA.get(f).push(c)}}function hm(n,t,e){let i=IA.get(Math.floor(n/32)*65536+Math.floor(t/32));if(!i)return!0;for(let s of i){let r=n-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),c=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+c*c<(e+.8)**2)return!1}return!0}var ja=new Map;for(let n=0;n<=65e3;n+=4){let t=Lo(n,0),e=Lo(n,1),i=Math.floor(t/16)*65536+Math.floor(e/16);ja.has(i)||ja.set(i,[]),ja.get(i).push(t,e,n)}function rf(n,t,e){if(!hm(n,t,e))return!1;let i=Math.floor(n/16),s=Math.floor(t/16);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++){let a=ja.get(r*65536+o);if(a)for(let c=0;c<a.length;c+=3){let l=n-a[c],A=t-a[c+1];if(l*l+A*A<(7+e)**2)return!1}}return!0}function um(n){let t=n.elements,e=t[12],i=t[14];if(!hm(e,i,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(i/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let c=ja.get(o*65536+a);if(c)for(let l=0;l<c.length;l+=3){let A=e-c[l],h=i-c[l+1];if(!(A*A+h*h>225))for(let u=c[l+2];u<c[l+2]+4&&u<65e3;u+=2){let f=e-Lo(u+2,0),d=i-Lo(u+2,1),m=A-f,g=h-d,p=Math.min(1,Math.max(0,(A*m+h*g)/Math.max(1e-9,m*m+g*g))),x=A-p*m,y=h-p*g,C=Math.hypot(x,y),_=Math.abs(x*t[0]+y*t[2])+Math.abs(x*t[4]+y*t[6])+Math.abs(x*t[8]+y*t[10]);if(C*C<=_+C*(Math.max(Am(u),Am(u+2))+.05))return!1;A=f,h=d}}}return!0}function fm(n,t,e,i){if(Lo(n)<1280)return;let s={};for(let r=n;r<Math.min(65e3,n+160);r+=8){let o=VB(r);if(sf[o+5]!==1)for(let a of[-1,1]){let c=o+(a>0?2:0);if(sf[c]>=2||sf[c+1]<15)continue;let l=Math.imul(r+a,2654435761)>>>0,A=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;if(A()>.61+.24*Math.sin(r*.073))continue;zB(r,s);let h=Lo(r),u=HB(r),f=Math.cos(u),d=Math.sin(u),m=12+A()*22,g=.56+A()**2*1.7,p=u+.25+A()*.42;for(let x=0;x<(e?4:7);x++){let y=x===0?g:g*(.12+.66*A()**2),C=a*(m-(x===0?0:A()*6)),_=x===0?0:(A()-.5)*11,E=s.x+f*C+d*_,I=s.z-d*C+f*_,v=t(E,I);if(v==null||v<h-.5||!rf(E,I,2.3*y))continue;let B=y*(.47+.55*A());i(E,v-B*.24,I,y*.81,B,y*(1.06+.49*A()),(A()-.5)*.52,p+A()*.41,a*(.1+.44*A()),A()>.5?14806001:12962754)}}}}var xA=`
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
`;function dm(n,t,e,i,s){let r=192/(i-1);function o(a,c){let l=t*192+a*r,A=e*192+c*r,h=s(l-r,A),u=s(l+r,A),f=s(l,A-r),d=s(l,A+r),m=h==null||u==null?0:h-u,g=f==null||d==null?0:f-d,p=1/Math.hypot(m,2*r,g);n.setXYZ(c*i+a,m*p,2*r*p,g*p)}for(let a=0;a<i;a++)o(a,0),o(a,i-1),a>0&&a<i-1&&(o(0,a),o(i-1,a))}var CA=`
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
}`;function of(n){let t,e,i,s=n.geometry.userData.shadowIndices;n.sunCount=0,n.onBeforeShadow=()=>{t=n.count,n.count=n.sunCount,s&&(e=n.geometry.drawRange.start,i=n.geometry.drawRange.count,n.geometry.setDrawRange(n.geometry.userData.shadowStart??0,s))},n.onAfterShadow=()=>{n.count=t,s&&n.geometry.setDrawRange(e,i)}}var bs=64;function pm(n,t,e,i){return n.length<bs||t===e||i*(t.s-e.s)<i*(n[bs-1].s-e.s)}function gm(n,t,e,i,s){let r=s?1:0,o=t===e?-1/0:i*(t.s-e.s),a=n.length;for(;a>r&&n[a-1]!==e&&i*(n[a-1].s-e.s)>o;)a<bs&&(n[a]=n[a-1]),a--;a<bs&&(n[a]=t)}function af(n){let t=n.count,e=n.instanceMatrix.array,i=n.instanceColor.array,s=e.slice(0,t*16),r=i.slice(0,t*3),o=n.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new re;return Array.from({length:t},(c,l)=>({sphere:o.boundingSphere.clone().applyMatrix4(a.fromArray(s,l*16)),original:s,colours:r,index:l}))}function mm(n,t,e){let i=new Vi(n,t,e);i.instanceColor=new Xe(new Float32Array(e*3),3),i.receiveShadow=!0,i.frustumCulled=!1;let s=[];return i.selectRocks=cf(i,s),i.setSections=r=>{s.length=0;for(let{scree:o}of r)o&&s.push(...o);i.visible=s.length>0,i.visible||i.selectRocks(null,null)},i}function cf(n,t){let e=t??af(n),i=n.instanceMatrix.array,s=n.instanceColor.array,r=t?new Array(n.instanceMatrix.count):e.slice(),o=new Int16Array(n.instanceMatrix.count);return of(n),n.instanceMatrix.setUsage(ze),n.instanceColor.setUsage(ze),(a,c)=>{let l=e.length,A=0,h=l;for(let m=0;m<l;m++)c&&c.intersectsSphere(e[m].sphere)?o[A++]=m:a.intersectsSphere(e[m].sphere)&&(o[--h]=m);n.sunCount=A,n.castShadow=A>0;let u=A+l-h,f=u,d=-1;for(let m=0;m<u;m++){let g=m<A?o[m]:o[l-1-(m-A)],p=e[g];if(r[m]===p)continue;r[m]=p;let{original:x,colours:y,index:C}=p;m<f&&(f=m),d=m;for(let _=0;_<16;_++)i[m*16+_]=x[C*16+_];for(let _=0;_<3;_++)s[m*3+_]=y[C*3+_]}t&&u<n.count&&r.fill(null,u,n.count),n.count=u,d>=f&&(an(n.instanceMatrix,f,d+1),an(n.instanceColor,f,d+1))}}function yA(n){return new Xs(new Float32Array(3510*n),n).setUsage(ze)}function _A(n,t){let e=new qi;e.setAttribute("position",new mt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[i,s,r]of t)e.setAttribute(i,new zn(n,s,r));return e}function EA(n,t){let{data:e,count:i}=t;n.instanceCount=i,i&&(e.clearUpdateRanges(),e.addUpdateRange(0,i*e.stride),e.needsUpdate=!0)}var fr=Array.from({length:17},(n,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),xm=new N,Cm=new N;function Im(n,t,e,i,s,r,o,a,c){let l=n.point(xm.set(e,i,s)),A=n.point(Cm.set(r,o,a));t(l.x,l.y,l.z,A.x,A.y,A.z,c)}function vA(n,t,e){let i=t.point(xm.set(0,.344+fr[0][0],-.51+fr[0][1]));for(let s=1;s<fr.length;s++){let[r,o]=fr[s],a=t.point(Cm.set(0,.344+r,-.51+o));n(i.x,i.y,i.z,a.x,a.y,a.z,.024),i.copy(a)}for(let s=1;s<fr.length;s++){let[r,o]=fr[s-1],[a,c]=fr[s];n(0,.344+r,.51+o,0,.344+a,.51+c,.024)}n(0,.344,.51,0,.32,.03,.021),n(0,.344,.51,0,.79,.13,.018),n(0,.32,.03,0,.98,.17,.026),n(0,.32,.03,0,.78,-.4,.034),n(0,.79,.13,0,.79,-.4,.024),n(0,.344,-.51,0,.94,-.37,.026),Im(t,n,0,.94,-.37,0,.95,-.51,.019),Im(t,n,-.21,.95,-.51,.21,.95,-.51,.022),n(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),n(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var ym=10,KB=new N(1,-1,1),YB=new St(1646634);function WB(){let n=yA(ym),t=new re,e=new re,i=new re,s,r,o=0,a=0,c=null,l=1;function A(m){o=0,t.copy(m.matrixWorldInverse)}function h(m,g,p,x,y){a=m,l=1-sn.smoothstep(x,9,15),s=ai(g),r=ai(p),c=y}function u(m,g,p,x,y,C,_,E){c?.segment(m,g,p,x,y,C,_);let I=e.elements,v=n.array,B=I[2]*m+I[6]*g+I[10]*p+I[14],M=I[2]*x+I[6]*y+I[10]*C+I[14];if(B>-.25||M>-.25||o>=n.count)return;let S=o++*ym;v[S++]=I[0]*m+I[4]*g+I[8]*p+I[12],v[S++]=I[1]*m+I[5]*g+I[9]*p+I[13],v[S++]=B,v[S++]=I[0]*x+I[4]*y+I[8]*C+I[12],v[S++]=I[1]*x+I[5]*y+I[9]*C+I[13],v[S++]=M;let b=E===!0?s:E===r?r:YB;v[S++]=_*l,v[S++]=b.r,v[S++]=b.g,v[S]=b.b}function f(m,g,p){c?.begin(m),i.makeRotationZ(-2*a).scale(KB),e.multiplyMatrices(t,m).multiply(i),vA(u,g,p)}function d(m,g,p,x=!1){u(m.x,m.y,m.z,g.x,g.y,g.z,p,x?r:!1)}return{reset:A,select:h,bike:f,limb:d,data:n,get count(){return o}}}function _m(n){let t=WB(),e=new Hi,i=new un(n?320:512,n?192:320),s=_A(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new Re({vertexShader:`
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
   }`}),o=new Zt(s,r);o.frustumCulled=!1,e.add(o);function a(l,A){A.aspect<1!=i.width<i.height&&i.setSize(i.height,i.width),EA(s,t);let h=l.getRenderTarget(),u=l.getClearAlpha();l.setRenderTarget(i),l.setClearAlpha(0),l.render(e,A),l.setRenderTarget(h),l.setClearAlpha(u)}function c(l){let A=l.onBeforeCompile;l.onBeforeCompile=function(h,u){A.call(this,h,u),h.uniforms.wetRiders={value:i.texture},h.vertexShader=`varying vec4 reflectionClip;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),h.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+h.fragmentShader}}return{batch:t,render:a,receive:c}}var lf=512,Af=16,Em=5;function qB(n){let t=new N(...n).normalize(),e=new N(t.z,0,-t.x).normalize(),i=t.clone().cross(e),s=new re().makeBasis(e,i,t).transpose(),r=yA(Em),o=new re,a=o.elements,c=0;function l(d,m,g){c=0;let p=Af/lf,x=y=>-p*Math.round((y.x*d+y.y*m+y.z*g)/p);s.setPosition(x(e),x(i),0)}function A(d,m,g,p,x,y,C){let _=r.array,E=c++*Em;_[E++]=a[0]*d+a[4]*m+a[8]*g+a[12],_[E++]=a[1]*d+a[5]*m+a[9]*g+a[13],_[E++]=a[0]*p+a[4]*x+a[8]*y+a[12],_[E++]=a[1]*p+a[5]*x+a[9]*y+a[13],_[E]=C}function h(d,m,g){A(d.x,d.y,d.z,m.x,m.y,m.z,g)}function u(d){o.multiplyMatrices(s,d)}function f(d,m,g){u(d),vA(A,m,g)}return{field:s,reset:l,data:r,begin:u,segment:A,bike:f,limb:h,get count(){return c}}}function vm(n){let t=qB(n),e=new un(lf,lf,{format:Ve,depthBuffer:!1}),i=new Hi,s=new Wi;i.background=new St(0);let r=_A(t.data,[["ends",4,0],["radius",1,4]]),o=new Re({depthWrite:!1,depthTest:!1,blending:ro,blendEquation:Rl,blendSrc:Ta,blendDst:Ta,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/Af},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Zt(r,o);a.frustumCulled=!1,i.add(a);function c(A){EA(r,t),A.setRenderTarget(e),A.render(i,s),A.setRenderTarget(null)}function l(A){let h=A.onBeforeCompile,u=A.customProgramCacheKey();A.customProgramCacheKey=()=>u+"-peloton",A.onBeforeCompile=function(f,d){h.call(this,f,d),f.uniforms.riderMap={value:e.texture},f.uniforms.sunField={value:t.field},f.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+f.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+Af+".+vec2(.5);"),f.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+f.fragmentShader}}return{batch:t,render:c,receive:l}}import{at as Mm,courseMetres as JB}from"./race.js";import{ringCentre as XB,scanOrigin as ZB}from"./road-markings.js";var MA={x:43313.4,z:16197.5,y:1607.4,r:9.8};function Bm(n,t,e,i,s){let{x:r,y:o,z:a,r:c}=MA,l=s?48:80,A=15.94,h=Math.atan2(Mm(16e3,1)-a,Mm(16e3,0)-r),u=JB(16e3),f=ZB(u/5);function d(g,p){let x=p===e,y=[],C=[],_=[],E=[],I=[];for(let M=0;M<l+Number(x);M++){let S=2*Math.PI*M/l-2*Math.PI,b=Math.cos(S),w=Math.sin(S),R=(u+(h-S)*A)/5;for(let F=0;F<g.length;F++){let[L,Q,P]=g[F],k=L*b,G=L*w;if(C.push(r+k,o+Q-G*.003,a+G),x?(_.push((L-A)/5,R),y.push(0,XB,-P/.45,R-f)):(_.push(k/5,G/5),E.push(P,P,P)),F&&M<l){let W=M*g.length+F,q=(x?M+1:(M+1)%l)*g.length+F;I.push(W-1,q-1,W,q-1,q,W)}}}let v=new Lt;for(let[M,S,b]of[["position",C,3],["uv",_,2]])v.setAttribute(M,new mt(S,b));x?(v.setAttribute("roadPlace",new mt(y,4)),v.setAttribute("chalkPlace",new Ht(new Float32Array(C.length),3))):v.setAttribute("color",new mt(E,3)),v.setIndex(I),v.computeVertexNormals();let B=new Zt(v,p);B.receiveShadow=!0,n.add(B),x&&(n.apron=B)}d([[c-.45,.14,2.9],[c,.11,3.4],[c+.04,-.072,1.48],[c+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],e),d([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[c-.4,.08,.69]],i),d([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],i),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let m=(...g)=>n.shape(...g);for(let g=0;g<13;g++){let p=g*2.4,x=1+Math.sqrt(g)*1.47,y=.9+.36*Math.cos(g*13.23);for(let C=0;C<2;C++)m("leaf"+(2+g%2),9998182,x*Math.cos(p),.86+y*.22,x*Math.sin(p),2.7,y,1,0,p+C*Math.PI*.5)}for(let g of[0,1.52,2.96,4.48])for(let p=0;p<2;p++)m("leaf3",9539432,2*Math.cos(g),2.98,2*Math.sin(g),3.8,5.7,1,0,g+p*Math.PI*.5);for(let[g,p,x,y]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]])t.position.set(p,y,x),t.rotation.set(0,g,0),t.updateMatrix(),cA(m,1,!0)}function jB(n,t,e,i,s){let r=1/0;for(let o of s){let a=(o.x-n)*o.c-(o.z-t)*o.t,c=(o.x-n)*o.t+(o.z-t)*o.c,l=e*o.c-i*o.t,A=e*o.t+i*o.c;if(Math.abs(l)<1e-8&&Math.abs(a)>o.w||Math.abs(A)<1e-8&&Math.abs(c)>o.d)continue;let h=Math.abs(l)<1e-8?-1/0:(a-Math.sign(l)*o.w)/l,u=Math.abs(A)<1e-8?-1/0:(c-Math.sign(A)*o.d)/A,f=Math.max(0,h,u);if(f>=r)continue;Math.min(Math.abs(l)<1e-8?1/0:(a+Math.sign(l)*o.w)/l,Math.abs(A)<1e-8?1/0:(c+Math.sign(A)*o.d)/A)>f&&(r=f)}return r}function Sm({at:n,direction:t,shoulder:e,urban:i,edgeShift:s,homes:r,ground:o,shade:a}){function c(f,d,m){let g=f;for(let p=0;p<2;p++){let x=t(g);g-=(d-n(g,0))*Math.sin(x)+(m-n(g,1))*Math.cos(x)}return g}function l(f,d,m,g,p){let x=c(f,d,m);if(!i(x))return g;let y=n(x);return p-y<2.54||Math.abs(y-g)>2.35?g:Math.hypot(d-n(x,0),m-n(x,1))-e(x)<7.3?y+.075:g}function A(f,d,m,g,p,x){let y=c(f,g,p);if(!i(y)||x-n(y)<2.2||x-n(y)>4.8)return!1;let C=n(y,0)-g,_=n(y,1)-p,E=Math.hypot(C,_),I=E-e(y);return I<.45||I>7.4?!1:C*(g-d)+_*(p-m)>.64*E*Math.hypot(g-d,p-m)}let h=new Map;function u(f,d){let m=[];for(let y=f/160-1;y<=f/160+1;y++)for(let[C,_,E,,I,v,B]of r[y]??[])C<f-44||C>f+204||m.push({x:_,z:E,radius:Math.hypot(I,v)*.5+17,w:I/2,d:v/2,c:Math.cos(B),t:Math.sin(B)});if(!m.length)return;let g=[3,.014,.09,.235,.262],p=[3,.198,.569,.811,.597],x=14536634;for(let y of[-1,1]){let v=function(M){d([M.pt(1.68,-.43),M.pt(2.06,-.43),M.pt(2.06,M.top+.09),M.pt(1.68,M.top+.09)],x,g,[.22,.22,.74,.74])},B=function(){_&&v(_),_=null},C,_;for(let M=f;M<=f+160;M+=2){if(!i(M)){B(),C=null;continue}let S=s?.get(y*M),b=n(M,0)+(S?.x??0),w=n(M,1)+(S?.z??0),R=n(M),F=e(M),L=t(M),Q=y*Math.cos(L),P=-y*Math.sin(L),k=(K,j)=>[b+Q*(F+K),R+j,w+P*(F+K)],G=jB(b,w,Q,P,m)-F,W=K=>o(b+Q*(F+K),w+P*(F+K))??R,q=G<7.4&&W(G)<R+1.4,rt=q?Math.max(1.48,G+.52):1.76,H=1-.46*a(M,y*(F+1.24)),$=W(12)-R,Y=Math.min(1.96,.78+.34*Math.max(0,$));h.set(y*M,rt);let X={pt:k,dist:G,approach:q,light:H,top:Y,bank:$};if(C){let K=C,j=X;if(!(K.approach||j.approach)&&m.some(ct=>(ct.x-b)*Q+(ct.z-w)*P>0&&(ct.x-b)**2+(ct.z-w)**2<ct.radius*ct.radius)&&Math.min(K.dist,j.dist)>2.5&&(Math.max(K.bank,j.bank)>.12||Math.floor((M+y*4)/2)%12<9)){_||v(K),_=j;let ct=(Et,Xt,Ut,Nt,Gt,ye,Ce)=>d([K.pt(Et,Xt(K)),j.pt(Et,Xt(j)),j.pt(Ut,Nt(j)),K.pt(Ut,Nt(K))],ye,Gt,Ce),yt=Et=>Et.top,Mt=Et=>Et.top+.092;ct(1.68,()=>-.43,1.68,yt,g,x,[.16,.16,j.light*.84,K.light*.84]),ct(1.68-.042,yt,1.68-.042,Mt,p,11839642,[.53,.53,.8,.8]),ct(1.68-.042,Mt,2.06,Mt,p,15655633,[K.light,j.light,j.light,K.light]),ct(2.06,Mt,2.06,()=>-1.4,g,9076334,[.85,.85,.28,.28])}else B()}C=X}B()}}return{threshold:l,shopClear:A,build:u,width:(f,d)=>h.get(d*f)??(i(f)&&f>960?1.76:void 0)}}import{elbowCue as s2}from"./relay.js";import{unpack as $B}from"./packed.js";var uf={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},hf=8192;function tS(n,t){let e=new Uint16Array(n),i=0,s=new Uint8Array(n),r=new Uint8Array(hf);for(let o=0;o<e.length;o+=hf){let a=Math.min(hf,e.length-o),c=2*o+a;r.set(s.subarray(2*o,c));for(let l=0;l<a;l++){i=i+r[l]+(s[c+l]<<8)-128&65535;let A=o+l;e[A]=i+(A<t?0:e[A-t])}}}function eS(n,t){let{Type:e,stride:i,size:s}=uf[n];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+n);if(e.BYTES_PER_ELEMENT===2)tS(t,i);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<i?0:r[a-i])}return t}async function BA(n){if(typeof DecompressionStream=="function")try{return eS(n,await $B(uf[n].pack))}catch(r){console.warn("Using raw terrain for "+n,r)}let t=await fetch(n+".bin"),e=await t.arrayBuffer(),{Type:i,size:s}=uf[n];if(!t.ok||e.byteLength!==s*i.BYTES_PER_ELEMENT)throw Error("Missing survey "+n);return e}function wm(n,t){let e=new Float32Array(n),i=new Int16Array(n),s=new Uint8Array(176);return function(o,a,c,l,A,h=1,u){e.fill(1/0),i.fill(-1);for(let f=0;f<o.length;f++){let d=o[f];if(d===a)continue;let m=s[d.id],g=h*(d.s-a.s);if(d!==c&&g>=t+m*.65)continue;let p=d.x-a.x-l*.45,x=d===c?-1/0:g+(u?u.body[d.id]:p*p*(A<1?1.3:.56))-m*.85,y=n-1;if(!(x>=e[y])){for(;y>0&&x<e[y-1];)e[y]=e[y-1],i[y]=i[y-1],y--;e[y]=x,i[y]=d.id}}s.fill(0),s[a.id]=1;for(let f=0;f<n&&i[f]>=0;f++)s[i[f]]=1;return s}}function bm(){let n=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,c){if(o<=0)return 1/0;let l=Math.abs(s),A=Math.abs(r);if(l>=o+a||A>=o+c)return 1/0;let h=Math.max(0,(l+a-o)/(2*a)),u=Math.max(0,(A+c-o)/(2*c));return 1.35*(l/o)**2+6*(h+u)}function i(s,r,o,a){let c=o.elements,l=a.elements,A=c[0]*r.x+c[4]*r.y+c[8]*r.z+c[12],h=c[1]*r.x+c[5]*r.y+c[9]*r.z+c[13],u=c[3]*r.x+c[7]*r.y+c[11]*r.z+c[15];n[s]=e(A+.34*c[4],h+.34*c[5],u+.34*c[7],.32*l[0],.54*l[5]),t[s]=e(A-.32*c[4],h-.32*c[5],u-.32*c[7],.21*l[0],.49*l[5])}return{body:n,bike:t,project:i}}var SA=1,wA=2,bA=4;function Tm(n){let t=new Uint8Array(176),e=n?5:23;return function(s,r,o,a){let c=t[s],l=0;return(o||r<=e+(c&SA?.65:0))&&(l|=SA),r<15+(c&wA?1:0)&&(l|=wA),a&&r<10+(c&bA?.75:0)&&(l|=bA),t[s]=l,l}}function Rm(n,t,e){let i=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),c=t.get(o*1e3+a);if(c===void 0)return null;let l=(s-192*o)/(4*i),A=(r-192*a)/(4*i),h=c+i*(Math.floor(l)+49*Math.floor(A)),u=l%1,f=A%1;return((1-Math.max(u,f))*n[h]+Math.min(u,f)*n[h+50*i]+Math.max(0,u-f)*n[h+i]+Math.max(0,f-u)*n[h+49*i])/20}}function Dm(){let n=[],t=[],e=[],i=[],s=[],r=0;function o(c,l,A,h){let u=n.length/3,f=Math.min(c.y-.18,A-1.5);r=Math.max(r,c.y-A),n.push(c.x,c.y,c.z,c.x,f,c.z);let d=c.x/9,m=c.z/9;t.push(d,m,d,m),e.push(h[0],0,h[2],h[0],0,h[2]),s.push(1,1,1,.57,.57,.57),l||i.push(u-2,u-1,u,u,u-1,u+1)}function a(c,l){if(r<.03)return;let A=new Lt;for(let[u,f,d]of[["position",n,3],["normal",e,3],["uv",t,2],["color",s,3]])A.setAttribute(u,new mt(f,d));A.setIndex(i);let h=new Zt(A,l);h.receiveShadow=!0,c.add(h)}return{add:o,finish:a}}function Qm(n,t,e,i,s,r){let o=s(n,t,e),a=r(t,e),c=o==null?a:a==null?o:Math.max(o,a);return c==null?null:c-i*.24}async function TA(n,t,e,i,s){async function r(o,a={}){let c=await fetch(o,{signal:e});if(!c.ok)throw Error("Photo "+o+" returned "+c.status);let l=await c.blob();if(e.aborted)throw e.reason;return createImageBitmap(l,a)}if(!t)return r(n);try{return await r("compact/"+n)}catch(o){if(e.aborted)throw o;return r(n,{resizeWidth:i,resizeHeight:s,resizeQuality:"high"})}}function $a(n){n.dispose(),n.image.close()}function RA(n,t,e,i,s,r){let o={},a=Array.from({length:i},(A,h)=>({id:-1,request:null,map:o[e+"Map"+h]={value:n},rect:o[e+"Rect"+h]={value:new N}}));async function c(A,h,u,f,d){if(A.request?.abort(),A.request=null,A.map.value!==n&&$a(A.map.value),A.map.value=n,A.rect.value.set(0,0,0),A.id=h,h<0)return;let m=A.request=new AbortController;try{let g=await TA(u,t,m.signal,s,r);if(A.request!==m){g.close();return}let p=new Ye(g);p.flipY=!1,p.colorSpace=ge,p.anisotropy=t?1:4,p.needsUpdate=!0,A.map.value=p,A.rect.value.set(f,d,0)}catch(g){m.signal.aborted||console.warn("Using regional imagery for "+u,g)}finally{A.request===m&&(A.request=null)}}function l(A,h){let u=A.rect.value;A.map.value!==n&&u.z<1&&(u.z=Math.min(1,u.z+h))}return{uniforms:o,slots:a,replace:c,fade:l}}var Fm=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var nS=new Set(Fm),bi=768;function Lm(n,t){let{uniforms:e,slots:i,replace:s,fade:r}=RA(n,t,"valley",4,bi,bi);return{uniforms:e,update(o,a,c){let l=Math.floor(o/bi-.5),A=Math.floor(a/bi-.5);for(let h=l;h<l+2;h++)for(let u=A;u<A+2;u++){let f=i[(h&1)+2*(u&1)],d=h*1e3+u;if(r(f,c*2.5),f.id===d)continue;let m=Math.max(0,Math.abs(o-(h+.5)*bi)-bi/2),g=Math.max(0,Math.abs(a-(u+.5)*bi)-bi/2),x=m*m+g*g<=365*365&&nS.has(d)?d:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-h)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;x!==f.id&&s(f,x,"valley/"+h+"-"+u+".jpg",h*bi,u*bi)}}}}var DA=`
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
}`;function Nm(n,t,e,i,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let c=[],l=[],A=[],h=[],u=new N,f=r?6:12;for(let g=o;g<=a;g+=r?2:1){let p=e(g),x=i(g),C=1.1+sn.smoothstep(g,512,578)*(1-sn.smoothstep(g,757,816))*(9+1.5*Math.sin(g*.142)+.6*Math.cos(g*.61));for(let _=0;_<=f;_++){let E=_/f,I=-.76+C*E,v=g+.55*I,B=.38*Math.sin(v*1.18)+.6*Math.sin(v*.42)+.13*Math.cos(g*6.72+I*3),M=x+1.82+E*E*3.6+B*(.6+E*.3)+.21*Math.sin(g*.07);u.set(M,I,0).applyMatrix4(p);let S=c.length/3;c.push(u.x,u.y,u.z),A.push((g+.26*I)/6.7,I/6);let b=(.84+.24*Math.sin(v*1.18))*(.44+.56*sn.smoothstep(I,-.45,1.1));if(h.push(b*.37,b*(.64+E*.22),b*(1.19-.34*E)),g>o&&_){let w=S-f-1;l.push(w-1,w,S,S,S-1,w-1)}}}let d=new Lt;for(let[g,p,x]of[["position",c,3],["uv",A,2],["color",h,3]])d.setAttribute(g,new mt(p,x));d.setIndex(l),d.computeVertexNormals(),s.cutting??=new be({map:s.stone.map,side:oe,vertexColors:!0,flatShading:!0});let m=new Zt(d,s.cutting);m.receiveShadow=!0,m.castShadow=!r,n.add(m)}import{balance as r2,brakeHand as o2,grip as a2,gripPitch as c2,topGrip as l2}from"./cycling-motion.js";import{spectatorZone as Cr}from"./summit.js";var iS=[[[238,334,188,249,332,372],[40,148,58,104,192,250,332,371]],[[249,331,323,374],[42,139,54,106,-217,279,324,373]],[[247,345,182,233,331,378],[36,140,49,98,332,379]],[[193,406,109,326],[37,97,58,104,-181,264,339,377]],[[231,319,183,244,326,359],[37,112,51,101,208,265,344,375]],[[237,319,198,254,330,377]],[[236,341,200,253,331,368],[34,150,57,111,-187,261,330,371]],[[227,341,-311,373],[36,153,-48,108,-183,249,-328,380]],[[41,138,-19,51,59,109,-117,148,199,248,-292,321,329,373,-380,410]]];function Um(n,t,e,i,s,r,o,a){let[c,l,A,h,u]=o,f=l>h,d=y=>e+(i-e)*((y/418-l)/(h-l)),m=y=>s+(r-s)*((y-A)/(u-A)),g=y=>a[0]+(a[2]-a[0])*((y-A)/(u-A));function p(y,C,_,E,I=0){let v=d(y),B=d(C),M=m(_),S=m(E),b=g(_),w=g(E),R=t(v,M,I),F=t(B,M,I),L=t(B,S,I),Q=t(v,S,I),P=y/418,k=C/418;if(n([R,F,L,Q],[c,P,_,k,E],I<0?[b*.87,b*.87,w*.61,w*.61]:[b,b,w,w]),!I)return;let G=t(v,M),W=t(B,M),q=t(B,S),rt=t(v,S),H=[.68,.68,.48,.48];n([G,R,Q,rt],[c,P,_,P,E],H),n([F,W,q,L],[c,k,_,k,E],H),n([G,W,F,R],[c,P,_,k,_],I<0?null:H),n([Q,L,q,rt],[c,P,E,k,E],I<0?H:null)}let x=A;for(let y of iS[c]){let C=1-y[1]/418,_=1-y[0]/418;if(C<A||_>u)continue;p(l*418,h*418,x,C);let E=l*418;for(let I=2;I<y.length;I+=2){let v=f?y.length-I:I,B=Math.abs(y[v]),M=y[v+1],S=f?M:B,b=f?B:M;p(E,S,C,_),p(S,b,C,_,y[v]<0?.085:-.18),E=b}p(E,h*418,C,_),x=_}p(l*418,h*418,x,u)}var QA=[2,.024,.512,.091,.571];function Pm(n,t,e,i,s,r,o,a,c){let l=(i-e)*.864;if(l<3||r<2.75||r>4.5)return!1;let A=(e+i)/2,h=Math.min(1.45,l*.22),u=s+r*1.075,f=u-h*.31,d=f-.17;for(let x of[-.5,0,.5]){let y=A+x*l;if(!c(t(y,d),t(y,d,h)))return!1}let m=2*Math.round(l/.88)+1,g=[2314059,9318443,3231344][a],p=16775390;for(let x=0;x<m;x++){let y=A+l*(x/m-.5),C=A+l*((x+1)/m-.5),_=x%2?p:g,E=t(y,f,h),I=t(C,f,h);n([E,I,t(C,u,.025),t(y,u,.025)],QA,[.92,1,.67,.61],_);let v=t(y,d+.032,h),B=t(C,d+.032,h);n([v,B,I,E],QA,[.77,.74,.62,.64],_),o||n([B,v,t((y+C)/2,d,h)],QA,[.74,.77,.82],_)}for(let x of[A-l/2,A+l/2])n([t(x,f,.02),t(x,f,h),t(x,u,.02)],QA,[.34,.58,.68],g);return!0}var No=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],dr=2226.6;function Om(n,t,e,i){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=dr-6.3,a=dr-13.7;for(let c=0;c<No.length;c++){let g=function(p,x,y,C,_,E=0,I=r,v=null){n([m(x,y,E),m(p,y,E),m(p,C,E),m(x,C,E)],I,v,_)},[l,A]=No[c],[h,u]=No[(c+1)%No.length],f=Math.hypot(h-l,u-A),d=Math.ceil(f/2.5),m=(p,x,y)=>[l+(h-l)*p+(u-A)*y/f,x,A+(u-A)*p-(h-l)*y/f];for(let p=0;p<d;p++){let x=p/d,y=(p+1)/d;g(x,y,e,o,11577242,0,s,[.29,.29,.75,.75]),g(x,y,o,dr,7830913,0,r,[.82,.82,.55,.55]),g(x,y,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),g(x,x+.135/f,o,dr,3553603,.12),i||(g(x,y,o+2.8,o+2.92,2436409,.1),g(x,y,o+4.16,o+4.34,2698806,.1),g(x,y,o+.2,o+.48,10367537,.1))}if(g(0,1,dr-.42,dr,2369077,.19),c===0||c===6)for(let p of[.12,.57])g(p,p+.28,a-.8,o-.46,3487283,.08),g(p+.015,p+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[c,l,A,h]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([c,l,A].map(u=>[No[u][0],dr,No[u][1]]),h,[0,0,4,3])}function Ym(){let t=new Uint8Array(262144),e=1729,i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(256);for(let o=0;o<256;o++)s[o]=13*Math.sin(o*Math.PI/32)+15*i();for(let o=0;o<16;o++)for(let a=0;a<8;a++){let c=146+92*i(),l=i()<.16;for(let A=0;A<32;A++){let h=a*32+A+o%2*16&255,u=s[h]+17*i();for(let f=0;f<16;f++){let d=4*((o*16+f)*256+h),m=f===0?1.27:f>=13?.36:1.12-f*.026,g=Math.min(255,(c+u+22*i())*m*(A<2?.52:1));t[d]=l?g:g*.91,t[d+1]=g*.96,t[d+2]=l?g*.82:g,t[d+3]=255}}}let r=new Fe(t,256,256);return r.wrapS=r.wrapT=ke,r.generateMipmaps=!0,r.minFilter=Le,r.magFilter=ue,r.needsUpdate=!0,new be({map:r,vertexColors:!0,side:oe})}var ff=[3,.012,.03,.165,.94],FA=[3,.012,.21,.158,.42],Gm=[3,.38,.63,.62,.91],km=[0,1,2,4,5,6,7,8],zm=[16182754,14273977,14738394,16179659,13818590],Hm=[6449528,4673114,6580601,5463142,7760995,9916473];function Vm(){let n=[],t=[],e=[],i=[],s=new St,r,o,a,c;function l(u,f,d){r=u,o=f,a=Math.cos(d),c=Math.sin(d)}function A(u,f,d,m){let g=n.length/3;s.set(f);let[p,x,y,C]=d;for(let _=0;_<u.length;_++){let[E,I,v]=u[_];n.push(r+a*E+c*v,I,o+a*v-c*E);let B=m?.[_]??1;t.push(s.r*B,s.g*B,s.b*B),e.push(u.length===3&&_===2?(p+y)*.5:_===1||_===2?y:p,_<2?x:C)}i.push(g,g+1,g+2),u.length===4&&i.push(g,g+2,g+3)}function h(u,f){if(!i.length)return;let d=new Lt;for(let[g,p,x]of[["position",n,3],["uv",e,2],["color",t,3]])d.setAttribute(g,new mt(p,x));d.setIndex(i),d.computeVertexNormals();let m=new Zt(d,f);m.castShadow=m.receiveShadow=!0,u.add(m)}return{origin:l,face:A,add:h}}function Km([n,t,e,i,s]){let r=n%3,o=2-Math.floor(n/3);return[(r+t)/3,(o+e)/3,(r+i)/3,(o+s)/3]}function sS(n,t,e,i,s,r){let o=e>=7.5?2:1,a=1/Math.hypot(1,s);for(let c=0;c<o;c++){let A=function(h,u,f,d,m){let g=(p,x)=>{let y=i*.63-x*a;return[l+t*p,r-y*s+f,t*y]};n([g(-h,-u),g(h,-u),g(h,u),g(-h,u)],FA,m,d)},l=o===1?0:(c?1:-1)*e*.42;A(.63,.81,.045,3157547,[1.8,1.8,.7,.7]),A(.51,.68,.075,12113133,[.28,.38,1.4,1.1])}}function*Wm(n,t,e,i,s,r,o,a,c){if(!t?.length&&!a)return;let l=Vm(),A=Vm(),h=0;for(let[u,f,d,m,g,p,x,y]of t??[]){let Y=function(X,K,j,ut,ct,yt){for(let Mt=0;Mt<4;Mt++){let Et=(Xt,Ut)=>[X+j*[1,1,-1,-1][Xt%4],Ut,K+j*[1,-1,-1,1][Xt%4]];if(G([Et(Mt,ut),Et(Mt+1,ut),Et(Mt+1,ct),Et(Mt,ct)],ff,null,yt?E:11373429),yt){let Xt=Et(Mt,ct),Ut=Et(Mt+1,ct);A.face([Xt,Ut,[X,ct+j*2.75,K]],4212308,[0,0,1,2])}}yt||A.face([[X-j,ct,K+j],[X+j,ct,K+j],[X+j,ct,K-j],[X-j,ct,K-j]],3157289,[0,0,.25,.25])};++h%3===0&&(yield n);let C=e(),_=e(),E=zm[Math.floor(C*zm.length)],I=Hm[Math.floor(_*Hm.length)],v=Math.cos(x),B=Math.sin(x),M=(X,K)=>i(f+X*v+K*B,d-X*B+K*v)??s(u),S=g/2,b=p/2,w=[M(-S,-b),M(S,-b),M(S,b),M(-S,b)],R=M(0,0)-.14,F=Math.min(R-10,...w)-2.8,L=R+m,Q=y?.86:Math.min(.53+.34*C,5.5/b),P=L+b*Q,k=y?3:m<4.7?C<.6?3:7:km[Math.floor(_*73+C*51)%km.length];l.origin(f,d,x),A.origin(f,d,x);let G=(X,K,j,ut=E)=>l.face(X,ut,Km(K),j);if(u===64860&&Math.abs(f-26526.97)<.1){Om(G,A,F,o);continue}let W=o?0:s(u,0)-f,q=o?0:s(u,1)-d,rt=W*v-q*B,H=W*B+q*v;for(let X=0;X<4;X++){let K=X%2?p:g,j=(Ut,Nt,Gt=0)=>{switch(X){case 0:return[Ut,Nt,b+Gt];case 1:return[S+Gt,Nt,-Ut];case 2:return[-Ut,Nt,-b-Gt];default:return[-S-Gt,Nt,Ut]}},ut=(Ut,Nt,Gt,ye,Ce,Ee,Jt,$t)=>G([j(Ut,Gt,$t),j(Nt,Gt,$t),j(Nt,ye,$t),j(Ut,ye,$t)],Ce,Ee,Jt),ct=(X%2?rt:H)*(X<2?1:-1)-(X%2?S:b),Mt=!o&&ct>3.5&&ct<13&&W*W+q*q<676?(...Ut)=>Um(G,j,...Ut):ut,Et=Math.max(1,Math.round(K/9.5)),Xt=K/Et;for(let Ut=0;Ut<Et;Ut++){let Nt=-K/2+Ut*Xt,Gt=Nt+Xt,[ye,,Ce]=j((Nt+Gt)*.5,0),Ee=Math.min(R,Math.max(R-8,M(ye,Ce)-.18)),Jt=a&&!y?a.threshold(u,f+ye*v+Ce*B,d-ye*B+Ce*v,Ee,L):Ee,$t=L-Jt,z=Math.max(1,Math.min(7,Math.round($t/3.05))),ve=y?3:Ut===0||k===5?k:(k+Ut*2)%9,ce=(X+Ut)%2?.987:.013,It=1-ce,Ot=lt=>{let[J,,At]=j(lt,0);return M(J,At)},bt=Ot(Nt),Yt=Ot(Gt),U=M(ye,Ce),T=Jt-Math.min(bt,U,Yt),Z=T>.38?Math.max(F,Jt-T-.65):Jt;if(Z>F+.001&&ut(Nt,Gt,F,Z,ff,[.19,.19,.48,.48],11246477),T>.38){let lt=Math.ceil((Jt-Z)/(o?2.6:1.6)),J=Math.ceil(Xt/(o?3.8:2.6)),At=(dt,nt)=>.38+.49*sn.smoothstep(dt-nt,-.05,.84);for(let dt=0;dt<J;dt++){let nt=Nt+Xt*dt/J,ot=Nt+Xt*(dt+1)/J,ht=Ot(nt),pt=Ot(ot);for(let O=0;O<lt;O++){let st=Z+(Jt-Z)*O/lt,at=Z+(Jt-Z)*(O+1)/lt,gt=.05+.105*((O+dt)%3);ut(nt,ot,st,at,[3,.012,gt,.232,gt+.16],[At(st,ht),At(st,pt),At(at,pt),At(at,ht)],14602947)}}!o&&T>.83&&ut(Nt,Gt,Jt-.14,Jt,[3,.204,.57,.82,.6],null,12104358,.034)}if(y){ut(Nt,Gt,Jt,L,ff,[.57,.57,.83,.83]);let lt=(Nt+Gt)/2;ut(lt-.72,lt+.72,Jt+$t*.28,L-1.12,Gm,null,7563106,.045)}else{let lt=z===1?L:Jt+$t*2/z,J=$t/z,At=Math.max(bt,U,Yt)-Jt,dt=At>.78?Math.min(z,Math.ceil((At-.65)/J)):0;if(dt){let nt=Jt+dt*J,ot=Math.ceil(Xt/(o?4.6:3.8));for(let ht=0;ht<ot;ht++){let pt=Nt+ht*Xt/ot,O=Nt+(ht+1)*Xt/ot,st=Ot(pt),at=Ot(O),gt=(xt,_t)=>.32+.56*sn.smoothstep(xt-_t,-.08,.95);for(let xt=0;xt<dt;xt++){let _t=Jt+xt*J,qt=_t+J,ft=.02+.052*((ht+xt)%3);ut(pt,O,_t,qt,[3,.012,ft,.235,ft+.335],[gt(_t,st),gt(_t,at),gt(qt,at),gt(qt,st)],14602947)}}dt<z&&!o&&ut(Nt,Gt,nt-.115,nt,[3,.2,.57,.82,.6],null,12104358,.032)}else{let nt=!1;ve===8&&z>=2&&a?.shopClear&&(nt=Pm(G,j,Nt,Gt,Jt,J,o,Math.floor(C*3),([ht,pt,O],[st,,at])=>a.shopClear(u,f+ht*v+O*B,d-ht*B+O*v,f+st*v+at*B,d-st*B+at*v,pt)));let ot=z>2?1:.76;if(nt){let ht=Jt+1.075*J,pt=.012+.976*1.075/2;ut(Nt,Gt,Jt,ht,[ve,ce,.012,It,pt],[.62,.62,.38,.38]),Mt(Nt,Gt,ht,lt,[ve,ce,pt,It,.988],[.89,.89,ot,ot])}else Mt(Nt,Gt,Jt,lt,[ve,ce,.012,It,z===1?.485:.988],[.63,.63,ot,ot])}for(let nt=dt||2;nt<z;nt++)ut(Nt,Gt,Jt+$t*nt/z,Jt+$t*(nt+1)/z,[ve,ce,.52,It,.987],[1,1,.78,.78])}}X%2&&(G([j(-b,L),j(b,L),j(0,P)],[0,.17,.51,.74,.596],[.71,.71,.52],k===4?14661797:k===1||k===3?11643553:E),P-L>1.65&&!o&&(ut(-.51,.51,L+.12,L+1.24,FA,null,4602164,.035),ut(-.43,.43,L+.18,L+1.17,Gm,null,11840163,.05))),!o&&!(X%2)&&ut(-S,S,L-.16,L,FA,null,4864304,.045)}let $=.31;for(let X of[-1,1]){let K=-X*(S+$),j=-K,ut=X*(b+$),ct=L-Q*$,yt=(g+$*2)/3.2,Mt=Math.hypot(b+$,P-ct)/3.2;A.face([[K,ct,ut],[j,ct,ut],[j,P,0],[K,P,0]],I,[0,0,yt,Mt],[.69,.69,1.22,1.22]),G([[K,ct-.16,ut],[j,ct-.16,ut],[j,ct,ut],[K,ct,ut]],FA,null,4667698)}if(!y&&g>=9&&p>=6&&m>=4&&_<.83){let X=Math.max(0,u-24),K=s(X,0)-f,j=s(X,1)-d,ut=K*B+j*v;K*K+j*j<2116&&Math.abs(ut)>b+5&&sS(G,Math.sign(ut),S,b,Q,P)}y&&t.some(([,X,K,,j,ut,,ct])=>ct&&j*ut>g*p&&Math.hypot(X-f,K-d)<26)||(y?Y(S*.54,0,Math.min(.4*S,.65*b,2.4),R,P+3.2,!0):m>4.3&&Y(g*(C-.5)*.74,.15*b,.32,L-.15,P+.45+_,!1))}a&&(yield n,l.origin(0,0,0),a.build(c,(u,f,d,m)=>l.face(u,f,Km(d),m))),yield n,l.add(n,r.wall),A.add(n,r.slate)}var pf=.78,tc=[.175,.108,.48],df=[1.32,.145,.7],rS=tc[1]+(pf-tc[0])*(df[1]-tc[1])/(df[0]-tc[0]);function gf(n){return n>=960&&n%36===0}function qm(n,t,e,i){let s=n.elements,r=i*(t+pf),o=rS,a=s[12]+r*s[0]+o*s[4]+(e?.x??0),c=s[13]+o*s[5],l=s[14]+r*s[2]+o*s[6]+(e?.z??0);n.set(s[0],0,-s[2],a,0,1,0,c,s[2],0,s[0],l,0,0,0,1)}function Jm(n,t,e,i,s){qm(t,e,i,s),n("bar",4277063,0,.01,0,.137,.1,.137),n("bar",16118506,0,.46,0,.11,.88,.11),n("bar",12723476,0,.69,0,.115,.19,.115)}function Xm(n,t,e,i){qm(t,e,i,1);let s=5265504;n("bar",3422524,0,.01,0,.148,.092,.148),n("bar",4410192,0,.36,0,.096,.64,.096),n("box",3160124,-.023,.36,.082,.094,.36,.024),n("bar",7897216,0,.68,0,.099,.044,.099),n("bar",s,0,3.05,0,.057,4.75,.057),n("bar",s,-.46,5.44,0,.038,1.02,.038,0,0,1.41),n("box",3160382,-1.07,5.54,0,.59,.112,.27),n("box",15656124,-1.07,5.475,0,.46,.034,.216)}function Zm(n,t,e,i,s,r,o,a,c,l){let A;for(let C=0;C<=80;C++)s(t+2*C)&&(A??=new Uint8Array(81),A[C]=1);if(!A)return;let h=[],u=[],f=[],d=[],m=[],g=new N,p=[[.006,-.12,.32],[.006,.09,.63],[.024,.11,1],[.158,.115,.84],tc,df,[1.35,.135,.69],[1.36,-1.5,.21]];for(let C of[-1,1]){let _=!1;for(let E=t;E<=t+160;E+=2){let I=A[(E-t)/2];if(!_&&!I)continue;let B=I&&(C>0&&gf(E)||l(E,C))?0:2,M=e(E),S=i(E),b=1-.57*o(E,C*(S+.7)),w=a?.width(E,C)??1.35,R=c?.get(C*E);p[6][0]=w,p[6][2]=w>1.76?.43:.52,p[7][0]=w+.01;for(let F=0;F<p.length;F++){let[L,Q,P]=p[F],k=h.length/3;if(g.set(C*(S+L),Q,0).applyMatrix4(M),R&&(g.x+=R.x,g.z+=R.z),h.push(g.x,g.y,g.z),u.push(P*.72*b,P*.69*b,P*.63*b),d.push(F<2?Q-.093:L,E/2),f.push(B),_&&F){let G=k-p.length;m.push(G-1,k-1,k,G-1,k,G)}}_=I}}if(!m.length)return A;let x=new Lt;x.setAttribute("position",new mt(h,3)),x.setAttribute("color",new mt(u,3)),x.setAttribute("uv",new mt(d,2)),x.setAttribute("lampDistance",new fa(f,1)),x.setIndex(m),x.computeVertexNormals();let y=new Zt(x,r);return y.receiveShadow=!0,n.add(y),A}function jm(n){let t=new be({side:oe,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:n},e.vertexShader=`attribute float lampDistance; varying vec3 pathUv;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
pathUv=vec3(uv,lampDistance);`),e.fragmentShader=`uniform sampler2D pavingGrain; varying vec3 pathUv;
`+e.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 st=pathUv.xy;
     vec2 fromPost=vec2(st.x-${pf},pathUv.z);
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
   `)},t}var mf=new Map;function $m(n,t){mf.has(t)||mf.set(t,new hr(t));let e=mf.get(t).createTile(n);for(let i=0;i<t;i++)e.errors[i]=e.errors[t*(t-1)+i]=e.errors[t*i]=e.errors[t*i+t-1]=1/0;return nf(e),e.update(),i=>{let{vertices:s,triangles:r}=e.getMesh(i),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let c=r[a]*2;o[a]=s[c]+s[c+1]*t}return o}}var LA=`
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
}`,If=new Map;function tI(n,t){let e=n*100+t;if(If.has(e))return If.get(e);let i=[];for(let r=0;r<n-1;r+=t)for(let o=0;o<n-1;o+=t){let a=r*n+o,c=a+t/2*(n+1),l=[];for(let A=0;A<t;A+=o===0?1:t)l.push(a+A*n);for(let A=0;A<t;A+=r+t===n-1?1:t)l.push(a+t*n+A);for(let A=t;A>0;A-=o+t===n-1?1:t)l.push(a+A*n+t);for(let A=t;A>0;A-=r===0?1:t)l.push(a+A);for(let A=0;A<l.length;A++)i.push(c,l[A],l[(A+1)%l.length])}let s=new us(i,1);return If.set(e,s),s}var eI=()=>xf("woodlight",1,Ve),nI=()=>xf("crags",1,Ve),iI=()=>xf("pasture",2,hn);async function xf(n,t,e){let i=[];try{let c=await fetch(n+".mip"),l=new Uint8Array(await c.arrayBuffer());if(!c.ok||l.length!==t*(1024*1024-1)/3)throw Error("Invalid "+n+" map");let A=0;for(let h=512;h>=1;h/=2){let u=A+h*h*t;i.push({data:l.subarray(A,u),width:h,height:h}),A=u}}catch(c){console.warn("Using neutral lighting for "+n,c),i.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=i[0],a=new Fe(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ke,a.magFilter=ue,a.minFilter=Le,a.mipmaps=i,a.generateMipmaps=!1,a.needsUpdate=!0,a}function sI(){let t=new Float32Array(16384),e=45173,i=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let c=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let l=0;l<128;l++){let A=l*o/128,h=Math.floor(A),u=i(A-h),f=h*o,d=(h+1)%o*o;for(let m=0;m<128;m++){let g=m*o/128,p=Math.floor(g),x=(p+1)%o,y=i(g-p),C=c[f+p]*(1-y)+c[f+x]*y,_=c[d+p]*(1-y)+c[d+x]*y;t[l*128+m]+=a*(C*(1-u)+_*u)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Fe(new Uint8Array(s.buffer),128,128,Ve);return r.wrapS=r.wrapT=ke,r.minFilter=r.magFilter=ue,r.needsUpdate=!0,r}function rI(n,t,e){let i=n.jersey,s=i.userData.segments+1,r=8,o=[],a=[],c=[];for(let h of[0,1,4,8,11,13,14])for(let u=0;u<=r;u++){let f=h*s+u*(s-1)/r,d=o.length/3;o.push(...i.attributes.position.array.subarray(3*f,3*f+3)),a.push(...i.attributes.uv.array.subarray(2*f,2*f+2)),u&&h&&c.push(d-r-2,d-r-1,d-1,d-1,d-r-1,d)}let l=n.bunchJersey=new Lt;l.setAttribute("position",new mt(o,3)),l.setAttribute("uv",new mt(a,2)),l.setAttribute("tile",i.attributes.tile.clone()),l.setIndex(c),l.computeVertexNormals();let A=t.bunchJersey=new be({map:t.jersey.map});A.onBeforeCompile=t.jersey.onBeforeCompile,A.customProgramCacheKey=t.jersey.customProgramCacheKey,oS(n,t,e)}function oS(n,t,e){let i=new be({vertexColors:!0});i.onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let s=2435128,r=1645353,o=15527144;function a(A,h,u=e?5:6){let f=[],d=[],m=[],g;for(let[x,y,C]of h){let _=new St(C);for(let E=0;E<u;E++){let I=E*2*Math.PI/u,v=f.length/3,B=E===u-1?v-E:v+1;f.push(Math.sin(I)*y,x-.5,Math.cos(I)*y),d.push(_.r,_.g,_.b),v>=u&&x!==g&&m.push(v-u,B-u,v,v,B-u,B)}g=x}let p=n[A]=new Lt;p.setAttribute("position",new mt(f,3)),p.setAttribute("color",new mt(d,3)),p.setIndex(m),p.computeVertexNormals(),t[A]=i}let c=new St(-1,0,0);a("bunchThigh",[[-.14,.013,s],[-.04,.085,s],[.14,.1,s],[.59,.084,s],[.59,.084,c],[.65,.08,c],[.65,.08,0],[1,.062,0],[1.12,.004,0]]),n.bunchThigh.setAttribute("trim",new Xe(new Float32Array(bs*3),3,!1,2).setUsage(ze));let l=t.bunchThigh=i.clone();l.onBeforeCompile=A=>{A.vertexShader=`attribute vec3 trim;
`+A.vertexShader.replace("#include <color_vertex>",`vec3 fabric = color.r < 0.0 ? trim : color;
       vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : fabric, 1.0);`)},a("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,o],[.94,.033,o],[1.08,.036,o]]),a("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,r],[1.1,.044,r]],4),n.bunchSleeve=new wn(.052,.075,1,6,1,!0)}var oI=[7300,7900,9e3,9700,9800,10500,10400,10600];function aI(n,t){let{uniforms:e,slots:i,replace:s,fade:r}=RA(n,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let c=Math.floor((o+14.03-26400)/4e3);for(let l=c;l<=c+1;l++){let A=i[l&1],h=l>=0&&l<oI.length?l:-1;A.id!==h&&s(A,h,"ridges/"+h+".jpg",22400+4e3*h,oI[h]),r(A,a*2)}}}}var NA=`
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
}`;function Cf(){let n=[],t,e;function i(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of n)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:n,update:i}}function cI(n,t,e,i){let s=Cf(),r=Cf(),o=Cf(),a=[],c=[];for(let l of n.children)l.selectRocks?a.push(l):l.isInstancedMesh?s.meshes.push(l):l.updateCrowd?c.push(l):l.material===e.paving?r.meshes.push(l):(l.material===e.wall||l.material===e.slate)&&o.meshes.push(l);return(l,A,h,u,f)=>{let d=t-l,m=d<(i?95:210)&&-d<(A?320:170),g=d<29;s.update(m,g),r.update(d<(i?88:155)&&-d<(A?320:176)),o.update(d<(i?175:320)&&!(h&&t<960&&l<960),d<52&&-d<212),n.updatePlants?.(l,A);for(let p of c)p.updateCrowd(l);for(let p of a)p.visible=m,m&&p.selectRocks(u,g?f:null)}}function lI(n,t){let e,i,s,r=0,o=0,a=0,c=0,l=0;function A(u,f,d){let m=Math.min(d,1.45),g=n&&t?Math.sqrt(62e4/(u*f)):m;i=Math.min(m,g),e=Math.min(n?.55:.7,i);let p=Math.max(.68,Math.sqrt(1280*800*.68**2/(u*f)));return s=Math.max(e,Math.min(i,n?p:m)),r=l=o=c=0,a=5,s}function h(u){if(!(u>0)||u>.25){c=0;return}if(c=u>=.125?c+1:0,c>=4&&s>e)return r=l=o=c=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,u),++r<15)return;let f=o/r;o=r=0,l=f<.0175?l+1:0;let d=f>.045?Math.sqrt(.03/f):f>.026?.91:l>=6?1.055:1,m=Math.min(i,Math.max(e,s*d));if(m!==s)return l=0,a=3,s=m,s}return{reset:A,sample:h}}var aS=globalThis.requestIdleCallback?.bind(globalThis)??(n=>setTimeout(n,8));function AI(n,t,e=aS,i=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function c(d){let m=n(d);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function l(d){let m=d.iterator.next();d.value=m.value,d.done=m.done}function A(){a||s<0||!e||r?.done||(a=!0,e(h,{timeout:65}))}function h(d){if(a=!1,s<0)return;let m=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(m>=.25||i()-o>=65){let g=i()+Math.min(2,m);for(r??=c(s);!r.done&&(l(r),!(i()>=g)););o=i()}A()}function u(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=i(),A())}function f(d){let m=d===s&&r?r:c(d);for(d===s&&(s=-1,r=null);!m.done;)l(m);return m.value}return{prepare:u,take:f}}var ec="vec3(188.,203.,216.)/255.",pr=[18e-5,.0016,.0032],UA=`weather<1.5?${pr[1]}:${pr[2]}`,PA=`
  float terrainMist(float path,float weather){
    if(weather>.5){
      float farPath=max(0.,path-.5);
      path-=.91*farPath*farPath/(farPath+.55);
    }
    return 1.-exp(-path*path);
  }
`;function yf(n,t,e=null,i=null){return new Re({side:oe,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...n.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:ur,chalkMap:Ro,forestShade:{value:i},surface:{value:n},stoneMap:{value:e},weather:We},vertexShader:(t?zu:"")+`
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
      ${t?Hu:""}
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
          bank=vec3(smoothstep(1870.,2050.,position.y+95.*(1.-n.y)),position.y,-eye.z);
          float grade=clamp(.95+.18*dot(n,vec3(-.69,.52,.49)),.77,1.12);
          tint=grade*grade*color;
        #else
          tint=diffuse;
        #endif
      #endif
      float d=weather<.5?${pr[0]}:${UA};
      haze=1.-exp(-d*d*dot(eye.xyz,eye.xyz));
    }`,fragmentShader:(t?Vu:e?vo:"")+`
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
        ${t?mA("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=groundCover(surface,stoneMap,st,base*vec3(.72,.84,.67),bank.x,bank.y,bank.z);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${ec}:vec3(.92,.91,.9),haze),1.);
    }`})}function hI(n,t=!1){return new Re({uniforms:{clouds:{value:n},weather:We},side:tn,depthWrite:!1,vertexShader:`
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
         c=mix(${ec},cloud,smoothstep(.015,.36,d.y));
       }else{
         float sun=max(0.,dot(d,normalize(vec3(-20.,15.,14.))));
         c=mix(vec3(.89,.89,.88),c,smoothstep(-.12,.28,d.y));
         c+=vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.);
       }
       gl_FragColor=vec4(c,${t?".8":"1."});
     }`})}function cS(n,t,e,i){for(let s=0;s<3;s++){let r=n[s],o=n[s+4],a=n[s+8],c=r*(t[e]+t[e+9])+o*(t[e+1]+t[e+10])+a*(t[e+2]+t[e+11])+2*n[s+12],l=r*(t[e+3]-t[e])+o*(t[e+4]-t[e+1])+a*(t[e+5]-t[e+2]),A=r*(t[e+6]-t[e])+o*(t[e+7]-t[e+1])+a*(t[e+8]-t[e+2]);if(Math.abs(c)>2+Math.abs(l)+Math.abs(A)+2*i*Math.abs(r))return!1}return!0}function uI(n,t){let e=new Map;function i(r){let o=r.elements,a=Math.abs(o[0])+Math.abs(o[4])+Math.abs(o[8])+n+t,c=Math.abs(o[2])+Math.abs(o[6])+Math.abs(o[10])+n,l=r.clone().invert().elements,A=Math.floor((o[12]+a)/4),h=Math.floor((o[14]+c)/4);for(let u=Math.floor((o[12]-a)/4);u<=A;u++)for(let f=Math.floor((o[14]-c)/4);f<=h;f++){let d=u*65536+f,m=e.get(d);m?m.push(l):e.set(d,[l])}}function s(r,o){let a=Math.floor((r[o]+r[o+3])/8),c=Math.floor((r[o+2]+r[o+5])/8),l=e.get(a*65536+c);if(l){for(let A of l)if(cS(A,r,o,t))return!0}return!1}return{add:i,blocked:s}}async function fI(n,t,e){let[i,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),So("granite",e)]);s.colorSpace=ge,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ke,t.stone=new be({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=We,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(i),o=0;for(let a=0;a<6;a++){let c=r[o++],l=r[o++];if(a>=3===e||a===4){let A=new Lt,h=new Vs(new Float32Array(i,o*4,c*6),6);A.setAttribute("position",new zn(h,3,0)),A.setAttribute("normal",new zn(h,3,3)),A.setIndex(new Ht(new Uint16Array(i,(o+c*6)*4,l),1)),a===4&&!e?(n.scree=A,t.scree=t.stone):n["scan"+a%3]=A,t["scan"+a%3]=t.stone}o+=c*6+l/2}}function dI(n,t=!1){n.anisotropy=1;let e=new $e({map:n,vertexColors:!0,side:oe,alphaTest:.26});return e.onBeforeCompile=i=>{i.uniforms.weather=We,i.vertexShader=`varying vec2 blade;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function pI(n,t,e){let i=t?0:.081,s=.1+i,r=0,o,a=n+47381,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],A=[],h=[],u=[],f=[],d=new N;function m(y,C,_,E,I,v,B,M){let S=t?5:10,b=.65+.25*Math.sin(.185*C+_)+.1*Math.sin(.047*C),w=B?Math.round(b*(t?5:11)):0,R=M&&v>.14?Math.round(b*(t?8:21)):0,F=9+5*(1+Math.sin(.17*C+_)),L;for(let Q=0;Q<S+w+R;Q++){let P=Q>=S+w;Q===S+w&&(L=a,a=Math.imul(C+_,7585053));let k=Q>=S,G=c()*2-1,W=P?F+c()*7:k?3.12+c()*c()*5.8:Q===0?.12+.18*c():.42+c()*c()*2.3,q=W>.63&&(I>=2||k&&c()<.22),rt=P?c()<.75?0:1:Q===0?0:c()<.36?1:c()<.13?c()<.6?4:5:q?[2,3,6,7][Math.floor(c()*4)]:0,H=.5+.5*Math.sin(.41*C+1.7*_+.93*W);(rt===4||rt===5)&&H<.57&&(rt=0);let $=(k?1:(.66+.34*H)*Math.min(1,.56+.48*W))*(rt===4?.74:1)*(.41+c()*.58)*(Q===0?.48:q?1.65:1)*(.52+b)*(P?.64:1),Y=Math.min(1.34*$,.2+1.78*W),X=-.05-.055*Math.max(0,W-.36)**2-$*.1,K=c()*1.88-.94,j=Math.cos(K)*Y*.5,ut=Math.sin(K)*Y*.5,ct=k?W:Math.max(W,j+s+.35*(Math.abs(G)+Math.abs(ut))),yt=_*(E+ct),Mt,Et;if(k&&(d.set(yt-j,0,G-ut).applyMatrix4(y),P&&!M(d.x,d.z,Y)||(Mt=B(d.x,d.z),d.set(yt+j,0,G+ut).applyMatrix4(y),Et=B(d.x,d.z),Mt==null||Et==null||Math.abs(Mt-Et)>$*.85)))continue;let Xt=rt%4*.25,Ut=rt<4?.5:0,Nt=(1.35+c()*.79)*(I>=2?.9:1.14)*(rt===1?.53:rt===4?.38:rt===5?.76:1),Gt=e&&!k?e(C-G+ut,yt-j):0,ye=e&&!k?e(C-G-ut,yt+j):0,Ce=l.length/3;k||f.push(Ce*3,_,C);for(let Jt=0;Jt<4;Jt++){let $t=Jt%2?1:-1,z=Jt>=2?1:0;d.set(yt+$t*j,X+z*$,G+$t*ut).applyMatrix4(y),k&&(d.y=($t<0?Mt:Et)+(z-.19)*$),l.push(d.x,d.y,d.z);let ve=$t<0?Gt:ye,he=Nt*(z?1.24:.46)*(t?1.22:1);A.push(he*(v>.2?1.1:1)*(1-.58*ve),he*(1-.49*ve),he*.96*(1-.32*ve)),h.push(Xt+($t>0?.247:.003),Ut+(z?.493:.007))}let Ee=k?0:Math.max(Math.abs(y.elements[4]),Math.abs(y.elements[6]));r=Math.max(r,Y*.5+$*Ee)}L!==void 0&&(a=L)}function g(y,C,_){let E=_&&new Float32Array(_.pos.length/3);for(let I=0;I<f.length;I+=3){if(f[I+1]!==y)continue;let v=f[I],B=f[I+2],M=l[v+7]-l[v+1];if(_){let{pos:S,columns:b,begin:w}=_,R=(l[v]+l[v+3])*.5,F=(l[v+2]+l[v+5])*.5,L=.62+Math.min(1.18,M)*.94,Q=(B-w)/2,P=Math.min(.56,.68*M);for(let k=Q-1;k<=Q+1;k++)if(!(k<=0||(k+1)*b>=E.length))for(let G=k*b;G<(k+1)*b;G++){let W=S[3*G]-R,q=S[3*G+2]-F,rt=1-(W*W+q*q)/(L*L);rt>0&&(E[G]=Math.max(E[G],P*rt*rt))}}for(let S=v;S<=v+3;S+=3){let b=C(B,l[S],l[S+2]);b!=null&&(l[S+1]=b-.18*M,l[S+7]=b+.82*M)}}if(_)for(let I=0;I<E.length;I++)_.colors[I*3]*=1-E[I],_.colors[I*3+1]*=1-.89*E[I],_.colors[I*3+2]*=1-.77*E[I]}function p(y){l.length&&(o??=uI(r,i)).add(y)}function x(y,C){if(!l.length)return;u.push(l.length);let _=new Uint16Array(l.length/12),E=0,I=0;for(let R=0;R<=l.length;R+=12){for(;u[I]===R;)u[I++]=E*6;R<l.length&&!o?.blocked(l,R)&&(_[E++]=R/12)}if(!E)return;let v=new Uint16Array(E*6),B=new Float32Array(E*12),M=new Float32Array(E*12),S=new Float32Array(E*8);for(let R=0;R<E;R++){let F=_[R];for(let P=0;P<12;P++)B[R*12+P]=l[F*12+P],M[R*12+P]=A[F*12+P];for(let P=0;P<8;P++)S[R*8+P]=h[F*8+P];let L=R*6,Q=R*4;v[L]=Q,v[L+1]=v[L+4]=Q+1,v[L+2]=v[L+3]=Q+2,v[L+5]=Q+3}let b=new Lt;b.setAttribute("position",new Ht(B,3)),b.setAttribute("color",new Ht(M,3)),b.setAttribute("uv",new Ht(S,2)),b.setIndex(new Ht(v,1));let w=new Zt(b,C);y.updatePlants=lS(w,u,n,t?40:66),y.add(w)}return{add:m,finish:x,groundRoots:g,excludeRock:p,mark:()=>u.push(l.length)}}function lS(n,t,e,i){return(s,r=!1)=>{let o=Math.max(0,Math.floor((s-e-(r?i:7))/2)),a=Math.min(t.length-1,Math.ceil((s-e+(r?7:i))/2));n.visible=a>o&&t[a]>t[o],n.visible&&n.geometry.setDrawRange(t[o],t[a]-t[o])}}var gI=new Se({side:oe,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});gI.onBeforeCompile=n=>{n.uniforms.weather=We,n.vertexShader=`varying vec2 panel;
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
  `)};var _f=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function mI(){let n=[],t=[],e=[],i=[],s=new N;function r(a,c,l,A,h){for(let u=0;u<_f.length;u++){let[f,d,m]=_f[u],g=n.length/3;if(s.set((A+f)*a,d,0).applyMatrix4(l),n.push(s.x,s.y,s.z),t.push(m,m,m),e.push(c,d),h&&u){let p=g-_f.length;i.push(p-1,p,g,g,g-1,p-1)}}}function o(a){if(!i.length)return;let c=new Lt;for(let[A,h,u]of[["position",n,3],["uv",e,2],["color",t,3]])c.setAttribute(A,new mt(h,u));c.setIndex(i),c.computeVertexNormals();let l=new Zt(c,gI);l.receiveShadow=!0,l.castShadow=!0,a.add(l)}return{add:r,finish:o}}var me=(n,t,e)=>{let i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)};function MI(n,t,e,i){let s=t-n.glanceAt;if(!n.glanceYaw||s<0||s>1)return 0;let r=.69+n.id*7%9*.026,o=s/r;return n.glanceYaw*me(o,0,.32)*(1-me(o,.48,1))*(1-me(Math.abs(e),.08,.29))*(1-.58*i)*(1-.35*(n.stand||0))}function BI(n){let t=n.feed;if(!t)return null;let e=t.delay||0,i=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(me(i,0,.18),1-me(i,.82,1)),r=Math.min(me(i,.3,.47),1-me(i,.53,.7)),o=Math.min(me(i,0,.16),1-me(i,.2,.37))+Math.min(me(i,.63,.8),1-me(i,.84,1)),a=t.drink?o*Bf(t.slot):0;return{u:i,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot,queuedBottle:n.nextFeed?.drink===!0}}var Bf=n=>n?1.47:1.69,ic=[[0,.61,.042,.229],[0,.558,-.128,-.85]],Ef=new N,II=new N,xI=new N,AS=new N,hS=[.119,1.22,.17,0];function SI(n,t,e,i,s,r,o=0,a=0,c,l=-.09){let A=(rt,H,$,Y)=>i("bidon",16777215,rt,H,$,1,1,1,Y),h=e+ +!!t?.queuedBottle;for(let rt=0;rt<h;rt++)A(...ic[rt]);if(!t)return;let{u,drink:f,reach:d,sip:m,slot:g}=t,p=Math.min(me(u,.18,.44),1-me(u,.56,.82)),x=me(u,.54,.72),y=me(p,0,.32),C=!f&&c?Ru(c,g,y):null,[_,E,I,v]=f?ic[g]:hS,B=v+(1.18-v)*p+.71*m,M=.065,S=M*(1-p),b=f?Ef.set(_+.036,E+M*Math.cos(v),I+M*Math.sin(v)):C?Ef.set(C.x+.012,C.y-.018,C.z):Ef.set(_,E,I),w=l+.15*m,R=o+.075*Math.sin(a),F=-.075*Math.cos(a),L=s+.081+F*Math.cos(w)+.106*Math.sin(w),Q=r-.122+F*Math.sin(w)-.106*Math.cos(w),P=.012+.012*p,k=.018+.014*p,G=f?II.set(R+.036,L-.105*Math.cos(B),Q-.105*Math.sin(B)):II.set(R+P,L-k-.054*Math.cos(1.42),Q-.054*Math.sin(1.42)),W=1-p,q=b.multiplyScalar(W*W*W).addScaledVector(xI.set(f?.33:.39,f?.86:1.01,f?-.17:.08),3*W*W*p).addScaledVector(xI.set(.32,1.04,r-.43),3*W*p*p).addScaledVector(G,p**3);if(n.lerp(q,d),n.x+=(f?.095:.14+(2-g)*.024)*4*d*(1-d),f||(n.y-=(2-g)*.021*4*d*(1-d)),f)u<.18||u>.82?A(_,E,I,v):A(n.x-.036,n.y-S*Math.cos(B),n.z-S*Math.sin(B),B);else if(C&&u<.82){let rt=u<.18?C:AS.set(n.x-P,n.y+k,n.z),H=1-me(u,.757,.82);Du(i,rt,p,x,M0(g,y)*H)}}var uS=new N(0,0,1),nc=new N,CI=new Ie,yI=new Ie,vf=new An;function wI(n,t,e,i,s,r,o=!1){if(nc.subVectors(t,n).normalize(),o){let a=1-e;return vf.set(i*a+e*Math.atan2(-nc.y,nc.z),s*a+e*Math.asin(Math.max(-1,Math.min(1,nc.x))),r*a-e*Math.PI/2)}return CI.setFromUnitVectors(uS,nc),yI.setFromEuler(vf.set(i,s,r)).slerp(CI,e),vf.setFromQuaternion(yI)}function bI(n,t,e,i){if(i>=1.35)return;let s=e.x-t.x,r=Math.abs(s);if(r>=1.05||r<.35)return;let o=(1-me(i,.25,1.35))*(1-me(r,.68,1.05))*me(r,.35,.58),a=s>0?1:0,c=2*t.id+a;n[c]=Math.max(n[c],o),n[2*e.id+1-a]=o}var fS=new N,dS=new N;function TI(n,t,e,i,s=0,r=0,o=0,a=0,c=0,l=0){let A=fS.subVectors(t,n),h=A.length();A.divideScalar(h||1);let u=me(o,0,.42)*(1-me(t.y,1.13,1.36)),f=-e*a,d=-e*c,m=(f*(f>0?.68:.32)+d*(d>0?.36:.12))*(1-r),g=l?.3*l*(1-Math.abs(a))*(1-r)*(1-s)*(1-o):0,p=dS.set(e*(.52-.42*s+1.25*r+.58*o+m-g),-1+.86*u,.86-1.35*s-.8*u);p.addScaledVector(A,-p.dot(A)).normalize();let x=.304,y=.315,C=(h*h+x*x-y*y)/(2*Math.max(.01,h));i.copy(n).addScaledVector(A,C).addScaledVector(p,Math.sqrt(Math.max(0,x*x-C*C)))}function RI(n,t){let e=0;for(let i of t){if(i===n||i.finish)continue;let s=n.s-i.s,r=i.x-n.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=me(s,-.3,.85)*(1-me(s,2.3,4.25)),a=me(r,0,.38)*(1-me(r,.98,1.72));e=Math.max(e,o*a)}return e}var ci=new N,Mf=new N,_I=new N,Uo=new Ie,EI=new Ie,vI=new Ie,Ts=new An;function DI(n,t,e,i,s,r,o,a=vI){let c=ic[r],l=i*.135,A=me(e,.19,.45),h=me(e,.55,.7),u=me(e,.7,.87),f;if(s)f=me(e,0,.19)*(1-me(e,.55,.86)),ci.set(l,1.19,.185).lerp(t,A),Uo.identity().slerp(a,A);else if(f=me(e,.16,.45)*(1-me(e,.87,1)),ci.copy(t).lerp(Mf.set(i*.36,.96,.012),h),Uo.copy(a),c){let[p,x,y,C]=c;EI.setFromEuler(Ts.set(C,0,0)),Uo.slerp(EI,me(e,.55,.8));let _=.14*(1-me(e,.8,.87));ci.lerp(Mf.set(p,x+_*Math.cos(C),y+_*Math.sin(C)),me(e,.7,.8))}else ci.lerp(Mf.set(l,1.19,.185),u),Uo.slerp(vI,u);let d=c?.036:.023,m=c?s?-.046:.052+.013*h:s?-.033:.033,g=s?0:Math.PI*h;_I.set(-i*d*Math.cos(g),m,d*Math.sin(g)).applyQuaternion(Uo),n.lerp(_I.add(ci),f),!(s?e<.19||e>=.5:e<.5)&&(Ts.setFromQuaternion(Uo),c?o("bidon",16777215,ci.x,ci.y,ci.z,1,1,1,Ts.x,Ts.y,Ts.z):e<.87&&o("gelPacket",16777215,ci.x,ci.y,ci.z,1,1-me(e,.81,.87),1,Ts.x,Ts.y,Ts.z))}function QI(n){return me(n,.59,.78)*(1-me(n,.87,1))}var LI=.449,NI=.439;function OA(){return{pedal:new N,ankle:new N,knee:new N,hip:new N,shoe:null,detached:new N,quad:0,calf:0,pitch:0}}var pS=new N,gS=new N,mS=new N;function UI(n,t,e,i,s=0,r=0,o=null,a=OA()){let c=n+(t>0?Math.PI:0),l=Math.cos(c),A=Math.sin(c),h=a.pedal.set(.095*t,.32+.169*l,.03-.169*A),f=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*A+.068*l+.062*A*l,d=-.055+(o?.ankleDrive??1)*(f+.055),m=t*(o?.footLoad||0);d+=.16*m*Math.max(0,m>0?-l:l);let g=o?.brakeBrace?o.brakeBrace*A*A*(.8+.2*A):0;d+=.17*g;let p=h;if(o?.support===t&&o.free>0){let{free:L,travel:Q,rock:P}=o,k=4*L*(1-L),G=t*(.242+.012*(1-t)),W=(.038-G*Math.sin(P))/Math.cos(P);p=a.detached.set(G,W,-.066+Math.min(Q,.21)),p.lerp(h,1-L),p.x+=t*.052*k,p.y+=.065*k,d+=(-.39-d)*L}let x=a.ankle.set(p.x,p.y+.063*Math.cos(d)-.065*Math.sin(d),p.z+.063*Math.sin(d)+.065*Math.cos(d)),y=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-i+t*(o?.hipZ??0)),C=pS.subVectors(y,x),_=C.length();C.normalize();let E=Math.max(0,-t*r)*Math.max(0,l),I=gS.set(t*(.045+.045*l+E),C.z,-C.y);I.addScaledVector(C,-I.dot(C)).normalize();let v=LI,B=NI,M=(_*_+B*B-v*v)/(2*_),S=Math.sqrt(Math.max(0,B*B-M*M)),b=a.knee.copy(x).addScaledVector(C,M);if(t*(b.x+S*I.x)<.087&&S>1e-6){let L=mS.set(t,0,0);L.addScaledVector(C,-L.dot(C)).normalize();let Q=Math.min(1,(.087-t*b.x)/(S*Math.abs(L.x)));I.addScaledVector(L,-I.dot(L)).normalize().multiplyScalar(Math.sqrt(1-Q*Q)).addScaledVector(L,Q)}b.addScaledVector(I,S);let w=o?.tension??0,R=Math.max(0,.866*A+.5*l),F=Math.max(0,.766*A-.643*l);return a.quad=w*R*R+.52*g,a.calf=w*F*F+.36*g,a.shoe=p,a.pitch=d,a}var FI=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function PI(n){let t=n?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(C=>FI[C]):FI.slice(),e=t.findIndex(([C])=>C===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let i=n?8:14,s=n?8:22,{geometry:r,position:o,normal:a,next:c,reset:l,finish:A}=pA(t.length,i,s,x);r.userData.bareBand={sides:i,rows:t.length,first:t.findIndex(C=>C[4]===2),last:t.findLastIndex(C=>C[4]===2)};let h=new Se({vertexColors:!0,shininess:15,specular:1513252}),u=new Zt(r,h);n||hA(u,t.length,i,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.renderOrder=-4;let f=[new St(2435128),null,null,new St(15658737)],d=Array.from({length:i},(C,_)=>[Math.sin(2*Math.PI*_/i),Math.cos(2*Math.PI*_/i)]),m=[-1,1].map(C=>{let _=new Float32Array(t.length*i);for(let[E,[I,,,,v]]of t.entries())for(let[B,[M,S]]of d.entries()){let b=Math.max(0,-C*M),w=Math.max(0,S),R=Math.exp(-(((I-1)/.105)**2)),F=Math.exp(-(((I-1.32)/.21)**2)),L=Math.exp(-(((I-.655)/.052)**2)),Q=Math.exp(-(((I-1.56)/.048)**2)),P=v===0&&C*M>.55?1.52:1,k=v===2?.88-.3*R*w-.24*L-.15*Q+F*(.29*w-.17*b)+.14*w*w:1;_[E*i+B]=P*k*(1-.36*b)*(I<.15?.72:1)*(I>1.93?.76:1)}return _}),g=[-1,1].map(C=>{let _=M=>t.map(([S,b,w,R])=>d.map(([F,L])=>{let Q=C*F,P=Math.max(0,L),k=Math.max(0,-L),G=(yt,Mt)=>Math.exp(-(((S-yt)/Mt)**2)),W=G(1.36,.166)*Math.max(0,-Q),q=G(1.275,.135)*Math.max(0,Q),rt=W+q,H=G(1.8,.123),$=G(.69,.184)*Math.max(0,-Q),Y=F*(b+.004*rt+.003*$-.004*H*P+.003*G(1.94-.033*Q,.05)),X=R+L*w+P*(.018*rt-.005*G(1.32,.17)+.004*H*P)-k*(.005*$+.004*G(.99,.064)*k),K=S>1.06&&S<1.55?G(1.31-.036*Q,.129):0,j=S>.15&&S<.94?G(.58-.07*Q,.203):0,ut=F*(K*(.0027*P-.0012*k)+j*(.0027*k-.001*P)),ct=K*P*(.002+.005*rt)-j*k*(.003+.002*$);return new N(Y+M*ut,-.444*S,X+M*ct)})),E=_(0),I=_(1);function v(M,S,b){let w=M[Math.min(S+1,M.length-1)][b].clone().sub(M[Math.max(0,S-1)][b]),R=M[S][(b+1)%i].clone().sub(M[S][(b+i-1)%i]);return w.cross(R).normalize()}let B=new Float32Array(E.length*i*12);for(let M=0;M<E.length;M++)for(let S=0;S<i;S++){let b=E[M][S],w=v(E,M,S),R=v(I,M,S).sub(w),F=Math.max(0,.142-Math.abs(t[M][0]-1))**2/(4*.142)*(1-sn.smoothstep(b.z,-.025,.047)),L=M*i+S;B.set([b.x,b.z,w.x,w.y,w.z,F,I[M][S].x-b.x,I[M][S].z-b.z,R.x,R.y,R.z,m[C>0?1:0][L]],12*L)}return B}),p=t.map(([C])=>sn.smoothstep(C,.56,1.44));function x(C,_,E,I,v){let B=g[v>0?1:0];f[1]=ai(I),f[2]=ai(E);let M=11;for(let S of t){let b=f[S[4]];for(let w=0;w<i;w++,M+=12){let R=B[M];C.setXYZ(_++,R*b.r,R*b.g,R*b.b)}}}function y(C,_,E,I,v){let{hip:B,knee:M,ankle:S}=_,b=Math.atan2(M.z-B.z,B.y-M.y),w=Math.atan2(S.z-M.z,M.y-S.y),R=B.x+S.x-2*M.x,F=B.y+S.y-2*M.y,L=B.z+S.z-2*M.z,Q=C.elements,P=g[E>0?1:0],k=(M.x-B.x)/LI,G=(S.x-M.x)/NI,W=Q[0]*R+Q[4]*F+Q[8]*L,q=Q[1]*R+Q[5]*F+Q[9]*L,rt=Q[2]*R+Q[6]*F+Q[10]*L,H=0,$=3*c(I,v,E),Y=o.array,X=a.array;$||u.position.set(Q[12],Q[13],Q[14]);let K=Q[12]-u.position.x,j=Q[13]-u.position.y,ut=Q[14]-u.position.z;for(let ct=0;ct<t.length;ct++){let yt=t[ct][0],Mt=yt<1?B:M,Et=yt<1?M:S,Xt=yt<1?yt:yt-1,Ut=Mt.x+(Et.x-Mt.x)*Xt,Nt=Mt.y+(Et.y-Mt.y)*Xt,Gt=Mt.z+(Et.z-Mt.z)*Xt,ye=p[ct],Ce=b+(w-b)*ye,Ee=Math.sin(Ce),Jt=Math.cos(Ce),$t=k+(G-k)*ye,z=Math.sqrt(Math.max(0,1-$t*$t)),ve=Q[4]*Jt-Q[8]*Ee,he=Q[5]*Jt-Q[9]*Ee,ce=Q[6]*Jt-Q[10]*Ee,It=Q[0]*z+ve*$t,Ot=Q[1]*z+he*$t,bt=Q[2]*z+ce*$t,Yt=ve*z-Q[0]*$t,U=he*z-Q[1]*$t,T=ce*z-Q[2]*$t,Z=Q[4]*Ee+Q[8]*Jt,lt=Q[5]*Ee+Q[9]*Jt,J=Q[6]*Ee+Q[10]*Jt,At=Q[0]*Ut+Q[4]*Nt+Q[8]*Gt+K,dt=Q[1]*Ut+Q[5]*Nt+Q[9]*Gt+j,nt=Q[2]*Ut+Q[6]*Nt+Q[10]*Gt+ut,ot=yt<1?_.quad:_.calf;for(let ht=0;ht<i;ht++,H+=12){let pt=P[H]+ot*P[H+6],O=P[H+1]+ot*P[H+7],st=P[H+2]+ot*P[H+8],at=P[H+3]+ot*P[H+9],gt=P[H+4]+ot*P[H+10],xt=P[H+5];Y[$]=At+It*pt+Z*O+W*xt,Y[$+1]=dt+Ot*pt+lt*O+q*xt,Y[$+2]=nt+bt*pt+J*O+rt*xt,X[$]=It*st+Yt*at+Z*gt,X[$+1]=Ot*st+U*at+lt*gt,X[$+2]=bt*st+T*at+J*gt,$+=3}}}return{mesh:u,add:y,finish:A,reset:l,rivals:s/2-1}}function Rs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Lt;c.morphTargetsRelative=a;let l=0;for(let A=0;A<n.length;++A){let h=n[A],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,A),l+=d}}if(e){let A=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let d=0;d<f.count;++d)h.push(f.getX(d)+A);A+=n[u].attributes.position.count}c.setIndex(h)}for(let A in r){let h=GA(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,h)}for(let A in o){let h=o[A][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let u=0;u<h;++u){let f=[];for(let m=0;m<o[A].length;++m)f.push(o[A][m][u]);let d=GA(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(d)}}}return c}function GA(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let A=n[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=A.isInterleavedBufferAttribute?qe:A.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new Ht(o,e,i),c=0;for(let l=0;l<n.length;++l){let A=n[l];if(A.isInterleavedBufferAttribute){let h=c/e;for(let u=0,f=A.count;u<f;u++)for(let d=0;d<e;d++){let m=A.getComponent(u,d);a.setComponent(u+h,d,m)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var IS=new Float64Array(1),bD=new Int32Array(IS.buffer);var Sf=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],sc=1514277,kA=3290435,xS=16119023,wf=10924734;function bf(n,t=!1){let e=t||n,i=n&&t?[0,3,5,8,10,12,14,17].map(d=>Sf[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>Sf[d]):Sf,s=t&&n?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,m])=>[-d,m])),o=[],a=[],c=[],l=r.length;for(let[d,m,g,p]of i)for(let[x,[y,C]]of r.entries()){let _=o.length/3;o.push(y*m,g+(p-g)*C,d);let E=C<=.15?sc:C<.2||d>32&&d<117&&C>.85?kA:d>=128?sc:d>=117?wf:xS;if(new St(E).multiplyScalar(C<.25?.68:1).toArray(a,_*3),_>=l){let I=x===l-1?_-l+1:_+1;c.push(_-l,_,I,I,I-l,_-l)}}for(let d=1;d<l-1;d++){let m=o.length/3-l;c.push(0,d,d+1,m,m+d+1,m+d)}let A=new Lt;A.setIndex(c),A.setAttribute("position",new mt(o,3)),A.setAttribute("color",new mt(a,3)),A.computeVertexNormals();let h=[A];function u(d,m,g,p,x){d.translate(g,p,x),d.deleteAttribute("uv");let y=[],C=new St(m);for(let _=0;_<d.attributes.position.count;_++)C.toArray(y,_*3);d.setAttribute("color",new mt(y,3)),h.push(d)}if(!t){u(new En(44,7,45),kA,0,3,0),u(new En(37,6,28),sc,0,8,99);for(let[g,p,x]of[[-34,73,51],[1,91,48]]){let y=new Vn([-1,-.74,0,.74,1].map(C=>new N(C*x,p+2-21*C*C,g)));u(new ri(y,n?4:8,3.4,5),wf,0,0,0);for(let C of[-1,1]){let _=new wn(10,11,7,n?7:12).rotateZ(Math.PI/2);u(_,sc,C*(x-1),p-20,g),n||u(new wn(6,6,1,10).rotateZ(Math.PI/2),wf,C*(x+2.5),p-20,g)}}let d=new Zt(A,null),m=new wa;m.ray.direction.set(0,-1,0),d.material={side:bn};for(let g of[-1,1])if(u(new En(6,8,41).rotateX(.41),sc,g*40,52,77),!n)for(let p=0;p<5;p++)for(let x=0;x<2;x++){let y=-92+p*7,C=g*(18+x*9);m.ray.origin.set(C,120,y);let _=m.intersectObject(d,!1)[0],E=new Ca(1.6,6);E.applyQuaternion(new Ie().setFromUnitVectors(new N(0,0,1),_.face.normal)),u(E,kA,C,_.point.y+.45,y)}}let f=Rs(h);for(let d of h)d.dispose();return f.scale(.001,.001,.001)}var Tf=()=>new Se({vertexColors:!0,shininess:34,specular:2369072});function Rf(n,t){let e=[],i=[],s=[];function c(A,h,u=!1){let f=e.length/3;for(let[m,[g,p,x,y,C,_,E=0]]of A.entries()){let I=_===null?new St(0):new St(_),v=C*Math.cos(E),B=C*Math.sin(E);for(let M=0;M<h;M++){let S=2*Math.PI*M/h;if(e.push(n*(g+y*Math.cos(S)),p+v*Math.sin(S),x+B*Math.sin(S)),i.push(I.r,I.g,I.b),!m)continue;let b=f+m*h+M,w=f+m*h+(M+1)%h;s.push(b-h,w-h,b,b,w-h,w)}}let d=f+(A.length-1)*h;for(let m=1;m<h-1;m++)s.push(f,f+m+1,f+m),u||s.push(d,d+m,d+m+1)}c([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.01,.012,.038,.032,11581890],[.001,.01,.018,.035,.03,1053985]],t?6:8);for(let A=0;A<4;A++){let h=.033-A*.016,u=-.062+.002*A,f=-.037-.003*A;c([[h-.005,f,u+.005,.005,.005,null,-2.36],[h-.002,f+.006,u-.003,.007,.007,null,-2.04],[h,-.019,u,.0075,.008,null,-1.45],[h,-.004,u+.006,.008,.009,null,-.85],[h,.003,-.035,.008,.01,null]],t?4:5,!0)}c([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),n<0&&s.reverse();let l=new Lt;return l.setAttribute("position",new mt(e,3)),l.setAttribute("color",new mt(i,3)),l.setIndex(s),l.computeVertexNormals(),l}function OI(){let n=new be({vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},n}var GI=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function kI(n,t){let e=n?t?16:24:36,i=new pn(1,1,e,GI.length-1),s=i.attributes.position,r=a=>Math.exp(-a*a);GI.forEach(([a,c,l,A],h)=>{for(let u=0;u<=e;u++){let f=2*u/e-1,d=Math.PI*f*(.41+.59*f*f),m=-Math.sin(d)*c,g=Math.cos(d),p=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),x=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),y=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),C=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(h*(e+1)+u,m,a,A-l*g-Math.max(0,g)*(p+x+y+C))}});let o=i.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return i.computeVertexNormals(),i.userData.region=1,i}function zI(n,t){let e=new Uint8Array(n.attributes.position.count),i=0;for(let r of t){let o=i+r.attributes.position.count;e.fill(r.userData.region||0,i,o),i=o}n.setAttribute("region",new Ht(e,1)),n.setAttribute("bib",new Xe(new Float32Array(160),1));let s=new Se({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var HI=`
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
`;var HA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],zA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function VI(n,t,e){let i=new Lt;return i.setAttribute("position",new mt(n,3)),i.setAttribute("color",new mt(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function KI(n){let t=[],e=[],i=[],s=[],r=n?2:4;for(let a=0;a<7;a++)for(let c=0;c<HA.length;c++){let[l,A,h,u]=HA[c],f=zA[c],d=a===0?0:f,m=a===6?0:f;for(let g=-1;g<=r+1;g++){let p=g<0||g>r,x=Math.min(1,Math.max(0,g/r)),y=(a+d+x*(1-d-m))/7,C=(y-.5)*Math.PI,_=p?.013:g===0||g===r?.002:0,E=t.length/3;t.push(Math.sin(C)*(A-_),h+Math.cos(C)*(u-_),l-(p&&c>=5?.009:0));let I=p?.024:c===8?.18:g===0||g===r?.76:1;if(e.push(I,I,I),s.push(y,c/8),c&&g>=0){let v=E-r-3;i.push(v-1,E-1,E,v-1,E,v)}}}let o=VI(t,e,i);return o.setAttribute("uv",new mt(s,2)),o}function YI(n){let t=n?6:8,e=n?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],i=[],s=[],r=[],o=[];for(let A of e){let[h,u,f,d]=HA[A];for(let m=0;m<=t;m++){let g=m/t,p=Math.PI*(g-.5),x=i.length/3;i.push(u*Math.sin(p),f+d*Math.cos(p),h),o.push(g,A/8);let y=m===0||m===t?.38:1;s.push(y,y,y),A&&m&&r.push(x-t-2,x-1,x,x-t-2,x,x-t-1)}}let a=i.length/3;for(let A=0;A<e.length;A++){let[h,u,f]=HA[e[A]];for(let m of[-1,1])i.push(m*u,f,h),o.push(0,0),s.push(.025,.025,.025);let d=a+2*A;A&&r.push(d-2,d-1,d,d,d-1,d+1)}let c=(e.length-1)*(t+1);for(let A=1;A<t;A++)r.push(0,A,A+1,c,c+A+1,c+A);let l=VI(i,s,r);return l.setAttribute("uv",new mt(o,2)),l}function WI(){let t=new Uint8Array(262144);for(let i=0;i<256;i++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(i+.5)/256,a=r*7,c=Math.abs(a-3.5),l=o*8,A=Math.floor(l),h=zA[A]+(l-A)*(zA[A+1]-zA[A]),u=Math.abs(a-Math.round(a)),f=a>.5&&a<6.5&&u<h,d=1,m=0,g=0;(c>2.55&&o>.22+.17*(c-2.55)||c<.44&&o>.47+c*.32||c>1.6&&o>.68&&o<.76)&&(d=0,m=1),(c>2.55&&c<2.72&&o>.33&&o<.71||c<.41&&o>.73&&o<.76)&&(d=0,m=0,g=1);let p=f?.017:u<h+.048&&c<3?.54:1,x=4*(i*256+s);t[x]=Math.round(d*p*255),t[x+1]=Math.round(m*p*255),t[x+2]=Math.round(g*p*255),t[x+3]=255}let e=new Fe(t,256,256);return e.generateMipmaps=!0,e.minFilter=Le,e.magFilter=ue,e.needsUpdate=!0,e}function Df(n,t,e,i){n.setAttribute("trim",new Xe(new Float32Array(480),3).setUsage(ze));let s={vertexColors:!0,map:t,side:e?oe:bn},r=e&&!i?new Ws({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Se({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function qI(n,t,e,i,s){n.leftGlove=Rf(-1,e),n.rightGlove=Rf(1,e),t.leftGlove=t.rightGlove=OI();let r=e?8:16,o=1579814,a=790297,c=4408404,l=12813145,A=new Se({vertexColors:!0,shininess:20,specular:2236970}),h=[];function u(x,y){let C=new St(y),_=new Float32Array(x.attributes.position.count*3);for(let E=0;E<_.length;E+=3)C.toArray(_,E);x.setAttribute("color",new Ht(_,3)),h.push(x)}function f(x,y=A){n[x]=Rs(h),t[x]=x==="head"||x==="packHead"?zI(n[x],h):y;for(let C of h)C.dispose();h.length=0}function d(x,y,C,_,E,I,v,B=0){u(new vn(1,r,Math.max(5,r/2)).scale(E,I,v).rotateX(B).translate(y,C,_),x)}function m(x,y,C){u(new ri(new Vn(y.map(_=>new N(..._))),e?4:9,C,e?3:5),x)}function g(x,y){u(kI(x,e),y);let C=x?10:22,_=[.033,.026,.014,.005,-.017,-.024],E=new pn(1,1,C,_.length-1),I=[];for(let[v,B]of _.entries())for(let M=0;M<=C;M++){let S=2.82*(M/C-.5),b=Math.abs(Math.sin(S)),w=v>2?.016*Math.pow(b,4)+.014*Math.max(0,1-b*5):0;E.attributes.position.setXYZ(v*(C+1)+M,-.096*Math.sin(S),B+w,-.007-.116*Math.cos(S)+.05*B+4.8*B*B),I.push(0,v===0||v===_.length-1?0:1,0)}E.computeVertexNormals(),E.setAttribute("color",new mt(I,3)),E.userData.region=2,h.push(E)}g(!1,l),d(4139299,0,.015,.035,.092,.091,.085);for(let x of[-1,1]){let y=x*.087;d(l,y,-.021,.018,.016,.03,.019,-.2),m(o,[[y,.07,-.039],[y,-.022,-.009],[y*.77,-.071,.016],[y*.9,.069,.068]],.005),m(a,[[y*.77,-.071,.016],[y*.61,-.095,-.012],[y*.15,-.113,-.021]],.005),m(o,[[y,.019,-.065],[y*1.09,.019,-.026],[y*1.03,.005,.038]],.005)}d(a,0,.064,.012,.105,.086,.137,.18),d(o,0,.004,.115,.035,.015,.012),d(c,0,.004,.126,.015,.012,.005),f("head");{let x=(y,C,_,E,I,v,B)=>u(new vn(1,e?6:8,e?4:5).scale(E,I,v).translate(y,C,_),B);g(!0,16777215),x(0,.006,.043,.09,.088,.077,4730935),x(0,.065,.015,.104,.083,.135,2368821),x(0,.005,.123,.03,.014,.009,6711420);for(let y of[-1,1]){let C=.087*y;x(C,-.024,.013,.013,.027,.018,15128008),h.at(-1).userData.region=3;for(let[_,E]of[[new N(C,.05,-.05),new N(C*.88,-.081,.005)],[new N(C*.88,-.081,.005),new N(C,.05,.075)]]){let I=new wn(.005,.005,_.distanceTo(E),4,1,!0);I.applyQuaternion(new Ie().setFromUnitVectors(new N(0,1,0),E.clone().sub(_).normalize())),u(I.translate(..._.lerp(E,.5).toArray()),2434097)}}f("packHead")}n.helmet=YI(e),n.shell=KI(e);let p=WI();if(t.helmet=Df(n.helmet,p,!1,e),t.shell=Df(n.shell,p,!0,e),i){for(let x of[t.head,t.packHead])Ya(x,i,s,HI);e||Ya(t.shell,i,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}n.shoe=bf(e),t.shoe=Tf()}function JI(n,t,e,i,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],c=[],l=e?14:28;for(let d=0;d<r.length;d++){let[m,g,p,x]=r[d];for(let y=0;y<=l;y++){let C=y/l,_=(C-.5)*Math.PI*2,E=Math.sin(_),I=Math.cos(_),v=.014*Math.exp(-E*E*35)*Math.max(0,I),B=o.length/3;o.push(E*g,m,x+p*I-v),a.push(C,(m+.108)/.232),d&&y&&c.push(B-l-2,B-l-1,B-1,B-1,B-l-1,B)}}let A=new Lt;A.setAttribute("position",new mt(o,3)),A.setAttribute("uv",new mt(a,2)),A.setIndex(c),A.computeVertexNormals();let h=document.createElement("canvas"),u=e?256:512;h.width=4*u,h.height=6*u/4;let f=h.getContext("2d");i.forEach(([d,m,g],p)=>{f.save(),f.translate(p%4*u,Math.floor(p/4)*u/4),f.scale(u/1024,u/1024),f.beginPath(),f.rect(0,0,1024,256),f.clip(),f.fillStyle="#242739",f.fillRect(0,0,1024,256);for(let y of[-1,1]){f.beginPath(),f.moveTo(512+y*62,256),f.bezierCurveTo(512+y*145,164,512+y*87,70,512+y*78,0),f.lineTo(512+y*222,0),f.lineTo(512+y*230,256),f.closePath(),f.fillStyle="#32374c",f.fill(),f.strokeStyle="#151928",f.lineWidth=6,f.stroke(),f.lineWidth=1,f.strokeStyle="#53576a",f.stroke();let C=512+y*124;f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(C-21,112,42,8),f.fillStyle="#dae2e7",f.fillRect(C-13,125,26,4),f.beginPath(),f.moveTo(512+y*165,0),f.quadraticCurveTo(512+y*213,98,512+y*178,250),f.lineWidth=9,f.strokeStyle="#"+g.toString(16).padStart(6,"0"),f.stroke();let _=f.createRadialGradient(512+y*59,130,4,512+y*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),f.fillStyle=_,f.fillRect(300,0,424,256)}f.strokeStyle="#121626",f.lineWidth=3,f.beginPath(),f.moveTo(512,136),f.lineTo(512,256),f.stroke(),f.textAlign="center",f.fillStyle="#efeff4",f.font="italic 900 36px Arial",f.fillText(d,512,109,158),f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(470,115,84,4);let x=f.createLinearGradient(0,0,0,256);x.addColorStop(0,"#0a0f27bd"),x.addColorStop(.32,"#00000000"),x.addColorStop(.63,"#00000000"),x.addColorStop(.93,"#070916bc"),f.fillStyle=x,f.fillRect(0,0,1024,256),f.restore()}),t.bibPanel=s(A,new Se({shininess:13,specular:1513504}),h,4,6),e&&(t.bibPanel.map.anisotropy=1),n.bibPanel=A}function XI(n,t,e=!1){n.packShoe=bf(e,!0),t.packShoe=Tf()}import{gears as CS,sprockets as yS}from"./gearing.js";var gr=Math.PI*2,Po=.0127,rc=.057,Qf=50,jI=23,$I=Qf/jI,Ff=n=>.039+yS.indexOf(n)*.00348,Lf=n=>n===50?rc:.048;function t1({front:n,rear:t}){let e=Lf(n),i=Ff(t),s=[{x:e,y:.32,z:.03,r:n*Po/gr},{x:i,y:.344,z:.51,r:t*Po/gr},{x:i,y:0,z:.504,r:-11*Po/gr},{x:i,y:0,z:0,r:12*Po/gr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let c=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(c),s[3].z=s[2].z+.095*Math.sin(c),e1(!0,s).at(-1).distance<120*Po?r=c:o=c}return s}var Oo=t1({front:Qf,rear:jI}),Nf=CS.map(t1);function e1(n,t=Oo){let e=t.map(({y:r,z:o,r:a},c)=>{let l=t[(c+1)%t.length],A=l.y-r,h=l.z-o;return Math.atan2(h,A)-Math.acos((a-l.r)/Math.hypot(A,h))}),i=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:c}=t[r],l=e[(r+3)%4],A=Math.sign(c),h=A*((A*(e[r]-l)+gr)%gr),u=t[r].x??rc,f=Math.ceil(Math.abs(h)*(n?4:8));for(let d=0;d<=f;d++){let m=l+h*d/f,g=Math.cos(m),p=Math.sin(m),x=o+g*c,y=a+p*c;d?s+=Math.abs(h*c)/f:r&&(s+=Math.hypot(x-i.at(-1).y,y-i.at(-1).z,u-i.at(-1).x)),i.push({x:u,y:x,z:y,ny:g,nz:p,distance:s,wheel:r})}}return s+=Math.hypot(i[0].y-i.at(-1).y,i[0].z-i.at(-1).z,i[0].x-i.at(-1).x),i.push({...i[0],distance:s}),i}function _S(){let n=new Uint8Array(4096);for(let e=0;e<16;e++)for(let i=0;i<64;i++){let s=((i+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:i<32?182:145;n.set([a,a+2,a+5,255],(e*64+i)*4)}let t=new Fe(n,64,16);return t.colorSpace=ge,t.wrapS=ke,t.magFilter=ue,t.minFilter=Le,t.generateMipmaps=!0,t.needsUpdate=!0,t}function n1(n,t,e){n.driveChain=ZI(e,Oo);let i=Nf.map(s=>ZI(e,s));n.driveChain.userData.select=s=>i[s]??n.driveChain,t.driveChain=new Se({map:_S(),shininess:42,specular:3685698})}function ZI(n,t){let e=e1(n,t),i=e.at(-1).distance,s=Math.round(i/(Po*2)),r=[],o=[],a=[],c=[],l=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:h,y:u,z:f,ny:d,nz:m,distance:g}of e)for(let p=0;p<4;p++){let x=l[p],y=l[(p+1)%4],C=(x[0]+y[0])*.5,_=(x[1]+y[1])*.5,E=r.length/3;for(let[I,v]of[x,y])r.push(h+I*.0031,u+d*v*.0042,f+m*v*.0042),o.push(C,_*d,_*m),a.push(g*s/i,v*.5+.5);E>=8&&c.push(E-8,E-7,E,E,E-7,E+1)}let A=new Lt;return A.setAttribute("position",new mt(r,3)),A.setAttribute("normal",new mt(o,3)),A.setAttribute("uv",new mt(a,2)),A.setIndex(c),A}function i1(n){let t=n*Qf/(2*gr);return t-Math.floor(t)}import{saddleRise as oc,carbonTyre as s1}from"./bike-fit.js";import{saddleRise as ES}from"./bike-fit.js";var Uf=[[28,8,945,6,0,0],[36,18,946,11,0,0],[64,21,948,13,1,0],[114,22,950,14,3,0],[155,27,951,15,5,0],[187,40,952,16,7,0],[220,63,953,17,8,0],[244,73,954,16,9,0],[263,75,955,15,10,4],[282,70,958,13,10,10],[292,60,959,9,9,15],[296,49,959,5,7,16]];function VA(n,t=!1){let e=t?n?4:6:n?8:20,i=[],s=[],r=[],o=t?n?[1,7,11]:[1,4,7,11]:n?[0,1,3,4,6,8,10,11]:Uf.keys(),a=0;for(let l of o){let[A,h,u,f,d,m]=Uf[l];for(let g=0;g<e;g++){let p=2*Math.PI*g/e,x=Math.cos(p),y=Math.sin(p),C=d*Math.max(0,1-4*x*x),_=4*x*x*(1-x*x);if(i.push(h*x/1e3,ES+(u+f*y-C)/1e3,(A+m*_)/1e3),s.push(g/e,l/(Uf.length-1)),a){let E=(a-1)*e+g,I=(a-1)*e+(g+1)%e;r.push(E,I,E+e,I,I+e,E+e)}}a++}for(let l of[0,a-1]){let A=l*e;for(let h=0;h<e/2;h++){let u=A+h,f=u+1,d=A+(e-h)%e,m=A+e-h-1;u!==d&&r.push(u,l?f:d,l?d:f),f!==m&&r.push(d,l?f:m,l?m:f)}}let c=new Lt;return c.setAttribute("position",new mt(i,3)),c.setAttribute("uv",new mt(s,2)),c.setIndex(r),c.computeVertexNormals(),c}import{sprockets as vS,wheelRadius as MS}from"./gearing.js";function KA(n){let t=new N(0,1,0),e=new N,i=new N,s=new Ie,r={parts:[],frontParts:[],rotating:!1,paint:o,tube:a};function o(c,l){c.userData.tint=l,(r.rotating?r.frontParts:r.parts).push(c)}function a(c,l,A,h,u=A,f=n,d=!1){e.fromArray(l).sub(i.fromArray(c)),i.addScaledVector(e,.5);let m=new wn(u,A,e.length(),f,1,!d);m.applyQuaternion(s.setFromUnitVectors(t,e.normalize())),o(m.translate(i.x,i.y,i.z),h)}return r}function YA(n,t){let e=Rs(n),i=e.attributes.position.count,s=new Float32Array(i*3),r=t==null?null:new Uint8Array(i),o=new St,a=0;for(let c of n){let l=a+c.attributes.position.count,A=c.userData.tint;r&&A===t&&r.fill(1,a,l),o.set(A);for(let h=a;h<l;h++)o.toArray(s,h*3);a=l,c.dispose()}return n.length=0,e.setAttribute("color",new Ht(s,3)),r&&e.setAttribute("teamPaint",new Ht(r,1)),e}function r1(n,t,e){let i=N,s=Math.PI,r=2*s,o=1382691,a=3290691,c=1053207,l=15987695,A=9804450,h=16763909,u=e?6:12,f=e?24:48,d=KA(u),{parts:m,frontParts:g,paint:p,tube:x}=d,y=e?new Se({vertexColors:!0,shininess:50}):new Ws({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Se({vertexColors:!0,shininess:21,specular:3684410});function _(Y,X=C,K=m){let j=Y==="carbonFork"||Y==="carbonFrame"||Y==="carbonWheel";n[Y]=YA(K,j?h:null),t[Y]=X}function E(Y,X,K,j,ut=f){x([Y-K/2,0,0],[Y+K/2,0,0],X,j,X,ut,!0)}function I(Y,X,K,j=10){let ut=new Vn(Y.map(ct=>new i(...ct)));p(new ri(ut,e?Math.ceil(j*.65):j,X,u),K)}function v(Y,X,K,j,ut,ct,yt,Mt=0){p(new vn(1,u+2,e?5:8).scale(j,ut,ct).rotateX(Mt).translate(Y,X,K),yt)}let B=[0,.32,.03],M=[0,.795,.147],S=[0,.712,-.442],b=[0,.868,-.395];x(B,M,.035,h,.022),x(M,[0,.93+oc,.185],.017,o,.014),x(B,S,.039,h,.031),x(S,b,.03,o,.024),x(M,b,.019,o,.025),d.rotating=!0,x(b,[0,.91,-.382],.018,a),x([0,.91,-.382],[0,.93,-.528],.021,a,.016),x([-.185,.93,-.528],[.185,.93,-.528],.015,a),d.rotating=!1,x([-.065,.32,.03],[.065,.32,.03],.036,o,.036,u,!0);for(let Y of[-1,1]){let X=[Y*.074,.344,.51],K=[Y*.045,.344,-.51],j=Y*.207;x(X,[Y*.019,.728,.132],.009,h,.014),x(X,[Y*.039,.32,.03],.01,o,.019),d.rotating=!0,x(K,[Y*.02,.712,-.442],.012,h,.021),d.rotating=!1,x([Y*.019,.728,.132],M,.014,h,.017),x([Y*.055,.344,.51],[Y*.074,.344,.51],.015,A,.011,u,!0),d.rotating=!0,I([[Y*.164,.93,-.528],[j,.93,-.557],[j,.914,-.607],[j,.84,-.612],[j,.789,-.535],[j,.785,-.438]],.015,c,15),x([j,.898,-.59],[j,.96,-.617],.021,a,.014),v(j,.952,-.613,.017,.016,.018,c),v(j,.917,-.602,.021,.023,.031,a,.3),x([j,.785,-.442],[j,.785,-.436],.015,a,.015,u,!0),x([j,.916,-.618],[j,.812,-.637],.009,A,.005),e||I([[j,.923,-.56],[Y*.149,.86,-.54],[Y*.072,.829,-.34],[0,.755,-.415]],.002,c),d.rotating=!1;let ut=[Y*.021,.92+oc,.185];x(ut,[Y*.014,.945+oc,.101],.0035,A,.0035,6),x(ut,[Y*.042,.948+oc,.267],.0035,A,.0035,6)}let w=.92+oc;x([-.025,w,.185],[.025,w,.185],.01,a,.01,e?5:8,!0),p(VA(e),o);for(let[,Y,X,K]of ic){let j=Math.cos(K),ut=Math.sin(K),ct=Math.sign(K),yt=(Et,Xt,Ut=0)=>[Ut,Y+Et*j-ct*Xt*ut,X+Et*ut+ct*Xt*j],Mt=(Et,Xt,Ut=.004,Nt=a)=>x(Et,Xt,Ut,Nt,Ut,e?4:6);Mt(yt(-.135,.044),yt(.005,.044),.006),Mt(yt(-.136,.044),yt(-.136,-.012));for(let Et of[-.105,-.041])Mt(yt(Et,.04),yt(Et,.068),.006,A);for(let Et of[-1,1]){let Xt=yt(-.116,0,Et*.041),Ut=yt(-.012,0,Et*.041);Mt(yt(-.127,.044),Xt),Mt(Xt,Ut),Mt(Ut,yt(.002,.044))}}let R=[.085,.302,.535];x([.078,.344,.51],R,.009,a,.013),x([.076,.344,.51],[.087,.344,.51],.011,A,.011,u,!0);for(let[Y,X,K]of[[-.51,.18,-.04],[.51,-.79,-.066]]){d.rotating=Y<0;let j=.344+.072*Math.cos(X),ut=Y+.072*Math.sin(X),ct=(K-.034)/2;p(new En(.028+Math.abs(K+.034),.026,.053).rotateX(X).translate(ct,j,ut),o),e||p(new En(.004,.012,.032).rotateX(X).translate(K-.014,j,ut),A)}d.rotating=!1;let F=m.reduce((Y,X)=>Y+X.attributes.position.count,0);function L(Y){let X=Y[2].x??.057,K=[X+.016,Y[2].y,Y[2].z];for(let j of[-.011,.011])x([R[0],R[1],R[2]+j],[K[0],K[1],K[2]+j],.007,o);x([X+.008,Y[2].y,Y[2].z],K,.014,a,.017,u,!0);for(let j of[-1,1]){let ut=X+j*.007;x([ut,Y[2].y,Y[2].z],[ut,Y[3].y,Y[3].z],.006,a,.005)}for(let{y:j,z:ut,r:ct}of Y.slice(2)){let yt=Math.abs(ct)-.003;x([X-.002,j,ut],[X+.002,j,ut],yt,c,yt,e?10:18,!0),x([X-.009,j,ut],[X+.009,j,ut],.007,A,.007,u,!0),x([X+.009,j,ut],[X+.011,j,ut],.004,c,.004,6,!0)}}L(Oo),_("carbonFrame",y);let Q=n.carbonFrame,P=["position","normal"],k=P.map(Y=>Q.attributes[Y].array.slice(F*3)),G=Nf.map(Y=>{L(Y);let X=P.map(K=>GA(m.map(j=>j.attributes[K])).array);for(let K of m)K.dispose();return m.length=0,X}),W;Q.userData.setGear=Y=>{if(W===Y)return;W=Y;let X=G[Y]??k;for(let K=0;K<P.length;K++){let j=Q.attributes[P[K]];j.array.set(X[K],F*3),j.clearUpdateRanges(),j.addUpdateRange(F*3,X[K].length),j.needsUpdate=!0}},n1(n,t,e),W0(n,t,F,G,k),_("carbonFork",t.rivalFrame,g);let q=Y=>[0,Y,0];x(q(-.134),q(.035),.037,l,.038,u,!0),x(q(-.102),q(-.045),.039,o),x(q(.014),q(.036),.039,h),x(q(.035),q(.067),.038,l,.029),x(q(.067),q(.085),.029,o,.016,u,!0),x(q(.085),q(.105),.009,h,.01,u,!0),_("bidon"),p(new Ys(MS-s1,s1,e?5:8,f).rotateY(s/2),c);let rt=new Ks([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([Y,X])=>new Dt(Y,X)),f).rotateZ(s/2);p(rt,a),E(0,.015,.085,A,u);for(let Y of[-1,1]){let j=function(ut,ct){if(Y>0){let yt=ut.index.array;for(let Mt=0;Mt<yt.length;Mt+=3)[yt[Mt],yt[Mt+1]]=[yt[Mt+1],yt[Mt]];ut.computeVertexNormals()}p(ut,ct)},X=-.034+Y*9e-4,K=(ut,ct,yt,Mt=0,Et=r)=>new xi(ut,ct,yt,1,Mt,Et).rotateY(-s/2).translate(X,0,0);j(K(.063,.08,e?18:36),11383477),j(K(.013,.027,e?12:24),a);for(let ut=0;ut<6;ut++){let ct=r*ut/6;j(K(.026,.064,3,ct,.17),5856868)}}for(let Y=0;Y<3;Y++)for(let X of[-1,1]){let K=r*Y/3;p(new xi(.296,.307,e?4:8,1,K,.39).rotateY(X*s/2).translate(X*.012,0,0),l),p(new xi(.296,.307,3,1,K+.42,.105).rotateY(X*s/2).translate(X*.012,0,0),h)}let H=m[0].index.count;_("carbonWheel",Ja(C)),n.carbonWheel.userData.shadowIndices=H;for(let[Y,X]of vS.entries())E(Ff(X),X*.0127/r-.0016,.0016,Y%2?A:7830918,e?10:20);E(.056,.016,.038,o,u);for(let Y=0;Y<5;Y++){let X=r*Y/5;x([.074,.013*Math.cos(X),.013*Math.sin(X)],[.076,.013*Math.cos(X),.013*Math.sin(X)],.003,A,.003,5,!0)}_("cassette");function $(Y,X,K,j){for(let ut of[-1,1])p(new xi(Y,X,f).rotateY(ut*s/2).translate(K+ut*.002,0,0),j);x([K-.002,0,0],[K+.002,0,0],X,j,X,f)}$(.073,.096,rc,c),$(.096,.1,rc,A),$(.056,.067,Lf(34),a),E(.06,.037,.022,a,u);for(let Y=0;Y<5;Y++){let X=r*Y/5,K=(j,ut)=>[j,ut*Math.cos(X),ut*Math.sin(X)];x(K(.063,.025),K(.06,.081),.014,a,.009),x(K(.051,.078),K(.07,.078),.004,A,.004,6,!0)}for(let Y of[-1,1])x([Y*.077,0,0],[Y*.078,Y*.169,0],.018,o,.012),x([Y*.078,Y*.169,0],[Y*.114,Y*.169,0],.007,A);_("crankset")}import{wheelRadius as mr}from"./gearing.js";import{saddleRise as o1,raceTyre as Pf}from"./bike-fit.js";function BS(n){let t=[],e=[],i=[];for(let r=0;r<n;r++){let o=r*2*Math.PI/n,a=-Math.cos(o),c=-Math.sin(o),l=(r+1)%n;for(let A=0;A<3;A++){let h=A-1,u=mr-(h?.042:0);t.push(h*Pf,u*a,u*c),h?e.push(h,0,0):e.push(0,a,c);let f=(A+1)%3,d=r*3,m=l*3;i.push(d+A,m+A,d+f,d+f,m+A,m+f)}}let s=new Lt;return s.setAttribute("position",new mt(t,3)),s.setAttribute("normal",new mt(e,3)),s.setIndex(i),s}function a1(n,t,e){let a=new Se({vertexColors:!0,shininess:39,specular:5133148}),c=KA(e?4:6),{parts:l,frontParts:A,paint:h,tube:u}=c;function f(w,R,F=l){for(let L of F)L.deleteAttribute("uv");n[w]=YA(F,R?16777215:null),t[w]=R?Ja(R):a}let d=e?3:6,m=[0,.32,.03],g=[0,.79,.15],p=[0,.86,-.39],x=[0,.945,-.533];for(let w of[-1,1]){let R=[w*.062,.344,.51],F=[w*.046,.344,-.51];if(u(R,g,.009,16777215,.015,d),u(R,m,.012,2106411,.023,d),c.rotating=!0,u(F,p,.011,16777215,.024),u(x,[w*.208,.945,-.533],.017,1315606),!e){let L=w*.208,Q=new Vn([new N(L,.945,-.533),new N(L,.922,-.603),new N(L,.85,-.613),new N(L,.795,-.54),new N(L,.79,-.435)]);h(new ri(Q,7,.015,4),1315606),u([L,.911,-.599],[L,.962,-.62],.022,2106411,.014,5),u([L,.923,-.617],[L,.825,-.641],.008,8949396,.004,4)}c.rotating=!1}u(m,g,.033,16777215,.024,d),u(g,[0,.952+o1,.19],.018,2106411,.018,d),u(g,p,.02,2106411,.026,d),c.rotating=!0,u(p,x,.018,2106411),c.rotating=!1,f("raceFork",a,A),h(VA(e,!0),1315606),u(m,p,.039,16777215,.029,d),u([-.077,.32,.03],[.077,.32,.03],.022,2106411,.022,d);let[y,C,,_]=Oo;u([y.x-.005,y.y,y.z],[y.x+.005,y.y,y.z],y.r,2106411,y.r,e?8:20),u([.039,C.y,C.z],[.065,C.y,C.z],.06,8949396,.022,e?6:14);let E=l.reduce((w,R)=>w+R.index.count,0),I=[C.x,C.y+C.r,C.z],v=[C.x,_.y-_.r,_.z],B=e?.005:.004;u([y.x,y.y+y.r,y.z],I,B,8949396,B,d),u([y.x,y.y-y.r,y.z],v,B,8949396,B,d),u(v,[C.x,C.y,C.z],.012,2106411,.014,d),f("frameset",a),n.frameset.userData.shadowIndices=E;let M=BS(e?10:12);for(let w of[-.51,.51]){h(M.clone().translate(0,mr,w),1315606);let R=w<0?.046:.062;u([-R,mr,w],[R,mr,w],.017,8949396,.017,3)}for(let w of[-1,1]){let R=[w*.062,mr,.51];u(R,[w*.014,g[1],g[2]],.01,16777215,.014,3),u(R,[w*.024,m[1],m[2]],.012,2106411,.017,3),u([w*.046,mr,-.51],[w*.021,p[1],p[2]],.011,16777215,.018,3)}for(let[w,R,F,L=2106411]of[[g,p,.023],[g,m,.025,16777215],[m,p,.031,16777215],[g,[0,.95+o1,.19],.02],[p,x,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])u(w,R,F,L,F,3);f("bunchFrame",new be({vertexColors:!0}));let S=e?16:28;h(new Ys(mr-Pf,Pf,e?4:6,S).rotateY(Math.PI/2),1315606);let b=l[0].index.count;if(!e)for(let w of[-1,1]){u([w*.008,0,0],[w*.013,0,0],.278,3356483,.316,S);let R=l.at(-1),F=R.index.array;for(let L=0;L<F.length;L+=3){let Q=F[L];F[L]=F[L+1],F[L+1]=Q}R.computeVertexNormals()}u([-.05,0,0],[.05,0,0],.017,8949396),f("raceWheel"),n.raceWheel.userData.shadowIndices=b,n.distantBall=new vn(1,e?5:6,e?3:4)}function WA(n,t,e,i){return new Re({side:bn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:n},stoneMap:{value:i?.map},surfaceMap:{value:e?.map},weather:We},defines:e?{NEAR_GROUND:1}:{},vertexShader:PA+(e?"":sm)+`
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
    float density=weather<.5?.000106:${UA};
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
  }`,fragmentShader:NA+(e?DA:"")+LA+(e?vo+xA+CA:"")+`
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
    gl_FragColor=vec4(mix(ground,weather>.5?${ec}:mix(vec3(.61,.72,.85),vec3(.88,.89,.89),smoothstep(.19,.74,tint.g)),tint.g),1.);
  }`})}import{firstAtOrBehind as SS}from"./field-order.js";var ts=256,li=512,c1=4,wS=48;function l1(){let n={value:null},t={value:0},e,i,s,r,o,a,c,l=0,A,h,u,f,d=!1;function m(y,C,_){h.min.x=Math.min(h.min.x,C),h.max.x=Math.max(h.max.x,_),h.min.y=Math.min(h.min.y,y),h.max.y=Math.max(h.max.y,y+1)}function g(y){if(!e)return;let C=n.value;if(d)C.needsUpdate=!0,y.initTexture(C),d=!1;else if(!h.isEmpty())y.copyTextureToTexture(A,C,h,h.min);else return;h.makeEmpty()}function p(){r=new Uint8Array(ts*li),o=new Float64Array(176),a=new Float32Array(176),c=new Uint32Array(176),u=new Uint16Array(li),f=new Uint16Array(li),h=new ba,A=new Fe(r,ts,li,Ve);let y=new Fe(r,ts,li,Ve);y.wrapT=ke,y.magFilter=y.minFilter=ue,n.value=y}function x(y,C=y.group){if(y.weather!==2){e=null;return}r||p();let _=Math.floor((y.p.s-wS)*c1),E=e!==y||y.time<i||_<s||_>=s+li;if(!E&&y.time===i&&_===s)return;if(E)d=!0,r.fill(0),u.fill(ts),f.fill(0),c.fill(0),l=1;else for(let b=s;b<_;b++){let w=b&li-1,R=u[w],F=f[w];if(R>=F)continue;let L=w*ts;r.fill(0,L+R,L+F),m(w,R,F),u[w]=ts,f[w]=0}s=_,t.value=y.p.s,e=y,i=y.time,l++;let I=t.value-50,v=t.value+84,B=!E&&y.maxAdvance!=null,M=B?SS(C,v):0,S=B?I-y.maxAdvance-.001:-1/0;for(let b=M;b<C.length;b++){let w=C[b];if(w.previous<S)break;if(w.s<I||w.s>v)continue;let R=w.id,F=Math.max(-.26,Math.min(.26,Math.atan2(w.crossSpeed||0,Math.max(3,w.v)))),L=(w.s-.51*Math.cos(F))*c1-.5,Q=(w.x-.51*Math.sin(F))*32+ts/2-.5,P=c[R]===l-1?o[R]:NaN,k=a[R];if(c[R]=l,o[R]=L,a[R]=Q,!(L>P)||P>=_+li||L<_||L-P>li)continue;let G=Math.min(Math.floor(L),_+li-1);for(let W=Math.max(_,Math.floor(P)+1);W<=G;W++){let q=k+(Q-k)*((W-P)/(L-P)),rt=W&li-1,H=rt*ts,$=Math.max(0,Math.ceil(q-1.6)),Y=Math.min(ts,Math.floor(q+1.6)+1);if(!($>=Y)){for(let X=$;X<Y;X++){let K=(X-q)/1.6,j=H+X;r[j]=Math.min(255,r[j]+Math.round((1-K*K)*137))}u[rt]=Math.min(u[rt],$),f[rt]=Math.max(f[rt],Y),m(rt,$,Y)}}}}return{texture:n,focus:t,update:x,flush:g}}import{direction as bS}from"./race.js";var qn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],TS=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],A1=qn.map((n,t)=>bS(n)+TS[t]*Math.PI/180),u1=qn.at(-1);function f1(n){return n<0||n>=u1}function h1(n){if(f1(n))return-1;let t=0;for(;qn[t+1]<=n;)t++;return t}function RS(n){let t=new Map;function e(i){for(let[s,r]of t)i>=0&&s>=i&&s<i+3||(r.controller.abort(),r.texture&&$a(r.texture),t.delete(s));if(!(i<0)){for(let s=i;s<Math.min(i+3,qn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=n(qn[s],r.controller.signal).then(o=>{t.get(s)!==r?$a(o):r.texture=o}).catch(()=>{})}return t.get(i)?.ready}}return{move:e,get:i=>t.get(i)?.texture,count:()=>t.size}}function d1(n,t,e){let i=RS(async(A,h)=>{let u=await TA("d618/"+A+".webp",t,h,1280,736),f=new Ye(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=ue,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new Dt},travel:{value:new Dt}},r=new Zt(new vn(450,32,18),new Re({side:tn,uniforms:s,depthWrite:!1,depthTest:!1,blending:ro,blendSrc:Ra,blendDst:Da,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new kn;o.renderOrder=-5,o.add(r),n.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let c=h1(e);a.hidden=!0,r.visible=!1;let l=(A,h,u=!1)=>{if(c<0&&f1(A))return!1;(c<0||A<qn[c]||A>=qn[c+1])&&(c=h1(A),i.move(c));let f=i.get(c),d=i.get(c+1),m=!u&&c>=0&&!!(f||d);if(m!==r.visible&&(r.visible=m,a.hidden=!m),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(h.position),r.updateMatrixWorld();let g=(A-qn[c])/(qn[c+1]-qn[c]),p=f&&d?sn.smoothstep(g,.28,.72):0,x=!f||p===1,y=x?c+1:c;return s.first.value=x?d:f,s.second.value=d||null,s.blend.value=x?0:p,s.axis.value.set(A1[y],A1[c+1]),s.travel.value.set(A-qn[y],A-qn[c+1]),s.alpha.value=1-sn.smoothstep(A,817,u1),A<817};return l.ready=i.move(c),l}var qA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=i,this.workers[s].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var Ir=class{constructor(t,e,i,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,s)}},wQ=new Uint8Array([0]),Mn=[171,75,84,88,32,50,48,187,13,10,26,10];function p1(n){return new TextDecoder().decode(n)}function g1(n){let t=new Uint8Array(n.buffer,n.byteOffset,Mn.length);if(t[0]!==Mn[0]||t[1]!==Mn[1]||t[2]!==Mn[2]||t[3]!==Mn[3]||t[4]!==Mn[4]||t[5]!==Mn[5]||t[6]!==Mn[6]||t[7]!==Mn[7]||t[8]!==Mn[8]||t[9]!==Mn[9]||t[10]!==Mn[10]||t[11]!==Mn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,s=new Ir(n,Mn.length,i,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),l=s._nextUint64(),A=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new Ir(n,Mn.length+i,h,!0);for(let W=0,q=Math.max(e.levelCount,1);W<q;W++)e.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new Ir(n,r,o,!0);f._skip(4);let d=f._nextUint16(),m=f._nextUint16(),g=f._nextUint16(),p=f._nextUint16(),x={vendorId:d,descriptorType:m,versionNumber:g,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},y=(p/4-6)/4;for(let W=0;W<y;W++){let q={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&q.channelType?(q.sampleLower=f._nextInt32(),q.sampleUpper=f._nextInt32()):(q.sampleLower=f._nextUint32(),q.sampleUpper=f._nextUint32()),x.samples[W]=q}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(x);let C=new Ir(n,a,c,!0);for(;C._offset<c;){let W=C._nextUint32(),q=C._scan(W),rt=p1(q);if(e.keyValue[rt]=C._nextUint8Array(W-q.byteLength-1),rt.match(/^ktx/i)){let H=p1(e.keyValue[rt]);e.keyValue[rt]=H.substring(0,H.lastIndexOf("\0"))}C._skip(W%4?4-W%4:0)}if(A<=0)return e;let _=new Ir(n,l,A,!0),E=_._nextUint16(),I=_._nextUint16(),v=_._nextUint32(),B=_._nextUint32(),M=_._nextUint32(),S=_._nextUint32(),b=[];for(let W=0,q=Math.max(e.levelCount,1);W<q;W++)b.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let w=l+_._offset,R=w+v,F=R+B,L=F+M,Q=new Uint8Array(n.buffer,n.byteOffset+w,v),P=new Uint8Array(n.buffer,n.byteOffset+R,B),k=new Uint8Array(n.buffer,n.byteOffset+F,M),G=new Uint8Array(n.buffer,n.byteOffset+L,S);return e.globalData={endpointCount:E,selectorCount:I,imageDescs:b,endpointsData:Q,selectorsData:P,tablesData:k,extendedData:G},e}var ac,Ne,Go,Ti,Of={env:{emscripten_notify_memory_growth:n=>{Go=new Uint8Array(Ne.exports.memory.buffer),Ti=new DataView(Go.buffer)}}},I1=class{init(){return ac||(typeof fetch<"u"?ac=fetch(`data:application/wasm;base64,${m1}`).then(n=>n.arrayBuffer()).then(n=>WebAssembly.instantiate(n,Of)).then(this._init):ac=WebAssembly.instantiate(Buffer.from(m1,"base64"),Of).then(this._init),ac)}_init(n){Ne=n.instance,Of.env.emscripten_notify_memory_growth(0)}decode(n,t=0){if(!Ne)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=n.byteLength,i=Ne.exports.malloc(e);if(Go.set(n,i),t===0&&(t=Number(Ne.exports.ZSTD_findDecompressedSize(i,e))),t===-1){Ne.exports.free(i);let a=[];for(let h of this.decodeStreaming([n]))a.push(h);if(a.length===1)return a[0];let c=a.reduce((h,u)=>h+u.byteLength,0),l=new Uint8Array(c),A=0;for(let h of a)l.set(h,A),A+=h.byteLength;return l}let s=Ne.exports.malloc(t),r=Ne.exports.ZSTD_decompress(s,t,i,e),o=Go.slice(s,s+r);return Ne.exports.free(i),Ne.exports.free(s),o}*decodeStreaming(n){if(!Ne)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Ne.exports.ZSTD_DStreamInSize(),e=Ne.exports.malloc(t),i=Ne.exports.ZSTD_DStreamOutSize(),s=Ne.exports.malloc(i),r=Ne.exports.ZSTD_createDCtx(),o=4,a=4,c=Ne.exports.malloc(12),l=Ne.exports.malloc(12),A=0;for(let h of n){let u=Ne.exports.malloc(h.byteLength);for(Go.set(h,u),Ti.setInt32(c,u,!0),Ti.setInt32(c+o,h.byteLength,!0),Ti.setInt32(c+o+a,0,!0);Ti.getUint32(c+o+a,!0)<Ti.getUint32(c+o,!0);){Ti.setInt32(l,s,!0),Ti.setInt32(l+o,i,!0),Ti.setInt32(l+o+a,0,!0),A=Ne.exports.ZSTD_decompressStream(r,l,c);let f=Ti.getUint32(l+o+a,!0);yield Go.slice(s,s+f)}Ne.exports.free(u)}if(Ne.exports.ZSTD_freeDCtx(r),Ne.exports.free(e),Ne.exports.free(s),Ne.exports.free(c),Ne.exports.free(l),A!==0)throw new Error("Incomplete stream, more data expected.")}},m1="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var x1="display-p3",C1="display-p3-linear";var QQ={...pe.spaces[ge],outputColorSpaceConfig:{drawingBufferColorSpace:ge,toneMappingMode:"extended"}};var PS=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),OS=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Gf=new WeakMap,kf=0,zf,es=class n extends Yi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new qA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new qs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new qs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,s;this.transcoderPath===""?(i=t.loadAsync(OS),s=e.loadAsync(PS)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,s]).then(([r,o])=>{let a=n.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(n.EngineFormat),"let _EngineType = "+JSON.stringify(n.EngineType),"let _TranscoderFormat = "+JSON.stringify(n.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(n.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),l})}),kf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),kf++}return this.transcoderPending}load(t,e,i,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new qs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},i,s)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Gf.has(t))return Gf.get(t).promise.then(e).catch(i);this._createTexture(t).then(s=>e?e(s):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:s,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:A}}=t;if(i==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new $r(r,c,l);else{let u=r[0].mipmaps;h=e.layerCount>1?new ga(u,o,a,e.layerCount,c,l):new fs(u,o,a,c,l)}return h.minFilter=r[0].mipmaps.length===1?ue:Le,h.magFilter=ue,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=Ax(e),h.premultiplyAlpha=!!(A&1),h}async _createTexture(t,e={}){let i=g1(new Uint8Array(t)),s=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return zS(i);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,i));return Gf.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),kf--}};es.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};es.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};es.EngineFormat={RGBAFormat:nn,RGBA_ASTC_4x4_Format:ji,RGB_BPTC_UNSIGNED_Format:po,RGBA_BPTC_Format:ys,RGBA_ETC2_EAC_Format:sr,RGBA_PVRTC_4BPPV1_Format:xs,RGBA_S3TC_DXT5_Format:Zi,RGB_ETC1_Format:Ao,RGB_ETC2_Format:ir,RGB_PVRTC_4BPPV1_Format:lo,RGBA_S3TC_DXT1_Format:Xi};es.EngineType={UnsignedByteType:ie,HalfFloatType:en,FloatType:qe};es.BasisWorker=function(){let n,t,e,i=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":n=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:g,buffers:p,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}},p)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function a(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(d){let m=new e.KTX2File(new Uint8Array(d));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(m.isUASTC())p=o.UASTC;else if(m.isETC1S())p=o.ETC1S;else if(m.isHDR())p=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let x=m.getWidth(),y=m.getHeight(),C=m.getLayers()||1,_=m.getLevels(),E=m.getFaces(),I=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:B,engineFormat:M,engineType:S}=h(p,x,y,I);if(!x||!y||!_)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let b=[],w=[];for(let R=0;R<E;R++){let F=[];for(let L=0;L<_;L++){let Q=[],P,k;for(let W=0;W<C;W++){let q=m.getImageLevelInfo(L,W,R);R===0&&L===0&&W===0&&(q.origWidth%4!==0||q.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(P=q.origWidth,k=q.origHeight):(P=q.width,k=q.height);let rt=new Uint8Array(m.getImageTranscodedSizeInBytes(L,W,0,B)),H=m.transcodeImage(rt,L,W,R,B,0,-1,-1);if(S===s.HalfFloatType&&(rt=new Uint16Array(rt.buffer,rt.byteOffset,rt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(rt)}let G=f(Q);F.push({data:G,width:P,height:k}),w.push(G.buffer)}b.push({mipmaps:F,width:x,height:y,format:M,type:S})}return g(),{faces:b,buffers:w,width:x,height:y,hasAlpha:I,dfdFlags:v,format:M,type:S}}let l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[o.ETC1S]:l.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[o.UASTC]:l.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function h(d,m,g,p){let x=A[d];for(let y=0;y<x.length;y++){let C=x[y];if(C.if&&!n[C.if]||!C.basisFormat.includes(d)||p&&C.transcoderFormat.length<2||C.needsPowerOfTwo&&!(u(m)&&u(g)))continue;let _=C.transcoderFormat[p?1:0],E=C.engineFormat[p?1:0],I=C.engineType[0];return{transcoderFormat:_,engineFormat:E,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(d){return d<=2?!0:(d&d-1)===0&&d!==0}function f(d){if(d.length===1)return d[0];let m=0;for(let x=0;x<d.length;x++){let y=d[x];m+=y.byteLength}let g=new Uint8Array(m),p=0;for(let x=0;x<d.length;x++){let y=d[x];g.set(y,p),p+=y.byteLength}return g}};var GS=new Set([nn,er,hn,Ve]),kS=new Set([91]),Hf={109:nn,103:hn,100:Ve,97:nn,83:hn,76:Ve,91:nn,43:nn,37:nn,22:hn,16:hn,15:Ve,9:Ve,123:er,122:er,152:sr,148:ir,153:ho,154:uo,155:rr,156:fo,1000066e3:ji,158:ji,157:ji,1000066004:Cs,166:Cs,165:Cs,134:Xi,133:Xi,132:Is,131:Is,138:Zi,137:Zi,140:mo,139:go,142:Io,141:or,146:ys,145:ys,1000054005:xs,1000054001:xs,1000054004:nr,1000054e3:nr},xr={109:qe,103:qe,100:qe,97:en,83:en,76:en,91:Ji,43:ie,37:ie,22:ie,16:ie,15:ie,9:ie,123:ao,122:co,152:ie,148:ie,153:ie,154:ie,155:ie,156:ie,1000066e3:en,158:ie,157:ie,1000066004:en,166:ie,165:ie,134:ie,133:ie,132:ie,131:ie,138:ie,137:ie,140:ie,139:ie,142:ie,141:ie,146:ie,145:ie,1000054005:ie,1000054001:ie,1000054004:ie,1000054e3:ie};async function zS(n){let{vkFormat:t}=n;if(Hf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);xr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;n.supercompressionScheme===2&&(zf||(zf=new Promise((o,a)=>{let c=new I1;c.init().then(()=>o(c),a)})),e=await zf);let i=[];for(let o=0;o<n.levels.length;o++){let a=Math.max(1,n.pixelWidth>>o),c=Math.max(1,n.pixelHeight>>o),l=n.pixelDepth?Math.max(1,n.pixelDepth>>o):0,A=n.levels[o],h;if(n.supercompressionScheme===0)h=A.levelData;else if(n.supercompressionScheme===2)h=e.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;xr[t]===qe?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):xr[t]===en||xr[t]===Ji?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):xr[t]===ao||xr[t]===co?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,i.push({data:u,width:a,height:c,depth:l})}let s=n.levelCount===0||i.length>1,r;if(GS.has(Hf[t]))r=n.pixelDepth===0?new Fe(i[0].data,n.pixelWidth,n.pixelHeight):new Wr(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth),r.mipmaps=i,r.minFilter=s?oo:De,r.magFilter=De,r.generateMipmaps=n.levelCount===0,r.normalized=kS.has(t);else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(n.faceCount===6){let o=[];for(let a=0;a<6;a++){let c=[];for(let l of i){let A=l.data.length/6;c.push({data:l.data.subarray(a*A,(a+1)*A),width:l.width,height:l.height})}o.push({mipmaps:c,width:n.pixelWidth,height:n.pixelHeight})}r=new $r(o)}else r=new fs(i,n.pixelWidth,n.pixelHeight);r.minFilter=s?Le:ue,r.magFilter=ue}return r.type=xr[t],r.format=Hf[t],r.colorSpace=Ax(n),r.needsUpdate=!0,r}function Ax(n){let t=n.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ge:zs:t.colorPrimaries===10?t.transferFunction===2?x1:C1:t.colorPrimaries===0?Kn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Kn)}import{bib as HS}from"./teams.js";var cc=16,Yf=11,ko=128,lc=88;function VS(){let n=document.createElement("canvas");n.width=ko,n.height=lc;let t=n.getContext("2d");t.fillStyle="#faf8ee",t.fillRect(0,0,ko,lc),t.fillStyle="#cd301b",t.fillRect(0,0,ko,13),t.textAlign="center",t.fillStyle="white",t.font="900 10px Arial",t.fillText("PYR\xC9N\xC9ES",64,11);for(let i of[7,121])for(let s of[6,81])t.fillStyle="#333746",t.beginPath(),t.arc(i,s,3,0,2*Math.PI),t.fill(),t.fillStyle="#ffffff",t.fillRect(i-1.5,s-1.5,3,1.5);let e=t.createLinearGradient(0,0,65,32);return e.addColorStop(0,"#20202938"),e.addColorStop(.39,"#00000000"),e.addColorStop(.47,"#21243a22"),e.addColorStop(.6,"#00000000"),t.fillStyle=e,t.fillRect(0,0,ko,lc),n}function KS(){let n=document.createElement("canvas");n.width=cc*ko,n.height=Yf*lc;let t=n.getContext("2d");t.fillStyle=t.createPattern(VS(),"repeat"),t.fillRect(0,0,n.width,n.height),t.fillStyle="#101421",t.textAlign="center",t.font="900 72px Arial";for(let e=0;e<cc*Yf;e++){let i=e%cc*ko,s=Math.floor(e/cc)*lc;t.fillText(String(HS(e)),i+64,s+78,114)}return n}function YS(n,t){let{position:e,uv:i}=n.attributes,s=n.userData.segments,r=s+1,o=new N,a=new N,c=[-1,1].map(l=>{let A=new pn(1,1,t?5:8,t?3:6),h=A.attributes.position;for(let u=0;u<h.count;u++){let f=h.getX(u),d=h.getY(u),m=(.101+d*.095+l*f*.008)/.52,g=l*.475+f*.81,p=(.5+g/(2*Math.PI))*s,x=Math.floor(p);for(;i.getY(x+r)<m;)x+=r;let y=p-Math.floor(p),C=(m-i.getY(x))/(i.getY(x+r)-i.getY(x)),_=y+C>1;o.fromBufferAttribute(e,_?x+r+1:x).multiplyScalar(Math.abs(1-y-C)).addScaledVector(a.fromBufferAttribute(e,x+1),_?1-C:y).addScaledVector(a.fromBufferAttribute(e,x+r),_?1-y:C);let E=.003+.003*Math.cos(f*Math.PI)*(.6+.4*Math.sin(12*f+5*d));h.setXYZ(u,o.x+E*Math.sin(g),o.y,o.z+E*Math.cos(g))}return A.computeVertexNormals(),A});return Rs(c)}function hx(n,t,e,i){n.number=YS(n.jersey,e),t.number=i(n.number,new be,KS(),cc,Yf)}import{teams as Ds}from"./teams.js";var Pt={};function Ac(n,t,e,i=0,s=1){let r=new pn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,i+(s-i)*o.getX(a));n[t]=r,Pt[t]=e}function hc(n,t,e,i,s){return n.setAttribute("tile",new Xe(new Float32Array(160),1)),t.map=new dn(e),t.map.colorSpace=ge,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+i+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${i}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function ux(n,t){let{uv:e,position:i}=n.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(i.getY(r)+.76)/1.26);let s=hc(n.sleeve,new be,Sg(Ds),4,6);t&&(s.map.anisotropy=1),Pt.sleeve=s}function WS(n,t){let e=Bg(),i=Rg(e);n.jersey=bg(t);let s=document.createElement("canvas");s.width=2048,s.height=1536;let r=s.getContext("2d"),o=a=>"#"+a.toString(16).padStart(6,"0");Ds.forEach(([a,c,l],A)=>{r.save(),r.translate(A%4*512,Math.floor(A/4)*256),r.beginPath(),r.rect(0,0,512,256),r.clip(),r.fillStyle=o(c),r.fillRect(0,0,512,256),r.fillStyle=o(l),r.fillRect(0,0,512,11),r.save();for(let d of[-1,1])r.save(),r.translate(256,0),r.scale(d,1),r.beginPath(),r.moveTo(107,256),r.bezierCurveTo(81,173,155,95,37,0),r.lineTo(169,0),r.lineTo(214,256),r.closePath(),r.fill(),r.lineWidth=2,r.strokeStyle="rgba(250,252,255,.65)",r.stroke(),r.restore();if(A%4===1)for(let d=0;d<5;d++)r.beginPath(),r.moveTo(123+d*17,0),r.lineTo(218+d*9,74),r.lineTo(132+d*17,0),r.fill();else if(A%4===2)r.fillRect(0,24,512,26),r.fillRect(0,54,512,5);else if(A%4===3){r.globalAlpha=.17;for(let d=14;d<236;d+=17)for(let m=151;m<386;m+=15)r.beginPath(),r.arc(m+Math.sin(d)*5,d,2+d*.008,0,2*Math.PI),r.fill()}r.restore(),r.fillRect(0,236,512,20),r.save(),A%4===1&&r.transform(1,-.17,0,1,0,46),A%4===2&&r.transform(1,.12,0,1,0,-30),r.fillRect(0,148,512,9+A%3*6),r.fillRect(0,141,512,3),A%4===3&&(r.fillRect(0,8,512,51),r.fillRect(0,60,512,2)),r.restore();let h=r.createLinearGradient(161,0,351,0);h.addColorStop(0,"rgba(0,0,18,.28)"),h.addColorStop(.5,"rgba(3,3,3,0)"),h.addColorStop(1,"rgba(0,0,18,.28)"),r.fillStyle=h,r.fillRect(0,0,512,256);let u=d=>(d>>16)*.3+(d>>8&255)*.59+(d&255)*.11>143?"#111423":"#fffdf7";r.fillStyle=u(c),r.textAlign="center",r.font="italic 900 38px Arial",r.save(),r.translate(256,112),r.scale(153/r.measureText(a).width,1),r.fillText(a,0,0),r.restore(),r.font="bold 10px Arial",r.fillText("R A C I N G",256,125);for(let d of[6,506])r.save(),r.translate(d,0),r.font="italic 900 29px Arial",r.fillText(a,0,107,124),r.font="bold 10px Arial",r.fillText("C Y C L I S M E",0,121,80),r.fillRect(-58,70,25,4),r.fillRect(33,70,25,4),r.fillStyle="rgba(9,15,30,.43)",r.fillRect(-1.5,11,3,226),r.fillStyle="rgba(255,255,255,.36)",r.fillRect(1.5,11,1.5,226),r.fillRect(-3,22,6,11),r.restore();Dg(r,A,r.fillStyle,o(l),u(l));let f=r.createLinearGradient(0,163,0,241);f.addColorStop(0,"#050d2600"),f.addColorStop(.07,"#05102666"),f.addColorStop(.13,"#ffffff24"),f.addColorStop(1,"#080c292e"),r.fillStyle=f,r.fillRect(147,163,218,78),r.fillStyle="rgba(0,0,0,.16)",r.fillRect(150,168,212,3);for(let d of[221,291])r.fillRect(d,168,2,70);r.fillStyle="rgba(255,255,255,.2)",r.fillRect(150,171,212,2),r.drawImage(i,0,0),r.restore()}),Pt.jersey=hc(n.jersey,new to({roughness:.8,side:oe}),s,4,6),t||(Pt.jersey.normalMap=e,Pt.jersey.normalScale.set(.85,.85)),hx(n,Pt,t,hc)}async function fx(n,t,e,i){let s=new es().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(n);s.init().catch(()=>{});let r=async p=>{try{return await s.loadAsync(p+".ktx2")}catch(x){return console.warn(x),new Js().loadAsync(p+(p==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),cm()]);WS(t,i),qS(t),JS(t);let[a,c,l,A,h,u,f,d]=await o;s.dispose();for(let p of[a,c,l,A,h,u,f,d])p&&(p.isCompressedTexture&&(p.repeat.y=-1,p.offset.y=1),p.colorSpace=ge,p.anisotropy=4);u.wrapS=u.wrapT=ke,e.map=u,Pt.meadow=dI(f,i);let m=new $e({map:a,alphaTest:.33,side:oe,vertexColors:!0});if(c){c.anisotropy=i?1:4;let p=vg(c,i);for(let x=0;x<4;x++)t["crown"+x]=Eg(x,i),Pt["crown"+x]=p}let g=ig;for(let p=0;p<4;p++)Ac(t,"leaf"+p,m,g[p]+.009,g[p+1]-.009),t["leaf"+p].setAttribute("color",new mt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));Ac(t,"fans",new $e({map:l,alphaTest:.35,side:oe})),Pt.supporters=Pt.fans.clone(),Pt.supporters.map=A,Pt.railfans=d&&Pt.fans.clone(),d&&(Pt.railfans.map=d),Pt.wall=new be({map:h,side:oe,vertexColors:!0}),Pt.slate=Ym(),Pt.paving=jm(u)}function qS(n){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let i=new dn(t);i.colorSpace=ge,i.anisotropy=4,Ac(n,"banner",new be({map:i}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,c,l])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=c,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(l,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let A=r.createLinearGradient(0,0,0,256);for(let[h,u]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])A.addColorStop(h,"rgba(10,13,27,"+u+")");r.fillStyle=A,r.fillRect(0,0,1024,256);for(let h of[17,256,512,768,1007])for(let u of[18,238]){r.save(),r.translate(h,u),r.scale(1,u===18?1:-1);for(let f of[-1,1]){let d=f*68,m=r.createLinearGradient(0,0,d,78);m.addColorStop(0,"#11152945"),m.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(d*.15,39,d,78),r.quadraticCurveTo(d*.32,33,0,0),r.fillStyle=m,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[f,d]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,f,0,2*Math.PI),r.fillStyle=d,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new dn(s);o.colorSpace=ge,o.anisotropy=4,Pt.sponsor=new be({map:o,side:oe,vertexColors:!0}),Pt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function JS(n){for(let[t,e,i]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,c=r.height,l=t==="gate64000";o.fillStyle=l?"#bd122b":"#ffcf00",o.fillRect(0,0,a,c),o.fillStyle=l?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,c*.66,a,c*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(i,a/2,c-14);let A=new dn(r);A.colorSpace=ge,A.anisotropy=4,Ac(n,t,new $e({map:A}))}}function dx(n,t,e,i,s){let r="borne"+t;if(n[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(i)+" m",96,242);let c=new dn(o);return c.colorSpace=ge,c.anisotropy=4,Ac(n,r,new $e({map:c})),r}import{at as uc,roadXZ as px,courseMetres as Mx,markings as A2,roundabout as gx,roadSlope as Bx,rollBend as h2,direction as ss,angle as XA,clamp as Di,places as mx,verge as Ai,section as Wf,shoulder as gc}from"./race.js";var Bn=N,Yo=Math.PI,Rn=1382439,Ue=16119278,u2=16764672,Ix=Ds.map(n=>n[1]),Kt=new fn,ns=new Bn,Ho=new Bn,is=new Ie,qf=new Ie,Sx=new An,xx=new re,Ko=new re,fc=new St,f2=new Bn(0,1,0),xe=new Bn,Cx=new Float64Array(4);function ZA(n,t=0,e=0,i=0){if(n>65e3)return Uu(Kt,n-65e3,t,e,i);Wa(Cx,0,n,t),qa(Kt,Cx,0,n,i,Bx(n),e),Kt.updateMatrix()}function $f(n){return ZA(n),Kt.matrix}var Ke={box:new En,shadow:new pn(2,2).rotateX(-Yo/2)},JA=new be,d2=Og(),p2={bunchFrame:1,number:1,bar:7,ball:6,distantBall:5,shadow:5,bidon:4},jA=class extends kn{constructor(t){super(),this.riders=t==="riders",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){if(!this.riders){Qu(t,t.count),t.computeBoundingSphere(),(t.material===Pt.stone||t.material===Pt.crown0)&&(t.selectRocks=cf(t)),t.frustumCulled=!0;continue}an(t.instanceMatrix,0,t.count)}}prepareRiderMaterial(t){this.lighting?.attach(t),Rt||kg(t)}transform(){return xx.compose(ns,is,Ho),Ko.multiplyMatrices(Kt.matrix,xx)}addPart(t,e,i=this.transform()){let s=this.parts[t];if(s)!this.riders&&s.count===s.instanceMatrix.count&&Qu(s,s.count*2);else{let l=this.riders?bs*(p2[t]??2):16;s=this.parts[t]=new Vi(Ke[t],Pt[t]||(t==="shadow"?d2:JA),l),this.riders&&t!=="shadow"&&(s.material===JA&&(s.material=this.riderPaint??=JA.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number";let A=s.geometry.userData.shadowIndices;!Rt&&this.riders&&s.castShadow?of(s):A&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,A),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,i);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&Z0(r,s.count,this.trim),o&&Ou(o,s.count,this.riderId),a&&Ou(a,s.count,e);let c=a?Ue:e;return this.riders?X0(s,s.count++,c):s.setColorAt(s.count++,fc.set(c)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),i}wheels(t,e,i){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/jf);qf.set(Math.sin(r),0,0,Math.cos(r)),Ho.setScalar(1),ns.set(0,jf,-.51),Ri.orient(is.copy(qf)),this.spokes.add(this.addPart(s,i),t.v,e),ns.z=.51,is.copy(qf),this.spokes.add(this.addPart(s,i),t.v,e)}shape(t,e,i,s,r,o,a,c,l=0,A=0,h=0,u=0){if(Ho.set(o,a,c),t==="carbonFork"||t==="raceFork")ns.copy(Ri.offset),is.copy(Ri.rotation);else{ns.set(i,s,r);let f=t==="leftGlove"||t==="rightGlove";if(l===0&&A===0&&h===0&&!f)return ns.applyMatrix4(Kt.matrix),Ko.copy(Kt.matrix).scale(Ho).setPosition(ns),this.addPart(t,e,Ko);let d=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";is.setFromEuler(Sx.set(l,A,h,d)),f&&Ri.orient(is,u)}return this.addPart(t,e)}rod(t,e,i,s,r="bar"){xe.subVectors(i,e);let o=xe.length();ns.lerpVectors(e,i,.5),Ho.set(s,o,s),xe.divideScalar(o||1),r==="sleeve"?wg(is,xe):is.setFromUnitVectors(f2,xe),this.addPart(r,t)}},zo={point:new Bn,orientation:new Ie},yx=new Ie;function g2(n,{mission:t,helper:e}){if(!t?.elapsed||!e||n.p.feed)return null;let{p:i}=n;return ZA((e.s+i.s)*.5,(e.x+i.x)*.5),zo.point.set(0,1.294,.018).applyMatrix4(Kt.matrix),zo.orientation.copy(Kt.quaternion),zo.helper=e,zo.side=t.side,zo.u=t.elapsed/t.duration,zo}var Ri=I0(),m2=OA(),I2=OA(),Jf=new Bn(0,.32,.03),Xf=new Bn,_x=new Bn,x2=new Bn,C2=new Bn,y2=new Bn,_2=new Bn;function E2(n,t,e,i,s,r,o,a,c,l,A){let h=A&&t===e.p,u=o?o2(t,e):0;n.riderId=t.id;let f=t.finishStation??t.s,d=t.phase,m=Ix[t.team%Ix.length],g=[12813145,15838849,9721139,14259559][t.id%4],p=Ds[t.team][t.id%2?1:2],x=t===e.p?c.curve:t.coastBend??h2(f,t.x,t.v,t.id),y=t===e.p?c.heading:t.coastHeading??Fu(t),C=t===r?.helper,_=r&&(C||!t.id)?r.side*(C?-1:1):0,E=_?Math.sin(Math.PI*r.u):0,I=BI(t),v=I?.reach||0,B=t.id?.925+t.id*37%15*.01:1,M=t.id?.955+t.id*11%10*.01:1,S=_&&!C&&e.bottles<2?QI(r.u):0,b=(t.posture??(t.tuck?1:0))*(1-v)*(1-S)+Bf(e.bottles)*S+(I?.lean??0),w=t===e.p?c.lean:Di(Math.atan(x*t.v*t.v/9.81),-.48,.48),R=t.id?_||I?0:MI(t,e.time,w,b):dc*(1-v)*(1-E)*(1-.55*b),F=t.id*4;qa(Kt,l,F,f,y);let L=t===e.p?n.surface:null;nm(Kt,f,n.roadSections,L),L&&(n.impact=L.update(e,ur.value?.image.data));let Q=r2(t,b,Math.max(v,S,E),M,e.time,R,w,L&&ws.value?L.front.pulse:0,h,L&&ws.value?L.rear.pulse:0),{sway:P,lift:k,shift:G,pitch:W,roll:q,twist:rt,torso:H,headX:$}=Q,Y=Q.sy+.036,X=Q.sz,K=w+Q.rock+(t.bank||0)+(t.windLean||0),j=Math.sin(K),ut=n.features(t.id,Math.abs(f-wx),o,e.rear),ct=!(ut&SA);Kt.updateMatrix(),L&&n.rearward&&n.rearward.setFromMatrixColumn(Kt.matrix,2);let yt=t.id===n.closeBike,Mt=n.mirror&&Math.abs(t.s-e.p.s)<15,Et=!ct||a||Mt,Xt=Et?Math.cos(K):1;Et&&Ri.turn(m0(t,x),j,Xt);let Ut=(Q.sx+P)*.5-1.08*j;if(n.shape("shadow",Ue,Ut,.03,(X+Q.z)*.5,.49,1,1.1),!ct){n.shape("shadow",Ue,-.34*j,.016,0,.17,1,.89);let Ot=!t.id||yt?t2:e2,bt=Ri.contact(j,Xt,Ot);e.weather&&n.spray.add(t,Kt.matrix,bt),n.addPart("shadow",Ue,Ju(Ko,Kt.matrix,bt.x,bt.z,bt.yaw,-.51,L?.front)),n.addPart("shadow",Ue,Ju(Ko,Kt.matrix,bt.rearX,bt.rearZ,0,.51,L?.rear));let Yt=Kt.matrix.elements;Kt.position.x+=Yt[4]*bt.lift,Kt.position.y+=Yt[5]*bt.lift,Kt.position.z+=Yt[6]*bt.lift,Kt.rotation.set(Kt.rotation.x+bt.pitch,Kt.rotation.y,K)}if(Q.free>0&&!ct){let Ot=.098*Q.free*Q.free;n.shape("shadow",Ue,.25*Q.support,.036,-.14+Math.min(Q.travel,.21),Ot,1,1.55*Ot)}ct&&(e.weather&&n.spray.add(t,Kt.matrix),Kt.rotation.z=K),Kt.updateMatrix();let{shape:Nt,rod:Gt,ball:ye}=n;t.id||v0(t,e.gels,Nt,Q),Mt&&(n.mirror.select(Kt.rotation.z,m,g,Math.abs(t.s-e.p.s),a),a=n.mirror),a&&a.bike(Kt.matrix,Ri,Q),ct||Nt(!t.id||yt?"carbonFork":"raceFork",t.id?p:16763909,0,0,0,1,1,1),ct?n.addPart("bunchFrame",p,Kt.matrix):!t.id||yt?(yt?(Ke.rivalFrame.userData.setGear(t.gear),n.addPart("rivalFrame",p,Kt.matrix)):(Ke.carbonFrame.userData.setGear(t.gear),n.addPart("carbonFrame",Ue,Kt.matrix),Pt.driveChain.map.offset.x=t.links==null?i1(d):t.links/2,n.addPart("driveChain",Ue,Kt.matrix),n.parts.driveChain.geometry=Ke.driveChain.userData.select(t.gear)),Nt("cassette",Ue,0,jf,.51,1,1,1,-(t.cassetteAngle??d*$I)),Nt("crankset",Ue,0,.32,.03,1,1,1,Yo-d),n.wheels(t,!0,yt?p:16763909)):(n.addPart("frameset",p,Kt.matrix),n.wheels(t,!1,Ue)),ct?Nt("distantBall",Rn,P,1.024+k,.158-G,.176,.125,.14):Nt("bibPanel",t.team,P,1.034+k,.158-G,1,1,1,Q.hipPitch,Q.hipYaw,Q.hipRoll);let Ce=Nt(ct||Rt&&!o?"bunchJersey":"jersey",t.team,P,1.063+k,.166-G,B,H,1,W,rt,q);ut&wA&&n.addPart("number",t.id,Ce),n.trim=m;for(let Ot of[-1,1]){let bt=UI(d,Ot,k,G,P,Q.kneeOpen,Q,Ot<0?m2:I2),{hip:Yt,knee:U,ankle:T,pedal:Z,shoe:lt,pitch:J}=bt;Jf.x=Ot*.077,a&&(a.limb(Yt,U,.081),a.limb(U,T,.053,!0),a.limb(T,lt,.052),a.limb(Jf,Z,.019)),o?i.add(Kt.matrix,bt,Ot,g,m):(Gt(g,Yt,U,1,"bunchThigh"),Gt(g,U,T,1,"bunchCalf")),ct?Nt("distantBall",Ue,lt.x,lt.y+.025,lt.z+.021,.052,.049,.137,J):Nt(t.id?"packShoe":"shoe",Ue,lt.x,lt.y,lt.z,1,1,1,J),lt!==Z&&!ct&&Nt("box",Rn,Z.x,Z.y,Z.z,.067,.016,.083),t.id&&!yt&&!ct&&Gt(Rn,Jf,Z,.017);let At=Ot*.175*B,dt=x2.set(Q.sx+Q.rightX*At,Q.sy+Q.rightY*At,Q.sz+Q.rightZ*At),nt=C2,ot=t.tops||0,ht=a2(y2,Ot,ot?-ot:(t.posture??(t.tuck?1:0))*(1-v)*(1-E)),pt=o&&!ot?Di((.958-ht.y)/.117,0,1):0;if(ct||Ri.point(ht),Ot===1&&(!t.id||I)&&SI(ht,I,t.id?0:e.bottles,Nt,t.id?Y-.018:Y,X,$,Q.headRoll,Q,t.id?-.11:-.09),Ot===1&&t.id&&!ct&&!I?.drink&&Nt("bidon",Ue,0,.558,-.128,1,1,1,-.85),_===Ot){let at=_2.copy(r.point).applyMatrix4(Ko.copy(Kt.matrix).invert());yx.copy(Kt.quaternion).invert().multiply(r.orientation),DI(ht,at,r.u,Ot,C,e.bottles,Nt,yx)}let O=s2(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Ot,e.time);if(TI(dt,ht,Ot,nt,_===Ot?E:0,O,Ot===1?v:0,Q.footLoad,Q.barPull,n.closeArms[2*t.id+(Ot>0?1:0)]),a&&(a.limb(dt,nt,.052),a.limb(nt,ht,.041,!0)),ct){Gt(m,dt,nt,B,"bunchSleeve"),Gt(g,nt,ht,1,"bunchArm");continue}let st=Xf.lerpVectors(dt,nt,.74);if(Gt(t.team,dt,st,B,"sleeve"),o?s.add(Kt.matrix,dt,nt,ht,g,B):(Gt(g,dt,nt,.048),ye(g,nt.x,nt.y,nt.z,.047,.047,.047),Gt(g,nt,ht,1,"arm")),o){let at=_===Ot?E:Ot===1?v:0,gt=l2(Ot,ot)*(1-at),xt=pt*(1-at),_t=I?.drink?0:at,qt=c2(gt,xt,at,u),ft=Ot*(.2*_t+.24*gt),se=Ot*(.18*xt+1.14*_t),kt=Ot===1&&v?wI(ht,nt,v,qt,ft,se,I.drink):null;Nt(Ot===1?"rightGlove":"leftGlove",g,ht.x,ht.y,ht.z,1,1,1,kt?.x??qt,kt?.y??ft,kt?.z??se,at)}else ye(Rn,ht.x,ht.y,ht.z,.05,.047,.065);t.id&&!yt&&Rt&&Gt(Rn,Ri.point(Xf.set(Ot*.208,.958,-.579)),Ri.point(_x.set(Ot*.208,.82,-.51)),.019)}let Ee=-.14*b+.42*Q.rise+.15*(I?.sip||0),Jt=Y+.081,$t=X-.122,z=t.team%5===2?Ue:t.team%5===4?p:m;if(n.trim=z===Ds[t.team][2]?m:Ds[t.team][2],ct){Nt("distantBall",g,$,Jt-.05,$t+.031,.094,.122,.121,-.53),e.rear&&Nt("distantBall",1717326,$,Jt-.023,$t-.063,.098,.034,.061,-.14),Nt("helmet",z,$,Jt-.018,$t,1,1,1,-.11+Ee,0,Q.headRoll);return}let ve=Q.turnYaw;if(!h){let Ot=Di(XA(ss(f+8)-l[F+3])*.62,-.39,.39),bt=t.id?.027*Math.sin(d*.47+t.id):pc*1.8;ve=(Ot*(1-Math.abs(R))+bt)*(1-v)}ve+=(1.3*R-.52*_*E)*(1-v),Gt(g,Xf.set(Q.sx,Y-.064,X+.02),_x.set($,Jt-.03,$t+.046),.067);let he=o?"shell":"helmet",ce=t.id?o||I||ut&bA?"packHead":null:"head";ce||(ye(g,$,Jt-.035,$t,.092,.103,.106,-.35),e.rear&&ye(1717326,$,Jt-.023,$t-.063,.098,.034,.061,-.14));let It=Nt(ce??he,ce?t.id?g:Ue:z,$,Jt-(t.id?.018:0),$t,1,1,1,(t.id?-.11:-.09)+Ee,ve,Q.headRoll);ce&&n.addPart(he,z,It)}var wx=0,dc=0,Rt=!1,pc=0,Ex=async n=>{let t=await So(n,Rt);return t.wrapS=t.wrapT=ke,t.colorSpace=ge,t.anisotropy=Rt?1:4,t},rs,Tn=new Se({specular:3420206,shininess:11,color:11775917,side:oe});Tn.onBeforeCompile=n=>{lg(n,rs.map),n.uniforms.pavementField=ur,n.fragmentShader=`uniform sampler2D pavementField;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",lm),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",mA("map","vMapUv","diffuseColor.rgb"))};var Jn=new be({vertexColors:!0,color:12241025,side:oe}),hi=new be({vertexColors:!0,side:oe});function ed(n,t,e,i,s){let r=new Lt;for(let[a,c,l]of[["position",n,3],["uv",e,2],["color",s,3]])c&&r.setAttribute(a,new mt(c,l));r.setIndex(t),r.computeVertexNormals();let o=new Zt(r,i);return o.receiveShadow=i===Tn||i===Jn||i===hi,o}var Vo,yr,bx,Zf,td;function vx(n=[],t,e,i=[]){let s=[],r=[],o=[],a=[];for(let c=0;c<n.length;c+=Rt?6:3){let l=t+n[c],A=e+n[c+1],h=((l*73856093^A*19349663)>>>0)%997/997,u=yr(l,A)-2.6,f=n[c+2],d=Math.floor(h*(f===0?4:2))+(f===2?2:0),m=h*73.63%1,g=11+m*10,p=g*((d<2?.235:.31)+.1*(h*149.73%1)),x=Ke["leaf"+d].attributes.uv;for(let y of[h*3,h*3+1.571]){let C=p*Math.cos(y),_=p*Math.sin(y),E=s.length/3;for(let I=0;I<4;I++){let v=I%2?1:-1;s.push(l+C*v,u+(I<2?g:0),A+_*v),o.push(x.getX(m<.5?I^1:I),x.getY(I));let B=(I<2?.84:.23)*(.73+h*.27);a.push(.85*B,B,.88*B)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let c of i){let l=Ke["leaf"+c.kind].attributes.uv;for(let A of[c.turn,c.turn+Math.PI/2]){let h=Math.cos(A)*c.width*.5,u=-Math.sin(A)*c.width*.5,f=s.length/3;for(let d=0;d<4;d++){let m=d%2?1:-1;s.push(c.x+h*m,c.y+(d<2?c.height:0),c.z+u*m),o.push(l.getX(c.flip<0?d^1:d),l.getY(d));let g=c.light*(d<2?1:.27);a.push(.98*g,1.06*g,.84*g)}r.push(f,f+2,f+1,f+1,f+2,f+3)}}return ed(s,r,o,Pt.grove,a)}async function v2(n,t,e){let[i,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),BA("near"),S0()]),o=new DataView(i),a=new Map;for(let _=0;_<o.byteLength;){let E=o.getUint16(_+4,!0);E&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,E*3)),_+=6+E*3}let c=new Uint16Array(s),l=new Map,A=new Map;yr=rg(c,l);let h=B0(r,yr);Vo=Rm(c,l,Rt);let u=(await t)?.ground,f=Rt?2:1,d=48/f+1,m=tI(d,Rt?4:2),g=(d-1)**2*6,p=Mu(d,m.array),x,y,C;return function(E,I){let v=Math.floor(E/192),B=Math.floor(I/192);if(!(x===v&&y===B)){x=v,y=B,C??=w0(h,a,M=>{let S=vx([],0,0,M);return S.geometry.index.setUsage(ze),n.add(S),S}),C(v,B);for(let[M,S]of A)if(Math.abs(Math.floor(M/1e3)-v)>2||Math.abs(M%1e3-B)>2){A.delete(M),n.remove(S),S.geometry.dispose();for(let b of S.children)b.geometry.dispose()}for(let M=v-2;M<=v+2;M++)for(let S=B-2;S<=B+2;S++){let b=M*1e3+S,w=l.get(b);if(!w||A.has(b))continue;let R=new Float32Array(d*d*3),F=new Float32Array(d*d*2),L=new Uint8Array(d*d*3),Q=0;for(let q=0;q<49;q+=f)for(let rt=0;rt<49;rt+=f){let H=M*192+rt*4,$=S*192+q*4;R[Q*3]=H,R[Q*3+1]=c[w+q*49+rt]/20,R[Q*3+2]=$;let Y=(u?.[w+q*49+rt]||0)/255;L[Q*3]=255-180*Y,L[Q*3+1]=255-160*Y,L[Q*3+2]=255-121*Y,F[Q*2]=H/9,F[Q*2+1]=$/9,Q++}let P=new Lt;P.setAttribute("position",new Ht(R,3)),P.setAttribute("uv",new Ht(F,2)),P.setAttribute("color",new Ht(L,3,!0)),P.setIndex(new Ht(p.subarray(0,g),1)),P.computeVertexNormals(),dm(P.attributes.normal,M,S,d,yr),P.setIndex(new Ht(p,1));let k=cr(P,P.index,0,g),G=cr(P,P.index,g,m.count),W=new Zt(P,bx??Jn);W.receiveShadow=!Rt,W.onBeforeRender=(q,rt,H)=>{Math.max(Math.abs(H.position.x-(M+.5)*192),Math.abs(H.position.z-(S+.5)*192))>(Rt?212:272)?G(e):k(e)},W.renderOrder=-3,a.has(b)&&W.add(vx(a.get(b),M*192,S*192,h.get(b))),n.add(W),A.set(b,W)}}}}async function M2(n,t,e){let[i,s,r,o,a,c,l]=await Promise.all([So("france",Rt),BA("relief"),BA("terrain"),nI(),iI(),eI(),Rt?null:b0(),t]),A=new Fe(new Uint8Array(s),2048,1024,Ve);A.magFilter=ue,A.minFilter=Le,A.generateMipmaps=!0,A.needsUpdate=!0,i.colorSpace=ge,i.anisotropy=Rt?1:4;let h=aI(i,Rt),u=Lm(i,Rt);Object.assign(h.uniforms,u.uniforms),h.valley=u,h.uniforms.cloudMap={value:sI()},h.uniforms.cloudTime=Wn,h.uniforms.woodMap={value:c},h.uniforms.pastureMap={value:a},h.uniforms.cragMap={value:o},h.uniforms.reliefMap={value:A};let f=Rt?WA(i,h,null,hi):null;Rt&&(bx=WA(i,h,Jn,hi),Pt.bank=WA(i,h,Jn,hi),Pt.bank.side=oe);let d=NA+LA+`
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
  `,m=Ae.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of Rt?[]:[hi,Jn])I.onBeforeCompile=v=>{Object.assign(v.uniforms,h.uniforms,{mountainWeather:We}),v.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),v.uniforms.outcrop={value:hi.map},v.uniforms.aerial={value:i},v.vertexShader=`varying vec2 photoUv; varying float altitude;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),v.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+v.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",d+DA+vo+xA+CA+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let g=new Int16Array(r);c0(g,Rt);let p=new $e({vertexColors:!0,map:i,side:oe});p.onBeforeCompile=I=>{Object.assign(I.uniforms,h.uniforms,{mountainWeather:We}),I.vertexShader=$u(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:hi.map},I.fragmentShader=I.fragmentShader.replace("void main() {",PA+d+"void main() {").replace("#include <fog_fragment>",`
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
 `)},Rt||qu(p);let{cols:x,step:y,elevation:C,tile:_}=g0(g,Rt,uc),E=rm(i2,y*28.06);for(let I=128;I<=896;I+=128)for(let v=384;v<=2176;v+=128){let{geometry:B,detailed:M}=_(v,I),S=new Zt(B,f??p),b=new Ht(am(C,x),1);if(M){let w=new Ht($m(C,x)(Rt?28:12),1);om(B.index.array,w.array,x,v/y,I/y,E);let R=im(C,x,w.array,b.array);B.setAttribute("ridgeDelta",new Ht(R,2)),l&&T0(B,l,v,I);let F=cr(B,B.index),L=cr(B,w),Q=cr(B,b),P=(v+64)*28.06,k=(I+64)*28.06;S.onBeforeRender=(G,W,q)=>{let rt=Math.max(Math.abs(P-q.position.x),Math.abs(k-q.position.z));rt<(Rt?Xu:ju)?F(e):rt<Zu?L(e):Q(e)}}else{B.setIndex(b);let w=cr(B,b);S.onBeforeRender=()=>w(e)}S.renderOrder=2,n.add(S)}return h}function*B2(n,t,e,i){let s=Math.min(t+160,vs);if(!(!Cr(t)&&!Cr(s))){gg(n,t,s,e,i);for(let r of[0,1,2]){yield n;let o=r!==0,a=[],c=[],l=[],A=[],h=o?8:4,u=Pt[["sponsor","fans","supporters"][r]],f=o&&yg(r-1,u,u.userData.cheerDepth,e,i);for(let m of[-1,1])for(let g=t||-16;g<s;g+=h)for(let p=0;p<=(o&&!Rt?1:0);p++){let x=g;if(x>=0&&!Cr(x))continue;let y=Math.floor(x/h)+m*17+p*213,C=.5+.5*Math.sin(y*107.14),_=(2+g/8+p+(m>0?1:0))%2;if(o&&r!==1+_)continue;let E=XA(ss(x+h)-ss(x)),I=m*XA(ss(x+h+10)-ss(x-10))<-.38;if(p&&I||o&&(E*m<-.61||p&&(C<.37||Math.abs(E)>.32)))continue;let v=o?C>.5:m>0;if(o){f.add(x,m,p,v,I,y);continue}let B=-.05,M=1.08,S=new St(Ue).multiplyScalar(.86+.14*C),b=(Math.floor(x/12)+3)%3;for(let w=0;w<=h;w++){let R=x+w;e(R);let F=a.length/3;xe.set((i(R)-.24)*m,0,0).applyMatrix4(Kt.matrix);for(let L of[0,1]){a.push(xe.x,xe.y+B+L*M,xe.z);let Q=v?1-w/h:w/h;c.push(Q,(2-b+.007+.986*L)/3),A.push(S.r,S.g,S.b)}if(w){let L=F-2,Q=F,P=F+1,k=F-1;m>0?l.push(L,P,Q,L,k,P):l.push(L,Q,P,L,P,k)}}}if(!o&&!a.length)continue;u.vertexColors=!0;let d=o?f.finish():ed(a,l,c,u,A);d&&(d.castShadow=!Rt,d.receiveShadow=!o,n.add(d))}}}function*S2(n){let t=new jA("section"),e=n+814,i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=n*160,r=s<960?null:Sm({at:uc,direction:ss,shoulder:gc,urban:Mo,edgeShift:Mi,homes:mx.homes,ground:yr,shade:rs.verge});yield*Wm(t,mx.homes[n],i,yr,uc,Pt,Rt,r,s),yield t;let{frame:o,edge:a}=k0(s,Kt.matrix,$f,gc),c=Zm(t,s,o,a,Mo,Pt.paving,rs.verge,r,Mi,_u);Nm(t,s,o,a,Pt,Rt),yield t,yield*B2(t,s,o,a),yield t;let l=mI();for(let p of[-1,1]){let x=!1;for(let y=s;y<Math.min(s+160,65e3);y+=4){let C=Wf(y);if(Cr(y)||Ai[C+5]===1&&!(y>=460&&y<904&&p===-1)||Ai[C+(p>0?3:1)]>=-17){x=!1;continue}for(let _=x?2:0;_<=4;_+=2)l.add(p,y+_,o(y+_),a(y+_),_!==0);x=!0}}l.finish(t);let A=Yg(s,Rt),h=pI(s,Rt,rs.verge);for(let p=s;p<Math.min(s+160,65e3);p+=2){(p-s)%16===0&&(yield t),h.mark();let x=Wf(p);if(Cr(p)||gx(p))continue;let y=o(p),C=a(p),_=Ai[x+5]===1&&(p<512||p>=816);for(let E of[-1,1]){let I=x+(E>0?2:0),v=Mi.get(E*p);if(v&&!v.street||r?.width(p,E)>1.76||_&&Ai[I]<2&&(Math.cos(p*.146+E)<-.08||(p+E*4)%26<6))continue;let B=!_&&p>910&&Ai[I]<2;B&&(xe.set(E*(C+6),0,0).applyMatrix4(y),B=p0(p,xe.x,xe.z)),!_&&p>910&&A.allow(p,E),h.add(y,p,E,C+(_?1.83:0),_?Math.max(2,Ai[I]):Ai[I],Ai[I+1]*.01,B?Vo:null,B&&y.elements[13]>1350?rf:null)}}let u=Dm(),f=[];for(let p of[0,-1,1]){yield t;let x=[],y=[],C=[],_=[],E=[],I=p?[]:null,v=p?[3.65,4.15,4.82,5.48,6.05,6.57]:Ha,B=s||-32,M;for(let b=B;b<=Math.min(s+160,vs);b+=2){o(b);let w=a(b),R=p?0:Mx(b),F=R/5;!p&&b===B&&(M=$S(F));let L=p?0:ZS(A2,R,c?.[(b-s)/2]),Q=p&&.47+.53*Di((b-770)/120,0,1),P=p&&.065*Math.cos(b/41),k=p&&gx(b),G=p&&Mi.get(p*b);for(let W=0;W<v.length;W++){let q=p?(w+(v[W]-3.7)*Q)*p:w*Math.sign(v[W]),rt=x.length/3,H=Math.max(0,Math.abs(q)-w-.36),$=p?-.035+H*(P+.04*i())-H**2*.053:0;xe.set(q,$,0).applyMatrix4(Kt.matrix);let Y=p?G:Mi.get(Math.sign(q)*b);if(Y){let X=p?Math.max(0,1-H*.5):1;xe.x+=X*Y.x,xe.z+=X*Y.z}if(b>vs-8&&V0(xe,b,Vo(xe.x,xe.z)??xe.y),p&&W>=3){let X=Vo(xe.x,xe.z)??xe.y-1,K=(W-2)/3,j=Di(X-.28-xe.y,-1.25,.18);xe.y+=j*K*K,W===v.length-1&&u.add(xe,b===B,X,Kt.matrix.elements)}if(k&&Math.hypot(xe.x-MA.x,xe.z-MA.z)<20&&(xe.y-=.36),x.push(xe.x,xe.y,xe.z),!p)jS(y,_,q,w,F,b,L,M),$0(E,b,q);else{y.push(xe.x/9,xe.z/9);let X=rs.verge(b,q);I.push(1-.52*X,1-.46*X,1-.33*X)}if(W&&b>B){let X=rt-v.length;C.push(X-1,rt-1,rt,X-1,rt,X)}}}if(yield t,p){let b=Eu(x,v.length,B);f[p>0?1:0]=b,h.groundRoots(p,b,{pos:x,columns:v.length,begin:B,colors:I}),yield t,A.scatter(p,B,v.length,x,I),t.grassRows=A.rows,t.grassBounds=A.bounds}let S=ed(x,C,y,p?td??Jn:Tn,I);p||(t.road=S,S.geometry.setAttribute("roadPlace",new mt(_,4)),S.geometry.setAttribute("chalkPlace",new mt(E,3)),t.roadY=Eu(S.geometry.attributes.position.array,v.length,B,S.geometry.attributes.uv.array)),t.add(S)}yield t,u.finish(t,Rt?Pt.bank:Jn),yield t,Kt.position.set(0,0,0),Kt.rotation.set(0,0,0),Kt.updateMatrix();let d=Rt?"scan1":"scree";if(fm(s,Vo,Rt,(p,x,y,C,_,E,I,v,B,M)=>h.excludeRock(t.shape(d,M,p,x,y,C,_,E,I,v,B))),t.parts.scree){let p=t.parts.scree;t.scree=af(p),t.remove(p),delete t.parts.scree}let m=(...p)=>t.shape(...p);function g(p,x,y,C,_,E,I,v,B,M,S=0){ns.set(C,0,_),Ho.set(E,I,v),is.setFromEuler(Sx.set(B,M,S,"XYZ"));let b=t.transform();if(!um(b))return;let w=b.elements,R=Qm(p,w[12],w[14],I,f[C>0?1:0],Vo);R!=null&&(w[13]=R,h.excludeRock(b),t.addPart(x,y,b))}for(let p=s;p<Math.min(s+160,vs);p+=4){(p-s)%32===0&&(yield t),o(p);let x=a(p),y=Wf(p),C=Ai[y+5]===1&&(p<512||p>=816),_=Cr(p);for(let I of[-1,1]){let v=y+(I>0?2:0),B=Ai[v],M=Ai[v+1]*.01,S=I*(x-.24);if(_?m("box",Rn,S,.51,0,.08,1.04,.065):I===1&&gf(p)&&c?.[(p-s)/2]?(Xm(m,Kt.matrix,x,Mi.get(p)),o(p)):c?.[(p-s)/2]&&_u(p,I)?(Jm(m,Kt.matrix,x,Mi.get(I*p),I),o(p)):(!C||I===-1&&p>=460&&p<904)&&M<-.17?(m("box",8817032,I*(x+.265),.3,-.065,.099,.93,.128),p%12===0&&(m("box",2633010,I*(x+.113),.731,-.05,.095,.19,.035),m("box",I===1?16774621:14848322,I*(x+.113),.739,-.027,.062,.125,.015))):!C&&p%40===0&&M<.08&&(m("bar",Ue,S+I*.81,.43,0,.095,.94,.095),m("bar",12723476,S+I*.81,.75,0,.098,.15,.098)),I===-1&&p>=510&&p<810){let w=.5+.5*Math.sin(p*.073);for(let R=0;R<2;R++){let F=2.9+w*1.6+.45*Math.cos(p*3+R);m("leaf"+(2+(p/4+R)%2),R?8683368:9804658,-x-1.65-.54*R,-.63+w*.75,-R*1.95,F,2.25+w*1.25,1,0,1.34+.48*Math.sin(p+R))}}let b=sg(p,I,yr);if(b){let{x:w,y:R,z:F,kind:L,width:Q,height:P,turn:k,flip:G,light:W,warmth:q}=b;if(Kt.position.set(w,R,F),Kt.rotation.set(0,0,0),Kt.updateMatrix(),Ke["crown"+L])fc.setRGB(W*(.78+.24*q),W,W*(.95-.23*q)),m("crown"+L,fc.getHex(),0,0,0,Q,P,Q,0,k+(G<0?Math.PI:0));else for(let rt of[k,k+Math.PI/2])fc.setRGB(W*(.78+.24*q),W,W*(.95-.23*q)),m("leaf"+L,fc.getHex(),0,P*.5,0,Q*G,P,1,0,rt);o(p)}if(!C&&p>=910){if(M>.19&&!_&&B<2&&i()>.15){let w=Math.min(3.8,.6+M*5.4),R=Math.sin(p*.097+I)+.65*Math.sin(p*.253),F=Di(.48+.42*R+.32*(i()-.5),.1,1),L=Math.floor(i()*3),Q=3.54+i()*.93,P=.83+i()*.82,k=1.31+i()*1.54,G=.52*(i()-.5),W=i()*.84-.42+(p%8?Yo:0),q=-I*(.08+i()*.23);F>.21&&g(p,"scan"+L,F>.65?14278886:12371379,I*(x+Q),G*3.8,P*(.58+.42*F),Math.min(w*(.18+.67*F),P*1.17),k*(.46+.54*F),G,W,q)}if(!_&&i()<.46){let w=.18+i()*.64;g(p,"scan"+Math.floor(i()*3),15000792,I*(x+w+.35+i()*1.2),i()*2,w,w*.78,w*1.24,i()*.24,i()*3)}}}if([15e3,37e3,64e3,65e3].includes(p)){let I=p===64e3,v=I?13769778:u2,B=2*x+.4;for(let M of[-1,1]){let S=M*B/2;m("box",Rn,S,2.2,0,.56,4.5,.7),m("box",v,S,2.35,.36,.46,3,.04),m("banner",Ue,S,2.35,.395,2.86,.45,1,0,0,M*Yo/2);for(let b=0;b<3;b++)m("box",Ue,S,.24+b*.19,.37,.48,.09,.025)}if(m("box",Rn,0,4.4,0,B+.58,1.42,.73),m("gate"+p,Ue,0,4.4,.38,B+.5,1.31,1),p===65e3){for(let M=0;M<36;M++){let S=(B+.5)/36;m("box",M%2?Ue:Rn,(M-17.5)*S,3.66,.33,S,.15,.1)}for(let M of[-1,1]){let S=M*B*.5;m("box",Rn,S,5.31,0,.42,.49,.39),m("ball",16468022,S,5.34,.2,.11,.11,.06)}}if(I)for(let M=0;M<10;M++)m("box",v,0,3.65-M*.088,0,1-.096*M,.093,.08);else m("box",Ue,0,.015,0,B-.55,.021,.48),m("box",Rn,0,.029,0,B-.55,.012,.06)}if(p%1e3===0&&(p>=1e3&&p<15e3||p>=29e3&&p<37e3||p>=49e3&&p<64e3)){let I=p<15e3?15e3:p<37e3?37e3:65e3,v=uc(p),B=dx(Ke,p,I,v,uc(p+1e3)-v),M=x+.18;m("bar",12435385,M,1.13,0,.048,2.38,.048),m("box",Rn,M,2.31,0,.8,1.06,.085),m(B,Ue,M,2.31,.05,.765,1.02,1)}let E=(p<15e3?15e3:p<37e3?37e3:65e3)-p;if([5e3,3e3,1e3,500,300,200,100].includes(E)&&p!==64e3)for(let I of[-1,1]){if(I===1&&E>=1e3)continue;let v=I*(x-.12);m("bar",Rn,v,1.23,0,.05,2.5,.05),m("box",Rn,v,2.55,0,1.05,.79,.1),m("sign"+E,Ue,v,2.55,.062,1,.75,1)}}if(s===0){for(let[p,x]of n2.entries()){ZA(x.s+.93,x.x);let y=p===0?16763426:15197142;m("box",y,0,.012,0,.83,.006,.075);for(let C of[-1,1])m("box",y,.38*C,.012,.21,.07,.006,.42)}ZA(10.8),m("box",Ue,0,.014,0,6.76,.006,.18)}for(let p of za.get(s)??[])Kt.position.set(p.x,p.y,p.z),Kt.rotation.set(0,p.yaw,0),Kt.updateMatrix(),cA(m,p.arrow);return s===16e3&&Bm(t,Kt,Tn,td??Jn,Rt),yield t,h.finish(t,Pt.meadow),yield t,t.renderOrder=-2,t.finish(),t.updateVisibility=cI(t,s,Pt,Rt),t}async function TL(n="auto",t=0,e){tg();let i=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Rt=n==="performance"||n!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),i.dataset.quality=Rt?"Performance":"High detail";let a=i.getContext("webgl2",{antialias:!Rt,alpha:!Rt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let c=new sA({canvas:i,context:a});c.setClearAlpha(1),document.body.prepend(c.domElement);let l=new Hi,A=new _n(58,1,.09,13400),h=new jA("riders");h.shape=h.shape.bind(h),h.rod=h.rod.bind(h),h.ball=h.shape.bind(null,"ball"),h.renderOrder=-4,l.fog=new Aa(15787735,pr[0]);let u=Promise.all([Ex("grass_path_2"),Ex("rocky_terrain_02"),So("sky",Rt)]).then(([J,At,dt])=>(Jn.map=J,hi.map=At,dt)),f=d1(l,Rt,t),d=new kn,m=new Ii;d.renderOrder=0,l.add(d),l.add(new Ma(13361151,16767930,1.49),h);let g=new Sa(16769981,3.52);g.position.set(...Do),l.add(g),Ke.ball=new vn(1,Rt?6:10,Rt?3:7),Ke.bar=new wn(1,1,1,Rt?5:7,1,Rt),Rt||(c.shadowMap.enabled=!0,c.shadowMap.type=Zs,g.castShadow=!0,g.shadow.mapSize.set(1024,1024),Object.assign(g.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.028,g.shadow.bias=-28e-5,l.add(g.target));let p=ag(),x=[v2(d,p,m),fI(Ke,Pt,Rt),M2(d,u,m),fx(c,Ke,Tn,Rt),f.ready,p],y=0;e?.(y,x.length);let[C,,_,,,E]=await Promise.all(x.map(async J=>{let At=await J;return e?.(++y,x.length),At})),I=await u;I.wrapS=ke;let v=new Zt(new vn(11300,Rt?32:64,Rt?16:32),hI(I,!Rt));if(v.renderOrder=5,d.add(v),rs=cg(E?.bits,c.capabilities.maxTextureSize),Rt){for(let J of[Pt.leaf0,Pt.wall,Pt.jersey,Pt.number])J.map.anisotropy=1;Tn.map.anisotropy=o?1:2,Zf=yf(Tn.map,!0,!1,rs.map),td=yf(Jn.map,!1,hi.map)}A0(Ke,Pt,Rt),ux(Ke,Rt),qI(Ke,Pt,Rt,I,We),_0(Ke,Pt),JI(Ke,Pt,Rt,Ds,hc),XI(Ke,Pt,Rt);let B=PI(Rt),M=[],S=new Uint8Array(176),b={},w=new Float64Array(4*S.length);h.closeArms=new Float32Array(2*S.length);let R=new ii(new Bn,1.9),F,L,Q=Rt?4.35:9,P=bm(),k=new re,G=Lg(Rt,2*(B.rivals+1));Yu(B.mesh,We),Yu(G.mesh,We),l.add(B.mesh,G.mesh),h.spokes=D0(Rt,2),l.add(h.spokes.mesh),r1(Ke,Pt,Rt),x0(Pt,I,We),a1(Ke,Pt,Rt),rI(Ke,Pt,Rt),Rt||C0(Ke);for(let J of[Pt.jersey,Pt.sleeve,Pt.bibPanel])Qg(J,We);for(let J of[Pt.fans,Pt.supporters,Pt.railfans])J&&(J.userData.cheerDepth=Cg(J));Pt.grove=Pt.leaf0.clone(),Pt.grove.vertexColors=!0,Mg(Pt.grove);let W=l1();Pg(Tn,Jn,hi,Pt,I,!0,W),E?.bits&&(h.lighting=Ag(rs.map,Rt)),h.prepareRiderMaterial(B.mesh.material),h.prepareRiderMaterial(G.mesh.material);let q=Rt?vm(Do):null;q&&(q.receive(Zf),q.receive(Tn));let rt=_m(Rt);if(rt.receive(Tn),!Rt)for(let J of[JA,Tn,Jn,hi,Pt.grove,Pt.leaf0,Pt.crown0,Pt.meadow,Pt.stone,Pt.wall,Pt.paving,Pt.slate])J&&qu(J);let H=Hg(c,Rt),$=-1,Y=new Map,X=lI(Rt,o);function K(J){for(let At of J.children)At.isInstancedMesh?At.dispose():At.geometry.dispose()}h.roadSections=Y,h.surface=tm(Mx),h.rearward=Rt?null:new Bn(0,0,1),h.spray=Gg(l);let j=i0(l,Rt),ut=AI(S2,K),ct=Wg(Rt);l.add(ct.mesh);let yt=y0($f,gc,vs);l.add(yt);let Mt;if(Pt.railfans){let J=_g(Pt.railfans,$f,gc);for(let At=-16;At<vs;At+=8){if(At>=0&&!Cr(At))continue;let dt=XA(ss(At+18)-ss(At-10));for(let nt of[-1,1])nt*dt>=-.38&&J.add(At,nt)}Mt=J.finish(),Mt&&(Mt.castShadow=!Rt,l.add(Mt))}let Et=Rt?null:mm(Ke.scree,Pt.scree,640);Et&&l.add(Et),l.updateMatrixWorld(!0),l.matrixWorldAutoUpdate=!1;let Xt=-1,Ut=new Bn,Nt,Gt,ye;function Ce(){Nt===innerWidth&&Gt===innerHeight&&ye===devicePixelRatio||(Nt=innerWidth,Gt=innerHeight,ye=devicePixelRatio,A.aspect=innerWidth/innerHeight,A.updateProjectionMatrix(),c.setDrawingBufferSize(innerWidth,innerHeight,X.reset(innerWidth,innerHeight,devicePixelRatio)))}let Ee=A.fov,Jt,$t,z,ve,he,ce,It,Ot,bt,Yt,U;function T(){h.surface.reset(),h.features=Tm(Rt),F=Y0(),L=wm(B.rivals,Q),Jt=G0(),$t=O0(),z=P0(),ve=N0(),he=null,ce=It=Ot=bt=dc=pc=0,Yt=1,U=Ee,A.fov!==U&&(A.fov=U,A.updateProjectionMatrix())}T(),lt.resetRide=T;let Z=matchMedia("(prefers-reduced-motion: reduce)");return lt.sampleSnow=W.update,lt;function lt(J,At,dt=!0,nt=J.bridgeId,ot=J.support(),ht=J.group){Ce(),W.update(J,ht),J.weather===2&&W.flush(c),Fo.value=J.p.s,ws.value=Z.matches?0:1,$i.value=J.wind??0,Z.matches||(Wn.value+=Math.min(.1,At));let pt=J.p,O=wx=pt.finishStation??pt.s,st=Math.floor(O/160),at=!!J.rear,gt=at?-1:1;Math.abs(dc)<.01&&(Yt=pt.x<0?-1:1),dc+=((at?Yt:0)-dc)*(1-Math.exp(-At*11)),rs.update(st),h.lighting?.update(O,J.weather);let{x:xt,z:_t}=px(O,b),qt=Bx(O);C(xt,_t),J.countdown>2.4&&O<20&&!J.weather&&!at||(_.update(xt,At),_.valley.update(xt,_t,At));let ft=Xt!==st;if(ft){Xt=st;for(let[Ct,vt]of Y)(Ct<st-1||Ct>st+2)&&(l.remove(vt),Y.delete(Ct),K(vt));for(let Ct=Math.max(st-1,0);Ct<=Math.min(st+2,406);Ct++)if(!Y.has(Ct)){let vt=ut.take(Ct);l.add(vt),Y.set(Ct,vt)}ut.prepare(st+3<=406?st+3:-1)}Et&&ft&&Et.setSections(Y.values()),Mt?.updateCrowd(O),yt.updateRange(O),h.reset(),h.spokes.reset(J.time),h.spray.reset(J),B.reset(),G.reset();let se=Math.tan(A.fov*Yo/360)*A.aspect,kt=ss(O+1.4),Tt=Math.sin(kt),ae=Math.cos(kt),He=xt+pt.x*ae,Sn=_t-pt.x*Tt,os=pt.id*4;Wa(w,os,O,pt.x,xt,_t);let Qs=J.direct&&J.followId===null&&J.bridgeId===null&&J.lineTarget===null;if(Qs)pc=0;else{let Ct=Di(-(pt.crossSpeed||0)*.062,-.1,.1);pc+=(Ct-pc)*(1-Math.exp(-At*8))}let Wo=z(pt,O,Qs,At),mc=w[os+3]+Wo.offset,qo=Wo.lean,Dn=Di(pt.v/(10+pt.v)*1.4,0,1);ce+=(Di(qo*.04,-.02,.02)-ce)*(1-Math.exp(-At*6));let _r=he===null?1:1-Math.exp(-At*5);It+=((J.camera==="shoulder"?1:0)-It)*_r,bt+=((J.camera==="pack"?1:0)-bt)*_r;let cn=A.aspect<1,Jo=J.camera==="track"||at||Z.matches?0:1-It-bt,Qi=Jo*Di(pt.v/7,0,1);U+=((cn?70:54)+Dn*(cn?7:12)+bt*4+Qi*(cn?6:10)-U)*(1-Math.exp(-At*4)),Math.abs(A.fov-U)>.04&&(A.fov=U,A.updateProjectionMatrix()),he=ve(mc,At);let Fi=Math.sin(he),Li=Math.cos(he);qa(Kt,w,os,O,0,qt);let Qn=(cn?3.86:3.27)-It*(cn?.89:.82)+bt*1.25-Dn*(1-It-bt)*(cn?.3:.52)-Qi*(cn?.38:.49),Ic=It>.01?RI(pt,ht):0;Ot+=(Ic-Ot)*(1-Math.exp(-At*(Ic>Ot?9:3)));let Er=It*(1-.78*Ot)*Math.min(cn?.61:1.28,Math.max(0,gc(O)-pt.x-.55)),Fs=at||J.camera==="track"?Er:vu(Y,O,Kt.position,Fi,Li,Qn,Er),$A=Math.atan2(Fs,Qn)*(Fs<0||Er===0?1:cn?.8:.55),xc=1.93-It*(.49-.24*Ot)+bt*.86-Qi*(cn?.29:.42)-(.32-.09*It+.22*(1-It-bt))*Dn,Xo=$t(J,ht,At,Jo)*(2.54-xc),Cc=Xo?Math.atan2(Xo,Qn+.6):0;A.position.copy(Kt.position).add(xe.set(Fi*Qn+Li*Fs,xc+Xo-qt*Qn+.004*(pt.frameLoad??pt.drive??1)*Math.sin(pt.phase*2),Li*Qn-Fi*Fs)),A.rotation.set(Math.atan(qt)-Cc-(A.aspect<1?.284:.156)+.069*Dn+Qi*(cn?.024:.045)-bt*.089-It*(cn?-.023:.031)-It*Ot*.065,he+$A+U0(qo,pt.bank+(pt.windLean||0),Qn),ce,"YXZ");let D=Jt(A,J,At);if(at){let Ct=cn?4.25:3.18,vt=vu(Y,O,Kt.position,Fi,Li,-Ct,-Yt*(cn?.81:1.43));A.position.copy(Kt.position).add(xe.set(-Fi*Ct+Li*vt,1.69+qt*Ct,-Li*Ct-Fi*vt)),A.rotation.set(-Math.atan(qt)-(cn?.187:.132),he+Yo-Math.atan2(vt,Ct)*.62,-ce,"YXZ")}Rt||(g.target.position.copy(Kt.position),g.position.copy(Kt.position).add(xe.set(...Do))),A.updateMatrixWorld(),m.setFromProjectionMatrix(k.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),ct.update(Y,O,at,m);let V=null;Rt||(g.updateMatrixWorld(),g.target.updateMatrixWorld(),g.shadow.updateMatrices(g),V=g.shadow.getFrustum());let it=J.weather||0,et=f(it?901:O,A,at||!!D);for(let Ct of Y.values())Ct.updateVisibility(O,at,et,m,V),Rt&&(ft||it!==$)&&(Ct.road.material=it?Tn:Zf,Ct.apron&&(Ct.apron.material=Ct.road.material));Et?.visible&&Et.selectRocks(m,V);let tt=g2(J,ot),Bt=null;if(M.length=0,h.closeArms.fill(0),tt){let Ct=tt.helper;Wa(w,Ct.id*4,Ct.s,Ct.x),M.push(Ct),P.bike[Ct.id]=0,S[Ct.id]=1}for(let Ct=ht.length-1;Ct>=0;Ct--){let vt=ht[at?ht.length-1-Ct:Ct];if(vt===tt?.helper||vt.finish&&vt!==pt&&(at||O<64830||(vt=K0(vt,pt.finish||J.time),!vt)))continue;let le=gt*(vt.s-O);if(vt!==pt&&bI(h.closeArms,pt,vt,Math.abs(le)),le>=(at?-.25:D?-10:-To)&&le<(at?155:170)&&vt.s>=(at?-29:0)&&pm(M,vt,pt,gt)){let Vt=vt.id*4;if(vt.s>65e3)Uu(Kt,vt.s-65e3,vt.x),Kt.position.toArray(w,Vt),w[Vt+3]=Kt.rotation.y;else if(vt!==pt){let{x:fe,z:Pe}=px(vt.s,b);if(!D||le>12){let Te=fe+vt.x*ae-He,we=Pe-vt.x*Tt-Sn,Ze=4-gt*(Te*Tt+we*ae);if(Ze<-1||Math.abs(Te*ae-we*Tt)>2+Ze*(se+.16))continue}Wa(w,Vt,vt.s,vt.x,fe,Pe)}if(R.center.fromArray(w,Vt),R.center.y+=.8,S[vt.id]=V?.intersectsSphere(R)?1:0,(le>16||D&&le<-To)&&!S[vt.id]&&!m.intersectsSphere(R))continue;vt!==pt&&le<Q+.65&&P.project(vt.id,R.center,k,A.projectionMatrix),gm(M,vt,pt,gt,tt?.helper)}}let zt=at?-Yt:D||(J.camera==="shoulder"?1:0),wt=L(M,pt,tt?.helper,zt,A.aspect,gt,P);h.closeBike=F(M,pt,gt,zt,wt,P),h.mirror=J.weather===1?rt.batch:null,h.mirror?.reset(A),q&&q.batch.reset(He,w[os+1],Sn),h.impact=0;for(let Ct of M){Ct.id===nt&&Ct!==tt?.helper&&(Bt=Ct),h.inSun=S[Ct.id];let vt=q&&Math.abs(Ct.s-O)<16?q.batch:null;E2(h,Ct,J,B,G,tt,wt[Ct.id],vt,Wo,w,Qs)}lt.impact=h.impact,q&&q.render(c),h.mirror&&rt.render(c,A),h.finish(),h.spokes.finish(),B.finish(),G.finish(),it!==$&&($=We.value=it,g.color.set(it?15267327:16769981),g.intensity=[3.52,1.48,1.96][it],l.fog.density=pr[it],l.fog.color.set(it?12372952:15787735),Tn.specular.set(it?10001824:3420206),Tn.shininess=it?52:11),h.spray.finish(),d.renderOrder=!at&&!it&&O<900?-7:0,v.position.copy(A.position),v.updateMatrixWorld(),B.mesh.updateMatrixWorld(),G.mesh.updateMatrixWorld();let Qt=dt&&X.sample(At);if(Qt&&c.setDrawingBufferSize(innerWidth,innerHeight,Qt),j(J,A,c.domElement.height,w[os+1],Z.matches),c.render(l,A),H(Dn,k,h.rearward),Bt&&(qa(Kt,w,Bt.id*4,Bt.s),Ut.copy(Kt.position),Ut.y+=1.86,Ut.project(A),Math.abs(Ut.z)<1&&Math.abs(Ut.x)<.93&&Math.abs(Ut.y)<.85))return Ut}}export{TL as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
