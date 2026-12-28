var Mf=0,zA=1,vf=2;var js=1,Bf=2,Zr=3,Ln=0,en=1,re=2,$s=0,jr=1,HA=2,VA=3,KA=4,$r=5;var tr=100,Sf=101,wf=102,bf=103,Zc=104,Tf=200,da=201,Rf=202,Df=203,pa=204,ga=205,Qf=206,Ff=207,Lf=208,Nf=209,Uf=210,Pf=211,Of=212,Gf=213,kf=214,Ic=0,Cc=1,xc=2,Lr=3,_c=4,Ec=5,yc=6,Mc=7,ma=0,zf=1,Hf=2,Bi=0,YA=1,WA=2,qA=3,JA=4,XA=5,ZA=6,jA=7;var $A=300,Si=301,Cs=302,Ia=303,Ca=304,Ke=1e3,Ai=1001,vc=1002,Re=1003,to=1004;var th=1005;var he=1006,Vf=1007;var Pe=1008;var te=1009,eh=1010,nh=1011,Ji=1012,jc=1013,di=1014,Xe=1015,nn=1016,$c=1017,tl=1018,er=1020,eo=35902,no=35899,ih=1021,nr=1022,sn=1023,_i=1026,wi=1027,Je=1028,el=1029,hn=1030,nl=1031;var il=1033,xs=33776,Xi=33777,xa=33778,Zi=33779,io=35840,sl=35841,_s=35842,ir=35843,so=36196,sr=37492,rr=37496,ro=37488,oo=37489,or=37490,ao=37491,ji=37808,rl=37809,ol=37810,al=37811,Es=37812,cl=37813,ll=37814,Al=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,gl=37821,ys=36492,ml=36494,co=36495,lo=36283,Ao=36284,ar=36285,ho=36286;var Wo=2300,Bc=2301,gc=2302,DA=2303,QA=2400,FA=2401,LA=2402;var Kf=3200,sh=3201;var uo=0,Yf=1,ti="",pe="srgb",Ks="srgb-linear",Nr="linear",Se="srgb";var mc=7680;var Wf=519,qf=512,Jf=513,Xf=514,rh=515,Zf=516,jf=517,oh=518,ah=519,ch=35044,He=35048;var lh="300 es",qn=2e3,Ur=2001;function lI(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var AI={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(AI.Float16Array=Float16Array);function hI(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){let i=Pr("canvas");return i.style.display="block",i}var Ou={},Or=null;function qo(...i){let t="THREE."+i.shift();Or?Or("log",t,...i):console.log(t,...i)}function td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=td(i);let t="THREE."+i.shift();if(Or)Or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=td(i);let t="THREE."+i.shift();if(Or)Or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in Ou||(Ou[t]=!0,qt(...i))}function ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nd={[Ic]:Ic,[xc]:yc,[_c]:_c,[Lr]:Ec,[Cc]:Cc,[yc]:xc,[Mc]:Mc,[Ec]:Lr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,Ho=Math.PI/180,Gr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function uI(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fI(i,t,e){return i!==t?(e-i)/(t-i):0}function Vo(i,t,e){return(1-e)*i+e*t}function dI(i,t,e,n){return Vo(i,t,1-Math.exp(-e*n))}function pI(i,t=1){return t-Math.abs(Ah(i,t*2)-t)}function gI(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mI(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function II(i,t){return i+Math.floor(Math.random()*(t-i+1))}function CI(i,t){return i+Math.random()*(t-i)}function xI(i){return i*(.5-Math.random())}function _I(i){i!==void 0&&(Gu=i);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function EI(i){return i*Ho}function yI(i){return i*Gr}function MI(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vI(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function _a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function BI(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),A=o(e/2),l=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),h=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*c,A*u,A*f,a*l);break;case"YZY":i.set(A*f,a*c,A*u,a*l);break;case"ZXZ":i.set(A*u,A*f,a*c,a*l);break;case"XZX":i.set(a*c,A*d,A*h,a*l);break;case"YXY":i.set(A*h,a*c,A*d,a*l);break;case"ZYZ":i.set(A*d,A*h,a*c,a*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Il(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Il(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rn={DEG2RAD:Ho,RAD2DEG:Gr,generateUUID:Ms,clamp:de,euclideanModulo:Ah,mapLinear:uI,inverseLerp:fI,lerp:Vo,damp:dI,pingpong:pI,smoothstep:gI,smootherstep:mI,randInt:II,randFloat:CI,randFloatSpread:xI,seededRandom:_I,degToRad:EI,radToDeg:yI,isPowerOfTwo:MI,ceilPowerOfTwo:vI,floorPowerOfTwo:_a,setQuaternionFromProperEuler:BI,normalize:uh,denormalize:hh},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o+0],h=r[o+1],d=r[o+2],m=r[o+3];if(u!==m||A!==f||l!==h||c!==d){let p=A*f+l*h+c*d+u*m;p<0&&(f=-f,h=-h,d=-d,m=-m,p=-p);let g=1-a;if(p<.9995){let C=Math.acos(p),_=Math.sin(C);g=Math.sin(g*C)/_,a=Math.sin(a*C)/_,A=A*g+f*a,l=l*g+h*a,c=c*g+d*a,u=u*g+m*a}else{A=A*g+f*a,l=l*g+h*a,c=c*g+d*a,u=u*g+m*a;let C=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=C,l*=C,c*=C,u*=C}}t[e]=A,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[o],f=r[o+1],h=r[o+2],d=r[o+3];return t[e]=a*d+c*u+A*h-l*f,t[e+1]=A*d+c*f+l*u-a*h,t[e+2]=l*d+c*h+a*f-A*u,t[e+3]=c*d-a*u-A*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),f=A(n/2),h=A(s/2),d=A(r/2);switch(o){case"XYZ":this._x=f*c*u+l*h*d,this._y=l*h*u-f*c*d,this._z=l*c*d+f*h*u,this._w=l*c*u-f*h*d;break;case"YXZ":this._x=f*c*u+l*h*d,this._y=l*h*u-f*c*d,this._z=l*c*d-f*h*u,this._w=l*c*u+f*h*d;break;case"ZXY":this._x=f*c*u-l*h*d,this._y=l*h*u+f*c*d,this._z=l*c*d+f*h*u,this._w=l*c*u-f*h*d;break;case"ZYX":this._x=f*c*u-l*h*d,this._y=l*h*u+f*c*d,this._z=l*c*d-f*h*u,this._w=l*c*u+f*h*d;break;case"YZX":this._x=f*c*u+l*h*d,this._y=l*h*u+f*c*d,this._z=l*c*d-f*h*u,this._w=l*c*u-f*h*d;break;case"XZY":this._x=f*c*u-l*h*d,this._y=l*h*u-f*c*d,this._z=l*c*d+f*h*u,this._w=l*c*u+f*h*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],l=e[2],c=e[6],u=e[10],f=n+a+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-A)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-A)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(A+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(A+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-s*a,this._w=o*c-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,e=Math.sin(e*l)/c,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+A*l+o*u-a*c,this.y=n+A*c+a*l-r*u,this.z=s+A*u+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aA.copy(this).projectOnVector(t),this.sub(aA)}reflect(t){return this.sub(aA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aA=new F,ku=new Me,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l)}set(t,e,n,s,r,o,a,A,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],f=n[2],h=n[5],d=n[8],m=s[0],p=s[3],g=s[6],C=s[1],_=s[4],x=s[7],E=s[2],y=s[5],I=s[8];return r[0]=o*m+a*C+A*E,r[3]=o*p+a*_+A*y,r[6]=o*g+a*x+A*I,r[1]=l*m+c*C+u*E,r[4]=l*p+c*_+u*y,r[7]=l*g+c*x+u*I,r[2]=f*m+h*C+d*E,r[5]=f*p+h*_+d*y,r[8]=f*g+h*x+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*A+s*r*l-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],u=c*o-a*l,f=a*A-c*r,h=l*r-o*A,d=e*u+n*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(s*l-c*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(c*e-s*A)*m,t[5]=(s*r-a*e)*m,t[6]=h*m,t[7]=(n*A-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+t,-s*l,s*A,-s*(-l*o+A*a)+a+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cA.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cA.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cA=new ee,zu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function SI(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var me=SI();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,Sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ir===void 0&&(Ir=Pr("canvas")),Ir.width=t.width,Ir.height=t.height;let s=Ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wI=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wI++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lA(s[o].image)):r.push(lA(s[o]))}else r=lA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var bI=0,AA=new F,Ye=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=he,o=Pe,a=sn,A=te,l=i.DEFAULT_ANISOTROPY,c=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bI++}),this.uuid=Ms(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(AA).x}get height(){return this.source.getSize(AA).y}get depth(){return this.source.getSize(AA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$A)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=$A;Ye.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,l=A[0],c=A[4],u=A[8],f=A[1],h=A[5],d=A[9],m=A[2],p=A[6],g=A[10];if(Math.abs(c-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+p)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,x=(h+1)/2,E=(g+1)/2,y=(c+f)/4,I=(u+m)/4,M=(d+p)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=I/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=M/r),this.set(n,s,r,e),this}let C=Math.sqrt((p-d)*(p-d)+(u-m)*(u-m)+(f-c)*(f-c));return Math.abs(C)<.001&&(C=1),this.x=(p-d)/C,this.y=(u-m)/C,this.z=(f-c)/C,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:he,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:he,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,A,l,c,u,f,h,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l,c,u,f,h,d,m,p)}set(t,e,n,s,r,o,a,A,l,c,u,f,h,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=A,g[2]=l,g[6]=c,g[10]=u,g[14]=f,g[3]=h,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,h=o*u,d=a*c,m=a*u;e[0]=A*c,e[4]=-A*u,e[8]=l,e[1]=h+d*l,e[5]=f-m*l,e[9]=-a*A,e[2]=m-f*l,e[6]=d+h*l,e[10]=o*A}else if(t.order==="YXZ"){let f=A*c,h=A*u,d=l*c,m=l*u;e[0]=f+m*a,e[4]=d*a-h,e[8]=o*l,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=h*a-d,e[6]=m+f*a,e[10]=o*A}else if(t.order==="ZXY"){let f=A*c,h=A*u,d=l*c,m=l*u;e[0]=f-m*a,e[4]=-o*u,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*c,e[9]=m-f*a,e[2]=-o*l,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let f=o*c,h=o*u,d=a*c,m=a*u;e[0]=A*c,e[4]=d*l-h,e[8]=f*l+m,e[1]=A*u,e[5]=m*l+f,e[9]=h*l-d,e[2]=-l,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let f=o*A,h=o*l,d=a*A,m=a*l;e[0]=A*c,e[4]=m-f*u,e[8]=d*u+h,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=h*u+d,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*A,h=o*l,d=a*A,m=a*l;e[0]=A*c,e[4]=-u,e[8]=l*c,e[1]=f*u+m,e[5]=o*c,e[9]=h*u-d,e[2]=d*u-h,e[6]=a*c,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(TI,t,RI)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ls.crossVectors(n,kn),ls.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ls.crossVectors(n,kn)),ls.normalize(),za.crossVectors(kn,ls),s[0]=ls.x,s[4]=za.x,s[8]=kn.x,s[1]=ls.y,s[5]=za.y,s[9]=kn.y,s[2]=ls.z,s[6]=za.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],f=n[9],h=n[13],d=n[2],m=n[6],p=n[10],g=n[14],C=n[3],_=n[7],x=n[11],E=n[15],y=s[0],I=s[4],M=s[8],B=s[12],v=s[1],S=s[5],b=s[9],R=s[13],Q=s[2],N=s[6],G=s[10],P=s[14],W=s[3],U=s[7],V=s[11],J=s[15];return r[0]=o*y+a*v+A*Q+l*W,r[4]=o*I+a*S+A*N+l*U,r[8]=o*M+a*b+A*G+l*V,r[12]=o*B+a*R+A*P+l*J,r[1]=c*y+u*v+f*Q+h*W,r[5]=c*I+u*S+f*N+h*U,r[9]=c*M+u*b+f*G+h*V,r[13]=c*B+u*R+f*P+h*J,r[2]=d*y+m*v+p*Q+g*W,r[6]=d*I+m*S+p*N+g*U,r[10]=d*M+m*b+p*G+g*V,r[14]=d*B+m*R+p*P+g*J,r[3]=C*y+_*v+x*Q+E*W,r[7]=C*I+_*S+x*N+E*U,r[11]=C*M+_*b+x*G+E*V,r[15]=C*B+_*R+x*P+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],l=t[13],c=t[2],u=t[6],f=t[10],h=t[14],d=t[3],m=t[7],p=t[11],g=t[15],C=A*h-l*f,_=a*h-l*u,x=a*f-A*u,E=o*h-l*c,y=o*f-A*c,I=o*u-a*c;return e*(m*C-p*_+g*x)-n*(d*C-p*E+g*y)+s*(d*_-m*E+g*I)-r*(d*x-m*y+p*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],l=t[6],c=t[10];return e*(o*c-a*l)-n*(r*c-a*A)+s*(r*l-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],u=t[9],f=t[10],h=t[11],d=t[12],m=t[13],p=t[14],g=t[15],C=e*a-n*o,_=e*A-s*o,x=e*l-r*o,E=n*A-s*a,y=n*l-r*a,I=s*l-r*A,M=c*m-u*d,B=c*p-f*d,v=c*g-h*d,S=u*p-f*m,b=u*g-h*m,R=f*g-h*p,Q=C*R-_*b+x*S+E*v-y*B+I*M;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/Q;return t[0]=(a*R-A*b+l*S)*N,t[1]=(s*b-n*R-r*S)*N,t[2]=(m*I-p*y+g*E)*N,t[3]=(f*y-u*I-h*E)*N,t[4]=(A*v-o*R-l*B)*N,t[5]=(e*R-s*v+r*B)*N,t[6]=(p*x-d*I-g*_)*N,t[7]=(c*I-f*x+h*_)*N,t[8]=(o*b-a*v+l*M)*N,t[9]=(n*v-e*b-r*M)*N,t[10]=(d*y-m*x+g*C)*N,t[11]=(u*x-c*y-h*C)*N,t[12]=(a*B-o*S-A*M)*N,t[13]=(e*S-n*B+s*M)*N,t[14]=(m*_-d*E-p*C)*N,t[15]=(c*E-u*_+f*C)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+n,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,l=r+r,c=o+o,u=a+a,f=r*l,h=r*c,d=r*u,m=o*c,p=o*u,g=a*u,C=A*l,_=A*c,x=A*u,E=n.x,y=n.y,I=n.z;return s[0]=(1-(m+g))*E,s[1]=(h+x)*E,s[2]=(d-_)*E,s[3]=0,s[4]=(h-x)*y,s[5]=(1-(f+g))*y,s[6]=(p+C)*y,s[7]=0,s[8]=(d+_)*I,s[9]=(p-C)*I,s[10]=(1-(f+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),A=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let l=1/o,c=1/a,u=1/A;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=c,ri.elements[5]*=c,ri.elements[6]*=c,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=qn,A=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,m;if(A)d=r/(o-r),m=o*r/(o-r);else if(a===qn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ur)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qn,A=!1){let l=this.elements,c=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),d,m;if(A)d=1/(o-r),m=o/(o-r);else if(a===qn)d=-2/(o-r),m=-(o+r)/(o-r);else if(a===Ur)d=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new F,ri=new se,TI=new F(0,0,0),RI=new F(1,1,1),ls=new F,za=new F,kn=new F,Vu=new se,Ku=new Me,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],u=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},DI=0,Yu=new F,xr=new Me,Ni=new se,Ha=new F,Uo=new F,QI=new F,FI=new Me,Wu=new F(1,0,0),qu=new F(0,1,0),Ju=new F(0,0,1),Xu={type:"added"},LI={type:"removed"},_r={type:"childadded",child:null},hA={type:"childremoved",child:null},uA=!0,fA=!0,pn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:DI++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new dn,n=new Me,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ee}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=uA,this.matrixWorldAutoUpdate=fA,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(qu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(qu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Uo,Ha,this.up):Ni.lookAt(Ha,Uo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ni),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),_r.child=t,this.dispatchEvent(_r),_r.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(LI),hA.child=t,this.dispatchEvent(hA),hA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,QI),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,FI,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),l=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fA=t}};pn.DEFAULT_UP=new F(0,1,0);var Xn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},NI={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(l,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),h=.02,d=.005;l.inputState.pinching&&f>h+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(NI)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function dA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Ah(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dA(o,r,t+1/3),this.g=dA(o,r,t),this.b=dA(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return me.workingToColorSpace(yn.copy(this),t),Math.round(de(yn.r*255,0,255))*65536+Math.round(de(yn.g*255,0,255))*256+Math.round(de(yn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return t.h=A,t.s=l,t.l=c,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=pe){me.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Gs),oi.s===0&&(oi.h=Gs.h),Gs.s===0&&(Gs.h=oi.h);let n=Vo(oi.h,Gs.h,e),s=Vo(oi.s,Gs.s,e),r=Vo(oi.l,Gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new xt;xt.NAMES=id;var Xo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new F,Ui=new F,pA=new F,Pi=new F,Er=new F,yr=new F,Zu=new F,gA=new F,mA=new F,IA=new F,CA=new Fe,xA=new Fe,_A=new Fe,Zo=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Ui.subVectors(n,e),pA.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Ui),A=ai.dot(pA),l=Ui.dot(Ui),c=Ui.dot(pA),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(l*A-a*c)*f,d=(o*c-a*A)*f;return r.set(1-h-d,d,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,Pi)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Pi.x),A.addScaledVector(o,Pi.y),A.addScaledVector(a,Pi.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return CA.setScalar(0),xA.setScalar(0),_A.setScalar(0),CA.fromBufferAttribute(t,e),xA.fromBufferAttribute(t,n),_A.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(CA,r.x),o.addScaledVector(xA,r.y),o.addScaledVector(_A,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Ui.subVectors(t,e),ai.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),yr.subVectors(r,n),gA.subVectors(t,n);let A=Er.dot(gA),l=yr.dot(gA);if(A<=0&&l<=0)return e.copy(n);mA.subVectors(t,s);let c=Er.dot(mA),u=yr.dot(mA);if(c>=0&&u<=c)return e.copy(s);let f=A*u-c*l;if(f<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),e.copy(n).addScaledVector(Er,o);IA.subVectors(t,r);let h=Er.dot(IA),d=yr.dot(IA);if(d>=0&&h<=d)return e.copy(r);let m=h*l-A*d;if(m<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(yr,a);let p=c*d-h*u;if(p<=0&&u-c>=0&&h-d>=0)return Zu.subVectors(r,s),a=(u-c)/(u-c+(h-d)),e.copy(s).addScaledVector(Zu,a);let g=1/(p+m+f);return o=m*g,a=f*g,e.copy(n).addScaledVector(Er,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Po),Ka.subVectors(this.max,Po),Mr.subVectors(t.a,Po),vr.subVectors(t.b,Po),Br.subVectors(t.c,Po),!EA(UI,Mr,vr,Br,Ka)))return!1;As.subVectors(vr,Mr),hs.subVectors(Br,vr),ks.subVectors(Mr,Br);let e=[0,-As.z,As.y,0,-hs.z,hs.y,0,-ks.z,ks.y,As.z,0,-As.x,hs.z,0,-hs.x,ks.z,0,-ks.x,-As.y,As.x,0,-hs.y,hs.x,0,-ks.y,ks.x,0];return EA(e,Mr,vr,Br,Ka)?(Ya.crossVectors(As,hs),e=[Ya.x,Ya.y,Ya.z],EA(e,Mr,vr,Br,Ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,Va=new yi,Mr=new F,vr=new F,Br=new F,As=new F,hs=new F,ks=new F,Po=new F,Ka=new F,Ya=new F,zs=new F,UI=[1,0,0,0,1,0,0,0,1];function EA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),A=t.dot(zs),l=e.dot(zs),c=n.dot(zs);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var je=new F,Wa=new wt,PI=0,Yt=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:PI++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Xe,this.version=0,this._normalizationScale=t!==void 0?Il(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uh(t,this.array)}};var fs=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var gt=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},OI=new yi,Oo=new F,yA=new F,hi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):OI.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(yA)),this.expandByPoint(Oo.copy(t.center).sub(yA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},GI=0,Wn=new se,MA=new pn,Sr=new F,zn=new yi,Go=new yi,Ci=new F,qa=new F,Ja=new F,Lt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GI++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lI(t)?Vr:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return MA.lookAt(t),MA.updateMatrix(),this.applyMatrix4(MA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,zn.min),Ja.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(zn.min,Go.min),Ja.addVectors(zn.max,Go.max),zn.expandByPoint(qa),zn.expandByPoint(Ja)):(zn.expandByPoint(Go.min),zn.expandByPoint(Go.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ci.fromBufferAttribute(a,l),A&&(Sr.fromBufferAttribute(t,l),Ci.add(Sr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new F,A[B]=new F;let c=new F,u=new F,f=new F,h=new wt,d=new wt,m=new wt,p=new F,g=new F;function C(B,v,S){l[B]=l[v]=l[S]=1,c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,B),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,S),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let b=1/(d.x*m.y-m.x*d.y);isFinite(b)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(b),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(b),a[B].add(p),a[v].add(p),a[S].add(p),A[B].add(g),A[v].add(g),A[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let B=0,v=_.length;B<v;++B){let S=_[B],b=S.start,R=S.count;for(let Q=b,N=Math.min(t.count,b+R);Q<N;Q+=3)C(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new F,E=new F,y=new F,I=new F;function M(B){y.fromBufferAttribute(s,B),I.copy(y);let v=a[B];x.copy(v),x.sub(y.multiplyScalar(y.dot(v))).normalize(),x.lengthSq()===0&&(Math.abs(I.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(I,x).normalize()),E.crossVectors(I,v);let b=E.dot(A[B])<0?-1:1;o.setXYZW(B,x.x,x.y,x.z,b)}for(let B=0,v=n.count;B<v;++B)l[B]&&M(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,A=new F,l=new F,c=new F,u=new F;if(t)for(let f=0,h=t.count;f<h;f+=3){let d=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,d),A.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),a.add(c),A.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,A){let l=a.array,c=a.itemSize,u=a.normalized,f=new l.constructor(A.length*c),h=0,d=0;for(let m=0,p=A.length;m<p;m++){a.isInterleavedBufferAttribute?h=A[m]*a.data.stride+a.offset:h=A[m]*c;for(let g=0;g<c;g++)f[d++]=l[h++]}return new Yt(f,c,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=t(A,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let f=l[c],h=t(f,n);A.push(h)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let l=n[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,f=l.length;u<f;u++){let h=l[u];c.push(h.toJSON(t.data))}c.length>0&&(s[A]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,h=u.length;f<h;f++)c.push(u[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ws=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new F,Mn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Il(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uh(t,this.data.array)}},vA=new F,kI=new F,zI=new ee,li=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vA.subVectors(n,e).cross(kI.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zI.getNormalMatrix(t),s=this.coplanarPoint(vA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},HI=0,ui=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HI++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=jr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ga,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new F,BA=new F,Xa=new F,Za=new F,Kr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){BA.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(BA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=Za.dot(this.direction),A=-Za.dot(Xa),l=Za.lengthSq(),c=Math.abs(1-o*o),u,f,h,d;if(c>0)if(u=o*A-a,f=o*a-A,d=r*c,u>=0)if(f>=-d)if(f<=d){let m=1/c;u*=m,f*=m,h=u*(u+o*f+2*a)+f*(o*u+f+2*A)+l}else f=r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*A)+l;else f=-r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*A)+l;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-A),r),h=-u*u+f*(f+2*A)+l):f<=d?(u=0,f=Math.min(Math.max(-r,-A),r),h=f*(f+2*A)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-A),r),h=-u*u+f*(f+2*A)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(BA).addScaledVector(Xa,f),h}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,A=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,A=(t.min.z-f.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,u=t.x-o.x,f=t.y-o.y,h=t.z-o.z,d=e.x-o.x,m=e.y-o.y,p=e.z-o.z,g=n.x-o.x,C=n.y-o.y,_=n.z-o.z,x=Math.abs(A),E=Math.abs(l),y=Math.abs(c),I,M,B,v,S,b,R,Q,N,G,P,W;if(x>=E&&x>=y?(B=A,b=u,N=d,W=g,A>=0?(I=l,M=c,v=f,S=h,R=m,Q=p,G=C,P=_):(I=c,M=l,v=h,S=f,R=p,Q=m,G=_,P=C)):E>=y?(B=l,b=f,N=m,W=C,l>=0?(I=c,M=A,v=h,S=u,R=p,Q=d,G=_,P=g):(I=A,M=c,v=u,S=h,R=d,Q=p,G=g,P=_)):(B=c,b=h,N=p,W=_,c>=0?(I=A,M=l,v=u,S=f,R=d,Q=m,G=g,P=C):(I=l,M=A,v=f,S=u,R=m,Q=d,G=C,P=g)),B===0)return null;let U=I/B,V=M/B,J=1/B,X=v-U*b,at=S-V*b,H=R-U*N,L=Q-V*N,z=G-U*W,Z=P-V*W,Y=z*L-Z*H,it=X*Z-at*z,ut=H*at-L*X;if(s){if(Y<0||it<0||ut<0)return null}else if((Y<0||it<0||ut<0)&&(Y>0||it>0||ut>0))return null;let rt=Y+it+ut;if(rt===0)return null;let _t=J*(Y*b+it*N+ut*W);return(rt>0?_t<0:_t>0)?null:this.at(_t/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new se,Hs=new Kr,ja=new hi,tf=new F,$a=new F,tc=new F,ec=new F,ef=new F,nf=new F,sf=new F,nc=new wt,ic=new wt,sc=new wt,SA=new Fe,rc=new Fe,rf=new F,oc=new F,Jt=class extends pn{constructor(t=new Lt,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){rc.setScalar(0);for(let l=0,c=o.length;l<c;l++){let u=A[l];u!==0&&(SA.fromBufferAttribute(o[l],e),a?rc.addScaledVector(SA,u):rc.addScaledVector(SA.sub(n),u))}n.add(rc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(ja.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ja,tf)===null||Hs.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&($u.copy(r).invert(),Hs.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),_=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,E=_;x<E;x+=3){let y=a.getX(x),I=a.getX(x+1),M=a.getX(x+2);s=ac(this,g,t,n,l,c,u,y,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(a.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);s=ac(this,o,t,n,l,c,u,C,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),_=Math.min(A.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,E=_;x<E;x+=3){let y=x,I=x+1,M=x+2;s=ac(this,g,t,n,l,c,u,y,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(A.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=p,_=p+1,x=p+2;s=ac(this,o,t,n,l,c,u,C,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function VI(i,t,e,n,s,r,o,a){let A;if(t.side===en?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===Ln,a),A===null)return null;oc.copy(a),oc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(oc);return l<e.near||l>e.far?null:{distance:l,point:oc.clone(),object:i}}function ac(i,t,e,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,$a),i.getVertexAttribute("position",A,tc),i.getVertexAttribute("position",l,ec);let c=VI(i,t,e,n,$a,tc,ec,rf);if(c){let u=new F;Zo.getBarycoord(rf,$a,tc,ec,u),s&&(i.getVertexAttribute("uv",a,nc),i.getVertexAttribute("uv",A,ic),i.getVertexAttribute("uv",l,sc),c.uv=new wt().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),r&&(i.getVertexAttribute("uv1",a,nc),i.getVertexAttribute("uv1",A,ic),i.getVertexAttribute("uv1",l,sc),c.uv1=new wt().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),o&&(i.getVertexAttribute("normal",a,ef),i.getVertexAttribute("normal",A,nf),i.getVertexAttribute("normal",l,sf),c.normal=new F().addScaledVector(ef,u.x).addScaledVector(nf,u.y).addScaledVector(sf,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:A,c:l,normal:new F,materialIndex:0};Zo.getNormal($a,tc,ec,f.normal),c.face=f,c.barycoord=u}return c}var Ue=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,A,l=Re,c=Re,u,f){super(null,o,a,A,l,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class extends Yt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new se,of=new se,cc=[],af=new yi,KI=new se,ko=new Jt,zo=new hi,qs=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,KI)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),af.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),zo.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),of.multiplyMatrices(n,wr),ko.matrixWorld=of,ko.raycast(t,cc);for(let o=0,a=cc.length;o<a;o++){let A=cc[o];A.instanceId=r,A.object=this,e.push(A)}cc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ue(new Float32Array(s*this.count),s,this.count,Je,Xe));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new hi,YI=new wt(.5,.5),lc=new F,Mi=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],d=r[8],m=r[9],p=r[10],g=r[11],C=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-o,h-c,g-d,E-C).normalize(),s[1].setComponents(l+o,h+c,g+d,E+C).normalize(),s[2].setComponents(l+a,h+u,g+m,E+_).normalize(),s[3].setComponents(l-a,h-u,g-m,E-_).normalize(),n)s[4].setComponents(A,f,p,x).normalize(),s[5].setComponents(l-A,h-f,g-p,E-x).normalize();else if(s[4].setComponents(l-A,h-f,g-p,E-x).normalize(),e===qn)s[5].setComponents(l+A,h+f,g+p,E+x).normalize();else if(e===Ur)s[5].setComponents(A,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=YI.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lc.x=s.normal.x>0?t.max.x:t.min.x,lc.y=s.normal.y>0?t.max.y:t.min.y,lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new se,bc=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yr=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lf=new se,NA=new Kr,Ac=new hi,hc=new F,jo=class extends pn{constructor(t=new Lt,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,t.ray.intersectsSphere(Ac)===!1)return;lf.copy(s).invert(),NA.copy(t.ray).applyMatrix4(lf);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let d=f,m=h;d<m;d++){let p=l.getX(d);hc.fromBufferAttribute(u,p),Af(hc,p,A,s,t,e,this)}}else{let f=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let d=f,m=h;d<m;d++)hc.fromBufferAttribute(u,d),Af(hc,d,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Af(i,t,e,n,s,r,o){let a=NA.distanceSqToPoint(i);if(a<e){let A=new F;NA.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $o=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Re,this.minFilter=Re,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this}},ds=class extends Ye{constructor(t=[],e,n,s,r,o,a,A,l,c,u,f){super(null,o,a,A,l,c,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ta=class extends ds{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Ai,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wr=class extends ds{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Si),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ea=class extends Ye{constructor(t=[],e=Si,n,s,r,o,a,A,l,c){super(t,e,n,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Ye{constructor(t,e,n,s,r,o,a,A,l){super(t,e,n,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Ye{constructor(t,e,n=di,s,r,o,a=Re,A=Re,l,c=_i,u=1){if(c!==_i&&c!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends Vi{constructor(t,e=di,n=Si,s,r,o=Re,a=Re,A,l=_i){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tn=class i extends Lt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],u=[],f=0,h=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2));function d(m,p,g,C,_,x,E,y,I,M,B){let v=x/I,S=E/M,b=x/2,R=E/2,Q=y/2,N=I+1,G=M+1,P=0,W=0,U=new F;for(let V=0;V<G;V++){let J=V*S-R;for(let X=0;X<N;X++){let at=X*v-b;U[m]=at*C,U[p]=J*_,U[g]=Q,l.push(U.x,U.y,U.z),U[m]=0,U[p]=0,U[g]=y>0?1:-1,c.push(U.x,U.y,U.z),u.push(X/I),u.push(1-V/M),P+=1}}for(let V=0;V<M;V++)for(let J=0;J<I;J++){let X=f+J+N*V,at=f+J+N*(V+1),H=f+(J+1)+N*(V+1),L=f+(J+1)+N*V;A.push(X,at,L),A.push(at,H,L),W+=6}a.addGroup(h,W,B),h+=W,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sa=class i extends Lt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],l=new F,c=new wt;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let h=n+u/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,A.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class i extends Lt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],h=[],d=0,m=[],p=n/2,g=0;C(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2));function C(){let x=new F,E=new F,y=0,I=(e-t)/n;for(let M=0;M<=r;M++){let B=[],v=M/r,S=v*(e-t)+t;for(let b=0;b<=s;b++){let R=b/s,Q=R*A+a,N=Math.sin(Q),G=Math.cos(Q);E.x=S*N,E.y=-v*n+p,E.z=S*G,u.push(E.x,E.y,E.z),x.set(N,I,G).normalize(),f.push(x.x,x.y,x.z),h.push(R,1-v),B.push(d++)}m.push(B)}for(let M=0;M<s;M++)for(let B=0;B<r;B++){let v=m[B][M],S=m[B+1][M],b=m[B+1][M+1],R=m[B][M+1];(t>0||B!==0)&&(c.push(v,S,R),y+=3),(e>0||B!==r-1)&&(c.push(S,b,R),y+=3)}l.addGroup(g,y,0),g+=y}function _(x){let E=d,y=new wt,I=new F,M=0,B=x===!0?t:e,v=x===!0?1:-1;for(let b=1;b<=s;b++)u.push(0,p*v,0),f.push(0,v,0),h.push(.5,.5),d++;let S=d;for(let b=0;b<=s;b++){let Q=b/s*A+a,N=Math.cos(Q),G=Math.sin(Q);I.x=B*G,I.y=p*v,I.z=B*N,u.push(I.x,I.y,I.z),f.push(0,v,0),y.x=N*.5+.5,y.y=G*.5*v+.5,h.push(y.x,y.y),d++}for(let b=0;b<s;b++){let R=E+b,Q=S+b;x===!0?c.push(Q,Q+1,R):c.push(Q+1,Q,R),M+=3}l.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,A=r-1,l;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let c=n[s],f=n[s+1]-c,h=(o-c)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=e||(o.isVector2?new wt:new F);return A.copy(a).sub(o).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,A=new se;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(de(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(A.makeRotationAxis(a,d))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(de(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(A.makeRotationAxis(s[d],h*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=A-this.aX,h=l-this.aY;A=f*c-h*u+this.aX,l=f*u+h*c+this.aY}return n.set(A,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends oa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,o,a,A){i=r,t=a,e=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,l){s(o,a,l*(a-r),l*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,l,c,u){let f=(o-r)/l-(a-r)/(l+c)+(a-o)/c,h=(a-o)/c-(A-o)/(c+u)+(A-a)/u;f*=c,h*=c,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var hf=new F,uf=new F,wA=new fh,bA=new fh,TA=new fh,jn=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let l,c;this.closed||a>0?l=s[(a-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),l=uf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(c),h);m<1e-4&&(m=1),d<1e-4&&(d=m),p<1e-4&&(p=m),wA.initNonuniformCatmullRom(l.x,u.x,f.x,c.x,d,m,p),bA.initNonuniformCatmullRom(l.y,u.y,f.y,c.y,d,m,p),TA.initNonuniformCatmullRom(l.z,u.z,f.z,c.z,d,m,p)}else this.curveType==="catmullrom"&&(wA.initCatmullRom(l.x,u.x,f.x,c.x,this.tension),bA.initCatmullRom(l.y,u.y,f.y,c.y,this.tension),TA.initCatmullRom(l.z,u.z,f.z,c.z,this.tension));return n.set(wA.calc(A),bA.calc(A),TA.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ff(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,A=i*a;return(2*e-2*n+r+o)*A+(-3*e+3*n-2*r-o)*a+r*i+e}function WI(i,t){let e=1-i;return e*e*t}function qI(i,t){return 2*(1-i)*i*t}function JI(i,t){return i*i*t}function Ko(i,t,e,n){return WI(i,t)+qI(i,e)+JI(i,n)}function XI(i,t){let e=1-i;return e*e*e*t}function ZI(i,t){let e=1-i;return 3*e*e*i*t}function jI(i,t){return 3*(1-i)*i*i*t}function $I(i,t){return i*i*i*t}function Yo(i,t,e,n,s){return XI(i,t)+ZI(i,e)+jI(i,n)+$I(i,s)}var Rc=class extends Zn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,s.x,r.x,o.x,a.x),Yo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends Zn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,s.x,r.x,o.x,a.x),Yo(t,s.y,r.y,o.y,a.y),Yo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qc=class extends Zn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends Zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends Zn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Zn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y),Ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],l=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ff(a,A.x,l.x,c.x,u.x),ff(a,A.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},t1=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:jn,CubicBezierCurve:Rc,CubicBezierCurve3:Dc,EllipseCurve:oa,LineCurve:Qc,LineCurve3:Fc,QuadraticBezierCurve:Lc,QuadraticBezierCurve3:aa,SplineCurve:Nc});var ps=class i extends Lt{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],l=[],c=1/e,u=new F,f=new wt,h=new F,d=new F,m=new F,p=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,m.copy(h),h.normalize(),A.push(h.x,h.y,h.z);break;case t.length-1:m.normalize(),A.push(m.x,m.y,m.z);break;default:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,d.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),A.push(h.x,h.y,h.z),m.copy(d)}for(let C=0;C<=e;C++){let _=n+C*c*s,x=Math.sin(_),E=Math.cos(_);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*E,o.push(u.x,u.y,u.z),f.x=C/e,f.y=y/(t.length-1),a.push(f.x,f.y);let I=A[3*y+0]*x,M=A[3*y+1],B=A[3*y+0]*E;l.push(I,M,B)}}for(let C=0;C<e;C++)for(let _=0;_<t.length-1;_++){let x=_+C*t.length,E=x,y=x+t.length,I=x+t.length+1,M=x+1;r.push(E,y,M),r.push(I,M,y)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var vn=class i extends Lt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),l=a+1,c=A+1,u=t/a,f=e/A,h=[],d=[],m=[],p=[];for(let g=0;g<c;g++){let C=g*f-o;for(let _=0;_<l;_++){let x=_*u-r;d.push(x,-C,0),m.push(0,0,1),p.push(_/a),p.push(1-g/A)}}for(let g=0;g<A;g++)for(let C=0;C<a;C++){let _=C+l*g,x=C+l*(g+1),E=C+1+l*(g+1),y=C+1+l*g;h.push(_,x,y),h.push(x,E,y)}this.setIndex(h),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vi=class i extends Lt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],A=[],l=[],c=[],u=t,f=(e-t)/s,h=new F,d=new wt;for(let m=0;m<=s;m++){for(let p=0;p<=n;p++){let g=r+p/n*o;h.x=u*Math.cos(g),h.y=u*Math.sin(g),A.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,c.push(d.x,d.y)}u+=f}for(let m=0;m<s;m++){let p=m*(n+1);for(let g=0;g<n;g++){let C=g+p,_=C,x=C+n+1,E=C+n+2,y=C+1;a.push(_,x,y),a.push(x,E,y)}}this.setIndex(a),this.setAttribute("position",new gt(A,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var An=class i extends Lt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,c=[],u=new F,f=new F,h=[],d=[],m=[],p=[];for(let g=0;g<=n;g++){let C=[],_=g/n,x=o+_*a,E=t*Math.cos(x),y=Math.sqrt(t*t-E*E),I=0;g===0&&o===0?I=.5/e:g===n&&A===Math.PI&&(I=-.5/e);for(let M=0;M<=e;M++){let B=M/e,v=s+B*r;u.x=-y*Math.cos(v),u.y=E,u.z=y*Math.sin(v),d.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(B+I,1-_),C.push(l++)}c.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let _=c[g][C+1],x=c[g][C],E=c[g+1][C],y=c[g+1][C+1];(g!==0||o>0)&&h.push(_,x,y),(g!==n-1||A<Math.PI)&&h.push(x,E,y)}this.setIndex(h),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends Lt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],f=new F,h=new F,d=new F;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let g=0;g<=s;g++){let C=g/s*r;h.x=(t+e*Math.cos(p))*Math.cos(C),h.y=(t+e*Math.cos(p))*Math.sin(C),h.z=e*Math.sin(p),l.push(h.x,h.y,h.z),f.x=t*Math.cos(C),f.y=t*Math.sin(C),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(g/s),u.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let g=(s+1)*m+p-1,C=(s+1)*(m-1)+p-1,_=(s+1)*(m-1)+p,x=(s+1)*m+p;A.push(g,C,x),A.push(C,_,x)}this.setIndex(A),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var fi=class i extends Lt{constructor(t=new aa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,A=new F,l=new wt,c=new F,u=[],f=[],h=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2));function m(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),C(),g()}function p(_){c=t.getPointAt(_/e,c);let x=o.normals[_],E=o.binormals[_];for(let y=0;y<=s;y++){let I=y/s*Math.PI*2,M=Math.sin(I),B=-Math.cos(I);A.x=B*x.x+M*E.x,A.y=B*x.y+M*E.y,A.z=B*x.z+M*E.z,A.normalize(),f.push(A.x,A.y,A.z),a.x=c.x+n*A.x,a.y=c.y+n*A.y,a.z=c.z+n*A.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),y=(s+1)*_+(x-1),I=(s+1)*_+x,M=(s+1)*(_-1)+x;d.push(E,y,M),d.push(y,I,M)}}function C(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)l.x=_/e,l.y=x/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new t1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function e1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var sd={clone:cr,merge:Bn},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=e1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qr=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Js=class extends qr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},we=class extends ui{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jr=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oc=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:QA,endingEnd:QA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case FA:r=t,a=2*e-n;break;case LA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case FA:o=t,A=2*n-e;break;case LA:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-f*p+2*f*m-f*d,C=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*d+1,_=(-1-h)*p+(1.5+h)*m+.5*d,x=h*p-h*m;for(let E=0;E!==a;++E)r[E]=g*o[c+E]+C*o[l+E]+_*o[A+E]+x*o[u+E];return r}},Gc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[A+f]*c;return r}},kc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*m+o[A+p]*d;return r}let f=a*2,h=t-1;for(let d=0;d!==a;++d){let m=o[l+d],p=o[A+d],g=h*f+d*2,C=u[g],_=u[g+1],x=t*f+d*2,E=c[x],y=c[x+1],I=r1(n,e,C,E,s);r[d]=rd(I,m,_,y,p)}return r}};function rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function s1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function r1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=rd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let A=s1(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uc(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case Bc:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break;case DA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return DA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uc(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uc(this.settings)&&(gf(this.settings.inTangents,t),gf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){Zt("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Zt("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&hI(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)A=!0;else{let u=a*n,f=u-n,h=u+n;for(let d=0;d!==n;++d){let m=e[u+d];if(m!==e[f+d]||m!==e[h+d]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)e[A+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Bc;var ms=class extends Hn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Wo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="color";var Vc=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Vc.prototype.ValueTypeName="number";var Kc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)Me.slerpFlat(r,0,o,l-a,o,l,A);return r}},ca=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Hn{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Wo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Yc.prototype.ValueTypeName="vector";var Fr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(mf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!mf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let h=l[u],d=l[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new Wc,Ki=class{constructor(t){this.manager=t!==void 0?t:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},UA=class extends Error{constructor(t,e){super(t),this.response=e}},Xs=class extends Ki{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Fr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ki[t]!==void 0){ki[t].push({onLoad:e,onProgress:n,onError:s});return}ki[t]=[],ki[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,A=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=ki[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0,m=0,p=new ReadableStream({start(g){C();function C(){u.read().then(({done:_,value:x})=>{if(_)g.close();else{m+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:h});for(let y=0,I=c.length;y<I;y++){let M=c[y];M.onProgress&&M.onProgress(E)}g.enqueue(x),C()}},_=>{g.error(_)})}}});return new Response(p)}else throw new UA(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(A){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return l.arrayBuffer().then(d=>h.decode(d))}}}).then(l=>{Fr.add(`file:${t}`,l);let c=ki[t];delete ki[t];for(let u=0,f=c.length;u<f;u++){let h=c[u];h.onLoad&&h.onLoad(l)}}).catch(l=>{let c=ki[t];if(c===void 0)throw this.manager.itemError(t),l;delete ki[t];for(let u=0,f=c.length;u<f;u++){let h=c[u];h.onError&&h.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=new WeakMap,qc=class extends Ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Tr.get(o);u===void 0&&(u=[],Tr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Pr("img");function A(){c(),e&&e(this);let u=Tr.get(this)||[];for(let f=0;f<u.length;f++){let h=u[f];h.onLoad&&h.onLoad(this)}Tr.delete(this),r.manager.itemEnd(t)}function l(u){c(),s&&s(u),Fr.remove(`image:${t}`);let f=Tr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onError&&d.onError(u)}Tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Zs=class extends Ki{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,o=new qc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},la=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends la{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},RA=new se,If=new F,Cf=new F,Jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=te,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;If.setFromMatrixPosition(t.matrixWorld),e.position.copy(If),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){RA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(RA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(RA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=new F,dc=new Me,xi=new F,Yi=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fc,dc,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fc,dc,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new F,xf=new wt,_f=new wt,bn=class extends Yi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,xf,_f),e.subVectors(_f,xf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ha=class extends Yi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},PA=class extends Jc{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new PA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wi=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},qi=class extends Ws{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Rr=-90,Dr=1,Xr=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Rr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new bn(Rr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new bn(Rr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new bn(Rr,Dr,t,e);a.layers=this.layers,this.add(a);let A=new bn(Rr,Dr,t,e);A.layers=this.layers,this.add(A);let l=new bn(Rr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Xc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",o1=new RegExp("["+ph+"]","g"),gh="[^"+ph+"]",a1="[^"+ph.replace("\\.","")+"]",c1=/((?:WC+[\/:])*)/.source.replace("WC",gh),l1=/(WCOD+)?/.source.replace("WCOD",a1),A1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),u1=new RegExp("^"+c1+l1+A1+h1+"$"),f1=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],OA=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(t){let e=u1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(n)||pc.includes(e.objectIndex)||pc.includes(s)||pc.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=OA;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var Ef=new se,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new Kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ef.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(t,e=!0,n=[]){return GA(t,this,n,e),n.sort(yf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)GA(t[s],this,n,e);return n.sort(yf),n}};function yf(i,t){return i.distance-t.distance}function GA(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)GA(r[o],t,e,!0)}}var kA=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=d1(n);switch(e){case ih:return i*t;case Je:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case hn:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case nr:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case xs:case Xi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case Zi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case ir:return Math.max(i,16)*Math.max(t,8)/4;case io:case _s:return Math.max(i,8)*Math.max(t,8)/2;case so:case sr:case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ji:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Es:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ys:case ml:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ar:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d1(i){switch(i){case te:case eh:return{byteLength:1,components:1};case Ji:case nh:case nn:return{byteLength:2,components:1};case $c:case tl:return{byteLength:2,components:4};case di:case jc:case Xe:return{byteLength:4,components:1};case eo:case no:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function C1(i){let t=new WeakMap;function e(A,l){let c=A.array,u=A.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),A.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:f}}function n(A,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,A),f.length===0)i.bufferSubData(c,0,u);else{f.sort(s);let h=0;for(let d=1;d<f.length;d++){let m=f[h],p=f[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++h,f[h]=p)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let p=f[d];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(i.deleteBuffer(l.buffer),t.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=t.get(A);(!u||u.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H1=`#define PI 3.141592653589793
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
} // validated`,V1=`vec3 transformedNormal = objectNormal;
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
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,tC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eC=`#ifdef USE_ENVMAP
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
#endif`,nC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oC=`#ifdef USE_GRADIENTMAP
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
}`,aC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hC=`#ifdef USE_ANISOTROPY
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
#endif`,uC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gC=`PhysicalMaterial material;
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
#endif`,mC=`uniform sampler2D dfgLUT;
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
}`,IC=`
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
#endif`,CC=`#if defined( RE_IndirectDiffuse )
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
#endif`,xC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_C=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,EC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bC=`#if defined( USE_POINTS_UV )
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
#endif`,TC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QC=`#if defined( USE_MORPHCOLORS )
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
#endif`,FC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LC=`#ifdef USE_MORPHTARGETS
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
#endif`,NC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zC=`#ifdef USE_NORMALMAP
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
#endif`,HC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$C=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:x1,alphahash_pars_fragment:_1,alphamap_fragment:E1,alphamap_pars_fragment:y1,alphatest_fragment:M1,alphatest_pars_fragment:v1,aomap_fragment:B1,aomap_pars_fragment:S1,batching_pars_vertex:w1,batching_vertex:b1,begin_vertex:T1,beginnormal_vertex:R1,bsdfs:D1,iridescence_fragment:Q1,bumpmap_pars_fragment:F1,clipping_planes_fragment:L1,clipping_planes_pars_fragment:N1,clipping_planes_pars_vertex:U1,clipping_planes_vertex:P1,color_fragment:O1,color_pars_fragment:G1,color_pars_vertex:k1,color_vertex:z1,common:H1,defaultnormal_vertex:V1,displacementmap_pars_vertex:K1,displacementmap_vertex:Y1,emissivemap_fragment:W1,emissivemap_pars_fragment:q1,colorspace_fragment:J1,colorspace_pars_fragment:X1,envmap_fragment:Z1,envmap_common_pars_fragment:j1,envmap_pars_fragment:$1,envmap_pars_vertex:tC,envmap_physical_pars_fragment:hC,envmap_vertex:eC,fog_vertex:nC,fog_pars_vertex:iC,fog_fragment:sC,fog_pars_fragment:rC,gradientmap_pars_fragment:oC,lightmap_pars_fragment:aC,lights_lambert_fragment:cC,lights_lambert_pars_fragment:lC,lights_pars_begin:AC,lights_toon_fragment:uC,lights_toon_pars_fragment:fC,lights_phong_fragment:dC,lights_phong_pars_fragment:pC,lights_physical_fragment:gC,lights_physical_pars_fragment:mC,lights_fragment_begin:IC,lights_fragment_maps:CC,lights_fragment_end:xC,lightprobes_pars_fragment:_C,logdepthbuf_fragment:EC,logdepthbuf_pars_fragment:yC,logdepthbuf_pars_vertex:MC,logdepthbuf_vertex:vC,map_fragment:BC,map_pars_fragment:SC,map_particle_fragment:wC,map_particle_pars_fragment:bC,metalnessmap_fragment:TC,metalnessmap_pars_fragment:RC,morphinstance_vertex:DC,morphcolor_vertex:QC,morphnormal_vertex:FC,morphtarget_pars_vertex:LC,morphtarget_vertex:NC,normal_fragment_begin:UC,normal_fragment_maps:PC,normal_pars_fragment:OC,normal_pars_vertex:GC,normal_vertex:kC,normalmap_pars_fragment:zC,clearcoat_normal_fragment_begin:HC,clearcoat_normal_fragment_maps:VC,clearcoat_pars_fragment:KC,iridescence_pars_fragment:YC,opaque_fragment:WC,packing:qC,premultiplied_alpha_fragment:JC,project_vertex:XC,dithering_fragment:ZC,dithering_pars_fragment:jC,roughnessmap_fragment:$C,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ox,skinning_vertex:ax,skinnormal_vertex:cx,specularmap_fragment:lx,specularmap_pars_fragment:Ax,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:fx,transmission_pars_fragment:dx,uv_pars_fragment:px,uv_pars_vertex:gx,uv_vertex:mx,worldpos_vertex:Ix,background_vert:Cx,background_frag:xx,backgroundCube_vert:_x,backgroundCube_frag:Ex,cube_vert:yx,cube_frag:Mx,depth_vert:vx,depth_frag:Bx,distance_vert:Sx,distance_frag:wx,equirect_vert:bx,equirect_frag:Tx,linedashed_vert:Rx,linedashed_frag:Dx,meshbasic_vert:Qx,meshbasic_frag:Fx,meshlambert_vert:Lx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:Px,meshnormal_vert:Ox,meshnormal_frag:Gx,meshphong_vert:kx,meshphong_frag:zx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:Kx,meshtoon_frag:Yx,points_vert:Wx,points_frag:qx,shadow_vert:Jx,shadow_frag:Xx,sprite_vert:Zx,sprite_frag:jx},Ma=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:$s});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===Pe&&(e.minFilter=he),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new Jt(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(i,t,e){return new Ma(i,{minFilter:Pe,generateMipmaps:t,type:nn,colorSpace:Ks,depthBuffer:e})}function po(i,t,e){return new Le({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:en,blending:$s,depthTest:!1,depthWrite:!1})}function ad(i){return po(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cd(i){return po(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $x=256,ld=256,t_=512,xh=class{constructor(t){this._cubeMapGenerator=new _l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(_a(6/r),16),$x),a=Math.min(2*o,ld),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=El(o,!1,!1),n.texture.minFilter=he);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=e_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_a(s),ld),t_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function e_(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ti={basic:{uniforms:Bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Bn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Bn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new xt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Bn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Bn([bt.points,bt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Bn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Bn([bt.common,bt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Bn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Bn([bt.sprite,bt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Bn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Bn([bt.lights,bt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ti.physical={uniforms:Bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Cl={r:0,b:0,g:0},n_=new se,bd=new ee;bd.set(-1,0,0,0,1,0,0,0,1);function i_(i,t,e,n,s,r){let o=new xt(0),a=s===!0?0:1,A,l,c=null,u=0,f=null,h=new WeakMap,d=null;function m(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let I=y.mapping;(I===Si||I===Cs||I===Ia||I===Ca)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(E):y=t.get(y)}return y}function p(E){let y=E.background,I=h.get(E);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},h.set(E,I));let M=E.backgroundBlurriness;if(I.texture!==y||I.version!==y.pmremVersion||I.blurriness!==M){let B=y.image;if(!(B&&(y.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;d===null&&(d=new xh(i)),I.renderTarget=d.fromTexture(y,M,I.renderTarget),I.texture!==y&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),y.addEventListener("dispose",I.onTextureDispose),I.texture=y),I.version=y.pmremVersion,I.blurriness=M}return I.renderTarget.texture}function g(E){let y=!1,I=m(E);I===null?_(o,a):I&&I.isColor&&(_(I,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(E,y){let I=m(y);I&&I.isCubeTexture?(l===void 0&&(l=new Jt(new Tn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:cr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,B,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=I,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(y.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=me.getTransfer(I.colorSpace)!==Se,(c!==I||u!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=I,u=I.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):I&&I.isTexture&&(A===void 0&&(A=new Jt(new vn(2,2),new Le({name:"BackgroundMaterial",uniforms:cr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=I,A.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,A.material.toneMapped=me.getTransfer(I.colorSpace)!==Se,I.matrixAutoUpdate===!0&&I.updateMatrix(),A.material.uniforms.uvTransform.value.copy(I.matrix),(c!==I||u!==I.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,c=I,u=I.version,f=i.toneMapping),A.layers.enableAll(),E.unshift(A,A.geometry,A.material,0,0,null))}function _(E,y){E.getRGB(Cl,dh(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,y,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),h=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,_(o,a)},render:g,addToRenderList:C,dispose:x}}function s_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,b,R,Q,N){let G=!1,P=u(S,Q,R,b);r!==P&&(r=P,l(r.object)),G=h(S,Q,R,N),G&&d(S,Q,R,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(S,b,R,Q),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function A(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function u(S,b,R,Q){let N=Q.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let P=S.isInstancedMesh===!0?S.id:0,W=G[P];W===void 0&&(W={},G[P]=W);let U=W[R.id];U===void 0&&(U={},W[R.id]=U);let V=U[N];return V===void 0&&(V=f(A()),U[N]=V),V}function f(S){let b=[],R=[],Q=[];for(let N=0;N<e;N++)b[N]=0,R[N]=0,Q[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:Q,object:S,attributes:{},index:null}}function h(S,b,R,Q){let N=r.attributes,G=b.attributes,P=0,W=R.getAttributes();for(let U in W)if(W[U].location>=0){let J=N[U],X=G[U];if(X===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),J===void 0||J.attribute!==X||X&&J.data!==X.data)return!0;P++}return r.attributesNum!==P||r.index!==Q}function d(S,b,R,Q){let N={},G=b.attributes,P=0,W=R.getAttributes();for(let U in W)if(W[U].location>=0){let J=G[U];J===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let X={};X.attribute=J,J&&J.data&&(X.data=J.data),N[U]=X,P++}r.attributes=N,r.attributesNum=P,r.index=Q}function m(){let S=r.newAttributes;for(let b=0,R=S.length;b<R;b++)S[b]=0}function p(S){g(S,0)}function g(S,b){let R=r.newAttributes,Q=r.enabledAttributes,N=r.attributeDivisors;R[S]=1,Q[S]===0&&(i.enableVertexAttribArray(S),Q[S]=1),N[S]!==b&&(i.vertexAttribDivisor(S,b),N[S]=b)}function C(){let S=r.newAttributes,b=r.enabledAttributes;for(let R=0,Q=b.length;R<Q;R++)b[R]!==S[R]&&(i.disableVertexAttribArray(R),b[R]=0)}function _(S,b,R,Q,N,G,P){P===!0?i.vertexAttribIPointer(S,b,R,N,G):i.vertexAttribPointer(S,b,R,Q,N,G)}function x(S,b,R,Q){m();let N=Q.attributes,G=R.getAttributes(),P=b.defaultAttributeValues;for(let W in G){let U=G[W];if(U.location>=0){let V=N[W];if(V===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let J=V.normalized,X=V.itemSize,at=t.get(V);if(at===void 0)continue;let H=at.buffer,L=at.type,z=at.bytesPerElement,Z=L===i.INT||L===i.UNSIGNED_INT||V.gpuType===jc;if(V.isInterleavedBufferAttribute){let Y=V.data,it=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,ut=V.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let rt=0;rt<U.locationSize;rt++)g(U.location+rt,Y.meshPerAttribute);S.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<U.locationSize;rt++)p(U.location+rt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let rt=0;rt<U.locationSize;rt++)_(U.location+rt,X/U.locationSize,L,J,it*z,(ut+X/U.locationSize*rt)*z,Z)}else{if(V.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)g(U.location+Y,V.meshPerAttribute);S.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Y=0;Y<U.locationSize;Y++)p(U.location+Y);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Y=0;Y<U.locationSize;Y++)_(U.location+Y,X/U.locationSize,L,J,X*z,X/U.locationSize*Y*z,Z)}}else if(P!==void 0){let J=P[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(U.location,J);break;case 3:i.vertexAttrib3fv(U.location,J);break;case 4:i.vertexAttrib4fv(U.location,J);break;default:i.vertexAttrib1fv(U.location,J)}}}}C()}function E(){B();for(let S in n){let b=n[S];for(let R in b){let Q=b[R];for(let N in Q){let G=Q[N];for(let P in G)c(G[P].object),delete G[P];delete Q[N]}}delete n[S]}}function y(S){if(n[S.id]===void 0)return;let b=n[S.id];for(let R in b){let Q=b[R];for(let N in Q){let G=Q[N];for(let P in G)c(G[P].object),delete G[P];delete Q[N]}}delete n[S.id]}function I(S){for(let b in n){let R=n[b];for(let Q in R){let N=R[Q];if(N[S.id]===void 0)continue;let G=N[S.id];for(let P in G)c(G[P].object),delete G[P];delete N[S.id]}}}function M(S){for(let b in n){let R=n[b],Q=S.isInstancedMesh===!0?S.id:0,N=R[Q];if(N!==void 0){for(let G in N){let P=N[G];for(let W in P)c(P[W].object),delete P[W];delete N[G]}delete R[Q],Object.keys(R).length===0&&delete n[b]}}}function B(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:p,disableUnusedAttributes:C}}function r_(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function o(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),e.update(l,n,c))}function a(A,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let f=0;for(let h=0;h<c;h++)f+=l[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function o_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==sn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let M=I===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==te&&I!==Xe&&!M&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=A(l);c!==l&&(qt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:C,maxVaryings:_,maxFragmentUniforms:x,maxSamples:E,samples:y}}function a_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new li,a=new ee,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||s;return s=f,n=u.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,h){let d=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!p)r?c(null):l();else{let C=r?0:n,_=C*4,x=g.clippingState||null;A.value=x,x=c(d,f,_,h);for(let E=0;E!==_;++E)x[E]=e[E];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=C}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,h,d){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=A.value,d!==!0||p===null){let g=h+m*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,x=h;_!==m;++_,x+=4)o.copy(u[_]).applyMatrix4(C,a),o.normal.toArray(p,x),p[x+3]=o.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Ad=256,c_=3,l_=20,Td=256,Rd=16,A_=3,h_=new F,u_=new xt,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=h_}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,f=A.autoClearColor,h=A.autoClearDepth,d=A.autoClearStencil,m=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,m===null&&(t.background=A.getClearColor(u_));let p=new Xr(n,s,c);return p.position.copy(a),p.update(A,t),A.autoClear=u,A.autoClearColor=f,A.autoClearDepth=h,A.autoClearStencil=d,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ad,_a(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Cs?this._setSize(t.image.length===0?Ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=El(t,!1,!1),n=Math.log2(t)-c_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=El(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=d_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-A_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function f_(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function d_(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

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
	`)}function p_(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function g_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Ia||h===Ca)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let m=new Ma(d.height);return m.fromEquirectangularTexture(i,f),t.set(f,m),f.addEventListener("dispose",l),a(m.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,d=h===Ia||h===Ca,m=h===Si||h===Cs;if(d||m){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new yl(i)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let C=f.image;return d&&C&&C.height>0||m&&C&&A(C)?(n===null&&(n=new yl(i)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function a(f,h){return h===Ia?f.mapping=Si:h===Ca&&(f.mapping=Cs),f}function A(f){let h=0,d=6;for(let m=0;m<d;m++)f[m]!==void 0&&h++;return h===d}function l(f){let h=f.target;h.removeEventListener("dispose",l);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function c(f){let h=f.target;h.removeEventListener("dispose",c);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function m_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function I_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){A(d.target)}function A(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function u(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let C=m!==null?m.count:p.count-1,_=p.count>=65535?Vr:fs,x=new _(Math.ceil(C/3)*6,1),E=x.array;if(m!==null){let I=m.array;g=m.version;for(let M=0,B=0;M<C;M+=3){let v=I[M+0],S=I[M+1],b=I[M+2];E[B++]=v,E[B++]=S,E[B++]=S,E[B++]=b,E[B++]=b,E[B++]=v}}else{g=p.version;for(let I=0,M=0;I<C;I+=3){let B=I+0,v=I+1,S=I+2;E[M++]=B,E[M++]=v,E[M++]=v,E[M++]=S,E[M++]=S,E[M++]=B}}x.version=g;let y=r.get(d);y&&t.remove(y),r.set(d,x)}function f(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&u(d)}else u(d);return r.get(d)}function h(){for(let d in s){let m=s[d].deref();m!==void 0&&A(m)}}return{get:l,update:c,getWireframeAttribute:f,dispose:h}}function C_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,u*o,h),e.update(f,n,h))}function c(u,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,h);let m=0;for(let p=0;p<h;p++)m+=f[p];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function x_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function __(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==u){let B=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],_=0;h===!0&&(_=1),d===!0&&(_=2),m===!0&&(_=3);let x=a.attributes.position.count*_,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*E*4*u),I=new Jo(y,x,E,u);I.type=Xe,I.needsUpdate=!0;let M=_*4;for(let v=0;v<u;v++){let S=p[v],b=g[v],R=C[v],Q=x*E*4*v;for(let N=0;N<S.count;N++){let G=N*M;h===!0&&(s.fromBufferAttribute(S,N),y[Q+G+0]=s.x,y[Q+G+1]=s.y,y[Q+G+2]=s.z,y[Q+G+3]=0),d===!0&&(s.fromBufferAttribute(b,N),y[Q+G+4]=s.x,y[Q+G+5]=s.y,y[Q+G+6]=s.z,y[Q+G+7]=0),m===!0&&(s.fromBufferAttribute(R,N),y[Q+G+8]=s.x,y[Q+G+9]=s.y,y[Q+G+10]=s.z,y[Q+G+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new wt(x,E)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let m=0;m<l.length;m++)h+=l[m];let d=a.morphTargetsRelative?1:1-h;A.getUniforms().setValue(i,"morphTargetBaseInfluence",d),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function E_(i,t,e,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var y_={[YA]:"LINEAR_TONE_MAPPING",[WA]:"REINHARD_TONE_MAPPING",[qA]:"CINEON_TONE_MAPPING",[JA]:"ACES_FILMIC_TONE_MAPPING",[ZA]:"AGX_TONE_MAPPING",[jA]:"NEUTRAL_TONE_MAPPING",[XA]:"CUSTOM_TONE_MAPPING"};function M_(i,t,e,n,s,r){let o=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new Lt;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Jt(c,u),h=new ha(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,C=null,_=[],x=!1,E=performance.now();this.setSize=function(y,I){o.setSize(y,I),a!==null&&a.setSize(y,I),A!==null&&A.setSize(y,I);for(let M=0;M<_.length;M++){let B=_[M];B.setSize&&B.setSize(y,I)}},this.setEffects=function(y){_=y,x=_.length>0&&_[0].isRenderPass===!0;let I=o.width,M=o.height;_.length>0&&a===null&&(a=new fn(I,M,{type:nn,depthBuffer:!1,stencilBuffer:!1}),A=new fn(I,M,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&_.some(v=>v.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new Vi(I,M),r===!0&&(l.format=wi,l.type=er)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(I,M),B&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(y,I){if(p||y.toneMapping===Bi&&_.length===0)return!1;if(C=I,I!==null){let M=I.width,B=I.height;(o.width!==M||o.height!==B)&&this.setSize(M,B)}return x===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=Bi,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=g,p=!0;let I=performance.now(),M=(I-E)/1e3;E=I;let B=o,v=a;for(let S=0;S<_.length;S++){let b=_[S];b.enabled!==!1&&(b.render(y,v,B,M),b.needsSwap!==!1&&(B=v,v=v===a?A:a))}if(d!==y.outputColorSpace||m!==y.toneMapping){d=y.outputColorSpace,m=y.toneMapping,u.defines={},me.getTransfer(d)===Se&&(u.defines.SRGB_TRANSFER="");let S=y_[m];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,y.setRenderTarget(C),y.render(f,h),C=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Dd=new Ye,Qd=new Vi(1,1),Fd=new na(1),Ld=new Jo,Nd=new kr,Ud=new ea,hd=[],ud=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function go(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),an(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),an(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),an(e,n)}}function D_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Bl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bl(Qd):r=Dd,e.setTexture2D(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nd,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bl(Fd):r=Ud,e.setTextureCube(t||r,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ld,s)}function V_(i){switch(i){case 5126:return v_;case 35664:return B_;case 35665:return S_;case 35666:return w_;case 35674:return b_;case 35675:return T_;case 35676:return R_;case 5124:case 35670:return D_;case 35667:case 35671:return Q_;case 35668:case 35672:return F_;case 35669:case 35673:return L_;case 5125:return N_;case 36294:return U_;case 36295:return P_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}function K_(i,t){i.uniform1fv(this.addr,t)}function Y_(i,t){let e=go(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=go(t,this.size,3);i.uniform3fv(this.addr,e)}function q_(i,t){let e=go(t,this.size,4);i.uniform4fv(this.addr,e)}function J_(i,t){let e=go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){let e=go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z_(i,t){let e=go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function tE(i,t){i.uniform3iv(this.addr,t)}function eE(i,t){i.uniform4iv(this.addr,t)}function nE(i,t){i.uniform1uiv(this.addr,t)}function iE(i,t){i.uniform2uiv(this.addr,t)}function sE(i,t){i.uniform3uiv(this.addr,t)}function rE(i,t){i.uniform4uiv(this.addr,t)}function oE(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bl(Qd):o=Dd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function aE(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nd,r[o])}function cE(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bl(Fd):o=Ud;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function lE(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ld,r[o])}function AE(i){switch(i){case 5126:return K_;case 35664:return Y_;case 35665:return W_;case 35666:return q_;case 35674:return J_;case 35675:return X_;case 35676:return Z_;case 5124:case 35670:return j_;case 35667:case 35671:return $_;case 35668:case 35672:return tE;case 35669:case 35673:return eE;case 5125:return nE;case 36294:return iE;case 36295:return sE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return cE;case 36289:case 36303:case 36311:case 36292:return lE}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V_(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AE(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function gd(i,t){i.seq.push(t),i.map[t.id]=t}function hE(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){gd(e,l===void 0?new _h(a,i,t):new Eh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yh(a),gd(e,u)),e=u}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);hE(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function md(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uE=37297,fE=0;function dE(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Id=new ee;function pE(i){me._getMatrix(Id,me.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dE(i.getShaderSource(t),a)}else return r}function gE(i,t){let e=pE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mE={[YA]:"Linear",[WA]:"Reinhard",[qA]:"Cineon",[JA]:"ACESFilmic",[ZA]:"AgX",[jA]:"Neutral",[XA]:"Custom"};function IE(i,t){let e=mE[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new F;function CE(){me.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function _E(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function EE(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ya(i){return i!==""}function xd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(yE,ME)}function ME(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var vE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(i){return i.replace(vE,BE)}function BE(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var SE={[js]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function wE(i){return SE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bE={[Cs]:"ENVMAP_MODE_REFRACTION"};function TE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RE={[ma]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function DE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RE[i.combine]||"ENVMAP_BLENDING_NONE"}function QE(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=wE(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=TE(e),u=DE(e),f=xE(e),h=_E(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(m=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?le.tonemapping_pars_fragment:"",e.toneMapping!==Bi?IE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,gE("linearToOutputTexel",e.outputColorSpace),CE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=Mh(o),o=xd(o,e),o=_d(o,e),a=Mh(a),a=xd(a,e),a=_d(a,e),o=Ed(o),a=Ed(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=g+m+o,_=g+p+a,x=md(s,s.VERTEX_SHADER,C),E=md(s,s.FRAGMENT_SHADER,_);s.attachShader(d,x),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(v){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(d)||"",b=s.getShaderInfoLog(x)||"",R=s.getShaderInfoLog(E)||"",Q=S.trim(),N=b.trim(),G=R.trim(),P=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,E);else{let U=Cd(s,x,"vertex"),V=Cd(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+Q+`
`+U+`
`+V)}else Q!==""?qt("WebGLProgram: Program Info Log:",Q):(N===""||G==="")&&(W=!1);W&&(v.diagnostics={runnable:P,programLog:Q,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(x),s.deleteShader(E),I=new fo(s,d),M=EE(s,d)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,uE)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fE++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=E,this}var FE=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=FE++,this.code=t,this.usedTimes=0}};function LE(i){return i===hn||i===or||i===ar}function NE(i,t,e,n,s,r){let o=new zr,a=new vh,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(I){return A.add(I),I===0?"uv":`uv${I}`}function d(I,M,B,v,S,b){let R=v.fog,Q=S.geometry,N=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?v.environment:null,G=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,P=t.get(I.envMap||N,G),W=f[I.type],U=n.precision;I.precision!==null&&(U=n.getMaxPrecision(I.precision),U!==I.precision&&qt("WebGLProgram.getParameters:",I.precision,"not supported, using",U,"instead."));let V=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,J=V!==void 0?V.length:0,X=0;Q.morphAttributes.position!==void 0&&(X=1),Q.morphAttributes.normal!==void 0&&(X=2),Q.morphAttributes.color!==void 0&&(X=3);let at,H,L,z;if(W){let St=Ti[W];at=St.vertexShader,H=St.fragmentShader}else{at=I.vertexShader,H=I.fragmentShader;let St=a.getVertexShaderStage(I),ne=a.getFragmentShaderStage(I);a.update(I,St,ne),L=St.id,z=ne.id}let Z=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),it=S.isInstancedMesh===!0,ut=S.isBatchedMesh===!0,rt=!!I.map,_t=!!I.matcap,Ft=!!P,yt=Ft&&P.isPMREMTexture===!0,ht=!!I.aoMap,kt=!!I.lightMap,zt=!!I.bumpMap&&I.wireframe===!1,Kt=!!I.normalMap,Ee=!!I.displacementMap,ce=!!I.emissiveMap,xe=!!I.metalnessMap,Ie=!!I.roughnessMap,ve=I.anisotropy>0,k=I.clearcoat>0,ue=I.diffuseRoughness>0,Xt=I.dispersion>0,Ot=I.retroreflectivity>0,ft=I.iridescence>0,fe=I.sheen>0,Tt=I.transmission>0,lt=ve&&!!I.anisotropyMap,D=k&&!!I.clearcoatMap,w=k&&!!I.clearcoatNormalMap,q=k&&!!I.clearcoatRoughnessMap,At=ue&&!!I.diffuseRoughnessMap,$=ft&&!!I.iridescenceMap,ct=ft&&!!I.iridescenceThicknessMap,mt=fe&&!!I.sheenColorMap,et=fe&&!!I.sheenRoughnessMap,st=!!I.specularMap,It=!!I.specularColorMap,Qt=!!I.specularIntensityMap,O=Tt&&!!I.transmissionMap,ot=Tt&&!!I.thicknessMap,pt=!!I.gradientMap,Ct=!!I.alphaMap,Et=I.alphaTest>0,Mt=!!I.alphaHash,Wt=!!I.extensions,dt=Bi;I.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Ae=yt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Gt={shaderID:W,shaderType:I.type,shaderName:I.name,vertexShader:at,fragmentShader:H,defines:I.defines,customVertexShaderID:L,customFragmentShaderID:z,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:U,batching:ut,batchingColor:ut&&S._colorsTexture!==null,instancing:it,instancingColor:it&&S.instanceColor!==null,instancingMorph:it&&S.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:rt,matcap:_t,envMap:Ft,envMapMode:Ft&&P.mapping,envMapPMREM:yt,envMapMaxLod:yt?Ae.length-1:null,envMapSize:yt?Ae[0].width:null,aoMap:ht,lightMap:kt,bumpMap:zt,normalMap:Kt,displacementMap:Ee,emissiveMap:ce,normalMapObjectSpace:Kt&&I.normalMapType===Yf,normalMapTangentSpace:Kt&&I.normalMapType===uo,packedNormalMap:Kt&&I.normalMapType===uo&&LE(I.normalMap.format),metalnessMap:xe,roughnessMap:Ie,anisotropy:ve,anisotropyMap:lt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:ue,diffuseRoughnessMap:At,dispersion:Xt,retroreflection:Ot,iridescence:ft,iridescenceMap:$,iridescenceThicknessMap:ct,sheen:fe,sheenColorMap:mt,sheenRoughnessMap:et,specularMap:st,specularColorMap:It,specularIntensityMap:Qt,transmission:Tt,transmissionMap:O,thicknessMap:ot,gradientMap:pt,opaque:I.transparent===!1&&I.blending===jr&&I.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Et,alphaHash:Mt,combine:I.combine,mapUv:rt&&h(I.map.channel),aoMapUv:ht&&h(I.aoMap.channel),lightMapUv:kt&&h(I.lightMap.channel),bumpMapUv:zt&&h(I.bumpMap.channel),normalMapUv:Kt&&h(I.normalMap.channel),displacementMapUv:Ee&&h(I.displacementMap.channel),emissiveMapUv:ce&&h(I.emissiveMap.channel),metalnessMapUv:xe&&h(I.metalnessMap.channel),roughnessMapUv:Ie&&h(I.roughnessMap.channel),anisotropyMapUv:lt&&h(I.anisotropyMap.channel),clearcoatMapUv:D&&h(I.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&h(I.diffuseRoughnessMap.channel),iridescenceMapUv:$&&h(I.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&h(I.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&h(I.sheenColorMap.channel),sheenRoughnessMapUv:et&&h(I.sheenRoughnessMap.channel),specularMapUv:st&&h(I.specularMap.channel),specularColorMapUv:It&&h(I.specularColorMap.channel),specularIntensityMapUv:Qt&&h(I.specularIntensityMap.channel),transmissionMapUv:O&&h(I.transmissionMap.channel),thicknessMapUv:ot&&h(I.thicknessMap.channel),alphaMapUv:Ct&&h(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Kt||ve),vertexNormals:!!Q.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!Q.attributes.uv&&(rt||Ct),fog:!!R,useFog:I.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||Q.attributes.normal===void 0&&Kt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:rt&&I.map.isVideoTexture===!0&&me.getTransfer(I.map.colorSpace)===Se,decodeVideoTextureEmissive:ce&&I.emissiveMap.isVideoTexture===!0&&me.getTransfer(I.emissiveMap.colorSpace)===Se,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===re,flipSided:I.side===en,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Wt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&I.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Gt.vertexUv1s=A.has(1),Gt.vertexUv2s=A.has(2),Gt.vertexUv3s=A.has(3),A.clear(),Gt}function m(I){let M=[];if(I.shaderID?M.push(I.shaderID):(M.push(I.customVertexShaderID),M.push(I.customFragmentShaderID)),I.defines!==void 0)for(let B in I.defines)M.push(B),M.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(p(M,I),g(M,I)),M.push(I.customProgramCacheKey),M.join()}function p(I,M){I.push(M.precision),I.push(M.outputColorSpace),I.push(M.envMapMode),I.push(M.envMapPMREM),I.push(M.envMapMaxLod),I.push(M.envMapSize),I.push(M.mapUv),I.push(M.alphaMapUv),I.push(M.lightMapUv),I.push(M.aoMapUv),I.push(M.bumpMapUv),I.push(M.normalMapUv),I.push(M.displacementMapUv),I.push(M.emissiveMapUv),I.push(M.metalnessMapUv),I.push(M.roughnessMapUv),I.push(M.anisotropyMapUv),I.push(M.clearcoatMapUv),I.push(M.clearcoatNormalMapUv),I.push(M.clearcoatRoughnessMapUv),I.push(M.diffuseRoughnessMapUv),I.push(M.iridescenceMapUv),I.push(M.iridescenceThicknessMapUv),I.push(M.sheenColorMapUv),I.push(M.sheenRoughnessMapUv),I.push(M.specularMapUv),I.push(M.specularColorMapUv),I.push(M.specularIntensityMapUv),I.push(M.transmissionMapUv),I.push(M.thicknessMapUv),I.push(M.combine),I.push(M.fogExp2),I.push(M.sizeAttenuation),I.push(M.morphTargetsCount),I.push(M.numSunLights),I.push(M.numDirLights),I.push(M.numPointLights),I.push(M.numSpotLights),I.push(M.numSpotLightMaps),I.push(M.numHemiLights),I.push(M.numRectAreaLights),I.push(M.numSunLightShadows),I.push(M.numDirLightShadows),I.push(M.numPointLightShadows),I.push(M.numSpotLightShadows),I.push(M.numSpotLightShadowsWithMaps),I.push(M.numLightProbeGrids),I.push(M.shadowMapType),I.push(M.toneMapping),I.push(M.numClippingPlanes),I.push(M.numClipIntersection),I.push(M.depthPacking)}function g(I,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function C(I){let M=f[I.type],B;if(M){let v=Ti[M];B=sd.clone(v.uniforms)}else B=I.uniforms;return B}function _(I,M){let B=c.get(M);return B!==void 0?++B.usedTimes:(B=new QE(i,M,I,s),l.push(B),c.set(M,B)),B}function x(I){if(--I.usedTimes===0){let M=l.indexOf(I);l[M]=l[l.length-1],l.pop(),c.delete(I.cacheKey),I.destroy()}}function E(I){a.remove(I)}function y(){a.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:C,acquireProgram:_,releaseProgram:x,releaseShaderCache:E,programs:l,dispose:y}}function UE(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function PE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,d,m,p,g){let C=i[t];return C===void 0?(C={id:f.id,object:f,geometry:h,material:d,materialVariant:o(f),groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},i[t]=C):(C.id=f.id,C.object=f,C.geometry=h,C.material=d,C.materialVariant=o(f),C.groupOrder=m,C.renderOrder=f.renderOrder,C.z=p,C.group=g),t++,C}function A(f,h,d,m,p,g,C){C.reversedDepth===!0&&(p=-p);let _=a(f,h,d,m,p,g);d.transmission>0?n.push(_):d.transparent===!0?s.push(_):e.push(_)}function l(f,h,d,m,p,g){let C=a(f,h,d,m,p,g);d.transmission>0?n.unshift(C):d.transparent===!0?s.unshift(C):e.unshift(C)}function c(f,h){e.length>1&&e.sort(f||PE),n.length>1&&n.sort(h||Md),s.length>1&&s.sort(h||Md)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function OE(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vd,i.set(n,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function GE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new xt};break;case"SpotLight":e={position:new F,direction:new F,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function kE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zE=0;function HE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function VE(i){let t=new GE,e=kE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new se,o=new se;function a(l){let c=0,u=0,f=0,h=0,d=0,m=0,p=0,g=0,C=0,_=0,x=0,E=0,y=0,I=0,M=0,B=0;l.sort(HE);for(let S=0,b=l.length;S<b;S++){let R=l[S],Q=R.color,N=R.intensity,G=R.distance,P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===hn?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=Q.r*N,u+=Q.g*N,f+=Q.b*N;else if(R.isSunLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,V=e.get(R);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[d]=V,n.sunShadowMap[d]=P;let J=U.getViewportCount();for(let X=0;X<J;X++)n.sunShadowMatrix[m+X]=U.getMatrix(X),n.sunShadowCascade[m+X]=U._cascadeData[X];m+=J,d++}n.sun[h]=W,h++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,V=e.get(R);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=W,p++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(Q).multiplyScalar(N),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[C]=W;let U=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,U.updateMatrices(R),R.castShadow&&B++),n.spotLightMatrix[C]=U.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.spotShadow[C]=V,n.spotShadowMap[C]=P,I++}C++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(Q).multiplyScalar(N),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=W,_++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let U=R.shadow,V=e.get(R);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(N),W.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[x]=W,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let v=n.hash;(v.sunLength!==h||v.directionalLength!==p||v.pointLength!==g||v.spotLength!==C||v.rectAreaLength!==_||v.hemiLength!==x||v.numSunShadows!==d||v.numDirectionalShadows!==E||v.numPointShadows!==y||v.numSpotShadows!==I||v.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=p,n.spot.length=C,n.rectArea.length=_,n.point.length=g,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+M-B,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=B,v.sunLength=h,v.directionalLength=p,v.pointLength=g,v.spotLength=C,v.rectAreaLength=_,v.hemiLength=x,v.numSunShadows=d,v.numDirectionalShadows=E,v.numPointShadows=y,v.numSpotShadows=I,v.numSpotMaps=M,n.version=zE++)}function A(l,c){let u=0,f=0,h=0,d=0,m=0,p=0,g=c.matrixWorldInverse;for(let C=0,_=l.length;C<_;C++){let x=l[C];if(x.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(x.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:A,state:n}}function Bd(i){let t=new VE(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function A(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function KE(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(i),t.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var YE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WE=`uniform sampler2D shadow_pass;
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
}`,qE=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],JE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Sd=new se,Ea=new F,Ch=new F;function XE(i,t,e){let n=new Mi,s=new wt,r=new wt,o=new Fe,a=new Jr,A=new Pc,l={},c=e.maxTextureSize,u={[Ln]:en,[en]:Ln,[re]:re},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:YE,fragmentShader:WE}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let d=new Lt;d.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Jt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let g=this.type;this.render=function(y,I,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Bf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let B=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),b=i.state;b.setBlending($s),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let R=g!==this.type;R&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(N=>N.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,N=y.length;Q<N;Q++){let G=y[Q],P=G.shadow;if(P===void 0){qt("WebGLShadowMap:",G,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let W=P.getFrameExtents();s.multiply(W),r.copy(P.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/W.x),s.x=r.x*W.x,P.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/W.y),s.y=r.y*W.y,P.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=U,P.map===null||R===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Zr){if(G.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new fn(s.x,s.y,{format:hn,type:nn,minFilter:he,magFilter:he,generateMipmaps:!1}),P.map.texture.name=G.name+".shadowMap",P.map.depthTexture=new Vi(s.x,s.y,Xe),P.map.depthTexture.name=G.name+".shadowMapDepth",P.map.depthTexture.format=_i,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Re,P.map.depthTexture.magFilter=Re}else G.isPointLight?(P.map=new Ma(s.x),P.map.depthTexture=new na(s.x,di)):(P.map=new fn(s.x,s.y),P.map.depthTexture=new Vi(s.x,s.y,di)),P.map.depthTexture.name=G.name+".shadowMap",P.map.depthTexture.format=_i,this.type===js?(P.map.depthTexture.compareFunction=U?oh:rh,P.map.depthTexture.minFilter=he,P.map.depthTexture.magFilter=he):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Re,P.map.depthTexture.magFilter=Re);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let V=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();G.isPointLight!==!0&&P.updateMatrices(G,M);let J=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let X=0;X<V;X++){let at=P.getCamera(X);if(G.isPointLight){let H=P.camera,L=P.matrix,z=G.distance||H.far;z!==H.far&&(H.far=z,H.updateProjectionMatrix()),Ea.setFromMatrixPosition(G.matrixWorld),H.position.copy(Ea),Ch.copy(H.position),Ch.add(qE[X]),H.up.copy(JE[X]),H.lookAt(Ch),H.updateMatrixWorld(),L.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Sd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Sd,H.coordinateSystem,H.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,X),i.clear();else{X===0&&(i.setRenderTarget(P.map),i.clear());let H=P.getViewport(X);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),b.viewport(o)}n=P.getFrustum(X),x(I,M,at,G,J,this.type)}P.isPointLightShadow!==!0&&this.type===Zr&&C(P,M),P.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(B,v,S)};function C(y,I){let M=t.update(m);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new fn(s.x,s.y,{format:hn,type:nn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(I,null,M,f,m,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(I,null,M,h,m,null)}function _(y,I,M,B){let v=null,S=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(S!==void 0)v=S;else if(v=M.isPointLight===!0?A:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let b=v.uuid,R=I.uuid,Q=l[b];Q===void 0&&(Q={},l[b]=Q);let N=Q[R];N===void 0&&(N=v.clone(),Q[R]=N,I.addEventListener("dispose",E)),v=N}if(v.visible=I.visible,v.wireframe=I.wireframe,B===Zr?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let b=i.properties.get(v);b.light=M}return v}function x(y,I,M,B,v,S){if(y.visible===!1)return;if(y.layers.test(v)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Zr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let Q=t.update(y),N=y.material;if(Array.isArray(N)){let G=Q.groups;for(let P=0,W=G.length;P<W;P++){let U=G[P],V=N[U.materialIndex];if(V&&V.visible){let J=_(y,V,B,S);y.onBeforeShadow(i,y,I,M,Q,J,U),i.renderBufferDirect(M,null,Q,J,y,U),y.onAfterShadow(i,y,I,M,Q,J,U)}}}else if(N.visible){let G=_(y,N,B,S);y.onBeforeShadow(i,y,I,M,Q,G,null),i.renderBufferDirect(M,null,Q,G,y,null),y.onAfterShadow(i,y,I,M,Q,G,null)}}let R=y.children;for(let Q=0,N=R.length;Q<N;Q++)x(R[Q],I,M,B,v,S)}function E(y){y.target.removeEventListener("dispose",E);for(let M in l){let B=l[M],v=y.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}function ZE(i,t){function e(){let O=!1,ot=new Fe,pt=null,Ct=new Fe(0,0,0,0);return{setMask:function(Et){pt!==Et&&!O&&(i.colorMask(Et,Et,Et,Et),pt=Et)},setLocked:function(Et){O=Et},setClear:function(Et,Mt,Wt,dt,Ae){Ae===!0&&(Et*=dt,Mt*=dt,Wt*=dt),ot.set(Et,Mt,Wt,dt),Ct.equals(ot)===!1&&(i.clearColor(Et,Mt,Wt,dt),Ct.copy(ot))},reset:function(){O=!1,pt=null,Ct.set(-1,0,0,0)}}}function n(){let O=!1,ot=!1,pt=null,Ct=null,Et=null;return{setReversed:function(Mt){if(ot!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),ot=Mt;let dt=Et;Et=null,this.setClear(dt)}},getReversed:function(){return ot},setTest:function(Mt){Mt?Y(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Mt){pt!==Mt&&!O&&(i.depthMask(Mt),pt=Mt)},setFunc:function(Mt){if(ot&&(Mt=nd[Mt]),Ct!==Mt){switch(Mt){case Ic:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case _c:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){Et!==Mt&&(Et=Mt,ot&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){O=!1,pt=null,Ct=null,Et=null,ot=!1}}}function s(){let O=!1,ot=null,pt=null,Ct=null,Et=null,Mt=null,Wt=null,dt=null,Ae=null;return{setTest:function(Gt){O||(Gt?Y(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(Gt){ot!==Gt&&!O&&(i.stencilMask(Gt),ot=Gt)},setFunc:function(Gt,St,ne){(pt!==Gt||Ct!==St||Et!==ne)&&(i.stencilFunc(Gt,St,ne),pt=Gt,Ct=St,Et=ne)},setOp:function(Gt,St,ne){(Mt!==Gt||Wt!==St||dt!==ne)&&(i.stencilOp(Gt,St,ne),Mt=Gt,Wt=St,dt=ne)},setLocked:function(Gt){O=Gt},setClear:function(Gt){Ae!==Gt&&(i.clearStencil(Gt),Ae=Gt)},reset:function(){O=!1,ot=null,pt=null,Ct=null,Et=null,Mt=null,Wt=null,dt=null,Ae=null}}}let r=new e,o=new n,a=new s,A={},l=new WeakMap,c={},u={},f={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,_=null,x=null,E=null,y=null,I=null,M=new xt(0,0,0),B=0,v=!1,S=null,b=null,R=null,Q=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,W=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=W>=2);let V=null,J={},X=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),H=new Fe().fromArray(X),L=new Fe().fromArray(at);function z(O,ot,pt,Ct){let Et=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(O,Mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<pt;Wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ot+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Mt}let Z={};Z[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Lr),Kt(!1),Ee(zA),Y(i.CULL_FACE),kt($s);function Y(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function it(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function ut(O,ot){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ot&&f[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),f[i.DRAW_FRAMEBUFFER]=ot,f[i.READ_FRAMEBUFFER]=ot,!0):f[O]===ot?!1:(i.bindFramebuffer(O,ot),f[O]=ot,!0)}function rt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function _t(O,ot){let pt=d,Ct=!1;if(O){pt=h.get(ot),pt===void 0&&(pt=[],h.set(ot,pt));let Et=O.textures;if(pt.length!==Et.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Wt=Et.length;Mt<Wt;Mt++)pt[Mt]=i.COLOR_ATTACHMENT0+Mt;pt.length=Et.length,Ct=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(pt)}function Ft(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let yt={[tr]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};yt[bf]=i.MIN,yt[Zc]=i.MAX;let ht={[Tf]:i.ZERO,[da]:i.ONE,[Rf]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(O,ot,pt,Ct,Et,Mt,Wt,dt,Ae,Gt){if(O===$s){p===!0&&(it(i.BLEND),p=!1);return}if(p===!1&&(Y(i.BLEND),p=!0),O!==$r){if(O!==g||Gt!==v){if((C!==tr||E!==tr)&&(i.blendEquation(i.FUNC_ADD),C=tr,E=tr),Gt)switch(O){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case HA:i.blendFunc(i.ONE,i.ONE);break;case VA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case KA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",O);break}else switch(O){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case HA:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case VA:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case KA:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",O);break}_=null,x=null,y=null,I=null,M.set(0,0,0),B=0,g=O,v=Gt}return}Et=Et||ot,Mt=Mt||pt,Wt=Wt||Ct,(ot!==C||Et!==E)&&(i.blendEquationSeparate(yt[ot],yt[Et]),C=ot,E=Et),(pt!==_||Ct!==x||Mt!==y||Wt!==I)&&(i.blendFuncSeparate(ht[pt],ht[Ct],ht[Mt],ht[Wt]),_=pt,x=Ct,y=Mt,I=Wt),(dt.equals(M)===!1||Ae!==B)&&(i.blendColor(dt.r,dt.g,dt.b,Ae),M.copy(dt),B=Ae),g=O,v=!1}function zt(O,ot){O.side===re?it(i.CULL_FACE):Y(i.CULL_FACE);let pt=O.side===en;ot&&(pt=!pt),Kt(pt),O.blending===jr&&O.transparent===!1?kt($s):kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ct=O.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),xe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Ee(O){O!==Mf?(Y(i.CULL_FACE),O!==b&&(O===zA?i.cullFace(i.BACK):O===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),b=O}function ce(O){O!==R&&(P&&i.lineWidth(O),R=O)}function xe(O,ot,pt){O?(Y(i.POLYGON_OFFSET_FILL),(Q!==ot||N!==pt)&&(Q=ot,N=pt,o.getReversed()&&(ot=-ot,pt=-pt),i.polygonOffset(ot,pt))):it(i.POLYGON_OFFSET_FILL)}function Ie(O){O?Y(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function ve(O){O===void 0&&(O=i.TEXTURE0+G-1),V!==O&&(i.activeTexture(O),V=O)}function k(O,ot,pt){pt===void 0&&(V===null?pt=i.TEXTURE0+G-1:pt=V);let Ct=J[pt];Ct===void 0&&(Ct={type:void 0,texture:void 0},J[pt]=Ct),(Ct.type!==O||Ct.texture!==ot)&&(V!==pt&&(i.activeTexture(pt),V=pt),i.bindTexture(O,ot||Z[O]),Ct.type=O,Ct.texture=ot)}function ue(){let O=J[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function ft(){try{i.texSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function fe(){try{i.texSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function At(){try{i.texImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function $(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ct(O,ot){u[O]!==ot&&(i.pixelStorei(O,ot),u[O]=ot)}function mt(O){H.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function et(O){L.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),L.copy(O))}function st(O,ot){let pt=l.get(ot);pt===void 0&&(pt=new WeakMap,l.set(ot,pt));let Ct=pt.get(O);Ct===void 0&&(Ct=i.getUniformBlockIndex(ot,O.name),i.uniformBlockBinding(ot,Ct,Ct),pt.set(O,Ct))}function It(O,ot,pt){let Et=l.get(ot).get(O);A[Et]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,pt),A[Et]=pt)}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},V=null,J={},f={},A={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,_=null,x=null,E=null,y=null,I=null,M=new xt(0,0,0),B=0,v=!1,S=null,b=null,R=null,Q=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:it,bindFramebuffer:ut,getBoundFramebuffer:rt,drawBuffers:_t,useProgram:Ft,setBlending:kt,setMaterial:zt,setFlipSided:Kt,setCullFace:Ee,setLineWidth:ce,setPolygonOffset:xe,setScissorTest:Ie,activeTexture:ve,bindTexture:k,unbindTexture:ue,compressedTexImage2D:Xt,compressedTexImage3D:Ot,texImage2D:q,texImage3D:At,pixelStorei:ct,getParameter:$,updateUBOMapping:st,uniformBlockBinding:It,texStorage2D:D,texStorage3D:w,texSubImage2D:ft,texSubImage3D:fe,compressedTexSubImage2D:Tt,compressedTexSubImage3D:lt,scissor:mt,viewport:et,reset:Qt}}function jE(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,c=new WeakMap,u=new Set,f,h=new WeakMap,d=new Set,m=new FinalizationRegistry(D=>d.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return p?new OffscreenCanvas(D,w):Pr("canvas")}function C(D,w,q){let At=1,$=lt(D);if(($.width>q||$.height>q)&&(At=q/Math.max($.width,$.height)),At<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ct=Math.floor(At*$.width),mt=Math.floor(At*$.height);f===void 0&&(f=g(ct,mt));let et=w?g(ct,mt):f;return et.width=ct,et.height=mt,et.getContext("2d").drawImage(D,0,0,ct,mt),qt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ct+"x"+mt+")."),et}else return"data"in D&&qt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function _(D){return D.type===Xe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,w,q,At,$,ct=!1){if(D!==null){if(i[D]!==void 0)return i[D];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let mt;At&&(mt=t.get("EXT_texture_norm16"),mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&mt&&(et=mt.R16_EXT),q===i.SHORT&&mt&&(et=mt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),w===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&mt&&(et=mt.RG16_EXT),q===i.SHORT&&mt&&(et=mt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&mt&&(et=mt.RGB16_EXT),q===i.SHORT&&mt&&(et=mt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let st=ct?Nr:me.getTransfer($);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=st===Se?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&mt&&(et=mt.RGBA16_EXT),q===i.SHORT&&mt&&(et=mt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function I(D,w){let q;return D?w===null||w===di||w===er?q=i.DEPTH24_STENCIL8:w===Xe?q=i.DEPTH32F_STENCIL8:w===Ji&&(q=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===er?q=i.DEPTH_COMPONENT24:w===Xe?q=i.DEPTH_COMPONENT32F:w===Ji&&(q=i.DEPTH_COMPONENT16),q}function M(D,w){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Re&&D.minFilter!==he?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function B(D){let w=new WeakRef(D);n.get(D).__ref=w,d.add(w),m.register(D,w,w)}function v(D){let w=n.get(D).__ref;w!==void 0&&(d.delete(w),m.unregister(w))}function S(D){R(D.target)}function b(D){Q(D.target)}function R(D){D.removeEventListener("dispose",S),v(D),G(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function Q(D){D.removeEventListener("dispose",b),v(D),W(D)}function N(){for(let D of d){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?Q(w):R(w))}d.clear(),u.clear()}function G(D){let w=n.get(D);if(w.__webglInit===void 0)return;let q=D.source,At=h.get(q);if(At){let $=At[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&P(D),Object.keys(At).length===0&&h.delete(q)}n.remove(D)}function P(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let q=D.source,At=h.get(q);delete At[w.__cacheKey],o.memory.textures--}function W(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&R(q),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ct=0;ct<w.__webglFramebuffer[$].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[$][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let At=D.textures;for(let $=0,ct=At.length;$<ct;$++){let mt=n.get(At[$]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(At[$])}n.remove(D)}let U=0;function V(){U=0}function J(){return U}function X(D){U=D}function at(){let D=U;return D>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,D}function H(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function L(D,w){let q=n.get(D);if(D.isVideoTexture&&fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let At=D.image;if(At===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(q,D,w);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function z(D,w){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){kt(q,D,w);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function Z(D,w){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){kt(q,D,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function Y(D,w){let q=n.get(D);if(D.version>0&&q.__version!==D.version){zt(q,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let it={[Ke]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},ut={[Re]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[th]:i.NEAREST_MIPMAP_LINEAR,[he]:i.LINEAR,[Vf]:i.LINEAR_MIPMAP_NEAREST,[Pe]:i.LINEAR_MIPMAP_LINEAR},rt={[qf]:i.NEVER,[ah]:i.ALWAYS,[Jf]:i.LESS,[rh]:i.LEQUAL,[Xf]:i.EQUAL,[oh]:i.GEQUAL,[Zf]:i.GREATER,[jf]:i.NOTEQUAL};function _t(D,w){let q=w.magFilter,At=w.minFilter;if(w.type===Xe&&w.format!==_i&&w.format!==wi&&t.has("OES_texture_float_linear")===!1&&((q!==Re||At!==Re&&At!==to)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Re,At=At!==Re&&At!==he&&w.mipmaps.length>0?to:Re),i.texParameteri(D,i.TEXTURE_WRAP_S,it[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,it[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,it[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[At]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Re||w.minFilter!==th&&w.minFilter!==Pe||w.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ft(D,w){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",S),B(w));let At=w.source,$=h.get(At);$===void 0&&($={},h.set(At,$));let ct=H(w);if(ct!==D.__cacheKey){$[ct]===void 0&&($[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),$[ct].usedTimes++;let mt=$[D.__cacheKey];mt!==void 0&&($[D.__cacheKey].usedTimes--,mt.usedTimes===0&&P(w)),D.__cacheKey=ct,D.__webglTexture=$[ct].texture}return q}function yt(D,w,q){return Math.floor(Math.floor(D/q)/w)}function ht(D,w,q,At){let ct=D.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,At,w.data);else{ct.sort((Qt,O)=>Qt.start-O.start);let mt=0;for(let Qt=1;Qt<ct.length;Qt++){let O=ct[mt],ot=ct[Qt],pt=O.start+O.count,Ct=yt(ot.start,w.width,4),Et=yt(O.start,w.width,4);ot.start<=pt+1&&Ct===Et&&yt(ot.start+ot.count-1,w.width,4)===Ct?O.count=Math.max(O.count,ot.start+ot.count-O.start):(++mt,ct[mt]=ot)}ct.length=mt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Qt=0,O=ct.length;Qt<O;Qt++){let ot=ct[Qt],pt=Math.floor(ot.start/4),Ct=Math.ceil(ot.count/4),Et=pt%w.width,Mt=Math.floor(pt/w.width),Wt=Ct,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Mt,Wt,dt,q,At,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function kt(D,w,q){let At=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(At=i.TEXTURE_3D);let $=Ft(D,w),ct=w.source;e.bindTexture(At,D.__webglTexture,i.TEXTURE0+q);let mt=n.get(ct);if(ct.version!==mt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let dt=me.getPrimaries(me.workingColorSpace),Ae=w.colorSpace===ti?null:me.getPrimaries(w.colorSpace),Gt=w.colorSpace===ti||dt===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let st=C(w.image,!1,s.maxTextureSize);st=Tt(w,st);let It=r.convert(w.format,w.colorSpace),Qt=r.convert(w.type),O=y(w.internalFormat,It,Qt,w.normalized,w.colorSpace,w.isVideoTexture);_t(At,w);let ot,pt=w.mipmaps,Ct=w.isVideoTexture!==!0,Et=mt.__version===void 0||$===!0,Mt=ct.dataReady,Wt=M(w,st);if(w.isDepthTexture)O=I(w.format===wi,w.type),Et&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,O,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,O,st.width,st.height,0,It,Qt,null));else if(w.isDataTexture)if(pt.length>0){Ct&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,O,pt[0].width,pt[0].height);for(let dt=0,Ae=pt.length;dt<Ae;dt++)ot=pt[dt],Ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,It,Qt,ot.data):e.texImage2D(i.TEXTURE_2D,dt,O,ot.width,ot.height,0,It,Qt,ot.data);w.generateMipmaps=!1}else Ct?(Et&&e.texStorage2D(i.TEXTURE_2D,Wt,O,st.width,st.height),Mt&&ht(w,st,It,Qt)):e.texImage2D(i.TEXTURE_2D,0,O,st.width,st.height,0,It,Qt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ct&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,O,pt[0].width,pt[0].height,st.depth);for(let dt=0,Ae=pt.length;dt<Ae;dt++)if(ot=pt[dt],w.format!==sn)if(It!==null)if(Ct){if(Mt)if(w.layerUpdates.size>0){let Gt=mh(ot.width,ot.height,w.format,w.type);for(let St of w.layerUpdates){let ne=ot.data.subarray(St*Gt/ot.data.BYTES_PER_ELEMENT,(St+1)*Gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,St,ot.width,ot.height,1,It,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,st.depth,It,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,O,ot.width,ot.height,st.depth,0,ot.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,st.depth,It,Qt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,O,ot.width,ot.height,st.depth,0,It,Qt,ot.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ct&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,O,pt[0].width,pt[0].height);for(let dt=0,Ae=pt.length;dt<Ae;dt++)ot=pt[dt],w.format!==sn?It!==null?Ct?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,It,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,O,ot.width,ot.height,0,ot.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,It,Qt,ot.data):e.texImage2D(i.TEXTURE_2D,dt,O,ot.width,ot.height,0,It,Qt,ot.data)}else if(w.isDataArrayTexture)if(Ct){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,O,st.width,st.height,st.depth),Mt)if(w.layerUpdates.size>0){let dt=mh(st.width,st.height,w.format,w.type);for(let Ae of w.layerUpdates){let Gt=st.data.subarray(Ae*dt/st.data.BYTES_PER_ELEMENT,(Ae+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,st.width,st.height,1,It,Qt,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,It,Qt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,st.width,st.height,st.depth,0,It,Qt,st.data);else if(w.isData3DTexture)Ct?(Et&&e.texStorage3D(i.TEXTURE_3D,Wt,O,st.width,st.height,st.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,It,Qt,st.data)):e.texImage3D(i.TEXTURE_3D,0,O,st.width,st.height,st.depth,0,It,Qt,st.data);else if(w.isFramebufferTexture){if(Et)if(Ct)e.texStorage2D(i.TEXTURE_2D,Wt,O,st.width,st.height);else{let dt=st.width,Ae=st.height;for(let Gt=0;Gt<Wt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,O,dt,Ae,0,It,Qt,null),dt>>=1,Ae>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==dt){dt.appendChild(st),u.add(w),dt.onpaint=ne=>{let We=ne.changedElements;for(let Cn of u)We.includes(Cn.image)&&(Cn.needsUpdate=!0)},dt.requestPaint();return}let Ae;try{Ae=dt.getElementImageDefaultSize(st)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;dt.requestPaint();return}let Gt=Math.ceil(Ae.width),St=Math.ceil(Ae.height);if(Gt===0||St===0)return;(Et||D.__width!==Gt||D.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Gt,D.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Gt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(Ct&&Et){let dt=lt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,O,dt.width,dt.height)}for(let dt=0,Ae=pt.length;dt<Ae;dt++)ot=pt[dt],Ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,It,Qt,ot):e.texImage2D(i.TEXTURE_2D,dt,O,It,Qt,ot);w.generateMipmaps=!1}else if(Ct){if(Et){let dt=lt(st);e.texStorage2D(i.TEXTURE_2D,Wt,O,dt.width,dt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Qt,st)}else e.texImage2D(i.TEXTURE_2D,0,O,It,Qt,st);_(w)&&w.mipmapsAutoUpdate===!0&&x(At),mt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function zt(D,w,q){if(w.image.length!==6)return;let At=Ft(D,w),$=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let ct=n.get($);if($.version!==ct.__version||At===!0){e.activeTexture(i.TEXTURE0+q);let mt=me.getPrimaries(me.workingColorSpace),et=w.colorSpace===ti?null:me.getPrimaries(w.colorSpace),st=w.colorSpace===ti||mt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let It=w.isCompressedTexture||w.image[0].isCompressedTexture,Qt=w.image[0]&&w.image[0].isDataTexture,O=[];for(let St=0;St<6;St++)!It&&!Qt?O[St]=C(w.image[St],!0,s.maxCubemapSize):O[St]=Qt?w.image[St].image:w.image[St],O[St]=Tt(w,O[St]);let ot=O[0],pt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),Et=y(w.internalFormat,pt,Ct,w.normalized,w.colorSpace),Mt=w.isVideoTexture!==!0,Wt=ct.__version===void 0||At===!0,dt=$.dataReady,Ae=M(w,ot);_t(i.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(Et=I(w.format===wi,w.type),Wt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,ot.width,ot.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Et,ot.width,ot.height,0,pt,Ct,null)}else if(It){Mt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Et,ot.width,ot.height);for(let St=0;St<6;St++){Gt=O[St].mipmaps;for(let ne=0;ne<Gt.length;ne++){let We=Gt[ne];w.format!==sn?pt!==null?Mt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,0,0,We.width,We.height,pt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,Et,We.width,We.height,0,We.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,0,0,We.width,We.height,pt,Ct,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,Et,We.width,We.height,0,pt,Ct,We.data)}}}else{if(Gt=w.mipmaps,Mt&&Wt){Gt.length>0&&Ae++;let St=lt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Et,St.width,St.height)}for(let St=0;St<6;St++)if(Qt){Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,O[St].width,O[St].height,pt,Ct,O[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Et,O[St].width,O[St].height,0,pt,Ct,O[St].data);for(let ne=0;ne<Gt.length;ne++){let Cn=Gt[ne].image[St].image;Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,0,0,Cn.width,Cn.height,pt,Ct,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,Et,Cn.width,Cn.height,0,pt,Ct,Cn.data)}}else{Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,Ct,O[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Et,pt,Ct,O[St]);for(let ne=0;ne<Gt.length;ne++){let We=Gt[ne];Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,0,0,pt,Ct,We.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,Et,pt,Ct,We.image[St])}}}_(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ct.__version=$.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Kt(D,w,q,At,$,ct){let mt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),st=y(q.internalFormat,mt,et,q.normalized,q.colorSpace),It=n.get(w),Qt=n.get(q);if(Qt.__renderTarget=w,!It.__hasExternalTextures){let O=Math.max(1,w.width>>ct),ot=Math.max(1,w.height>>ct);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ct,st,O,ot,w.depth,0,mt,et,null):e.texImage2D($,ct,st,O,ot,0,mt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,$,Qt.__webglTexture,0,Ot(w)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,$,Qt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(D,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let At=w.depthTexture,$=At&&At.isDepthTexture?At.type:null,ct=I(w.stencilBuffer,$),mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(w),ct,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,D)}else{let At=w.textures;for(let $=0;$<At.length;$++){let ct=At[$],mt=r.convert(ct.format,ct.colorSpace),et=r.convert(ct.type),st=y(ct.internalFormat,mt,et,ct.normalized,ct.colorSpace);ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(w),st,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(w),st,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(D,w,q){let At=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(w.depthTexture);$.__renderTarget=w;let ct=At?w.depthTexture.image[0]:w.depthTexture.image;(!$.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),At?Y(w.depthTexture,0):L(w.depthTexture,0);let mt=$.__webglTexture,et=Ot(w),st=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,It=w.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_i)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,st,mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,It,st,mt,0);else if(w.depthTexture.format===wi)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,st,mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,It,st,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(D){let w=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let At=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),At){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,At.removeEventListener("dispose",$)};At.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=At}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let At=0;At<6;At++)ce(w.__webglFramebuffer[At],D,At);else D.texture.mipmaps.length>0?ce(w.__webglFramebuffer[0],D,0):ce(w.__webglFramebuffer,D,0);else if(q){w.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[At]),w.__webglDepthbuffer[At]===void 0)w.__webglDepthbuffer[At]=i.createRenderbuffer(),Ee(w.__webglDepthbuffer[At],D,!1);else{let $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ct)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ee(w.__webglDepthbuffer,D,!1);else{let $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(D,w,q){let At=n.get(D);w!==void 0&&Kt(At.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&xe(D)}function ve(D){let w=D.texture,q=n.get(D),At=n.get(w);D.addEventListener("dispose",b),B(D);let $=D.textures,ct=D.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=w.version,o.memory.textures++),ct){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let st=0;st<w.mipmaps.length;st++)q.__webglFramebuffer[et][st]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(mt)for(let et=0,st=$.length;et<st;et++){let It=n.get($[et]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ft(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<$.length;et++){let st=$[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let It=r.convert(st.format,st.colorSpace),Qt=r.convert(st.type),O=y(st.internalFormat,It,Qt,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),ot=Ot(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),_t(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)Kt(q.__webglFramebuffer[et][st],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,st);else Kt(q.__webglFramebuffer[et],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);_(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let et=0,st=$.length;et<st;et++){let It=$[et],Qt=n.get(It),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Qt.__webglTexture),_t(O,It),Kt(q.__webglFramebuffer,D,It,i.COLOR_ATTACHMENT0+et,O,0),_(It)&&x(O)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,At.__webglTexture),_t(et,w),w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)Kt(q.__webglFramebuffer[st],D,w,i.COLOR_ATTACHMENT0,et,st);else Kt(q.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,et,0);_(w)?x(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&xe(D)}function k(D){let w=D.textures;for(let q=0,At=w.length;q<At;q++){let $=w[q];if(_($)&&$.mipmapsAutoUpdate===!0){let ct=E(D),mt=n.get($).__webglTexture;e.bindTexture(ct,mt),x(ct),e.unbindTexture()}}}let ue=[];function Xt(D){if(D.samples>0){if(ft(D)===!1){let w=D.textures,q=D.width,At=D.height,$=i.COLOR_BUFFER_BIT,ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(D),et=w.length>1;if(et)for(let It=0;It<w.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let It=0;It<w.length;It++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[It]);let Qt=n.get(w[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,q,At,0,0,q,At,$,i.NEAREST),A===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+It),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ue.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let It=0;It<w.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,mt.__webglColorRenderbuffer[It]);let Qt=n.get(w[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&A){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ot(D){return Math.min(s.maxSamples,D.samples)}function ft(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(D){let w=o.render.frame;c.get(D)!==w&&(c.set(D,w),D.update())}function Tt(D,w){let q=D.colorSpace,At=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ks&&q!==ti&&(me.getTransfer(q)===Se?(At!==sn||$!==te)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),w}function lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=X,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=Ie,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=ft,this.dispose=N}function $E(i,t){function e(n,s=ti){let r,o=me.getTransfer(s);if(n===te)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===no)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Xe)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===nr)return i.RGB;if(n===sn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Je)return i.RED;if(n===el)return i.RED_INTEGER;if(n===hn)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===xs||n===Xi||n===xa||n===Zi)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===sl||n===_s||n===ir)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_s)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ir)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===sr||n===rr||n===ro||n===oo||n===or||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===sr)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rr)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ji||n===rl||n===ol||n===al||n===Es||n===cl||n===ll||n===Al||n===hl||n===ul||n===fl||n===dl||n===pl||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ji)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Es)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ys||n===ml||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ys)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lo||n===Ao||n===ar||n===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,f=null,h=null,d=null,m=typeof XRWebGLBinding<"u",p=new Sh,g={},C=e.getContextAttributes(),_=null,x=null,E=[],y=[],I=new wt,M=null,B=null,v=new bn;v.viewport=new Fe;let S=new bn;S.viewport=new Fe;let b=[v,S],R=new Xc,Q=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let L=E[H];return L===void 0&&(L=new Hr,E[H]=L),L.getTargetRaySpace()},this.getControllerGrip=function(H){let L=E[H];return L===void 0&&(L=new Hr,E[H]=L),L.getGripSpace()},this.getHand=function(H){let L=E[H];return L===void 0&&(L=new Hr,E[H]=L),L.getHandSpace()};function G(H){let L=y.indexOf(H.inputSource);if(L===-1)return;let z=E[L];z!==void 0&&(z.update(H.inputSource,H.frame,l||o),z.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",W);for(let H=0;H<E.length;H++){let L=y[H];L!==null&&(y[H]=null,E[H].disconnect(L))}Q=null,N=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(_),h=null,f=null,u=null,s=null,x=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(I.width,I.height,!1),B!==null){let H=B.camera;H.fov=B.fov,H.zoom=B.zoom,H.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",P),s.addEventListener("inputsourceschange",W),C.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,Z=null,Y=null;C.depth&&(Y=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=C.stencil?wi:_i,Z=C.stencil?er:di);let it={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new fn(f.textureWidth,f.textureHeight,{format:sn,type:te,depthTexture:new Vi(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new fn(h.framebufferWidth,h.framebufferHeight,{format:sn,type:te,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(H){for(let L=0;L<H.removed.length;L++){let z=H.removed[L],Z=y.indexOf(z);Z>=0&&(y[Z]=null,E[Z].disconnect(z))}for(let L=0;L<H.added.length;L++){let z=H.added[L],Z=y.indexOf(z);if(Z===-1){for(let it=0;it<E.length;it++)if(it>=y.length){y.push(z),Z=it;break}else if(y[it]===null){y[it]=z,Z=it;break}if(Z===-1)break}let Y=E[Z];Y&&Y.connect(z)}}function U(H,L){L===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(L.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let L=H.near,z=H.far;p.texture!==null&&(p.depthNear>0&&(L=p.depthNear),p.depthFar>0&&(z=p.depthFar)),R.near=S.near=v.near=L,R.far=S.far=v.far=z,(Q!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),Q=R.near,N=R.far),R.layers.mask=H.layers.mask|6,v.layers.mask=R.layers.mask&-5,S.layers.mask=R.layers.mask&-3;let Z=H.parent,Y=R.cameras;U(R,Z);for(let it=0;it<Y.length;it++)U(Y[it],Z);R.projectionMatrix.copy(v.projectionMatrix),R.projectionMatrixInverse.copy(v.projectionMatrixInverse),B===null&&H.isPerspectiveCamera&&(B={camera:H,fov:H.fov,zoom:H.zoom}),V(H,R,Z)};function V(H,L,z){z===null?H.matrix.copy(L.matrixWorld):(H.matrix.copy(z.matrixWorld),H.matrix.invert(),H.matrix.multiply(L.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Gr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&h===null))return A},this.setFoveation=function(H){A=H,f!==null&&(f.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(H){return g[H]};let J=null;function X(H,L){if(c=L.getViewerPose(l||o),d=L,c!==null){let z=c.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let Z=!1;z.length!==R.cameras.length&&(R.cameras.length=0,Z=!0);for(let rt=0;rt<z.length;rt++){let _t=z[rt],Ft=null;if(h!==null)Ft=h.getViewport(_t);else{let ht=u.getViewSubImage(f,_t);Ft=ht.viewport,rt===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let yt=b[rt];yt===void 0&&(yt=new bn,yt.layers.enable(rt),yt.viewport=new Fe,b[rt]=yt),yt.matrix.fromArray(_t.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(_t.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),rt===0&&(R.matrix.copy(yt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Z===!0&&R.cameras.push(yt)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let rt=u.getDepthInformation(z[0]);rt&&rt.isValid&&rt.texture&&p.init(rt,s.renderState)}if(Y&&Y.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let rt=0;rt<z.length;rt++){let _t=z[rt].camera;if(_t){let Ft=g[_t];Ft||(Ft=new ia,g[_t]=Ft);let yt=u.getCameraImage(_t);Ft.sourceTexture=yt}}}}for(let z=0;z<E.length;z++){let Z=y[z],Y=E[z];Z!==null&&Y!==void 0&&Y.update(Z,L,l||o)}J&&J(H,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),d=null}let at=new wd;at.setAnimationLoop(X),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},ny=new se,Pd=new ee;Pd.set(-1,0,0,0,1,0,0,0,1);function iy(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,C,_,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?A(p,g,C,_):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let C=t.get(g),_=C.envMap,x=C.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function A(p,g,C,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*C,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,C){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let C=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sy(i,t,e,n){let s={},r={};function o(C,_){let x=_.program;n.uniformBlockBinding(C,x,s[C.id])}function a(C,_){let x=s[C.id];x===void 0&&(d(C),x=A(C),s[C.id]=x,C.addEventListener("dispose",p));let E=_.program;n.updateUBOMapping(C,E);let y=t.render.frame;r[C.id]!==y&&(l(C),r[C.id]=y)}function A(C){let _=i.createBuffer(),x=C.__size,E=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(C){let _=s[C.id],x=C.uniforms,E=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,I=x.length;y<I;y++){let M=x[y];if(Array.isArray(M))for(let B=0,v=M.length;B<v;B++)c(M[B],y,B,E);else c(M,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(C,_,x,E){if(f(C,_,x,E)===!0){let y=C.__offset,I=C.value;if(Array.isArray(I)){let M=0;for(let B=0;B<I.length;B++){let v=I[B],S=m(v,!0);u(v,C.__data,M),M+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else u(I,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}function u(C,_,x){typeof C=="number"||typeof C=="boolean"?_[x]=C:C.isMatrix3?(_[x]=C.elements[0],_[x+1]=C.elements[1],_[x+2]=C.elements[2],_[x+3]=0,_[x+4]=C.elements[3],_[x+5]=C.elements[4],_[x+6]=C.elements[5],_[x+7]=0,_[x+8]=C.elements[6],_[x+9]=C.elements[7],_[x+10]=C.elements[8],_[x+11]=0):ArrayBuffer.isView(C)?_.set(C.subarray(0,_.length-x),x):C.toArray(_,x)}function f(C,_,x,E){let y=C.value,I=_+"_"+x;if(Array.isArray(y)){E[I]===void 0&&(E[I]=[]);let M=E[I],B=!1;for(let v=0;v<y.length;v++)h(y[v],M,v)===!0&&(B=!0);return B}return h(y,E,I)}function h(C,_,x){if(_[x]===void 0)return typeof C=="number"||typeof C=="boolean"?_[x]=C:ArrayBuffer.isView(C)?_[x]=C.slice():_[x]=C.clone(),!0;{let E=_[x];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return _[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(E.equals(C)===!1)return E.copy(C),!0}}return!1}function d(C){let _=C.uniforms,x=0,E=16;for(let I=0,M=_.length;I<M;I++){let B=Array.isArray(_[I])?_[I]:[_[I]];for(let v=0,S=B.length;v<S;v++){let b=B[v],R=Array.isArray(b.value)?b.value:[b.value],Q=Array.isArray(_[I])||Array.isArray(b.value),N=x;for(let P=0,W=R.length;P<W;P++){let U=R[P],V=m(U,Q),J=x%E,X=J%V.boundary,at=J+X;x+=X,at!==0&&E-at<V.storage&&(x+=E-at),P===0&&(N=x),x+=V.storage}let G=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new G((x-N)/Float32Array.BYTES_PER_ELEMENT),b.__offset=N}}let y=x%E;return y>0&&(x+=E-y),C.__size=x,C.__cache={},this}function m(C,_){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",C),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(C){let _=C.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function oy(){return bi===null&&(bi=new Ue(ry,16,16,hn,nn),bi.name="DFG_LUT",bi.minFilter=he,bi.magFilter=he,bi.wrapS=Ai,bi.wrapT=Ai,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Ml=class{constructor(t={}){let{canvas:e=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=te}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=h,p=new Set([il,nl,el]),g=new Set([te,di,Ji,er,$c,tl]),C=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,I=[],M=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1,b=null,R=null,Q=null,N=null;this._outputColorSpace=pe;let G=0,P=0,W=null,U=-1,V=null,J=new Fe,X=new Fe,at=null,H=new xt(0),L=0,z=e.width,Z=e.height,Y=1,it=null,ut=null,rt=new Fe(0,0,z,Z),_t=new Fe(0,0,z,Z),Ft=!1,yt=new Mi,ht=new bc,kt=!1,zt=!1,Kt=new se,Ee=new F,ce=new Fe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ve(){return W===null?Y:1}let k=n;function ue(T,K){return e.getContext(T,K)}let Xt,Ot,ft,fe,Tt,lt,D,w,q,At,$,ct,mt,et,st,It,Qt,O,ot,pt,Ct,Et,Mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let K="webgl2";if(k=ue(K,T),k===null)throw ue(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(T){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+T.message),T}function Wt(){Xt=new m_(k),Xt.init(),Ct=new $E(k,Xt),Ot=new o_(k,Xt,t,Ct),ft=new ZE(k,Xt),Ot.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),R=k.createFramebuffer(),Q=k.createFramebuffer(),N=k.createFramebuffer(),fe=new x_(k),Tt=new UE,lt=new jE(k,Xt,ft,Tt,Ot,Ct,fe),D=new g_(v),w=new C1(k),Et=new s_(k,w),q=new I_(k,w,fe,Et),At=new E_(k,q,w,Et,fe),O=new __(k,Ot,lt),st=new a_(Tt),$=new NE(v,D,Xt,Ot,Et,st),ct=new iy(v,Tt),mt=new OE,et=new KE(Xt),Qt=new i_(v,D,ft,At,d,A),It=new XE(v,At,Ot),Mt=new sy(k,fe,Ot,ft),ot=new r_(k,Xt,fe),pt=new C_(k,Xt,fe),fe.programs=$.programs,v.capabilities=Ot,v.extensions=Xt,v.properties=Tt,v.renderLists=mt,v.shadowMap=It,v.state=ft,v.info=fe}m!==te&&(B=new M_(m,e.width,e.height,a,s,r));let dt=new wh(v,k);this.xr=dt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T===void 0||T===Y||(Y=T,this.setSize(z,Z,!1))},this.getSize=function(T){return T.set(z,Z)},this.setSize=function(T,K,nt=!0){if(dt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,Z=K,e.width=Math.floor(T*Y),e.height=Math.floor(K*Y),nt===!0&&(e.style.width=T+"px",e.style.height=K+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,T,K)},this.getDrawingBufferSize=function(T){return T.set(z*Y,Z*Y).floor()},this.setDrawingBufferSize=function(T,K,nt){z=T,Z=K,Y=nt,e.width=Math.floor(T*nt),e.height=Math.floor(K*nt),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,T,K)},this.setEffects=function(T){if(m===te){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let K=0;K<T.length;K++)if(T[K].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,K,nt,j){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,K,nt,j),ft.viewport(J.copy(rt).multiplyScalar(ve()).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,K,nt,j){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,K,nt,j),ft.scissor(X.copy(_t).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){ft.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(T=!0,K=!0,nt=!0){let j=0;if(T){let tt=!1;if(W!==null){let vt=W.texture.format;tt=p.has(vt)}if(tt){let vt=W.texture.type,Ut=g.has(vt),Bt=Qt.getClearColor(),Rt=Qt.getClearAlpha(),Vt=Bt.r,$t=Bt.g,Ce=Bt.b;Ut?(C[0]=Vt,C[1]=$t,C[2]=Ce,C[3]=Rt,k.clearBufferuiv(k.COLOR,0,C)):(_[0]=Vt,_[1]=$t,_[2]=Ce,_[3]=Rt,k.clearBufferiv(k.COLOR,0,_))}else j|=k.COLOR_BUFFER_BIT}K&&(j|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),b=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),B!==null&&B.dispose(),Qt.dispose(),mt.dispose(),et.dispose(),lt.dispose(),Tt.dispose(),D.dispose(),At.dispose(),q.dispose(),Et.dispose(),Mt.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Do),dt.removeEventListener("sessionend",mr),Fi.stop()};function Ae(T){T.preventDefault(),qo("WebGLRenderer: Context Lost."),S=!0}function Gt(){qo("WebGLRenderer: Context Restored."),S=!1;let T=fe.autoReset,K=It.enabled,nt=It.autoUpdate,j=It.needsUpdate,tt=It.type;Wt(),fe.autoReset=T,It.enabled=K,It.autoUpdate=nt,It.needsUpdate=j,It.type=tt}function St(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let K=T.target;K.removeEventListener("dispose",ne),We(K)}function We(T){Cn(T),Tt.remove(T)}function Cn(T){let K=Tt.get(T).programs;K!==void 0&&(K.forEach(function(nt){$.releaseProgram(nt)}),(T.isShaderMaterial||T.isNodeMaterial)&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,K,nt,j,tt,vt){K===null&&(K=xe);let Ut=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Bt=ie(T,K,nt,j,tt);ft.setMaterial(j,Ut);let Rt=nt.index,Vt=1;if(j.wireframe===!0){if(Rt=q.getWireframeAttribute(nt),Rt===void 0)return;Vt=2}let $t=nt.drawRange,Ce=nt.attributes.position,Ht=$t.start*Vt,ge=($t.start+$t.count)*Vt;vt!==null&&(Ht=Math.max(Ht,vt.start*Vt),ge=Math.min(ge,(vt.start+vt.count)*Vt)),Rt!==null?(Ht=Math.max(Ht,0),ge=Math.min(ge,Rt.count)):Ce!=null&&(Ht=Math.max(Ht,0),ge=Math.min(ge,Ce.count));let qe=ge-Ht;if(qe<0||qe===1/0)return;Et.setup(tt,j,Bt,nt,Rt);let Ne,Qe=ot;if(Rt!==null&&(Ne=w.get(Rt),Qe=pt,Qe.setIndex(Ne)),tt.isMesh)j.wireframe===!0?(ft.setLineWidth(j.wireframeLinewidth*ve()),Qe.setMode(k.LINES)):Qe.setMode(k.TRIANGLES);else if(tt.isLine){let xn=j.linewidth;xn===void 0&&(xn=1),ft.setLineWidth(xn*ve()),tt.isLineSegments?Qe.setMode(k.LINES):tt.isLineLoop?Qe.setMode(k.LINE_LOOP):Qe.setMode(k.LINE_STRIP)}else tt.isPoints?Qe.setMode(k.POINTS):tt.isSprite&&Qe.setMode(k.TRIANGLES);if(tt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let xn=tt._multiDrawStarts,Pt=tt._multiDrawCounts,Sn=tt._multiDrawCount,Be=Rt?w.get(Rt).bytesPerElement:1,Ps=Tt.get(j).currentProgram.getUniforms();for(let _n=0;_n<Sn;_n++)Ps.setValue(k,"_gl_DrawID",_n),Qe.render(xn[_n]/Be,Pt[_n])}else if(tt.isInstancedMesh)Qe.renderInstances(Ht,qe,tt.count);else if(nt.isInstancedBufferGeometry){let xn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Pt=Math.min(nt.instanceCount,xn);Qe.renderInstances(Ht,qe,Pt)}else Qe.render(Ht,qe)};function Ls(T,K,nt,j){b!==null&&T.isNodeMaterial&&b.setObject(j,T),kt===!0&&st.setState(T,nt,!1),T.transparent===!0&&T.side===re&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,as(T,K,j),T.side=Ln,T.needsUpdate=!0,as(T,K,j),T.side=re):as(T,K,j)}this.compile=function(T,K,nt=null){nt===null&&(nt=T),b!==null&&b.renderStart(T,K,nt),y=et.get(nt),y.init(K),M.push(y),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),T!==nt&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights(),b!==null&&b.updateLights(y.state.lightsArray),zt=this.localClippingEnabled,kt=st.init(this.clippingPlanes,zt),kt===!0&&st.setGlobalState(this.clippingPlanes,K),b!==null&&It.render(y.state.shadowsArray,nt,K);let j=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let vt=tt.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let Bt=vt[Ut];Ls(Bt,nt,K,tt),j.add(Bt)}else Ls(vt,nt,K,tt),j.add(vt)}),y=M.pop(),b!==null&&b.renderEnd(),j},this.compileAsync=function(T,K,nt=null){let j=this.compile(T,K,nt);return new Promise(tt=>{function vt(){if(j.forEach(function(Ut){let Rt=Tt.get(Ut).currentProgram;(Rt===void 0||Rt.isReady())&&j.delete(Ut)}),j.size===0){tt(T);return}setTimeout(vt,10)}Xt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Pn=null;function Ns(T){Pn&&Pn(T)}function Do(){Fi.stop()}function mr(){Fi.start()}let Fi=new wd;Fi.setAnimationLoop(Ns),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){Pn=T,dt.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},dt.addEventListener("sessionstart",Do),dt.addEventListener("sessionend",mr),this.render=function(T,K){if(K!==void 0&&K.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b!==null&&b.renderStart(T,K);let nt=dt.enabled===!0&&dt.isPresenting===!0,j=B!==null&&(W===null||nt)&&B.begin(v,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(K),K=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,K,W),y=et.get(T,M.length),y.init(K),y.state.textureUnits=lt.getTextureUnits(),M.push(y),Kt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ht.setFromArrayCamera(K):yt.setFromProjectionMatrix(Kt,qn,K.reversedDepth),zt=this.localClippingEnabled,kt=st.init(this.clippingPlanes,zt),E=mt.get(T,I.length),E.init(),I.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ut=v.xr.getDepthSensingMesh();Ut!==null&&Qo(Ut,K,-1/0,v.sortObjects)}Qo(T,K,0,v.sortObjects),E.finish(),b!==null&&b.updateLights(y.state.lightsArray),v.sortObjects===!0&&E.sort(it,ut),Ie=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ie&&Qt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),kt===!0&&st.beginShadows();let tt=y.state.shadowsArray;if(It.render(tt,T,K),kt===!0&&st.endShadows(),(j&&B.hasRenderPass())===!1){let Ut=E.opaque,Bt=E.transmissive;if(y.setupLights(),K.isArrayCamera){let Rt=K.cameras;if(Bt.length>0)for(let Vt=0,$t=Rt.length;Vt<$t;Vt++){let Ce=Rt[Vt];Us(Ut,Bt,T,Ce)}Ie&&Qt.render(T);for(let Vt=0,$t=Rt.length;Vt<$t;Vt++){let Ce=Rt[Vt];Li(E,T,Ce,Ce.viewport)}}else Bt.length>0&&Us(Ut,Bt,T,K),Ie&&Qt.render(T),Li(E,T,K)}W!==null&&P===0&&(lt.updateMultisampleRenderTarget(W),lt.updateRenderTargetMipmap(W)),j&&B.end(v),T.isScene===!0&&T.onAfterRender(v,T,K),Et.resetDefaultState(),U=-1,V=null,M.pop(),M.length>0?(y=M[M.length-1],lt.setTextureUnits(y.state.textureUnits),kt===!0&&st.setGlobalState(v.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?E=I[I.length-1]:E=null,b!==null&&b.renderEnd()};function Qo(T,K,nt,j){if(T.visible===!1)return;if(T.layers.test(K.layers)){if(T.isGroup)nt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(K);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Ut=K.isArrayCamera?ht:yt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){j&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Kt);let Bt=At.update(T),Rt=T.material;Rt.visible&&E.push(T,Bt,Rt,nt,ce.z,null,K)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=K.isArrayCamera?ht:yt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let Bt=At.update(T),Rt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ce.copy(Bt.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(Kt)),Array.isArray(Rt)){let Vt=Bt.groups;for(let $t=0,Ce=Vt.length;$t<Ce;$t++){let Ht=Vt[$t],ge=Rt[Ht.materialIndex];ge&&ge.visible&&E.push(T,Bt,ge,nt,ce.z,Ht,K)}}else Rt.visible&&E.push(T,Bt,Rt,nt,ce.z,null,K)}}}let vt=T.children;for(let Ut=0,Bt=vt.length;Ut<Bt;Ut++)Qo(vt[Ut],K,nt,j)}function Li(T,K,nt,j){let{opaque:tt,transmissive:vt,transparent:Ut}=T;y.setupLightsView(nt),kt===!0&&st.setGlobalState(v.clippingPlanes,nt),j&&ft.viewport(J.copy(j)),tt.length>0&&On(tt,K,nt),vt.length>0&&On(vt,K,nt),Ut.length>0&&On(Ut,K,nt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Us(T,K,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[j.id]===void 0){let Ht=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[j.id]=new fn(1,1,{generateMipmaps:!0,type:Ht?nn:te,minFilter:Pe,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let vt=y.state.transmissionRenderTarget[j.id],Ut=j.viewport||J;vt.setSize(Ut.z*v.transmissionResolutionScale,Ut.w*v.transmissionResolutionScale);let Bt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(vt),v.getClearColor(H),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&Qt.render(nt);let $t=v.toneMapping;v.toneMapping=Bi;let Ce=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),y.setupLightsView(j),kt===!0&&st.setGlobalState(v.clippingPlanes,j),On(T,nt,j),lt.updateMultisampleRenderTarget(vt),lt.updateRenderTargetMipmap(vt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ge=0,qe=K.length;ge<qe;ge++){let Ne=K[ge],{object:Qe,geometry:xn,material:Pt,group:Sn}=Ne;if(Pt.side===re&&Qe.layers.test(j.layers)){let Be=Pt.side;Pt.side=en,Pt.needsUpdate=!0,mi(Qe,nt,j,xn,Pt,Sn),Pt.side=Be,Pt.needsUpdate=!0,Ht=!0}}Ht===!0&&(lt.updateMultisampleRenderTarget(vt),lt.updateRenderTargetMipmap(vt))}v.setRenderTarget(Bt,Rt,Vt),v.setClearColor(H,L),Ce!==void 0&&(j.viewport=Ce),v.toneMapping=$t}function On(T,K,nt){let j=K.isScene===!0?K.overrideMaterial:null;for(let tt=0,vt=T.length;tt<vt;tt++){let Ut=T[tt],{object:Bt,geometry:Rt,group:Vt}=Ut,$t=Ut.material;$t.allowOverride===!0&&j!==null&&($t=j),Bt.layers.test(nt.layers)&&mi(Bt,K,nt,Rt,$t,Vt)}}function mi(T,K,nt,j,tt,vt){b!==null&&tt.isNodeMaterial&&b.setObject(T,tt),T.onBeforeRender(v,K,nt,j,tt,vt),T.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(v,K,nt,j,T,vt),tt.transparent===!0&&tt.side===re&&tt.forceSinglePass===!1?(tt.side=en,tt.needsUpdate=!0,v.renderBufferDirect(nt,K,j,tt,T,vt),tt.side=Ln,tt.needsUpdate=!0,v.renderBufferDirect(nt,K,j,tt,T,vt),tt.side=re):v.renderBufferDirect(nt,K,j,tt,T,vt),T.onAfterRender(v,K,nt,j,tt,vt)}function Fo(T){let K=0;for(let nt of T)nt.texture!==null&&K++;return K}function as(T,K,nt){K.isScene!==!0&&(K=xe);let j=Tt.get(T),tt=y.state.lights,vt=y.state.shadowsArray,Ut=tt.state.version,Bt=$.getParameters(T,tt.state,vt,K,nt,y.state.lightProbeGridArray),Rt=$.getProgramCacheKey(Bt),Vt=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?K.environment:null,j.fog=K.fog;let $t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=D.get(T.envMap||j.environment,$t),j.envMapRotation=j.environment!==null&&T.envMap===null?K.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",ne),Vt=new Map,j.programs=Vt,j.programVariants=new Map);let Ce=Vt.get(Rt);if(Ce!==void 0){if(j.currentProgram===Ce&&j.lightsStateVersion===Ut)return Lo(T,Bt),Ce}else Bt.uniforms=$.getUniforms(T),b!==null&&T.isNodeMaterial&&b.build(T,nt,Bt),T.onBeforeCompile(Bt,v),Ce=$.acquireProgram(Bt,Rt),Vt.set(Rt,Ce),j.uniforms=Bt.uniforms;let Ht=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=st.uniform),Lo(T,Bt),j.needsLights=Ge(T),j.lightsStateVersion=Ut,j.needsLights&&(Ht.ambientLightColor.value=tt.state.ambient,Ht.sunLights.value=tt.state.sun,Ht.sunLightShadows.value=tt.state.sunShadow,Ht.directionalLights.value=tt.state.directional,Ht.directionalLightShadows.value=tt.state.directionalShadow,Ht.spotLights.value=tt.state.spot,Ht.spotLightShadows.value=tt.state.spotShadow,Ht.rectAreaLights.value=tt.state.rectArea,Ht.ltc_1.value=tt.state.rectAreaLTC1,Ht.ltc_2.value=tt.state.rectAreaLTC2,Ht.pointLights.value=tt.state.point,Ht.pointLightShadows.value=tt.state.pointShadow,Ht.hemisphereLights.value=tt.state.hemi,Ht.sunShadowMatrix.value=tt.state.sunShadowMatrix,Ht.sunShadowCascade.value=tt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=tt.state.spotLightMatrix,Ht.spotLightMap.value=tt.state.spotLightMap,Ht.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Fo(y.state.lightProbeGridArray),j.currentProgram=Ce,j.uniformsList=null,Ce}function Gn(T,K,nt,j,tt){let vt=Tt.get(T),Ut=vt.currentProgram.id+","+j+","+tt,Bt=vt.programVariants.get(Ut);return Bt===void 0?(Bt=as(T,K,nt),vt.programVariants.set(Ut,Bt)):(vt.currentProgram=Bt,vt.uniformsList=null,vt.outputColorSpace=j,vt.toneMapping=tt),Bt}function Ga(T){if(T.uniformsList===null){let K=T.currentProgram.getUniforms();T.uniformsList=fo.seqWithValue(K.seq,T.uniforms)}return T.uniformsList}function Lo(T,K){let nt=Tt.get(T);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function ie(T,K,nt,j,tt){K.isScene!==!0&&(K=xe),lt.resetTextureUnits();let vt=K.fog,Ut=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?K.environment:null,Bt=W===null?v.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:me.workingColorSpace,Rt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Vt=D.get(j.envMap||Ut,Rt),$t=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Ce=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!nt.morphAttributes.position,ge=!!nt.morphAttributes.normal,qe=!!nt.morphAttributes.color,Ne=Bi;j.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ne=v.toneMapping);let Qe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,xn=Qe!==void 0?Qe.length:0,Pt=Tt.get(j),Sn=y.state.lights;if(kt===!0&&(zt===!0||T!==V)){let ke=T===V&&j.id===U;st.setState(j,T,ke)}let Be=!1,Ps=!1;j.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Sn.state.version||tt.isBatchedMesh&&Pt.batching===!1||!tt.isBatchedMesh&&Pt.batching===!0||tt.isBatchedMesh&&Pt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Pt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Pt.instancing===!1||!tt.isInstancedMesh&&Pt.instancing===!0||tt.isSkinnedMesh&&Pt.skinning===!1||!tt.isSkinnedMesh&&Pt.skinning===!0||tt.isInstancedMesh&&Pt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Pt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Pt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Pt.instancingMorph===!1&&tt.morphTexture!==null||Pt.envMap!==Vt||j.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==$t||Pt.vertexTangents!==Ce||Pt.morphTargets!==Ht||Pt.morphNormals!==ge||Pt.morphColors!==qe||Pt.morphTargetsCount!==xn||Pt.numLightProbeGrids!==Fo(y.state.lightProbeGridArray)?Be=!0:(Pt.outputColorSpace!==Bt||Pt.toneMapping!==Ne)&&(Ps=!0):(Be=!0,Pt.__version=j.version);let _n=Pt.currentProgram;(Be===!0||Ps===!0)&&(_n=Ps===!0?Gn(j,K,tt,Bt,Ne):as(j,K,tt),b&&j.isNodeMaterial&&b.onUpdateProgram(j,_n,Pt));let ka=!1,cs=!1,Os=!1,ye=_n.getUniforms(),cn=Pt.uniforms;if(ft.useProgram(_n.program)&&(ka=!0,cs=!0,Os=!0),j.id!==U&&(U=j.id,cs=!0),ka||V!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(k,"projectionMatrix",T.projectionMatrix),ye.setValue(k,"viewMatrix",T.matrixWorldInverse);let $e=ye.map.cameraPosition;$e!==void 0&&$e.setValue(k,Ee.setFromMatrixPosition(T.matrixWorld)),Ot.logarithmicDepthBuffer&&ye.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,cs=!0,Os=!0)}if(Pt.needsLights&&(Sn.state.sunShadowMap.length>0&&ye.setValue(k,"sunShadowMap",Sn.state.sunShadowMap,lt),Sn.state.directionalShadowMap.length>0&&ye.setValue(k,"directionalShadowMap",Sn.state.directionalShadowMap,lt),Sn.state.spotShadowMap.length>0&&ye.setValue(k,"spotShadowMap",Sn.state.spotShadowMap,lt),Sn.state.pointShadowMap.length>0&&ye.setValue(k,"pointShadowMap",Sn.state.pointShadowMap,lt)),tt.isSkinnedMesh){ye.setOptional(k,tt,"bindMatrix"),ye.setOptional(k,tt,"bindMatrixInverse");let ke=tt.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ye.setValue(k,"boneTexture",ke.boneTexture,lt))}tt.isBatchedMesh&&(ye.setOptional(k,tt,"batchingTexture"),ye.setValue(k,"batchingTexture",tt._matricesTexture,lt),ye.setOptional(k,tt,"batchingIdTexture"),ye.setValue(k,"batchingIdTexture",tt._indirectTexture,lt),ye.setOptional(k,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ye.setValue(k,"batchingColorTexture",tt._colorsTexture,lt));let si=nt.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&O.update(tt,nt,_n),(cs||Pt.receiveShadow!==tt.receiveShadow)&&(Pt.receiveShadow=tt.receiveShadow,ye.setValue(k,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&K.environment!==null&&(cn.envMapIntensity.value=K.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=oy()),cs){if(ye.setValue(k,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&jt(cn,Os),vt&&j.fog===!0&&ct.refreshFogUniforms(cn,vt),ct.refreshMaterialUniforms(cn,j,Y,Z,y.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let ke=x,$e=0;for(let Ii of y.state.lightProbeGridArray)Ii.texture!==null&&(ke.textures[$e]=Ii.texture,ke.min[$e]=Ii.boundingBox.min,ke.max[$e]=Ii.boundingBox.max,ke.resolution[$e]=Ii.resolution,ke.intensity[$e]=Ii.intensity,$e++);for(let Ii in ke)ke[Ii].length=$e;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution,cn.probesIntensity.value=ke.intensity}fo.upload(k,Ga(Pt),cn,lt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(fo.upload(k,Ga(Pt),cn,lt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(k,"center",tt.center),ye.setValue(k,"modelViewMatrix",tt.modelViewMatrix),ye.setValue(k,"normalMatrix",tt.normalMatrix),ye.setValue(k,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let ke=j.uniformsGroups;for(let $e=0,Ii=ke.length;$e<Ii;$e++){let Pu=ke[$e];Mt.update(Pu,_n),Mt.bind(Pu,_n)}}return _n}function jt(T,K){T.ambientLightColor.needsUpdate=K,T.sunLights.needsUpdate=K,T.sunLightShadows.needsUpdate=K,T.directionalLights.needsUpdate=K,T.directionalLightShadows.needsUpdate=K,T.pointLights.needsUpdate=K,T.pointLightShadows.needsUpdate=K,T.spotLights.needsUpdate=K,T.spotLightShadows.needsUpdate=K,T.rectAreaLights.needsUpdate=K,T.hemisphereLights.needsUpdate=K}function Ge(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,K,nt){let j=Tt.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Tt.get(T.texture).__webglTexture=K,Tt.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,K){let nt=Tt.get(T);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(T,K=0,nt=0){W=T,G=K,P=nt;let j=null,tt=!1,vt=!1;if(T){let Bt=Tt.get(T);if(Bt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(k.FRAMEBUFFER,Bt.__webglFramebuffer),J.copy(T.viewport),X.copy(T.scissor),at=T.scissorTest,ft.viewport(J),ft.scissor(X),ft.setScissorTest(at),U=-1;return}else if(Bt.__webglFramebuffer===void 0)lt.setupRenderTarget(T);else if(Bt.__hasExternalTextures)lt.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(Bt.__boundDepthTexture!==$t){if($t!==null&&Tt.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(vt=!0);let Vt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[K])?j=Vt[K][nt]:j=Vt[K],tt=!0):T.samples>0&&lt.useMultisampledRTT(T)===!1?j=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?j=Vt[nt]:j=Vt,J.copy(T.viewport),X.copy(T.scissor),at=T.scissorTest}else J.copy(rt).multiplyScalar(Y).round(),X.copy(_t).multiplyScalar(Y).round(),at=Ft;if(nt!==0&&(j=R),ft.bindFramebuffer(k.FRAMEBUFFER,j)&&ft.drawBuffers(T,j),ft.viewport(J),ft.scissor(X),ft.setScissorTest(at),tt){let Bt=Tt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,Bt.__webglTexture,nt)}else if(vt){let Bt=K;for(let Rt=0;Rt<T.textures.length;Rt++){let Vt=Tt.get(T.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,nt,Bt)}}else if(T!==null&&nt!==0){let Bt=Tt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,nt)}U=-1};function No(T){let K=Tt.get(T);return(K.__readFormat!==T.format||K.__readType!==T.type)&&(K.__readFormat=T.format,K.__readType=T.type,K.__formatReadable=Ot.textureFormatReadable(T.format),K.__typeReadable=Ot.textureTypeReadable(T.type)),K}this.readRenderTargetPixels=function(T,K,nt,j,tt,vt,Ut,Bt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Vt=ft.getBoundFramebuffer(k.READ_FRAMEBUFFER);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let $t=T.textures[Bt],Ce=$t.format,Ht=$t.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Bt);let ge=No($t);if(ge.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=T.width-j&&nt>=0&&nt<=T.height-tt&&k.readPixels(K,nt,j,tt,Ct.convert(Ce),Ct.convert(Ht),vt)}finally{ft.bindFramebuffer(k.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,K,nt,j,tt,vt,Ut,Bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(K>=0&&K<=T.width-j&&nt>=0&&nt<=T.height-tt){let Vt=ft.getBoundFramebuffer(k.READ_FRAMEBUFFER);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let $t=T.textures[Bt],Ce=$t.format,Ht=$t.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Bt);let ge=No($t);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(K,nt,j,tt,Ct.convert(Ce),Ct.convert(Ht),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(k.READ_FRAMEBUFFER,Vt);let Ne=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ed(k,Ne,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qe),k.deleteSync(Ne),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,K=null,nt=0){let j=Math.pow(2,-nt),tt=Math.floor(T.image.width*j),vt=Math.floor(T.image.height*j),Ut=K!==null?K.x:0,Bt=K!==null?K.y:0;lt.setTexture2D(T,0),ft.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,nt,0,0,Ut,Bt,tt,vt),ft.unbindTexture()},this.copyTextureToTexture=function(T,K,nt=null,j=null,tt=0,vt=0){let Ut,Bt,Rt,Vt,$t,Ce,Ht,ge,qe,Ne=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(nt!==null)Ut=nt.max.x-nt.min.x,Bt=nt.max.y-nt.min.y,Rt=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,$t=nt.min.y,Ce=nt.isBox3?nt.min.z:0;else{let ye=Math.pow(2,-tt);Ut=Math.floor(T.width*ye),Bt=Math.floor(T.height*ye),T.isDataArrayTexture?Rt=Ne.depth:T.isData3DTexture?Rt=Math.floor(Ne.depth*ye):Rt=1,Vt=0,$t=0,Ce=0}j!==null?(Ht=j.x,ge=j.y,qe=j.z):(Ht=0,ge=0,qe=0);let Qe=Ct.convert(K.format),xn=Ct.convert(K.type),Pt;K.isData3DTexture?(lt.setTexture3D(K,0),Pt=k.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(lt.setTexture2DArray(K,0),Pt=k.TEXTURE_2D_ARRAY):(lt.setTexture2D(K,0),Pt=k.TEXTURE_2D),ft.activeTexture(k.TEXTURE0),ft.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,K.flipY),ft.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),ft.pixelStorei(k.UNPACK_ALIGNMENT,K.unpackAlignment);let Sn=ft.getParameter(k.UNPACK_ROW_LENGTH),Be=ft.getParameter(k.UNPACK_IMAGE_HEIGHT),Ps=ft.getParameter(k.UNPACK_SKIP_PIXELS),_n=ft.getParameter(k.UNPACK_SKIP_ROWS),ka=ft.getParameter(k.UNPACK_SKIP_IMAGES);ft.pixelStorei(k.UNPACK_ROW_LENGTH,Ne.width),ft.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ne.height),ft.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),ft.pixelStorei(k.UNPACK_SKIP_ROWS,$t),ft.pixelStorei(k.UNPACK_SKIP_IMAGES,Ce);let cs=T.isDataArrayTexture||T.isData3DTexture,Os=K.isDataArrayTexture||K.isData3DTexture;if(T.isDepthTexture){let ye=Tt.get(T),cn=Tt.get(K),si=Tt.get(ye.__renderTarget),ke=Tt.get(cn.__renderTarget);ft.bindFramebuffer(k.READ_FRAMEBUFFER,si.__webglFramebuffer),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let $e=0;$e<Rt;$e++)cs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,tt,Ce+$e),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.get(K).__webglTexture,vt,qe+$e)),k.blitFramebuffer(Vt,$t,Vt+Ut,$t+Bt,Ht,ge,Ht+Ut,ge+Bt,k.DEPTH_BUFFER_BIT,k.NEAREST);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||Tt.has(T)){let ye=Tt.get(T),cn=Tt.get(K);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Q),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let si=0;si<Rt;si++)cs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ye.__webglTexture,tt,Ce+si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,tt),Os?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,cn.__webglTexture,vt,qe+si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,cn.__webglTexture,vt),tt!==0?k.blitFramebuffer(Vt,$t,Vt+Ut,$t+Bt,Ht,ge,Ht+Ut,ge+Bt,k.COLOR_BUFFER_BIT,k.NEAREST):Os?k.copyTexSubImage3D(Pt,vt,Ht,ge,qe+si,Vt,$t,Ut,Bt):k.copyTexSubImage2D(Pt,vt,Ht,ge,Vt,$t,Ut,Bt);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Os?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Pt,vt,Ht,ge,qe,Ut,Bt,Rt,Qe,xn,Ne.data):K.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,vt,Ht,ge,qe,Ne.width,Ne.height,Rt,Qe,Ne.data):k.texSubImage3D(Pt,vt,Ht,ge,qe,Ut,Bt,Rt,Qe,xn,Ne):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Ht,ge,Ut,Bt,Qe,xn,Ne.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Ht,ge,Ne.width,Ne.height,Qe,Ne.data):k.texSubImage2D(k.TEXTURE_2D,vt,Ht,ge,Ut,Bt,Qe,xn,Ne);ft.pixelStorei(k.UNPACK_ROW_LENGTH,Sn),ft.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be),ft.pixelStorei(k.UNPACK_SKIP_PIXELS,Ps),ft.pixelStorei(k.UNPACK_SKIP_ROWS,_n),ft.pixelStorei(k.UNPACK_SKIP_IMAGES,ka),vt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&k.generateMipmap(Pt),ft.unbindTexture()},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&lt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?lt.setTextureCube(T,0):T.isData3DTexture?lt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?lt.setTexture2DArray(T,0):lt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){G=0,P=0,W=null,ft.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var bh=new F(0,.344,-.51),Od=new F(0,.868,-.395).sub(bh).normalize();function Sl(){let i=new Me,t=new F,e=new Me;function n(o){i.setFromAxisAngle(Od,Math.atan2(Math.sin(o),Od.y*Math.cos(o))),t.copy(bh).applyQuaternion(i).negate().add(bh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function ay(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new gn(i);return n.anisotropy=2,n}function Gd(i,t,e){let n=ay();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,A){r.call(this,a,A),a.uniforms.bikeSky={value:t},a.uniforms.bikeInk={value:n},a.uniforms.bikeWeather=e;let l=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=l+`
varying vec4 bikeLocal;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bikeLocal=vec4(position,teamPaint);
    `),a.fragmentShader=`
      varying vec4 bikeLocal;
      uniform sampler2D bikeSky,bikeInk;
      uniform float bikeWeather;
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
    `).replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
      vec2 skyUV=vec2(.5+atan(rayBike.x,-rayBike.z)/6.283185,.5+asin(clamp(rayBike.y,0.,1.))*.31831);
      vec3 cloud=textureLod(bikeSky,skyUV,3.5).rgb;
      cloud=mix(cloud,vec3(.61,.68,.76),min(1.,bikeWeather)*.78);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
      #include <opaque_fragment>
    `)}}}async function mo(i,t){let e=new Zs;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Th(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),A=i.index.array,l=(n.length-1)*(e/s)*6,c=new A.constructor(A.length+a*l);c.set(A);let u=A.length;for(let f=0;f<a;f++)for(let h=1;h<n.length;h++){let d=(f*t+n[h-1])*o,m=(f*t+n[h])*o;for(let p=0;p<e;p+=s){let g=r?p+s:(p+s)%e;c.set(r?[d+p,d+g,m+p,m+p,d+g,m+g]:[d+p,m+p,m+g,m+g,d+g,d+p],u),u+=6}}i.setIndex(new Yt(c,1)),i.setDrawRange(0,A.length),i.userData.shadowStart=A.length,i.userData.shadowIndices=l}function kd(i){Th(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Th(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function wl(i,t,e,n){let s=i.geometry;Th(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,A;i.onBeforeShadow=()=>{A=s.drawRange.count,s.setDrawRange(o,Math.round(A/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,A)}var cy=[[0,460,0],[14480,15520,15e3],[36480,37520,37e3],[64480,65032,65e3]];function Rn(i){return cy.some(([t,e])=>i>=t&&i<e)}function zd(i,t,e){let n=[],s=[],r=[],o=[],a=new xt(11252149),A=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(_=>_.map(x=>new xt(x))),l=new F;function c(_,x){return new F(x*(t(_)-.24),0,0).applyMatrix4(i(_))}function u(_,x,E,y,I,M,B){l.lerpVectors(_,x,E);let v=y/Math.hypot(x.z-_.z,x.x-_.x);n.push(l.x+(_.z-x.z)*v,l.y+I,l.z+(x.x-_.x)*v),s.push(M.r*B,M.g*B,M.b*B)}function f(_){let x=n.length/3-1;r.push(x-_-1,x-_,x,x-_-1,x,x-1)}let h=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(_,x,E){for(let y=0;y<=1;y++)for(let I=0;I<h.length;I++){let[M,B,v]=h[I];u(_,x,y,E*M,B,a,v),y&&I&&f(h.length)}}function m(_,x,E,y,I,M){let B=.65+.12*Math.sin(I);for(let v=0;v<3;v++)for(let S=0;S<=6;S++){let b=(v+S/6)/3,R=.19+b*1.62,Q=Math.sin(b*27+I)+.45*Math.cos(b*48+I),N=.047*Math.sin(I*5)*(b-.5),G=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*Q,.86+N,.88],[-.042+.013*Q,1-B+.018*Q+N,.81],[-.044+.013*Q,.986-B+.018*Q+N,.59]];for(let P=0;P<G.length;P++){let[W,U,V]=G[P];u(R<=1?_:x,R<=1?x:E,R<=1?R:R-1,y*W,U,M[y<0?v:2-v],V*(1-.09*Q)),P&&S&&f(G.length)}}}for(let _=-16;_<e;_+=4){if(_>=0&&!Rn(_))continue;let x=r.length;for(let E of[-1,1]){let y=Array.from({length:5},(B,v)=>c(_+v,E));for(let B=0;B<4;B++)d(y[B],y[B+1],E);let I=Math.sin(_*39.71+E*7.6)*43831,M=I-Math.floor(I);M<.135&&m(y[1],y[2],y[3],E,_,A[M<.085?0:M<.115?1:2])}o.push({s:_,first:x,end:r.length})}let p=new Lt;p.setAttribute("position",new gt(n,3)),p.setAttribute("color",new gt(s,3)),p.setIndex(r),p.computeVertexNormals();let g=new Jt(p,new we({side:re,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let C;return g.updateRange=_=>{let x=Math.floor(_/4)*4;if(x===C)return;C=x;let E=p.index.count,y=0;for(let I of o)Math.abs(I.s-x)<=48&&(E=Math.min(E,I.first),y=I.end);g.visible=y>E,p.setDrawRange(E,Math.max(0,y-E))},g}function Hd(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[A,l,c,u]of e){let f=new xt(u);for(let[h,[d,m]]of o.entries()){let p=n.length/3,g=h===7?p-7:p+1;n.push(l*d,A,c*m+85e-5*Math.sin(135*A+d*3)),s.push(f.r,f.g,f.b),p>=8&&r.push(p-8,p,g-8,g-8,p,g)}}let a=i.gelPacket=new Lt;a.setAttribute("position",new gt(n,3)),a.setAttribute("color",new gt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new we({vertexColors:!0,shininess:47,specular:5460057})}var lr=new dn,Rh=new Me,Dh=new Me,Vd=new Me,Io=new F,ly=[.55,.854,1.157],Qh=[.036,.044,.039];function Kd(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)Fh(n,r,0,e)}function Fh(i,t,e,n){let s=ly[t];Rh.setFromEuler(lr.set(i.pitch,i.twist,i.roll,"ZXY"));let r=Qh[t]+e*(.108-Qh[t]);return Io.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Rh),Io.x+=i.sway,Io.y+=1.063+i.lift,Io.z+=.166-i.shift,Dh.copy(Rh).multiply(Vd.setFromEuler(lr.set(.08,s,-.06*(t-1),"XYZ"))),n&&Lh(n,Io,0,0,r/.108),Io}function Lh(i,t,e,n,s){Dh.slerp(Vd.setFromEuler(lr.set(1.42,0,0,"XYZ")),e),lr.setFromQuaternion(Dh,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,lr.x,lr.y,lr.z)}function Yd(i,t){return t+(1-t)*Qh[i]/.108}function Wd(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),A=t(o,a);if(A==null)continue;let l=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(l)||n.set(l,[]);let c=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,u=e.getUint8(s+6)/10,f=Math.min(.92,.13*u);n.get(l).push({s:r,x:o,z:a,y:A-f,height:u+f,width:e.getUint8(s+7)/10,turn:c*Math.PI,flip:c<.5?-1:1,kind:2+Math.floor(c*157)%2,light:.78+.28*(c*33%1)})}return n}async function qd(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function Jd(i,t,e){let n=[],s=[];for(let[l,c]of i)t.has(l)||(s.push([Math.floor(l/1e3),l%1e3,n.length*12,c.length*12]),n.push(...c));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,A=a.array.slice();return r.frustumCulled=!1,(l,c)=>{let u=0;for(let[f,h,d,m]of s)Math.abs(f-l)>2||Math.abs(h-c)>2||(a.array.set(A.subarray(d,d+m),u),u+=m);r.visible=u>0,o.setDrawRange(0,u),u&&(a.clearUpdateRanges(),a.addUpdateRange(0,u),a.needsUpdate=!0)}}function Ay(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function Xd(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return Ay(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function Zd(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,A=Object.entries(a).map(([m,p])=>{let g=new p.array.constructor((r+s.length)*p.itemSize);return g.set(p.array),i.setAttribute(m,new Yt(g,p.itemSize)),[g,p.itemSize]});for(let m=0;m<s.length;m++){let p=s[m],g=p&127,C=p>>>12&127,_=g&1,x=(C&1)*((g>>1)+(C>>1)&1?-1:1),E=(g-_+(C-x)*65)/2,y=(g+_+(C+x)*65)/2,I=r+m;o[g+129*C]=I;for(let[B,v]of A)for(let S=0;S<v;S++){let b=(B[v*E+S]+B[v*y+S])*.5;B[v*I+S]=B instanceof Int16Array?Math.round(b):b}let M=(p>>24)*.25;a.position.array[I*3+1]+=M,a.ridgeDelta.array[I*2]-=M*16}let l=i.index.array,c=new Uint16Array(l.length+6*s.length),u=0;function f(m,p,g){c[u++]=m,c[u++]=p,c[u++]=g}function h(m,p){return o[m+p+64*(Math.floor(m/65)+Math.floor(p/65))]}function d(m,p,g,C,_,x){if(!C&&!_&&!x)return f(m,p,g);if(!C||x&&!_)return d(p,g,m,_,x,C);f(m,C,x||g),x?(f(C,p,_),f(_,g,x),f(C,_,x)):_?(f(C,p,_),f(C,_,g)):f(C,p,g)}for(let m=0;m<l.length;m+=3){let p=l[m],g=l[m+1],C=l[m+2];d(p,g,C,h(p,g),h(g,C),h(C,p))}if(u!==c.length)throw Error("Inconsistent crest edges");i.setIndex(new Yt(c,1))}var Co=[30,26,23,21,19,17,15,14,13,12,11],vs=[...Co.slice(0,7).map(i=>[34,i]),...Co.slice(3).map(i=>[50,i])].map(([i,t])=>({front:i,rear:t,ratio:i/t})),bl=.344,GS=vs.at(-1).ratio*bl*Math.PI/30;function hy(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*bl)))}function jd(i){let t=new vi(.05,1,i?16:32).rotateY(Math.PI/2),e=new Fn(new Float32Array(384),3).setUsage(He);t.setAttribute("spokeParams",e);let n=new Le({transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0,vertexShader:`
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
        float pixel=length(vec2(dot(tangent,dFdx(wheel)),dot(tangent,dFdy(wheel))));
        float travel=spacing.y;
        // Account for the projected area of a round spoke when the
        // wheel is viewed obliquely. Limit the gain for edge-on views.
        vec2 dx=dFdx(wheel),dy=dFdy(wheel);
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
      }`}),s=new qs(t,n,128);s.instanceMatrix.setUsage(He),s.frustumCulled=!1,s.count=0;let r,o=1/60;function a(c){s.count=0,r==null||c<r?o=1/60:c>r&&(o=c-r),r=c}function A(c,u,f){let h=f?24:20;e.setXYZ(s.count,f?.289:i?.317:.282,h,hy(u,o,h)),s.setMatrixAt(s.count++,c)}function l(){if(s.visible=s.count>0,!!s.visible)for(let c of[s.instanceMatrix,e])c.clearUpdateRanges(),c.addUpdateRange(0,s.count*c.itemSize),c.needsUpdate=!0}return{mesh:s,reset:a,add:A,finish:l}}import{at as xo,direction as Tl,shoulder as $d,clamp as va,angle as tp}from"./race.js";function ep(i,t,e){return i===null?t:t+va(tp(i-t)*Math.exp(-e*16),-.024,.024)}function np(i,t,e){let n=va(i,-.48,.48)+(t||0);return va(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var Bs=i=>{let t=va(i,0,1);return t*t*(3-2*t)};function Nh(i,t,e){let n=0;for(let s of t){if(s===i||s.finish)continue;let r=s.s-i.s;if(r<-6||r>3)continue;let o=(s.x-i.x)*e;if(o<-.65||o>4)continue;let a=Bs((r+4.5)/2.5)*Bs((3-r)/2)*Bs((o+.18)/.7)*Bs((4-o)/1.35);n=Math.max(n,a)}return n}function ip(){let i=new F,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:A}=r,l=a.s,c=!t;if(c){let b=Nh(a,A,-1),R=Nh(a,A,1);t=b-R>=a.x*.38?1:-1}let u=Math.max(0,$d(l)-.68-t*a.x),f=Math.abs(tp(Tl(l+5)-Tl(l-5))),h=Math.max(Nh(a,A,t),Bs((2.6-u)/2.2),Bs((f-.21)/.72)),d=c?1:1-Math.exp(-o*(h>e?10:2.4));if(e+=(h-e)*d,r.rear)return 0;let m=Bs((1.05-s.aspect)/.65),p=2.75+m*1.28+.82*e,g=t*Math.min(u,2.68)*(1-.89*e),C=Math.sqrt(p*p-g*g),_=Math.max(0,l-C),x=Tl(_),E=$d(_)-.61,y=va(a.x+g,-E,E),I=C-(l-_);s.position.set(xo(_,0)+y*Math.cos(x)+I*Math.sin(x),xo(_)+1.23+1.64*e,xo(_,1)-y*Math.sin(x)+I*Math.cos(x));let M=Tl(l),B=.32*(1-m)*(1-e);i.set(xo(l,0)+a.x*Math.cos(M)-B*Math.sin(M),xo(l)+.91+.31*e,xo(l,1)-a.x*Math.sin(M)-B*Math.cos(M));let v=Math.hypot(s.position.x-i.x,s.position.z-i.z),S=Bs((2.85-v)/1.9);return s.position.y+=2.65*S,i.y-=.36*S,s.lookAt(i),t}}import{at as Uh,direction as uy,roadSlope as fy}from"./race.js";var Ss=65040,Rl=uy(65e3),Dl=24,sp=(Math.PI+Rl)*Dl,rp=fy(65e3);function op(i,t,e=0,n=0,s=0){let r=Rl-Math.min(t,sp)/Dl,o=Math.max(0,t-sp),a=Math.max(0,t-22),A=rp*(t-t*t/48)-.0014*a*a,l=rp*(1-t/24)-.0028*a;i.position.set(Uh(65e3,0)+Dl*(Math.cos(Rl)-Math.cos(r))+e*Math.cos(r),Uh(65e3)+A,Uh(65e3,1)+Dl*(Math.sin(r)-Math.sin(Rl))+o-e*Math.sin(r)),i.rotation.set(Math.atan(l),r+s,n,"YXZ"),i.updateMatrix()}function ap(i,t,e){let n=Math.min(1,Math.max(0,(t-(Ss-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}function cp(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,A=-1;for(let l of t){if(l===e||!r[l.id])continue;let c=(l.s-e.s)*n;if(c>3.3+(i===l.id?.4:0))continue;let u=l.x-e.x-s*.68,f=c+(o?o.bike[l.id]:.27*u*u)-(i===l.id?.62:0);f<a&&(a=f,A=l.id)}return i=A,A}}function lp(i,t,e,n,s){let r=i.carbonFrame,o=new Lt,a=vs.map((p,g)=>i.driveChain.userData.select(g));a.push(i.driveChain);let A=r.attributes.position.count,l=A+Math.max(...a.map(p=>p.attributes.position.count)),c=["position","normal"];for(let p of[...c,"color"]){let g=new Float32Array(l*3);g.set(r.attributes[p].array),o.setAttribute(p,new Yt(g,3))}let u=o.attributes.color,f=new Uint8Array(l);f.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Yt(f,1));for(let p=A;p<l;p++)u.setXYZ(p,.37,.4,.45);let h=r.index.count,d=new Uint16Array(h+Math.max(...a.map(p=>p.index.count)));d.set(r.index.array),o.setIndex(new Yt(d,1)),o.userData.shadowIndices=h;let m=-1;o.userData.setGear=p=>{let g=vs[p]?p:vs.length;if(m===g)return;m=g;let C=a[g],_=n[g]??s;for(let x=0;x<c.length;x++){let E=c[x],y=o.attributes[E];y.array.set(_[x],e*3),y.array.set(C.attributes[E].array,A*3),y.clearUpdateRanges(),y.addUpdateRange(e*3,(l-e)*3),y.needsUpdate=!0}for(let x=0;x<C.index.count;x++)d[h+x]=A+C.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(h,C.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,h+C.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=Ba(t.carbonFrame)}function Ba(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var dy=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],Ap=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let A=-2;A<=2;A++)Ap.set(i-n+2*A,{row:r,offset:o,width:a,j:A})});function hp(i,t,e){let n=Ap.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var py={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},_o={value:null};function up(){if(_o.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",dy.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],A=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((l,c)=>{t.save(),t.translate((c-(r.length-1)/2)*A,(n()-.5)*7),t.rotate((n()-.5)*.12);let u=py[l==="\xC9"?"E":l].split(" ");for(let f=0;f<5;f++){t.lineWidth=f===0?12:3+n()*6,t.globalAlpha=f===0?.68:.39,t.strokeStyle=a;for(let h of u){t.beginPath();for(let d=0;d<h.length;d+=2){let m=(+h[d]-1)*A*.315+(n()-.5)*6,p=(+h[d+1]-1.5)*22+(n()-.5)*5;t.lineTo(m,p)}t.stroke()}l==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new gn(i);s.colorSpace=pe,s.anisotropy=2,_o.value=s}var fp=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as Sa,direction as gy,section as my,verge as dp}from"./race.js";var pp=[0,.208,.472,.697,1],Eo=[-20,15,14],ws=96,bs=1024,Ph=407,$i=12;function gp(i,t,e){let n=my(i),s=dp[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(dp[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,A=gy(a),l=t*(6.65+o()*7.5),c=Sa(a,0)+l*Math.cos(A),u=Sa(a,1)-l*Math.sin(A);for(let p=-320;p<=320;p+=5){if(Math.abs(p)<=12)continue;let g=c-Sa(a+p,0),C=u-Sa(a+p,1);if(g*g+C*C<49)return}let f=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),h=7.6+o()*10.5,d=h*((f<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:c,z:u,y:(e(c,u)??Sa(a))-.9,kind:f,height:h,width:d,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function mp(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,A=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(A),a%=1,A%=1,((1-A)*((1-a)*i[o]+a*i[o+1])+A*((1-a)*i[o+49]+a*i[o+50]))/20}}var Oh=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
`,Gh=`
vChalk=chalkPlace;
canopyUV=roadPlace*vec2(1./${$i}.,1./640.)+vec2(.5,0.);
`,kh=fp+`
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
`;async function Ip(){try{let i=await fetch("canopy.bin");if(!i.ok)throw Error("Missing shade data");let t=i.body.pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer()),n=ws*bs*Ph/8;if(e.length<=n||(e.length-n)%2403!==0)throw Error("Incomplete shade data");return{bits:e.subarray(0,n),ground:e.subarray(n)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function Cp(i,t){let e=t>=4*bs?1:2,n=ws*bs/e,s=new Uint8Array(n*4),r=new Ue(s,ws,bs*4/e,Je);r.wrapT=Ke,r.generateMipmaps=!0,r.magFilter=he,r.minFilter=Pe,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(A,l){if(!i||Math.abs(l)>=$i/2||A<1||A>=65e3)return 0;let c=Math.floor((l/$i+.5)*ws),u=Math.floor(A*bs/160),f=0;for(let h=-4;h<=4;h+=2){let d=(u+h)*ws+c;f+=i[d>>3]>>(d&7)&1}return f*.2*Math.min(1,$i/2-Math.abs(l))},update(A){if(!(!i||A===a)){a=A;for(let l=A-1;l<=A+2;l++){let c=l&3;if(o[c]===l)continue;o[c]=l;let u=c*n;if(l<0||l>=Ph)s.fill(0,u,u+n);else for(let f=0;f<bs;f+=e){let h=(l*bs+f)*ws/8;for(let d=0;d<ws/8;d++){let m=i[h++];for(let p=0;p<8;p++)s[u++]=(m>>p&1)*255}}r.needsUpdate=!0}}}}}var zh=le.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function xp(i,t){i.uniforms.chalkMap=_o,i.uniforms.forestShade={value:t},i.vertexShader=Oh+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Gh),i.fragmentShader=kh+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+zh)}import{at as yo,direction as Iy,roadSlope as Cy}from"./race.js";function xy(i,t=new se){let e=Iy(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=Eo;return t.set(n,-s,r,yo(i,0),0,Cy(i),o,yo(i),-s,-n,a,yo(i,1),0,0,0,1).invert()}function _p(i,t){let e=new se,n=new F,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(l,c){if(xy(l,e),r.leafCentre.value=l,r.leafStrength.value=c?.31:.89,!t)for(let u=0;u<9;u++){let f=(u-4)*4,h=l+f;if(h<0||h>65e3){s[u*2]=s[u*2+1]=0;continue}n.set(yo(h,0),yo(h),yo(h,1)).applyMatrix4(e),s[u*2]=n.x,s[u*2+1]=n.y-f}}let a=new WeakSet;function A(l){if(a.has(l)||!l||!(l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial))return;a.add(l);let c=l.onBeforeCompile,u=l.customProgramCacheKey();l.customProgramCacheKey=()=>u+(t?"-leaf-fast":"-leaf"),l.onBeforeCompile=function(f,h){c.call(this,f,h),Object.assign(f.uniforms,r),f.vertexShader=`
        uniform mat4 leafProjection;
        uniform float leafCentre;
        varying vec3 leafCoords;
        ${t?"":"uniform vec2 leafOffsets[9];"}
      `+f.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vec3 leafWorld=mvPosition.xyz*mat3(viewMatrix)+cameraPosition;
        vec2 roadXY=(leafProjection*vec4(leafWorld,1.)).xy;
        ${t?"":`
          float leafIndex=clamp(4.+roadXY.y*.25,0.,7.999);
          int li=int(leafIndex);
          roadXY-=mix(leafOffsets[li],leafOffsets[li+1],fract(leafIndex));
        `}
        leafCoords=vec3(.5+roadXY.x/${$i}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),f.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+f.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${zh}
      `)}}return{attach:A,update:o}}var Ep=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],wa={value:null},Mo={value:0},vo={value:1};function yp(){if(wa.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;Ep.forEach(([s,r,o,a,A],l)=>{t.save(),t.translate(256*(l%2),192*Math.floor(l/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let c=0;c<256;c+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(c,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[c,u]of[s,r].entries()){let f=Math.min(63,210/u.length);t.textAlign="center",t.fillStyle=c===0?a:A,t.font="italic 900 "+(c?83:74)+"px Arial";for(let[h,d]of[...u].entries())t.save(),t.translate(128+f*(h-(u.length-1)/2),78+c*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(d,0,0,f*.98),t.restore()}t.restore()}),wa.value=new gn(i),wa.value.colorSpace=pe}function Mp(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:A,indices:l}=i,c=new F;for(let u=t;u<e;u+=4){let f=Math.floor(u/32),h=f%2?-1:1;if(u%32!==20||!Rn(u)||u<14480||f%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(u-x)));if(d<8||[100,200,300,500].some(x=>Math.abs(x-d)<6))continue;let m=n(u),p=(f*5+Math.floor(f/5))%Ep.length,g=2.31+.14*Math.sin(f*37),C=.15*Math.sin(f*11),_=h*(s(u)+.81);for(let x of[!1,!0]){let E=r.length/3;for(let y=0;y<4;y++){let I=y%2,M=Math.floor(y/2),B=(I-.5)*(x?1.08:.043),v=x?(M-.5)*.65:-1.19+M*.93,S=B*Math.cos(C)-v*Math.sin(C);c.set(_+.84*S,g+v*Math.cos(C)+B*Math.sin(C),h*.54*S+(x?.025:0)).applyMatrix4(m),r.push(...c.toArray()),A.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,u,0,0),o.push((p%2+.017+.966*I)/2,(2-Math.floor(p/2)+.018+.964*M)/3)}l.push(E,E+1,E+2,E+2,E+1,E+3)}}}var ei={value:0},ts={value:0},Bp=new tn({side:re,vertexColors:!0});Bp.onBeforeCompile=i=>{yp(),i.uniforms.signMap=wa,i.uniforms.passing=Mo,i.uniforms.motion=vo,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=ei,i.uniforms.courseWind=ts,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var _y=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],vp=[0,1,0,2,0,3,0,0,4,2,0,5,0];function Ey(i){return _y[vp[i%vp.length]]}function Sp(i,t,e,n,s){let r=[],o=[],a=[],A=[],l=[],c=new F;for(let f=t;f<e;f+=4){let h=Math.floor(f/32);if(!Rn(f)||f%32!==4*((h*7+3)%5))continue;let d=h%2?1:-1,m=n(f),p=d*(s(f)+.48),g=new F(p,0,0).applyMatrix4(m),C=3.61+.43*Math.sin(h*43),_=Ey(h),x=_[0],E=x?2:4,y=x?12:6,I=_[4]||[0,1/3,2/3,1];i.shape("bar",12764871,p,C/2,0,.021,C,.021);for(let M=0;M<3;M++){let B=new xt(_[1+M]);for(let v=0;v<=y;v++)for(let S=0;S<=E;S++){let b=x?v/y:(M+v/y)/3,R=x?I[M]+(I[M+1]-I[M])*S/E:S/E,Q=r.length/3;c.set(p+d*b*1.47,C-.04-.96*R-.25*b*b,.36*b+.09*Math.sin(9*b)*b).applyMatrix4(m),r.push(c.x,c.y,c.z),o.push(b,R),a.push(d,h%19,g.x,g.z),A.push(B.r,B.g,B.b),v&&S&&l.push(Q-E-2,Q-1,Q,Q-E-2,Q,Q-E-1)}}}if(Mp({pos:r,uv:o,wind:a,colors:A,indices:l},t,e,n,s),!r.length)return;let u=new Lt;for(let[f,h,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",A,3]])u.setAttribute(f,new gt(h,d));u.setIndex(l),i.add(new Jt(u,Bp))}var wp=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function bp(i){Object.assign(i.uniforms,{raceStation:Mo,cheersEnabled:vo,cheerTime:ei}),i.vertexShader=`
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
  `)}function Rp(i){i.vertexColors=!0,i.onBeforeCompile=bp,i.map.anisotropy=4;let t=new Jr({depthPacking:sh,map:i.map,alphaTest:i.alphaTest,side:re});return t.onBeforeCompile=bp,t}var Vn=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function Dp(i,t,e,n,s){let r=[],o=[],a=[],A=[],l=[],c=[],u=new F;function f(d,m,p,g,C,_){let x=r.length/3,E=wp[i],y=new xt(16774893),I=E.length;for(let M=0;M<=2*I;M++){let B=M>>1,v=!(M%2),S=v?B===0?0:B===I?1:(E[B-1]+E[B])/2:E[B],b=d+8*(g?1-S:S),R=_*31+B,Q=v?R-1:R,N=(Vn(R)+Vn(Q))*.5,G=C?.022:.057,P=C?-.095:.28+p*.66,W=(p?.24:0)+.1*N,U=n(b),V=s(b)+P,J=6.28*Vn(R+152);for(let X of[0,.37,1]){let at=G*(v?.38:-(.52+N*.48)),H=m*at*(X===0?.45:1);l.push(U.elements[0]*H,U.elements[2]*H),u.set(m*V,0,0).applyMatrix4(U),r.push(u.x,u.y+.68+W+2.12*X,u.z),a.push(S,X);let L=(p?.63:.96)*(v?.91:1)*(X===0?.43:1)*(.88+.16*Vn(R+89));o.push(y.r*L,y.g*L,y.b*L),A.push(b,J,X===0?0:X===1?1.27:.75,6.28*Vn(Q+152))}}c.push({first:x,s:d,columns:2*I})}function h(){if(!c.length)return;let d=new Lt;for(let[C,_,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",A,4],["relief",l,2]])d.setAttribute(C,new gt(_,x));let m=new Yt(new Uint16Array(c.length*2*wp[i].length*12),1).setUsage(He);d.setIndex(m);let p=new Jt(d,t);p.customDepthMaterial=e,p.frustumCulled=!0;let g;return p.updateCrowd=C=>{let _=Math.floor(C/8);if(g===_)return;if(g!==void 0&&!c.some(({s:y})=>Math.abs(y/8-g)<=5!=Math.abs(y/8-_)<=5)){g=_;return}g=_;let x=0,E=m.array;for(let{first:y,s:I,columns:M}of c){let B=Math.abs(I/8-_)<=5,v=B?M:8;for(let S=0;S<v;S++){let b=y+3*Math.round(S*M/v),R=y+3*Math.round((S+1)*M/v),Q=B?1:2;for(let N=0;N<2;N+=Q)E[x++]=b+N,E[x++]=R+N,E[x++]=R+N+Q,E[x++]=b+N,E[x++]=R+N+Q,E[x++]=b+N+Q}}d.setDrawRange(0,x),m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0},p}return{add:f,finish:h}}var Tp=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function Qp(i,t,e){let n=[],s=[],r=[],o=[],a=[],A=[],l=[],c=new F;function u(h,d){let m=h/8+d*113,p=A.length,g=3+Math.floor(Vn(m)*3),C=Tp.map((x,E)=>E);for(let x=C.length-1;x>0;x--){let E=Math.floor(Vn(h*3+x)*(x+1));[C[x],C[E]]=[C[E],C[x]]}let _=.65+Vn(m+159)*1.3;for(let x=0;x<g;x++){let E=C[(d<0?0:6)+x],[y,I,M,B]=Tp[E],v=m*29+x,S=h+_+x*.78+(x>=2?1.32:0)+.11*Vn(v),b=t(S),R=e(S),Q=.89+.17*Vn(v+99),N=Q*(I-y)/(B-M),G=.42+.21*Vn(v+9),P=6.28*Vn(v+88),W=d<0,U=n.length/3;for(let V=0;V<3;V++){let J=V*.5,X=(J-.5)*N;for(let at=0;at<3;at++){let H=at*.5,L=.07+d*X*G+(V===1?-.046:.042)-.037*H;c.set(d*(R+L),0,d*X*Math.sqrt(1-G*G)).applyMatrix4(b),n.push(c.x,c.y+.84+Q*H,c.z),s.push((y+(I-y)*(W?1-J:J))/1254,1-(B-(B-M)*H)/1254);let z=[.35,.92,1.03][at]*(V===1?1:.85)*(.86+.14*Vn(v+75));r.push(z,z*.96,z*.91),o.push(0,0);let Z=[1,7,8].includes(E);if(a.push(S,P,H*(Z?.23:1.05),P+.4),V&&at){let Y=U+3*V+at;A.push(Y-4,Y-1,Y,Y-4,Y,Y-3)}}}}l.push({s:h,first:p,end:A.length})}function f(){if(!l.length)return;let h=new Lt;for(let[p,g,C]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])h.setAttribute(p,new gt(g,C));h.setIndex(A);let d=new Jt(h,i);d.customDepthMaterial=i.userData.cheerDepth;let m;return d.updateCrowd=p=>{let g=Math.floor(p/8)*8;if(m===g)return;m=g;let C=h.index.count,_=0;for(let x of l)Math.abs(x.s-g)<=64&&(C=Math.min(C,x.first),_=x.end);d.visible=_>C,h.setDrawRange(C,Math.max(0,_-C))},d}return{add:u,finish:f}}var yy=[1,2,3,4,5,5],Fp=yy.flatMap((i,t)=>Array.from({length:i},(e,n)=>{let s=t===3&&n===3?1:t===3&&n===1?3:n;return{s:(3-t)*2.8+.27-n*.09,x:(s-(i-1)/2)*(i<4?1.65:1.14)}}));function Lp(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],A=[],l=[],c=(x,E,y)=>new F(x,E,y),u=(x,E,y)=>c(Math.cos(x)*E,y,Math.sin(x)*E);function f(x,E,y,I,M=1){o.push(x.x,x.y,x.z),A.push(E,1-y),a.push(I,I*M,I*(M===1?1.04:.85))}let h=n?.75:.5;function d(x,E,y,I,M){let B=E.clone().sub(x).normalize(),v=B.clone().cross(c(0,0,1)).normalize(),S=B.clone().cross(v);for(let b=0;b<=M;b++){let R=b/M*2*Math.PI,Q=v.clone().multiplyScalar(Math.cos(R)).addScaledVector(S,Math.sin(R)),N=(n?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),G=h+.011+.228*b/M,P=o.length/3;f(x.clone().addScaledVector(Q,y),G,.99,N*.71),f(E.clone().addScaledVector(Q,I),G,.52,N),b&&l.push(P-2,P,P-1,P,P+1,P-1)}}let m=c(0,-.015,0),p=c(e?.012:.048,e?.975:.83,e?0:.014);d(m,p,n?.017:.024,.004,t?5:8);function g(x,E,y,I,M,B,v){let S=E.clone().sub(x).normalize(),b=u(I+Math.PI*.5,y,0).applyAxisAngle(S,M),R=B%2*.5+.008,Q=R+.484,N=B===2?.508:.008,G=N+.484,P=o.length/3,W=r()>.5;for(let[U,V,J,X]of[[x,-1,G,.56],[x,1,G,.64],[E,-1,N,1],[E,1,N,1.14]])f(U.clone().addScaledVector(b,V),W===(V===1)?R:Q,J,v*X,e?1.04:.98);l.push(P,P+1,P+2,P+2,P+1,P+3)}let C=e?t?36:55:t?30:46;for(let x=0;x<C;x++){let E=(x+r()*.77)/C,y=x*2.39996+r()*.52,I=e?(i===0?.135:.265)+E*(i===0?.82:.69):.23+E*.55,M=m.clone().lerp(p,I/p.y),B=(.8+.29*r())*(e?.5*(1-.91*E):.54*Math.sqrt(1-(E-.34)**2*1.7)),v=e?.015+.08*r()+.07*E:.055+.2*r()+.064*E,S=M.clone().add(u(y,B,Math.min(1.014-I,v))),b=M.distanceTo(S),R=1+.23*Math.sin(x*7.82+i),Q=(e?.43:.39)*b*(t?1.18:1)*R,N=e?0:n?1:2,G=(e?1.52:1.12)*(.58+.6*E)*(.84+r()*.4);x%(t?5:3)===0&&d(M,M.clone().lerp(S,.67),e?.006:.011,.002,t?3:4);let P=(r()-.5)*1.45;g(M,S,Q,y,P,N,G),(!t||x%3!==0)&&g(M,S,Q*.9,y,P+1.44,N,G*.9)}let _=new Lt;for(let[x,E,y]of[["position",o,3],["uv",A,2],["color",a,3]])_.setAttribute(x,new gt(E,y));return _.setIndex(l),_.computeVertexNormals(),_.computeBoundingSphere(),_}function Np(i,t){let e=new tn({map:i,vertexColors:!0,side:re,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=ei,n.uniforms.crosswind=ts,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function Up(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function Pp(){let e=new Float32Array(131072);function n(o,a,A,l,c,u,f){let h=Math.abs(A);for(let d=0;d<=h;d++){let m=d/h,p=o+Math.sign(A)*d,g=a+l*m+c*4*m*(1-m),C=u*(1-.53*m),_=f*Math.sin(Math.PI*m)**.7;for(let x=Math.max(0,Math.floor(g-C*3));x<=Math.min(255,g+C*3);x++){let E=(x-g)/C;e[x*512+p]+=_*(1-1.65*E*E)*Math.exp(-E*E)}}}for(let o of[-1,1]){let a=256+o*111;for(let[A,l,c,u,f,h]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,A+o*3,-o*l,c+o*6,u,f,h)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),A=(e[o+512]||0)-(e[o-512]||0),l=127/Math.hypot(2,a,A);s[o*4]=128+a*l,s[o*4+1]=128+A*l,s[o*4+2]=128+2*l,s[o*4+3]=255}let r=new Ue(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Pe,r.magFilter=he,r.needsUpdate=!0,r}function Op(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let l of[64,192])e.save(),e.translate(l,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let l of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,l),e.lineTo(256,l),e.stroke(),e.fillStyle="#ffffff69";for(let c=0;c<256;c+=4)e.fillRect(c,l+1,2,1)}for(let l=0;l<256;l+=5)e.fillStyle="#ffffff0d",e.fillRect(l,0,1,128);let A=e.createLinearGradient(0,0,0,128);A.addColorStop(0,"#080d2544"),A.addColorStop(.17,"#00000000"),A.addColorStop(.48,"#ffffff14"),A.addColorStop(.8,"#11132516"),A.addColorStop(1,"#11132565"),e.fillStyle=A,e.fillRect(0,0,256,128),e.restore()}),t}var My=new F(0,-1,0),vy=new Me(1,0,0,0);function Gp(i,t){return i.setFromUnitVectors(My,t).multiply(vy)}function zp(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let A=0;A<256;A++)for(let l=0;l<512;l++){let c=(A*512+l)*4;o=Math.imul(o,1664525)+1013904223|0;let u=((o>>>24)-128)/128,f=(r[c+1]-128)*.88+(r[c]-128)*.25-(255-r[c+2])*.55,d=Math.abs(l-256)>94&&Math.abs(l-256)<157&&(l+(A>>1&1))%3===0&&A%2===0,m=f+u*10+((l+A)%3===0?5:-2)-(d?35:0);s[c]=m>0?255:10,s[c+1]=m>0?253:16,s[c+2]=m>0?242:34,s[c+3]=Math.min(88,Math.abs(m))}e.putImageData(n,0,0);function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let A of[-1,1])e.beginPath(),e.moveTo(256+A*34,0),e.quadraticCurveTo(256+A*52,50,256+A*106,72),e.lineTo(256+A*106,255),a();for(let A of[151,221,291])e.beginPath(),e.moveTo(A,169),e.quadraticCurveTo(A+35,176,A+70,169),a();for(let A of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(A,185,64,46);e.shadowBlur=0;for(let A of[12,237,251])e.beginPath(),e.moveTo(0,A),e.lineTo(512,A),a();return t}var kp=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function Hp(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(kp[t%kp.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function Vp(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function Hh(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}var Kp=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function Yp(i,t){let e=i?7:12,n=i?Kp.filter((v,S)=>![2,4,6,9,12].includes(S)):Kp,s=n.length*e,r=new Lt,[o,a,A]=["position","normal","color"].map(v=>{let S=new Yt(new Float32Array(s*t*3),3).setUsage(He);return r.setAttribute(v,S),S}),l=new Jt(r,new we({vertexColors:!0,shininess:22,specular:1446673}));l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.renderOrder=-4;let c=[];for(let v=0;v<t;v++)for(let S=1;S<n.length;S++)for(let b=0;b<e;b++){let R=v*s+S*e+b,Q=R+1-(b===e-1?e:0);c.push(R-e,R,Q,Q,Q-e,R-e)}r.setIndex(c),i||wl(l,n.length,e,[0,1,3,5,7,8,11,13,14]);let u=Array.from({length:e},(v,S)=>{let b=S*Math.PI*2/e;return[Math.sin(b),Math.cos(b)]}),f=new F,h=new F,d=new F,m=new F,p=new F,g=new F,C=new F,_=new F,x=new F,E=new F,y=new F,I=new xt,M=0;function B(v,S,b,R,Q,N){if(M===t)throw new RangeError("Arm capacity exceeded");M||l.position.setFromMatrixPosition(v);let G=M++*s;I.set(Q),f.subVectors(b,S).normalize(),h.subVectors(R,b);let P=h.length();h.normalize(),d.crossVectors(f,h);let W=Math.atan2(d.length(),f.dot(h));d.lengthSq()<1e-10&&(d.set(1,0,0),Math.abs(f.x)>.88&&d.set(0,1,0),d.addScaledVector(f,-d.dot(f))),d.normalize(),m.crossVectors(f,d);let U=Math.tan(W*.5),V=rn.clamp(.052*U,.018,.091),J=V/Math.max(U,1e-6);C.copy(b).addScaledVector(f,-V);for(let X=0;X<n.length;X++){let[at,H,L,z]=n[X],Z=W*Math.max(0,Math.min(at-1,1));p.copy(m).multiplyScalar(Math.cos(Z)).addScaledVector(f,Math.sin(Z)),at<=1?g.copy(C).addScaledVector(f,(at-1)*(.143-V)):at<2&&U<1e-6?g.copy(b).addScaledVector(f,2*(at-1.5)*V):at<2?g.copy(C).addScaledVector(p,J).addScaledVector(m,-J):g.copy(b).addScaledVector(h,V+(P-.013-V)*(at-2));for(let Y=0;Y<e;Y++){let[it,ut]=u[Y],rt=Math.max(0,-ut)*Math.max(0,1-Math.abs(at-1.5)*1.6),_t=ut<0&&at>=1&&at<=2?Math.min(J*.85,L*.001*N):L*.001*N,Ft=Math.max(0,ut)*Math.max(0,1-2*Math.abs(at-1.5));_.copy(g).addScaledVector(d,it*H*.001*N).addScaledVector(p,ut*_t+.004*Ft*Ft).applyMatrix4(v).sub(l.position);let yt=G+X*e+Y;o.setXYZ(yt,_.x,_.y,_.z);let ht=z*(1-.38*rt-.12*Math.max(0,-ut));A.setXYZ(yt,I.r*ht,I.g*ht*(1-.08*Ft),I.b*ht*(1-.1*Ft))}}for(let X=0;X<n.length;X++)for(let at=0;at<e;at++){let H=G+X*e+at;E.fromBufferAttribute(o,X===n.length-1?H:H+e).sub(_.fromBufferAttribute(o,X===0?H:H-e)),y.fromBufferAttribute(o,at===e-1?H+1-e:H+1).sub(_.fromBufferAttribute(o,at===0?H+e-1:H-1)),x.crossVectors(E,y).normalize(),a.setXYZ(H,x.x,x.y,x.z)}}return{mesh:l,add:B,reset(){M=0},finish(){r.setDrawRange(0,M*(n.length-1)*e*6);for(let v of[o,a,A])v.clearUpdateRanges(),M&&(v.addUpdateRange(0,M*s*3),v.needsUpdate=!0)}}}import{at as Vh,direction as By,roadSlope as Wp}from"./race.js";var Ze={value:0},qp={value:null};function Kh(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=Ze,r.uniforms.environmentSky=qp,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function Jp(i,t,e,n,s,r=!1,o){if(qp.value=s,Kh(i,`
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
   float lane=(canopyUV.x-.5)*${$i}.;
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
 }`,"#include <envmap_fragment>"),o){let A=i.onBeforeCompile;i.onBeforeCompile=function(l,c){A.call(this,l,c),l.uniforms.tyreMarks=o.texture,l.uniforms.trackFocus=o.focus,l.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+l.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let A of a)Kh(A,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let A of[n.leaf0,n.grove,n.crown0].filter(Boolean))Kh(A,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function Xp(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new tn({map:new gn(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function Zp(i){let t=new Yt(new Float32Array(1920),3).setUsage(He),e=new Lt;e.setAttribute("position",t);let n=new Yr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new jo(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(o,a)=>Math.abs(Math.sin(29.351*a)*2187.113)%1);return(o,a)=>{if(s.visible=o.weather>0,!s.visible)return;let A=o.weather===2;n.size=A?.038:.021,n.opacity=A?.72:.44;let l=0;for(let c of o.group){if(c.s<o.p.s-.6||c.s>o.p.s+18||c.v<1.5||c.finish)continue;let u=c.id*6;if(a&&!Number.isFinite(a[u]))continue;let f=By(c.s),h=Math.cos(f),d=Math.sin(f),m=a?a[u]:Vh(c.s,0)+c.x*h+.51*d,p=a?a[u+1]:Vh(c.s)-.51*Wp(c.s),g=a?a[u+2]:Vh(c.s,1)-c.x*d+.51*h,C=a?a[u+3]:d,_=a?a[u+4]:-Wp(c.s),x=a?a[u+5]:h,E=Math.min(c.id?25:100,Math.floor(c.v*(c.id?2.6:10)),640-l);for(let y=0;y<E;y++){let I=(y*7+c.id*29)%1020,M=(o.time*3+r[I])%1/3,B=.04+M*(1.35+Math.min(c.v,18)*.34)*r[I+1],v=M*(r[I+2]-.5)*1.95,S=M*(1.7+r[I+3]*1.9-4.905*M);t.setXYZ(l++,m+h*v+C*B,p+S+_*B,g-d*v+x*B)}}e.setDrawRange(0,l),t.needsUpdate=!0}}function Sy(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}function jp(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new wt},speed:{value:0},flow:{value:new F},weather:Ze},s=new Le({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
 vec3 glare(vec2 uv){vec3 v=texture2D(frame,uv).rgb;return max(v-.77,0.);}
 void main(){
 vec2 r=st-vec2(.5,.54);
 vec3 c=texture2D(frame,st).rgb;
 float outer=smoothstep(.2,.6,length(r))*smoothstep(.1,.34,abs(r.x));
 vec2 offset=outer*speed*clamp(flow.xy+r*flow.z,vec2(-.55),vec2(.55))*.016;
 if(length(offset)>.00015){
  c=(c*2.+texture2D(frame,st+offset).rgb+texture2D(frame,st-offset).rgb+texture2D(frame,st+offset*2.).rgb+texture2D(frame,st-offset*2.).rgb)/6.;
 }
 vec2 d=texel*3.;
 c+=.16*(glare(st+d)+glare(st-d)+glare(st+vec2(-d.x,d.y))+glare(st+vec2(d.x,-d.y)));
 c=(c-.43)*1.057+.43;
 c+=vec3(-.007,.007,.021)*(1.-c)+vec3(.024,.003,-.024)*c*float(weather<.5);
 c*=1.-.22*dot(r,r);
 gl_FragColor=vec4(c,1.);
 }`}),r=new Jt(new vn(2,2),s),o=new Yi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(A,l,c,u,f)=>{Sy(n.flow.value,l,c,u,f);let{width:h,height:d}=i.domElement;(!e||e.image.width!==h||e.image.height!==d)&&(e?.dispose(),e=n.frame.value=new $o(h,d),e.magFilter=e.minFilter=he,n.texel.value.set(1/h,1/d)),n.speed.value=a.matches?0:A,i.copyFramebufferToTexture(e),i.render(r,o)}}var $p=i=>i?14:32,wy=i=>i?12:20;function t0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function e0(i,t){let e=new Uint8Array(160),n=$p(t),s;function r(a,A){e[a-i+(A>0?1:0)]=1}function o(a,A,l,c,u){let f=a>0?1:0;for(let h=i;h<i+160;h+=2){let d=h-i+f;if(!e[d])continue;let m=(h-A)/2*l;if((m+l+3)*3>=c.length)continue;s??=new Float32Array(160*n*8);let p=t0(Math.imul(h+f+43,1655298541)),g=.5+.5*Math.sin(h*.52+a*1.8);for(let C=0;C<n;C++){let _=p()<.48?0:p()<.7?1:2,x=_?p():.43+.57*p(),E=p(),y=m+_,I=y+(x>E?1:l),M=y+l+1,B=1-Math.max(x,E),v=Math.abs(x-E),S=Math.min(x,E),b=(d*n+C)*8;for(let N=0;N<3;N++)s[b+N]=c[3*y+N]*B+c[3*I+N]*v+c[3*M+N]*S;let R=(_===0?.085+.065*x:.16+.12*g)*(.56+p()*.96),Q=p()*Math.PI*2;s[b+3]=R,s[b+4]=Math.cos(Q),s[b+5]=Math.sin(Q),s[b+6]=(u[y*3+1]*B+u[I*3+1]*v+u[M*3+1]*S)*(.76+.48*p()),s[b+7]=p()*.55+.26*g}}}return{allow:r,scatter:o,get rows(){return s}}}function n0(i){let t=new Wi,e=t0(20975),n=[],s=[],r=[],o=i?7:13;for(let m=0;m<o;m++){let B=function(v,S){let b=_+(.1*v+.9*v*v)*E;for(let R of[-1,1])n.push(g*b-C*R*S,x*v,C*b+g*R*S),s.push(v,M*(R<0?.92:1.08))},p=m*2.39996,g=Math.cos(p),C=Math.sin(p),_=.49*Math.sqrt(e()),x=.54+.64*e(),E=.14+.39*e(),y=(i?.047:.035)*(.72+.55*e()),I=n.length/3,M=.69+.48*e();B(0,y),B(.55,y*.65),n.push(g*(_+E),x,C*(_+E)),s.push(1,M),r.push(I,I+1,I+2,I+2,I+1,I+3,I+2,I+3,I+4)}t.setIndex(r),t.setAttribute("position",new gt(n,3)),t.setAttribute("leaf",new gt(s,2));let a=wy(i),A=2*$p(i)*8,l=new qi(new Float32Array(A*(a/2+6)),8);l.setUsage(He),t.setAttribute("root",new Mn(l,4,0)),t.setAttribute("aspect",new Mn(l,4,4));let c=new Le({uniforms:{weather:Ze,clock:ei,wind:ts},side:re,vertexShader:`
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
     }`}),u=new Jt(t,c);u.frustumCulled=!1;let f=-1,h;function d(m,p,g){let C=Math.floor(p/2);if(C===f&&h===g)return;f=C,h=g;let _=C-(g?a/2:5),x=C+(g?5:a/2),E=0;for(let y=Math.max(0,_);y<=x;y++){let I=Math.floor(y/80),M=m.get(I)?.grassRows,B=y%80*A;if(M){for(let v=B;v<B+A;v+=8)if(M[v+3])for(let S=0;S<8;S++)l.array[E++]=M[v+S]}}u.visible=E>0,t.instanceCount=E/8,E&&(l.clearUpdateRanges(),l.addUpdateRange(0,E),l.needsUpdate=!0)}return{mesh:u,update:d}}function i0(i,t,e,n,s){return i.get(t)?.roadY(e,n,s)??i.get(t-1)?.roadY(e,n,s)??i.get(t+1)?.roadY(e,n,s)??i.get(t)?.roadY(e-8,n,s)??i.get(t)?.roadY(e+8,n,s)}function s0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=2*Math.floor(t/2),{x:r,z:o}=i.position,a=Math.sin(i.rotation.y),A=Math.cos(i.rotation.y),l=i.rotation.x;for(let c=0;c<5;c++){let u=.51*Math.cos(l),f=u*a,h=u*A,d=i0(e,n,s,r-f,o-h),m=i0(e,n,s,r+f,o+h);if(d==null||m==null)return;let p=Math.atan2(d-m,2*u);if(i.position.y=.5*(d+m),i.rotation.x=p,Math.abs(p-l)<5e-4)return;l=p}}function Yh(i,t,e){let n=t*3;function s(r,o,a,A,l){let c=A-i[r],u=l-i[r+2],f=i[o]-i[r],h=i[o+2]-i[r+2],d=i[a]-i[r],m=i[a+2]-i[r+2],p=f*m-h*d;if(Math.abs(p)<1e-8)return;let g=(c*m-u*d)/p,C=(f*u-h*c)/p;if(g>=-1e-6&&C>=-1e-6&&g+C<=1.000001)return i[r+1]+g*(i[o+1]-i[r+1])+C*(i[a+1]-i[r+1])}return(r,o,a)=>{let A=(r-e)/2;for(let l=Math.max(0,A-2);l<=A+1&&(l+1)*n<i.length;l++)for(let c=0;c<t-1;c++){let u=l*n+3*c,f=u+n,h=s(u,f,f+3,o,a)??s(u,f+3,u+3,o,a);if(h!==void 0)return h}}}import{road as CM}from"./race.js";function r0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let A=0;A<o.length;A+=3){let l=o[A],c=o[A+1],u=o[A+2],f=l%t,h=Math.floor(l/t),d=c%t,m=Math.floor(c/t),p=u%t,g=Math.floor(u/t),C=(m-h)*(p-f)-(d-f)*(g-h);if(C===1)continue;let _=Math.min(f,d,p),x=Math.max(f,d,p),E=Math.min(h,m,g),y=Math.max(h,m,g);for(let I=E;I<=y;I++)for(let M=_;M<=x;M++){let B=(I-h)*(p-f)-(M-f)*(g-h),v=(m-h)*(M-f)-(d-f)*(I-h);if(B<0||v<0||B+v>C)continue;let S=I*t+M,b=i[l]+(B*(i[c]-i[l])+v*(i[u]-i[l]))/C;s[2*S+a]=Math.round((b-i[S])*16)}}}return e&&(r(e,0),r(n,1)),s}var Wh=2310,qh=5500,Jh=3850;function Xh(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?Jh:Wh}.,d);
  float farWeight=smoothstep(4640.,${qh}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var o0=Xh(!1);function a0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let A=o-1;A<=o+1;A++)e.add(n(a,A))}return(s,r)=>e.has(n(s,r))}function c0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let A=t[a],l=t[a+1],c=t[a+2],u=Math.min(A%e,l%e,c%e),f=Math.floor(Math.min(A,l,c)/e);if(Math.max(A%e,l%e,c%e)-u!==1||Math.floor(Math.max(A,l,c)/e)-f!==1||!(u+f&1)||!r(u+n,f+s))continue;let h=u+f*e,d=o[h];d===-1?o[h]=a:(t[d]=h,t[d+1]=h+e,t[d+2]=h+e+1,t[a]=h,t[a+1]=h+e+1,t[a+2]=h+1)}for(let a=0;a<e-1;a++)for(let A=0;A<e-1;A++){if(!(A+a&1)||r(n+A,s+a))continue;let l=6*(a*(e-1)+A),c=a*e+A;i[l+2]=c+1,i[l+3]=c+e}}var Ar=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,A=0,l=0,c=0;for(s&1?a=A=l=e:r=o=c=e;(s>>=1)>1;){let f=r+a>>1,h=o+A>>1;s&1?(a=r,A=o,r=l,o=c):(r=a,o=A,a=l,A=c),l=f,c=h}let u=n*4;this.coords[u+0]=r,this.coords[u+1]=o,this.coords[u+2]=a,this.coords[u+3]=A}}createTile(t){return new Zh(t,this)}},Zh=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let A=a*4,l=n[A+0],c=n[A+1],u=n[A+2],f=n[A+3],h=l+u>>1,d=c+f>>1,m=h+d-c,p=d+l-h,g=(r[c*s+l]+r[f*s+u])/2,C=d*s+h,_=Math.abs(g-r[C]);if(o[C]=Math.max(o[C],_),a<e){let x=(c+p>>1)*s+(l+m>>1),E=(f+p>>1)*s+(u+m>>1);o[C]=Math.max(o[C],o[x],o[E])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function A(h,d,m,p,g,C){let _=h+m>>1,x=d+p>>1;Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+_]>t?(A(g,C,h,d,_,x),A(m,p,g,C,_,x)):(n[d*e+h]=n[d*e+h]||++r,n[p*e+m]=n[p*e+m]||++r,n[C*e+g]=n[C*e+g]||++r,o++)}A(0,0,a,a,a,0),A(a,a,0,0,0,a);let l=new Uint16Array(r*2),c=new Uint32Array(o*3),u=0;function f(h,d,m,p,g,C){let _=h+m>>1,x=d+p>>1;if(Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+_]>t)f(g,C,h,d,_,x),f(m,p,g,C,_,x);else{let E=n[d*e+h]-1,y=n[p*e+m]-1,I=n[C*e+g]-1;l[2*E]=h,l[2*E+1]=d,l[2*y]=m,l[2*y+1]=p,l[2*I]=g,l[2*I+1]=C,c[u++]=E,c[u++]=y,c[u++]=I}}return f(0,0,a,a,a,0),f(a,a,0,0,0,a),{vertices:l,triangles:c}}};var jh=new Map;function l0(i,t,e=t===65?55:90){jh.has(t)||jh.set(t,new Ar(t));let n=jh.get(t).createTile(i);$h(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=c=>s[c*2]+t*s[c*2+1];function A(c,u){return c<t&&u<t||c>=t*(t-1)&&u>=t*(t-1)?Math.abs(c-u):c%t===u%t&&(c%t===0||c%t===t-1)?Math.abs(c-u)/t:0}function l(c,u,f){if(A(c,u)>1){let h=(c+u)/2;l(c,h,f),l(h,u,f)}else A(u,f)>1?l(u,f,c):A(f,c)>1?l(f,c,u):o.push(c,u,f)}for(let c=0;c<r.length;c+=3)l(a(r[c]),a(r[c+1]),a(r[c+2]));return new Uint16Array(o)}function $h(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let A=1;A<e.length;A++)e[A]>e[s]&&(s=A);let r=-1,o=t*.6,a=n===65?4:2;for(let A=a;A<n-a;A++)for(let l=a;l<n-a;l++){let c=A*n+l,u=e[c];if(u<1500||u<e[c+1]||u<=e[c-1]||u<e[c+n]||u<=e[c-n])continue;let f=u-Math.max(e[c-a],e[c+a],e[c-n*a],e[c+n*a]);f>o&&(o=f,r=c)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}var Bo={value:null};async function A0(){if(Bo.value)return;let i;try{let n=(await fetch("pavement.pack")).body.pipeThrough(new DecompressionStream("gzip"));if(i=new Uint8Array(await new Response(n).arrayBuffer()),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Ue(i,i.length===2?1:256,i.length===2?1:2048,hn);t.wrapS=t.wrapT=Ke,t.magFilter=he,t.minFilter=Pe,t.generateMipmaps=!0,t.needsUpdate=!0,Bo.value=t}var h0=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function Ql(i,t,e){return`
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
  `}import{places as by,at as Ts,direction as Ty,section as Ry,verge as tu,shoulder as u0}from"./race.js";var Fl=new Map;for(let i of Object.values(by.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),A={x:t,z:e,w:n/2,d:s/2,c:o,s:a},l=Math.abs(o)*n/2+Math.abs(a)*s/2+7,c=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let u=Math.floor((t-l)/32);u<=Math.floor((t+l)/32);u++)for(let f=Math.floor((e-c)/32);f<=Math.floor((e+c)/32);f++){let h=u*65536+f;Fl.has(h)||Fl.set(h,[]),Fl.get(h).push(A)}}function f0(i,t,e){let n=Fl.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),A=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+A*A<(e+.8)**2)return!1}return!0}var ba=new Map;for(let i=0;i<=65e3;i+=4){let t=Ts(i,0),e=Ts(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);ba.has(n)||ba.set(n,[]),ba.get(n).push(t,e,i)}function eu(i,t,e){if(!f0(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=ba.get(r*65536+o);if(a)for(let A=0;A<a.length;A+=3){let l=i-a[A],c=t-a[A+1];if(l*l+c*c<(7+e)**2)return!1}}return!0}function d0(i){let t=i.elements,e=t[12],n=t[14];if(!f0(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let A=ba.get(o*65536+a);if(A)for(let l=0;l<A.length;l+=3){let c=e-A[l],u=n-A[l+1];if(!(c*c+u*u>225))for(let f=A[l+2];f<A[l+2]+4&&f<65e3;f+=2){let h=e-Ts(f+2,0),d=n-Ts(f+2,1),m=c-h,p=u-d,g=Math.min(1,Math.max(0,(c*m+u*p)/Math.max(1e-9,m*m+p*p))),C=c-g*m,_=u-g*p,x=Math.hypot(C,_),E=Math.abs(C*t[0]+_*t[2])+Math.abs(C*t[4]+_*t[6])+Math.abs(C*t[8]+_*t[10]);if(x*x<=E+x*(Math.max(u0(f),u0(f+2))+.05))return!1;c=h,u=d}}}return!0}function p0(i,t,e,n){if(!(Ts(i)<1280))for(let s=i;s<Math.min(65e3,i+160);s+=8){let r=Ry(s);if(tu[r+5]!==1)for(let o of[-1,1]){let a=r+(o>0?2:0);if(tu[a]>=2||tu[a+1]<15)continue;let A=Math.imul(s+o,2654435761)>>>0,l=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;if(l()>.61+.24*Math.sin(s*.073))continue;let c=Ty(s),u=Math.cos(c),f=Math.sin(c),h=12+l()*22,d=.56+l()**2*1.7,m=c+.25+l()*.42;for(let p=0;p<(e?4:7);p++){let g=p===0?d:d*(.12+.66*l()**2),C=o*(h-(p===0?0:l()*6)),_=p===0?0:(l()-.5)*11,x=Ts(s,0)+u*C+f*_,E=Ts(s,1)-f*C+u*_,y=t(x,E);if(y==null||y<Ts(s)-.5||!eu(x,E,2.3*g))continue;let I=g*(.47+.55*l());n(x,y-I*.24,E,g*.81,I,g*(1.06+.49*l()),(l()-.5)*.52,m+l()*.41,o*(.1+.44*l()),l()>.5?14806001:12962754)}}}}var Ll=`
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
`;function g0(i,t,e,n,s){let r=192/(n-1);function o(a,A){let l=t*192+a*r,c=e*192+A*r,u=s(l-r,c),f=s(l+r,c),h=s(l,c-r),d=s(l,c+r),m=u==null||f==null?0:u-f,p=h==null||d==null?0:h-d,g=1/Math.hypot(m,2*r,p);i.setXYZ(A*n+a,m*g,2*r*g,p*g)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Nl=`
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
}`;function nu(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}function m0(i,t,e,n){let s=n?1:0;for(let r=s+1;r<i.length;r++){let o=i[r],a=o===t?-1/0:e*(o.s-t.s),A=r;for(;A>s&&i[A-1]!==t&&e*(i[A-1].s-t.s)>a;)i[A]=i[A-1],A--;i[A]=o}i.length>64&&(i.length=64)}function I0(i){let t=i.count,e=i.instanceMatrix.array.slice(0,t*16),n=i.instanceColor.array.slice(0,t*3),s=i.geometry;s.boundingSphere||s.computeBoundingSphere();let r=new se,o=Array.from({length:t},(l,c)=>s.boundingSphere.clone().applyMatrix4(r.fromArray(e,c*16))),a=Int16Array.from({length:t},(l,c)=>c),A=new Int16Array(t);return nu(i),i.instanceMatrix.setUsage(He),i.instanceColor.setUsage(He),(l,c)=>{let u=0,f=t;for(let d=0;d<t;d++)c&&c.intersectsSphere(o[d])?A[u++]=d:l.intersectsSphere(o[d])&&(A[--f]=d);i.sunCount=u,i.castShadow=u>0;let h=!1;for(let d=0;d<u+t-f;d++){let m=d<u?A[d]:A[t-1-(d-u)];a[d]!==m&&(a[d]=m,h=!0,i.instanceMatrix.array.set(e.subarray(m*16,m*16+16),d*16),i.instanceColor.array.set(n.subarray(m*3,m*3+3),d*3))}if(i.count=u+t-f,h)for(let d of[i.instanceMatrix,i.instanceColor])d.clearUpdateRanges(),d.addUpdateRange(0,i.count*d.itemSize),d.needsUpdate=!0}}var ru=512,ou=16,Dy=65,Ul=5,iu=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]);function Qy(i){let t=new F(...i).normalize(),e=new F(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new se().makeBasis(e,n,t).transpose(),r=new qi(new Float32Array(Dy*64*Ul),Ul);r.setUsage(He);let o=new se,a=o.elements,A=0;function l(h,d,m){A=0;let p=ou/ru,g=C=>-p*Math.round((C.x*h+C.y*d+C.z*m)/p);s.setPosition(g(e),g(n),0)}function c(h,d,m,p,g,C,_){let x=r.array,E=A++*Ul;x[E++]=a[0]*h+a[4]*d+a[8]*m+a[12],x[E++]=a[1]*h+a[5]*d+a[9]*m+a[13],x[E++]=a[0]*p+a[4]*g+a[8]*C+a[12],x[E++]=a[1]*p+a[5]*g+a[9]*C+a[13],x[E]=_}function u(h,d,m){c(h.x,h.y,h.z,d.x,d.y,d.z,m)}function f(h,d,m){o.multiplyMatrices(s,h),cu(c,d,m)}return{field:s,reset:l,data:r,bike:f,limb:u,get count(){return A}}}function C0(i){let t=Qy(i),e=new fn(ru,ru,{format:Je,depthBuffer:!1}),n=new Hi,s=new Yi;n.background=new xt(0);let r=new Wi;r.setAttribute("position",new gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("ends",new Mn(t.data,4,0)),r.setAttribute("radius",new Mn(t.data,1,4));let o=new Le({depthWrite:!1,depthTest:!1,blending:$r,blendEquation:Zc,blendSrc:da,blendDst:da,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/ou},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Jt(r,o);a.frustumCulled=!1,n.add(a);function A(c){r.instanceCount=t.count,t.data.clearUpdateRanges(),t.count&&t.data.addUpdateRange(0,t.count*Ul),t.data.needsUpdate=!0,c.setRenderTarget(e),c.render(n,s),c.setRenderTarget(null)}function l(c){let u=c.onBeforeCompile,f=c.customProgramCacheKey();c.customProgramCacheKey=()=>f+"-peloton",c.onBeforeCompile=function(h,d){u.call(this,h,d),h.uniforms.riderMap={value:e.texture},h.uniforms.sunField={value:t.field},h.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+h.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+ou+".+vec2(.5);"),h.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+h.fragmentShader}}return{batch:t,render:A,receive:l}}var au=Sl(),Fy=new F,Ly=new F;function su(i,t,e,n,s,r,o,a){let A=au.point(Fy.set(t,e,n)),l=au.point(Ly.set(s,r,o));i(A.x,A.y,A.z,l.x,l.y,l.z,a)}function cu(i,t,e){au.turn(t);for(let n of[-.51,.51])for(let s=1;s<iu.length;s++){let[r,o]=iu[s-1],[a,A]=iu[s];n<0?su(i,0,.344+r,n+o,0,.344+a,n+A,.024):i(0,.344+r,n+o,0,.344+a,n+A,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),su(i,0,.94,-.37,0,.95,-.51,.019),su(i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var Pl=10,x0=3510,Ny=new F(1,-1,1),Uy=new xt(1646634);function Py(){let i=new qi(new Float32Array(x0*Pl),Pl);i.setUsage(He);let t=new se,e=new se,n=new se,s=new xt,r=new xt,o=0,a=0,A=null,l=1;function c(m){o=0,t.copy(m.matrixWorldInverse)}function u(m,p,g,C,_){a=m,l=1-rn.smoothstep(C,9,15),s.set(p),r.set(g),A=_}function f(m,p,g,C,_,x,E,y){let I=e.elements,M=i.array,B=I[2]*m+I[6]*p+I[10]*g+I[14],v=I[2]*C+I[6]*_+I[10]*x+I[14];if(B>-.25||v>-.25||o>=x0)return;let S=o++*Pl;M[S++]=I[0]*m+I[4]*p+I[8]*g+I[12],M[S++]=I[1]*m+I[5]*p+I[9]*g+I[13],M[S++]=B,M[S++]=I[0]*C+I[4]*_+I[8]*x+I[12],M[S++]=I[1]*C+I[5]*_+I[9]*x+I[13],M[S++]=v;let b=y===!0?s:y===r?r:Uy;M[S++]=E*l,M[S++]=b.r,M[S++]=b.g,M[S]=b.b}function h(m,p,g){A?.bike(m,p,g),n.makeRotationZ(-2*a).scale(Ny),e.multiplyMatrices(t,m).multiply(n),cu(f,p,g)}function d(m,p,g,C=!1){A?.limb(m,p,g),f(m.x,m.y,m.z,p.x,p.y,p.z,g,C?r:!1)}return{reset:c,select:u,bike:h,limb:d,data:i,get count(){return o}}}function _0(i){let t=Py(),e=new Hi,n=new fn(i?320:512,i?192:320),s=new Wi;s.setAttribute("position",new gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);for(let[l,c,u]of[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]])s.setAttribute(l,new Mn(t.data,c,u));let r=new Le({vertexShader:`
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
   }`}),o=new Jt(s,r);o.frustumCulled=!1,e.add(o);function a(l,c){c.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),s.instanceCount=t.count,t.data.clearUpdateRanges(),t.count&&t.data.addUpdateRange(0,t.count*Pl),t.data.needsUpdate=!0;let u=l.getRenderTarget(),f=l.getClearAlpha();l.setRenderTarget(n),l.setClearAlpha(0),l.render(e,c),l.setRenderTarget(u),l.setClearAlpha(f)}function A(l){let c=l.onBeforeCompile;l.onBeforeCompile=function(u,f){c.call(this,u,f),u.uniforms.wetRiders={value:n.texture},u.vertexShader=`varying vec4 reflectionClip;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),u.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+u.fragmentShader}}return{batch:t,render:a,receive:A}}var E0="vec3(188.,203.,216.)/255.";function Ta(i,t,e=null,n=null){return new Le({side:re,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:Bo,chalkMap:_o,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:Ze},vertexShader:(t?Oh:"")+`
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
      ${t?Gh:""}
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
    }`,fragmentShader:(t?kh:"")+`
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
        ${t?Ql("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${E0}:vec3(.92,.91,.9),haze),1.);
    }`})}function y0(i){return new Le({uniforms:{clouds:{value:i},weather:Ze},side:en,depthWrite:!1,vertexShader:`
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
       overcast=mix(${E0},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var Ol={x:43313.4,z:16197.5,y:1607.4,r:9.8},M0;function v0(i,t,e,n,s){let{x:r,y:o,z:a,r:A}=Ol,l=s?48:80;function c(f,h){let d=[],m=[],p=[],g=[];for(let x=0;x<l;x++){let E=2*Math.PI*x/l;for(let y=0;y<f.length;y++){let[I,M,B]=f[y],v=I*Math.cos(E),S=I*Math.sin(E);if(d.push(r+v,o+M-S*.003,a+S),m.push(v/5,S/5),p.push(B,B,B),y){let b=x*f.length+y,R=(x+1)%l*f.length+y;g.push(b-1,R-1,b,R-1,R,b)}}}let C=new Lt;for(let[x,E,y]of[["position",d,3],["uv",m,2],["color",p,3]])C.setAttribute(x,new gt(E,y));C.setIndex(g),C.computeVertexNormals();let _=new Jt(C,h);_.receiveShadow=!0,i.add(_)}M0??=Ta(e.map,!1),c([[A-.45,.14,2.9],[A,.11,3.4],[A+.04,-.072,1.48],[A+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],M0),c([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[A-.4,.08,.69]],n),c([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let u=(...f)=>i.shape(...f);for(let f=0;f<13;f++){let h=f*2.4,d=1+Math.sqrt(f)*1.47,m=.9+.36*Math.cos(f*13.23);for(let p=0;p<2;p++)u("leaf"+(2+f%2),9998182,d*Math.cos(h),.86+m*.22,d*Math.sin(h),2.7,m,1,0,h+p*Math.PI*.5)}for(let f of[0,1.52,2.96,4.48])for(let h=0;h<2;h++)u("leaf3",9539432,2*Math.cos(f),2.98,2*Math.sin(f),3.8,5.7,1,0,f+h*Math.PI*.5);for(let[f,h,d,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(h,m,d),t.rotation.set(0,f,0),t.updateMatrix();for(let p of[-.88,.88])u("bar",7765119,p,.65,0,.045,1.28,.045);u("box",15066846,0,1.42,0,3.34,.87,.09),u("box",1133977,0,1.42,.053,3.26,.78,.036);for(let p=-2;p<=2;p++)for(let g of[-1,1])u("box",16184553,p*.63,1.42+g*.151,.083,.434,.137,.026,0,0,-g*.84)}}function Oy(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,A=(o.x-i)*o.t+(o.z-t)*o.c,l=e*o.c-n*o.t,c=e*o.t+n*o.c;if(Math.abs(l)<1e-8&&Math.abs(a)>o.w||Math.abs(c)<1e-8&&Math.abs(A)>o.d)continue;let u=Math.abs(l)<1e-8?-1/0:(a-Math.sign(l)*o.w)/l,f=Math.abs(c)<1e-8?-1/0:(A-Math.sign(c)*o.d)/c,h=Math.max(0,u,f);if(h>=r)continue;Math.min(Math.abs(l)<1e-8?1/0:(a+Math.sign(l)*o.w)/l,Math.abs(c)<1e-8?1/0:(A+Math.sign(c)*o.d)/c)>h&&(r=h)}return r}function B0({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(f,h,d){let m=f;for(let p=0;p<2;p++){let g=t(m);m-=(h-i(m,0))*Math.sin(g)+(d-i(m,1))*Math.cos(g)}return m}function A(f,h,d,m,p){let g=a(f,h,d);if(!n(g))return m;let C=i(g);return p-C<2.54||Math.abs(C-m)>2.35?m:Math.hypot(h-i(g,0),d-i(g,1))-e(g)<7.3?C+.075:m}function l(f,h,d,m,p,g){let C=a(f,m,p);if(!n(C)||g-i(C)<2.2||g-i(C)>4.8)return!1;let _=i(C,0)-m,x=i(C,1)-p,E=Math.hypot(_,x),y=E-e(C);return y<.45||y>7.4?!1:_*(m-h)+x*(p-d)>.64*E*Math.hypot(m-h,p-d)}let c=new Map;function u(f,h){let d=[];for(let C=f/160-1;C<=f/160+1;C++)for(let[_,x,E,,y,I,M]of s[C]??[])_<f-44||_>f+204||d.push({x,z:E,radius:Math.hypot(y,I)*.5+17,w:y/2,d:I/2,c:Math.cos(M),t:Math.sin(M)});if(!d.length)return;let m=[3,.014,.09,.235,.262],p=[3,.198,.569,.811,.597],g=14536634;for(let C of[-1,1]){let I=function(B){h([B.pt(1.68,-.43),B.pt(2.06,-.43),B.pt(2.06,B.top+.09),B.pt(1.68,B.top+.09)],g,m,[.22,.22,.74,.74])},M=function(){x&&I(x),x=null},_,x;for(let B=f;B<=f+160;B+=2){if(!n(B)){M(),_=null;continue}let v=i(B,0),S=i(B,1),b=i(B),R=e(B),Q=C*Math.cos(t(B)),N=-C*Math.sin(t(B)),G=(L,z)=>[v+Q*(R+L),b+z,S+N*(R+L)],P=Oy(v,S,Q,N,d)-R,W=L=>r(v+Q*(R+L),S+N*(R+L))??b,U=P<7.4&&W(P)<b+1.4,V=U?Math.max(1.48,P+.52):1.76,J=1-.46*o(B,C*(R+1.24)),X=W(12)-b,at=Math.min(1.96,.78+.34*Math.max(0,X));c.set(C*B,V);let H={pt:G,dist:P,approach:U,light:J,top:at,bank:X};if(_){let L=_,z=H;if(!(L.approach||z.approach)&&d.some(Y=>(Y.x-v)*Q+(Y.z-S)*N>0&&(Y.x-v)**2+(Y.z-S)**2<Y.radius*Y.radius)&&Math.min(L.dist,z.dist)>2.5&&(Math.max(L.bank,z.bank)>.12||Math.floor((B+C*4)/2)%12<9)){x||I(L),x=z;let Y=(rt,_t,Ft,yt,ht,kt,zt)=>h([L.pt(rt,_t(L)),z.pt(rt,_t(z)),z.pt(Ft,yt(z)),L.pt(Ft,yt(L))],kt,ht,zt),it=rt=>rt.top,ut=rt=>rt.top+.092;Y(1.68,()=>-.43,1.68,it,m,g,[.16,.16,z.light*.84,L.light*.84]),Y(1.68-.042,it,1.68-.042,ut,p,11839642,[.53,.53,.8,.8]),Y(1.68-.042,ut,2.06,ut,p,15655633,[L.light,z.light,z.light,L.light]),Y(2.06,ut,2.06,()=>-1.4,m,9076334,[.85,.85,.28,.28])}else M()}_=H}M()}}return{threshold:A,shopClear:l,build:u,width:(f,h)=>c.get(h*f)??(n(f)&&f>960?1.76:void 0)}}function S0(i,t,e,n){if(i?.signal===void 0||i.line[0]!==t||e!==-i.side)return 0;let s=n-i.signal;return s>=0&&s<.96?Math.sin(s*Math.PI/.48)**2:0}var w0={near:{Type:Uint16Array,stride:49,size:1564353},terrain:{Type:Int16Array,stride:1280,size:819200},relief:{Type:Uint8Array,stride:2048,size:2097152}};function Gy(i,t){let{Type:e,stride:n,size:s}=w0[i],r=new e(t);if(r.length!==s)throw Error("Incomplete survey "+i);for(let o=1;o<n;o++)r[o]+=r[o-1];r[n]+=r[n-1]+r[0];for(let o=n+1;o<r.length;o++)r[o]+=r[o-1]+r[o-n]-r[o-n-1];return t}async function Gl(i){if(typeof DecompressionStream=="function")try{let r=await fetch(i+".pack");if(!r.ok)throw Error("Survey download "+r.status);let o=r.body.pipeThrough(new DecompressionStream("gzip"));return Gy(i,await new Response(o).arrayBuffer())}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=w0[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function b0(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,A,l,c,u=1,f){e.fill(1/0),n.fill(-1);for(let h=0;h<o.length;h++){let d=o[h];if(d===a)continue;let m=s[d.id],p=u*(d.s-a.s);if(d!==A&&p>=t+m*.65)continue;let g=d.x-a.x-l*.45,C=d===A?-1/0:p+(f?f.body[d.id]:g*g*(c<1?1.3:.56))-m*.85,_=i-1;if(!(C>=e[_])){for(;_>0&&C<e[_-1];)e[_]=e[_-1],n[_]=n[_-1],_--;e[_]=C,n[_]=d.id}}s.fill(0),s[a.id]=1;for(let h=0;h<i&&n[h]>=0;h++)s[n[h]]=1;return s}}function T0(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,A){if(o<=0)return 1/0;let l=Math.abs(s),c=Math.abs(r);if(l>=o+a||c>=o+A)return 1/0;let u=Math.max(0,(l+a-o)/(2*a)),f=Math.max(0,(c+A-o)/(2*A));return 1.35*(l/o)**2+6*(u+f)}function n(s,r,o,a){let A=o.elements,l=a.elements,c=A[0]*r.x+A[4]*r.y+A[8]*r.z+A[12],u=A[1]*r.x+A[5]*r.y+A[9]*r.z+A[13],f=A[3]*r.x+A[7]*r.y+A[11]*r.z+A[15];i[s]=e(c+.34*A[4],u+.34*A[5],f+.34*A[7],.32*l[0],.54*l[5]),t[s]=e(c-.32*A[4],u-.32*A[5],f-.32*A[7],.21*l[0],.49*l[5])}return{body:i,bike:t,project:n}}function R0(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),A=t.get(o*1e3+a);if(A===void 0)return null;let l=(s-192*o)/(4*n),c=(r-192*a)/(4*n),u=A+n*(Math.floor(l)+49*Math.floor(c)),f=l%1,h=c%1;return((1-Math.max(f,h))*i[u]+Math.min(f,h)*i[u+50*n]+Math.max(0,f-h)*i[u+n]+Math.max(0,h-f)*i[u+49*n])/20}}function D0(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(A,l,c,u){let f=i.length/3,h=Math.min(A.y-.18,c-1.5);r=Math.max(r,A.y-c),i.push(A.x,A.y,A.z,A.x,h,A.z);let d=A.x/9,m=A.z/9;t.push(d,m,d,m),e.push(u[0],0,u[2],u[0],0,u[2]),s.push(1,1,1,.57,.57,.57),l||n.push(f-2,f-1,f,f,f-1,f+1)}function a(A,l){if(r<.03)return;let c=new Lt;for(let[f,h,d]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])c.setAttribute(f,new gt(h,d));c.setIndex(n);let u=new Jt(c,l);u.receiveShadow=!0,A.add(u)}return{add:o,finish:a}}async function So(i,t,e,n,s){async function r(o,a={}){let A=await fetch(o,{signal:e});if(!A.ok)throw Error("Photo "+o+" returned "+A.status);let l=await A.blob();if(e.aborted)throw e.reason;return createImageBitmap(l,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}var Q0=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var ky=new Set(Q0),Rs=768;function F0(i,t){let e={},n=Array.from({length:4},(r,o)=>({id:-1,map:e["valleyMap"+o]={value:i},rect:e["valleyRect"+o]={value:new F}}));async function s(r,o,a,A){r.controller?.abort();let l=r.map.value;if(l!==i&&(l.dispose(),l.image.close()),r.map.value=i,r.rect.value.set(0,0,0),r.id=A,A<0)return;let c=r.controller=new AbortController;try{let u=await So("valley/"+o+"-"+a+".jpg",t,c.signal,768,768);if(c.signal.aborted){u.close();return}let f=new Ye(u);f.flipY=!1,f.colorSpace=pe,f.anisotropy=t?1:4,f.needsUpdate=!0,r.map.value=f,r.rect.value.set(o*Rs,a*Rs,0)}catch(u){c.signal.aborted||console.warn("Using regional photo for block",A,u)}}return{uniforms:e,update(r,o,a){let A=Math.floor(r/Rs-.5),l=Math.floor(o/Rs-.5);for(let c=A;c<A+2;c++)for(let u=l;u<l+2;u++){let f=n[(c&1)+2*(u&1)],h=c*1e3+u,d=Math.max(0,Math.abs(r-(c+.5)*Rs)-Rs/2),m=Math.max(0,Math.abs(o-(u+.5)*Rs)-Rs/2),g=d*d+m*m<=365*365&&ky.has(h)?h:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-c)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;g!==f.id&&s(f,c,u,g);let C=f.rect.value;f.map.value!==i&&C.z<1&&(C.z=Math.min(1,C.z+a*2.5))}}}}var kl=`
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
}`;function L0(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let A=[],l=[],c=[],u=[],f=new F,h=r?6:12;for(let p=o;p<=a;p+=r?2:1){let g=e(p),_=1.1+rn.smoothstep(p,512,578)*(1-rn.smoothstep(p,757,816))*(9+1.5*Math.sin(p*.142)+.6*Math.cos(p*.61));for(let x=0;x<=h;x++){let E=x/h,y=-.76+_*E,I=p+.55*y,M=.38*Math.sin(I*1.18)+.6*Math.sin(I*.42)+.13*Math.cos(p*6.72+y*3),B=n(p)+1.82+E*E*3.6+M*(.6+E*.3)+.21*Math.sin(p*.07);f.set(B,y,0).applyMatrix4(g);let v=A.length/3;A.push(f.x,f.y,f.z),c.push((p+.26*y)/6.7,y/6);let S=(.84+.24*Math.sin(I*1.18))*(.44+.56*rn.smoothstep(y,-.45,1.1));if(u.push(S*.37,S*(.64+E*.22),S*(1.19-.34*E)),p>o&&x){let b=v-h-1;l.push(b-1,b,v,v,v-1,b-1)}}}let d=new Lt;for(let[p,g,C]of[["position",A,3],["uv",c,2],["color",u,3]])d.setAttribute(p,new gt(g,C));d.setIndex(l),d.computeVertexNormals(),s.cutting??=new De({map:s.stone.map,side:re,vertexColors:!0,flatShading:!0});let m=new Jt(d,s.cutting);m.receiveShadow=!0,m.castShadow=!r,i.add(m)}var zy=Math.PI,N0=zy*2,Ds=i=>Math.min(1,Math.max(0,i));function Hy(i,t,e){let n=.04+.22*e,s=t>1e-6?Math.sin(t)/t:1;return-Math.cos(2*(i-n)+t)*s}function Vy(i){let t=(i.watts??310)/(Math.max(50,i.rpm??80)*(N0/60));return Ds((t-30)/50)}function U0(i,t,e,n,s,r=0,o=0){let a=i.gridOrigin==null?2:Math.max(0,i.s-i.gridOrigin),A=Ds((a-.075)/(.78+i.id%6*.048)),l=1-A*A*(3-2*A),c=i.support??(i.id%3===1?-1:1),u=l*l,f=i.phase,h=(i.stand||0)*(1-e),d=h*h*(3-2*h),m=4*d*(1-d),p=d-.085*m,g=(i.drive??1)*(1-.72*e),C=g*Ds((i.watts??310)/430),_=i.barLoad??Vy(i),x=.62+.38*_,E=Math.sin(f-.14),y=d?Math.sin(f-.14-.12*d*E*E):E,I=y*(1+.18*d*_*(1-y*y)),M=-Hy(f,0,d),B=Ds((10-i.v)*.2),v=i.id?(i.id*37%23-11)/11:0,S=d*g,b=S*(i.posture||0)*(1-l),R=-.092*c*u-(.012*C+((.083+.012*v)*S+.018*b)*x)*I,Q=.075*c*u+(.54+.3*d)*R-.004*g*Math.sin(f+.21),N=-.52*R-(.013*C+.042*S)*Math.cos(f-.17),G=-(.018*C+.065*S)*Math.sin(f+.18),P=-.06,W=-Math.sin(G)*Math.cos(N),U=Math.sin(N),V=.088*Math.cos(G)*Math.cos(N),J=.088*(U*Math.cos(P)-W*Math.sin(P)),X=.088*(U*Math.sin(P)+W*Math.cos(P)),at=Ds((Math.abs(t-.4)-.1)/.3),H=at*at*(3-2*at)*(i.brakeLoad||0)*(1-d)*(1-l)*(1-e)*(1-Math.abs(r))*(1-(i.tops||0))*(1-.65*Math.abs(o)),L=H*(.052+.12*t*t),z=.046*(1-u)+d*(.05-.011*M)+.006*m-.066*u+.037*4*l*(1-l),Z=p*(.121+.012*B)+.158*l-.013*H,Y=Math.sin(s*(2.8+.01*(i.id%17))+i.id)*.006,it=-.976+L+.114*(i.tops||0)*(1-e)+.23*u-.33*t+d*(.045*B-.055)+g*(.007+.017*d)*M+Y,ut=o*(1-e)*(1-Math.abs(r))*(1-d),rt=-R*1.27-ut*(.22+i.id%5*.018),_t=-R*.8-ut*(.64+i.id%7*.024),Ft=ut*(1-g)*(.48+i.id%6*.04),yt=.21*r+g*(.017+(.055*d+.021*b)*x)*Math.sin(f+.38),ht=1.063+z,kt=.166-Z,zt=n*1.06,Kt=Math.cos(rt),Ee=Math.sin(rt),ce=Math.cos(it),xe=Math.sin(it),Ie=.47*zt,ve=Q-Ee*ce*Ie,k=ht+Kt*ce*Ie,ue=kt+xe*Ie,Xt=Math.cos(yt),Ot=-Math.sin(yt),ft=ve+(.24-.19*d)*R+.062*ut;return{rock:R,rise:L,ankleDrive:d+(1-d)*g,tension:g*(1-l)*Ds((i.watts??0)/(Math.max(50,i.rpm??80)*(55*N0/60))),heelRise:.125+.16*d+.025*v+.02*b,free:l,support:c,travel:a,hipX:V,hipY:J,hipZ:X,hipRoll:N,hipYaw:G,hipPitch:P,sway:Q,lift:z,shift:Z,pitch:it,roll:rt,twist:yt,y:ht,z:kt,torso:zt,sx:ve,sy:k,sz:ue,headX:ft,headRoll:_t,kneeOpen:Ft,rightX:Kt*Xt+Ee*xe*Ot,rightY:Ee*Xt-Kt*xe*Ot,rightZ:ce*Ot}}function lu(i,t){let e=Ds(2*t-(i>0?1:0));return e*e*(3-2*e)}function P0(i,t,e){if(e<0){let s=lu(t,-e);return i.x=t*(.208-.091*s),i.y=.958-.011*s+.043*Math.sin(Math.PI*s),i.z=-.579+.051*s,i}let n=Ds(e*2-(t>0?1:0));return n=n*n*(3-2*n),i.x=t*(.208+.034*Math.sin(Math.PI*n)),i.y=.958-.117*n,i.z=-.579-.033*n-.014*Math.sin(Math.PI*n),i}var zl=[2,.024,.512,.091,.571];function O0(i,t,e,n,s,r,o,a,A){let l=(n-e)*.864;if(l<3||r<2.75||r>4.5)return!1;let c=(e+n)/2,u=Math.min(1.45,l*.22),f=s+r*1.075,h=f-u*.31,d=h-.17;for(let C of[-.5,0,.5]){let _=c+C*l;if(!A(t(_,d),t(_,d,u)))return!1}let m=2*Math.round(l/.88)+1,p=[2314059,9318443,3231344][a],g=16775390;for(let C=0;C<m;C++){let _=c+l*(C/m-.5),x=c+l*((C+1)/m-.5),E=C%2?g:p,y=t(_,h,u),I=t(x,h,u);i([y,I,t(x,f,.025),t(_,f,.025)],zl,[.92,1,.67,.61],E);let M=t(_,d+.032,u),B=t(x,d+.032,u);i([M,B,I,y],zl,[.77,.74,.62,.64],E),o||i([B,M,t((_+x)/2,d,u)],zl,[.74,.77,.82],E)}for(let C of[c-l/2,c+l/2])i([t(C,h,.02),t(C,h,u),t(C,f,.02)],zl,[.34,.58,.68],p);return!0}var wo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],hr=2226.6;function G0(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=hr-6.3,a=hr-13.7;for(let A=0;A<wo.length;A++){let p=function(g,C,_,x,E,y=0,I=r,M=null){i([m(C,_,y),m(g,_,y),m(g,x,y),m(C,x,y)],I,M,E)},[l,c]=wo[A],[u,f]=wo[(A+1)%wo.length],h=Math.hypot(u-l,f-c),d=Math.ceil(h/2.5),m=(g,C,_)=>[l+(u-l)*g+(f-c)*_/h,C,c+(f-c)*g-(u-l)*_/h];for(let g=0;g<d;g++){let C=g/d,_=(g+1)/d;p(C,_,e,o,11577242,0,s,[.29,.29,.75,.75]),p(C,_,o,hr,7830913,0,r,[.82,.82,.55,.55]),p(C,_,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),p(C,C+.135/h,o,hr,3553603,.12),n||(p(C,_,o+2.8,o+2.92,2436409,.1),p(C,_,o+4.16,o+4.34,2698806,.1),p(C,_,o+.2,o+.48,10367537,.1))}if(p(0,1,hr-.42,hr,2369077,.19),A===0||A===6)for(let g of[.12,.57])p(g,g+.28,a-.8,o-.46,3487283,.08),p(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[A,l,c,u]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([A,l,c].map(f=>[wo[f][0],hr,wo[f][1]]),u,[0,0,4,3])}function W0(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,A=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),l=Math.round((217+A)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([l,l,l,255],4*(256*n+s))}let e=new Ue(t,256,256);return e.wrapS=e.wrapT=Ke,e.generateMipmaps=!0,e.minFilter=Pe,e.magFilter=he,e.needsUpdate=!0,new De({map:e,vertexColors:!0,side:re})}var Au=[3,.012,.03,.165,.94],hu=[3,.012,.21,.158,.42],k0=[3,.38,.63,.62,.91],z0=[0,1,2,4,5,6,7,8],H0=[16182754,14273977,14738394,16179659,13818590],V0=[4671825,3422530,5461603,4212304,6642773,9916473];function K0(){let i=[],t=[],e=[],n=[],s=new xt,r,o,a,A;function l(f,h,d){r=f,o=h,a=Math.cos(d),A=Math.sin(d)}function c(f,h,d,m){let p=i.length/3;s.set(h);let[g,C,_,x]=d;for(let E=0;E<f.length;E++){let[y,I,M]=f[E];i.push(r+a*y+A*M,I,o+a*M-A*y);let B=m?.[E]??1;t.push(s.r*B,s.g*B,s.b*B),e.push(f.length===3&&E===2?(g+_)*.5:E===1||E===2?_:g,E<2?C:x)}n.push(p,p+1,p+2),f.length===4&&n.push(p,p+2,p+3)}function u(f,h){if(!n.length)return;let d=new Lt;for(let[p,g,C]of[["position",i,3],["uv",e,2],["color",t,3]])d.setAttribute(p,new gt(g,C));d.setIndex(n),d.computeVertexNormals();let m=new Jt(d,h);m.castShadow=m.receiveShadow=!0,f.add(m)}return{origin:l,face:c,add:u}}function Y0([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*q0(i,t,e,n,s,r,o,a,A){if(!t?.length&&!a)return;let l=K0(),c=K0(),u=0;for(let[f,h,d,m,p,g,C,_]of t??[]){let X=function(at,H,L,z,Z,Y){for(let it=0;it<4;it++){let ut=(rt,_t)=>[at+L*[1,1,-1,-1][rt%4],_t,H+L*[1,-1,-1,1][rt%4]];if(V([ut(it,z),ut(it+1,z),ut(it+1,Z),ut(it,Z)],Au,null,Y?y:11373429),Y){let rt=ut(it,Z),_t=ut(it+1,Z);c.face([rt,_t,[at,Z+L*2.75,H]],4212308,[0,0,1,2])}}Y||c.face([[at-L,Z,H+L],[at+L,Z,H+L],[at+L,Z,H-L],[at-L,Z,H-L]],3157289,[0,0,.25,.25])};++u%3===0&&(yield i);let x=e(),E=e(),y=H0[Math.floor(x*H0.length)],I=V0[Math.floor(E*V0.length)],M=Math.cos(C),B=Math.sin(C),v=(at,H)=>n(h+at*M+H*B,d-at*B+H*M)??s(f),S=p/2,b=g/2,R=[v(-S,-b),v(S,-b),v(S,b),v(-S,b)],Q=v(0,0)-.14,N=Math.min(Q-10,...R)-2.8,G=Q+m,P=_?.86:Math.min(.53+.34*x,5.5/b),W=G+b*P,U=_?3:m<4.7?x<.6?3:7:z0[Math.floor(E*73+x*51)%z0.length];l.origin(h,d,C),c.origin(h,d,C);let V=(at,H,L,z=y)=>l.face(at,z,Y0(H),L);if(f===64860&&Math.abs(h-26526.97)<.1){G0(V,c,N,o);continue}for(let at=0;at<4;at++){let H=at%2?g:p,L=(it,ut,rt=0)=>{switch(at){case 0:return[it,ut,b+rt];case 1:return[S+rt,ut,-it];case 2:return[-it,ut,-b-rt];default:return[-S-rt,ut,it]}},z=(it,ut,rt,_t,Ft,yt,ht,kt)=>V([L(it,rt,kt),L(ut,rt,kt),L(ut,_t,kt),L(it,_t,kt)],Ft,yt,ht),Z=Math.max(1,Math.round(H/9.5)),Y=H/Z;for(let it=0;it<Z;it++){let ut=-H/2+it*Y,rt=ut+Y,[_t,,Ft]=L((ut+rt)*.5,0),yt=Math.min(Q,Math.max(Q-8,v(_t,Ft)-.18)),ht=a&&!_?a.threshold(f,h+_t*M+Ft*B,d-_t*B+Ft*M,yt,G):yt,kt=G-ht,zt=Math.max(1,Math.min(7,Math.round(kt/3.05))),Kt=_?3:it===0||U===5?U:(U+it*2)%9,ce=(at+it)%2?.987:.013,xe=1-ce,Ie=ft=>{let[fe,,Tt]=L(ft,0);return v(fe,Tt)},ve=Ie(ut),k=Ie(rt),ue=v(_t,Ft),Xt=ht-Math.min(ve,ue,k),Ot=Xt>.38?Math.max(N,ht-Xt-.65):ht;if(Ot>N+.001&&z(ut,rt,N,Ot,Au,[.19,.19,.48,.48],11246477),Xt>.38){let ft=Math.ceil((ht-Ot)/(o?2.6:1.6)),fe=Math.ceil(Y/(o?3.8:2.6)),Tt=(lt,D)=>.38+.49*rn.smoothstep(lt-D,-.05,.84);for(let lt=0;lt<fe;lt++){let D=ut+Y*lt/fe,w=ut+Y*(lt+1)/fe,q=Ie(D),At=Ie(w);for(let $=0;$<ft;$++){let ct=Ot+(ht-Ot)*$/ft,mt=Ot+(ht-Ot)*($+1)/ft,et=.05+.105*(($+lt)%3);z(D,w,ct,mt,[3,.012,et,.232,et+.16],[Tt(ct,q),Tt(ct,At),Tt(mt,At),Tt(mt,q)],14602947)}}!o&&Xt>.83&&z(ut,rt,ht-.14,ht,[3,.204,.57,.82,.6],null,12104358,.034)}if(_){z(ut,rt,ht,G,Au,[.57,.57,.83,.83]);let ft=(ut+rt)/2;z(ft-.72,ft+.72,ht+kt*.28,G-1.12,k0,null,7563106,.045)}else{let ft=zt===1?G:ht+kt*2/zt,fe=kt/zt,Tt=Math.max(ve,ue,k)-ht,lt=Tt>.78?Math.min(zt,Math.ceil((Tt-.65)/fe)):0;if(lt){let D=ht+lt*fe,w=Math.ceil(Y/(o?4.6:3.8));for(let q=0;q<w;q++){let At=ut+q*Y/w,$=ut+(q+1)*Y/w,ct=Ie(At),mt=Ie($),et=(st,It)=>.32+.56*rn.smoothstep(st-It,-.08,.95);for(let st=0;st<lt;st++){let It=ht+st*fe,Qt=It+fe,O=.02+.052*((q+st)%3);z(At,$,It,Qt,[3,.012,O,.235,O+.335],[et(It,ct),et(It,mt),et(Qt,mt),et(Qt,ct)],14602947)}}lt<zt&&!o&&z(ut,rt,D-.115,D,[3,.2,.57,.82,.6],null,12104358,.032)}else{let D=!1;Kt===8&&zt>=2&&a?.shopClear&&(D=O0(V,L,ut,rt,ht,fe,o,Math.floor(x*3),([q,At,$],[ct,,mt])=>a.shopClear(f,h+q*M+$*B,d-q*B+$*M,h+ct*M+mt*B,d-ct*B+mt*M,At)));let w=zt>2?1:.76;if(D){let q=ht+1.075*fe,At=.012+.976*1.075/2;z(ut,rt,ht,q,[Kt,ce,.012,xe,At],[.62,.62,.38,.38]),z(ut,rt,q,ft,[Kt,ce,At,xe,.988],[.89,.89,w,w])}else z(ut,rt,ht,ft,[Kt,ce,.012,xe,zt===1?.485:.988],[.63,.63,w,w])}for(let D=lt||2;D<zt;D++)z(ut,rt,ht+kt*D/zt,ht+kt*(D+1)/zt,[Kt,ce,.52,xe,.987],[1,1,.78,.78])}}at%2&&(V([L(-b,G),L(b,G),L(0,W)],[0,.17,.51,.74,.596],[.71,.71,.52],U===4?14661797:U===1||U===3?11643553:y),W-G>1.65&&!o&&(z(-.51,.51,G+.12,G+1.24,hu,null,4602164,.035),z(-.43,.43,G+.18,G+1.17,k0,null,11840163,.05))),!o&&!(at%2)&&z(-S,S,G-.16,G,hu,null,4864304,.045)}let J=.31;for(let at of[-1,1]){let H=-at*(S+J),L=-H,z=at*(b+J),Z=G-P*J,Y=(p+J*2)/3.2,it=Math.hypot(b+J,W-Z)/3.2;c.face([[H,Z,z],[L,Z,z],[L,W,0],[H,W,0]],I,[0,0,Y,it]),V([[H,Z-.16,z],[L,Z-.16,z],[L,Z,z],[H,Z,z]],hu,null,4667698)}_&&t.some(([,at,H,,L,z,,Z])=>Z&&L*z>p*g&&Math.hypot(at-h,H-d)<26)||(_?X(S*.54,0,Math.min(.4*S,.65*b,2.4),Q,W+3.2,!0):m>4.3&&X(p*(x-.5)*.74,.15*b,.32,G-.15,W+.45+E,!1))}a&&(yield i,l.origin(0,0,0),a.build(A,(f,h,d,m)=>l.face(f,h,Y0(d),m))),yield i,l.add(i,r.wall),c.add(i,r.slate)}function J0(i,t,e,n,s,r,o,a){let A=[],l=[],c=[],u=[],f=new F,h=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let p of[-1,1]){let g=!1;for(let C=t;C<=t+160;C+=2){let _=s(C);if(!g&&!_)continue;let x=e(C),E=n(C),y=1-.57*o(C,p*(E+.7)),I=a?.width(C,p)??1.35;h[6][0]=I,h[6][2]=I>1.76?.43:.52,h[7][0]=I+.01;for(let M=0;M<h.length;M++){let[B,v,S]=h[M],b=A.length/3;if(f.set(p*(E+B),v,0).applyMatrix4(x),A.push(f.x,f.y,f.z),l.push(S*.72*y,S*.69*y,S*.63*y),c.push(B,C/2),g&&M){let R=b-h.length;u.push(R-1,b-1,b,R-1,b,R)}}g=_}}if(!u.length)return;let d=new Lt;d.setAttribute("position",new gt(A,3)),d.setAttribute("color",new gt(l,3)),d.setAttribute("uv",new gt(c,2)),d.setIndex(u),d.computeVertexNormals();let m=new Jt(d,r);m.receiveShadow=!0,i.add(m)}function X0(i){let t=new De({side:re,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var uu=new Map;function Z0(i,t){uu.has(t)||uu.set(t,new Ar(t));let e=uu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return $h(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let A=r[a]*2;o[a]=s[A]+s[A+1]*t}return o}}var Hl=`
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
}`,fu=new Map;function j0(i,t){let e=i*100+t;if(fu.has(e))return fu.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,A=a+t/2*(i+1),l=[];for(let c=0;c<t;c+=o===0?1:t)l.push(a+c*i);for(let c=0;c<t;c+=r+t===i-1?1:t)l.push(a+t*i+c);for(let c=t;c>0;c-=o+t===i-1?1:t)l.push(a+c*i+t);for(let c=t;c>0;c-=r===0?1:t)l.push(a+c);for(let c=0;c<l.length;c++)n.push(A,l[c],l[(c+1)%l.length])}let s=new fs(n,1);return fu.set(e,s),s}var $0=()=>du("woodlight",1,Je),tg=()=>du("crags",1,Je),eg=()=>du("pasture",2,hn);async function du(i,t,e){let n=[];try{let A=await fetch(i+".mip"),l=new Uint8Array(await A.arrayBuffer());if(!A.ok||l.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let c=0;for(let u=512;u>=1;u/=2){let f=c+u*u*t;n.push({data:l.subarray(c,f),width:u,height:u}),c=f}}catch(A){console.warn("Using neutral lighting for "+i,A),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Ue(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=Ke,a.magFilter=he,a.minFilter=Pe,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function ng(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let A=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let l=0;l<128;l++){let c=l*o/128,u=Math.floor(c),f=n(c-u),h=u*o,d=(u+1)%o*o;for(let m=0;m<128;m++){let p=m*o/128,g=Math.floor(p),C=(g+1)%o,_=n(p-g),x=A[h+g]*(1-_)+A[h+C]*_,E=A[d+g]*(1-_)+A[d+C]*_;t[l*128+m]+=a*(x*(1-f)+E*f)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Ue(new Uint8Array(s.buffer),128,128,Je);return r.wrapS=r.wrapT=Ke,r.minFilter=r.magFilter=he,r.needsUpdate=!0,r}function ig(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],A=[];for(let m of[0,1,5,8,11,13,14])for(let p=0;p<=r;p++){let g=m*s+p*(s-1)/r,C=o.length/3;o.push(...n.attributes.position.array.subarray(3*g,3*g+3)),a.push(...n.attributes.uv.array.subarray(2*g,2*g+2)),p&&m&&A.push(C-r-2,C-r-1,C-1,C-1,C-r-1,C)}let l=i.bunchJersey=new Lt;l.setAttribute("position",new gt(o,3)),l.setAttribute("uv",new gt(a,2)),l.setAttribute("tile",n.attributes.tile.clone()),l.setIndex(A),l.computeVertexNormals();let c=t.bunchJersey=new De({map:t.jersey.map});c.onBeforeCompile=t.jersey.onBeforeCompile,c.customProgramCacheKey=t.jersey.customProgramCacheKey;let u=new De({vertexColors:!0});u.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let f=1645353,h=15527144;function d(m,p,g=e?5:6){let C=[],_=[],x=[];for(let[y,I,M]of p){let B=new xt(M);for(let v=0;v<g;v++){let S=v*2*Math.PI/g,b=C.length/3,R=v===g-1?b-v:b+1;C.push(Math.sin(S)*I,y-.5,Math.cos(S)*I),_.push(B.r,B.g,B.b),b>=g&&x.push(b-g,R-g,b,b,R-g,R)}}let E=i[m]=new Lt;E.setAttribute("position",new gt(C,3)),E.setAttribute("color",new gt(_,3)),E.setIndex(x),E.computeVertexNormals(),t[m]=u}d("bunchThigh",[[-.14,.013,f],[-.04,.085,f],[.14,.1,f],[.64,.081,f],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),d("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,h],[.94,.033,h],[1.08,.036,h]]),d("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,f],[1.1,.044,f]],4),i.bunchSleeve=new ln(.052,.075,1,6,1,!0)}var sg=[7300,7900,9e3,9700,9800,10500,10400,10600];function rg(i,t){let e={},n=[0,1].map(o=>{let a=e["ridgeMap"+o]={value:i},A=e["ridgeRect"+o]={value:new F};return{map:a,rect:A,id:-1}});function s(o){o.request?.abort();let a=o.map.value;a!==i&&(a.dispose(),a.image.close()),o.map.value=i,o.rect.value.set(0,0,0)}async function r(o,a){if(s(o),o.id=a,a<0||a>=sg.length)return;let A=o.request=new AbortController;try{let l=await So("ridges/"+a+".jpg",t,A.signal,1024,1280);if(A.signal.aborted){l.close();return}let c=new Ye(l);c.flipY=!1,c.colorSpace=pe,c.anisotropy=t?1:4,c.needsUpdate=!0,o.map.value=c,o.rect.value.set(22400+4e3*a,sg[a],0)}catch(l){A.signal.aborted||console.warn("Using regional imagery",a,l)}}return{uniforms:e,update(o,a){let A=Math.floor((o+14.03-26400)/4e3);for(let l=A;l<=A+1;l++){let c=n[l&1];c.id!==l&&r(c,l),c.map.value!==i&&(c.rect.value.z=Math.min(1,c.rect.value.z+a*2))}}}}var Vl=`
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
}`;function og(i,t){let e,n,s,r=0,o=0,a=0,A=0,l=0;function c(f,h,d){let m=Math.min(d,1.45),p=i&&t?Math.sqrt(62e4/(f*h)):m;n=Math.min(m,p),e=Math.min(i?.55:.7,n);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(f*h)));return s=Math.max(e,Math.min(n,i?g:m)),r=l=o=A=0,a=5,s}function u(f){if(!(f>0)||f>.25){A=0;return}if(A=f>=.125?A+1:0,A>=4&&s>e)return r=l=o=A=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,f),++r<15)return;let h=o/r;o=r=0,l=h<.0175?l+1:0;let d=h>.045?Math.sqrt(.03/h):h>.026?.91:l>=6?1.055:1,m=Math.min(n,Math.max(e,s*d));if(m!==s)return l=0,a=3,s=m,s}return{reset:c,sample:u}}var Ky=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function ag(i,t,e=Ky,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function A(d){let m=i(d);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function l(d){let m=d.iterator.next();d.value=m.value,d.done=m.done}function c(){a||s<0||!e||r?.done||(a=!0,e(u,{timeout:65}))}function u(d){if(a=!1,s<0)return;let m=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(m>=.25||n()-o>=65){let p=n()+Math.min(2,m);for(r??=A(s);!r.done&&(l(r),!(n()>=p)););o=n()}c()}function f(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=n(),c())}function h(d){let m=d===s&&r?r:A(d);for(d===s&&(s=-1,r=null);!m.done;)l(m);return m.value}return{prepare:f,take:h}}async function cg(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),mo("granite",e)]);s.colorSpace=pe,s.anisotropy=e?1:4,s.wrapS=s.wrapT=Ke,t.stone=new De({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=Ze,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let A=r[o++],l=r[o++];if(a>=3===e||a===4){let c=new Lt,u=new Ws(new Float32Array(n,o*4,A*8),8);c.setAttribute("position",new Mn(u,3,0)),c.setAttribute("normal",new Mn(u,3,3)),c.setAttribute("uv",new Mn(u,2,6)),c.setIndex(new Yt(new Uint16Array(new Uint32Array(n,(o+A*8)*4,l)),1)),a===4&&!e?(i.scree=c,t.scree=t.stone):i["scan"+a%3]=c,t["scan"+a%3]=t.stone}o+=A*8+l}}function lg(i,t=!1){i.anisotropy=1;let e=new tn({map:i,vertexColors:!0,side:re,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=Ze,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=ei,n.uniforms.grassWind=ts,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function Ag(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],A=[],l=[],c=[],u=new F;function f(m,p,g,C,_,x,E,y){let I=t?5:10,M=.65+.25*Math.sin(.185*p+g)+.1*Math.sin(.047*p),B=E?Math.round(M*(t?5:11)):0,v=y&&x>.14?Math.round(M*(t?8:21)):0,S=9+5*(1+Math.sin(.17*p+g)),b;for(let R=0;R<I+B+v;R++){let Q=R>=I+B;R===I+B&&(b=n,n=Math.imul(p+g,7585053));let N=R>=I,G=s()*2-1,P=Q?S+s()*7:N?3.12+s()*s()*5.8:R===0?.12+.18*s():.42+s()*s()*2.3,W=P>.63&&(_>=2||N&&s()<.22),U=Q?s()<.75?0:1:R===0?0:s()<.36?1:s()<.13?s()<.6?4:5:W?[2,3,6,7][Math.floor(s()*4)]:0,V=.5+.5*Math.sin(.41*p+1.7*g+.93*P);(U===4||U===5)&&V<.57&&(U=0);let J=(N?1:(.66+.34*V)*Math.min(1,.56+.48*P))*(U===4?.74:1)*(.41+s()*.58)*(R===0?.48:W?1.65:1)*(.52+M)*(Q?.64:1),X=Math.min(1.34*J,.2+1.78*P),at=-.05-.055*Math.max(0,P-.36)**2-J*.1,H=s()*1.88-.94,L=Math.cos(H)*X*.5,z=Math.sin(H)*X*.5,Z,Y;if(N&&(u.set(g*(C+P)-L,0,G-z).applyMatrix4(m),Q&&!y(u.x,u.z,X)||(Z=E(u.x,u.z),u.set(g*(C+P)+L,0,G+z).applyMatrix4(m),Y=E(u.x,u.z),Z==null||Y==null||Math.abs(Z-Y)>J*.85)))continue;let it=U%4*.25,ut=U<4?.5:0,rt=(1.35+s()*.79)*(_>=2?.9:1.14)*(U===1?.53:U===4?.38:U===5?.76:1),_t=g*(C+P),Ft=e&&!N?e(p-G+z,_t-L):0,yt=e&&!N?e(p-G-z,_t+L):0,ht=r.length/3;N||c.push(ht*3,g,p);for(let kt=0;kt<4;kt++){let zt=kt%2?1:-1,Kt=kt>=2?1:0;u.set(g*(C+P)+zt*L,at+Kt*J,G+zt*z).applyMatrix4(m),N&&(u.y=(zt<0?Z:Y)+(Kt-.19)*J),r.push(u.x,u.y,u.z);let Ee=zt<0?Ft:yt,ce=rt*(Kt?1.24:.46)*(t?1.22:1);o.push(ce*(x>.2?1.1:1)*(1-.58*Ee),ce*(1-.49*Ee),ce*.96*(1-.32*Ee)),a.push(it+(zt>0?.247:.003),ut+(Kt?.493:.007))}A.push(ht,ht+1,ht+2,ht+2,ht+1,ht+3)}b!==void 0&&(n=b)}function h(m,p,g){let C=g&&new Float32Array(g.pos.length/3);for(let _=0;_<c.length;_+=3){if(c[_+1]!==m)continue;let x=c[_],E=c[_+2],y=r[x+7]-r[x+1];if(g){let{pos:I,columns:M,begin:B}=g,v=(r[x]+r[x+3])*.5,S=(r[x+2]+r[x+5])*.5,b=.62+Math.min(1.18,y)*.94,R=(E-B)/2,Q=Math.min(.56,.68*y);for(let N=R-1;N<=R+1;N++)if(!(N<=0||(N+1)*M>=C.length))for(let G=N*M;G<(N+1)*M;G++){let P=I[3*G]-v,W=I[3*G+2]-S,U=1-(P*P+W*W)/(b*b);U>0&&(C[G]=Math.max(C[G],Q*U*U))}}for(let I=x;I<=x+3;I+=3){let M=p(E,r[I],r[I+2]);M!=null&&(r[I+1]=M-.18*y,r[I+7]=M+.82*y)}}if(g)for(let _=0;_<C.length;_++)g.colors[_*3]*=1-C[_],g.colors[_*3+1]*=1-.89*C[_],g.colors[_*3+2]*=1-.77*C[_]}function d(m,p){if(!A.length)return;let g=new Lt;g.setAttribute("position",new gt(r,3)),g.setAttribute("color",new gt(o,3)),g.setAttribute("uv",new gt(a,2)),g.setIndex(A);let C=new Jt(g,p);l.push(A.length),m.updatePlants=(_,x=!1)=>{let E=t?40:66,y=Math.max(0,Math.floor((_-i-(x?E:7))/2)),I=Math.min(l.length-1,Math.ceil((_-i+(x?7:E))/2));C.visible=I>y&&l[I]>l[y],C.visible&&g.setDrawRange(l[y],l[I]-l[y])},m.add(C)}return{add:f,finish:d,groundRoots:h,mark:()=>l.push(A.length)}}var hg=new we({side:re,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});hg.onBeforeCompile=i=>{i.uniforms.weather=Ze,i.vertexShader=`varying vec2 panel;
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
  `)};var pu=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function ug(){let i=[],t=[],e=[],n=[],s=new F;function r(a,A,l,c,u){for(let f=0;f<pu.length;f++){let[h,d,m]=pu[f],p=i.length/3;if(s.set((c+h)*a,d,0).applyMatrix4(l),i.push(s.x,s.y,s.z),t.push(m,m,m),e.push(A,d),u&&f){let g=p-pu.length;n.push(g-1,g,p,p,p-1,g-1)}}}function o(a){if(!n.length)return;let A=new Lt;for(let[c,u,f]of[["position",i,3],["uv",e,2],["color",t,3]])A.setAttribute(c,new gt(u,f));A.setIndex(n),A.computeVertexNormals();let l=new Jt(A,hg);l.receiveShadow=!0,l.castShadow=!0,a.add(l)}return{add:r,finish:o}}var be=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function mg(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*be(o,0,.32)*(1-be(o,.48,1))*(1-be(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function Ig(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(be(n,0,.18),1-be(n,.82,1)),r=Math.min(be(n,.3,.47),1-be(n,.53,.7)),o=Math.min(be(n,0,.16),1-be(n,.2,.37))+Math.min(be(n,.63,.8),1-be(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Ra=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function Cg(i,t,e,n,s,r,o=0,a=0,A,l=-.09){let c=(X,at,H,L)=>n("bidon",16777215,X,at,H,1,1,1,L);for(let X=0;X<2;X++)X<e&&c(...Ra[X]);if(!t)return;let{u,drink:f,reach:h,sip:d,slot:m}=t,p=Math.min(be(u,.18,.44),1-be(u,.56,.82)),g=be(u,.54,.72),C=be(p,0,.32),_=!f&&A?Fh(A,m,C):null,[x,E,y,I]=f?Ra[m]:[.119,1.22,.17,0],M=I+(1.18-I)*p+.71*d,B=.065,v=B*(1-p),S=f?new F(x+.036,E+B*Math.cos(I),y+B*Math.sin(I)):_?new F(_.x+.012,_.y-.018,_.z):new F(x,E,y),b=l+.15*d,R=o+.075*Math.sin(a),Q=-.075*Math.cos(a),N=s+.081+Q*Math.cos(b)+.106*Math.sin(b),G=r-.122+Q*Math.sin(b)-.106*Math.cos(b),P=.012+.012*p,W=.018+.014*p,U=f?new F(R+.036,N-.105*Math.cos(M),G-.105*Math.sin(M)):new F(R+P,N-W-.054*Math.cos(1.42),G-.054*Math.sin(1.42)),V=1-p,J=S.multiplyScalar(V*V*V).addScaledVector(new F(f?.33:.39,f?.86:1.01,f?-.17:.08),3*V*V*p).addScaledVector(new F(.32,1.04,r-.43),3*V*p*p).addScaledVector(U,p**3);if(i.lerp(J,h),i.x+=(f?.095:.14+(2-m)*.024)*4*h*(1-h),f||(i.y-=(2-m)*.021*4*h*(1-h)),f)u<.18||u>.82?c(x,E,y,I):c(i.x-.036,i.y-v*Math.cos(M),i.z-v*Math.sin(M),M);else if(_&&u<.82){let X=u<.18?_:new F(i.x-P,i.y+W,i.z),at=1-be(u,.757,.82);Lh(n,X,p,g,Yd(m,C)*at)}}var Yy=new F(0,0,1),fg=new F,dg=new Me,pg=new Me,gg=new dn;function xg(i,t,e,n,s,r){return fg.subVectors(t,i).normalize(),dg.setFromUnitVectors(Yy,fg),pg.setFromEuler(gg.set(n,s,r)).slerp(dg,e),gg.setFromQuaternion(pg)}var Wy=new F,qy=new F;function _g(i,t,e,n,s=0,r=0,o=0){let a=Wy.subVectors(t,i),A=a.length();a.normalize();let l=be(o,0,.42)*(1-be(t.y,1.13,1.36)),c=qy.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*l,.86-1.35*s-.8*l);c.addScaledVector(a,-c.dot(a)).normalize();let u=.304,f=.315,h=(A*A+u*u-f*f)/(2*Math.max(.01,A));n.copy(i).addScaledVector(a,h).addScaledVector(c,Math.sqrt(Math.max(0,u*u-h*h)))}function Eg(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=be(s,-.3,.85)*(1-be(s,2.3,4.25)),a=be(r,0,.38)*(1-be(r,.98,1.72));e=Math.max(e,o*a)}return e}function yg(i,t,e,n,s,r,o){let a=new F(n*.135,1.19,.185),A=r<2,l=s?-.046:.052,c=t.clone();c.y+=l;let u=A?Ra[r]:null,f=u?new F(n*.07,u[1]+l,u[2]-.03):a,h=new F(n*.36,1.01,.012),d=be(e,0,.19),m=be(e,.19,.45),p=be(e,.16,.45),g=be(e,.55,.7),C=be(e,.7,.87),_=be(e,.87,1);if(s){let y=i.clone();i.lerp(a,d).lerp(c,m).lerp(y,be(e,.55,.86))}else{let y=i.clone();i.lerp(c,p).lerp(h,g).lerp(f,C).lerp(y,_)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=l;let E=s?0:(u?.[3]??0)*C;if(!s&&e>=.87){if(!A)return;x.set(u[0],u[1],u[2])}A?o("bidon",16777215,x.x,x.y,x.z,1,1,1,E):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function Mg(i){return be(i,.59,.78)*(1-be(i,.87,1))}function Kl(){return{pedal:new F,ankle:new F,knee:new F,hip:new F,shoe:null,quad:0,calf:0,pitch:0}}var Jy=new F,Xy=new F,Zy=new F;function Bg(i,t,e,n,s=0,r=0,o=null,a=Kl()){let A=i+(t>0?Math.PI:0),l=Math.cos(A),c=Math.sin(A),u=a.pedal.set(.095*t,.32+.169*l,.03-.169*c),h=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*c+.068*l+.062*c*l,d=-.055+(o?.ankleDrive??1)*(h+.055),m=u;if(o?.support===t&&o.free>0){let{free:Q,travel:N,rock:G}=o,P=4*Q*(1-Q),W=t*(.242+.012*(1-t)),U=(.038-W*Math.sin(G))/Math.cos(G);m=(a.shoe&&a.shoe!==u?a.shoe:new F).set(W,U,-.066+Math.min(N,.21)),m.lerp(u,1-Q),m.x+=t*.052*P,m.y+=.065*P,d+=(-.39-d)*Q}let p=a.ankle.set(m.x,m.y+.063*Math.cos(d)-.065*Math.sin(d),m.z+.063*Math.sin(d)+.065*Math.cos(d)),g=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),C=Jy.subVectors(g,p),_=C.length();C.normalize();let x=Math.max(0,-t*r)*Math.max(0,l),E=Xy.set(t*(.045+.045*l+x),C.z,-C.y);E.addScaledVector(C,-E.dot(C)).normalize();let y=.449,I=.439,M=(_*_+I*I-y*y)/(2*_),B=Math.sqrt(Math.max(0,I*I-M*M)),v=a.knee.copy(p).addScaledVector(C,M);if(t*(v.x+B*E.x)<.087&&B>1e-6){let Q=Zy.set(t,0,0);Q.addScaledVector(C,-Q.dot(C)).normalize();let N=Math.min(1,(.087-t*v.x)/(B*Math.abs(Q.x)));E.addScaledVector(Q,-E.dot(Q)).normalize().multiplyScalar(Math.sqrt(1-N*N)).addScaledVector(Q,N)}v.addScaledVector(E,B);let S=o?.tension??0,b=Math.max(0,.866*c+.5*l),R=Math.max(0,.766*c-.643*l);return a.quad=S*b*b,a.calf=S*R*R,a.shoe=m,a.pitch=d,a}var vg=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function Sg(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(y=>vg[y]):vg.slice(),e=t.findIndex(([y])=>y===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,r=n*t.length*s,o=new Lt,a=[];for(let y=0;y<s;y++)for(let I=1;I<t.length;I++)for(let M=0;M<n;M++){let B=(y*t.length+I)*n+M,v=M+1===n?B-n+1:B+1;a.push(B-n,B,v,v,v-n,B-n)}o.setIndex(a),o.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(y=>y[4]===2),last:t.findLastIndex(y=>y[4]===2)};let A=["position","normal","color"].map(y=>{let I=new Yt(new Float32Array(r*3),3).setUsage(He);return o.setAttribute(y,I),I}),[l,c,u]=A,f=new we({vertexColors:!0,shininess:15,specular:1513252}),h=new Jt(o,f);i||wl(h,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!0,h.renderOrder=-4;let d=[new xt(2435128),new xt,new xt,new xt(15658737)],m=Array.from({length:n},(y,I)=>[Math.sin(2*Math.PI*I/n),Math.cos(2*Math.PI*I/n)]),p=[-1,1].map(y=>{let I=new Float32Array(t.length*n);for(let[M,[B,,,,v]]of t.entries())for(let[S,[b,R]]of m.entries()){let Q=Math.max(0,-y*b),N=Math.max(0,R),G=Math.exp(-(((B-1)/.105)**2)),P=Math.exp(-(((B-1.32)/.21)**2)),W=Math.exp(-(((B-.655)/.052)**2)),U=Math.exp(-(((B-1.56)/.048)**2)),V=v===0&&y*b>.55?1.52:1,J=v===2?.88-.3*G*N-.24*W-.15*U+P*(.29*N-.17*Q)+.14*N*N:1;I[M*n+S]=V*J*(1-.36*Q)*(B<.15?.72:1)*(B>1.93?.76:1)}return I}),g=[-1,1].map(y=>{let I=b=>t.map(([R,Q,N,G])=>m.map(([P,W])=>{let U=y*P,V=Math.max(0,W),J=Math.max(0,-W),X=(yt,ht)=>Math.exp(-(((R-yt)/ht)**2)),at=X(1.36,.166)*Math.max(0,-U),H=X(1.275,.135)*Math.max(0,U),L=at+H,z=X(1.8,.123),Z=X(.69,.184)*Math.max(0,-U),Y=P*(Q+.004*L+.003*Z-.004*z*V+.003*X(1.94-.033*U,.05)),it=G+W*N+V*(.018*L-.005*X(1.32,.17)+.004*z*V)-J*(.005*Z+.004*X(.99,.064)*J),ut=R>1.06&&R<1.55?X(1.31-.036*U,.129):0,rt=R>.15&&R<.94?X(.58-.07*U,.203):0,_t=P*(ut*(.0027*V-.0012*J)+rt*(.0027*J-.001*V)),Ft=ut*V*(.002+.005*L)-rt*J*(.003+.002*Z);return new F(Y+b*_t,-.444*R,it+b*Ft)})),M=I(0),B=I(1);function v(b,R,Q){let N=b[Math.min(R+1,b.length-1)][Q].clone().sub(b[Math.max(0,R-1)][Q]),G=b[R][(Q+1)%n].clone().sub(b[R][(Q+n-1)%n]);return N.cross(G).normalize()}let S=new Float32Array(M.length*n*12);for(let b=0;b<M.length;b++)for(let R=0;R<n;R++){let Q=M[b][R],N=v(M,b,R),G=v(B,b,R).sub(N),P=Math.max(0,.142-Math.abs(t[b][0]-1))**2/(4*.142)*(1-rn.smoothstep(Q.z,-.025,.047)),W=b*n+R;S.set([Q.x,Q.z,N.x,N.y,N.z,P,B[b][R].x-Q.x,B[b][R].z-Q.z,G.x,G.y,G.z,p[y>0?1:0][W]],12*W)}return S}),C=t.map(([y])=>rn.smoothstep(y,.56,1.44)),_=0;function x(y,I,M,B,v){let{hip:S,knee:b,ankle:R}=I,Q=Math.atan2(b.z-S.z,S.y-b.y),N=Math.atan2(R.z-b.z,b.y-R.y),G=S.x+R.x-2*b.x,P=S.y+R.y-2*b.y,W=S.z+R.z-2*b.z,U=y.elements,V=g[M>0?1:0],J=0;_||h.position.set(U[12],U[13],U[14]);let X=U[12]-h.position.x,at=U[13]-h.position.y,H=U[14]-h.position.z;d[1].set(v),d[2].set(B);for(let L=0;L<t.length;L++){let z=t[L][0],Z=t[L][4],Y=z<1?S:b,it=z<1?b:R,ut=z<1?z:z-1,rt=Y.x+(it.x-Y.x)*ut,_t=Y.y+(it.y-Y.y)*ut,Ft=Y.z+(it.z-Y.z)*ut,yt=C[L],ht=Q+(N-Q)*yt,kt=Math.sin(ht),zt=Math.cos(ht),Kt=d[Z],Ee=z<1?I.quad:I.calf;for(let ce=0;ce<n;ce++,J+=12){let xe=V[J]+Ee*V[J+6],Ie=V[J+1]+Ee*V[J+7],ve=V[J+2]+Ee*V[J+8],k=V[J+3]+Ee*V[J+9],ue=V[J+4]+Ee*V[J+10],Xt=V[J+5],Ot=rt+xe+Xt*G,ft=_t+kt*Ie+Xt*P,fe=Ft+zt*Ie+Xt*W,Tt=ue*kt+k*zt,lt=ue*zt-k*kt;l.setXYZ(_,U[0]*Ot+U[4]*ft+U[8]*fe+X,U[1]*Ot+U[5]*ft+U[9]*fe+at,U[2]*Ot+U[6]*ft+U[10]*fe+H),c.setXYZ(_,U[0]*ve+U[4]*Tt+U[8]*lt,U[1]*ve+U[5]*Tt+U[9]*lt,U[2]*ve+U[6]*Tt+U[10]*lt);let D=V[J+11];u.setXYZ(_++,D*Kt.r,D*Kt.g,D*Kt.b)}}}function E(){o.setDrawRange(0,_/n*(t.length-1)/t.length*n*6);for(let y of A)y.clearUpdateRanges(),y.addUpdateRange(0,_*3),y.needsUpdate=!0}return{mesh:h,add:x,finish:E,reset(){_=0},rivals:s/2-1}}function es(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new Lt;A.morphTargetsRelative=a;let l=0;for(let c=0;c<i.length;++c){let u=i[c],f=0,h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,d,c),l+=d}}if(e){let c=0,u=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let d=0;d<h.count;++d)u.push(h.getX(d)+c);c+=i[f].attributes.position.count}A.setIndex(u)}for(let c in r){let u=wg(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let f=0;f<u;++f){let h=[];for(let m=0;m<o[c].length;++m)h.push(o[c][m][f]);let d=wg(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(d)}}}return A}function wg(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Xe:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Yt(o,e,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/e;for(let f=0,h=c.count;f<h;f++)for(let d=0;d<e;d++){let m=c.getComponent(f,d);a.setComponent(f+u,d,m)}}else o.set(c.array,A);A+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var jy=new Float64Array(1),Qw=new Int32Array(jy.buffer);var gu=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Da=1514277,Yl=3290435,$y=16119023,mu=10924734;function Iu(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(d=>gu[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>gu[d]):gu,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,m])=>[-d,m])),o=[],a=[],A=[],l=r.length;for(let[d,m,p,g]of n)for(let[C,[_,x]]of r.entries()){let E=o.length/3;o.push(_*m,p+(g-p)*x,d);let y=x<=.15?Da:x<.2||d>32&&d<117&&x>.85?Yl:d>=128?Da:d>=117?mu:$y;if(new xt(y).multiplyScalar(x<.25?.68:1).toArray(a,E*3),E>=l){let I=C===l-1?E-l+1:E+1;A.push(E-l,E,I,I,I-l,E-l)}}for(let d=1;d<l-1;d++){let m=o.length/3-l;A.push(0,d,d+1,m,m+d+1,m+d)}let c=new Lt;c.setIndex(A),c.setAttribute("position",new gt(o,3)),c.setAttribute("color",new gt(a,3)),c.computeVertexNormals();let u=[c];function f(d,m,p,g,C){d.translate(p,g,C),d.deleteAttribute("uv");let _=[],x=new xt(m);for(let E=0;E<d.attributes.position.count;E++)x.toArray(_,E*3);d.setAttribute("color",new gt(_,3)),u.push(d)}if(!t){f(new Tn(44,7,45),Yl,0,3,0),f(new Tn(37,6,28),Da,0,8,99);for(let[p,g,C]of[[-34,73,51],[1,91,48]]){let _=new jn([-1,-.74,0,.74,1].map(x=>new F(x*C,g+2-21*x*x,p)));f(new fi(_,i?4:8,3.4,5),mu,0,0,0);for(let x of[-1,1]){let E=new ln(10,11,7,i?7:12).rotateZ(Math.PI/2);f(E,Da,x*(C-1),g-20,p),i||f(new ln(6,6,1,10).rotateZ(Math.PI/2),mu,x*(C+2.5),g-20,p)}}let d=new Jt(c,null),m=new fa;m.ray.direction.set(0,-1,0),d.material={side:Ln};for(let p of[-1,1])if(f(new Tn(6,8,41).rotateX(.41),Da,p*40,52,77),!i)for(let g=0;g<5;g++)for(let C=0;C<2;C++){let _=-92+g*7,x=p*(18+C*9);m.ray.origin.set(x,120,_);let E=m.intersectObject(d,!1)[0],y=new sa(1.6,6);y.applyQuaternion(new Me().setFromUnitVectors(new F(0,0,1),E.face.normal)),f(y,Yl,x,E.point.y+.45,_)}}let h=es(u);for(let d of u)d.dispose();return h.scale(.001,.001,.001)}var Cu=()=>new we({vertexColors:!0,shininess:34,specular:2369072});function xu(i,t){let e=[],n=[],s=[];function A(c,u){let f=e.length/3;for(let[d,[m,p,g,C,_,x]]of c.entries()){let E=x===null?new xt(0):new xt(x);for(let y=0;y<u;y++){let I=2*Math.PI*y/u;if(e.push(i*(m+C*Math.cos(I)),p+_*Math.sin(I),g),n.push(E.r,E.g,E.b),!d)continue;let M=f+d*u+y,B=f+d*u+(y+1)%u;s.push(M-u,B-u,M,M,B-u,B)}}let h=f+(c.length-1)*u;for(let d=1;d<u-1;d++)s.push(f,f+d+1,f+d,h,h+d,h+d+1)}A([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let c=0;c<4;c++){let u=.036-c*.017,f=-.062+.004*c;A([[u-.009,-.034,f-.004,.005,.006,null],[u-.003,-.021,f,.008,.014,null],[u,.001,f+.012,.009,.013,null],[u,.006,-.033,.009,.014,null]],t?4:5)}A([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let l=new Lt;return l.setAttribute("position",new gt(e,3)),l.setAttribute("color",new gt(n,3)),l.setIndex(s),l.computeVertexNormals(),l}function bg(){let i=new De({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var Tg=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function Rg(i,t){let e=i?t?16:24:36,n=new vn(1,1,e,Tg.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);Tg.forEach(([a,A,l,c],u)=>{for(let f=0;f<=e;f++){let h=2*f/e-1,d=Math.PI*h*(.41+.59*h*h),m=-Math.sin(d)*A,p=Math.cos(d),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),C=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),_=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),x=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(u*(e+1)+f,m,a,c-l*p-Math.max(0,p)*(g+C+_+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function Dg(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Yt(e,1)),i.setAttribute("bib",new Fn(new Float32Array(160),1));let s=new we({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `).replace("#include <opaque_fragment>",`
      if(abs(facePoint.w-2.)<.25){
        // A curved mirror reflects different parts of the sky as the
        // rider looks through a turn. The horizon is an analytic gradient.
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        vec3 world=transformDirectionByInverseViewMatrix(ray,viewMatrix);
        float sky=smoothstep(-.03,.52,world.y);
        vec3 coat=styleSeed.z<.33 ? vec3(.95,.23,.035) :
                  styleSeed.z<.66 ? vec3(.04,.42,.83) : vec3(.13,.64,.56);
        float rim=smoothstep(.071,.096,abs(facePoint.x));
        float shine=1.-smoothstep(.0,.085,abs(world.y-.31));
        float glint=pow(max(0.,dot(world,vec3(-.69,.52,.49))),80.);
        vec3 mirror=coat*(.04+.42*sky)+vec3(.27,.35,.42)*shine+vec3(1.4)*glint;
        outgoingLight=mix(mirror,outgoingLight,.1+.88*max(rim,1.-smoothstep(.38,.89,vColor.a)));
      }
      #include <opaque_fragment>
    `)},s}var ql=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],Wl=[0,.008,.077,.113,.124,.143,.158,.106,.035];function Qg(i,t,e){let n=new Lt;return n.setAttribute("position",new gt(i,3)),n.setAttribute("color",new gt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function Fg(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let A=0;A<ql.length;A++){let[l,c,u,f]=ql[A],h=Wl[A],d=a===0?0:h,m=a===6?0:h;for(let p=-1;p<=r+1;p++){let g=p<0||p>r,C=Math.min(1,Math.max(0,p/r)),_=(a+d+C*(1-d-m))/7,x=(_-.5)*Math.PI,E=g?.013:p===0||p===r?.002:0,y=t.length/3;t.push(Math.sin(x)*(c-E),u+Math.cos(x)*(f-E),l-(g&&A>=5?.009:0));let I=g?.024:A===8?.18:p===0||p===r?.76:1;if(e.push(I,I,I),s.push(_,A/8),A&&p>=0){let M=y-r-3;n.push(M-1,y-1,y,M-1,y,M)}}}let o=Qg(t,e,n);return o.setAttribute("uv",new gt(s,2)),o}function Lg(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let c of e){let[u,f,h,d]=ql[c];for(let m=0;m<=t;m++){let p=m/t,g=Math.PI*(p-.5),C=n.length/3;n.push(f*Math.sin(g),h+d*Math.cos(g),u),o.push(p,c/8);let _=m===0||m===t?.38:1;s.push(_,_,_),c&&m&&r.push(C-t-2,C-1,C,C-t-2,C,C-t-1)}}let a=n.length/3;for(let c=0;c<e.length;c++){let[u,f,h]=ql[e[c]];for(let m of[-1,1])n.push(m*f,h,u),o.push(0,0),s.push(.025,.025,.025);let d=a+2*c;c&&r.push(d-2,d-1,d,d,d-1,d+1)}let A=(e.length-1)*(t+1);for(let c=1;c<t;c++)r.push(0,c,c+1,A,A+c+1,A+c);let l=Qg(n,s,r);return l.setAttribute("uv",new gt(o,2)),l}function Ng(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,A=Math.abs(a-3.5),l=o*8,c=Math.floor(l),u=Wl[c]+(l-c)*(Wl[c+1]-Wl[c]),f=Math.abs(a-Math.round(a)),h=a>.5&&a<6.5&&f<u,d=1,m=0,p=0;(A>2.55&&o>.22+.17*(A-2.55)||A<.44&&o>.47+A*.32||A>1.6&&o>.68&&o<.76)&&(d=0,m=1),(A>2.55&&A<2.72&&o>.33&&o<.71||A<.41&&o>.73&&o<.76)&&(d=0,m=0,p=1);let g=h?.017:f<u+.048&&A<3?.54:1,C=4*(n*256+s);t[C]=Math.round(d*g*255),t[C+1]=Math.round(m*g*255),t[C+2]=Math.round(p*g*255),t[C+3]=255}let e=new Ue(t,256,256);return e.generateMipmaps=!0,e.minFilter=Pe,e.magFilter=he,e.needsUpdate=!0,e}function _u(i,t,e,n){i.setAttribute("trim",new Fn(new Float32Array(480),3).setUsage(He));let s={vertexColors:!0,map:t,side:e?re:Ln},r=e&&!n?new Js({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new we({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function Ug(i,t,e){i.leftGlove=xu(-1,e),i.rightGlove=xu(1,e),t.leftGlove=t.rightGlove=bg();let n=e?8:16,s=1579814,r=790297,o=4408404,a=12813145,A=new we({vertexColors:!0,shininess:20,specular:2236970}),l=[];function c(p,g){let C=new xt(g),_=new Float32Array(p.attributes.position.count*3);for(let x=0;x<_.length;x+=3)C.toArray(_,x);p.setAttribute("color",new Yt(_,3)),l.push(p)}function u(p,g=A){i[p]=es(l),t[p]=p==="head"||p==="packHead"?Dg(i[p],l):g;for(let C of l)C.dispose();l.length=0}function f(p,g,C,_,x,E,y,I=0){c(new An(1,n,Math.max(5,n/2)).scale(x,E,y).rotateX(I).translate(g,C,_),p)}function h(p,g,C){c(new fi(new jn(g.map(_=>new F(..._))),e?4:9,C,e?3:5),p)}function d(p,g){c(Rg(p,e),g);let C=p?10:22,_=[.033,.026,.014,.005,-.017,-.024],x=new vn(1,1,C,_.length-1),E=[];for(let[y,I]of _.entries())for(let M=0;M<=C;M++){let B=2.82*(M/C-.5),v=Math.abs(Math.sin(B)),S=y>2?.016*Math.pow(v,4)+.014*Math.max(0,1-v*5):0;x.attributes.position.setXYZ(y*(C+1)+M,-.096*Math.sin(B),I+S,-.007-.116*Math.cos(B)+.05*I+4.8*I*I),E.push(0,y===0||y===_.length-1?0:1,0)}x.computeVertexNormals(),x.setAttribute("color",new gt(E,3)),x.userData.region=2,l.push(x)}d(!1,a),f(4139299,0,.015,.035,.092,.091,.085);for(let p of[-1,1]){let g=p*.087;f(a,g,-.021,.018,.016,.03,.019,-.2),h(s,[[g,.07,-.039],[g,-.022,-.009],[g*.77,-.071,.016],[g*.9,.069,.068]],.005),h(r,[[g*.77,-.071,.016],[g*.61,-.095,-.012],[g*.15,-.113,-.021]],.005),h(s,[[g,.019,-.065],[g*1.09,.019,-.026],[g*1.03,.005,.038]],.005)}f(r,0,.064,.012,.105,.086,.137,.18),f(s,0,.004,.115,.035,.015,.012),f(o,0,.004,.126,.015,.012,.005),u("head");{let p=(g,C,_,x,E,y,I)=>c(new An(1,e?6:8,e?4:5).scale(x,E,y).translate(g,C,_),I);d(!0,16777215),p(0,.006,.043,.09,.088,.077,4730935),p(0,.065,.015,.104,.083,.135,2368821),p(0,.005,.123,.03,.014,.009,6711420);for(let g of[-1,1]){let C=.087*g;p(C,-.024,.013,.013,.027,.018,15128008),l.at(-1).userData.region=3;for(let[_,x]of[[new F(C,.05,-.05),new F(C*.88,-.081,.005)],[new F(C*.88,-.081,.005),new F(C,.05,.075)]]){let E=new ln(.005,.005,_.distanceTo(x),4,1,!0);E.applyQuaternion(new Me().setFromUnitVectors(new F(0,1,0),x.clone().sub(_).normalize())),c(E.translate(..._.lerp(x,.5).toArray()),2434097)}}u("packHead")}i.helmet=Lg(e),i.shell=Fg(e);let m=Ng();t.helmet=_u(i.helmet,m,!1,e),t.shell=_u(i.shell,m,!0,e),i.shoe=Iu(e),t.shoe=Cu()}function Pg(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],A=[],l=e?14:28;for(let d=0;d<r.length;d++){let[m,p,g,C]=r[d];for(let _=0;_<=l;_++){let x=_/l,E=(x-.5)*Math.PI*2,y=Math.sin(E),I=Math.cos(E),M=.014*Math.exp(-y*y*35)*Math.max(0,I),B=o.length/3;o.push(y*p,m,C+g*I-M),a.push(x,(m+.108)/.232),d&&_&&A.push(B-l-2,B-l-1,B-1,B-1,B-l-1,B)}}let c=new Lt;c.setAttribute("position",new gt(o,3)),c.setAttribute("uv",new gt(a,2)),c.setIndex(A),c.computeVertexNormals();let u=document.createElement("canvas"),f=e?256:512;u.width=4*f,u.height=6*f/4;let h=u.getContext("2d");n.forEach(([d,m,p],g)=>{h.save(),h.translate(g%4*f,Math.floor(g/4)*f/4),h.scale(f/1024,f/1024),h.beginPath(),h.rect(0,0,1024,256),h.clip(),h.fillStyle="#242739",h.fillRect(0,0,1024,256);for(let _ of[-1,1]){h.beginPath(),h.moveTo(512+_*62,256),h.bezierCurveTo(512+_*145,164,512+_*87,70,512+_*78,0),h.lineTo(512+_*222,0),h.lineTo(512+_*230,256),h.closePath(),h.fillStyle="#32374c",h.fill(),h.strokeStyle="#151928",h.lineWidth=6,h.stroke(),h.lineWidth=1,h.strokeStyle="#53576a",h.stroke();let x=512+_*124;h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(x-21,112,42,8),h.fillStyle="#dae2e7",h.fillRect(x-13,125,26,4),h.beginPath(),h.moveTo(512+_*165,0),h.quadraticCurveTo(512+_*213,98,512+_*178,250),h.lineWidth=9,h.strokeStyle="#"+p.toString(16).padStart(6,"0"),h.stroke();let E=h.createRadialGradient(512+_*59,130,4,512+_*59,130,103);E.addColorStop(0,"#c6d5ff18"),E.addColorStop(.6,"#a2acdc07"),E.addColorStop(1,"#0b102400"),h.fillStyle=E,h.fillRect(300,0,424,256)}h.strokeStyle="#121626",h.lineWidth=3,h.beginPath(),h.moveTo(512,136),h.lineTo(512,256),h.stroke(),h.textAlign="center",h.fillStyle="#efeff4",h.font="italic 900 36px Arial",h.fillText(d,512,109,158),h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(470,115,84,4);let C=h.createLinearGradient(0,0,0,256);C.addColorStop(0,"#0a0f27bd"),C.addColorStop(.32,"#00000000"),C.addColorStop(.63,"#00000000"),C.addColorStop(.93,"#070916bc"),h.fillStyle=C,h.fillRect(0,0,1024,256),h.restore()}),t.bibPanel=s(c,new we({shininess:13,specular:1513504}),u,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=c}function Og(i,t,e=!1){i.packShoe=Iu(e,!0),t.packShoe=Cu()}var ur=Math.PI*2,bo=.0127,Qa=.057,Eu=50,kg=23,zg=Eu/kg,yu=i=>.039+Co.indexOf(i)*.00348,Mu=i=>i===50?Qa:.048;function Hg({front:i,rear:t}){let e=Mu(i),n=yu(t),s=[{x:e,y:.32,z:.03,r:i*bo/ur},{x:n,y:.344,z:.51,r:t*bo/ur},{x:n,y:0,z:.504,r:-11*bo/ur},{x:n,y:0,z:0,r:12*bo/ur}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let A=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(A),s[3].z=s[2].z+.095*Math.sin(A),Vg(!0,s).at(-1).distance<120*bo?r=A:o=A}return s}var Jl=Hg({front:Eu,rear:kg}),vu=vs.map(Hg);function Vg(i,t=Jl){let e=t.map(({y:r,z:o,r:a},A)=>{let l=t[(A+1)%t.length],c=l.y-r,u=l.z-o;return Math.atan2(u,c)-Math.acos((a-l.r)/Math.hypot(c,u))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:A}=t[r],l=e[(r+3)%4],c=Math.sign(A),u=c*((c*(e[r]-l)+ur)%ur),f=t[r].x??Qa,h=Math.ceil(Math.abs(u)*(i?4:8));for(let d=0;d<=h;d++){let m=l+u*d/h,p=Math.cos(m),g=Math.sin(m),C=o+p*A,_=a+g*A;d?s+=Math.abs(u*A)/h:r&&(s+=Math.hypot(C-n.at(-1).y,_-n.at(-1).z,f-n.at(-1).x)),n.push({x:f,y:C,z:_,ny:p,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function tM(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Ue(i,64,16);return t.colorSpace=pe,t.wrapS=Ke,t.magFilter=he,t.minFilter=Pe,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Kg(i,t,e){i.driveChain=Gg(e,Jl);let n=vu.map(s=>Gg(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new we({map:tM(),shininess:42,specular:3685698})}function Gg(i,t){let e=Vg(i,t),n=e.at(-1).distance,s=Math.round(n/(bo*2)),r=[],o=[],a=[],A=[],l=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:u,y:f,z:h,ny:d,nz:m,distance:p}of e)for(let g=0;g<4;g++){let C=l[g],_=l[(g+1)%4],x=(C[0]+_[0])*.5,E=(C[1]+_[1])*.5,y=r.length/3;for(let[I,M]of[C,_])r.push(u+I*.0031,f+d*M*.0042,h+m*M*.0042),o.push(x,E*d,E*m),a.push(p*s/n,M*.5+.5);y>=8&&A.push(y-8,y-7,y,y,y-7,y+1)}let c=new Lt;return c.setAttribute("position",new gt(r,3)),c.setAttribute("normal",new gt(o,3)),c.setAttribute("uv",new gt(a,2)),c.setIndex(A),c}function Yg(i){let t=i*Eu/(2*ur);return t-Math.floor(t)}function Wg(i,t,e){let n=F,s=Math.PI,r=2*s,o=1382691,a=3290691,A=1053207,l=15987695,c=9804450,u=16763909,f=[],h=!1,d=[],m=e?6:12,p=e?24:48,g=e?new we({vertexColors:!0,shininess:50}):new Js({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new we({vertexColors:!0,shininess:21,specular:3684410});function _(L,z){let Z=new Float32Array(3*L.attributes.position.count),Y=new xt(z);for(let it=0;it<Z.length;it+=3)Y.toArray(Z,it);L.setAttribute("color",new Yt(Z,3)),L.userData.teamPaint=z===u,(h?f:d).push(L)}function x(L,z=C,Z=d){let Y=Z;if(i[L]=es(Y),L==="carbonFork"||L==="carbonFrame"||L==="carbonWheel"){let it=new Uint8Array(i[L].attributes.position.count),ut=0;for(let rt of Y){let _t=ut+rt.attributes.position.count;rt.userData.teamPaint&&it.fill(1,ut,_t),ut=_t}i[L].setAttribute("teamPaint",new Yt(it,1))}t[L]=z;for(let it of Y)it.dispose();Y.length=0}function E(L,z,Z,Y,it=Z,ut=m,rt=!1){let _t=new n(...L),Ft=new n(...z).sub(_t),yt=_t.clone().addScaledVector(Ft,.5),ht=new ln(it,Z,Ft.length(),ut,1,!rt);ht.applyQuaternion(new Me().setFromUnitVectors(new n(0,1,0),Ft.normalize())),_(ht.translate(...yt.toArray()),Y)}function y(L,z,Z,Y,it=p){E([L-Z/2,0,0],[L+Z/2,0,0],z,Y,z,it,!0)}function I(L,z,Z,Y=10){let it=new jn(L.map(ut=>new n(...ut)));_(new fi(it,e?Math.ceil(Y*.65):Y,z,m),Z)}function M(L,z,Z,Y,it,ut,rt,_t=0){_(new An(1,m+2,e?5:8).scale(Y,it,ut).rotateX(_t).translate(L,z,Z),rt)}let B=[0,.32,.03],v=[0,.795,.147],S=[0,.712,-.442],b=[0,.868,-.395];E(B,v,.035,u,.022),E(v,[0,.93+.046,.185],.017,o,.014),E(B,S,.039,u,.031),E(S,b,.03,o,.024),E(v,b,.019,o,.025),h=!0,E(b,[0,.91,-.382],.018,a),E([0,.91,-.382],[0,.93,-.528],.021,a,.016),E([-.185,.93,-.528],[.185,.93,-.528],.015,a),h=!1,E([-.065,.32,.03],[.065,.32,.03],.036,o,.036,m,!0);for(let L of[-1,1]){let z=[L*.074,.344,.51],Z=[L*.045,.344,-.51],Y=L*.207;E(z,[L*.019,.728,.132],.009,u,.014),E(z,[L*.039,.32,.03],.01,o,.019),h=!0,E(Z,[L*.02,.712,-.442],.012,u,.021),h=!1,E([L*.019,.728,.132],v,.014,u,.017),E([L*.055,.344,.51],[L*.074,.344,.51],.015,c,.011,m,!0),h=!0,I([[L*.164,.93,-.528],[Y,.93,-.557],[Y,.914,-.607],[Y,.84,-.612],[Y,.789,-.535],[Y,.785,-.438]],.015,A,15),E([Y,.898,-.59],[Y,.96,-.617],.021,a,.014),M(Y,.952,-.613,.017,.016,.018,A),M(Y,.917,-.602,.021,.023,.031,a,.3),E([Y,.785,-.442],[Y,.785,-.436],.015,a,.015,m,!0),E([Y,.916,-.618],[Y,.812,-.637],.009,c,.005),e||(I([[Y,.923,-.56],[L*.149,.86,-.54],[L*.072,.829,-.34],[0,.755,-.415]],.002,A),h=!1,E([L*.023,.93+.046,.264],[L*.022,.944+.046,.106],.004,c)),h=!1}M(0,.95+.046,.208,.082,.021,.112,o,-.035),M(0,.945+.046,.113,.034,.017,.089,A),M(0,.949+.046,.278,.06,.008,.029,u);for(let[,L,z,Z]of Ra){let Y=Math.cos(Z),it=Math.sin(Z),ut=Math.sign(Z),rt=(Ft,yt,ht=0)=>[ht,L+Ft*Y-ut*yt*it,z+Ft*it+ut*yt*Y],_t=(Ft,yt,ht=.004,kt=a)=>E(Ft,yt,ht,kt,ht,e?4:6);_t(rt(-.135,.044),rt(.005,.044),.006),_t(rt(-.136,.044),rt(-.136,-.012));for(let Ft of[-.105,-.041])_t(rt(Ft,.04),rt(Ft,.068),.006,c);for(let Ft of[-1,1]){let yt=rt(-.116,0,Ft*.041),ht=rt(-.012,0,Ft*.041);_t(rt(-.127,.044),yt),_t(yt,ht),_t(ht,rt(.002,.044))}}let R=[.085,.302,.535];E([.078,.344,.51],R,.009,a,.013),E([.076,.344,.51],[.087,.344,.51],.011,c,.011,m,!0);for(let[L,z,Z]of[[-.51,.18,-.04],[.51,-.79,-.066]]){h=L<0;let Y=.344+.072*Math.cos(z),it=L+.072*Math.sin(z),ut=(Z-.034)/2;_(new Tn(.028+Math.abs(Z+.034),.026,.053).rotateX(z).translate(ut,Y,it),o),e||_(new Tn(.004,.012,.032).rotateX(z).translate(Z-.014,Y,it),c)}h=!1;let Q=d.reduce((L,z)=>L+z.attributes.position.count,0);function N(L){let z=L[2].x??.057,Z=[z+.016,L[2].y,L[2].z];for(let Y of[-.011,.011])E([R[0],R[1],R[2]+Y],[Z[0],Z[1],Z[2]+Y],.007,o);E([z+.008,L[2].y,L[2].z],Z,.014,a,.017,m,!0);for(let Y of[-1,1]){let it=z+Y*.007;E([it,L[2].y,L[2].z],[it,L[3].y,L[3].z],.006,a,.005)}for(let{y:Y,z:it,r:ut}of L.slice(2)){let rt=Math.abs(ut)-.003;E([z-.002,Y,it],[z+.002,Y,it],rt,A,rt,e?10:18,!0),E([z-.009,Y,it],[z+.009,Y,it],.007,c,.007,m,!0),E([z+.009,Y,it],[z+.011,Y,it],.004,A,.004,6,!0)}}N(Jl),x("carbonFrame",g);let G=i.carbonFrame,P=["position","normal"],W=P.map(L=>G.attributes[L].array.slice(Q*3)),U=vu.map(L=>{N(L);let z=es(d);for(let Y of d)Y.dispose();d.length=0;let Z=P.map(Y=>z.attributes[Y].array);return z.dispose(),Z}),V;G.userData.setGear=L=>{if(V===L)return;V=L;let z=U[L]??W;for(let Z=0;Z<P.length;Z++){let Y=G.attributes[P[Z]];Y.array.set(z[Z],Q*3),Y.clearUpdateRanges(),Y.addUpdateRange(Q*3,z[Z].length),Y.needsUpdate=!0}},Kg(i,t,e),lp(i,t,Q,U,W),x("carbonFork",t.rivalFrame,f);let J=L=>[0,L,0];E(J(-.134),J(.035),.037,l,.038,m,!0),E(J(-.102),J(-.045),.039,o),E(J(.014),J(.036),.039,u),E(J(.035),J(.067),.038,l,.029),E(J(.067),J(.085),.029,o,.016,m,!0),E(J(.085),J(.105),.009,u,.01,m,!0),x("bidon"),_(new $n(.329,.015,e?5:8,p).rotateY(s/2),A);let X=new ps([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([L,z])=>new wt(L,z)),p).rotateZ(s/2);_(X,a),y(0,.015,.085,c,m);for(let L of[-1,1]){let Y=function(it,ut){if(L>0){let rt=it.index.array;for(let _t=0;_t<rt.length;_t+=3)[rt[_t],rt[_t+1]]=[rt[_t+1],rt[_t]];it.computeVertexNormals()}_(it,ut)},z=-.034+L*9e-4,Z=(it,ut,rt,_t=0,Ft=r)=>new vi(it,ut,rt,1,_t,Ft).rotateY(-s/2).translate(z,0,0);Y(Z(.063,.08,e?18:36),11383477),Y(Z(.013,.027,e?12:24),a);for(let it=0;it<6;it++){let ut=r*it/6;Y(Z(.026,.064,3,ut,.17),5856868)}}for(let L=0;L<3;L++)for(let z of[-1,1]){let Z=r*L/3;_(new vi(.296,.307,e?4:8,1,Z,.39).rotateY(z*s/2).translate(z*.012,0,0),l),_(new vi(.296,.307,3,1,Z+.42,.105).rotateY(z*s/2).translate(z*.012,0,0),u)}let at=d[0].index.count;x("carbonWheel",Ba(C)),i.carbonWheel.userData.shadowIndices=at;for(let[L,z]of Co.entries())y(yu(z),z*.0127/r-.0016,.0016,L%2?c:7830918,e?10:20);y(.056,.016,.038,o,m);for(let L=0;L<5;L++){let z=r*L/5;E([.074,.013*Math.cos(z),.013*Math.sin(z)],[.076,.013*Math.cos(z),.013*Math.sin(z)],.003,c,.003,5,!0)}x("cassette");function H(L,z,Z,Y){for(let it of[-1,1])_(new vi(L,z,p).rotateY(it*s/2).translate(Z+it*.002,0,0),Y);E([Z-.002,0,0],[Z+.002,0,0],z,Y,z,p)}H(.073,.096,Qa,A),H(.096,.1,Qa,c),H(.056,.067,Mu(34),a),y(.06,.037,.022,a,m);for(let L=0;L<5;L++){let z=r*L/5,Z=(Y,it)=>[Y,it*Math.cos(z),it*Math.sin(z)];E(Z(.063,.025),Z(.06,.081),.014,a,.009),E(Z(.051,.078),Z(.07,.078),.004,c,.004,6,!0)}for(let L of[-1,1])E([L*.077,0,0],[L*.078,L*.169,0],.018,o,.012),E([L*.078,L*.169,0],[L*.114,L*.169,0],.007,c);x("crankset")}function qg(i,t,e){let n=new F(0,1,0),s=16777215,r=2106411,o=8949396,a=1315606,A=new we({vertexColors:!0,shininess:39,specular:5133148}),l=[],c=[],u=!1;function f(I,M){let B=new Float32Array(3*I.attributes.position.count),v=new xt(M);for(let S=0;S<B.length;S+=3)v.toArray(B,S);I.setAttribute("color",new Yt(B,3)),I.userData.teamPaint=M===s,(u?c:l).push(I)}function h(I,M,B,v,S=B,b=e?4:6){let R=new F(...I),Q=new F(...M),N=new ln(S,B,R.distanceTo(Q),b,1,!0),G=R.clone().lerp(Q,.5);N.applyQuaternion(new Me().setFromUnitVectors(n,Q.sub(R).normalize())),N.translate(...G.toArray()),f(N,v)}function d(I,M,B=l){let v=B;if(i[I]=es(v),t[I]=A,M){let S=new Uint8Array(i[I].attributes.position.count),b=0;for(let R of v){let Q=b+R.attributes.position.count;R.userData.teamPaint&&S.fill(1,b,Q),b=Q}i[I].setAttribute("teamPaint",new Yt(S,1)),t[I]=Ba(M)}for(let S of v)S.dispose();v.length=0}let m=[0,.32,.03],p=[0,.79,.15],g=[0,.86,-.39],C=[0,.945,-.533];for(let I of[-1,1]){let M=[I*.062,.344,.51],B=[I*.046,.344,-.51];if(h(M,p,.009,s,.015),h(M,m,.012,r,.023),u=!0,h(B,g,.011,s,.024),h(C,[I*.208,.945,-.533],.017,a),!e){let v=I*.208,S=new jn([new F(v,.945,-.533),new F(v,.922,-.603),new F(v,.85,-.613),new F(v,.795,-.54),new F(v,.79,-.435)]);f(new fi(S,7,.015,4),a),h([v,.911,-.599],[v,.962,-.62],.022,r,.014,5),h([v,.923,-.617],[v,.825,-.641],.008,o,.004,4)}u=!1}h(m,p,.033,s,.024),h(p,[0,.93+.046,.19],.018,r),h(p,g,.02,r,.026),u=!0,h(g,C,.018,r),u=!1,d("raceFork",A,c),f(new An(1,8,4).scale(.085,.026,.14).translate(0,.947+.046,.16),a),e||(h([.053,.344,.51],[.075,.344,.51],.063,o,.029,14),h([.063,.32,.03],[.078,.32,.03],.097,r,.097,20),h([.072,.416,.03],[.064,.399,.51],.004,o),h([.072,.224,.03],[.064,.234,.5],.004,o),h([.064,.234,.5],[.064,.344,.51],.014,r)),h(m,g,.039,s,.029),h([0,.666,-.176],[0,.674,-.182],.018,s),d("frameset",A);let _=[0,.344,.51],x=[0,.344,-.51];for(let[I,M,B,v=r]of[[_,p,.014,s],[_,m,.014],[p,g,.023],[p,m,.025,s],[m,g,.031,s],[p,[0,.95+.046,.19],.02],[g,x,.019,s],[g,C,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])h(I,M,B,v,B,3);d("bunchFrame",new De({vertexColors:!0}));let E=e?16:28;f(new $n(.327,.017,e?4:6,E).rotateY(Math.PI/2),a);let y=l[0].index.count;if(!e)for(let I of[-1,1]){h([I*.008,0,0],[I*.013,0,0],.278,3356483,.316,E);let M=l.at(-1),B=M.index.array;for(let v=0;v<B.length;v+=3){let S=B[v];B[v]=B[v+1],B[v+1]=S}M.computeVertexNormals()}h([-.05,0,0],[.05,0,0],.017,o),d("raceWheel"),i.raceWheel.userData.shadowIndices=y,i.distantWheel=new $n(.316,.028,3,12).rotateY(Math.PI/2),i.distantBall=new An(1,6,4)}function Xl(i,t,e,n){return new Le({side:Ln,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:Ze},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":o0)+`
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
  }`,fragmentShader:Vl+(e?kl:"")+Hl+(e?Ll+Nl:"")+`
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
  }`})}var fr=256,Qs=512,Jg=4,eM=48;function Xg(){let i={value:null},t={value:0},e,n,s,r,o,a;function A(){r=new Uint8Array(fr*Qs),o=new Float64Array(176),a=new Float32Array(176);let c=new Ue(r,fr,Qs,Je);c.wrapT=Ke,c.magFilter=c.minFilter=he,i.value=c}function l(c){if(c.weather!==2){e=null;return}r||A();let u=Math.floor((c.p.s-eM)*Jg),f=e!==c||c.time<n||u<s||u>=s+Qs;if(!f&&c.time===n&&u===s)return;let h=f||s!==u;if(f)r.fill(0),o.fill(NaN);else for(let d=s;d<u;d++){let m=(d&Qs-1)*fr;r.fill(0,m,m+fr)}s=u,t.value=c.p.s,e=c,n=c.time;for(let d of c.group){let m=d.id;if(d.s<t.value-50||d.s>t.value+84){o[m]=NaN;continue}let p=Math.max(-.26,Math.min(.26,Math.atan2(d.crossSpeed||0,Math.max(3,d.v)))),g=(d.s-.51*Math.cos(p))*Jg-.5,C=(d.x-.51*Math.sin(p))*32+fr/2-.5,_=o[m],x=a[m];if(o[m]=g,a[m]=C,!(g>_)||_>=u+Qs||g<u||g-_>Qs)continue;let E=Math.min(Math.floor(g),u+Qs-1);for(let y=Math.max(u,Math.floor(_)+1);y<=E;y++){let I=x+(C-x)*((y-_)/(g-_)),M=(y&Qs-1)*fr;for(let B=Math.max(0,Math.ceil(I-1.6));B<=Math.min(fr-1,I+1.6);B++){let v=(B-I)/1.6,S=M+B;r[S]=Math.min(255,r[S]+Math.round((1-v*v)*137))}h=!0}}h&&(i.value.needsUpdate=!0)}return{texture:i,focus:t,update:l}}import{direction as nM}from"./race.js";var ns=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],iM=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],Zg=ns.map((i,t)=>nM(i)+iM[t]*Math.PI/180);function jg(i){if(i<0||i>=900)return-1;let t=0;for(;ns[t+1]<=i;)t++;return t}function sM(i){let t=new Map,e=s=>{s?.dispose(),s?.image?.close?.()};function n(s){for(let[r,o]of t)s>=0&&r>=s&&r<s+3||(o.controller.abort(),e(o.texture),t.delete(r));if(!(s<0)){for(let r=s;r<Math.min(s+3,ns.length);r++){if(t.has(r))continue;let o={controller:new AbortController};t.set(r,o),o.ready=i(ns[r],o.controller.signal).then(a=>{t.get(r)!==o?e(a):o.texture=a}).catch(()=>{})}return t.get(s)?.ready}}return{move:n,get:s=>t.get(s)?.texture,count:()=>t.size}}function $g(i,t,e){let n=sM(async(l,c)=>{let u=await So("d618/"+l+".webp",t,c,1280,736),f=new Ye(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=he,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new wt},travel:{value:new wt}},r=new Jt(new An(450,32,18),new Le({side:en,uniforms:s,depthWrite:!1,depthTest:!1,blending:$r,blendSrc:pa,blendDst:ga,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
 vec3 projectRay(vec3 ray,float a,float advance){
 float x=atan(ray.x,-ray.z)+a;
 x=mod(x+3.141593,6.283185)-3.141593;
 float y=asin(ray.y)+.053;
 // A distant hillside has much less optical flow than a roadside hedge.
 float depth=mix(115.,30.,smoothstep(.12,.92,abs(x))*(1.-smoothstep(.02,.44,y)));
 float scale=1.-clamp(advance/depth,-.29,.29);
 vec2 uv=vec2(.5,.60869565)+vec2(x/2.792527,-y/1.605703)*scale;
 float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
 return vec3(uv,smoothstep(0.,.045,edge));
 }
 void main(){
 vec3 ray=normalize(v);
 vec3 a=projectRay(ray,axis.x,travel.x),b=projectRay(ray,axis.y,travel.y);
 vec3 col=mix(texture2D(first,a.xy).rgb,texture2D(second,b.xy).rgb,blend);
 gl_FragColor=vec4(col,alpha*mix(a.z,b.z,blend)*smoothstep(-.115,-.022,ray.y));
 }`}));r.renderOrder=-5;let o=new Xn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let A=(l,c,u=!1)=>{let f=jg(l);n.move(f);let h=n.get(f),d=n.get(f+1);if(a.hidden=!(r.visible=!u&&f>=0&&!!(h||d)),s.first.value=h||d||null,s.second.value=d||h||null,!r.visible)return!1;r.position.copy(c.position);let m=h?f:f+1,p=d?f+1:f,g=(l-ns[f])/(ns[f+1]-ns[f]);return s.blend.value=rn.smoothstep(g,.28,.72),s.axis.value.set(Zg[m],Zg[p]),s.travel.value.set(l-ns[m],l-ns[p]),s.alpha.value=1-rn.smoothstep(l,817,900),l<817};return A.ready=n.move(jg(e)),A}var Zl=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var dr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},mb=new Uint8Array([0]),Dn=[171,75,84,88,32,50,48,187,13,10,26,10];function tm(i){return new TextDecoder().decode(i)}function em(i){let t=new Uint8Array(i.buffer,i.byteOffset,Dn.length);if(t[0]!==Dn[0]||t[1]!==Dn[1]||t[2]!==Dn[2]||t[3]!==Dn[3]||t[4]!==Dn[4]||t[5]!==Dn[5]||t[6]!==Dn[6]||t[7]!==Dn[7]||t[8]!==Dn[8]||t[9]!==Dn[9]||t[10]!==Dn[10]||t[11]!==Dn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new dr(i,Dn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),A=s._nextUint32(),l=s._nextUint64(),c=s._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new dr(i,Dn.length+n,u,!0);for(let J=0,X=Math.max(e.levelCount,1);J<X;J++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let h=new dr(i,r,o,!0);h._skip(4);let d=h._nextUint16(),m=h._nextUint16(),p=h._nextUint16(),g=h._nextUint16(),C={vendorId:d,descriptorType:m,versionNumber:p,colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},_=(g/4-6)/4;for(let J=0;J<_;J++){let X={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&X.channelType?(X.sampleLower=h._nextInt32(),X.sampleUpper=h._nextInt32()):(X.sampleLower=h._nextUint32(),X.sampleUpper=h._nextUint32()),C.samples[J]=X}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new dr(i,a,A,!0);for(;x._offset<A;){let J=x._nextUint32(),X=x._scan(J),at=tm(X);if(e.keyValue[at]=x._nextUint8Array(J-X.byteLength-1),at.match(/^ktx/i)){let H=tm(e.keyValue[at]);e.keyValue[at]=H.substring(0,H.lastIndexOf("\0"))}x._skip(J%4?4-J%4:0)}if(c<=0)return e;let E=new dr(i,l,c,!0),y=E._nextUint16(),I=E._nextUint16(),M=E._nextUint32(),B=E._nextUint32(),v=E._nextUint32(),S=E._nextUint32(),b=[];for(let J=0,X=Math.max(e.levelCount,1);J<X;J++)b.push({imageFlags:E._nextUint32(),rgbSliceByteOffset:E._nextUint32(),rgbSliceByteLength:E._nextUint32(),alphaSliceByteOffset:E._nextUint32(),alphaSliceByteLength:E._nextUint32()});let R=l+E._offset,Q=R+M,N=Q+B,G=N+v,P=new Uint8Array(i.buffer,i.byteOffset+R,M),W=new Uint8Array(i.buffer,i.byteOffset+Q,B),U=new Uint8Array(i.buffer,i.byteOffset+N,v),V=new Uint8Array(i.buffer,i.byteOffset+G,S);return e.globalData={endpointCount:y,selectorCount:I,imageDescs:b,endpointsData:P,selectorsData:W,tablesData:U,extendedData:V},e}var Fa,Oe,To,Ri,Bu={env:{emscripten_notify_memory_growth:i=>{To=new Uint8Array(Oe.exports.memory.buffer),Ri=new DataView(To.buffer)}}},im=class{init(){return Fa||(typeof fetch<"u"?Fa=fetch(`data:application/wasm;base64,${nm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Bu)).then(this._init):Fa=WebAssembly.instantiate(Buffer.from(nm,"base64"),Bu).then(this._init),Fa)}_init(i){Oe=i.instance,Bu.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Oe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Oe.exports.malloc(e);if(To.set(i,n),t===0&&(t=Number(Oe.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Oe.exports.free(n);let a=[];for(let u of this.decodeStreaming([i]))a.push(u);if(a.length===1)return a[0];let A=a.reduce((u,f)=>u+f.byteLength,0),l=new Uint8Array(A),c=0;for(let u of a)l.set(u,c),c+=u.byteLength;return l}let s=Oe.exports.malloc(t),r=Oe.exports.ZSTD_decompress(s,t,n,e),o=To.slice(s,s+r);return Oe.exports.free(n),Oe.exports.free(s),o}*decodeStreaming(i){if(!Oe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Oe.exports.ZSTD_DStreamInSize(),e=Oe.exports.malloc(t),n=Oe.exports.ZSTD_DStreamOutSize(),s=Oe.exports.malloc(n),r=Oe.exports.ZSTD_createDCtx(),o=4,a=4,A=Oe.exports.malloc(12),l=Oe.exports.malloc(12),c=0;for(let u of i){let f=Oe.exports.malloc(u.byteLength);for(To.set(u,f),Ri.setInt32(A,f,!0),Ri.setInt32(A+o,u.byteLength,!0),Ri.setInt32(A+o+a,0,!0);Ri.getUint32(A+o+a,!0)<Ri.getUint32(A+o,!0);){Ri.setInt32(l,s,!0),Ri.setInt32(l+o,n,!0),Ri.setInt32(l+o+a,0,!0),c=Oe.exports.ZSTD_decompressStream(r,l,A);let h=Ri.getUint32(l+o+a,!0);yield To.slice(s,s+h)}Oe.exports.free(f)}if(Oe.exports.ZSTD_freeDCtx(r),Oe.exports.free(e),Oe.exports.free(s),Oe.exports.free(A),Oe.exports.free(l),c!==0)throw new Error("Incomplete stream, more data expected.")}},nm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var sm="display-p3",rm="display-p3-linear";var Eb={...me.spaces[pe],outputColorSpaceConfig:{drawingBufferColorSpace:pe,toneMappingMode:"extended"}};var hM=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),uM=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Su=new WeakMap,wu=0,bu,is=class i extends Ki{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Zl,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Xs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Xs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(uM),s=e.loadAsync(hM)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),A=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([A])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),l})}),wu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),wu++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Xs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Su.has(t))return Su.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:A,type:l,dfdFlags:c}}=t;if(n==="error")return Promise.reject(s);let u;if(e.faceCount===6)u=new Wr(r,A,l);else{let f=r[0].mipmaps;u=e.layerCount>1?new ta(f,o,a,e.layerCount,A,l):new ds(f,o,a,A,l)}return u.minFilter=r[0].mipmaps.length===1?he:Pe,u.magFilter=he,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=Jm(e),u.premultiplyAlpha=!!(c&1),u}async _createTexture(t,e={}){let n=em(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return pM(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(A=>this._createTextureFrom(A.data,n));return Su.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),wu--}};is.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};is.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};is.EngineFormat={RGBAFormat:sn,RGBA_ASTC_4x4_Format:ji,RGB_BPTC_UNSIGNED_Format:co,RGBA_BPTC_Format:ys,RGBA_ETC2_EAC_Format:rr,RGBA_PVRTC_4BPPV1_Format:_s,RGBA_S3TC_DXT5_Format:Zi,RGB_ETC1_Format:so,RGB_ETC2_Format:sr,RGB_PVRTC_4BPPV1_Format:io,RGBA_S3TC_DXT1_Format:Xi};is.EngineType={UnsignedByteType:te,HalfFloatType:nn,FloatType:Xe};is.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:C,height:_,hasAlpha:x,format:E,type:y,dfdFlags:I}=A(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:C,height:_,hasAlpha:x,format:E,type:y,dfdFlags:I}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function a(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function A(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=m.getWidth(),_=m.getHeight(),x=m.getLayers()||1,E=m.getLevels(),y=m.getFaces(),I=m.getHasAlpha(),M=m.getDFDFlags(),{transcoderFormat:B,engineFormat:v,engineType:S}=u(g,C,_,I);if(!C||!_||!E)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let b=[],R=[];for(let Q=0;Q<y;Q++){let N=[];for(let G=0;G<E;G++){let P=[],W,U;for(let J=0;J<x;J++){let X=m.getImageLevelInfo(G,J,Q);Q===0&&G===0&&J===0&&(X.origWidth%4!==0||X.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(W=X.origWidth,U=X.origHeight):(W=X.width,U=X.height);let at=new Uint8Array(m.getImageTranscodedSizeInBytes(G,J,0,B)),H=m.transcodeImage(at,G,J,Q,B,0,-1,-1);if(S===s.HalfFloatType&&(at=new Uint16Array(at.buffer,at.byteOffset,at.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");P.push(at)}let V=h(P);N.push({data:V,width:W,height:U}),R.push(V.buffer)}b.push({mipmaps:N,width:C,height:_,format:v,type:S})}return p(),{faces:b,buffers:R,width:C,height:_,hasAlpha:I,dfdFlags:M,format:v,type:S}}let l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:l.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[o.UASTC]:l.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function u(d,m,p,g){let C=c[d];for(let _=0;_<C.length;_++){let x=C[_];if(x.if&&!i[x.if]||!x.basisFormat.includes(d)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(m)&&f(p)))continue;let E=x.transcoderFormat[g?1:0],y=x.engineFormat[g?1:0],I=x.engineType[0];return{transcoderFormat:E,engineFormat:y,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let m=0;for(let C=0;C<d.length;C++){let _=d[C];m+=_.byteLength}let p=new Uint8Array(m),g=0;for(let C=0;C<d.length;C++){let _=d[C];p.set(_,g),g+=_.byteLength}return p}};var fM=new Set([sn,nr,hn,Je]),dM=new Set([91]),Tu={109:sn,103:hn,100:Je,97:sn,83:hn,76:Je,91:sn,43:sn,37:sn,22:hn,16:hn,15:Je,9:Je,123:nr,122:nr,152:rr,148:sr,153:ro,154:oo,155:or,156:ao,1000066e3:ji,158:ji,157:ji,1000066004:Es,166:Es,165:Es,134:Xi,133:Xi,132:xs,131:xs,138:Zi,137:Zi,140:Ao,139:lo,142:ho,141:ar,146:ys,145:ys,1000054005:_s,1000054001:_s,1000054004:ir,1000054e3:ir},pr={109:Xe,103:Xe,100:Xe,97:nn,83:nn,76:nn,91:Ji,43:te,37:te,22:te,16:te,15:te,9:te,123:eo,122:no,152:te,148:te,153:te,154:te,155:te,156:te,1000066e3:nn,158:te,157:te,1000066004:nn,166:te,165:te,134:te,133:te,132:te,131:te,138:te,137:te,140:te,139:te,142:te,141:te,146:te,145:te,1000054005:te,1000054001:te,1000054004:te,1000054e3:te};async function pM(i){let{vkFormat:t}=i;if(Tu[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);pr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(bu||(bu=new Promise((o,a)=>{let A=new im;A.init().then(()=>o(A),a)})),e=await bu);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),A=Math.max(1,i.pixelHeight>>o),l=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,c=i.levels[o],u;if(i.supercompressionScheme===0)u=c.levelData;else if(i.supercompressionScheme===2)u=e.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;pr[t]===Xe?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):pr[t]===nn||pr[t]===Ji?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):pr[t]===eo||pr[t]===no?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:A,depth:l})}let s=i.levelCount===0||n.length>1,r;if(fM.has(Tu[t]))r=i.pixelDepth===0?new Ue(n[0].data,i.pixelWidth,i.pixelHeight):new kr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?to:Re,r.magFilter=Re,r.generateMipmaps=i.levelCount===0,r.normalized=dM.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let A=[];for(let l of n){let c=l.data.length/6;A.push({data:l.data.subarray(a*c,(a+1)*c),width:l.width,height:l.height})}o.push({mipmaps:A,width:i.pixelWidth,height:i.pixelHeight})}r=new Wr(o)}else r=new ds(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Pe:he,r.magFilter=he}return r.type=pr[t],r.format=Tu[t],r.colorSpace=Jm(i),r.needsUpdate=!0,r}function Jm(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?pe:Ks:t.colorPrimaries===10?t.transferFunction===2?sm:rm:t.colorPrimaries===0?ti:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),ti)}var ss=[["VELOCE",16764672,1514022],["SERRA",1662919,6479866],["NORD",16466225,2629691],["OCTANE",16447726,1666214],["AZUR",1029791,1322569],["MAUVE",7681979,16762010],["ROSEL",16138630,5707576],["RIVAGE",2042952,14937589],["SAPIN",2524498,11597209],["MISTRAL",16742692,2764613],["CIME",12774433,1651011],["VAREN",3882883,16301384],["ORBE",6537976,2434390],["CARMIN",10820918,16107908],["LUMEN",16773090,15220274],["OC\xC9AN",32392,13235199],["ALTO",13016306,3613294],["BRUME",3755104,7468238],["VALL\xC9E",11128758,1201741],["HAUTE",16142881,16374903],["\xC9LAN",1187123,16327538],["SOLIS",16756036,9780260]];function Xm(i){return i===0?17:i===16?1:i+1}var Nt={};function La(i,t,e,n=0,s=1){let r=new vn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Nt[t]=e}function Na(i,t,e,n,s){return i.setAttribute("tile",new Fn(new Float32Array(160),1)),t.map=new gn(e),t.map.colorSpace=pe,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function Zm(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Na(i.sleeve,new De,Op(ss),4,6);t&&(s.map.anisotropy=1),Nt.sleeve=s}function gM(i,t){let e=Pp(),n=zp(e),s=t?24:40,r=[],o=[],a=[],A=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];A.forEach(([d,m,p],g)=>{for(let C=0;C<=s;C++){let _=(C/s-.5)*Math.PI*2,x=r.length/3,E=Math.max(0,Math.cos(_)),y=Math.abs(_)<1.32?Math.cos(_*Math.PI/.88)**2:0,I=g===5?1:g===4?.36:0,M=y*(g===5||g===6?.006:g===4?.002:0),B=y*(.007*I+.0025*Math.max(0,1-Math.abs(d-.098)/.065)),v=.002*Math.cos(_*7.14)*Math.max(0,1-d/.18),S=-.012*Math.exp(-_*_*7)*Math.exp(-((d-.39)**2)*90),b=.004*Math.sin(53*d+Math.abs(_)*5)*Math.sin(d*6);r.push(Math.sin(_)*(m+B),d-M,(p+B)*Math.cos(_)+.027*Math.sin(d*6)+E*(v+S+b)),a.push(C/s,d/.52),g&&C&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),i.jersey=new Lt,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new gt(r,3)),i.jersey.setAttribute("uv",new gt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let l=document.createElement("canvas");l.width=2048,l.height=1536;let c=l.getContext("2d"),u=d=>"#"+d.toString(16).padStart(6,"0");ss.forEach(([d,m,p],g)=>{c.save(),c.translate(g%4*512,Math.floor(g/4)*256),c.beginPath(),c.rect(0,0,512,256),c.clip(),c.fillStyle=u(m),c.fillRect(0,0,512,256),c.fillStyle=u(p),c.fillRect(0,0,512,11),c.save();for(let E of[-1,1])c.save(),c.translate(256,0),c.scale(E,1),c.beginPath(),c.moveTo(107,256),c.bezierCurveTo(81,173,155,95,37,0),c.lineTo(169,0),c.lineTo(214,256),c.closePath(),c.fill(),c.lineWidth=2,c.strokeStyle="rgba(250,252,255,.65)",c.stroke(),c.restore();if(g%4===1)for(let E=0;E<5;E++)c.beginPath(),c.moveTo(123+E*17,0),c.lineTo(218+E*9,74),c.lineTo(132+E*17,0),c.fill();else if(g%4===2)c.fillRect(0,24,512,26),c.fillRect(0,54,512,5);else if(g%4===3){c.globalAlpha=.17;for(let E=14;E<236;E+=17)for(let y=151;y<386;y+=15)c.beginPath(),c.arc(y+Math.sin(E)*5,E,2+E*.008,0,2*Math.PI),c.fill()}c.restore(),c.fillRect(0,236,512,20),c.save(),g%4===1&&c.transform(1,-.17,0,1,0,46),g%4===2&&c.transform(1,.12,0,1,0,-30),c.fillRect(0,148,512,9+g%3*6),c.fillRect(0,141,512,3),g%4===3&&(c.fillRect(0,8,512,51),c.fillRect(0,60,512,2)),c.restore();let C=c.createLinearGradient(161,0,351,0);C.addColorStop(0,"rgba(0,0,18,.28)"),C.addColorStop(.5,"rgba(3,3,3,0)"),C.addColorStop(1,"rgba(0,0,18,.28)"),c.fillStyle=C,c.fillRect(0,0,512,256);let _=E=>(E>>16)*.3+(E>>8&255)*.59+(E&255)*.11>143?"#111423":"#fffdf7";c.fillStyle=_(m),c.textAlign="center",c.font="italic 900 38px Arial",c.save(),c.translate(256,112),c.scale(153/c.measureText(d).width,1),c.fillText(d,0,0),c.restore(),c.font="bold 10px Arial",c.fillText("R A C I N G",256,125);for(let E of[6,506])c.save(),c.translate(E,0),c.font="italic 900 29px Arial",c.fillText(d,0,107,124),c.font="bold 10px Arial",c.fillText("C Y C L I S M E",0,121,80),c.fillRect(-58,70,25,4),c.fillRect(33,70,25,4),c.fillStyle="rgba(9,15,30,.43)",c.fillRect(-1.5,11,3,226),c.fillStyle="rgba(255,255,255,.36)",c.fillRect(1.5,11,1.5,226),c.fillRect(-3,22,6,11),c.restore();Hp(c,g,c.fillStyle,u(p),_(p));let x=c.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),c.fillStyle=x,c.fillRect(147,163,218,78),c.fillStyle="rgba(0,0,0,.16)",c.fillRect(150,168,212,3);for(let E of[221,291])c.fillRect(E,168,2,70);c.fillStyle="rgba(255,255,255,.2)",c.fillRect(150,171,212,2),c.drawImage(n,0,0),c.restore()}),Nt.jersey=Na(i.jersey,new qr({roughness:.8,side:re}),l,4,6),t||(Nt.jersey.normalMap=e,Nt.jersey.normalScale.set(.85,.85));let f=document.createElement("canvas");f.width=2048,f.height=968;let h=f.getContext("2d");h.textAlign="center",h.font="900 72px Arial";for(let d=0;d<176;d++){let m=d%16*128,p=Math.floor(d/16)*88;h.fillStyle="#faf8ee",h.fillRect(m,p,128,88),h.fillStyle="#cd301b",h.fillRect(m,p,128,13),h.save(),h.fillStyle="white",h.font="900 10px Arial",h.fillText("PYR\xC9N\xC9ES",m+64,p+11),h.restore(),h.fillStyle="#333746";for(let C of[7,121])for(let _ of[6,81])h.beginPath(),h.arc(m+C,p+_,3,0,2*Math.PI),h.fill(),h.save(),h.fillStyle="#ffffff",h.fillRect(m+C-1.5,p+_-1.5,3,1.5),h.restore();let g=h.createLinearGradient(m,p,m+65,p+32);g.addColorStop(0,"#20202938"),g.addColorStop(.39,"#00000000"),g.addColorStop(.47,"#21243a22"),g.addColorStop(.6,"#00000000"),h.fillStyle=g,h.fillRect(m,p,128,88),h.fillStyle="#101421",h.fillText(String(Xm(d)),m+64,p+78,114)}for(let d of[1,-1]){let m=new vn(1,1,t?5:8,t?3:6),p=m.attributes.position;for(let C=0;C<p.count;C++){let _=.101+p.getY(C)*.095+d*p.getX(C)*.008,x=d*.475+p.getX(C)*.81,E=A.findIndex(([b])=>b>=_),y=A[E-1],I=A[E],M=(_-y[0])/(I[0]-y[0]),B=y[1]+M*(I[1]-y[1]),v=y[2]+M*(I[2]-y[2]),S=.0045*Math.cos(p.getX(C)*Math.PI)*(.6+.4*Math.sin(12*p.getX(C)+5*p.getY(C)));p.setXYZ(C,(B+.006+S)*Math.sin(x),_,(v+.007+S)*Math.cos(x)+.027*Math.sin(_*6))}m.computeVertexNormals();let g=d===1?"number":"numberLeft";i[g]=m,Nt[g]=Na(m,new De,f,16,11)}Nt.numberLeft.map=Nt.number.map}async function jm(i,t,e,n){let s=new is().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(C){return console.warn(C),new Zs().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),A0()]);gM(t,n),mM(t),IM(t);let[a,A,l,c,u,f,h,d]=await o;s.dispose();for(let g of[a,A,l,c,u,f,h,d])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=pe,g.anisotropy=4);f.wrapS=f.wrapT=Ke,e.map=f,Nt.meadow=lg(h,n);let m=new tn({map:a,alphaTest:.33,side:re,vertexColors:!0});if(A){A.anisotropy=n?1:4;let g=Np(A,n);for(let C=0;C<4;C++)t["crown"+C]=Lp(C,n),Nt["crown"+C]=g}let p=pp;for(let g=0;g<4;g++)La(t,"leaf"+g,m,p[g]+.009,p[g+1]-.009),t["leaf"+g].setAttribute("color",new gt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));La(t,"fans",new tn({map:l,alphaTest:.35,side:re})),Nt.supporters=Nt.fans.clone(),Nt.supporters.map=c,Nt.railfans=d&&Nt.fans.clone(),d&&(Nt.railfans.map=d),Nt.wall=new De({map:u,side:re,vertexColors:!0}),Nt.slate=W0(),Nt.paving=X0(f)}function mM(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new gn(t);n.colorSpace=pe,n.anisotropy=4,La(i,"banner",new De({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,A,l],c)=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=A,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(l,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let u=r.createLinearGradient(0,0,0,256);for(let[f,h]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])u.addColorStop(f,"rgba(10,13,27,"+h+")");r.fillStyle=u,r.fillRect(0,0,1024,256);for(let f of[17,256,512,768,1007])for(let h of[18,238]){r.save(),r.translate(f,h),r.scale(1,h===18?1:-1);for(let d of[-1,1]){let m=d*68,p=r.createLinearGradient(0,0,m,78);p.addColorStop(0,"#11152945"),p.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(m*.15,39,m,78),r.quadraticCurveTo(m*.32,33,0,0),r.fillStyle=p,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[d,m]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,d,0,2*Math.PI),r.fillStyle=m,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new gn(s);o.colorSpace=pe,o.anisotropy=4,Nt.sponsor=new De({map:o,side:re,vertexColors:!0}),Nt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function IM(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,A=r.height,l=t==="gate64000";o.fillStyle=l?"#bd122b":"#ffcf00",o.fillRect(0,0,a,A),o.fillStyle=l?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,A*.66,a,A*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,A-14);let c=new gn(r);c.colorSpace=pe,c.anisotropy=4,La(i,t,new tn({map:c}))}}function $m(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let A=new gn(o);return A.colorSpace=pe,A.anisotropy=4,La(i,r,new tn({map:A})),r}import{at as In,roundabout as jl,roadSlope as rI,rollBend as oI,direction as Kn,angle as iA,clamp as pi,places as tI,verge as ii,section as $l,shoulder as mn}from"./race.js";var Un=F,rs=Math.PI,Qn=1382439,Ve=16119278,xM=16764672,eI=ss.map(i=>i[1]),oe=new pn,Ro=new Un,Pa=new Un,Di=new Me,aI=new dn,sA=new se,rA=new se,Yn=new xt,_M=new Un(0,1,0),_e=new Un;function un(i,t=0,e=0,n=0,s=!0){if(i>65e3)return op(oe,i-65e3,t,e,n);let r=Math.min(0,i);i=pi(i,0,65e3);let o=Kn(i);oe.position.set(In(i,0)+t*Math.cos(o),In(i),In(i,1)-t*Math.sin(o)),oe.rotation.set(Math.atan(rI(i)),o+n,e,"YXZ"),r&&oe.translateZ(-r),s&&oe.updateMatrix()}var Te={ball:new An(1,10,7),bar:new ln(1,1,1,7),box:new Tn,wheel:new $n(.317,.026,5,24).rotateY(rs/2),pine:new ra(1,1,9),shadow:new vn(2,2).rotateX(-rs/2)};for(let[i,t]of Object.entries({sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]}))Te[i]=new ps(t.map(([e,n])=>new wt(n,e-.5)),12);var Lu=new De,EM=Xp(),Oa=class extends Xn{constructor(t){super(),this.n=t,this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){this.n!==1700&&(t.computeBoundingSphere(),(t.material===Nt.stone||t.material===Nt.crown0)&&(t.selectRocks=I0(t)),t.frustumCulled=!0),t.geometry.attributes.trim&&(t.geometry.attributes.trim.needsUpdate=!0),t.geometry.attributes.bib&&(t.geometry.attributes.bib.needsUpdate=!0),t.geometry.attributes.tile&&(t.geometry.attributes.tile.needsUpdate=!0);for(let e of[t.instanceMatrix,t.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,t.count*e.itemSize),e.needsUpdate=!0}}addPart(t,e,n=!1){let s=this.parts[t];if(!s){let A=this.n===1700?["ball","bar","shadow","distantBall"].includes(t)?1700:160:t==="box"||t==="bar"||t==="scree"?this.n:160;s=this.parts[t]=new qs(Te[t],Nt[t]||(t==="shadow"?EM:Lu),A),this.lighting&&t!=="shadow"&&(s.material===Lu&&(s.material=this.riderPaint),this.lighting.attach(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number"&&t!=="numberLeft";let l=s.geometry.userData.shadowIndices;!Dt&&this.n===1700&&s.castShadow?nu(s):l&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,l),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}n||sA.compose(Ro,Di,Pa),s.setMatrixAt(s.count,rA.multiplyMatrices(oe.matrix,sA)),(t==="carbonWheel"||t==="raceWheel")&&this.spokes.add(rA,this.speed,t==="carbonWheel");let r=s.geometry.attributes.trim;r&&(Yn.set(this.helmetTrim),r.setXYZ(s.count,Yn.r,Yn.g,Yn.b));let o=s.geometry.attributes.bib;o&&o.setX(s.count,this.riderId);let a=s.geometry.attributes.tile;a&&a.setX(s.count,e),s.setColorAt(s.count++,Yn.set(a?Ve:e)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count)}shape(t,e,n,s,r,o,a,A,l=0,c=0,u=0,f=0){if(Pa.set(o,a,A),t==="carbonFork"||t==="raceFork")Ro.copy(Fs.offset),Di.copy(Fs.rotation);else{Ro.set(n,s,r);let h=t==="carbonWheel"||t==="raceWheel";if(l===0&&c===0&&u===0)Di.identity();else{let d=h?"YXZ":t==="jersey"||t==="bunchJersey"||t==="number"||t==="numberLeft"?"ZXY":"XYZ";Di.setFromEuler(aI.set(l,c,u,d))}h&&r<0?Fs.orient(Di):(t==="leftGlove"||t==="rightGlove")&&Fs.orient(Di,f)}this.addPart(t,e)}rod(t,e,n,s,r="bar"){_e.subVectors(n,e);let o=_e.length();Ro.lerpVectors(e,n,.5),Pa.set(s,o,s),_e.divideScalar(o||1),r==="sleeve"?Gp(Di,_e):Di.setFromUnitVectors(_M,_e),this.addPart(r,t)}};function yM(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return un(s,r),{point:new Un(0,1.294,.018).applyMatrix4(oe.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var Fs=Sl(),MM=Kl(),vM=Kl(),nI=new Un(0,.32,.03),tA=new Un,Qu=new Un,BM=new Un,SM=new Un,wM=new Un,bM=new Un;function TM(i,t,e,n,s,r,o,a,A){i.riderId=t.id,i.speed=t.v;let l=t.s,c=t.phase,u=eI[t.team%eI.length],f=[12813145,15838849,9721139,14259559][t.id%4],h=ss[t.team][t.id%2?1:2],d=t===e.p?A:oI(l,t.x,t.v,t.id),m=pi(-Math.atan2(t.crossSpeed||0,Math.max(3,t.v)),-.26,.26),p=t===r?.helper,g=r&&(p||!t.id)?r.side*(p?-1:1):0,C=g?Math.sin(Math.PI*r.u):0,_=Ig(t),x=_?.reach||0,E=t.id?.925+t.id*37%15*.01:1,y=t.id?.955+t.id*11%10*.01:1,I=g&&!p&&e.bottles<2?Mg(r.u):0,M=(t.posture??(t.tuck?1:0))*(1-x)*(1-I)+1.32*I+(_?.lean??0),B=pi(Math.atan(d*t.v*t.v/9.81),-.48,.48),v=t.id?g||_?0:mg(t,e.time,B,M):nA*(1-x)*(1-C)*(1-.55*M),S=U0(t,M,Math.max(x,I,C),y,e.time,v,B),{sway:b,lift:R,shift:Q,pitch:N,roll:G,twist:P,torso:W,headX:U}=S,V=S.sy+.036,J=S.sz,X=t.bank||0,at=Math.atan((d+X*9.81/Math.max(12,t.v*t.v))*1.02),H=Math.abs(l-eA)>(Dt?5:23);if(un(l,t.x,0,m,!1),s0(oe,l,i.roadSections),oe.updateMatrix(),e.weather){let ht=t.id*6,kt=oe.matrix.elements;for(let zt=0;zt<3;zt++)i.tracks[ht+zt]=kt[12+zt]+.51*kt[8+zt],i.tracks[ht+3+zt]=kt[8+zt]}if(i.shape("shadow",Ve,.14,.03,0,.49,1,1.1),!H){i.shape("shadow",Ve,.03,.016,0,.17,1,.89);for(let ht of[-.51,.51])i.shape("shadow",Ve,0,.005,ht,.084,1,.235)}if(S.free>0&&!H){let ht=.098*S.free*S.free;i.shape("shadow",Ve,.25*S.support,.036,-.14+Math.min(S.travel,.21),ht,1,1.55*ht)}oe.rotation.z=B+S.rock+X+(t.windLean||0),oe.updateMatrix();let{shape:L,rod:z,ball:Z}=i;t.id||Kd(t,e.gels,L,S),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(oe.rotation.z,u,f,Math.abs(t.s-e.p.s),a),a=i.mirror),a&&a.bike(oe.matrix,at,S);let Y=t.id===i.closeBike;if(H||(Fs.turn(at),L(!t.id||Y?"carbonFork":"raceFork",t.id?h:16763909,0,0,0,1,1,1)),H){L("bunchFrame",h,0,0,0,1,1,1);for(let ht of[-.51,.51])L("distantWheel",Qn,0,.344,ht,1,1,1)}else if(!t.id||Y){Y?(Te.rivalFrame.userData.setGear(t.gear),L("rivalFrame",h,0,0,0,1,1,1)):(Te.carbonFrame.userData.setGear(t.gear),L("carbonFrame",Ve,0,0,0,1,1,1),Nt.driveChain.map.offset.x=t.links==null?Yg(c):t.links/2,L("driveChain",Ve,0,0,0,1,1,1),i.parts.driveChain.geometry=Te.driveChain.userData.select(t.gear)),L("cassette",Ve,0,.344,.51,1,1,1,-(t.cassetteAngle??c*zg)),L("crankset",Ve,0,.32,.03,1,1,1,rs-c);for(let ht of[-.51,.51])L("carbonWheel",Y?h:16763909,0,.344,ht,1,1,1,-(t.wheelAngle??l/.344))}else{L("frameset",h,0,0,0,1,1,1);let ht=-(t.wheelAngle??l/.344);for(let kt of[-.51,.51])L("raceWheel",Ve,0,.344,kt,1,1,1,ht)}if(H?L("distantBall",Qn,b,1.024+R,.158-Q,.176,.125,.14):L("bibPanel",t.team,b,1.034+R,.158-Q,1,1,1,S.hipPitch,S.hipYaw,S.hipRoll),L(H||Dt&&!o?"bunchJersey":"jersey",t.team,b,1.063+R,.166-Q,E,W,1,N,P,G),Math.abs(l-eA)<15)for(let ht of[-1,1])L(ht===1?"number":"numberLeft",t.id,b,1.063+R,.166-Q,E,W,1,N,P,G);for(let ht of[-1,1]){let kt=Bg(c,ht,R,Q,b,S.kneeOpen,S,ht<0?MM:vM),{hip:zt,knee:Kt,ankle:Ee,pedal:ce,shoe:xe,pitch:Ie}=kt;a&&(a.limb(zt,Kt,.081),a.limb(Kt,Ee,.053,!0),a.limb(Ee,xe,.052),a.limb(nI,ce,.019)),o?n.add(oe.matrix,kt,ht,f,u):(z(f,zt,Kt,1,"bunchThigh"),z(f,Kt,Ee,1,"bunchCalf"),H||z(u,tA.lerpVectors(zt,Kt,.59),Qu.lerpVectors(zt,Kt,.65),1,"cuff")),H?L("distantBall",Ve,xe.x,xe.y+.025,xe.z+.021,.052,.049,.137,Ie):L(t.id?"packShoe":"shoe",Ve,xe.x,xe.y,xe.z,1,1,1,Ie),xe!==ce&&!H&&L("box",Qn,ce.x,ce.y,ce.z,.067,.016,.083),t.id&&!Y&&!H&&z(Qn,nI,ce,.017);let ve=ht*.175*E,k=BM.set(S.sx+S.rightX*ve,S.sy+S.rightY*ve,S.sz+S.rightZ*ve),ue=SM,Xt=t.tops||0,Ot=P0(wM,ht,Xt?-Xt:(t.posture??(t.tuck?1:0))*(1-x)*(1-C));if(H||Fs.point(Ot),ht===1&&(!t.id||_)&&Cg(Ot,_,t.id?0:e.bottles,L,t.id?V-.018:V,J,U,S.headRoll,S,t.id?-.11:-.09),ht===1&&t.id&&!H&&!_?.drink&&L("bidon",Ve,0,.558,-.128,1,1,1,-.85),g===ht){let Tt=bM.copy(r.point).applyMatrix4(rA.copy(oe.matrix).invert());yg(Ot,Tt,r.u,ht,p,e.bottles,L)}let ft=S0(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,ht,e.time);if(_g(k,Ot,ht,ue,g===ht?C:0,ft,ht===1?x:0),a&&(a.limb(k,ue,.052),a.limb(ue,Ot,.041,!0)),H){z(u,k,ue,E,"bunchSleeve"),z(f,ue,Ot,1,"bunchArm");continue}let fe=tA.lerpVectors(k,ue,.74);if(z(t.team,k,fe,E,"sleeve"),o?s.add(oe.matrix,k,ue,Ot,f,E):(z(f,k,ue,.048),Z(f,ue.x,ue.y,ue.z,.047,.047,.047),z(f,ue,Ot,1,"arm")),o){let Tt=g===ht?C:ht===1?x:0,lt=lu(ht,Xt)*(1-Tt),D=Xt?0:pi((.958-Ot.y)/.117,0,1)*(1-Tt),w=-.32*D-.28*lt,q=ht*(.2*Tt+.24*lt),At=ht*(.18*D+1.14*Tt),$=ht===1&&x&&!_?.drink?xg(Ot,ue,x,w,q,At):null;L(ht===1?"rightGlove":"leftGlove",f,Ot.x,Ot.y,Ot.z,1,1,1,$?.x??w,$?.y??q,$?.z??At,Tt)}else Z(Qn,Ot.x,Ot.y,Ot.z,.05,.047,.065);t.id&&!Y&&Dt&&z(Qn,Fs.point(tA.set(ht*.208,.958,-.579)),Fs.point(Qu.set(ht*.208,.82,-.51)),.019)}let it=-.14*M+.42*S.rise+.15*(_?.sip||0),ut=V+.081,rt=J-.122,_t=t.team%5===2?Ve:t.team%5===4?h:u;if(i.helmetTrim=_t===ss[t.team][2]?u:ss[t.team][2],H){L("distantBall",f,U,ut-.05,rt+.031,.094,.122,.121,-.53),e.rear&&L("distantBall",1717326,U,ut-.023,rt-.063,.098,.034,.061,-.14),L("helmet",_t,U,ut-.018,rt,1,1,1,-.11+it,0,S.headRoll);return}let yt=(pi(iA(Kn(l+8)-Kn(l))*.62,-.39,.39)*(1-Math.abs(v))+1.3*v-.52*g*C+(t.id?.027*Math.sin(c*.47+t.id):Nu*1.8))*(1-x);z(f,tA.set(S.sx,V-.064,J+.02),Qu.set(U,ut-.03,rt+.046),.067),t.id?o||_||e.rear&&Math.abs(l-eA)<10?L("packHead",f,U,ut-.018,rt,1,1,1,-.11+it,yt,S.headRoll):(Z(f,U,ut-.035,rt,.092,.103,.106,-.35),e.rear&&Z(1717326,U,ut-.023,rt-.063,.098,.034,.061,-.14)):L("head",Ve,U,ut,rt,1,1,1,-.09+it,yt,S.headRoll),L(o?"shell":"helmet",_t,U,ut-(t.id?.018:0),rt,1,1,1,(t.id?-.11:-.09)+it,yt,S.headRoll)}var eA=0,nA=0,Dt=!1,Nu=0,iI=async i=>{let t=await mo(i,Dt);return t.wrapS=t.wrapT=Ke,t.colorSpace=pe,t.anisotropy=Dt?1:4,t},os,Nn=new we({specular:3420206,shininess:11,color:11775917,side:re});Nn.onBeforeCompile=i=>{xp(i,os.map),i.uniforms.pavementField=Bo,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",h0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",Ql("map","vMapUv","diffuseColor.rgb"))};var gi=new De({vertexColors:!0,color:12241025,side:re}),Qi=new De({vertexColors:!0,side:re});function oA(i,t,e,n,s){let r=new Lt;for(let[a,A,l]of[["position",i,3],["uv",e,2],["color",s,3]])A&&r.setAttribute(a,new gt(A,l));r.setIndex(t),r.computeVertexNormals();let o=new Jt(r,n);return o.receiveShadow=n===Nn||n===gi||n===Qi,o}var Ua,gr,cI,Fu,Uu;function sI(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let A=0;A<i.length;A+=Dt?6:3){let l=t+i[A],c=e+i[A+1],u=((l*73856093^c*19349663)>>>0)%997/997,f=gr(l,c)-2.6,h=i[A+2],d=Math.floor(u*(h===0?4:2))+(h===2?2:0),m=u*73.63%1,p=11+m*10,g=p*((d<2?.235:.31)+.1*(u*149.73%1)),C=Te["leaf"+d].attributes.uv;for(let _ of[u*3,u*3+1.571]){let x=g*Math.cos(_),E=g*Math.sin(_),y=s.length/3;for(let I=0;I<4;I++){let M=I%2?1:-1;s.push(l+x*M,f+(I<2?p:0),c+E*M),o.push(C.getX(m<.5?I^1:I),C.getY(I));let B=(I<2?.84:.23)*(.73+u*.27);a.push(.85*B,B,.88*B)}r.push(y,y+2,y+1,y+1,y+2,y+3)}}for(let A of n){let l=Te["leaf"+A.kind].attributes.uv;for(let c of[A.turn,A.turn+Math.PI/2]){let u=Math.cos(c)*A.width*.5,f=-Math.sin(c)*A.width*.5,h=s.length/3;for(let d=0;d<4;d++){let m=d%2?1:-1;s.push(A.x+u*m,A.y+(d<2?A.height:0),A.z+f*m),o.push(l.getX(A.flip<0?d^1:d),l.getY(d));let p=A.light*(d<2?1:.27);a.push(.98*p,1.06*p,.84*p)}r.push(h,h+2,h+1,h+1,h+2,h+3)}}return oA(s,r,o,Nt.grove,a)}async function RM(i,t){let[e,n,s]=await Promise.all([fetch("groves.bin").then(E=>E.arrayBuffer()),Gl("near"),qd()]),r=new DataView(e),o=new Map;for(let E=0;E<r.byteLength;){let y=r.getUint16(E+4,!0);y&&o.set(r.getUint16(E,!0)*1e3+r.getUint16(E+2,!0),new Uint8Array(r.buffer,E+6,y*3)),E+=6+y*3}let a=new Uint16Array(n),A=new Map,l=new Map;gr=mp(a,A);let c=Wd(s,gr);Ua=R0(a,A,Dt);let u=(await t)?.ground,f=Dt?2:1,h=48/f+1,d=j0(h,Dt?4:2),m=(h-1)**2*6,p=new Uint16Array(m+d.count),g=0;for(let E=1;E<h;E++)for(let y=1;y<h;y++){let I=E*h+y;p.set([I-h-1,I-1,I,I-h-1,I,I-h],g),g+=6}p.set(d.array,m);let C,_,x;return function(y,I){let M=Math.floor(y/192),B=Math.floor(I/192);if(!(C===M&&_===B)){C=M,_=B,x??=Jd(c,o,v=>{let S=sI([],0,0,v);return S.geometry.index.setUsage(He),i.add(S),S}),x(M,B);for(let[v,S]of l)if(Math.abs(Math.floor(v/1e3)-M)>2||Math.abs(v%1e3-B)>2){l.delete(v),i.remove(S),S.geometry.dispose();for(let b of S.children)b.geometry.dispose()}for(let v=M-2;v<=M+2;v++)for(let S=B-2;S<=B+2;S++){let b=v*1e3+S,R=A.get(b);if(!R||l.has(b))continue;let Q=new Float32Array(h*h*3),N=new Float32Array(h*h*2),G=new Uint8Array(h*h*3),P=0;for(let V=0;V<49;V+=f)for(let J=0;J<49;J+=f){let X=v*192+J*4,at=S*192+V*4;Q[P*3]=X,Q[P*3+1]=a[R+V*49+J]/20,Q[P*3+2]=at;let H=(u?.[R+V*49+J]||0)/255;G[P*3]=255-180*H,G[P*3+1]=255-160*H,G[P*3+2]=255-121*H,N[P*2]=X/9,N[P*2+1]=at/9,P++}let W=new Lt;W.setAttribute("position",new Yt(Q,3)),W.setAttribute("uv",new Yt(N,2)),W.setAttribute("color",new Yt(G,3,!0)),W.setIndex(new Yt(p.subarray(0,m),1)),W.computeVertexNormals(),g0(W.attributes.normal,v,S,h,gr),W.setIndex(new Yt(p,1));let U=new Jt(W,cI??gi);U.receiveShadow=!Dt,U.onBeforeRender=(V,J,X)=>{Math.max(Math.abs(X.position.x-(v+.5)*192),Math.abs(X.position.z-(S+.5)*192))>(Dt?212:272)?U.geometry.setDrawRange(m,d.count):U.geometry.setDrawRange(0,m)},U.renderOrder=-3,o.has(b)&&U.add(sI(o.get(b),v*192,S*192,c.get(b))),i.add(U),l.set(b,U)}}}}async function DM(i,t){let[e,n,s,r,o,a,A]=await Promise.all([mo("france",Dt),Gl("relief"),Gl("terrain"),tg(),eg(),$0(),Dt?null:Xd(),t]),l=new Ue(new Uint8Array(n),2048,1024,Je);l.magFilter=he,l.minFilter=Pe,l.generateMipmaps=!0,l.needsUpdate=!0,e.colorSpace=pe,e.anisotropy=Dt?1:4;let c=rg(e,Dt),u=F0(e,Dt);Object.assign(c.uniforms,u.uniforms),c.valley=u,c.uniforms.cloudMap={value:ng()},c.uniforms.cloudTime=ei,c.uniforms.woodMap={value:a},c.uniforms.pastureMap={value:o},c.uniforms.cragMap={value:r},c.uniforms.reliefMap={value:l};let f=Dt?Xl(e,c,null,Qi):null;Dt&&(cI=Xl(e,c,gi,Qi),Nt.bank=Xl(e,c,gi,Qi),Nt.bank.side=re);let h=Vl+Hl+`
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
  `,d=le.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let C of Dt?[]:[Qi,gi])C.onBeforeCompile=_=>{Object.assign(_.uniforms,c.uniforms,{mountainWeather:Ze}),_.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),_.uniforms.outcrop={value:Qi.map},_.uniforms.aerial={value:e},_.vertexShader=`varying vec2 photoUv; varying float altitude;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),_.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+_.fragmentShader.replace("#include <lights_fragment_begin>",d).replace("void main() {",h+kl+Ll+Nl+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let m=new Int16Array(s),p=new tn({vertexColors:!0,map:e,side:re});p.onBeforeCompile=C=>{Object.assign(C.uniforms,c.uniforms,{mountainWeather:Ze}),C.vertexShader=Xh(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),C.uniforms.outcrop={value:Qi.map},C.fragmentShader=C.fragmentShader.replace("void main() {",h+"void main() {").replace("#include <fog_fragment>",`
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
 `)};let g=a0(CM,Dt?112.24:56.12);for(let C=0;C<1279;C+=128)for(let _=0;_<2559;_+=128){if(_<350||_>2200||C<100||C>900)continue;let x=[],E=[],y=[],I=[],M=Dt?4:2,B=128/M+1;for(let U=0;U<=128;U+=M)for(let V=0;V<=128;V+=M){let J=m[(C+U)*640+(_+V)/2],X=x.length/3;I.push((_+V-255.5)/2048,1-(C+U+.5)/1024),x.push((_+V)*28.06,J,(C+U)*28.06),Yn.set(J>2520?11842474:J>2080?9078900:J>1660?7569482:3363633).multiplyScalar(.74+.4*Math.random()),y.push(Yn.r,Yn.g,Yn.b),U&&V&&E.push(X-B-1,X-1,X,X-B-1,X,X-B)}let v=oA(x,E,I,f??p,y),S=v.geometry.index,b=Float32Array.from({length:B*B},(U,V)=>x[V*3+1]),R=new Yt(l0(b,B),1),Q,N=(_+64)*28.06,G=(C+64)*28.06;for(let U=0;U<=65e3;U+=500)if(!(Math.max(Math.abs(N-In(U,0)),Math.abs(G-In(U,1)))>5900)){Q=new Yt(Z0(b,B)(Dt?28:12),1);break}c0(S.array,Q?.array,B,_/M,C/M,g);let P=r0(b,B,Q?.array,R.array);v.geometry.setAttribute("ridgeDelta",new Yt(P,2)),A&&Q&&Zd(v.geometry,A,_,C);let W=v.geometry.index;v.onBeforeRender=(U,V,J)=>{let X=Math.max(Math.abs(N-J.position.x),Math.abs(G-J.position.z));v.geometry.setIndex(X<(Dt?Wh:Jh)?W:X<qh&&Q?Q:R)},v.renderOrder=2,i.add(v)}return c}function QM(i,t){let e=Math.min(t+160,Ss);if(!(!Rn(t)&&!Rn(e))){Sp(i,t,e,n=>(un(n),oe.matrix),mn);for(let n of[0,1,2]){let s=n!==0,r=[],o=[],a=[],A=[],l=s?8:4,c=Nt[["sponsor","fans","supporters"][n]],u=s&&Dp(n-1,c,c.userData.cheerDepth,h=>(un(h),oe.matrix),mn);for(let h of[-1,1])for(let d=t||-16;d<e;d+=l)for(let m=0;m<=(s&&!Dt?1:0);m++){let p=d;if(p>=0&&!Rn(p))continue;let g=Math.floor(p/l)+h*17+m*213,C=.5+.5*Math.sin(g*107.14),_=(2+d/8+m+(h>0?1:0))%2;if(s&&n!==1+_)continue;let x=iA(Kn(p+l)-Kn(p)),E=h*iA(Kn(p+l+10)-Kn(p-10))<-.38;if(m&&E||s&&(x*h<-.61||m&&(C<.37||Math.abs(x)>.32)))continue;let y=s?C>.5:h>0;if(s){u.add(p,h,m,y,E,g);continue}let I=-.05,M=1.08,B=new xt(Ve).multiplyScalar(.86+.14*C),v=(Math.floor(p/12)+3)%3;for(let S=0;S<=l;S++){let b=p+S;un(b);let R=r.length/3;_e.set((mn(b)-.24)*h,0,0).applyMatrix4(oe.matrix);for(let Q of[0,1]){r.push(_e.x,_e.y+I+Q*M,_e.z);let N=y?1-S/l:S/l;o.push(N,(2-v+.007+.986*Q)/3),A.push(B.r,B.g,B.b)}if(S){let Q=R-2,N=R,G=R+1,P=R-1;h>0?a.push(Q,G,N,Q,P,G):a.push(Q,N,G,Q,G,P)}}}if(!s&&!r.length)continue;c.vertexColors=!0;let f=s?u.finish():oA(r,a,o,c,A);f&&(f.castShadow=!Dt,f.receiveShadow=!s,i.add(f))}}}function*FM(i){let t=new Oa(650),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=h=>ii[$l(h+1)+5]===1&&!Rn(h)&&!jl(h)&&(h<512||h>=816),o=s<960?null:B0({at:In,direction:Kn,shoulder:mn,urban:r,homes:tI.homes,ground:gr,shade:os.verge});yield*q0(t,tI.homes[i],n,gr,In,Nt,Dt,o,s),yield t,J0(t,s,h=>(un(h),oe.matrix),mn,r,Nt.paving,os.verge,o),L0(t,s,h=>(un(h),oe.matrix),mn,Nt,Dt),yield t,QM(t,s),yield t;let a=ug();for(let h of[-1,1]){let d=!1;for(let m=s;m<Math.min(s+160,65e3);m+=4){let p=$l(m);if(Rn(m)||ii[p+5]===1&&!(m>=460&&m<904&&h===-1)||ii[p+(h>0?3:1)]>=-17){d=!1;continue}for(let g=d?2:0;g<=4;g+=2)un(m+g),a.add(h,m+g,oe.matrix,mn(m+g),g!==0);d=!0}}a.finish(t);let A=e0(s,Dt),l=Ag(s,Dt,os.verge);for(let h=s;h<Math.min(s+160,65e3);h+=2){(h-s)%16===0&&(yield t),l.mark();let d=$l(h);if(!(Rn(h)||jl(h))){un(h);for(let m of[-1,1]){let p=d+(m>0?2:0),g=ii[d+5]===1&&(h<512||h>=816);if(o?.width(h,m)>1.76||g&&ii[p]<2&&(Math.cos(h*.146+m)<-.08||(h+m*4)%26<6))continue;let C=!g&&h>910&&ii[p]<2;if(C){_e.set(m*(mn(h)+6),0,0).applyMatrix4(oe.matrix);for(let _=-320;_<=320;_+=10){let x=h+_;if(Math.abs(_)<20||x<0||x>65e3)continue;let E=In(x,0)-_e.x,y=In(x,1)-_e.z;if(E*E+y*y<121){C=!1;break}}}!g&&h>910&&A.allow(h,m),l.add(oe.matrix,h,m,mn(h)+(g?1.83:0),g?Math.max(2,ii[p]):ii[p],ii[p+1]*.01,C?Ua:null,C&&oe.position.y>1350?eu:null)}}}let c=D0();for(let h of[0,-1,1]){yield t;let d=[],m=[],p=[],g=[],C=[],_=h?[]:null,x=h?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],E=s||-32;for(let I=E;I<=Math.min(s+160,Ss);I+=2){un(I);for(let M=0;M<x.length;M++){let B=mn(I),v=h?(B+(x[M]-3.7)*(.47+.53*pi((I-770)/120,0,1)))*h:B*Math.sign(x[M]),S=d.length/3,b=Math.max(0,Math.abs(v)-B-.36),R=h?-.035+b*(.065*Math.cos(I/41)+.04*n())-b**2*.053:0;if(_e.set(v,R,0).applyMatrix4(oe.matrix),I>Ss-8&&ap(_e,I,Ua(_e.x,_e.z)??_e.y),h&&M>=3){let Q=Ua(_e.x,_e.z)??_e.y-1,N=(M-2)/3,G=pi(Q-.28-_e.y,-1.25,.18);_e.y+=G*N*N,M===x.length-1&&c.add(_e,I===E,Q,oe.matrix.elements)}if(h&&jl(I)&&Math.hypot(_e.x-Ol.x,_e.z-Ol.z)<20&&(_e.y-=.36),d.push(_e.x,_e.y,_e.z),h?m.push(_e.x/9,_e.z/9):m.push(x[M]/5,I/5),!h)g.push(v,I),hp(C,I,v);else{let Q=os.verge(I,v);_.push(1-.52*Q,1-.46*Q,1-.33*Q)}if(M&&I>E){let Q=S-x.length;p.push(Q-1,S-1,S,Q-1,S,Q)}}}yield t,h&&l.groundRoots(h,Yh(d,x.length,E),{pos:d,columns:x.length,begin:E,colors:_}),h&&(yield t,A.scatter(h,E,x.length,d,_),t.grassRows=A.rows);let y=oA(d,p,m,h?Uu??gi:Nn,_);h||y.geometry.setAttribute("roadPlace",new gt(g,2)),h||y.geometry.setAttribute("chalkPlace",new gt(C,3)),h||(t.roadY=Yh(y.geometry.attributes.position.array,2,E)),t.add(y)}yield t,l.finish(t,Nt.meadow),c.finish(t,Dt?Nt.bank:gi),yield t,oe.position.set(0,0,0),oe.rotation.set(0,0,0),oe.updateMatrix(),p0(s,Ua,Dt,(h,d,m,p,g,C,_,x,E,y)=>{Dt?t.shape("scan1",y,h,d,m,p,g,C,_,x,E):(t.scree??=[]).push([y,h,d,m,p,g,C,_,x,E])});let u=(...h)=>t.shape(...h);function f(h,d,m,p,g,C,_,x,E,y,I=0){Ro.set(m,p,g),Pa.set(C,_,x),Di.setFromEuler(aI.set(E,y,I,"XYZ")),sA.compose(Ro,Di,Pa),d0(rA.multiplyMatrices(oe.matrix,sA))&&t.addPart(h,d,!0)}for(let h=s;h<Math.min(s+160,Ss);h+=4){(h-s)%32===0&&(yield t),un(h);for(let m of[-1,1]){let p=$l(h),g=p+(m>0?2:0),C=ii[g],_=ii[g+1]*.01,x=ii[p+5]===1&&(h<512||h>=816),E=mn(h),y=m*(E-.24),I=Rn(h);if(I)u("box",Qn,y,.51,0,.08,1.04,.065);else if(x&&!jl(h)&&m===1&&h%36===0&&h>=960){let B=E+.78;u("box",3422784,B,2.79,0,.103,5.52,.103),u("box",2567217,B,.38,0,.196,.7,.196),u("box",3422784,B-.46,5.56,0,.071,1.11,.071,0,0,1.41),u("box",2370866,B-1.07,5.67,0,.59,.112,.27),u("box",15656124,B-1.07,5.605,0,.46,.034,.216)}else(!x||m===-1&&h>=460&&h<904)&&_<-.17?(u("box",8817032,m*(E+.265),.3,-.065,.099,.93,.128),h%12===0&&(u("box",2633010,m*(E+.113),.731,-.05,.095,.19,.035),u("box",m===1?16774621:14848322,m*(E+.113),.739,-.027,.062,.125,.015))):!x&&h%40===0&&_<.08&&(u("bar",Ve,y+m*.81,.43,0,.095,.94,.095),u("bar",12723476,y+m*.81,.75,0,.098,.15,.098));if(m===-1&&h>=510&&h<810){let B=.5+.5*Math.sin(h*.073);for(let v=0;v<2;v++){let S=2.9+B*1.6+.45*Math.cos(h*3+v);u("leaf"+(2+(h/4+v)%2),v?8683368:9804658,-E-1.65-.54*v,-.63+B*.75,-v*1.95,S,2.25+B*1.25,1,0,1.34+.48*Math.sin(h+v))}}let M=gp(h,m,gr);if(M){let{x:B,y:v,z:S,kind:b,width:R,height:Q,turn:N,flip:G,light:P,warmth:W}=M;if(oe.position.set(B,v,S),oe.rotation.set(0,0,0),oe.updateMatrix(),Te["crown"+b])Yn.setRGB(P*(.78+.24*W),P,P*(.95-.23*W)),u("crown"+b,Yn.getHex(),0,0,0,R,Q,R,0,N+(G<0?Math.PI:0));else for(let U of[N,N+Math.PI/2])Yn.setRGB(P*(.78+.24*W),P,P*(.95-.23*W)),u("leaf"+b,Yn.getHex(),0,Q*.5,0,R*G,Q,1,0,U);un(h)}if(!x&&h>=910){if(_>.19&&!I&&C<2&&n()>.15){let B=Math.min(3.8,.6+_*5.4),v=Math.sin(h*.097+m)+.65*Math.sin(h*.253),S=pi(.48+.42*v+.32*(n()-.5),.1,1),b=Math.floor(n()*3),R=3.54+n()*.93,Q=.83+n()*.82,N=1.31+n()*1.54,G=.52*(n()-.5),P=n()*.84-.42+(h%8?rs:0),W=-m*(.08+n()*.23);S>.21&&f("scan"+b,S>.65?14278886:12371379,m*(E+R),-.36,G*3.8,Q*(.58+.42*S),Math.min(B*(.18+.67*S),Q*1.17),N*(.46+.54*S),G,P,W)}if(!I&&n()<.46){let B=.18+n()*.64;f("scan"+Math.floor(n()*3),15000792,m*(E+B+.35+n()*1.2),-.14,n()*2,B,B*.78,B*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(h)){let m=h===64e3,p=m?13769778:xM,g=2*mn(h)+.4;for(let C of[-1,1]){let _=C*g/2;u("box",Qn,_,2.2,0,.56,4.5,.7),u("box",p,_,2.35,.36,.46,3,.04),u("banner",Ve,_,2.35,.395,2.86,.45,1,0,0,C*rs/2);for(let x=0;x<3;x++)u("box",Ve,_,.24+x*.19,.37,.48,.09,.025)}if(u("box",Qn,0,4.4,0,g+.58,1.42,.73),u("gate"+h,Ve,0,4.4,.38,g+.5,1.31,1),h===65e3){for(let C=0;C<36;C++){let _=(g+.5)/36;u("box",C%2?Ve:Qn,(C-17.5)*_,3.66,.33,_,.15,.1)}for(let C of[-1,1]){let _=C*g*.5;u("box",Qn,_,5.31,0,.42,.49,.39),u("ball",16468022,_,5.34,.2,.11,.11,.06)}}if(m)for(let C=0;C<10;C++)u("box",p,0,3.65-C*.088,0,1-.096*C,.093,.08);else u("box",Ve,0,.015,0,g-.55,.021,.48),u("box",Qn,0,.029,0,g-.55,.012,.06)}if(h%1e3===0&&(h>=1e3&&h<15e3||h>=29e3&&h<37e3||h>=49e3&&h<64e3)){let m=h<15e3?15e3:h<37e3?37e3:65e3,p=In(h),g=$m(Te,h,m,p,In(h+1e3)-p),C=mn(h)+.18;u("bar",12435385,C,1.13,0,.048,2.38,.048),u("box",Qn,C,2.31,0,.8,1.06,.085),u(g,Ve,C,2.31,.05,.765,1.02,1)}let d=(h<15e3?15e3:h<37e3?37e3:65e3)-h;if([5e3,3e3,1e3,500,300,200,100].includes(d)&&h!==64e3)for(let m of[-1,1]){if(m===1&&d>=1e3)continue;let p=m*(mn(h)-.12);u("bar",Qn,p,1.23,0,.05,2.5,.05),u("box",Qn,p,2.55,0,1.05,.79,.1),u("sign"+d,Ve,p,2.55,.062,1,.75,1)}}if(s===0){for(let[h,d]of Fp.entries()){un(d.s+.93,d.x);let m=h===0?16763426:15197142;u("box",m,0,.012,0,.83,.006,.075);for(let p of[-1,1])u("box",m,.38*p,.012,.21,.07,.006,.42)}un(10.8),u("box",Ve,0,.014,0,6.76,.006,.18)}return s===16e3&&v0(t,oe,Nn,Uu??gi,Dt),yield t,t.road=t.children.find(h=>h.material===Nn),t.renderOrder=-2,t.finish(),t}async function ZT(i="auto",t=0,e){up();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Dt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Dt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Dt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let A=new Ml({canvas:n,context:a});document.body.prepend(A.domElement);let l=new Hi,c=new bn(58,1,.09,13400),u=new Oa(1700);u.shape=u.shape.bind(u),u.rod=u.rod.bind(u),u.ball=u.shape.bind(null,"ball"),u.renderOrder=-4,l.fog=new Xo(15787735,18e-5);let f=Promise.all([iI("grass_path_2"),iI("rocky_terrain_02"),mo("sky",Dt)]).then(([lt,D,w])=>(gi.map=lt,Qi.map=D,w)),h=$g(l,Dt,t),d=new Xn;d.renderOrder=0,l.add(d),l.add(new Aa(13361151,16767930,1.49),u);let m=new ua(16769981,3.52);m.position.set(...Eo),l.add(m),Dt&&(Te.ball=new An(1,6,3),Te.bar=new ln(1,1,1,5,1,!0),Te.wheel=new $n(.317,.027,4,15).rotateY(rs/2)),Dt||(A.shadowMap.enabled=!0,A.shadowMap.type=js,m.castShadow=!0,m.shadow.mapSize.set(1024,1024),Object.assign(m.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=.028,m.shadow.bias=-28e-5,l.add(m.target));let p=Ip(),g=[RM(d,p),cg(Te,Nt,Dt),DM(d,f),jm(A,Te,Nn,Dt),h.ready,p],C=0;e?.(C,g.length);let[_,,x,,,E]=await Promise.all(g.map(async lt=>{let D=await lt;return e?.(++C,g.length),D})),y=await f;y.wrapS=Ke;let I=new Jt(new An(11300,Dt?32:64,Dt?16:32),y0(y));if(I.renderOrder=5,d.add(I),os=Cp(E?.bits,A.capabilities.maxTextureSize),Dt){for(let lt of[Nt.leaf0,Nt.wall,Nt.jersey,Nt.number])lt.map.anisotropy=1;Nn.map.anisotropy=o?1:2,Fu=Ta(Nn.map,!0,!1,os.map),Uu=Ta(gi.map,!1,Qi.map);for(let lt of["arm","cuff","sleeve"]){let D=Te[lt];if(D?.parameters.points){let w=D.parameters.points,q=w.length>4?w.filter((At,$)=>$%2===0||$===w.length-1):w;Te[lt]=new ps(q,lt==="sleeve"?10:6)}}}let M=Te.arm.attributes.position,B=new Float32Array(M.count*3);for(let lt=0;lt<M.count;lt++){let D=M.getY(lt)+.5,w=.66+.4*Math.sin(Math.PI*(.12+.88*D));B.fill(w,lt*3,lt*3+3)}Te.arm.setAttribute("color",new Yt(B,3)),Nt.arm=new De({vertexColors:!0}),Zm(Te,Dt),Ug(Te,Nt,Dt),Hd(Te,Nt),Pg(Te,Nt,Dt,ss,Na),Og(Te,Nt,Dt);let v=Sg(Dt),S=[],b=new Mi,R=new Uint8Array(176),Q=new hi(new Un,1.9),N=cp(),G=Dt?4.35:9,P=b0(v.rivals,G),W=T0(),U=new se,V=Yp(Dt,2*(v.rivals+1));Hh(v.mesh,Ze),Hh(V.mesh,Ze),l.add(v.mesh,V.mesh),u.spokes=jd(Dt),l.add(u.spokes.mesh),Wg(Te,Nt,Dt),Gd(Nt,y,Ze),qg(Te,Nt,Dt),ig(Te,Nt,Dt),Dt||kd(Te);for(let lt of[Nt.jersey,Nt.sleeve,Nt.bibPanel])Vp(lt,Ze);Dt&&(Te.distantBall=new An(1,5,3),Te.distantWheel=new $n(.317,.028,3,9).rotateY(rs/2));for(let lt of[Nt.fans,Nt.supporters,Nt.railfans])lt&&(lt.userData.cheerDepth=Rp(lt));Nt.grove=Nt.leaf0.clone(),Nt.grove.vertexColors=!0,Up(Nt.grove);let J=Xg();Jp(Nn,gi,Qi,Nt,y,!0,J),E?.bits&&(u.lighting=_p(os.map,Dt),u.riderPaint=Lu.clone(),u.lighting.attach(v.mesh.material),u.lighting.attach(V.mesh.material));let X=Dt?C0(Eo):null;X&&(X.receive(Fu),X.receive(Nn));let at=_0(Dt);at.receive(Nn);let H=Zp(l),L=jp(A,Dt),z=-1,Z=new Map,Y=og(Dt,o);function it(lt){for(let D of lt.children)D.isInstancedMesh?D.dispose():D.geometry.dispose()}u.roadSections=Z,u.tracks=new Float64Array(1056);let ut=ag(FM,it),rt=n0(Dt);l.add(rt.mesh);let _t=zd(lt=>(un(lt),oe.matrix),mn,Ss);l.add(_t);let Ft;if(Nt.railfans){let lt=Qp(Nt.railfans,D=>(un(D),oe.matrix),mn);for(let D=-16;D<Ss;D+=8){if(D>=0&&!Rn(D))continue;let w=iA(Kn(D+18)-Kn(D-10));for(let q of[-1,1])q*w>=-.38&&lt.add(D,q)}Ft=lt.finish(),Ft&&(Ft.castShadow=!Dt,l.add(Ft))}let yt=Dt?null:new Oa(650);yt&&l.add(yt);let ht=-1,kt=ip(),zt=new Un,Kt,Ee,ce;function xe(){Kt===innerWidth&&Ee===innerHeight&&ce===devicePixelRatio||(Kt=innerWidth,Ee=innerHeight,ce=devicePixelRatio,c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),A.setDrawingBufferSize(innerWidth,innerHeight,Y.reset(innerWidth,innerHeight,devicePixelRatio)))}let Ie=null,ve=0,k=0,ue=0,Xt=0,Ot=1,ft=c.fov,fe=matchMedia("(prefers-reduced-motion: reduce)");return Tt.sampleSnow=J.update,Tt;function Tt(lt,D,w=!0,q=lt.bridgeId,At=lt.support()){xe(),J.update(lt),Mo.value=lt.p.s,vo.value=fe.matches?0:1,ts.value=lt.wind??0,fe.matches||(ei.value+=Math.min(.1,D));let $=lt.p,ct=eA=$.s,mt=Math.floor(ct/160),et=!!lt.rear,st=et?-1:1;Math.abs(nA)<.01&&(Ot=$.x<0?-1:1),nA+=((et?Ot:0)-nA)*(1-Math.exp(-D*11)),os.update(mt),u.lighting?.update(ct,lt.weather);let It=In(ct,0),Qt=In(ct,1),O=rI(ct);_(It,Qt),lt.countdown>2.4&&ct<20&&!lt.weather&&!et||(x.update(It,D),x.valley.update(It,Qt,D));for(let[ie,jt]of Z)(ie<mt-1||ie>mt+2)&&(l.remove(jt),Z.delete(ie),it(jt));for(let ie=Math.max(mt-1,0);ie<=Math.min(mt+2,406);ie++)if(!Z.has(ie)){let jt=ut.take(ie);l.add(jt),Z.set(ie,jt)}if(ut.prepare(mt+3<=406?mt+3:-1),yt&&ht!==mt){ht=mt,yt.reset(),oe.position.set(0,0,0),oe.rotation.set(0,0,0),oe.updateMatrix();for(let ie of Z.values())if(ie.scree)for(let jt of ie.scree)yt.shape("scree",...jt);yt.finish(),yt.visible=!!yt.parts.scree?.count}Ft?.updateCrowd(ct),_t.updateRange(ct),rt.update(Z,ct,et);for(let ie of Z.values())ie.updatePlants?.(ct,et);for(let[ie,jt]of Z)for(let Ge of jt.children)Ge.isInstancedMesh?(Ge.visible=ie*160-ct<(Dt?95:210)&&ct-ie*160<(et?320:170),Ge.castShadow=ie*160-ct<29):Ge.updateCrowd?Ge.updateCrowd(ct):Ge.material===Nt.paving?Ge.visible=ie*160-ct<(Dt?88:155)&&ct-ie*160<(et?320:176):(Ge.material===Nt.wall||Ge.material===Nt.slate)&&(Ge.visible=ie*160-ct<(Dt?175:320),Ge.castShadow=ie*160-ct<52&&ct-ie*160<212);let ot=pi(-($.crossSpeed||0)*.062,-.1,.1);Nu+=(ot-Nu)*(1-Math.exp(-D*8)),u.reset(),u.spokes.reset(lt.time),lt.weather&&u.tracks.fill(NaN),v.reset(),V.reset();let pt=Math.tan(c.fov*rs/360)*c.aspect,Ct=Kn(ct+1.4),Et=Math.sin(Ct),Mt=Math.cos(Ct),Wt=It+$.x*Mt,dt=Qt-$.x*Et,Ae=Kn(ct),Gt=oI(ct,$.x,$.v,$.id),St=Math.atan(Gt*$.v*$.v/9.81),ne=pi($.v/(10+$.v)*1.4,0,1);ve+=(pi(St*.04,-.02,.02)-ve)*(1-Math.exp(-D*6));let We=Ie===null?1:1-Math.exp(-D*5);k+=((lt.camera==="shoulder"?1:0)-k)*We,Xt+=((lt.camera==="pack"?1:0)-Xt)*We,ft+=((c.aspect<1?70:54)+ne*(c.aspect<1?7:12)+Xt*4-ft)*(1-Math.exp(-D*4)),Math.abs(c.fov-ft)>.04&&(c.fov=ft,c.updateProjectionMatrix()),Ie=ep(Ie,Ae,D);let Cn=Math.sin(Ie),Ls=Math.cos(Ie);un(ct,$.x);let Pn=c.aspect<1,Ns=(Pn?3.86:3.27)-k*(Pn?.89:.82)+Xt*1.25-ne*(1-k-Xt)*(Pn?.3:.52),Do=k>.01?Eg($,lt.group):0;ue+=(Do-ue)*(1-Math.exp(-D*(Do>ue?9:3)));let mr=k*(1-.78*ue)*Math.min(Pn?.61:1.28,Math.max(0,mn(ct)-$.x-.55)),Fi=Math.atan2(mr,Ns)*(Pn?.8:.55),Qo=1.93-k*(.49-.24*ue)+Xt*.86;c.position.copy(oe.position).add(_e.set(Cn*Ns+Ls*mr,Qo-O*Ns-(.32-.09*k+.22*(1-k-Xt))*ne+.004*($.drive??1)*Math.sin($.phase*2),Ls*Ns-Cn*mr)),c.rotation.set(Math.atan(O)-(c.aspect<1?.284:.156)+.069*ne-Xt*.089-k*(Pn?-.023:.031)-k*ue*.065,Ie+Fi+np(St,$.bank+($.windLean||0),Ns),ve,"YXZ");let Li=kt(c,lt,D);if(et){let ie=Pn?4.25:3.18,jt=-Ot*(Pn?.81:1.43);c.position.copy(oe.position).add(_e.set(-Cn*ie+Ls*jt,1.69+O*ie,-Ls*ie-Cn*jt)),c.rotation.set(-Math.atan(O)-(Pn?.187:.132),Ie+rs-Math.atan2(jt,ie)*.62,-ve,"YXZ")}Dt||(m.target.position.copy(oe.position),m.position.copy(oe.position).add(_e.set(...Eo))),c.updateMatrixWorld(),b.setFromProjectionMatrix(U.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));let Us=null;Dt||(m.updateMatrixWorld(),m.target.updateMatrixWorld(),m.shadow.updateMatrices(m),Us=m.shadow.getFrustum());for(let ie of Z.values())for(let jt of ie.children)jt.visible&&jt.selectRocks&&jt.selectRocks(b,jt.castShadow?Us:null);yt?.visible&&yt.parts.scree.selectRocks(b,Us);let On=yM(lt,At),mi=null;S.length=0,On&&(S.push(On.helper),W.bike[On.helper.id]=0,R[On.helper.id]=1);for(let ie=lt.group.length-1;ie>=0;ie--){let jt=lt.group[et?lt.group.length-1-ie:ie],Ge=st*(jt.s-ct);if(jt!==On?.helper&&Ge>=(et?-.25:Li?-10:-1.35)&&Ge<(et?155:170)&&jt.s>=(et?-29:0)&&(!jt.finish||jt===$)){let No=In(jt.s,0),T=In(jt.s,1);if(jt!==$&&(!Li||Ge>12)){let nt=No+jt.x*Mt-Wt,j=T-jt.x*Et-dt,tt=4-st*(nt*Et+j*Mt);if(tt<-1||Math.abs(nt*Mt-j*Et)>2+tt*(pt+.16))continue}let K=Kn(jt.s);if(Q.center.set(No+jt.x*Math.cos(K),In(jt.s)+.8,T-jt.x*Math.sin(K)),R[jt.id]=Us?.intersectsSphere(Q)?1:0,(Ge>16||Li&&Ge<-1.35)&&!R[jt.id]&&!b.intersectsSphere(Q))continue;jt!==$&&Ge<G+.65&&W.project(jt.id,Q.center,U,c.projectionMatrix),jt.id===q&&(mi=jt),S.push(jt)}}m0(S,$,st,On?.helper),mi&&!S.includes(mi)&&(mi=null);let Fo=et?-Ot:Li||(lt.camera==="shoulder"?1:0),as=P(S,$,On?.helper,Fo,c.aspect,st,W);u.closeBike=N(S,$,st,Fo,as,W),u.mirror=lt.weather===1?at.batch:null,u.mirror?.reset(c),X&&X.batch.reset(Wt,In(ct),dt);for(let ie of S){u.inSun=R[ie.id];let jt=X&&Math.abs(ie.s-ct)<16?X.batch:null;TM(u,ie,lt,v,V,On,as[ie.id],jt,Gt)}X&&X.render(A),u.mirror&&at.render(A,c),u.finish(),u.spokes.finish(),v.finish(),V.finish();let Gn=lt.weather||0;if(Gn!==z&&(z=Ze.value=Gn,m.color.set(Gn?15267327:16769981),m.intensity=[3.52,1.48,1.96][Gn],l.fog.density=[18e-5,.0016,.0032][Gn],l.fog.color.set(Gn?12372952:15787735),Nn.specular.set(Gn?10001824:3420206),Nn.shininess=Gn?52:11),Dt)for(let ie of Z.values()){let jt=ie.road;jt.material=Gn?Nn:Fu}H(lt,u.tracks);let Ga=h(Gn?901:ct,c,et||!!Li);if(ct<960){for(let[ie,jt]of Z)if(ie<6)for(let Ge of jt.children)(Ge.material===Nt.wall||Ge.material===Nt.slate)&&(Ge.visible=Ge.visible&&!Ga)}d.renderOrder=!et&&!Gn&&ct<900?-7:0,I.position.copy(c.position);let Lo=w&&Y.sample(D);if(Lo&&A.setDrawingBufferSize(innerWidth,innerHeight,Lo),A.render(l,c),L(ne,Li?c:null,Et,Mt,O),mi&&(un(mi.s,mi.x),zt.copy(oe.position),zt.y+=1.86,zt.project(c),Math.abs(zt.z)<1&&Math.abs(zt.x)<.93&&Math.abs(zt.y)<.85))return zt}}export{ZT as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
