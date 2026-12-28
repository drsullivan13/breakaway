import{at as of,road as _r,length as af}from"./race.js";var As=40,fi=new Float32Array(af/As*4);for(let i=0;i<fi.length;i+=4){let t=i/4*(As/5)*3,e=_r[t],n=e,s=_r[t+1],r=s;for(let o=t+3;o<=t+As/5*3;o+=3)e=Math.min(e,_r[o]),n=Math.max(n,_r[o]),s=Math.min(s,_r[o+1]),r=Math.max(r,_r[o+1]);fi[i]=e,fi[i+1]=s,fi[i+2]=n,fi[i+3]=r}function cf(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,c=Math.floor((a-320)/As)*As;for(let A=c;A<=a+320;A+=As){let l=Math.max(0,Math.min(fi.length-4,A/As*4));if(t<fi[l]-n||e<fi[l+1]-n||t>fi[l+2]+n||e>fi[l+3]+n)continue;let u=Math.min(320,A-a+As-s);for(let f=Math.max(-320,A-a);f<=u;f+=s){if(Math.abs(f)<r)continue;let h=i+f;if(o&&(h<0||h>af))continue;let d=t-of(h,0),m=e-of(h,1);if(d*d+m*m<n*n)return!1}}return!0}function lf(i,t,e){return cf(i,t,e,7,5,15,!1)}function Af(i,t,e){return cf(i,t,e,11,10,20,!0)}var Xf=0,oh=1,Zf=2;var $s=1,jf=2,eo=3,Rn=0,je=1,ne=2,tr=0,no=1,ah=2,ch=3,lh=4,io=5;var er=100,$f=101,td=102,ed=103,Al=104,nd=200,ma=201,id=202,sd=203,Ia=204,Ca=205,rd=206,od=207,ad=208,cd=209,ld=210,Ad=211,hd=212,ud=213,fd=214,Rc=0,Dc=1,Qc=2,Or=3,Fc=4,Lc=5,Nc=6,Uc=7,xa=0,dd=1,pd=2,_i=0,Ah=1,hh=2,uh=3,fh=4,dh=5,ph=6,gh=7;var mh=300,Ei=301,_s=302,_a=303,Ea=304,ke=1e3,ii=1001,Pc=1002,be=1003,so=1004;var Ih=1005;var ae=1006,gd=1007;var Ne=1008;var jt=1009,Ch=1010,xh=1011,Wi=1012,hl=1013,ai=1014,Ye=1015,$e=1016,ul=1017,fl=1018,nr=1020,ro=35902,oo=35899,_h=1021,ir=1022,tn=1023,gi=1026,yi=1027,ze=1028,dl=1029,ln=1030,pl=1031;var gl=1033,Es=33776,qi=33777,ya=33778,Ji=33779,ao=35840,ml=35841,ys=35842,sr=35843,co=36196,rr=37492,or=37496,lo=37488,Ao=37489,ar=37490,ho=37491,Xi=37808,Il=37809,Cl=37810,xl=37811,Ms=37812,_l=37813,El=37814,yl=37815,Ml=37816,vl=37817,Bl=37818,Sl=37819,wl=37820,bl=37821,vs=36492,Tl=36494,uo=36495,fo=36283,po=36284,cr=36285,go=36286;var Jo=2300,Oc=2301,bc=2302,XA=2303,ZA=2400,jA=2401,$A=2402;var md=3200,Eh=3201;var mo=0,Id=1,Yn="",ge="srgb",Vs="srgb-linear",Gr="linear",ve="srgb";var Tc=7680;var Cd=519,xd=512,_d=513,Ed=514,yh=515,yd=516,Md=517,Mh=518,vh=519,Bh=35044,We=35048;var Sh="300 es",Gn=2e3,kr=2001;function ZI(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jI={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jI.Float16Array=Float16Array);function $I(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=zr("canvas");return i.style.display="block",i}var hf={},Hr=null;function Xo(...i){let t="THREE."+i.shift();Hr?Hr("log",t,...i):console.log(t,...i)}function Bd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Bd(i);let t="THREE."+i.shift();if(Hr)Hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Bd(i);let t="THREE."+i.shift();if(Hr)Hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in hf||(hf[t]=!0,qt(...i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wd={[Rc]:Rc,[Qc]:Nc,[Fc]:Fc,[Or]:Lc,[Dc]:Dc,[Nc]:Qc,[Uc]:Uc,[Lc]:Or},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Ko=Math.PI/180,Vr=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function wh(i,t){return(i%t+t)%t}function t1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function e1(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function n1(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function i1(i,t=1){return t-Math.abs(wh(i,t*2)-t)}function s1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function r1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function o1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function a1(i,t){return i+Math.random()*(t-i)}function c1(i){return i*(.5-Math.random())}function l1(i){i!==void 0&&(uf=i);let t=uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A1(i){return i*Ko}function h1(i){return i*Vr}function u1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function f1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function d1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),A=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),h=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*A);break;case"YZY":i.set(c*f,a*l,c*u,a*A);break;case"ZXZ":i.set(c*u,c*f,a*l,a*A);break;case"XZX":i.set(a*l,c*d,c*h,a*A);break;case"YXY":i.set(c*h,a*l,c*d,a*A);break;case"ZYZ":i.set(c*d,c*h,a*l,a*A);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var en={DEG2RAD:Ko,RAD2DEG:Vr,generateUUID:Bs,clamp:he,euclideanModulo:wh,mapLinear:t1,inverseLerp:e1,lerp:Yo,damp:n1,pingpong:i1,smoothstep:s1,smootherstep:r1,randInt:o1,randFloat:a1,randFloatSpread:c1,seededRandom:l1,degToRad:A1,radToDeg:h1,isPowerOfTwo:u1,ceilPowerOfTwo:f1,floorPowerOfTwo:Ma,setQuaternionFromProperEuler:d1,normalize:Th,denormalize:bh},St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],A=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],h=r[o+1],d=r[o+2],m=r[o+3];if(u!==m||c!==f||A!==h||l!==d){let p=c*f+A*h+l*d+u*m;p<0&&(f=-f,h=-h,d=-d,m=-m,p=-p);let g=1-a;if(p<.9995){let C=Math.acos(p),E=Math.sin(C);g=Math.sin(g*C)/E,a=Math.sin(a*C)/E,c=c*g+f*a,A=A*g+h*a,l=l*g+d*a,u=u*g+m*a}else{c=c*g+f*a,A=A*g+h*a,l=l*g+d*a,u=u*g+m*a;let C=1/Math.sqrt(c*c+A*A+l*l+u*u);c*=C,A*=C,l*=C,u*=C}}t[e]=c,t[e+1]=A,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],A=n[s+2],l=n[s+3],u=r[o],f=r[o+1],h=r[o+2],d=r[o+3];return t[e]=a*d+l*u+c*h-A*f,t[e+1]=c*d+l*f+A*u-a*h,t[e+2]=A*d+l*h+a*f-c*u,t[e+3]=l*d-a*u-c*f-A*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,A=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),h=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=f*l*u+A*h*d,this._y=A*h*u-f*l*d,this._z=A*l*d+f*h*u,this._w=A*l*u-f*h*d;break;case"YXZ":this._x=f*l*u+A*h*d,this._y=A*h*u-f*l*d,this._z=A*l*d-f*h*u,this._w=A*l*u+f*h*d;break;case"ZXY":this._x=f*l*u-A*h*d,this._y=A*h*u+f*l*d,this._z=A*l*d+f*h*u,this._w=A*l*u-f*h*d;break;case"ZYX":this._x=f*l*u-A*h*d,this._y=A*h*u+f*l*d,this._z=A*l*d-f*h*u,this._w=A*l*u+f*h*d;break;case"YZX":this._x=f*l*u+A*h*d,this._y=A*h*u+f*l*d,this._z=A*l*d-f*h*u,this._w=A*l*u-f*h*d;break;case"XZY":this._x=f*l*u-A*h*d,this._y=A*h*u-f*l*d,this._z=A*l*d+f*h*u,this._w=A*l*u+f*h*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],A=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(l-c)*h,this._y=(r-A)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(l-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+A)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-A)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+l)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+A)/h,this._y=(c+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,A=e._z,l=e._w;return this._x=n*l+o*a+s*A-r*c,this._y=s*l+o*c+r*a-n*A,this._z=r*l+o*A+n*c-s*a,this._w=o*l-n*a-s*c-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let A=Math.acos(a),l=Math.sin(A);c=Math.sin(c*A)/l,e=Math.sin(e*A)/l,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,A=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*A+o*u-a*l,this.y=n+c*l+a*A-r*u,this.z=s+c*u+r*l-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vA.copy(this).projectOnVector(t),this.sub(vA)}reflect(t){return this.sub(vA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vA=new L,ff=new ye,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A)}set(t,e,n,s,r,o,a,c,A){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],A=n[1],l=n[4],u=n[7],f=n[2],h=n[5],d=n[8],m=s[0],p=s[3],g=s[6],C=s[1],E=s[4],x=s[7],_=s[2],y=s[5],I=s[8];return r[0]=o*m+a*C+c*_,r[3]=o*p+a*E+c*y,r[6]=o*g+a*x+c*I,r[1]=A*m+l*C+u*_,r[4]=A*p+l*E+u*y,r[7]=A*g+l*x+u*I,r[2]=f*m+h*C+d*_,r[5]=f*p+h*E+d*y,r[8]=f*g+h*x+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8];return e*o*l-e*a*A-n*r*l+n*a*c+s*r*A-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],u=l*o-a*A,f=a*c-l*r,h=A*r-o*c,d=e*u+n*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(s*A-l*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(l*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=h*m,t[7]=(n*c-A*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),A=Math.sin(r);return this.set(n*c,n*A,-n*(c*o+A*a)+o+t,-s*A,s*c,-s*(-A*o+c*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(BA.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(BA.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(BA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},BA=new te,df=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p1(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var pe=p1();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Er===void 0&&(Er=zr("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g1=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(SA(s[o].image)):r.push(SA(s[o]))}else r=SA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function SA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var m1=0,wA=new L,Ke=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=ae,o=Ne,a=tn,c=jt,A=i.DEFAULT_ANISOTROPY,l=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Bs(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wA).x}get height(){return this.source.getSize(wA).y}get depth(){return this.source.getSize(wA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ke:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ke:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=mh;Ke.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,A=c[0],l=c[4],u=c[8],f=c[1],h=c[5],d=c[9],m=c[2],p=c[6],g=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+p)<.1&&Math.abs(A+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(A+1)/2,x=(h+1)/2,_=(g+1)/2,y=(l+f)/4,I=(u+m)/4,M=(d+p)/4;return E>x&&E>_?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=I/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=I/r,s=M/r),this.set(n,s,r,e),this}let C=Math.sqrt((p-d)*(p-d)+(u-m)*(u-m)+(f-l)*(f-l));return Math.abs(C)<.001&&(C=1),this.x=(p-d)/C,this.y=(u-m)/C,this.z=(f-l)/C,this.w=Math.acos((A+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zo=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,A,l,u,f,h,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A,l,u,f,h,d,m,p)}set(t,e,n,s,r,o,a,c,A,l,u,f,h,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=A,g[6]=l,g[10]=u,g[14]=f,g[3]=h,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),A=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*l,h=o*u,d=a*l,m=a*u;e[0]=c*l,e[4]=-c*u,e[8]=A,e[1]=h+d*A,e[5]=f-m*A,e[9]=-a*c,e[2]=m-f*A,e[6]=d+h*A,e[10]=o*c}else if(t.order==="YXZ"){let f=c*l,h=c*u,d=A*l,m=A*u;e[0]=f+m*a,e[4]=d*a-h,e[8]=o*A,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=h*a-d,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*l,h=c*u,d=A*l,m=A*u;e[0]=f-m*a,e[4]=-o*u,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*l,e[9]=m-f*a,e[2]=-o*A,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*l,h=o*u,d=a*l,m=a*u;e[0]=c*l,e[4]=d*A-h,e[8]=f*A+m,e[1]=c*u,e[5]=m*A+f,e[9]=h*A-d,e[2]=-A,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,h=o*A,d=a*c,m=a*A;e[0]=c*l,e[4]=m-f*u,e[8]=d*u+h,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-A*l,e[6]=h*u+d,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*c,h=o*A,d=a*c,m=a*A;e[0]=c*l,e[4]=-u,e[8]=A*l,e[1]=f*u+m,e[5]=o*l,e[9]=h*u-d,e[2]=d*u-h,e[6]=a*l,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I1,t,C1)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),hs.crossVectors(n,Fn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),hs.crossVectors(n,Fn)),hs.normalize(),ec.crossVectors(Fn,hs),s[0]=hs.x,s[4]=ec.x,s[8]=Fn.x,s[1]=hs.y,s[5]=ec.y,s[9]=Fn.y,s[2]=hs.z,s[6]=ec.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],A=n[12],l=n[1],u=n[5],f=n[9],h=n[13],d=n[2],m=n[6],p=n[10],g=n[14],C=n[3],E=n[7],x=n[11],_=n[15],y=s[0],I=s[4],M=s[8],B=s[12],v=s[1],w=s[5],b=s[9],R=s[13],D=s[2],N=s[6],U=s[10],F=s[14],V=s[3],O=s[7],K=s[11],J=s[15];return r[0]=o*y+a*v+c*D+A*V,r[4]=o*I+a*w+c*N+A*O,r[8]=o*M+a*b+c*U+A*K,r[12]=o*B+a*R+c*F+A*J,r[1]=l*y+u*v+f*D+h*V,r[5]=l*I+u*w+f*N+h*O,r[9]=l*M+u*b+f*U+h*K,r[13]=l*B+u*R+f*F+h*J,r[2]=d*y+m*v+p*D+g*V,r[6]=d*I+m*w+p*N+g*O,r[10]=d*M+m*b+p*U+g*K,r[14]=d*B+m*R+p*F+g*J,r[3]=C*y+E*v+x*D+_*V,r[7]=C*I+E*w+x*N+_*O,r[11]=C*M+E*b+x*U+_*K,r[15]=C*B+E*R+x*F+_*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],A=t[13],l=t[2],u=t[6],f=t[10],h=t[14],d=t[3],m=t[7],p=t[11],g=t[15],C=c*h-A*f,E=a*h-A*u,x=a*f-c*u,_=o*h-A*l,y=o*f-c*l,I=o*u-a*l;return e*(m*C-p*E+g*x)-n*(d*C-p*_+g*y)+s*(d*E-m*_+g*I)-r*(d*x-m*y+p*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],A=t[6],l=t[10];return e*(o*l-a*A)-n*(r*l-a*c)+s*(r*A-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],u=t[9],f=t[10],h=t[11],d=t[12],m=t[13],p=t[14],g=t[15],C=e*a-n*o,E=e*c-s*o,x=e*A-r*o,_=n*c-s*a,y=n*A-r*a,I=s*A-r*c,M=l*m-u*d,B=l*p-f*d,v=l*g-h*d,w=u*p-f*m,b=u*g-h*m,R=f*g-h*p,D=C*R-E*b+x*w+_*v-y*B+I*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(a*R-c*b+A*w)*N,t[1]=(s*b-n*R-r*w)*N,t[2]=(m*I-p*y+g*_)*N,t[3]=(f*y-u*I-h*_)*N,t[4]=(c*v-o*R-A*B)*N,t[5]=(e*R-s*v+r*B)*N,t[6]=(p*x-d*I-g*E)*N,t[7]=(l*I-f*x+h*E)*N,t[8]=(o*b-a*v+A*M)*N,t[9]=(n*v-e*b-r*M)*N,t[10]=(d*y-m*x+g*C)*N,t[11]=(u*x-l*y-h*C)*N,t[12]=(a*B-o*w-c*M)*N,t[13]=(e*w-n*B+s*M)*N,t[14]=(m*E-d*_-p*C)*N,t[15]=(l*_-u*E+f*C)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,A=r*o,l=r*a;return this.set(A*o+n,A*a-s*c,A*c+s*a,0,A*a+s*c,l*a+n,l*c-s*o,0,A*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,A=r+r,l=o+o,u=a+a,f=r*A,h=r*l,d=r*u,m=o*l,p=o*u,g=a*u,C=c*A,E=c*l,x=c*u,_=n.x,y=n.y,I=n.z;return s[0]=(1-(m+g))*_,s[1]=(h+x)*_,s[2]=(d-E)*_,s[3]=0,s[4]=(h-x)*y,s[5]=(1-(f+g))*y,s[6]=(p+C)*y,s[7]=0,s[8]=(d+E)*I,s[9]=(p-C)*I,s[10]=(1-(f+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),c=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let A=1/o,l=1/a,u=1/c;return jn.elements[0]*=A,jn.elements[1]*=A,jn.elements[2]*=A,jn.elements[4]*=l,jn.elements[5]*=l,jn.elements[6]*=l,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Gn,c=!1){let A=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,m;if(c)d=r/(o-r),m=o*r/(o-r);else if(a===Gn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===kr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=f,A[12]=0,A[1]=0,A[5]=u,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,c=!1){let A=this.elements,l=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),d,m;if(c)d=1/(o-r),m=o/(o-r);else if(a===Gn)d=-2/(o-r),m=-(o+r)/(o-r);else if(a===kr)d=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=0,A[12]=f,A[1]=0,A[5]=u,A[9]=0,A[13]=h,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},yr=new L,jn=new ee,I1=new L(0,0,0),C1=new L(1,1,1),hs=new L,ec=new L,Fn=new L,gf=new ee,mf=new ye,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],A=s[5],l=s[9],u=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,A),this._z=0);break;case"YXZ":this._x=Math.asin(-he(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x1=0,If=new L,Mr=new ye,Ni=new ee,nc=new L,Oo=new L,_1=new L,E1=new ye,Cf=new L(1,0,0),xf=new L(0,1,0),_f=new L(0,0,1),Ef={type:"added"},y1={type:"removed"},vr={type:"childadded",child:null},bA={type:"childremoved",child:null},TA=!0,RA=!0,fn=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new un,n=new ye,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new te}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=TA,this.matrixWorldAutoUpdate=RA,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Cf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Oo,nc,this.up):Ni.lookAt(nc,Oo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Ni),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),vr.child=t,this.dispatchEvent(vr),vr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y1),bA.child=t,this.dispatchEvent(bA),bA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,_1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,E1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let u=c[A];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,A=this.material.length;c<A;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),A=o(t.textures),l=o(t.images),u=o(t.shapes),f=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),A.length>0&&(n.textures=A),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let A in a){let l=a[A];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),TA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),TA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),RA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),RA=t}};fn.DEFAULT_UP=new L(0,1,0);var zn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},M1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(A,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let l=A.joints["index-finger-tip"],u=A.joints["thumb-tip"],f=l.position.distanceTo(u.position),h=.02,d=.005;A.inputState.pinching&&f>h+d?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&f<=h-d&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Os={h:0,s:0,l:0};function DA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=wh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=DA(o,r,t+1/3),this.g=DA(o,r,t),this.b=DA(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return pe.workingToColorSpace(In.copy(this),t),Math.round(he(In.r*255,0,255))*65536+Math.round(he(In.g*255,0,255))*256+Math.round(he(In.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,A,l=(a+o)/2;if(a===o)c=0,A=0;else{let u=o-a;switch(A=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=A,t.l=l,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ge){pe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Os),$n.s===0&&($n.h=Os.h),Os.s===0&&(Os.h=$n.h);let n=Yo($n.h,Os.h,e),s=Yo($n.s,Os.s,e),r=Yo($n.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new xt;xt.NAMES=bd;var jo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new L,Ui=new L,QA=new L,Pi=new L,Br=new L,Sr=new L,yf=new L,FA=new L,LA=new L,NA=new L,UA=new De,PA=new De,OA=new De,$o=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ui.subVectors(n,e),QA.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ui),c=ti.dot(QA),A=Ui.dot(Ui),l=Ui.dot(QA),u=o*A-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(A*c-a*l)*f,d=(o*l-a*c)*f;return r.set(1-h-d,d,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return UA.setScalar(0),PA.setScalar(0),OA.setScalar(0),UA.fromBufferAttribute(t,e),PA.fromBufferAttribute(t,n),OA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(UA,r.x),o.addScaledVector(PA,r.y),o.addScaledVector(OA,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ui.subVectors(t,e),ti.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ti.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),Sr.subVectors(r,n),FA.subVectors(t,n);let c=Br.dot(FA),A=Sr.dot(FA);if(c<=0&&A<=0)return e.copy(n);LA.subVectors(t,s);let l=Br.dot(LA),u=Sr.dot(LA);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*A;if(f<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),e.copy(n).addScaledVector(Br,o);NA.subVectors(t,r);let h=Br.dot(NA),d=Sr.dot(NA);if(d>=0&&h<=d)return e.copy(r);let m=h*A-c*d;if(m<=0&&A>=0&&d<=0)return a=A/(A-d),e.copy(n).addScaledVector(Sr,a);let p=l*d-h*u;if(p<=0&&u-l>=0&&h-d>=0)return yf.subVectors(r,s),a=(u-l)/(u-l+(h-d)),e.copy(s).addScaledVector(yf,a);let g=1/(p+m+f);return o=m*g,a=f*g,e.copy(n).addScaledVector(Br,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Go),sc.subVectors(this.max,Go),wr.subVectors(t.a,Go),br.subVectors(t.b,Go),Tr.subVectors(t.c,Go),!GA(v1,wr,br,Tr,sc)))return!1;us.subVectors(br,wr),fs.subVectors(Tr,br),Gs.subVectors(wr,Tr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Gs.z,Gs.y,us.z,0,-us.x,fs.z,0,-fs.x,Gs.z,0,-Gs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Gs.y,Gs.x,0];return GA(e,wr,br,Tr,sc)?(rc.crossVectors(us,fs),e=[rc.x,rc.y,rc.z],GA(e,wr,br,Tr,sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,ic=new Ii,wr=new L,br=new L,Tr=new L,us=new L,fs=new L,Gs=new L,Go=new L,sc=new L,rc=new L,ks=new L,v1=[1,0,0,0,1,0,0,0,1];function GA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=t.dot(ks),A=e.dot(ks),l=n.dot(ks);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>a)return!1}return!0}var Je=new L,oc=new St,B1=0,Ht=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=Ye,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.array)}};var ps=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var gt=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}},S1=new Ii,ko=new L,kA=new L,si=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);let e=ko.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(kA)),this.expandByPoint(ko.copy(t.center).sub(kA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w1=0,On=new ee,zA=new fn,Rr=new L,Ln=new Ii,zo=new Ii,di=new L,ac=new L,cc=new L,Lt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ZI(t)?qr:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return zA.lookAt(t),zA.updateMatrix(),this.applyMatrix4(zA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,Ln.min),cc.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(Ln.min,zo.min),cc.addVectors(Ln.max,zo.max),Ln.expandByPoint(ac),Ln.expandByPoint(cc)):(Ln.expandByPoint(zo.min),Ln.expandByPoint(zo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let A=0,l=a.count;A<l;A++)di.fromBufferAttribute(a,A),c&&(Rr.fromBufferAttribute(t,A),di.add(Rr)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],A=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new L,c[B]=new L;let l=new L,u=new L,f=new L,h=new St,d=new St,m=new St,p=new L,g=new L;function C(B,v,w){A[B]=A[v]=A[w]=1,l.fromBufferAttribute(n,B),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,w),h.fromBufferAttribute(r,B),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,w),u.sub(l),f.sub(l),d.sub(h),m.sub(h);let b=1/(d.x*m.y-m.x*d.y);isFinite(b)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(b),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(b),a[B].add(p),a[v].add(p),a[w].add(p),c[B].add(g),c[v].add(g),c[w].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,v=E.length;B<v;++B){let w=E[B],b=w.start,R=w.count;for(let D=b,N=Math.min(t.count,b+R);D<N;D+=3)C(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new L,_=new L,y=new L,I=new L;function M(B){y.fromBufferAttribute(s,B),I.copy(y);let v=a[B];x.copy(v),x.sub(y.multiplyScalar(y.dot(v))).normalize(),x.lengthSq()===0&&(Math.abs(I.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(I,x).normalize()),_.crossVectors(I,v);let b=_.dot(c[B])<0?-1:1;o.setXYZW(B,x.x,x.y,x.z,b)}for(let B=0,v=n.count;B<v;++B)A[B]&&M(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,A=new L,l=new L,u=new L;if(t)for(let f=0,h=t.count;f<h;f+=3){let d=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),A.fromBufferAttribute(n,p),a.add(l),c.add(l),A.add(l),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,A.x,A.y,A.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(a,c){let A=a.array,l=a.itemSize,u=a.normalized,f=new A.constructor(c.length*l),h=0,d=0;for(let m=0,p=c.length;m<p;m++){a.isInterleavedBufferAttribute?h=c[m]*a.data.stride+a.offset:h=c[m]*l;for(let g=0;g<l;g++)f[d++]=A[h++]}return new Ht(f,l,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],A=t(c,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let c=[],A=r[a];for(let l=0,u=A.length;l<u;l++){let f=A[l],h=t(f,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(t[A]=c[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let A=n[c];t.data.attributes[c]=A.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let u=0,f=A.length;u<f;u++){let h=A[u];l.push(h.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let l=s[A];this.setAttribute(A,l.clone(e))}let r=t.morphAttributes;for(let A in r){let l=[],u=r[A];for(let f=0,h=u.length;f<h;f++)l.push(u[f].clone(e));this.morphAttributes[A]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,l=o.length;A<l;A++){let u=o[A];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new L,Nn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ht(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.data.array)}},HA=new L,b1=new L,T1=new te,ni=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=HA.subVectors(n,e).cross(b1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(HA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||T1.getNormalMatrix(t),s=this.coplanarPoint(HA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R1=0,ri=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=no,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ca,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tc,this.stencilZFail=Tc,this.stencilZPass=Tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new L,VA=new L,lc=new L,Ac=new L,Jr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){VA.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),Ac.copy(this.origin).sub(VA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=Ac.dot(this.direction),c=-Ac.dot(lc),A=Ac.lengthSq(),l=Math.abs(1-o*o),u,f,h,d;if(l>0)if(u=o*c-a,f=o*a-c,d=r*l,u>=0)if(f>=-d)if(f<=d){let m=1/l;u*=m,f*=m,h=u*(u+o*f+2*a)+f*(o*u+f+2*c)+A}else f=r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*c)+A;else f=-r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*c)+A;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+A):f<=d?(u=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+A):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+A);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*c)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(VA).addScaledVector(lc,f),h}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,A=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return A>=0?(n=(t.min.x-f.x)*A,s=(t.max.x-f.x)*A):(n=(t.max.x-f.x)*A,s=(t.min.x-f.x)*A),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,A=a.y,l=a.z,u=t.x-o.x,f=t.y-o.y,h=t.z-o.z,d=e.x-o.x,m=e.y-o.y,p=e.z-o.z,g=n.x-o.x,C=n.y-o.y,E=n.z-o.z,x=Math.abs(c),_=Math.abs(A),y=Math.abs(l),I,M,B,v,w,b,R,D,N,U,F,V;if(x>=_&&x>=y?(B=c,b=u,N=d,V=g,c>=0?(I=A,M=l,v=f,w=h,R=m,D=p,U=C,F=E):(I=l,M=A,v=h,w=f,R=p,D=m,U=E,F=C)):_>=y?(B=A,b=f,N=m,V=C,A>=0?(I=l,M=c,v=h,w=u,R=p,D=d,U=E,F=g):(I=c,M=l,v=u,w=h,R=d,D=p,U=g,F=E)):(B=l,b=h,N=p,V=E,l>=0?(I=c,M=A,v=u,w=f,R=d,D=m,U=g,F=C):(I=A,M=c,v=f,w=u,R=m,D=d,U=C,F=g)),B===0)return null;let O=I/B,K=M/B,J=1/B,$=v-O*b,it=w-K*b,H=R-O*N,P=D-K*N,z=U-O*V,X=F-K*V,q=z*P-X*H,nt=$*X-it*z,dt=H*it-P*$;if(s){if(q<0||nt<0||dt<0)return null}else if((q<0||nt<0||dt<0)&&(q>0||nt>0||dt>0))return null;let ot=q+nt+dt;if(ot===0)return null;let It=J*(q*b+nt*N+dt*V);return(ot>0?It<0:It>0)?null:this.at(It/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vf=new ee,zs=new Jr,hc=new si,Bf=new L,uc=new L,fc=new L,dc=new L,Sf=new L,wf=new L,bf=new L,pc=new St,gc=new St,mc=new St,KA=new De,Ic=new De,Tf=new L,Cc=new L,Wt=class extends fn{constructor(t=new Lt,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Ic.setScalar(0);for(let A=0,l=o.length;A<l;A++){let u=c[A];u!==0&&(KA.fromBufferAttribute(o[A],e),a?Ic.addScaledVector(KA,u):Ic.addScaledVector(KA.sub(n),u))}n.add(Ic)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(hc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(hc,Bf)===null||zs.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),E=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,_=E;x<_;x+=3){let y=a.getX(x),I=a.getX(x+1),M=a.getX(x+2);s=xc(this,g,t,n,A,l,u,y,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(a.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=a.getX(p),E=a.getX(p+1),x=a.getX(p+2);s=xc(this,o,t,n,A,l,u,C,E,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),E=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,_=E;x<_;x+=3){let y=x,I=x+1,M=x+2;s=xc(this,g,t,n,A,l,u,y,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(c.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=p,E=p+1,x=p+2;s=xc(this,o,t,n,A,l,u,C,E,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function D1(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Rn,a),c===null)return null;Cc.copy(a),Cc.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(Cc);return A<e.near||A>e.far?null:{distance:A,point:Cc.clone(),object:i}}function xc(i,t,e,n,s,r,o,a,c,A){i.getVertexAttribute("position",a,uc),i.getVertexAttribute("position",c,fc),i.getVertexAttribute("position",A,dc);let l=D1(i,t,e,n,uc,fc,dc,Tf);if(l){let u=new L;$o.getBarycoord(Tf,uc,fc,dc,u),s&&(i.getVertexAttribute("uv",a,pc),i.getVertexAttribute("uv",c,gc),i.getVertexAttribute("uv",A,mc),l.uv=new St().addScaledVector(pc,u.x).addScaledVector(gc,u.y).addScaledVector(mc,u.z)),r&&(i.getVertexAttribute("uv1",a,pc),i.getVertexAttribute("uv1",c,gc),i.getVertexAttribute("uv1",A,mc),l.uv1=new St().addScaledVector(pc,u.x).addScaledVector(gc,u.y).addScaledVector(mc,u.z)),o&&(i.getVertexAttribute("normal",a,Sf),i.getVertexAttribute("normal",c,wf),i.getVertexAttribute("normal",A,bf),l.normal=new L().addScaledVector(Sf,u.x).addScaledVector(wf,u.y).addScaledVector(bf,u.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:A,normal:new L,materialIndex:0};$o.getNormal(uc,fc,dc,f.normal),l.face=f,l.barycoord=u}return l}var Qe=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,A=be,l=be,u,f){super(null,o,a,c,A,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new ee,Rf=new ee,_c=[],Df=new Ii,Q1=new ee,Ho=new Wt,Vo=new si,Ws=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Df.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Vo.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Rf.multiplyMatrices(n,Dr),Ho.matrixWorld=Rf,Ho.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let c=_c[o];c.instanceId=r,c.object=this,e.push(c)}_c.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(s*this.count),s,this.count,ze,Ye));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new si,F1=new St(.5,.5),Ec=new L,Ci=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],A=r[3],l=r[4],u=r[5],f=r[6],h=r[7],d=r[8],m=r[9],p=r[10],g=r[11],C=r[12],E=r[13],x=r[14],_=r[15];if(s[0].setComponents(A-o,h-l,g-d,_-C).normalize(),s[1].setComponents(A+o,h+l,g+d,_+C).normalize(),s[2].setComponents(A+a,h+u,g+m,_+E).normalize(),s[3].setComponents(A-a,h-u,g-m,_-E).normalize(),n)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(A-c,h-f,g-p,_-x).normalize();else if(s[4].setComponents(A-c,h-f,g-p,_-x).normalize(),e===Gn)s[5].setComponents(A+c,h+f,g+p,_+x).normalize();else if(e===kr)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=F1.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ec.x=s.normal.x>0?t.max.x:t.min.x,Ec.y=s.normal.y>0?t.max.y:t.min.y,Ec.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new ee,zc=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xr=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ff=new ee,th=new Jr,yc=new si,Mc=new L,ta=class extends fn{constructor(t=new Lt,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,t.ray.intersectsSphere(yc)===!1)return;Ff.copy(s).invert(),th.copy(t.ray).applyMatrix4(Ff);let a=r/s.getMaxScaleOnAxis(),c=a*a,A=n.index,u=n.attributes.position;if(A!==null){let f=Math.max(0,o.start),h=Math.min(A.count,o.start+o.count);for(let d=f,m=h;d<m;d++){let p=A.getX(d);Mc.fromBufferAttribute(u,p),Lf(Mc,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let d=f,m=h;d<m;d++)Mc.fromBufferAttribute(u,d),Lf(Mc,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,t,e,n,s,r,o){let a=th.distanceSqToPoint(i);if(a<e){let c=new L;th.closestPointToPoint(i,c),c.applyMatrix4(n);let A=s.ray.origin.distanceTo(c);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ea=class extends Ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=be,this.minFilter=be,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this}},gs=class extends Ke{constructor(t=[],e,n,s,r,o,a,c,A,l,u,f){super(null,o,a,c,A,l,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},na=class extends gs{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ii,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Zr=class extends gs{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ei),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ia=class extends Ke{constructor(t=[],e=Ei,n,s,r,o,a,c,A,l){super(t,e,n,s,r,o,a,c,A,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends Ke{constructor(t,e,n,s,r,o,a,c,A){super(t,e,n,s,r,o,a,c,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Ke{constructor(t,e,n=ai,s,r,o,a=be,c=be,A,l=gi,u=1){if(l!==gi&&l!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,l,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Vi{constructor(t,e=ai,n=Ei,s,r,o=be,a=be,c,A=gi){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,n,s,r,o,a,c,A),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends Lt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],A=[],l=[],u=[],f=0,h=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(A,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2));function d(m,p,g,C,E,x,_,y,I,M,B){let v=x/I,w=_/M,b=x/2,R=_/2,D=y/2,N=I+1,U=M+1,F=0,V=0,O=new L;for(let K=0;K<U;K++){let J=K*w-R;for(let $=0;$<N;$++){let it=$*v-b;O[m]=it*C,O[p]=J*E,O[g]=D,A.push(O.x,O.y,O.z),O[m]=0,O[p]=0,O[g]=y>0?1:-1,l.push(O.x,O.y,O.z),u.push($/I),u.push(1-K/M),F+=1}}for(let K=0;K<M;K++)for(let J=0;J<I;J++){let $=f+J+N*K,it=f+J+N*(K+1),H=f+(J+1)+N*(K+1),P=f+(J+1)+N*K;c.push($,it,P),c.push(it,H,P),V+=6}a.addGroup(h,V,B),h+=V,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends Lt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],A=new L,l=new St;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let h=n+u/e*s;A.x=t*Math.cos(h),A.y=t*Math.sin(h),o.push(A.x,A.y,A.z),a.push(0,0,1),l.x=(o[f]/t+1)/2,l.y=(o[f+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},an=class i extends Lt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let A=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],h=[],d=0,m=[],p=n/2,g=0;C(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2));function C(){let x=new L,_=new L,y=0,I=(e-t)/n;for(let M=0;M<=r;M++){let B=[],v=M/r,w=v*(e-t)+t;for(let b=0;b<=s;b++){let R=b/s,D=R*c+a,N=Math.sin(D),U=Math.cos(D);_.x=w*N,_.y=-v*n+p,_.z=w*U,u.push(_.x,_.y,_.z),x.set(N,I,U).normalize(),f.push(x.x,x.y,x.z),h.push(R,1-v),B.push(d++)}m.push(B)}for(let M=0;M<s;M++)for(let B=0;B<r;B++){let v=m[B][M],w=m[B+1][M],b=m[B+1][M+1],R=m[B][M+1];(t>0||B!==0)&&(l.push(v,w,R),y+=3),(e>0||B!==r-1)&&(l.push(w,b,R),y+=3)}A.addGroup(g,y,0),g+=y}function E(x){let _=d,y=new St,I=new L,M=0,B=x===!0?t:e,v=x===!0?1:-1;for(let b=1;b<=s;b++)u.push(0,p*v,0),f.push(0,v,0),h.push(.5,.5),d++;let w=d;for(let b=0;b<=s;b++){let D=b/s*c+a,N=Math.cos(D),U=Math.sin(D);I.x=B*U,I.y=p*v,I.z=B*N,u.push(I.x,I.y,I.z),f.push(0,v,0),y.x=N*.5+.5,y.y=U*.5*v+.5,h.push(y.x,y.y),d++}for(let b=0;b<s;b++){let R=_+b,D=w+b;x===!0?l.push(D,D+1,R):l.push(D+1,D,R),M+=3}A.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends an{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,A;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,h=(o-l)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new ee;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new L)}r[0]=new L,o[0]=new L;let A=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=A&&(A=l,n.set(1,0,0)),u<=A&&(A=u,n.set(0,1,0)),f<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(he(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,d))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(he(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],h*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ca=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,h=A-this.aY;c=f*l-h*u+this.aX,A=f*u+h*l+this.aY}return n.set(c,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hc=class extends ca{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,A){s(o,a,A*(a-r),A*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,A,l,u){let f=(o-r)/A-(a-r)/(A+l)+(a-o)/l,h=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,h*=l,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Nf=new L,Uf=new L,YA=new Rh,WA=new Rh,qA=new Rh,Vn=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let A,l;this.closed||a>0?A=s[(a-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),A=Uf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(A.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(l),h);m<1e-4&&(m=1),d<1e-4&&(d=m),p<1e-4&&(p=m),YA.initNonuniformCatmullRom(A.x,u.x,f.x,l.x,d,m,p),WA.initNonuniformCatmullRom(A.y,u.y,f.y,l.y,d,m,p),qA.initNonuniformCatmullRom(A.z,u.z,f.z,l.z,d,m,p)}else this.curveType==="catmullrom"&&(YA.initCatmullRom(A.x,u.x,f.x,l.x,this.tension),WA.initCatmullRom(A.y,u.y,f.y,l.y,this.tension),qA.initCatmullRom(A.z,u.z,f.z,l.z,this.tension));return n.set(YA.calc(c),WA.calc(c),qA.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function L1(i,t){let e=1-i;return e*e*t}function N1(i,t){return 2*(1-i)*i*t}function U1(i,t){return i*i*t}function Wo(i,t,e,n){return L1(i,t)+N1(i,e)+U1(i,n)}function P1(i,t){let e=1-i;return e*e*e*t}function O1(i,t){let e=1-i;return 3*e*e*i*t}function G1(i,t){return 3*(1-i)*i*i*t}function k1(i,t){return i*i*i*t}function qo(i,t,e,n,s){return P1(i,t)+O1(i,e)+G1(i,n)+k1(i,s)}var Vc=class extends Hn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kc=class extends Hn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y),qo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends Hn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wc=class extends Hn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Hn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Hn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y),Wo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],A=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pf(a,c.x,A.x,l.x,u.x),Pf(a,c.y,A.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},z1=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:Vn,CubicBezierCurve:Vc,CubicBezierCurve3:Kc,EllipseCurve:ca,LineCurve:Yc,LineCurve3:Wc,QuadraticBezierCurve:qc,QuadraticBezierCurve3:la,SplineCurve:Jc});var ms=class i extends Lt{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],A=[],l=1/e,u=new L,f=new St,h=new L,d=new L,m=new L,p=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,m.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,d.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),c.push(h.x,h.y,h.z),m.copy(d)}for(let C=0;C<=e;C++){let E=n+C*l*s,x=Math.sin(E),_=Math.cos(E);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*_,o.push(u.x,u.y,u.z),f.x=C/e,f.y=y/(t.length-1),a.push(f.x,f.y);let I=c[3*y+0]*x,M=c[3*y+1],B=c[3*y+0]*_;A.push(I,M,B)}}for(let C=0;C<e;C++)for(let E=0;E<t.length-1;E++){let x=E+C*t.length,_=x,y=x+t.length,I=x+t.length+1,M=x+1;r.push(_,y,M),r.push(I,M,y)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class i extends Lt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),A=a+1,l=c+1,u=t/a,f=e/c,h=[],d=[],m=[],p=[];for(let g=0;g<l;g++){let C=g*f-o;for(let E=0;E<A;E++){let x=E*u-r;d.push(x,-C,0),m.push(0,0,1),p.push(E/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let C=0;C<a;C++){let E=C+A*g,x=C+A*(g+1),_=C+1+A*(g+1),y=C+1+A*g;h.push(E,x,y),h.push(x,_,y)}this.setIndex(h),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xi=class i extends Lt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],A=[],l=[],u=t,f=(e-t)/s,h=new L,d=new St;for(let m=0;m<=s;m++){for(let p=0;p<=n;p++){let g=r+p/n*o;h.x=u*Math.cos(g),h.y=u*Math.sin(g),c.push(h.x,h.y,h.z),A.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,l.push(d.x,d.y)}u+=f}for(let m=0;m<s;m++){let p=m*(n+1);for(let g=0;g<n;g++){let C=g+p,E=C,x=C+n+1,_=C+n+2,y=C+1;a.push(E,x,y),a.push(x,_,y)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cn=class i extends Lt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),A=0,l=[],u=new L,f=new L,h=[],d=[],m=[],p=[];for(let g=0;g<=n;g++){let C=[],E=g/n,x=o+E*a,_=t*Math.cos(x),y=Math.sqrt(t*t-_*_),I=0;g===0&&o===0?I=.5/e:g===n&&c===Math.PI&&(I=-.5/e);for(let M=0;M<=e;M++){let B=M/e,v=s+B*r;u.x=-y*Math.cos(v),u.y=_,u.z=y*Math.sin(v),d.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(B+I,1-E),C.push(A++)}l.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let E=l[g][C+1],x=l[g][C],_=l[g+1][C],y=l[g+1][C+1];(g!==0||o>0)&&h.push(E,x,y),(g!==n-1||c<Math.PI)&&h.push(x,_,y)}this.setIndex(h),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class i extends Lt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],A=[],l=[],u=[],f=new L,h=new L,d=new L;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let g=0;g<=s;g++){let C=g/s*r;h.x=(t+e*Math.cos(p))*Math.cos(C),h.y=(t+e*Math.cos(p))*Math.sin(C),h.z=e*Math.sin(p),A.push(h.x,h.y,h.z),f.x=t*Math.cos(C),f.y=t*Math.sin(C),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),u.push(g/s),u.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let g=(s+1)*m+p-1,C=(s+1)*(m-1)+p-1,E=(s+1)*(m-1)+p,x=(s+1)*m+p;c.push(g,C,x),c.push(C,E,x)}this.setIndex(c),this.setAttribute("position",new gt(A,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var oi=class i extends Lt{constructor(t=new la(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,A=new St,l=new L,u=[],f=[],h=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2));function m(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),C(),g()}function p(E){l=t.getPointAt(E/e,l);let x=o.normals[E],_=o.binormals[E];for(let y=0;y<=s;y++){let I=y/s*Math.PI*2,M=Math.sin(I),B=-Math.cos(I);c.x=B*x.x+M*_.x,c.y=B*x.y+M*_.y,c.z=B*x.z+M*_.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){let _=(s+1)*(E-1)+(x-1),y=(s+1)*E+(x-1),I=(s+1)*E+x,M=(s+1)*(E-1)+x;d.push(_,y,M),d.push(y,I,M)}}function C(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)A.x=E/e,A.y=x/s,h.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new z1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Of(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Of(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Td={clone:lr,merge:xn},V1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V1,this.fragmentShader=K1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=H1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xc=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jr=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qs=class extends jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Be=class extends ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Te=class extends ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$r=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ZA,endingEnd:ZA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jA:r=t,a=2*e-n;break;case $A:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jA:o=t,c=2*n-e;break;case $A:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let A=(n-e)*.5,l=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-f*p+2*f*m-f*d,C=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*d+1,E=(-1-h)*p+(1.5+h)*m+.5*d,x=h*p-h*m;for(let _=0;_!==a;++_)r[_]=g*o[l+_]+C*o[A+_]+E*o[c+_]+x*o[u+_];return r}},$c=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==a;++f)r[f]=o[A+f]*u+o[c+f]*l;return r}},tl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==a;++p)r[p]=o[A+p]*m+o[c+p]*d;return r}let f=a*2,h=t-1;for(let d=0;d!==a;++d){let m=o[A+d],p=o[c+d],g=h*f+d*2,C=u[g],E=u[g+1],x=t*f+d*2,_=l[x],y=l[x+1],I=W1(n,e,C,_,s);r[d]=Rd(I,m,E,y,p)}return r}};function Rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Y1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function W1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Rd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Y1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vc(t.settings)&&(n.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case Oc:e=this.InterpolantFactoryMethodLinear;break;case bc:e=this.InterpolantFactoryMethodSmooth;break;case XA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return XA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vc(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vc(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&$I(s))for(let a=0,c=s.length;a!==c;++a){let A=s[a];if(isNaN(A)){Jt("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,A=t[a],l=t[a+1];if(A!==l&&(a!==1||A!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,h=u+n;for(let d=0;d!==n;++d){let m=e[u+d];if(m!==e[f+d]||m!==e[h+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,A=0;A!==n;++A)e[c+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Oc;var Cs=class extends Un{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Jo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),A=t*a;for(let l=A+a;A!==l;A+=4)ye.slerpFlat(r,0,o,A-a,o,A,c);return r}},Aa=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Un{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Jo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var Pr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(zf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!zf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ol=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return A.push(l,u),this},this.removeHandler=function(l){let u=A.indexOf(l);return u!==-1&&A.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=A.length;u<f;u+=2){let h=A[u],d=A[u+1];if(h.global&&(h.lastIndex=0),h.test(l))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new ol,Ki=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},eh=class extends Error{constructor(t,e){super(t),this.response=e}},Js=class extends Ki{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ki[t]!==void 0){ki[t].push({onLoad:e,onProgress:n,onError:s});return}ki[t]=[],ki[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&qt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let l=ki[t],u=A.body.getReader(),f=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0,m=0,p=new ReadableStream({start(g){C();function C(){u.read().then(({done:E,value:x})=>{if(E)g.close();else{m+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:h});for(let y=0,I=l.length;y<I;y++){let M=l[y];M.onProgress&&M.onProgress(_)}g.enqueue(x),C()}},E=>{g.error(E)})}}});return new Response(p)}else throw new eh(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(c){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return A.json();default:if(a==="")return A.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return A.arrayBuffer().then(d=>h.decode(d))}}}).then(A=>{Pr.add(`file:${t}`,A);let l=ki[t];delete ki[t];for(let u=0,f=l.length;u<f;u++){let h=l[u];h.onLoad&&h.onLoad(A)}}).catch(A=>{let l=ki[t];if(l===void 0)throw this.manager.itemError(t),A;delete ki[t];for(let u=0,f=l.length;u<f;u++){let h=l[u];h.onError&&h.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,al=class extends Ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Fr.get(o);u===void 0&&(u=[],Fr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=zr("img");function c(){l(),e&&e(this);let u=Fr.get(this)||[];for(let f=0;f<u.length;f++){let h=u[f];h.onLoad&&h.onLoad(this)}Fr.delete(this),r.manager.itemEnd(t)}function A(u){l(),s&&s(u),Pr.remove(`image:${t}`);let f=Fr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onError&&d.onError(u)}Fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Xs=class extends Ki{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new al(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ha=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},JA=new ee,Hf=new L,Vf=new L,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){JA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(JA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(JA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bc=new L,Sc=new ye,pi=new L,Yi=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bc,Sc,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Sc,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Bc,Sc,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Sc,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new L,Kf=new St,Yf=new St,yn=class extends Yi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Kf,Yf),e.subVectors(Yf,Kf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/A,s*=o.width/c,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fa=class extends Yi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nh=class extends cl{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},js=class extends Ys{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Lr=-90,Nr=1,to=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Lr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Lr,Nr,t,e);r.layers=this.layers,this.add(r);let o=new yn(Lr,Nr,t,e);o.layers=this.layers,this.add(o);let a=new yn(Lr,Nr,t,e);a.layers=this.layers,this.add(a);let c=new yn(Lr,Nr,t,e);c.layers=this.layers,this.add(c);let A=new yn(Lr,Nr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let A of e)this.remove(A);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,A,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,f,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ll=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",q1=new RegExp("["+Qh+"]","g"),Fh="[^"+Qh+"]",J1="[^"+Qh.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Z1=/(WCOD+)?/.source.replace("WCOD",J1),j1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),tC=new RegExp("^"+X1+Z1+j1+$1+"$"),eC=["material","materials","bones","map"],wc=["__proto__","constructor","prototype"],ih=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q1,"")}static parseTrackName(t){let e=tC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eC.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wc.includes(n)||wc.includes(e.objectIndex)||wc.includes(s)||wc.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===A){A=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=ih;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Wf=new ee,pa=class{constructor(t,e,n=0,s=1/0){this.ray=new Jr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,n=[]){return sh(t,this,n,e),n.sort(qf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sh(t[s],this,n,e);return n.sort(qf),n}};function qf(i,t){return i.distance-t.distance}function sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)sh(r[o],t,e,!0)}}var rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Jf=new St,ga=class{constructor(t=new St(1/0,1/0),e=new St(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Lh(i,t,e,n){let s=nC(n);switch(e){case _h:return i*t;case ze:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case ln:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case ir:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Es:case qi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ji:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case sr:return Math.max(i,16)*Math.max(t,8)/4;case ao:case ys:return Math.max(i,8)*Math.max(t,8)/2;case co:case rr:case lo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case ar:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ms:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vs:case Tl:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cr:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nC(i){switch(i){case jt:case Ch:return{byteLength:1,components:1};case Wi:case xh:case $e:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case ai:case hl:case Ye:return{byteLength:4,components:1};case ro:case oo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function aC(i){let t=new WeakMap;function e(c,A){let l=c.array,u=c.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(A,h),i.bufferData(A,l,u),c.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,A,l){let u=A.array,f=A.updateRanges;if(i.bindBuffer(l,c),f.length===0)i.bufferSubData(l,0,u);else{f.sort(s);let h=0;for(let d=1;d<f.length;d++){let m=f[h],p=f[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++h,f[h]=p)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let p=f[d];i.bufferSubData(l,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(c,A){return c.start-A.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let A=t.get(c);A&&(i.deleteBuffer(A.buffer),t.delete(c))}function a(c,A){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,A));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,A),l.version=c.version}}return{get:r,remove:o,update:a}}var cC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lC=`#ifdef USE_ALPHAHASH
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
#endif`,AC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dC=`#ifdef USE_AOMAP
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
#endif`,pC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gC=`#ifdef USE_BATCHING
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
#endif`,mC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_C=`#ifdef USE_IRIDESCENCE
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
#endif`,EC=`#ifdef USE_BUMPMAP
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
#endif`,yC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RC=`#define PI 3.141592653589793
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
} // validated`,DC=`vec3 transformedNormal = objectNormal;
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
#endif`,QC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UC="gl_FragColor = linearToOutputTexel( gl_FragColor );",PC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,OC=`#ifdef USE_ENVMAP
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
#endif`,GC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kC=`#ifdef USE_ENVMAP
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
#endif`,zC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HC=`#ifdef USE_ENVMAP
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
#endif`,VC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qC=`#ifdef USE_GRADIENTMAP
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
}`,JC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,XC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$C=`#ifdef USE_ANISOTROPY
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`uniform sampler2D dfgLUT;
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
}`,ox=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,w_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,R_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,F_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:cC,alphahash_pars_fragment:lC,alphamap_fragment:AC,alphamap_pars_fragment:hC,alphatest_fragment:uC,alphatest_pars_fragment:fC,aomap_fragment:dC,aomap_pars_fragment:pC,batching_pars_vertex:gC,batching_vertex:mC,begin_vertex:IC,beginnormal_vertex:CC,bsdfs:xC,iridescence_fragment:_C,bumpmap_pars_fragment:EC,clipping_planes_fragment:yC,clipping_planes_pars_fragment:MC,clipping_planes_pars_vertex:vC,clipping_planes_vertex:BC,color_fragment:SC,color_pars_fragment:wC,color_pars_vertex:bC,color_vertex:TC,common:RC,defaultnormal_vertex:DC,displacementmap_pars_vertex:QC,displacementmap_vertex:FC,emissivemap_fragment:LC,emissivemap_pars_fragment:NC,colorspace_fragment:UC,colorspace_pars_fragment:PC,envmap_fragment:OC,envmap_common_pars_fragment:GC,envmap_pars_fragment:kC,envmap_pars_vertex:zC,envmap_physical_pars_fragment:$C,envmap_vertex:HC,fog_vertex:VC,fog_pars_vertex:KC,fog_fragment:YC,fog_pars_fragment:WC,gradientmap_pars_fragment:qC,lightmap_pars_fragment:JC,lights_lambert_fragment:XC,lights_lambert_pars_fragment:ZC,lights_pars_begin:jC,lights_toon_fragment:tx,lights_toon_pars_fragment:ex,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ox,lights_fragment_maps:ax,lights_fragment_end:cx,lightprobes_pars_fragment:lx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:fx,map_fragment:dx,map_pars_fragment:px,map_particle_fragment:gx,map_particle_pars_fragment:mx,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Cx,morphinstance_vertex:xx,morphcolor_vertex:_x,morphnormal_vertex:Ex,morphtarget_pars_vertex:yx,morphtarget_vertex:Mx,normal_fragment_begin:vx,normal_fragment_maps:Bx,normal_pars_fragment:Sx,normal_pars_vertex:wx,normal_vertex:bx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:Fx,opaque_fragment:Lx,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Px,dithering_fragment:Ox,dithering_pars_fragment:Gx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Kx,shadowmask_pars_fragment:Yx,skinbase_vertex:Wx,skinning_pars_vertex:qx,skinning_vertex:Jx,skinnormal_vertex:Xx,specularmap_fragment:Zx,specularmap_pars_fragment:jx,tonemapping_fragment:$x,tonemapping_pars_fragment:t_,transmission_fragment:e_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:o_,background_vert:a_,background_frag:c_,backgroundCube_vert:l_,backgroundCube_frag:A_,cube_vert:h_,cube_frag:u_,depth_vert:f_,depth_frag:d_,distance_vert:p_,distance_frag:g_,equirect_vert:m_,equirect_frag:I_,linedashed_vert:C_,linedashed_frag:x_,meshbasic_vert:__,meshbasic_frag:E_,meshlambert_vert:y_,meshlambert_frag:M_,meshmatcap_vert:v_,meshmatcap_frag:B_,meshnormal_vert:S_,meshnormal_frag:w_,meshphong_vert:b_,meshphong_frag:T_,meshphysical_vert:R_,meshphysical_frag:D_,meshtoon_vert:Q_,meshtoon_frag:F_,points_vert:L_,points_frag:N_,shadow_vert:U_,shadow_frag:P_,sprite_vert:O_,sprite_frag:G_},Sa=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:tr});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===Ne&&(e.minFilter=ae),new to(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new to(1,10,null),this._boxMesh=new Wt(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ei||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new Sa(i,{minFilter:Ne,generateMipmaps:t,type:$e,colorSpace:Vs,depthBuffer:e})}function Co(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:je,blending:tr,depthTest:!1,depthWrite:!1})}function Qd(i){return Co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(i){return Co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k_=256,Ld=256,z_=512,Ph=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ma(6/r),16),k_),a=Math.min(2*o,Ld),c=2/a,A=2/o,l=Math.max(Math.sqrt(Math.max(r*r-A*A/3-c*c/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ll(o,!1,!1),n.texture.minFilter=ae);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=H_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ei||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ma(s),Ld),z_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function H_(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},vi={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};vi.physical={uniforms:xn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Dl={r:0,b:0,g:0},V_=new ee,ep=new te;ep.set(-1,0,0,0,1,0,0,0,1);function K_(i,t,e,n,s,r){let o=new xt(0),a=s===!0?0:1,c,A,l=null,u=0,f=null,h=new WeakMap,d=null;function m(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let I=y.mapping;(I===Ei||I===_s||I===_a||I===Ea)&&_.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(_):y=t.get(y)}return y}function p(_){let y=_.background,I=h.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},h.set(_,I));let M=_.backgroundBlurriness;if(I.texture!==y||I.version!==y.pmremVersion||I.blurriness!==M){let B=y.image;if(!(B&&(y.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;d===null&&(d=new Ph(i)),I.renderTarget=d.fromTexture(y,M,I.renderTarget),I.texture!==y&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),y.addEventListener("dispose",I.onTextureDispose),I.texture=y),I.version=y.pmremVersion,I.blurriness=M}return I.renderTarget.texture}function g(_){let y=!1,I=m(_);I===null?E(o,a):I&&I.isColor&&(E(I,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(_,y){let I=m(y);I&&I.isCubeTexture?(A===void 0&&(A=new Wt(new Mn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:lr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(M,B,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(y.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(ep),A.material.toneMapped=pe.getTransfer(I.colorSpace)!==ve,(l!==I||u!==I.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,l=I,u=I.version,f=i.toneMapping),A.layers.enableAll(),_.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Wt(new Cn(2,2),new Fe({name:"BackgroundMaterial",uniforms:lr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(I.colorSpace)!==ve,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(l!==I||u!==I.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=I,u=I.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function E(_,y){_.getRGB(Dl,Dh(i)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,y,r)}function x(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,E(o,a)},render:g,addToRenderList:C,dispose:x}}function Y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,b,R,D,N){let U=!1,F=u(w,D,R,b);r!==F&&(r=F,A(r.object)),U=h(w,D,R,N),U&&d(w,D,R,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(w,b,R,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function A(w){return i.bindVertexArray(w)}function l(w){return i.deleteVertexArray(w)}function u(w,b,R,D){let N=D.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let F=w.isInstancedMesh===!0?w.id:0,V=U[F];V===void 0&&(V={},U[F]=V);let O=V[R.id];O===void 0&&(O={},V[R.id]=O);let K=O[N];return K===void 0&&(K=f(c()),O[N]=K),K}function f(w){let b=[],R=[],D=[];for(let N=0;N<e;N++)b[N]=0,R[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:D,object:w,attributes:{},index:null}}function h(w,b,R,D){let N=r.attributes,U=b.attributes,F=0,V=R.getAttributes();for(let O in V)if(V[O].location>=0){let J=N[O],$=U[O];if($===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function d(w,b,R,D){let N={},U=b.attributes,F=0,V=R.getAttributes();for(let O in V)if(V[O].location>=0){let J=U[O];J===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),N[O]=$,F++}r.attributes=N,r.attributesNum=F,r.index=D}function m(){let w=r.newAttributes;for(let b=0,R=w.length;b<R;b++)w[b]=0}function p(w){g(w,0)}function g(w,b){let R=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;R[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),N[w]!==b&&(i.vertexAttribDivisor(w,b),N[w]=b)}function C(){let w=r.newAttributes,b=r.enabledAttributes;for(let R=0,D=b.length;R<D;R++)b[R]!==w[R]&&(i.disableVertexAttribArray(R),b[R]=0)}function E(w,b,R,D,N,U,F){F===!0?i.vertexAttribIPointer(w,b,R,N,U):i.vertexAttribPointer(w,b,R,D,N,U)}function x(w,b,R,D){m();let N=D.attributes,U=R.getAttributes(),F=b.defaultAttributeValues;for(let V in U){let O=U[V];if(O.location>=0){let K=N[V];if(K===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){let J=K.normalized,$=K.itemSize,it=t.get(K);if(it===void 0)continue;let H=it.buffer,P=it.type,z=it.bytesPerElement,X=P===i.INT||P===i.UNSIGNED_INT||K.gpuType===hl;if(K.isInterleavedBufferAttribute){let q=K.data,nt=q.isInterleavedBuffer===!0?q.stride:q.itemSize,dt=K.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ot=0;ot<O.locationSize;ot++)g(O.location+ot,q.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ot=0;ot<O.locationSize;ot++)p(O.location+ot);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ot=0;ot<O.locationSize;ot++)E(O.location+ot,$/O.locationSize,P,J,nt*z,(dt+$/O.locationSize*ot)*z,X)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)g(O.location+q,K.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<O.locationSize;q++)p(O.location+q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let q=0;q<O.locationSize;q++)E(O.location+q,$/O.locationSize,P,J,$*z,$/O.locationSize*q*z,X)}}else if(F!==void 0){let J=F[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}C()}function _(){B();for(let w in n){let b=n[w];for(let R in b){let D=b[R];for(let N in D){let U=D[N];for(let F in U)l(U[F].object),delete U[F];delete D[N]}}delete n[w]}}function y(w){if(n[w.id]===void 0)return;let b=n[w.id];for(let R in b){let D=b[R];for(let N in D){let U=D[N];for(let F in U)l(U[F].object),delete U[F];delete D[N]}}delete n[w.id]}function I(w){for(let b in n){let R=n[b];for(let D in R){let N=R[D];if(N[w.id]===void 0)continue;let U=N[w.id];for(let F in U)l(U[F].object),delete U[F];delete N[w.id]}}}function M(w){for(let b in n){let R=n[b],D=w.isInstancedMesh===!0?w.id:0,N=R[D];if(N!==void 0){for(let U in N){let F=N[U];for(let V in F)l(F[V].object),delete F[V];delete N[U]}delete R[D],Object.keys(R).length===0&&delete n[b]}}}function B(){v(),o=!0,r!==s&&(r=s,A(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:v,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:p,disableUnusedAttributes:C}}function W_(i,t,e){let n;function s(c){n=c}function r(c,A){i.drawArrays(n,c,A),e.update(A,n,1)}function o(c,A,l){l!==0&&(i.drawArraysInstanced(n,c,A,l),e.update(A,n,l))}function a(c,A,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,A,0,l);let f=0;for(let h=0;h<l;h++)f+=A[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==tn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let M=I===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==jt&&I!==Ye&&!M&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",l=c(A);l!==A&&(qt("WebGLRenderer:",A,"not supported, using",l,"instead."),A=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:x,maxSamples:_,samples:y}}function J_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||s;return s=f,n=u.length,h},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,h){let d=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!p)r?l(null):A();else{let C=r?0:n,E=C*4,x=g.clippingState||null;c.value=x,x=l(d,f,E,h);for(let _=0;_!==E;++_)x[_]=e[_];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=C}};function A(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,h,d){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=c.value,d!==!0||p===null){let g=h+m*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,x=h;E!==m;++E,x+=4)o.copy(u[E]).applyMatrix4(C,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Nd=256,X_=3,Z_=20,np=256,ip=16,j_=3,$_=new L,tE=new xt,Nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=$_}=r,c=this._renderer;this._setSize(o);let A=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,d=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(tE));let p=new to(n,s,l);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=d,t.background=m,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,Ma(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===_s?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-X_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eE(),this._integrationMaterial=nE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ip);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(np*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function eE(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function nE(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function iE(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z_}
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
	`)}function sE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===_a||h===Ea)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let m=new Sa(d.height);return m.fromEquirectangularTexture(i,f),t.set(f,m),f.addEventListener("dispose",A),a(m.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,d=h===_a||h===Ea,m=h===Ei||h===_s;if(d||m){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Nl(i)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let C=f.image;return d&&C&&C.height>0||m&&C&&c(C)?(n===null&&(n=new Nl(i)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",l),p.texture):null}}}return f}function a(f,h){return h===_a?f.mapping=Ei:h===Ea&&(f.mapping=_s),f}function c(f){let h=0,d=6;for(let m=0;m<d;m++)f[m]!==void 0&&h++;return h===d}function A(f){let h=f.target;h.removeEventListener("dispose",A);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function l(f){let h=f.target;h.removeEventListener("dispose",l);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function oE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function A(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function l(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function u(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let C=m!==null?m.count:p.count-1,E=p.count>=65535?qr:ps,x=new E(Math.ceil(C/3)*6,1),_=x.array;if(m!==null){let I=m.array;g=m.version;for(let M=0,B=0;M<C;M+=3){let v=I[M+0],w=I[M+1],b=I[M+2];_[B++]=v,_[B++]=w,_[B++]=w,_[B++]=b,_[B++]=b,_[B++]=v}}else{g=p.version;for(let I=0,M=0;I<C;I+=3){let B=I+0,v=I+1,w=I+2;_[M++]=B,_[M++]=v,_[M++]=v,_[M++]=w,_[M++]=w,_[M++]=B}}x.version=g;let y=r.get(d);y&&t.remove(y),r.set(d,x)}function f(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&u(d)}else u(d);return r.get(d)}function h(){for(let d in s){let m=s[d].deref();m!==void 0&&c(m)}}return{get:A,update:l,getWireframeAttribute:f,dispose:h}}function aE(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function A(u,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,u*o,h),e.update(f,n,h))}function l(u,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,h);let m=0;for(let p=0;p<h;p++)m+=f[p];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=A,this.renderMultiDraw=l}function cE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lE(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let A=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==u){let B=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;h===!0&&(E=1),d===!0&&(E=2),m===!0&&(E=3);let x=a.attributes.position.count*E,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*_*4*u),I=new Zo(y,x,_,u);I.type=Ye,I.needsUpdate=!0;let M=E*4;for(let v=0;v<u;v++){let w=p[v],b=g[v],R=C[v],D=x*_*4*v;for(let N=0;N<w.count;N++){let U=N*M;h===!0&&(s.fromBufferAttribute(w,N),y[D+U+0]=s.x,y[D+U+1]=s.y,y[D+U+2]=s.z,y[D+U+3]=0),d===!0&&(s.fromBufferAttribute(b,N),y[D+U+4]=s.x,y[D+U+5]=s.y,y[D+U+6]=s.z,y[D+U+7]=0),m===!0&&(s.fromBufferAttribute(R,N),y[D+U+8]=s.x,y[D+U+9]=s.y,y[D+U+10]=s.z,y[D+U+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new St(x,_)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let m=0;m<A.length;m++)h+=A[m];let d=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",A)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function AE(i,t,e,n,s){let r=new WeakMap;function o(A){let l=s.render.frame,u=A.geometry,f=t.get(A,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",c)===!1&&A.addEventListener("dispose",c),r.get(A)!==l&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,l))),A.isSkinnedMesh){let h=A.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function a(){r=new WeakMap}function c(A){let l=A.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}var hE={[Ah]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function uE(i,t,e,n,s,r){let o=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,A=null,l=new Lt;l.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(l,u),h=new fa(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,C=null,E=[],x=!1,_=performance.now();this.setSize=function(y,I){o.setSize(y,I),a!==null&&a.setSize(y,I),c!==null&&c.setSize(y,I);for(let M=0;M<E.length;M++){let B=E[M];B.setSize&&B.setSize(y,I)}},this.setEffects=function(y){E=y,x=E.length>0&&E[0].isRenderPass===!0;let I=o.width,M=o.height;E.length>0&&a===null&&(a=new hn(I,M,{type:$e,depthBuffer:!1,stencilBuffer:!1}),c=new hn(I,M,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&E.some(v=>v.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&A===null&&(A=new Vi(I,M),r===!0&&(A.format=yi,A.type=nr)),o.dispose(),o.depthTexture=B?A:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let v=0;v<E.length;v++){let w=E[v];w.setSize&&w.setSize(I,M),B&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(A)}},this.begin=function(y,I){if(p||y.toneMapping===_i&&E.length===0)return!1;if(C=I,I!==null){let M=I.width,B=I.height;(o.width!==M||o.height!==B)&&this.setSize(M,B)}return x===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=_i,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=g,p=!0;let I=performance.now(),M=(I-_)/1e3;_=I;let B=o,v=a;for(let w=0;w<E.length;w++){let b=E[w];b.enabled!==!1&&(b.render(y,v,B,M),b.needsSwap!==!1&&(B=v,v=v===a?c:a))}if(d!==y.outputColorSpace||m!==y.toneMapping){d=y.outputColorSpace,m=y.toneMapping,u.defines={},pe.getTransfer(d)===ve&&(u.defines.SRGB_TRANSFER="");let w=hE[m];w&&(u.defines[w]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,y.setRenderTarget(C),y.render(f,h),C=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A!==null&&A.dispose(),l.dispose(),u.dispose()}}var sp=new Ke,rp=new Vi(1,1),op=new sa(1),ap=new Zo,cp=new Kr,lp=new ia,Ud=[],Pd=[],Od=new Float32Array(16),Gd=new Float32Array(9),kd=new Float32Array(4);function xo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pl(i,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function pE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function gE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function mE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),sn(e,n)}}function IE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),sn(e,n)}}function CE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),sn(e,n)}}function xE(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _E(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function EE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function yE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function ME(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function BE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function SE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Ol(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function wE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(rp):r=sp,e.setTexture2D(t||r,s)}function bE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cp,s)}function TE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(op):r=lp,e.setTextureCube(t||r,s)}function RE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ap,s)}function DE(i){switch(i){case 5126:return fE;case 35664:return dE;case 35665:return pE;case 35666:return gE;case 35674:return mE;case 35675:return IE;case 35676:return CE;case 5124:case 35670:return xE;case 35667:case 35671:return _E;case 35668:case 35672:return EE;case 35669:case 35673:return yE;case 5125:return ME;case 36294:return vE;case 36295:return BE;case 36296:return SE;case 35678:case 36198:case 36298:case 36306:case 35682:return wE;case 35679:case 36299:case 36307:return bE;case 35680:case 36300:case 36308:case 36293:return TE;case 36289:case 36303:case 36311:case 36292:return RE}}function QE(i,t){i.uniform1fv(this.addr,t)}function FE(i,t){let e=xo(t,this.size,2);i.uniform2fv(this.addr,e)}function LE(i,t){let e=xo(t,this.size,3);i.uniform3fv(this.addr,e)}function NE(i,t){let e=xo(t,this.size,4);i.uniform4fv(this.addr,e)}function UE(i,t){let e=xo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function PE(i,t){let e=xo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function OE(i,t){let e=xo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function GE(i,t){i.uniform1iv(this.addr,t)}function kE(i,t){i.uniform2iv(this.addr,t)}function zE(i,t){i.uniform3iv(this.addr,t)}function HE(i,t){i.uniform4iv(this.addr,t)}function VE(i,t){i.uniform1uiv(this.addr,t)}function KE(i,t){i.uniform2uiv(this.addr,t)}function YE(i,t){i.uniform3uiv(this.addr,t)}function WE(i,t){i.uniform4uiv(this.addr,t)}function qE(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ol(rp):o=sp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function JE(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cp,r[o])}function XE(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ol(op):o=lp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ZE(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ap,r[o])}function jE(i){switch(i){case 5126:return QE;case 35664:return FE;case 35665:return LE;case 35666:return NE;case 35674:return UE;case 35675:return PE;case 35676:return OE;case 5124:case 35670:return GE;case 35667:case 35671:return kE;case 35668:case 35672:return zE;case 35669:case 35673:return HE;case 5125:return VE;case 36294:return KE;case 36295:return YE;case 36296:return WE;case 35678:case 36198:case 36298:case 36306:case 35682:return qE;case 35679:case 36299:case 36307:return JE;case 35680:case 36300:case 36308:case 36293:return XE;case 36289:case 36303:case 36311:case 36292:return ZE}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=DE(e.type)}},Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jE(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function $E(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],c=r[2]==="]",A=r[3];if(c&&(a=a|0),A===void 0||A==="["&&o+2===s){zd(e,A===void 0?new Oh(a,i,t):new Gh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new kh(a),zd(e,u)),e=u}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);$E(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ty=37297,ey=0;function ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vd=new te;function iy(i){pe._getMatrix(Vd,pe.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ny(i.getShaderSource(t),a)}else return r}function sy(i,t){let e=iy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ry={[Ah]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[fh]:"ACESFilmic",[ph]:"AgX",[gh]:"Neutral",[dh]:"Custom"};function oy(i,t){let e=ry[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new L;function ay(){pe.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ba(i){return i!==""}function Yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(hy,uy)}function uy(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(fy,dy)}function dy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var py={[$s]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function gy(i){return py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var my={[_s]:"ENVMAP_MODE_REFRACTION"};function Iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":my[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cy={[xa]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function xy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cy[i.combine]||"ENVMAP_BLENDING_NONE"}function _y(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=gy(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Iy(e),u=xy(e),f=cy(e),h=ly(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(m=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?oe.tonemapping_pars_fragment:"",e.toneMapping!==_i?oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,sy("linearToOutputTexel",e.outputColorSpace),ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),o=zh(o),o=Yd(o,e),o=Wd(o,e),a=zh(a),a=Yd(a,e),a=Wd(a,e),o=qd(o),a=qd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=g+m+o,E=g+p+a,x=Hd(s,s.VERTEX_SHADER,C),_=Hd(s,s.FRAGMENT_SHADER,E);s.attachShader(d,x),s.attachShader(d,_),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(v){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(d)||"",b=s.getShaderInfoLog(x)||"",R=s.getShaderInfoLog(_)||"",D=w.trim(),N=b.trim(),U=R.trim(),F=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,_);else{let O=Kd(s,x,"vertex"),K=Kd(s,_,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+D+`
`+O+`
`+K)}else D!==""?qt("WebGLProgram: Program Info Log:",D):(N===""||U==="")&&(V=!1);V&&(v.diagnostics={runnable:F,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(x),s.deleteShader(_),I=new Io(s,d),M=Ay(s,d)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,ty)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=_,this}var Ey=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=Ey++,this.code=t,this.usedTimes=0}};function yy(i){return i===ln||i===ar||i===cr}function My(i,t,e,n,s,r){let o=new Yr,a=new Hh,c=new Set,A=[],l=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(I){return c.add(I),I===0?"uv":`uv${I}`}function d(I,M,B,v,w,b){let R=v.fog,D=w.geometry,N=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?v.environment:null,U=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,F=t.get(I.envMap||N,U),V=f[I.type],O=n.precision;I.precision!==null&&(O=n.getMaxPrecision(I.precision),O!==I.precision&&qt("WebGLProgram.getParameters:",I.precision,"not supported, using",O,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=K!==void 0?K.length:0,$=0;D.morphAttributes.position!==void 0&&($=1),D.morphAttributes.normal!==void 0&&($=2),D.morphAttributes.color!==void 0&&($=3);let it,H,P,z;if(V){let Mt=vi[V];it=Mt.vertexShader,H=Mt.fragmentShader}else{it=I.vertexShader,H=I.fragmentShader;let Mt=a.getVertexShaderStage(I),se=a.getFragmentShaderStage(I);a.update(I,Mt,se),P=Mt.id,z=se.id}let X=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),nt=w.isInstancedMesh===!0,dt=w.isBatchedMesh===!0,ot=!!I.map,It=!!I.matcap,Dt=!!F,vt=Dt&&F.isPMREMTexture===!0,wt=!!I.aoMap,Ct=!!I.lightMap,re=!!I.bumpMap&&I.wireframe===!1,Xt=!!I.normalMap,_e=!!I.displacementMap,Ae=!!I.emissiveMap,Ie=!!I.metalnessMap,fe=!!I.roughnessMap,Ce=I.anisotropy>0,W=I.clearcoat>0,ce=I.diffuseRoughness>0,zt=I.dispersion>0,Vt=I.retroreflectivity>0,lt=I.iridescence>0,le=I.sheen>0,Ut=I.transmission>0,Qt=Ce&&!!I.anisotropyMap,Q=W&&!!I.clearcoatMap,S=W&&!!I.clearcoatNormalMap,Y=W&&!!I.clearcoatRoughnessMap,ct=ce&&!!I.diffuseRoughnessMap,rt=lt&&!!I.iridescenceMap,pt=lt&&!!I.iridescenceThicknessMap,At=le&&!!I.sheenColorMap,tt=le&&!!I.sheenRoughnessMap,st=!!I.specularMap,ft=!!I.specularColorMap,Rt=!!I.specularIntensityMap,G=Ut&&!!I.transmissionMap,at=Ut&&!!I.thicknessMap,ht=!!I.gradientMap,mt=!!I.alphaMap,yt=I.alphaTest>0,Bt=!!I.alphaHash,Yt=!!I.extensions,ut=_i;I.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ut=i.toneMapping);let $t=vt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Gt={shaderID:V,shaderType:I.type,shaderName:I.name,vertexShader:it,fragmentShader:H,defines:I.defines,customVertexShaderID:P,customFragmentShaderID:z,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:O,batching:dt,batchingColor:dt&&w._colorsTexture!==null,instancing:nt,instancingColor:nt&&w.instanceColor!==null,instancingMorph:nt&&w.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ot,matcap:It,envMap:Dt,envMapMode:Dt&&F.mapping,envMapPMREM:vt,envMapMaxLod:vt?$t.length-1:null,envMapSize:vt?$t[0].width:null,aoMap:wt,lightMap:Ct,bumpMap:re,normalMap:Xt,displacementMap:_e,emissiveMap:Ae,normalMapObjectSpace:Xt&&I.normalMapType===Id,normalMapTangentSpace:Xt&&I.normalMapType===mo,packedNormalMap:Xt&&I.normalMapType===mo&&yy(I.normalMap.format),metalnessMap:Ie,roughnessMap:fe,anisotropy:Ce,anisotropyMap:Qt,clearcoat:W,clearcoatMap:Q,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:ce,diffuseRoughnessMap:ct,dispersion:zt,retroreflection:Vt,iridescence:lt,iridescenceMap:rt,iridescenceThicknessMap:pt,sheen:le,sheenColorMap:At,sheenRoughnessMap:tt,specularMap:st,specularColorMap:ft,specularIntensityMap:Rt,transmission:Ut,transmissionMap:G,thicknessMap:at,gradientMap:ht,opaque:I.transparent===!1&&I.blending===no&&I.alphaToCoverage===!1,alphaMap:mt,alphaTest:yt,alphaHash:Bt,combine:I.combine,mapUv:ot&&h(I.map.channel),aoMapUv:wt&&h(I.aoMap.channel),lightMapUv:Ct&&h(I.lightMap.channel),bumpMapUv:re&&h(I.bumpMap.channel),normalMapUv:Xt&&h(I.normalMap.channel),displacementMapUv:_e&&h(I.displacementMap.channel),emissiveMapUv:Ae&&h(I.emissiveMap.channel),metalnessMapUv:Ie&&h(I.metalnessMap.channel),roughnessMapUv:fe&&h(I.roughnessMap.channel),anisotropyMapUv:Qt&&h(I.anisotropyMap.channel),clearcoatMapUv:Q&&h(I.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&h(I.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&h(I.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&h(I.iridescenceThicknessMap.channel),sheenColorMapUv:At&&h(I.sheenColorMap.channel),sheenRoughnessMapUv:tt&&h(I.sheenRoughnessMap.channel),specularMapUv:st&&h(I.specularMap.channel),specularColorMapUv:ft&&h(I.specularColorMap.channel),specularIntensityMapUv:Rt&&h(I.specularIntensityMap.channel),transmissionMapUv:G&&h(I.transmissionMap.channel),thicknessMapUv:at&&h(I.thicknessMap.channel),alphaMapUv:mt&&h(I.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Xt||Ce),vertexNormals:!!D.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!D.attributes.uv&&(ot||mt),fog:!!R,useFog:I.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||D.attributes.normal===void 0&&Xt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:$,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:ot&&I.map.isVideoTexture===!0&&pe.getTransfer(I.map.colorSpace)===ve,decodeVideoTextureEmissive:Ae&&I.emissiveMap.isVideoTexture===!0&&pe.getTransfer(I.emissiveMap.colorSpace)===ve,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===ne,flipSided:I.side===je,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Yt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&I.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(I){let M=[];if(I.shaderID?M.push(I.shaderID):(M.push(I.customVertexShaderID),M.push(I.customFragmentShaderID)),I.defines!==void 0)for(let B in I.defines)M.push(B),M.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(p(M,I),g(M,I)),M.push(I.customProgramCacheKey),M.join()}function p(I,M){I.push(M.precision),I.push(M.outputColorSpace),I.push(M.envMapMode),I.push(M.envMapPMREM),I.push(M.envMapMaxLod),I.push(M.envMapSize),I.push(M.mapUv),I.push(M.alphaMapUv),I.push(M.lightMapUv),I.push(M.aoMapUv),I.push(M.bumpMapUv),I.push(M.normalMapUv),I.push(M.displacementMapUv),I.push(M.emissiveMapUv),I.push(M.metalnessMapUv),I.push(M.roughnessMapUv),I.push(M.anisotropyMapUv),I.push(M.clearcoatMapUv),I.push(M.clearcoatNormalMapUv),I.push(M.clearcoatRoughnessMapUv),I.push(M.diffuseRoughnessMapUv),I.push(M.iridescenceMapUv),I.push(M.iridescenceThicknessMapUv),I.push(M.sheenColorMapUv),I.push(M.sheenRoughnessMapUv),I.push(M.specularMapUv),I.push(M.specularColorMapUv),I.push(M.specularIntensityMapUv),I.push(M.transmissionMapUv),I.push(M.thicknessMapUv),I.push(M.combine),I.push(M.fogExp2),I.push(M.sizeAttenuation),I.push(M.morphTargetsCount),I.push(M.numSunLights),I.push(M.numDirLights),I.push(M.numPointLights),I.push(M.numSpotLights),I.push(M.numSpotLightMaps),I.push(M.numHemiLights),I.push(M.numRectAreaLights),I.push(M.numSunLightShadows),I.push(M.numDirLightShadows),I.push(M.numPointLightShadows),I.push(M.numSpotLightShadows),I.push(M.numSpotLightShadowsWithMaps),I.push(M.numLightProbeGrids),I.push(M.shadowMapType),I.push(M.toneMapping),I.push(M.numClippingPlanes),I.push(M.numClipIntersection),I.push(M.depthPacking)}function g(I,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function C(I){let M=f[I.type],B;if(M){let v=vi[M];B=Td.clone(v.uniforms)}else B=I.uniforms;return B}function E(I,M){let B=l.get(M);return B!==void 0?++B.usedTimes:(B=new _y(i,M,I,s),A.push(B),l.set(M,B)),B}function x(I){if(--I.usedTimes===0){let M=A.indexOf(I);A[M]=A[A.length-1],A.pop(),l.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function y(){a.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:C,acquireProgram:E,releaseProgram:x,releaseShaderCache:_,programs:A,dispose:y}}function vy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function By(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,d,m,p,g){let C=i[t];return C===void 0?(C={id:f.id,object:f,geometry:h,material:d,materialVariant:o(f),groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},i[t]=C):(C.id=f.id,C.object=f,C.geometry=h,C.material=d,C.materialVariant=o(f),C.groupOrder=m,C.renderOrder=f.renderOrder,C.z=p,C.group=g),t++,C}function c(f,h,d,m,p,g,C){C.reversedDepth===!0&&(p=-p);let E=a(f,h,d,m,p,g);d.transmission>0?n.push(E):d.transparent===!0?s.push(E):e.push(E)}function A(f,h,d,m,p,g){let C=a(f,h,d,m,p,g);d.transmission>0?n.unshift(C):d.transparent===!0?s.unshift(C):e.unshift(C)}function l(f,h){e.length>1&&e.sort(f||By),n.length>1&&n.sort(h||Xd),s.length>1&&s.sort(h||Xd)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:A,finish:u,sort:l}}function Sy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new xt};break;case"SpotLight":e={position:new L,direction:new L,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function by(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ty=0;function Ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dy(i){let t=new wy,e=by(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ee,o=new ee;function a(A){let l=0,u=0,f=0,h=0,d=0,m=0,p=0,g=0,C=0,E=0,x=0,_=0,y=0,I=0,M=0,B=0;A.sort(Ry);for(let w=0,b=A.length;w<b;w++){let R=A[w],D=R.color,N=R.intensity,U=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ln?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)l+=D.r*N,u+=D.g*N,f+=D.b*N;else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,K=e.get(R);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[d]=K,n.sunShadowMap[d]=F;let J=O.getViewportCount();for(let $=0;$<J;$++)n.sunShadowMatrix[m+$]=O.getMatrix($),n.sunShadowCascade[m+$]=O._cascadeData[$];m+=J,d++}n.sun[h]=V,h++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,K=e.get(R);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(D).multiplyScalar(N),V.distance=U,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[C]=V;let O=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,O.updateMatrices(R),R.castShadow&&B++),n.spotLightMatrix[C]=O.matrix,R.castShadow){let K=e.get(R);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.spotShadow[C]=K,n.spotShadowMap[C]=F,I++}C++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(D).multiplyScalar(N),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=V,E++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let O=R.shadow,K=e.get(R);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,K.shadowCameraNear=O.camera.near,K.shadowCameraFar=O.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(N),V.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[x]=V,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let v=n.hash;(v.sunLength!==h||v.directionalLength!==p||v.pointLength!==g||v.spotLength!==C||v.rectAreaLength!==E||v.hemiLength!==x||v.numSunShadows!==d||v.numDirectionalShadows!==_||v.numPointShadows!==y||v.numSpotShadows!==I||v.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=p,n.spot.length=C,n.rectArea.length=E,n.point.length=g,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+M-B,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=B,v.sunLength=h,v.directionalLength=p,v.pointLength=g,v.spotLength=C,v.rectAreaLength=E,v.hemiLength=x,v.numSunShadows=d,v.numDirectionalShadows=_,v.numPointShadows=y,v.numSpotShadows=I,v.numSpotMaps=M,n.version=Ty++)}function c(A,l){let u=0,f=0,h=0,d=0,m=0,p=0,g=l.matrixWorldInverse;for(let C=0,E=A.length;C<E;C++){let x=A[C];if(x.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function jd(i){let t=new Dy(i),e=[],n=[],s=[];function r(u){l.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function A(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:A,pushLight:o,pushShadow:a}}function Qy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jd(i),t.set(s,[a])):r>=o.length?(a=new jd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`,Ny=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Uy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],$d=new ee,va=new L,Uh=new L;function Py(i,t,e){let n=new Ci,s=new St,r=new St,o=new De,a=new $r,c=new Zc,A={},l=e.maxTextureSize,u={[Rn]:je,[je]:Rn,[ne]:ne},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Fy,fragmentShader:Ly}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let d=new Lt;d.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Wt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(y,I,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===jf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let B=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),b=i.state;b.setBlending(tr),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let R=g!==this.type;R&&I.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=y.length;D<N;D++){let U=y[D],F=U.shadow;if(F===void 0){qt("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=O,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===eo){if(U.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new hn(s.x,s.y,{format:ln,type:$e,minFilter:ae,magFilter:ae,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Vi(s.x,s.y,Ye),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=gi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=be,F.map.depthTexture.magFilter=be}else U.isPointLight?(F.map=new Sa(s.x),F.map.depthTexture=new sa(s.x,ai)):(F.map=new hn(s.x,s.y),F.map.depthTexture=new Vi(s.x,s.y,ai)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=gi,this.type===$s?(F.map.depthTexture.compareFunction=O?Mh:yh,F.map.depthTexture.minFilter=ae,F.map.depthTexture.magFilter=ae):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=be,F.map.depthTexture.magFilter=be);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,M);let J=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let $=0;$<K;$++){let it=F.getCamera($);if(U.isPointLight){let H=F.camera,P=F.matrix,z=U.distance||H.far;z!==H.far&&(H.far=z,H.updateProjectionMatrix()),va.setFromMatrixPosition(U.matrixWorld),H.position.copy(va),Uh.copy(H.position),Uh.add(Ny[$]),H.up.copy(Uy[$]),H.lookAt(Uh),H.updateMatrixWorld(),P.makeTranslation(-va.x,-va.y,-va.z),$d.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F._frustum.setFromProjectionMatrix($d,H.coordinateSystem,H.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,$),i.clear();else{$===0&&(i.setRenderTarget(F.map),i.clear());let H=F.getViewport($);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),b.viewport(o)}n=F.getFrustum($),x(I,M,it,U,J,this.type)}F.isPointLightShadow!==!0&&this.type===eo&&C(F,M),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(B,v,w)};function C(y,I){let M=t.update(m);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new hn(s.x,s.y,{format:ln,type:$e}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(I,null,M,f,m,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(I,null,M,h,m,null)}function E(y,I,M,B){let v=null,w=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)v=w;else if(v=M.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let b=v.uuid,R=I.uuid,D=A[b];D===void 0&&(D={},A[b]=D);let N=D[R];N===void 0&&(N=v.clone(),D[R]=N,I.addEventListener("dispose",_)),v=N}if(v.visible=I.visible,v.wireframe=I.wireframe,B===eo?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let b=i.properties.get(v);b.light=M}return v}function x(y,I,M,B,v,w){if(y.visible===!1)return;if(y.layers.test(v)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===eo)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let D=t.update(y),N=y.material;if(Array.isArray(N)){let U=D.groups;for(let F=0,V=U.length;F<V;F++){let O=U[F],K=N[O.materialIndex];if(K&&K.visible){let J=E(y,K,B,w);y.onBeforeShadow(i,y,I,M,D,J,O),i.renderBufferDirect(M,null,D,J,y,O),y.onAfterShadow(i,y,I,M,D,J,O)}}}else if(N.visible){let U=E(y,N,B,w);y.onBeforeShadow(i,y,I,M,D,U,null),i.renderBufferDirect(M,null,D,U,y,null),y.onAfterShadow(i,y,I,M,D,U,null)}}let R=y.children;for(let D=0,N=R.length;D<N;D++)x(R[D],I,M,B,v,w)}function _(y){y.target.removeEventListener("dispose",_);for(let M in A){let B=A[M],v=y.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}function Oy(i,t){function e(){let G=!1,at=new De,ht=null,mt=new De(0,0,0,0);return{setMask:function(yt){ht!==yt&&!G&&(i.colorMask(yt,yt,yt,yt),ht=yt)},setLocked:function(yt){G=yt},setClear:function(yt,Bt,Yt,ut,$t){$t===!0&&(yt*=ut,Bt*=ut,Yt*=ut),at.set(yt,Bt,Yt,ut),mt.equals(at)===!1&&(i.clearColor(yt,Bt,Yt,ut),mt.copy(at))},reset:function(){G=!1,ht=null,mt.set(-1,0,0,0)}}}function n(){let G=!1,at=!1,ht=null,mt=null,yt=null;return{setReversed:function(Bt){if(at!==Bt){let Yt=t.get("EXT_clip_control");Bt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),at=Bt;let ut=yt;yt=null,this.setClear(ut)}},getReversed:function(){return at},setTest:function(Bt){Bt?q(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Bt){ht!==Bt&&!G&&(i.depthMask(Bt),ht=Bt)},setFunc:function(Bt){if(at&&(Bt=wd[Bt]),mt!==Bt){switch(Bt){case Rc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Bt}},setLocked:function(Bt){G=Bt},setClear:function(Bt){yt!==Bt&&(yt=Bt,at&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){G=!1,ht=null,mt=null,yt=null,at=!1}}}function s(){let G=!1,at=null,ht=null,mt=null,yt=null,Bt=null,Yt=null,ut=null,$t=null;return{setTest:function(Gt){G||(Gt?q(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Gt){at!==Gt&&!G&&(i.stencilMask(Gt),at=Gt)},setFunc:function(Gt,Mt,se){(ht!==Gt||mt!==Mt||yt!==se)&&(i.stencilFunc(Gt,Mt,se),ht=Gt,mt=Mt,yt=se)},setOp:function(Gt,Mt,se){(Bt!==Gt||Yt!==Mt||ut!==se)&&(i.stencilOp(Gt,Mt,se),Bt=Gt,Yt=Mt,ut=se)},setLocked:function(Gt){G=Gt},setClear:function(Gt){$t!==Gt&&(i.clearStencil(Gt),$t=Gt)},reset:function(){G=!1,at=null,ht=null,mt=null,yt=null,Bt=null,Yt=null,ut=null,$t=null}}}let r=new e,o=new n,a=new s,c={},A=new WeakMap,l={},u={},f={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,E=null,x=null,_=null,y=null,I=null,M=new xt(0,0,0),B=0,v=!1,w=null,b=null,R=null,D=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=V>=2);let K=null,J={},$=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),H=new De().fromArray($),P=new De().fromArray(it);function z(G,at,ht,mt){let yt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(G,Bt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ht;Yt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(at+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Bt}let X={};X[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Or),Xt(!1),_e(oh),q(i.CULL_FACE),Ct(tr);function q(G){l[G]!==!0&&(i.enable(G),l[G]=!0)}function nt(G){l[G]!==!1&&(i.disable(G),l[G]=!1)}function dt(G,at){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===at&&f[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),f[i.DRAW_FRAMEBUFFER]=at,f[i.READ_FRAMEBUFFER]=at,!0):f[G]===at?!1:(i.bindFramebuffer(G,at),f[G]=at,!0)}function ot(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function It(G,at){let ht=d,mt=!1;if(G){ht=h.get(at),ht===void 0&&(ht=[],h.set(at,ht));let yt=G.textures;if(ht.length!==yt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Yt=yt.length;Bt<Yt;Bt++)ht[Bt]=i.COLOR_ATTACHMENT0+Bt;ht.length=yt.length,mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ht)}function Dt(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let vt={[er]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};vt[ed]=i.MIN,vt[Al]=i.MAX;let wt={[nd]:i.ZERO,[ma]:i.ONE,[id]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(G,at,ht,mt,yt,Bt,Yt,ut,$t,Gt){if(G===tr){p===!0&&(nt(i.BLEND),p=!1);return}if(p===!1&&(q(i.BLEND),p=!0),G!==io){if(G!==g||Gt!==v){if((C!==er||_!==er)&&(i.blendEquation(i.FUNC_ADD),C=er,_=er),Gt)switch(G){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",G);break}else switch(G){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",G);break}E=null,x=null,y=null,I=null,M.set(0,0,0),B=0,g=G,v=Gt}return}yt=yt||at,Bt=Bt||ht,Yt=Yt||mt,(at!==C||yt!==_)&&(i.blendEquationSeparate(vt[at],vt[yt]),C=at,_=yt),(ht!==E||mt!==x||Bt!==y||Yt!==I)&&(i.blendFuncSeparate(wt[ht],wt[mt],wt[Bt],wt[Yt]),E=ht,x=mt,y=Bt,I=Yt),(ut.equals(M)===!1||$t!==B)&&(i.blendColor(ut.r,ut.g,ut.b,$t),M.copy(ut),B=$t),g=G,v=!1}function re(G,at){G.side===ne?nt(i.CULL_FACE):q(i.CULL_FACE);let ht=G.side===je;at&&(ht=!ht),Xt(ht),G.blending===no&&G.transparent===!1?Ct(tr):Ct(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let mt=G.stencilWrite;a.setTest(mt),mt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ie(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(G){w!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),w=G)}function _e(G){G!==Xf?(q(i.CULL_FACE),G!==b&&(G===oh?i.cullFace(i.BACK):G===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),b=G}function Ae(G){G!==R&&(F&&i.lineWidth(G),R=G)}function Ie(G,at,ht){G?(q(i.POLYGON_OFFSET_FILL),(D!==at||N!==ht)&&(D=at,N=ht,o.getReversed()&&(at=-at,ht=-ht),i.polygonOffset(at,ht))):nt(i.POLYGON_OFFSET_FILL)}function fe(G){G?q(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Ce(G){G===void 0&&(G=i.TEXTURE0+U-1),K!==G&&(i.activeTexture(G),K=G)}function W(G,at,ht){ht===void 0&&(K===null?ht=i.TEXTURE0+U-1:ht=K);let mt=J[ht];mt===void 0&&(mt={type:void 0,texture:void 0},J[ht]=mt),(mt.type!==G||mt.texture!==at)&&(K!==ht&&(i.activeTexture(ht),K=ht),i.bindTexture(G,at||X[G]),mt.type=G,mt.texture=at)}function ce(){let G=J[K];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function lt(){try{i.texSubImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function le(){try{i.texSubImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Q(){try{i.texStorage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function S(){try{i.texStorage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Y(){try{i.texImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function ct(){try{i.texImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function rt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function pt(G,at){u[G]!==at&&(i.pixelStorei(G,at),u[G]=at)}function At(G){H.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function tt(G){P.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),P.copy(G))}function st(G,at){let ht=A.get(at);ht===void 0&&(ht=new WeakMap,A.set(at,ht));let mt=ht.get(G);mt===void 0&&(mt=i.getUniformBlockIndex(at,G.name),i.uniformBlockBinding(at,mt,mt),ht.set(G,mt))}function ft(G,at,ht){let yt=A.get(at).get(G);c[yt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ht),c[yt]=ht)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},K=null,J={},f={},c={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,E=null,x=null,_=null,y=null,I=null,M=new xt(0,0,0),B=0,v=!1,w=null,b=null,R=null,D=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:nt,bindFramebuffer:dt,getBoundFramebuffer:ot,drawBuffers:It,useProgram:Dt,setBlending:Ct,setMaterial:re,setFlipSided:Xt,setCullFace:_e,setLineWidth:Ae,setPolygonOffset:Ie,setScissorTest:fe,activeTexture:Ce,bindTexture:W,unbindTexture:ce,compressedTexImage2D:zt,compressedTexImage3D:Vt,texImage2D:Y,texImage3D:ct,pixelStorei:pt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:ft,texStorage2D:Q,texStorage3D:S,texSubImage2D:lt,texSubImage3D:le,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Qt,scissor:At,viewport:tt,reset:Rt}}function Gy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new St,l=new WeakMap,u=new Set,f,h=new WeakMap,d=new Set,m=new FinalizationRegistry(Q=>d.delete(Q)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Q,S){return p?new OffscreenCanvas(Q,S):zr("canvas")}function C(Q,S,Y){let ct=1,rt=Qt(Q);if((rt.width>Y||rt.height>Y)&&(ct=Y/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let pt=Math.floor(ct*rt.width),At=Math.floor(ct*rt.height);f===void 0&&(f=g(pt,At));let tt=S?g(pt,At):f;return tt.width=pt,tt.height=At,tt.getContext("2d").drawImage(Q,0,0,pt,At),qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+pt+"x"+At+")."),tt}else return"data"in Q&&qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),Q;return Q}function E(Q){return Q.type===Ye&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Q.generateMipmaps}function x(Q){i.generateMipmap(Q)}function _(Q){return Q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?i.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Q,S,Y,ct,rt,pt=!1){if(Q!==null){if(i[Q]!==void 0)return i[Q];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let At;ct&&(At=t.get("EXT_texture_norm16"),At||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===i.RED&&(Y===i.FLOAT&&(tt=i.R32F),Y===i.HALF_FLOAT&&(tt=i.R16F),Y===i.UNSIGNED_BYTE&&(tt=i.R8),Y===i.UNSIGNED_SHORT&&At&&(tt=At.R16_EXT),Y===i.SHORT&&At&&(tt=At.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.R8UI),Y===i.UNSIGNED_SHORT&&(tt=i.R16UI),Y===i.UNSIGNED_INT&&(tt=i.R32UI),Y===i.BYTE&&(tt=i.R8I),Y===i.SHORT&&(tt=i.R16I),Y===i.INT&&(tt=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(tt=i.RG32F),Y===i.HALF_FLOAT&&(tt=i.RG16F),Y===i.UNSIGNED_BYTE&&(tt=i.RG8),Y===i.UNSIGNED_SHORT&&At&&(tt=At.RG16_EXT),Y===i.SHORT&&At&&(tt=At.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Y===i.UNSIGNED_INT&&(tt=i.RG32UI),Y===i.BYTE&&(tt=i.RG8I),Y===i.SHORT&&(tt=i.RG16I),Y===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Y===i.UNSIGNED_INT&&(tt=i.RGB32UI),Y===i.BYTE&&(tt=i.RGB8I),Y===i.SHORT&&(tt=i.RGB16I),Y===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Y===i.BYTE&&(tt=i.RGBA8I),Y===i.SHORT&&(tt=i.RGBA16I),Y===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&At&&(tt=At.RGB16_EXT),Y===i.SHORT&&At&&(tt=At.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),S===i.RGBA){let st=pt?Gr:pe.getTransfer(rt);Y===i.FLOAT&&(tt=i.RGBA32F),Y===i.HALF_FLOAT&&(tt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(tt=st===ve?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&At&&(tt=At.RGBA16_EXT),Y===i.SHORT&&At&&(tt=At.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function I(Q,S){let Y;return Q?S===null||S===ai||S===nr?Y=i.DEPTH24_STENCIL8:S===Ye?Y=i.DEPTH32F_STENCIL8:S===Wi&&(Y=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ai||S===nr?Y=i.DEPTH_COMPONENT24:S===Ye?Y=i.DEPTH_COMPONENT32F:S===Wi&&(Y=i.DEPTH_COMPONENT16),Y}function M(Q,S){return E(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==be&&Q.minFilter!==ae?Math.log2(Math.max(S.width,S.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?S.mipmaps.length:1}function B(Q){let S=new WeakRef(Q);n.get(Q).__ref=S,d.add(S),m.register(Q,S,S)}function v(Q){let S=n.get(Q).__ref;S!==void 0&&(d.delete(S),m.unregister(S))}function w(Q){R(Q.target)}function b(Q){D(Q.target)}function R(Q){Q.removeEventListener("dispose",w),v(Q),U(Q),Q.isVideoTexture&&l.delete(Q),Q.isHTMLTexture&&u.delete(Q)}function D(Q){Q.removeEventListener("dispose",b),v(Q),V(Q)}function N(){for(let Q of d){let S=Q.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):R(S))}d.clear(),u.clear()}function U(Q){let S=n.get(Q);if(S.__webglInit===void 0)return;let Y=Q.source,ct=h.get(Y);if(ct){let rt=ct[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&F(Q),Object.keys(ct).length===0&&h.delete(Y)}n.remove(Q)}function F(Q){let S=n.get(Q);i.deleteTexture(S.__webglTexture);let Y=Q.source,ct=h.get(Y);delete ct[S.__cacheKey],o.memory.textures--}function V(Q){let S=n.get(Q);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=Q.depthTexture;if(Y&&Y.renderTarget===Q&&R(Y),Q.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let pt=0;pt<S.__webglFramebuffer[rt].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[rt][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ct=Q.textures;for(let rt=0,pt=ct.length;rt<pt;rt++){let At=n.get(ct[rt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(Q)}let O=0;function K(){O=0}function J(){return O}function $(Q){O=Q}function it(){let Q=O;return Q>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,Q}function H(Q){let S=[];return S.push(Q.wrapS),S.push(Q.wrapT),S.push(Q.wrapR||0),S.push(Q.magFilter),S.push(Q.minFilter),S.push(Q.anisotropy),S.push(Q.internalFormat),S.push(Q.format),S.push(Q.type),S.push(Q.generateMipmaps),S.push(Q.mipmapsAutoUpdate),S.push(Q.premultiplyAlpha),S.push(Q.flipY),S.push(Q.unpackAlignment),S.push(Q.colorSpace),S.join()}function P(Q,S){let Y=n.get(Q);if(Q.isVideoTexture&&le(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&Y.__version!==Q.version){let ct=Q.image;if(ct===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(Y,Q,S);return}}else Q.isExternalTexture&&(Y.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function z(Q,S){let Y=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&Y.__version!==Q.version){Ct(Y,Q,S);return}else Q.isExternalTexture&&(Y.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function X(Q,S){let Y=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&Y.__version!==Q.version){Ct(Y,Q,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function q(Q,S){let Y=n.get(Q);if(Q.version>0&&Y.__version!==Q.version){re(Y,Q,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let nt={[ke]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},dt={[be]:i.NEAREST,[so]:i.NEAREST_MIPMAP_NEAREST,[Ih]:i.NEAREST_MIPMAP_LINEAR,[ae]:i.LINEAR,[gd]:i.LINEAR_MIPMAP_NEAREST,[Ne]:i.LINEAR_MIPMAP_LINEAR},ot={[xd]:i.NEVER,[vh]:i.ALWAYS,[_d]:i.LESS,[yh]:i.LEQUAL,[Ed]:i.EQUAL,[Mh]:i.GEQUAL,[yd]:i.GREATER,[Md]:i.NOTEQUAL};function It(Q,S){let Y=S.magFilter,ct=S.minFilter;if(S.type===Ye&&S.format!==gi&&S.format!==yi&&t.has("OES_texture_float_linear")===!1&&((Y!==be||ct!==be&&ct!==so)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=be,ct=ct!==be&&ct!==ae&&S.mipmaps.length>0?so:be),i.texParameteri(Q,i.TEXTURE_WRAP_S,nt[S.wrapS]),i.texParameteri(Q,i.TEXTURE_WRAP_T,nt[S.wrapT]),(Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Q,i.TEXTURE_WRAP_R,nt[S.wrapR]),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,dt[Y]),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,dt[ct]),S.compareFunction&&(i.texParameteri(Q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Q,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===be||S.minFilter!==Ih&&S.minFilter!==Ne||S.type===Ye&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Q,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Dt(Q,S){let Y=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,S.addEventListener("dispose",w),B(S));let ct=S.source,rt=h.get(ct);rt===void 0&&(rt={},h.set(ct,rt));let pt=H(S);if(pt!==Q.__cacheKey){rt[pt]===void 0&&(rt[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[pt].usedTimes++;let At=rt[Q.__cacheKey];At!==void 0&&(rt[Q.__cacheKey].usedTimes--,At.usedTimes===0&&F(S)),Q.__cacheKey=pt,Q.__webglTexture=rt[pt].texture}return Y}function vt(Q,S,Y){return Math.floor(Math.floor(Q/Y)/S)}function wt(Q,S,Y,ct){let pt=Q.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,ct,S.data);else{pt.sort((Rt,G)=>Rt.start-G.start);let At=0;for(let Rt=1;Rt<pt.length;Rt++){let G=pt[At],at=pt[Rt],ht=G.start+G.count,mt=vt(at.start,S.width,4),yt=vt(G.start,S.width,4);at.start<=ht+1&&mt===yt&&vt(at.start+at.count-1,S.width,4)===mt?G.count=Math.max(G.count,at.start+at.count-G.start):(++At,pt[At]=at)}pt.length=At+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Rt=0,G=pt.length;Rt<G;Rt++){let at=pt[Rt],ht=Math.floor(at.start/4),mt=Math.ceil(at.count/4),yt=ht%S.width,Bt=Math.floor(ht/S.width),Yt=mt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Bt,Yt,ut,Y,ct,S.data)}Q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Ct(Q,S,Y){let ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=Dt(Q,S),pt=S.source;e.bindTexture(ct,Q.__webglTexture,i.TEXTURE0+Y);let At=n.get(pt);if(pt.version!==At.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ut=pe.getPrimaries(pe.workingColorSpace),$t=S.colorSpace===Yn?null:pe.getPrimaries(S.colorSpace),Gt=S.colorSpace===Yn||ut===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let st=C(S.image,!1,s.maxTextureSize);st=Ut(S,st);let ft=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),G=y(S.internalFormat,ft,Rt,S.normalized,S.colorSpace,S.isVideoTexture);It(ct,S);let at,ht=S.mipmaps,mt=S.isVideoTexture!==!0,yt=At.__version===void 0||rt===!0,Bt=pt.dataReady,Yt=M(S,st);if(S.isDepthTexture)G=I(S.format===yi,S.type),yt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,G,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,G,st.width,st.height,0,ft,Rt,null));else if(S.isDataTexture)if(ht.length>0){mt&&yt&&e.texStorage2D(i.TEXTURE_2D,Yt,G,ht[0].width,ht[0].height);for(let ut=0,$t=ht.length;ut<$t;ut++)at=ht[ut],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,at.width,at.height,ft,Rt,at.data):e.texImage2D(i.TEXTURE_2D,ut,G,at.width,at.height,0,ft,Rt,at.data);S.generateMipmaps=!1}else mt?(yt&&e.texStorage2D(i.TEXTURE_2D,Yt,G,st.width,st.height),Bt&&wt(S,st,ft,Rt)):e.texImage2D(i.TEXTURE_2D,0,G,st.width,st.height,0,ft,Rt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){mt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,G,ht[0].width,ht[0].height,st.depth);for(let ut=0,$t=ht.length;ut<$t;ut++)if(at=ht[ut],S.format!==tn)if(ft!==null)if(mt){if(Bt)if(S.layerUpdates.size>0){let Gt=Lh(at.width,at.height,S.format,S.type);for(let Mt of S.layerUpdates){let se=at.data.subarray(Mt*Gt/at.data.BYTES_PER_ELEMENT,(Mt+1)*Gt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Mt,at.width,at.height,1,ft,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,at.width,at.height,st.depth,ft,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,G,at.width,at.height,st.depth,0,at.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,at.width,at.height,st.depth,ft,Rt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,G,at.width,at.height,st.depth,0,ft,Rt,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{mt&&yt&&e.texStorage2D(i.TEXTURE_2D,Yt,G,ht[0].width,ht[0].height);for(let ut=0,$t=ht.length;ut<$t;ut++)at=ht[ut],S.format!==tn?ft!==null?mt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,at.width,at.height,ft,at.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,G,at.width,at.height,0,at.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,at.width,at.height,ft,Rt,at.data):e.texImage2D(i.TEXTURE_2D,ut,G,at.width,at.height,0,ft,Rt,at.data)}else if(S.isDataArrayTexture)if(mt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,G,st.width,st.height,st.depth),Bt)if(S.layerUpdates.size>0){let ut=Lh(st.width,st.height,S.format,S.type);for(let $t of S.layerUpdates){let Gt=st.data.subarray($t*ut/st.data.BYTES_PER_ELEMENT,($t+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,st.width,st.height,1,ft,Rt,Gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Rt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,st.width,st.height,st.depth,0,ft,Rt,st.data);else if(S.isData3DTexture)mt?(yt&&e.texStorage3D(i.TEXTURE_3D,Yt,G,st.width,st.height,st.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Rt,st.data)):e.texImage3D(i.TEXTURE_3D,0,G,st.width,st.height,st.depth,0,ft,Rt,st.data);else if(S.isFramebufferTexture){if(yt)if(mt)e.texStorage2D(i.TEXTURE_2D,Yt,G,st.width,st.height);else{let ut=st.width,$t=st.height;for(let Gt=0;Gt<Yt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,G,ut,$t,0,ft,Rt,null),ut>>=1,$t>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ut){ut.appendChild(st),u.add(S),ut.onpaint=se=>{let He=se.changedElements;for(let wn of u)He.includes(wn.image)&&(wn.needsUpdate=!0)},ut.requestPaint();return}let $t;try{$t=ut.getElementImageDefaultSize(st)}catch(se){if(se.name!=="InvalidStateError")throw se;ut.requestPaint();return}let Gt=Math.ceil($t.width),Mt=Math.ceil($t.height);if(Gt===0||Mt===0)return;(yt||Q.__width!==Gt||Q.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),Q.__width=Gt,Q.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Gt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(mt&&yt){let ut=Qt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Yt,G,ut.width,ut.height)}for(let ut=0,$t=ht.length;ut<$t;ut++)at=ht[ut],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ft,Rt,at):e.texImage2D(i.TEXTURE_2D,ut,G,ft,Rt,at);S.generateMipmaps=!1}else if(mt){if(yt){let ut=Qt(st);e.texStorage2D(i.TEXTURE_2D,Yt,G,ut.width,ut.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,st)}else e.texImage2D(i.TEXTURE_2D,0,G,ft,Rt,st);E(S)&&S.mipmapsAutoUpdate===!0&&x(ct),At.__version=pt.version,S.onUpdate&&S.onUpdate(S)}Q.__version=S.version}function re(Q,S,Y){if(S.image.length!==6)return;let ct=Dt(Q,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+Y);let pt=n.get(rt);if(rt.version!==pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let At=pe.getPrimaries(pe.workingColorSpace),tt=S.colorSpace===Yn?null:pe.getPrimaries(S.colorSpace),st=S.colorSpace===Yn||At===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,Rt=S.image[0]&&S.image[0].isDataTexture,G=[];for(let Mt=0;Mt<6;Mt++)!ft&&!Rt?G[Mt]=C(S.image[Mt],!0,s.maxCubemapSize):G[Mt]=Rt?S.image[Mt].image:S.image[Mt],G[Mt]=Ut(S,G[Mt]);let at=G[0],ht=r.convert(S.format,S.colorSpace),mt=r.convert(S.type),yt=y(S.internalFormat,ht,mt,S.normalized,S.colorSpace),Bt=S.isVideoTexture!==!0,Yt=pt.__version===void 0||ct===!0,ut=rt.dataReady,$t=M(S,at);It(i.TEXTURE_CUBE_MAP,S);let Gt;if(S.isDepthTexture){if(yt=I(S.format===yi,S.type),Yt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,at.width,at.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,at.width,at.height,0,ht,mt,null)}else if(ft){Bt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,at.width,at.height);for(let Mt=0;Mt<6;Mt++){Gt=G[Mt].mipmaps;for(let se=0;se<Gt.length;se++){let He=Gt[se];S.format!==tn?ht!==null?Bt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,0,0,He.width,He.height,ht,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,yt,He.width,He.height,0,He.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,0,0,He.width,He.height,ht,mt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,yt,He.width,He.height,0,ht,mt,He.data)}}}else{if(Gt=S.mipmaps,Bt&&Yt){Gt.length>0&&$t++;let Mt=Qt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Rt){Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,G[Mt].width,G[Mt].height,ht,mt,G[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,G[Mt].width,G[Mt].height,0,ht,mt,G[Mt].data);for(let se=0;se<Gt.length;se++){let wn=Gt[se].image[Mt].image;Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,0,0,wn.width,wn.height,ht,mt,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,yt,wn.width,wn.height,0,ht,mt,wn.data)}}else{Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ht,mt,G[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,ht,mt,G[Mt]);for(let se=0;se<Gt.length;se++){let He=Gt[se];Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,0,0,ht,mt,He.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,yt,ht,mt,He.image[Mt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),pt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}Q.__version=S.version}function Xt(Q,S,Y,ct,rt,pt){let At=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),st=y(Y.internalFormat,At,tt,Y.normalized,Y.colorSpace),ft=n.get(S),Rt=n.get(Y);if(Rt.__renderTarget=S,!ft.__hasExternalTextures){let G=Math.max(1,S.width>>pt),at=Math.max(1,S.height>>pt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,pt,st,G,at,S.depth,0,At,tt,null):e.texImage2D(rt,pt,st,G,at,0,At,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Q),lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,Rt.__webglTexture,0,Vt(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,Rt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(Q,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,Q),S.depthBuffer){let ct=S.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,pt=I(S.stencilBuffer,rt),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(S),pt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(S),pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Q)}else{let ct=S.textures;for(let rt=0;rt<ct.length;rt++){let pt=ct[rt],At=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),st=y(pt.internalFormat,At,tt,pt.normalized,pt.colorSpace);lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(S),st,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(Q,S,Y){let ct=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Q),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(S.depthTexture);rt.__renderTarget=S;let pt=ct?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ct?q(S.depthTexture,0):P(S.depthTexture,0);let At=rt.__webglTexture,tt=Vt(S),st=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ft=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===gi)lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,st,At,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ft,st,At,0);else if(S.depthTexture.format===yi)lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,st,At,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ft,st,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(Q){let S=n.get(Q),Y=Q.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==Q.depthTexture){let ct=Q.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ct}if(Q.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let ct=0;ct<6;ct++)Ae(S.__webglFramebuffer[ct],Q,ct);else Q.texture.mipmaps.length>0?Ae(S.__webglFramebuffer[0],Q,0):Ae(S.__webglFramebuffer,Q,0);else if(Y){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=i.createRenderbuffer(),_e(S.__webglDepthbuffer[ct],Q,!1);else{let rt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}}else if(Q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),_e(S.__webglDepthbuffer,Q,!1);else{let rt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(Q,S,Y){let ct=n.get(Q);S!==void 0&&Xt(ct.__webglFramebuffer,Q,Q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ie(Q)}function Ce(Q){let S=Q.texture,Y=n.get(Q),ct=n.get(S);Q.addEventListener("dispose",b),B(Q);let rt=Q.textures,pt=Q.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=S.version,o.memory.textures++),pt){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let st=0;st<S.mipmaps.length;st++)Y.__webglFramebuffer[tt][st]=i.createFramebuffer()}else Y.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(At)for(let tt=0,st=rt.length;tt<st;tt++){let ft=n.get(rt[tt]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(Q.samples>0&&lt(Q)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let st=rt[tt];Y.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);let ft=r.convert(st.format,st.colorSpace),Rt=r.convert(st.type),G=y(st.internalFormat,ft,Rt,st.normalized,st.colorSpace,Q.isXRRenderTarget===!0),at=Vt(Q);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,G,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Q.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(Y.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),It(i.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Xt(Y.__webglFramebuffer[tt][st],Q,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,st);else Xt(Y.__webglFramebuffer[tt],Q,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(At){for(let tt=0,st=rt.length;tt<st;tt++){let ft=rt[tt],Rt=n.get(ft),G=i.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(G=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Rt.__webglTexture),It(G,ft),Xt(Y.__webglFramebuffer,Q,ft,i.COLOR_ATTACHMENT0+tt,G,0),E(ft)&&x(G)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(tt=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),It(tt,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Xt(Y.__webglFramebuffer[st],Q,S,i.COLOR_ATTACHMENT0,tt,st);else Xt(Y.__webglFramebuffer,Q,S,i.COLOR_ATTACHMENT0,tt,0);E(S)?x(tt):S.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}Q.depthBuffer&&Ie(Q)}function W(Q){let S=Q.textures;for(let Y=0,ct=S.length;Y<ct;Y++){let rt=S[Y];if(E(rt)&&rt.mipmapsAutoUpdate===!0){let pt=_(Q),At=n.get(rt).__webglTexture;e.bindTexture(pt,At),x(pt),e.unbindTexture()}}}let ce=[];function zt(Q){if(Q.samples>0){if(lt(Q)===!1){let S=Q.textures,Y=Q.width,ct=Q.height,rt=i.COLOR_BUFFER_BIT,pt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(Q),tt=S.length>1;if(tt)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[ft]);let Rt=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,Y,ct,0,0,Y,ct,rt,i.NEAREST),c===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+ft),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&ce.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,At.__webglColorRenderbuffer[ft]);let Rt=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&c){let S=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Vt(Q){return Math.min(s.maxSamples,Q.samples)}function lt(Q){let S=n.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(Q){let S=o.render.frame;l.get(Q)!==S&&(l.set(Q,S),Q.update())}function Ut(Q,S){let Y=Q.colorSpace,ct=Q.format,rt=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||Y!==Vs&&Y!==Yn&&(pe.getTransfer(Y)===ve?(ct!==tn||rt!==jt)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",Y)),S}function Qt(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(A.width=Q.naturalWidth||Q.width,A.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(A.width=Q.displayWidth,A.height=Q.displayHeight):(A.width=Q.width,A.height=Q.height),A}this.allocateTextureUnit=it,this.resetTextureUnits=K,this.getTextureUnits=J,this.setTextureUnits=$,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=fe,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=lt,this.dispose=N}function ky(i,t){function e(n,s=Yn){let r,o=pe.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ro)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===xh)return i.SHORT;if(n===Wi)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Ye)return i.FLOAT;if(n===$e)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===ir)return i.RGB;if(n===tn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===ze)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===ln)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Es||n===qi||n===ya||n===Ji)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Es)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ji)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Es)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ji)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===ml||n===ys||n===sr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ys)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===rr||n===or||n===lo||n===Ao||n===ar||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===rr)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===or)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ar)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xi||n===Il||n===Cl||n===xl||n===Ms||n===_l||n===El||n===yl||n===Ml||n===vl||n===Bl||n===Sl||n===wl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xi)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ms)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vs||n===Tl||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vs)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===cr||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:zy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,A=null,l=null,u=null,f=null,h=null,d=null,m=typeof XRWebGLBinding<"u",p=new Kh,g={},C=e.getContextAttributes(),E=null,x=null,_=[],y=[],I=new St,M=null,B=null,v=new yn;v.viewport=new De;let w=new yn;w.viewport=new De;let b=[v,w],R=new ll,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let P=_[H];return P===void 0&&(P=new Wr,_[H]=P),P.getTargetRaySpace()},this.getControllerGrip=function(H){let P=_[H];return P===void 0&&(P=new Wr,_[H]=P),P.getGripSpace()},this.getHand=function(H){let P=_[H];return P===void 0&&(P=new Wr,_[H]=P),P.getHandSpace()};function U(H){let P=y.indexOf(H.inputSource);if(P===-1)return;let z=_[P];z!==void 0&&(z.update(H.inputSource,H.frame,A||o),z.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let H=0;H<_.length;H++){let P=y[H];P!==null&&(y[H]=null,_[H].disconnect(P))}D=null,N=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(E),h=null,f=null,u=null,s=null,x=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(I.width,I.height,!1),B!==null){let H=B.camera;H.fov=B.fov,H.zoom=B.zoom,H.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(H){A=H},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),C.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,X=null,q=null;C.depth&&(q=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=C.stencil?yi:gi,X=C.stencil?nr:ai);let nt={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new hn(f.textureWidth,f.textureHeight,{format:tn,type:jt,depthTexture:new Vi(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new hn(h.framebufferWidth,h.framebufferHeight,{format:tn,type:jt,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),A=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(H){for(let P=0;P<H.removed.length;P++){let z=H.removed[P],X=y.indexOf(z);X>=0&&(y[X]=null,_[X].disconnect(z))}for(let P=0;P<H.added.length;P++){let z=H.added[P],X=y.indexOf(z);if(X===-1){for(let nt=0;nt<_.length;nt++)if(nt>=y.length){y.push(z),X=nt;break}else if(y[nt]===null){y[nt]=z,X=nt;break}if(X===-1)break}let q=_[X];q&&q.connect(z)}}function O(H,P){P===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(P.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let P=H.near,z=H.far;p.texture!==null&&(p.depthNear>0&&(P=p.depthNear),p.depthFar>0&&(z=p.depthFar)),R.near=w.near=v.near=P,R.far=w.far=v.far=z,(D!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,N=R.far),R.layers.mask=H.layers.mask|6,v.layers.mask=R.layers.mask&-5,w.layers.mask=R.layers.mask&-3;let X=H.parent,q=R.cameras;O(R,X);for(let nt=0;nt<q.length;nt++)O(q[nt],X);R.projectionMatrix.copy(v.projectionMatrix),R.projectionMatrixInverse.copy(v.projectionMatrixInverse),B===null&&H.isPerspectiveCamera&&(B={camera:H,fov:H.fov,zoom:H.zoom}),K(H,R,X)};function K(H,P,z){z===null?H.matrix.copy(P.matrixWorld):(H.matrix.copy(z.matrixWorld),H.matrix.invert(),H.matrix.multiply(P.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Vr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(H){return g[H]};let J=null;function $(H,P){if(l=P.getViewerPose(A||o),d=P,l!==null){let z=l.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let X=!1;z.length!==R.cameras.length&&(R.cameras.length=0,X=!0);for(let ot=0;ot<z.length;ot++){let It=z[ot],Dt=null;if(h!==null)Dt=h.getViewport(It);else{let wt=u.getViewSubImage(f,It);Dt=wt.viewport,ot===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let vt=b[ot];vt===void 0&&(vt=new yn,vt.layers.enable(ot),vt.viewport=new De,b[ot]=vt),vt.matrix.fromArray(It.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(It.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ot===0&&(R.matrix.copy(vt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),X===!0&&R.cameras.push(vt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let ot=u.getDepthInformation(z[0]);ot&&ot.isValid&&ot.texture&&p.init(ot,s.renderState)}if(q&&q.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let ot=0;ot<z.length;ot++){let It=z[ot].camera;if(It){let Dt=g[It];Dt||(Dt=new ra,g[It]=Dt);let vt=u.getCameraImage(It);Dt.sourceTexture=vt}}}}for(let z=0;z<_.length;z++){let X=y[z],q=_[z];X!==null&&q!==void 0&&q.update(X,P,A||o)}J&&J(H,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),d=null}let it=new tp;it.setAnimationLoop($),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},Vy=new ee,Ap=new te;Ap.set(-1,0,0,0,1,0,0,0,1);function Ky(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Dh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,C,E,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,C,E):g.isSpriteMaterial?A(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===je&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===je&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let C=t.get(g),E=C.envMap,x=C.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ap),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,C,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*C,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,C){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let C=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yy(i,t,e,n){let s={},r={};function o(C,E){let x=E.program;n.uniformBlockBinding(C,x,s[C.id])}function a(C,E){let x=s[C.id];x===void 0&&(d(C),x=c(C),s[C.id]=x,C.addEventListener("dispose",p));let _=E.program;n.updateUBOMapping(C,_);let y=t.render.frame;r[C.id]!==y&&(A(C),r[C.id]=y)}function c(C){let E=i.createBuffer(),x=C.__size,_=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function A(C){let E=s[C.id],x=C.uniforms,_=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,I=x.length;y<I;y++){let M=x[y];if(Array.isArray(M))for(let B=0,v=M.length;B<v;B++)l(M[B],y,B,_);else l(M,y,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(C,E,x,_){if(f(C,E,x,_)===!0){let y=C.__offset,I=C.value;if(Array.isArray(I)){let M=0;for(let B=0;B<I.length;B++){let v=I[B],w=m(v,!0);u(v,C.__data,M),M+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else u(I,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}function u(C,E,x){typeof C=="number"||typeof C=="boolean"?E[x]=C:C.isMatrix3?(E[x]=C.elements[0],E[x+1]=C.elements[1],E[x+2]=C.elements[2],E[x+3]=0,E[x+4]=C.elements[3],E[x+5]=C.elements[4],E[x+6]=C.elements[5],E[x+7]=0,E[x+8]=C.elements[6],E[x+9]=C.elements[7],E[x+10]=C.elements[8],E[x+11]=0):ArrayBuffer.isView(C)?E.set(C.subarray(0,E.length-x),x):C.toArray(E,x)}function f(C,E,x,_){let y=C.value,I=E+"_"+x;if(Array.isArray(y)){_[I]===void 0&&(_[I]=[]);let M=_[I],B=!1;for(let v=0;v<y.length;v++)h(y[v],M,v)===!0&&(B=!0);return B}return h(y,_,I)}function h(C,E,x){if(E[x]===void 0)return typeof C=="number"||typeof C=="boolean"?E[x]=C:ArrayBuffer.isView(C)?E[x]=C.slice():E[x]=C.clone(),!0;{let _=E[x];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return E[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(_.equals(C)===!1)return _.copy(C),!0}}return!1}function d(C){let E=C.uniforms,x=0,_=16;for(let I=0,M=E.length;I<M;I++){let B=Array.isArray(E[I])?E[I]:[E[I]];for(let v=0,w=B.length;v<w;v++){let b=B[v],R=Array.isArray(b.value)?b.value:[b.value],D=Array.isArray(E[I])||Array.isArray(b.value),N=x;for(let F=0,V=R.length;F<V;F++){let O=R[F],K=m(O,D),J=x%_,$=J%K.boundary,it=J+$;x+=$,it!==0&&_-it<K.storage&&(x+=_-it),F===0&&(N=x),x+=K.storage}let U=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new U((x-N)/Float32Array.BYTES_PER_ELEMENT),b.__offset=N}}let y=x%_;return y>0&&(x+=_-y),C.__size=x,C.__cache={},this}function m(C,E){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",C),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(C){let E=C.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var Wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function qy(){return Mi===null&&(Mi=new Qe(Wy,16,16,ln,$e),Mi.name="DFG_LUT",Mi.minFilter=ae,Mi.magFilter=ae,Mi.wrapS=ii,Mi.wrapT=ii,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Ul=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:A=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=jt}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=h,p=new Set([gl,pl,dl]),g=new Set([jt,ai,Wi,nr,ul,fl]),C=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,y=null,I=[],M=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1,b=null,R=null,D=null,N=null;this._outputColorSpace=ge;let U=0,F=0,V=null,O=-1,K=null,J=new De,$=new De,it=null,H=new xt(0),P=0,z=e.width,X=e.height,q=1,nt=null,dt=null,ot=new De(0,0,z,X),It=new De(0,0,z,X),Dt=!1,vt=new Ci,wt=new zc,Ct=!1,re=!1,Xt=new ee,_e=new L,Ae=new De,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Ce(){return V===null?q:1}let W=n;function ce(T,k){return e.getContext(T,k)}let zt,Vt,lt,le,Ut,Qt,Q,S,Y,ct,rt,pt,At,tt,st,ft,Rt,G,at,ht,mt,yt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:A,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),W===null){let k="webgl2";if(W=ce(k,T),W===null)throw ce(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Jt("WebGLRenderer: "+T.message),T}function Yt(){zt=new rE(W),zt.init(),mt=new ky(W,zt),Vt=new q_(W,zt,t,mt),lt=new Oy(W,zt),Vt.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),R=W.createFramebuffer(),D=W.createFramebuffer(),N=W.createFramebuffer(),le=new cE(W),Ut=new vy,Qt=new Gy(W,zt,lt,Ut,Vt,mt,le),Q=new sE(v),S=new aC(W),yt=new Y_(W,S),Y=new oE(W,S,le,yt),ct=new AE(W,Y,S,yt,le),G=new lE(W,Vt,Qt),st=new J_(Ut),rt=new My(v,Q,zt,Vt,yt,st),pt=new Ky(v,Ut),At=new Sy,tt=new Qy(zt),Rt=new K_(v,Q,lt,ct,d,c),ft=new Py(v,ct,Vt),Bt=new Yy(W,le,Vt,lt),at=new W_(W,zt,le),ht=new aE(W,zt,le),le.programs=rt.programs,v.capabilities=Vt,v.extensions=zt,v.properties=Ut,v.renderLists=At,v.shadowMap=ft,v.state=lt,v.info=le}m!==jt&&(B=new uE(m,e.width,e.height,a,s,r));let ut=new Yh(v,W);this.xr=ut,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T===void 0||T===q||(q=T,this.setSize(z,X,!1))},this.getSize=function(T){return T.set(z,X)},this.setSize=function(T,k,et=!0){if(ut.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,X=k,e.width=Math.floor(T*q),e.height=Math.floor(k*q),et===!0&&(e.style.width=T+"px",e.style.height=k+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(z*q,X*q).floor()},this.setDrawingBufferSize=function(T,k,et){z=T,X=k,q=et,e.width=Math.floor(T*et),e.height=Math.floor(k*et),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(m===jt){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,k,et,Z){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,k,et,Z),lt.viewport(J.copy(ot).multiplyScalar(Ce()).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,k,et,Z){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,k,et,Z),lt.scissor($.copy(It).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(T){lt.setScissorTest(Dt=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,et=!0){let Z=0;if(T){let j=!1;if(V!==null){let _t=V.texture.format;j=p.has(_t)}if(j){let _t=V.texture.type,Nt=g.has(_t),Et=Rt.getClearColor(),bt=Rt.getClearAlpha(),Kt=Et.r,Zt=Et.g,me=Et.b;Nt?(C[0]=Kt,C[1]=Zt,C[2]=me,C[3]=bt,W.clearBufferuiv(W.COLOR,0,C)):(E[0]=Kt,E[1]=Zt,E[2]=me,E[3]=bt,W.clearBufferiv(W.COLOR,0,E))}else Z|=W.COLOR_BUFFER_BIT}k&&(Z|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),b=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),B!==null&&B.dispose(),Rt.dispose(),At.dispose(),tt.dispose(),Qt.dispose(),Ut.dispose(),Q.dispose(),ct.dispose(),Y.dispose(),yt.dispose(),Bt.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ls),ut.removeEventListener("sessionend",Ns),An.stop()};function $t(T){T.preventDefault(),Xo("WebGLRenderer: Context Lost."),w=!0}function Gt(){Xo("WebGLRenderer: Context Restored."),w=!1;let T=le.autoReset,k=ft.enabled,et=ft.autoUpdate,Z=ft.needsUpdate,j=ft.type;Yt(),le.autoReset=T,ft.enabled=k,ft.autoUpdate=et,ft.needsUpdate=Z,ft.type=j}function Mt(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let k=T.target;k.removeEventListener("dispose",se),He(k)}function He(T){wn(T),Ut.remove(T)}function wn(T){let k=Ut.get(T).programs;k!==void 0&&(k.forEach(function(et){rt.releaseProgram(et)}),(T.isShaderMaterial||T.isNodeMaterial)&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,et,Z,j,_t){k===null&&(k=Ie);let Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Et=Li(T,k,et,Z,j);lt.setMaterial(Z,Nt);let bt=et.index,Kt=1;if(Z.wireframe===!0){if(bt=Y.getWireframeAttribute(et),bt===void 0)return;Kt=2}let Zt=et.drawRange,me=et.attributes.position,kt=Zt.start*Kt,de=(Zt.start+Zt.count)*Kt;_t!==null&&(kt=Math.max(kt,_t.start*Kt),de=Math.min(de,(_t.start+_t.count)*Kt)),bt!==null?(kt=Math.max(kt,0),de=Math.min(de,bt.count)):me!=null&&(kt=Math.max(kt,0),de=Math.min(de,me.count));let Ve=de-kt;if(Ve<0||Ve===1/0)return;yt.setup(j,Z,Et,et,bt);let Le,Re=at;if(bt!==null&&(Le=S.get(bt),Re=ht,Re.setIndex(Le)),j.isMesh)Z.wireframe===!0?(lt.setLineWidth(Z.wireframeLinewidth*Ce()),Re.setMode(W.LINES)):Re.setMode(W.TRIANGLES);else if(j.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),lt.setLineWidth(pn*Ce()),j.isLineSegments?Re.setMode(W.LINES):j.isLineLoop?Re.setMode(W.LINE_LOOP):Re.setMode(W.LINE_STRIP)}else j.isPoints?Re.setMode(W.POINTS):j.isSprite&&Re.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Re.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let pn=j._multiDrawStarts,Pt=j._multiDrawCounts,_n=j._multiDrawCount,Me=bt?S.get(bt).bytesPerElement:1,Us=Ut.get(Z).currentProgram.getUniforms();for(let gn=0;gn<_n;gn++)Us.setValue(W,"_gl_DrawID",gn),Re.render(pn[gn]/Me,Pt[gn])}else if(j.isInstancedMesh)Re.renderInstances(kt,Ve,j.count);else if(et.isInstancedBufferGeometry){let pn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Pt=Math.min(et.instanceCount,pn);Re.renderInstances(kt,Ve,Pt)}else Re.render(kt,Ve)};function No(T,k,et,Z){b!==null&&T.isNodeMaterial&&b.setObject(Z,T),Ct===!0&&st.setState(T,et,!1),T.transparent===!0&&T.side===ne&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,hi(T,k,Z),T.side=Rn,T.needsUpdate=!0,hi(T,k,Z),T.side=ne):hi(T,k,Z)}this.compile=function(T,k,et=null){et===null&&(et=T),b!==null&&b.renderStart(T,k,et),y=tt.get(et),y.init(k),M.push(y),et.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),T!==et&&T.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights(),b!==null&&b.updateLights(y.state.lightsArray),re=this.localClippingEnabled,Ct=st.init(this.clippingPlanes,re),Ct===!0&&st.setGlobalState(this.clippingPlanes,k),b!==null&&ft.render(y.state.shadowsArray,et,k);let Z=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _t=j.material;if(_t)if(Array.isArray(_t))for(let Nt=0;Nt<_t.length;Nt++){let Et=_t[Nt];No(Et,et,k,j),Z.add(Et)}else No(_t,et,k,j),Z.add(_t)}),y=M.pop(),b!==null&&b.renderEnd(),Z},this.compileAsync=function(T,k,et=null){let Z=this.compile(T,k,et);return new Promise(j=>{function _t(){if(Z.forEach(function(Nt){let bt=Ut.get(Nt).currentProgram;(bt===void 0||bt.isReady())&&Z.delete(Nt)}),Z.size===0){j(T);return}setTimeout(_t,10)}zt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Ri=null;function Ja(T){Ri&&Ri(T)}function Ls(){An.stop()}function Ns(){An.start()}let An=new tp;An.setAnimationLoop(Ja),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){Ri=T,ut.setAnimationLoop(T),T===null?An.stop():An.start()},ut.addEventListener("sessionstart",Ls),ut.addEventListener("sessionend",Ns),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;b!==null&&b.renderStart(T,k);let et=ut.enabled===!0&&ut.isPresenting===!0,Z=B!==null&&(V===null||et)&&B.begin(v,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,k,V),y=tt.get(T,M.length),y.init(k),y.state.textureUnits=Qt.getTextureUnits(),M.push(y),Xt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?wt.setFromArrayCamera(k):vt.setFromProjectionMatrix(Xt,Gn,k.reversedDepth),re=this.localClippingEnabled,Ct=st.init(this.clippingPlanes,re),_=At.get(T,I.length),_.init(),I.push(_),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Nt=v.xr.getDepthSensingMesh();Nt!==null&&Di(Nt,k,-1/0,v.sortObjects)}Di(T,k,0,v.sortObjects),_.finish(),b!==null&&b.updateLights(y.state.lightsArray),v.sortObjects===!0&&_.sort(nt,dt),fe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,fe&&Rt.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&st.beginShadows();let j=y.state.shadowsArray;if(ft.render(j,T,k),Ct===!0&&st.endShadows(),(Z&&B.hasRenderPass())===!1){let Nt=_.opaque,Et=_.transmissive;if(y.setupLights(),k.isArrayCamera){let bt=k.cameras;if(Et.length>0)for(let Kt=0,Zt=bt.length;Kt<Zt;Kt++){let me=bt[Kt];Cr(Nt,Et,T,me)}fe&&Rt.render(T);for(let Kt=0,Zt=bt.length;Kt<Zt;Kt++){let me=bt[Kt];Uo(_,T,me,me.viewport)}}else Et.length>0&&Cr(Nt,Et,T,k),fe&&Rt.render(T),Uo(_,T,k)}V!==null&&F===0&&(Qt.updateMultisampleRenderTarget(V),Qt.updateRenderTargetMipmap(V)),Z&&B.end(v),T.isScene===!0&&T.onAfterRender(v,T,k),yt.resetDefaultState(),O=-1,K=null,M.pop(),M.length>0?(y=M[M.length-1],Qt.setTextureUnits(y.state.textureUnits),Ct===!0&&st.setGlobalState(v.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,b!==null&&b.renderEnd()};function Di(T,k,et,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Nt=k.isArrayCamera?wt:vt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){Z&&Ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xt);let Et=ct.update(T),bt=T.material;bt.visible&&_.push(T,Et,bt,et,Ae.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=k.isArrayCamera?wt:vt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let Et=ct.update(T),bt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ae.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ae.copy(Et.boundingSphere.center)),Ae.applyMatrix4(T.matrixWorld).applyMatrix4(Xt)),Array.isArray(bt)){let Kt=Et.groups;for(let Zt=0,me=Kt.length;Zt<me;Zt++){let kt=Kt[Zt],de=bt[kt.materialIndex];de&&de.visible&&_.push(T,Et,de,et,Ae.z,kt,k)}}else bt.visible&&_.push(T,Et,bt,et,Ae.z,null,k)}}}let _t=T.children;for(let Nt=0,Et=_t.length;Nt<Et;Nt++)Di(_t[Nt],k,et,Z)}function Uo(T,k,et,Z){let{opaque:j,transmissive:_t,transparent:Nt}=T;y.setupLightsView(et),Ct===!0&&st.setGlobalState(v.clippingPlanes,et),Z&&lt.viewport(J.copy(Z)),j.length>0&&xr(j,k,et),_t.length>0&&xr(_t,k,et),Nt.length>0&&xr(Nt,k,et),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Cr(T,k,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Z.id]===void 0){let kt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Z.id]=new hn(1,1,{generateMipmaps:!0,type:kt?$e:jt,minFilter:Ne,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let _t=y.state.transmissionRenderTarget[Z.id],Nt=Z.viewport||J;_t.setSize(Nt.z*v.transmissionResolutionScale,Nt.w*v.transmissionResolutionScale);let Et=v.getRenderTarget(),bt=v.getActiveCubeFace(),Kt=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor(H),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),fe&&Rt.render(et);let Zt=v.toneMapping;v.toneMapping=_i;let me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),y.setupLightsView(Z),Ct===!0&&st.setGlobalState(v.clippingPlanes,Z),xr(T,et,Z),Qt.updateMultisampleRenderTarget(_t),Qt.updateRenderTargetMipmap(_t),zt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let de=0,Ve=k.length;de<Ve;de++){let Le=k[de],{object:Re,geometry:pn,material:Pt,group:_n}=Le;if(Pt.side===ne&&Re.layers.test(Z.layers)){let Me=Pt.side;Pt.side=je,Pt.needsUpdate=!0,Xa(Re,et,Z,pn,Pt,_n),Pt.side=Me,Pt.needsUpdate=!0,kt=!0}}kt===!0&&(Qt.updateMultisampleRenderTarget(_t),Qt.updateRenderTargetMipmap(_t))}v.setRenderTarget(Et,bt,Kt),v.setClearColor(H,P),me!==void 0&&(Z.viewport=me),v.toneMapping=Zt}function xr(T,k,et){let Z=k.isScene===!0?k.overrideMaterial:null;for(let j=0,_t=T.length;j<_t;j++){let Nt=T[j],{object:Et,geometry:bt,group:Kt}=Nt,Zt=Nt.material;Zt.allowOverride===!0&&Z!==null&&(Zt=Z),Et.layers.test(et.layers)&&Xa(Et,k,et,bt,Zt,Kt)}}function Xa(T,k,et,Z,j,_t){b!==null&&j.isNodeMaterial&&b.setObject(T,j),T.onBeforeRender(v,k,et,Z,j,_t),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(v,k,et,Z,T,_t),j.transparent===!0&&j.side===ne&&j.forceSinglePass===!1?(j.side=je,j.needsUpdate=!0,v.renderBufferDirect(et,k,Z,j,T,_t),j.side=Rn,j.needsUpdate=!0,v.renderBufferDirect(et,k,Z,j,T,_t),j.side=ne):v.renderBufferDirect(et,k,Z,j,T,_t),T.onAfterRender(v,k,et,Z,j,_t)}function Qi(T){let k=0;for(let et of T)et.texture!==null&&k++;return k}function hi(T,k,et){k.isScene!==!0&&(k=Ie);let Z=Ut.get(T),j=y.state.lights,_t=y.state.shadowsArray,Nt=j.state.version,Et=rt.getParameters(T,j.state,_t,k,et,y.state.lightProbeGridArray),bt=rt.getProgramCacheKey(Et),Kt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=Q.get(T.envMap||Z.environment,Zt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",se),Kt=new Map,Z.programs=Kt,Z.programVariants=new Map);let me=Kt.get(bt);if(me!==void 0){if(Z.currentProgram===me&&Z.lightsStateVersion===Nt)return Fi(T,Et),me}else Et.uniforms=rt.getUniforms(T),b!==null&&T.isNodeMaterial&&b.build(T,et,Et),T.onBeforeCompile(Et,v),me=rt.acquireProgram(Et,bt),Kt.set(bt,me),Z.uniforms=Et.uniforms;let kt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=st.uniform),Fi(T,Et),Z.needsLights=$a(T),Z.lightsStateVersion=Nt,Z.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.sunLights.value=j.state.sun,kt.sunLightShadows.value=j.state.sunShadow,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.sunShadowMatrix.value=j.state.sunShadowMatrix,kt.sunShadowCascade.value=j.state.sunShadowCascade,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=Qi(y.state.lightProbeGridArray),Z.currentProgram=me,Z.uniformsList=null,me}function bn(T,k,et,Z,j){let _t=Ut.get(T),Nt=_t.currentProgram.id+","+Z+","+j,Et=_t.programVariants.get(Nt);return Et===void 0?(Et=hi(T,k,et),_t.programVariants.set(Nt,Et)):(_t.currentProgram=Et,_t.uniformsList=null,_t.outputColorSpace=Z,_t.toneMapping=j),Et}function Za(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Io.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Fi(T,k){let et=Ut.get(T);et.outputColorSpace=k.outputColorSpace,et.batching=k.batching,et.batchingColor=k.batchingColor,et.instancing=k.instancing,et.instancingColor=k.instancingColor,et.instancingMorph=k.instancingMorph,et.skinning=k.skinning,et.morphTargets=k.morphTargets,et.morphNormals=k.morphNormals,et.morphColors=k.morphColors,et.morphTargetsCount=k.morphTargetsCount,et.numClippingPlanes=k.numClippingPlanes,et.numIntersection=k.numClipIntersection,et.vertexAlphas=k.vertexAlphas,et.vertexTangents=k.vertexTangents,et.toneMapping=k.toneMapping}function Li(T,k,et,Z,j){k.isScene!==!0&&(k=Ie),Qt.resetTextureUnits();let _t=k.fog,Nt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Et=V===null?v.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pe.workingColorSpace,bt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Kt=Q.get(Z.envMap||Nt,bt),Zt=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,me=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!et.morphAttributes.position,de=!!et.morphAttributes.normal,Ve=!!et.morphAttributes.color,Le=_i;Z.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Le=v.toneMapping);let Re=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,pn=Re!==void 0?Re.length:0,Pt=Ut.get(Z),_n=y.state.lights;if(Ct===!0&&(re===!0||T!==K)){let Pe=T===K&&Z.id===O;st.setState(Z,T,Pe)}let Me=!1,Us=!1;Z.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==_n.state.version||j.isBatchedMesh&&Pt.batching===!1||!j.isBatchedMesh&&Pt.batching===!0||j.isBatchedMesh&&Pt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Pt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Pt.instancing===!1||!j.isInstancedMesh&&Pt.instancing===!0||j.isSkinnedMesh&&Pt.skinning===!1||!j.isSkinnedMesh&&Pt.skinning===!0||j.isInstancedMesh&&Pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Pt.instancingMorph===!1&&j.morphTexture!==null||Pt.envMap!==Kt||Z.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==Zt||Pt.vertexTangents!==me||Pt.morphTargets!==kt||Pt.morphNormals!==de||Pt.morphColors!==Ve||Pt.morphTargetsCount!==pn||Pt.numLightProbeGrids!==Qi(y.state.lightProbeGridArray)?Me=!0:(Pt.outputColorSpace!==Et||Pt.toneMapping!==Le)&&(Us=!0):(Me=!0,Pt.__version=Z.version);let gn=Pt.currentProgram;(Me===!0||Us===!0)&&(gn=Us===!0?bn(Z,k,j,Et,Le):hi(Z,k,j),b&&Z.isNodeMaterial&&b.onUpdateProgram(Z,gn,Pt));let tc=!1,ls=!1,Ps=!1,Ee=gn.getUniforms(),on=Pt.uniforms;if(lt.useProgram(gn.program)&&(tc=!0,ls=!0,Ps=!0),Z.id!==O&&(O=Z.id,ls=!0),tc||K!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ee.setValue(W,"projectionMatrix",T.projectionMatrix),Ee.setValue(W,"viewMatrix",T.matrixWorldInverse);let Xe=Ee.map.cameraPosition;Xe!==void 0&&Xe.setValue(W,_e.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&Ee.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ee.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,ls=!0,Ps=!0)}if(Pt.needsLights&&(_n.state.sunShadowMap.length>0&&Ee.setValue(W,"sunShadowMap",_n.state.sunShadowMap,Qt),_n.state.directionalShadowMap.length>0&&Ee.setValue(W,"directionalShadowMap",_n.state.directionalShadowMap,Qt),_n.state.spotShadowMap.length>0&&Ee.setValue(W,"spotShadowMap",_n.state.spotShadowMap,Qt),_n.state.pointShadowMap.length>0&&Ee.setValue(W,"pointShadowMap",_n.state.pointShadowMap,Qt)),j.isSkinnedMesh){Ee.setOptional(W,j,"bindMatrix"),Ee.setOptional(W,j,"bindMatrixInverse");let Pe=j.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),Ee.setValue(W,"boneTexture",Pe.boneTexture,Qt))}j.isBatchedMesh&&(Ee.setOptional(W,j,"batchingTexture"),Ee.setValue(W,"batchingTexture",j._matricesTexture,Qt),Ee.setOptional(W,j,"batchingIdTexture"),Ee.setValue(W,"batchingIdTexture",j._indirectTexture,Qt),Ee.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&Ee.setValue(W,"batchingColorTexture",j._colorsTexture,Qt));let Zn=et.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&G.update(j,et,gn),(ls||Pt.receiveShadow!==j.receiveShadow)&&(Pt.receiveShadow=j.receiveShadow,Ee.setValue(W,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=qy()),ls){if(Ee.setValue(W,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&ja(on,Ps),_t&&Z.fog===!0&&pt.refreshFogUniforms(on,_t),pt.refreshMaterialUniforms(on,Z,q,X,y.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Pe=x,Xe=0;for(let ui of y.state.lightProbeGridArray)ui.texture!==null&&(Pe.textures[Xe]=ui.texture,Pe.min[Xe]=ui.boundingBox.min,Pe.max[Xe]=ui.boundingBox.max,Pe.resolution[Xe]=ui.resolution,Pe.intensity[Xe]=ui.intensity,Xe++);for(let ui in Pe)Pe[ui].length=Xe;on.probesSH.value=Pe.textures,on.probesMin.value=Pe.min,on.probesMax.value=Pe.max,on.probesResolution.value=Pe.resolution,on.probesIntensity.value=Pe.intensity}Io.upload(W,Za(Pt),on,Qt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Io.upload(W,Za(Pt),on,Qt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ee.setValue(W,"center",j.center),Ee.setValue(W,"modelViewMatrix",j.modelViewMatrix),Ee.setValue(W,"normalMatrix",j.normalMatrix),Ee.setValue(W,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let Pe=Z.uniformsGroups;for(let Xe=0,ui=Pe.length;Xe<ui;Xe++){let rf=Pe[Xe];Bt.update(rf,gn),Bt.bind(rf,gn)}}return gn}function ja(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function $a(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,k,et){let Z=Ut.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ut.get(T.texture).__webglTexture=k,Ut.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let et=Ut.get(T);et.__webglFramebuffer=k,et.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,et=0){V=T,U=k,F=et;let Z=null,j=!1,_t=!1;if(T){let Et=Ut.get(T);if(Et.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(W.FRAMEBUFFER,Et.__webglFramebuffer),J.copy(T.viewport),$.copy(T.scissor),it=T.scissorTest,lt.viewport(J),lt.scissor($),lt.setScissorTest(it),O=-1;return}else if(Et.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(Et.__hasExternalTextures)Qt.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(Et.__boundDepthTexture!==Zt){if(Zt!==null&&Ut.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}let bt=T.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(_t=!0);let Kt=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?Z=Kt[k][et]:Z=Kt[k],j=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?Z=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?Z=Kt[et]:Z=Kt,J.copy(T.viewport),$.copy(T.scissor),it=T.scissorTest}else J.copy(ot).multiplyScalar(q).round(),$.copy(It).multiplyScalar(q).round(),it=Dt;if(et!==0&&(Z=R),lt.bindFramebuffer(W.FRAMEBUFFER,Z)&&lt.drawBuffers(T,Z),lt.viewport(J),lt.scissor($),lt.setScissorTest(it),j){let Et=Ut.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,et)}else if(_t){let Et=k;for(let bt=0;bt<T.textures.length;bt++){let Kt=Ut.get(T.textures[bt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+bt,Kt.__webglTexture,et,Et)}}else if(T!==null&&et!==0){let Et=Ut.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,et)}O=-1};function Po(T){let k=Ut.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Vt.textureFormatReadable(T.format),k.__typeReadable=Vt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,et,Z,j,_t,Nt,Et=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(bt=bt[Nt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Kt=lt.getBoundFramebuffer(W.READ_FRAMEBUFFER);lt.bindFramebuffer(W.READ_FRAMEBUFFER,bt);try{let Zt=T.textures[Et],me=Zt.format,kt=Zt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let de=Po(Zt);if(de.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&et>=0&&et<=T.height-j&&W.readPixels(k,et,Z,j,mt.convert(me),mt.convert(kt),_t)}finally{lt.bindFramebuffer(W.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,k,et,Z,j,_t,Nt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(bt=bt[Nt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(k>=0&&k<=T.width-Z&&et>=0&&et<=T.height-j){let Kt=lt.getBoundFramebuffer(W.READ_FRAMEBUFFER);lt.bindFramebuffer(W.READ_FRAMEBUFFER,bt);let Zt=T.textures[Et],me=Zt.format,kt=Zt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let de=Po(Zt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ve),W.bufferData(W.PIXEL_PACK_BUFFER,_t.byteLength,W.STREAM_READ),W.readPixels(k,et,Z,j,mt.convert(me),mt.convert(kt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(W.READ_FRAMEBUFFER,Kt);let Le=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Sd(W,Le,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ve),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,_t),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ve),W.deleteSync(Le),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,et=0){let Z=Math.pow(2,-et),j=Math.floor(T.image.width*Z),_t=Math.floor(T.image.height*Z),Nt=k!==null?k.x:0,Et=k!==null?k.y:0;Qt.setTexture2D(T,0),lt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,Nt,Et,j,_t),lt.unbindTexture()},this.copyTextureToTexture=function(T,k,et=null,Z=null,j=0,_t=0){let Nt,Et,bt,Kt,Zt,me,kt,de,Ve,Le=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(et!==null)Nt=et.max.x-et.min.x,Et=et.max.y-et.min.y,bt=et.isBox3?et.max.z-et.min.z:1,Kt=et.min.x,Zt=et.min.y,me=et.isBox3?et.min.z:0;else{let Ee=Math.pow(2,-j);Nt=Math.floor(T.width*Ee),Et=Math.floor(T.height*Ee),T.isDataArrayTexture?bt=Le.depth:T.isData3DTexture?bt=Math.floor(Le.depth*Ee):bt=1,Kt=0,Zt=0,me=0}Z!==null?(kt=Z.x,de=Z.y,Ve=Z.z):(kt=0,de=0,Ve=0);let Re=mt.convert(k.format),pn=mt.convert(k.type),Pt;k.isData3DTexture?(Qt.setTexture3D(k,0),Pt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qt.setTexture2DArray(k,0),Pt=W.TEXTURE_2D_ARRAY):(Qt.setTexture2D(k,0),Pt=W.TEXTURE_2D),lt.activeTexture(W.TEXTURE0),lt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),lt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),lt.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);let _n=lt.getParameter(W.UNPACK_ROW_LENGTH),Me=lt.getParameter(W.UNPACK_IMAGE_HEIGHT),Us=lt.getParameter(W.UNPACK_SKIP_PIXELS),gn=lt.getParameter(W.UNPACK_SKIP_ROWS),tc=lt.getParameter(W.UNPACK_SKIP_IMAGES);lt.pixelStorei(W.UNPACK_ROW_LENGTH,Le.width),lt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Le.height),lt.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),lt.pixelStorei(W.UNPACK_SKIP_ROWS,Zt),lt.pixelStorei(W.UNPACK_SKIP_IMAGES,me);let ls=T.isDataArrayTexture||T.isData3DTexture,Ps=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Ee=Ut.get(T),on=Ut.get(k),Zn=Ut.get(Ee.__renderTarget),Pe=Ut.get(on.__renderTarget);lt.bindFramebuffer(W.READ_FRAMEBUFFER,Zn.__webglFramebuffer),lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Xe=0;Xe<bt;Xe++)ls&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,j,me+Xe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ut.get(k).__webglTexture,_t,Ve+Xe)),W.blitFramebuffer(Kt,Zt,Kt+Nt,Zt+Et,kt,de,kt+Nt,de+Et,W.DEPTH_BUFFER_BIT,W.NEAREST);lt.bindFramebuffer(W.READ_FRAMEBUFFER,null),lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Ut.has(T)){let Ee=Ut.get(T),on=Ut.get(k);lt.bindFramebuffer(W.READ_FRAMEBUFFER,D),lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let Zn=0;Zn<bt;Zn++)ls?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.__webglTexture,j,me+Zn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ee.__webglTexture,j),Ps?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,on.__webglTexture,_t,Ve+Zn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,on.__webglTexture,_t),j!==0?W.blitFramebuffer(Kt,Zt,Kt+Nt,Zt+Et,kt,de,kt+Nt,de+Et,W.COLOR_BUFFER_BIT,W.NEAREST):Ps?W.copyTexSubImage3D(Pt,_t,kt,de,Ve+Zn,Kt,Zt,Nt,Et):W.copyTexSubImage2D(Pt,_t,kt,de,Kt,Zt,Nt,Et);lt.bindFramebuffer(W.READ_FRAMEBUFFER,null),lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ps?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Pt,_t,kt,de,Ve,Nt,Et,bt,Re,pn,Le.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Pt,_t,kt,de,Ve,Le.width,Le.height,bt,Re,Le.data):W.texSubImage3D(Pt,_t,kt,de,Ve,Nt,Et,bt,Re,pn,Le):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,_t,kt,de,Nt,Et,Re,pn,Le.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,_t,kt,de,Le.width,Le.height,Re,Le.data):W.texSubImage2D(W.TEXTURE_2D,_t,kt,de,Nt,Et,Re,pn,Le);lt.pixelStorei(W.UNPACK_ROW_LENGTH,_n),lt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Me),lt.pixelStorei(W.UNPACK_SKIP_PIXELS,Us),lt.pixelStorei(W.UNPACK_SKIP_ROWS,gn),lt.pixelStorei(W.UNPACK_SKIP_IMAGES,tc),_t===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Pt),lt.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){U=0,F=0,V=null,lt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Wh(i,t){let e=(i-1)**2*6,n=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<i;r++)for(let o=1;o<i;o++){let a=r*i+o;n[s++]=a-i-1,n[s++]=a-1,n[s++]=a,n[s++]=a-i-1,n[s++]=a,n[s++]=a-i}return t&&n.set(t,e),n}var Gl=128*28.06,kl=5900;function Jy(i){let t=new Set;for(let e=0;e<=65e3;e+=500){let n=i(e,0),s=i(e,1),r=Math.ceil((n-kl)/Gl-.5),o=Math.floor((n+kl)/Gl-.5),a=Math.ceil((s-kl)/Gl-.5),c=Math.floor((s+kl)/Gl-.5);for(let A=a;A<=c;A++)for(let l=r;l<=o;l++)t.add(A*32+l)}return(e,n)=>t.has(n/128*32+e/128)}var Xy=[3363633,7569482,9078900,11842474].map(i=>new xt(i));function hp(i,t,e){let n=t?4:2,s=128/n+1,r=s*s,o=Jy(e),a=new Ht(Wh(s),1),c=new Ht(new Int16Array(2*r),2),A=new Float32Array(r);function l(u,f){let h=new Lt,d=new Float32Array(r*3),m=t?null:new Float32Array(r*2),p=t?null:new Float32Array(r*3),g=0;for(let E=0;E<=128;E+=n)for(let x=0;x<=128;x+=n){let _=i[(f+E)*640+(u+x)/2];if(A[g]=_,d[3*g]=(u+x)*28.06,d[3*g+1]=_,d[3*g+2]=(f+E)*28.06,!t){m[2*g]=(u+x-255.5)/2048,m[2*g+1]=1-(f+E+.5)/1024;let y=Xy[_>2520?3:_>2080?2:_>1660?1:0],I=.74+.4*Math.random();p[3*g]=y.r*I,p[3*g+1]=y.g*I,p[3*g+2]=y.b*I}g++}h.setAttribute("position",new Ht(d,3)),m&&h.setAttribute("uv",new Ht(m,2)),p&&h.setAttribute("color",new Ht(p,3));let C=o(u,f);return h.setIndex(C?a.clone():a),h.computeVertexNormals(),C||h.setAttribute("ridgeDelta",c),{geometry:h,detailed:C}}return{cols:s,step:n,elevation:A,tile:l}}function wa(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function Ar(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),c=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let l=e,u=0;l<A;l+=a,u+=6){let f=1/0,h=1/0,d=1/0,m=-1/0,p=-1/0,g=-1/0,C=Math.min(A,l+a);for(let E=l;E<C;E++){let x=o[E],_=x*3,y=s[_],I=s[_+1],M=s[_+2];f=Math.min(f,y),m=Math.max(m,y),d=Math.min(d,M),g=Math.max(g,M);let B=r?r[x*2]/16:0,v=r?r[x*2+1]/16:0;h=Math.min(h,I+Math.min(0,B,v)),p=Math.max(p,I+Math.max(0,B,v))}c[u]=f,c[u+1]=h,c[u+2]=d,c[u+3]=m,c[u+4]=p,c[u+5]=g}return function({planes:u}){let f=0,h=c.length;for(;f<h&&wa(c,f,u);)f+=6;for(;h>f+6&&wa(c,h-6,u);)h-=6;let d=Math.min(n,f/6*a);i.setIndex(t),i.setDrawRange(e+d,Math.min(n,h/6*a)-d)}}var qh=new L(0,.344,-.51),up=new L(0,.868,-.395).sub(qh).normalize();function fp(){let i=new ye,t=new L,e=new ye;function n(o){i.setFromAxisAngle(up,Math.atan2(Math.sin(o),up.y*Math.cos(o))),t.copy(qh).applyQuaternion(i).negate().add(qh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function Zy(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new dn(i);return n.anisotropy=2,n}function dp(i,t,e){let n=Zy();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,c){r.call(this,a,c),a.uniforms.bikeSky={value:t},a.uniforms.bikeInk={value:n},a.uniforms.bikeWeather=e;let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)}}}async function _o(i,t){let e=new Xs;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Jh(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),c=i.index.array,A=(n.length-1)*(e/s)*6,l=new c.constructor(c.length+a*A);l.set(c);let u=c.length;for(let f=0;f<a;f++)for(let h=1;h<n.length;h++){let d=(f*t+n[h-1])*o,m=(f*t+n[h])*o;for(let p=0;p<e;p+=s){let g=r?p+s:(p+s)%e;l.set(r?[d+p,d+g,m+p,m+p,d+g,m+g]:[d+p,m+p,m+g,m+g,d+g,d+p],u),u+=6}}i.setIndex(new Ht(l,1)),i.setDrawRange(0,c.length),i.userData.shadowStart=c.length,i.userData.shadowIndices=A}function pp(i){Jh(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Jh(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function zl(i,t,e,n){let s=i.geometry;Jh(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,c;i.onBeforeShadow=()=>{c=s.drawRange.count,s.setDrawRange(o,Math.round(c/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,c)}var jy=[[0,460,0],[14480,15520,15e3],[36480,37520,37e3],[64480,65032,65e3]];function vn(i){return jy.some(([t,e])=>i>=t&&i<e)}function gp(i,t,e){let n=[],s=[],r=[],o=[],a=new xt(11252149),c=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(E=>E.map(x=>new xt(x))),A=new L;function l(E,x){return new L(x*(t(E)-.24),0,0).applyMatrix4(i(E))}function u(E,x,_,y,I,M,B){A.lerpVectors(E,x,_);let v=y/Math.hypot(x.z-E.z,x.x-E.x);n.push(A.x+(E.z-x.z)*v,A.y+I,A.z+(x.x-E.x)*v),s.push(M.r*B,M.g*B,M.b*B)}function f(E){let x=n.length/3-1;r.push(x-E-1,x-E,x,x-E-1,x,x-1)}let h=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(E,x,_){for(let y=0;y<=1;y++)for(let I=0;I<h.length;I++){let[M,B,v]=h[I];u(E,x,y,_*M,B,a,v),y&&I&&f(h.length)}}function m(E,x,_,y,I,M){let B=.65+.12*Math.sin(I);for(let v=0;v<3;v++)for(let w=0;w<=6;w++){let b=(v+w/6)/3,R=.19+b*1.62,D=Math.sin(b*27+I)+.45*Math.cos(b*48+I),N=.047*Math.sin(I*5)*(b-.5),U=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*D,.86+N,.88],[-.042+.013*D,1-B+.018*D+N,.81],[-.044+.013*D,.986-B+.018*D+N,.59]];for(let F=0;F<U.length;F++){let[V,O,K]=U[F];u(R<=1?E:x,R<=1?x:_,R<=1?R:R-1,y*V,O,M[y<0?v:2-v],K*(1-.09*D)),F&&w&&f(U.length)}}}for(let E=-16;E<e;E+=4){if(E>=0&&!vn(E))continue;let x=r.length;for(let _ of[-1,1]){let y=Array.from({length:5},(B,v)=>l(E+v,_));for(let B=0;B<4;B++)d(y[B],y[B+1],_);let I=Math.sin(E*39.71+_*7.6)*43831,M=I-Math.floor(I);M<.135&&m(y[1],y[2],y[3],_,E,c[M<.085?0:M<.115?1:2])}o.push({s:E,first:x,end:r.length})}let p=new Lt;p.setAttribute("position",new gt(n,3)),p.setAttribute("color",new gt(s,3)),p.setIndex(r),p.computeVertexNormals();let g=new Wt(p,new Be({side:ne,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let C;return g.updateRange=E=>{let x=Math.floor(E/4)*4;if(x===C)return;C=x;let _=p.index.count,y=0;for(let I of o)Math.abs(I.s-x)<=48&&(_=Math.min(_,I.first),y=I.end);g.visible=y>_,p.setDrawRange(_,Math.max(0,y-_))},g}function mp(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[c,A,l,u]of e){let f=new xt(u);for(let[h,[d,m]]of o.entries()){let p=n.length/3,g=h===7?p-7:p+1;n.push(A*d,c,l*m+85e-5*Math.sin(135*c+d*3)),s.push(f.r,f.g,f.b),p>=8&&r.push(p-8,p,g-8,g-8,p,g)}}let a=i.gelPacket=new Lt;a.setAttribute("position",new gt(n,3)),a.setAttribute("color",new gt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Be({vertexColors:!0,shininess:47,specular:5460057})}var hr=new un,Xh=new ye,Zh=new ye,Ip=new ye,Eo=new L,$y=[.55,.854,1.157],jh=[.036,.044,.039];function Cp(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)$h(n,r,0,e)}function $h(i,t,e,n){let s=$y[t];Xh.setFromEuler(hr.set(i.pitch,i.twist,i.roll,"ZXY"));let r=jh[t]+e*(.108-jh[t]);return Eo.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Xh),Eo.x+=i.sway,Eo.y+=1.063+i.lift,Eo.z+=.166-i.shift,Zh.copy(Xh).multiply(Ip.setFromEuler(hr.set(.08,s,-.06*(t-1),"XYZ"))),n&&tu(n,Eo,0,0,r/.108),Eo}function tu(i,t,e,n,s){Zh.slerp(Ip.setFromEuler(hr.set(1.42,0,0,"XYZ")),e),hr.setFromQuaternion(Zh,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,hr.x,hr.y,hr.z)}function xp(i,t){return t+(1-t)*jh[i]/.108}function _p(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),c=t(o,a);if(c==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let l=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,u=e.getUint8(s+6)/10,f=Math.min(.92,.13*u);n.get(A).push({s:r,x:o,z:a,y:c-f,height:u+f,width:e.getUint8(s+7)/10,turn:l*Math.PI,flip:l<.5?-1:1,kind:2+Math.floor(l*157)%2,light:.78+.28*(l*33%1)})}return n}async function Ep(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function yp(i,t,e){let n=[],s=[];for(let[A,l]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,l.length*12]),n.push(...l));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,c=a.array.slice();return r.frustumCulled=!1,(A,l)=>{let u=0;for(let[f,h,d,m]of s)Math.abs(f-A)>2||Math.abs(h-l)>2||(a.array.set(c.subarray(d,d+m),u),u+=m);r.visible=u>0,o.setDrawRange(0,u),u&&(a.clearUpdateRanges(),a.addUpdateRange(0,u),a.needsUpdate=!0)}}function tM(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function Mp(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return tM(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function vp(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,c=Object.entries(a).map(([m,p])=>{let g=new p.array.constructor((r+s.length)*p.itemSize);return g.set(p.array),i.setAttribute(m,new Ht(g,p.itemSize)),[g,p.itemSize]});for(let m=0;m<s.length;m++){let p=s[m],g=p&127,C=p>>>12&127,E=g&1,x=(C&1)*((g>>1)+(C>>1)&1?-1:1),_=(g-E+(C-x)*65)/2,y=(g+E+(C+x)*65)/2,I=r+m;o[g+129*C]=I;for(let[B,v]of c)for(let w=0;w<v;w++){let b=(B[v*_+w]+B[v*y+w])*.5;B[v*I+w]=B instanceof Int16Array?Math.round(b):b}let M=(p>>24)*.25;a.position.array[I*3+1]+=M,a.ridgeDelta.array[I*2]-=M*16}let A=i.index.array,l=new Uint16Array(A.length+6*s.length),u=0;function f(m,p,g){l[u++]=m,l[u++]=p,l[u++]=g}function h(m,p){return o[m+p+64*(Math.floor(m/65)+Math.floor(p/65))]}function d(m,p,g,C,E,x){if(!C&&!E&&!x)return f(m,p,g);if(!C||x&&!E)return d(p,g,m,E,x,C);f(m,C,x||g),x?(f(C,p,E),f(E,g,x),f(C,E,x)):E?(f(C,p,E),f(C,E,g)):f(C,p,g)}for(let m=0;m<A.length;m+=3){let p=A[m],g=A[m+1],C=A[m+2];d(p,g,C,h(p,g),h(g,C),h(C,p))}if(u!==l.length)throw Error("Inconsistent crest edges");i.setIndex(new Ht(l,1))}var yo=[30,26,23,21,19,17,15,14,13,12,11],Ss=[...yo.slice(0,7).map(i=>[34,i]),...yo.slice(3).map(i=>[50,i])].map(([i,t])=>({front:i,rear:t,ratio:i/t})),Zi=.344,N2=Ss.at(-1).ratio*Zi*Math.PI/30;function rn(i,t,e){let n=t*i.itemSize,s=e*i.itemSize,r=i.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(n,r.start),r.count=o-r.start}else{let o=i.instanceSpan??={start:0,count:0};o.start=n,o.count=s-n,i.updateRanges.push(o)}i.needsUpdate=!0}function eu(i,t){i.instanceMatrix.count!==t&&(Bp(i.instanceMatrix,t),Bp(i.instanceColor,t))}function Bp(i,t){let e=t*i.itemSize,n=new Float32Array(e);n.set(i.array.subarray(0,e)),i.array=n,i.count=t}function eM(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*Zi)))}function Sp(i,t=1){let n=new xi(.05,1,i?16:32).rotateY(Math.PI/2),s=new Tn(new Float32Array(128/t*3),3,!1,t).setUsage(We);n.setAttribute("spokeParams",s);let r=new Fe({transparent:!0,depthWrite:!1,side:ne,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Ws(n,r,128);o.instanceMatrix.setUsage(We),o.frustumCulled=!1,o.count=0;let a,c=1/60;function A(f){o.count=0,a==null||f<a?c=1/60:f>a&&(c=f-a),a=f}function l(f,h,d){if(o.count%t===0){let m=o.count/t,p=d?24:20,g=Math.fround(eM(h,c,p));(s.getY(m)!==p||s.getZ(m)!==g)&&(s.setXYZ(m,d?.289:i?.317:.282,p,g),rn(s,m,m+1))}o.setMatrixAt(o.count++,f)}function u(){o.visible=o.count>0,o.visible&&rn(o.instanceMatrix,0,o.count)}return{mesh:o,reset:A,add:l,finish:u}}import{at as Mo,direction as Hl,shoulder as wp,clamp as ba,angle as Tp}from"./race.js";function Rp(i,t,e){return i===null?t:t+ba(Tp(i-t)*Math.exp(-e*16),-.024,.024)}function Dp(i,t,e){let n=ba(i,-.48,.48)+(t||0);return ba(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var ws=i=>{let t=ba(i,0,1);return t*t*(3-2*t)};function bp(i,t){return t<-.65||t>4?0:ws((i+4.5)/2.5)*ws((3-i)/2)*ws((t+.18)/.7)*ws((4-t)/1.35)}function Qp(){let i=new L,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:c}=r,A=a.s,l=!t,u=0,f=0;for(let D of c){if(D===a||D.finish)continue;let N=D.s-A;if(N<-6||N>3)continue;let U=D.x-a.x;t<=0&&(u=Math.max(u,bp(N,-U))),t>=0&&(f=Math.max(f,bp(N,U)))}l&&(t=u-f>=a.x*.38?1:-1);let h=Math.max(0,wp(A)-.68-t*a.x),d=Math.abs(Tp(Hl(A+5)-Hl(A-5))),m=Math.max(t===1?f:u,ws((2.6-h)/2.2),ws((d-.21)/.72)),p=l?1:1-Math.exp(-o*(m>e?10:2.4));if(e+=(m-e)*p,r.rear)return 0;let g=ws((1.05-s.aspect)/.65),C=2.75+g*1.28+.82*e,E=t*Math.min(h,2.68)*(1-.89*e),x=Math.sqrt(C*C-E*E),_=Math.max(0,A-x),y=Hl(_),I=wp(_)-.61,M=ba(a.x+E,-I,I),B=x-(A-_);s.position.set(Mo(_,0)+M*Math.cos(y)+B*Math.sin(y),Mo(_)+1.23+1.64*e,Mo(_,1)-M*Math.sin(y)+B*Math.cos(y));let v=Hl(A),w=.32*(1-g)*(1-e);i.set(Mo(A,0)+a.x*Math.cos(v)-w*Math.sin(v),Mo(A)+.91+.31*e,Mo(A,1)-a.x*Math.sin(v)-w*Math.cos(v));let b=Math.hypot(s.position.x-i.x,s.position.z-i.z),R=ws((2.85-b)/1.9);return s.position.y+=2.65*R,i.y-=.36*R,s.lookAt(i),t}}import{at as nu,direction as nM,roadSlope as iM}from"./race.js";function Ta(i,t,e,n,s=nu(e,0),r=nu(e,1)){let o=nM(e);i[t]=s+n*Math.cos(o),i[t+1]=nu(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function Ra(i,t,e,n,s=0,r=iM(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function Fp(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(l){let u=(l-s)/2;return Number.isInteger(u)&&u>=0&&u<r?u*17:-1}function c(l){let u=a(l);if(u<0)return e(l);if(o[u+15])return t.fromArray(o,u);let f=e(l);return f.toArray(o,u),f}function A(l){let u=a(l);return u<0?n(l):o[u+16]||=n(l)}return{frame:c,edge:A}}import{at as iu,direction as sM,roadSlope as rM}from"./race.js";var bs=65040,Vl=sM(65e3),Kl=24,Lp=(Math.PI+Vl)*Kl,Np=rM(65e3);function Up(i,t,e=0,n=0,s=0){let r=Vl-Math.min(t,Lp)/Kl,o=Math.max(0,t-Lp),a=Math.max(0,t-22),c=Np*(t-t*t/48)-.0014*a*a,A=Np*(1-t/24)-.0028*a;i.position.set(iu(65e3,0)+Kl*(Math.cos(Vl)-Math.cos(r))+e*Math.cos(r),iu(65e3)+c,iu(65e3,1)+Kl*(Math.sin(r)-Math.sin(Vl))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function Pp(i,t,e){let n=Math.min(1,Math.max(0,(t-(bs-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}function Op(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,c=-1;for(let A of t){if(A===e||!r[A.id])continue;let l=(A.s-e.s)*n;if(l>3.3+(i===A.id?.4:0))continue;let u=A.x-e.x-s*.68,f=l+(o?o.bike[A.id]:.27*u*u)-(i===A.id?.62:0);f<a&&(a=f,c=A.id)}return i=c,c}}function Gp(i,t,e,n,s){let r=i.carbonFrame,o=new Lt,a=Ss.map((p,g)=>i.driveChain.userData.select(g));a.push(i.driveChain);let c=r.attributes.position.count,A=c+Math.max(...a.map(p=>p.attributes.position.count)),l=["position","normal"];for(let p of[...l,"color"]){let g=new Float32Array(A*3);g.set(r.attributes[p].array),o.setAttribute(p,new Ht(g,3))}let u=o.attributes.color,f=new Uint8Array(A);f.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Ht(f,1));for(let p=c;p<A;p++)u.setXYZ(p,.37,.4,.45);let h=r.index.count,d=new Uint16Array(h+Math.max(...a.map(p=>p.index.count)));d.set(r.index.array),o.setIndex(new Ht(d,1)),o.userData.shadowIndices=h;let m=-1;o.userData.setGear=p=>{let g=Ss[p]?p:Ss.length;if(m===g)return;m=g;let C=a[g],E=n[g]??s;for(let x=0;x<l.length;x++){let _=l[x],y=o.attributes[_];y.array.set(E[x],e*3),y.array.set(C.attributes[_].array,c*3),y.clearUpdateRanges(),y.addUpdateRange(e*3,(A-e)*3),y.needsUpdate=!0}for(let x=0;x<C.index.count;x++)d[h+x]=c+C.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(h,C.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,h+C.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=Da(t.carbonFrame)}function Da(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var kp=new Map;function Bi(i){let t=kp.get(i);return t||(t=new xt(i),kp.set(i,t)),t}function zp(i,t,e){let n=t*3;return i[n]===Math.fround(e.r)&&i[n+1]===Math.fround(e.g)&&i[n+2]===Math.fround(e.b)}function Hp(i,t,e){let n=Bi(e);i.instanceColor&&zp(i.instanceColor.array,t,n)||(i.setColorAt(t,n),rn(i.instanceColor,t,t+1))}function Vp(i,t,e){let n=Bi(e);zp(i.array,t,n)||(i.setXYZ(t,n.r,n.g,n.b),rn(i,t,t+1))}function su(i,t,e){i.array[t]!==e&&(i.setX(t,e),rn(i,t,t+1))}async function oM(i){let t=await fetch(i);if(!t.ok)throw Error(i+" download "+t.status);return t}async function vo(i){let e=(await oM(i)).body.pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}var aM=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],Kp=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let c=-2;c<=2;c++)Kp.set(i-n+2*c,{row:r,offset:o,width:a,j:c})});function Yp(i,t,e){let n=Kp.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var cM={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Bo={value:null};function Wp(){if(Bo.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",aM.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],c=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,l)=>{t.save(),t.translate((l-(r.length-1)/2)*c,(n()-.5)*7),t.rotate((n()-.5)*.12);let u=cM[A==="\xC9"?"E":A].split(" ");for(let f=0;f<5;f++){t.lineWidth=f===0?12:3+n()*6,t.globalAlpha=f===0?.68:.39,t.strokeStyle=a;for(let h of u){t.beginPath();for(let d=0;d<h.length;d+=2){let m=(+h[d]-1)*c*.315+(n()-.5)*6,p=(+h[d+1]-1.5)*22+(n()-.5)*5;t.lineTo(m,p)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new dn(i);s.colorSpace=ge,s.anisotropy=2,Bo.value=s}var qp=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as ru,direction as lM,section as AM,verge as Jp}from"./race.js";var Xp=[0,.208,.472,.697,1],So=[-20,15,14],Ts=96,Rs=1024,ou=407,ji=12;function Zp(i,t,e){let n=AM(i),s=Jp[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(Jp[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,c=lM(a),A=t*(6.65+o()*7.5),l=ru(a,0)+A*Math.cos(c),u=ru(a,1)-A*Math.sin(c);if(!lf(a,l,u))return;let f=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),h=7.6+o()*10.5,d=h*((f<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:l,z:u,y:(e(l,u)??ru(a))-.9,kind:f,height:h,width:d,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function jp(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,c=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(c),a%=1,c%=1,((1-c)*((1-a)*i[o]+a*i[o+1])+c*((1-a)*i[o+49]+a*i[o+50]))/20}}var au=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
`,cu=`
vChalk=chalkPlace;
canopyUV=roadPlace*vec2(1./${ji}.,1./640.)+vec2(.5,0.);
`,lu=qp+`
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
`;async function $p(){try{let i=new Uint8Array(await vo("canopy.bin")),t=Ts*Rs*ou/8;if(i.length<=t||(i.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:i.subarray(0,t),ground:i.subarray(t)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function t0(i,t){let e=t>=4*Rs?1:2,n=Ts*Rs/e,s=new Uint8Array(n*4),r=new Qe(s,Ts,Rs*4/e,ze);r.wrapT=ke,r.generateMipmaps=!0,r.magFilter=ae,r.minFilter=Ne,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(c,A){if(!i||Math.abs(A)>=ji/2||c<1||c>=65e3)return 0;let l=Math.floor((A/ji+.5)*Ts),u=Math.floor(c*Rs/160),f=0;for(let h=-4;h<=4;h+=2){let d=(u+h)*Ts+l;f+=i[d>>3]>>(d&7)&1}return f*.2*Math.min(1,ji/2-Math.abs(A))},update(c){if(!(!i||c===a)){a=c;for(let A=c-1;A<=c+2;A++){let l=A&3;if(o[l]===A)continue;o[l]=A;let u=l*n;if(A<0||A>=ou)s.fill(0,u,u+n);else for(let f=0;f<Rs;f+=e){let h=(A*Rs+f)*Ts/8;for(let d=0;d<Ts/8;d++){let m=i[h++];for(let p=0;p<8;p++)s[u++]=(m>>p&1)*255}}r.needsUpdate=!0}}}}}var Au=oe.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function e0(i,t){i.uniforms.chalkMap=Bo,i.uniforms.forestShade={value:t},i.vertexShader=au+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+cu),i.fragmentShader=lu+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+Au)}import{at as wo,direction as hM,roadSlope as uM}from"./race.js";function fM(i,t=new ee){let e=hM(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=So;return t.set(n,-s,r,wo(i,0),0,uM(i),o,wo(i),-s,-n,a,wo(i,1),0,0,0,1).invert()}function n0(i,t){let e=new ee,n=new L,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,l){if(fM(A,e),r.leafCentre.value=A,r.leafStrength.value=l?.31:.89,!t)for(let u=0;u<9;u++){let f=(u-4)*4,h=A+f;if(h<0||h>65e3){s[u*2]=s[u*2+1]=0;continue}n.set(wo(h,0),wo(h),wo(h,1)).applyMatrix4(e),s[u*2]=n.x,s[u*2+1]=n.y-f}}let a=new WeakSet;function c(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let l=A.onBeforeCompile,u=A.customProgramCacheKey();A.customProgramCacheKey=()=>u+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(f,h){l.call(this,f,h),Object.assign(f.uniforms,r),f.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${ji}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),f.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+f.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${Au}
      `)}}return{attach:c,update:o}}var i0=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],Qa={value:null},bo={value:0},To={value:1};function s0(){if(Qa.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;i0.forEach(([s,r,o,a,c],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let l=0;l<256;l+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(l,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[l,u]of[s,r].entries()){let f=Math.min(63,210/u.length);t.textAlign="center",t.fillStyle=l===0?a:c,t.font="italic 900 "+(l?83:74)+"px Arial";for(let[h,d]of[...u].entries())t.save(),t.translate(128+f*(h-(u.length-1)/2),78+l*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(d,0,0,f*.98),t.restore()}t.restore()}),Qa.value=new dn(i),Qa.value.colorSpace=ge}function r0(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:c,indices:A}=i,l=new L;for(let u=t;u<e;u+=4){let f=Math.floor(u/32),h=f%2?-1:1;if(u%32!==20||!vn(u)||u<14480||f%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(u-x)));if(d<8||[100,200,300,500].some(x=>Math.abs(x-d)<6))continue;let m=n(u),p=(f*5+Math.floor(f/5))%i0.length,g=2.31+.14*Math.sin(f*37),C=.15*Math.sin(f*11),E=h*(s(u)+.81);for(let x of[!1,!0]){let _=r.length/3;for(let y=0;y<4;y++){let I=y%2,M=Math.floor(y/2),B=(I-.5)*(x?1.08:.043),v=x?(M-.5)*.65:-1.19+M*.93,w=B*Math.cos(C)-v*Math.sin(C);l.set(E+.84*w,g+v*Math.cos(C)+B*Math.sin(C),h*.54*w+(x?.025:0)).applyMatrix4(m),r.push(...l.toArray()),c.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,u,0,0),o.push((p%2+.017+.966*I)/2,(2-Math.floor(p/2)+.018+.964*M)/3)}A.push(_,_+1,_+2,_+2,_+1,_+3)}}}var Wn={value:0},$i={value:0},a0=new Ze({side:ne,vertexColors:!0});a0.onBeforeCompile=i=>{s0(),i.uniforms.signMap=Qa,i.uniforms.passing=bo,i.uniforms.motion=To,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=Wn,i.uniforms.courseWind=$i,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var dM=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],o0=[0,1,0,2,0,3,0,0,4,2,0,5,0];function pM(i){return dM[o0[i%o0.length]]}function c0(i,t,e,n,s){let r=[],o=[],a=[],c=[],A=[],l=new L;for(let f=t;f<e;f+=4){let h=Math.floor(f/32);if(!vn(f)||f%32!==4*((h*7+3)%5))continue;let d=h%2?1:-1,m=n(f),p=d*(s(f)+.48),g=new L(p,0,0).applyMatrix4(m),C=3.61+.43*Math.sin(h*43),E=pM(h),x=E[0],_=x?2:4,y=x?12:6,I=E[4]||[0,1/3,2/3,1];i.shape("bar",12764871,p,C/2,0,.021,C,.021);for(let M=0;M<3;M++){let B=new xt(E[1+M]);for(let v=0;v<=y;v++)for(let w=0;w<=_;w++){let b=x?v/y:(M+v/y)/3,R=x?I[M]+(I[M+1]-I[M])*w/_:w/_,D=r.length/3;l.set(p+d*b*1.47,C-.04-.96*R-.25*b*b,.36*b+.09*Math.sin(9*b)*b).applyMatrix4(m),r.push(l.x,l.y,l.z),o.push(b,R),a.push(d,h%19,g.x,g.z),c.push(B.r,B.g,B.b),v&&w&&A.push(D-_-2,D-1,D,D-_-2,D,D-_-1)}}}if(r0({pos:r,uv:o,wind:a,colors:c,indices:A},t,e,n,s),!r.length)return;let u=new Lt;for(let[f,h,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",c,3]])u.setAttribute(f,new gt(h,d));u.setIndex(A),i.add(new Wt(u,a0))}var l0=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function A0(i){Object.assign(i.uniforms,{raceStation:bo,cheersEnabled:To,cheerTime:Wn}),i.vertexShader=`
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
  `)}function u0(i){i.vertexColors=!0,i.onBeforeCompile=A0,i.map.anisotropy=4;let t=new $r({depthPacking:Eh,map:i.map,alphaTest:i.alphaTest,side:ne});return t.onBeforeCompile=A0,t}var Pn=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function f0(i,t,e,n,s){let r=[],o=[],a=[],c=[],A=[],l=[],u=new L;function f(d,m,p,g,C,E){let x=r.length/3,_=l0[i],y=new xt(16774893),I=_.length;for(let M=0;M<=2*I;M++){let B=M>>1,v=!(M%2),w=v?B===0?0:B===I?1:(_[B-1]+_[B])/2:_[B],b=d+8*(g?1-w:w),R=E*31+B,D=v?R-1:R,N=(Pn(R)+Pn(D))*.5,U=C?.022:.057,F=C?-.095:.28+p*.66,V=(p?.24:0)+.1*N,O=n(b),K=s(b)+F,J=6.28*Pn(R+152);for(let $ of[0,.37,1]){let it=U*(v?.38:-(.52+N*.48)),H=m*it*($===0?.45:1);A.push(O.elements[0]*H,O.elements[2]*H),u.set(m*K,0,0).applyMatrix4(O),r.push(u.x,u.y+.68+V+2.12*$,u.z),a.push(w,$);let P=(p?.63:.96)*(v?.91:1)*($===0?.43:1)*(.88+.16*Pn(R+89));o.push(y.r*P,y.g*P,y.b*P),c.push(b,J,$===0?0:$===1?1.27:.75,6.28*Pn(D+152))}}l.push({first:x,s:d,columns:2*I})}function h(){if(!l.length)return;let d=new Lt;for(let[C,E,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",c,4],["relief",A,2]])d.setAttribute(C,new gt(E,x));let m=new Ht(new Uint16Array(l.length*2*l0[i].length*12),1).setUsage(We);d.setIndex(m);let p=new Wt(d,t);p.customDepthMaterial=e,p.frustumCulled=!0;let g;return p.updateCrowd=C=>{let E=Math.floor(C/8);if(g===E)return;if(g!==void 0&&!l.some(({s:y})=>Math.abs(y/8-g)<=5!=Math.abs(y/8-E)<=5)){g=E;return}g=E;let x=0,_=m.array;for(let{first:y,s:I,columns:M}of l){let B=Math.abs(I/8-E)<=5,v=B?M:8;for(let w=0;w<v;w++){let b=y+3*Math.round(w*M/v),R=y+3*Math.round((w+1)*M/v),D=B?1:2;for(let N=0;N<2;N+=D)_[x++]=b+N,_[x++]=R+N,_[x++]=R+N+D,_[x++]=b+N,_[x++]=R+N+D,_[x++]=b+N+D}}d.setDrawRange(0,x),m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0},p}return{add:f,finish:h}}var h0=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function d0(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=[],A=[],l=new L;function u(h,d){let m=h/8+d*113,p=c.length,g=3+Math.floor(Pn(m)*3),C=h0.map((x,_)=>_);for(let x=C.length-1;x>0;x--){let _=Math.floor(Pn(h*3+x)*(x+1));[C[x],C[_]]=[C[_],C[x]]}let E=.65+Pn(m+159)*1.3;for(let x=0;x<g;x++){let _=C[(d<0?0:6)+x],[y,I,M,B]=h0[_],v=m*29+x,w=h+E+x*.78+(x>=2?1.32:0)+.11*Pn(v),b=t(w),R=e(w),D=.89+.17*Pn(v+99),N=D*(I-y)/(B-M),U=.42+.21*Pn(v+9),F=6.28*Pn(v+88),V=d<0,O=n.length/3;for(let K=0;K<3;K++){let J=K*.5,$=(J-.5)*N;for(let it=0;it<3;it++){let H=it*.5,P=.07+d*$*U+(K===1?-.046:.042)-.037*H;l.set(d*(R+P),0,d*$*Math.sqrt(1-U*U)).applyMatrix4(b),n.push(l.x,l.y+.84+D*H,l.z),s.push((y+(I-y)*(V?1-J:J))/1254,1-(B-(B-M)*H)/1254);let z=[.35,.92,1.03][it]*(K===1?1:.85)*(.86+.14*Pn(v+75));r.push(z,z*.96,z*.91),o.push(0,0);let X=[1,7,8].includes(_);if(a.push(w,F,H*(X?.23:1.05),F+.4),K&&it){let q=O+3*K+it;c.push(q-4,q-1,q,q-4,q,q-3)}}}}A.push({s:h,first:p,end:c.length})}function f(){if(!A.length)return;let h=new Lt;for(let[p,g,C]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])h.setAttribute(p,new gt(g,C));h.setIndex(c);let d=new Wt(h,i);d.customDepthMaterial=i.userData.cheerDepth;let m;return d.updateCrowd=p=>{let g=Math.floor(p/8)*8;if(m===g)return;m=g;let C=h.index.count,E=0;for(let x of A)Math.abs(x.s-g)<=64&&(C=Math.min(C,x.first),E=x.end);d.visible=E>C,h.setDrawRange(C,Math.max(0,E-C))},d}return{add:u,finish:f}}var gM=[16,64,104,13,32,80,144,24,120,0,8,136,72,40,52,112,56,88,160,152],_w=new Set([...gM,1,2]),mM=[1,2,3,4,5,5],p0=mM.flatMap((i,t)=>Array.from({length:i},(e,n)=>{let s=t===3&&n===3?1:t===3&&n===1?3:n;return{s:(3-t)*2.8+.27-n*.09,x:(s-(i-1)/2)*(i<4?1.65:1.14)}}));function g0(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],c=[],A=[],l=(x,_,y)=>new L(x,_,y),u=(x,_,y)=>l(Math.cos(x)*_,y,Math.sin(x)*_);function f(x,_,y,I,M=1){o.push(x.x,x.y,x.z),c.push(_,1-y),a.push(I,I*M,I*(M===1?1.04:.85))}let h=n?.75:.5;function d(x,_,y,I,M){let B=_.clone().sub(x).normalize(),v=B.clone().cross(l(0,0,1)).normalize(),w=B.clone().cross(v);for(let b=0;b<=M;b++){let R=b/M*2*Math.PI,D=v.clone().multiplyScalar(Math.cos(R)).addScaledVector(w,Math.sin(R)),N=(n?.66:1.22)*(.56+.73*Math.max(0,D.x*.62-D.z*.78)),U=h+.011+.228*b/M,F=o.length/3;f(x.clone().addScaledVector(D,y),U,.99,N*.71),f(_.clone().addScaledVector(D,I),U,.52,N),b&&A.push(F-2,F,F-1,F,F+1,F-1)}}let m=l(0,-.015,0),p=l(e?.012:.048,e?.975:.83,e?0:.014);d(m,p,n?.017:.024,.004,t?5:8);function g(x,_,y,I,M,B,v){let w=_.clone().sub(x).normalize(),b=u(I+Math.PI*.5,y,0).applyAxisAngle(w,M),R=B%2*.5+.008,D=R+.484,N=B===2?.508:.008,U=N+.484,F=o.length/3,V=r()>.5;for(let[O,K,J,$]of[[x,-1,U,.56],[x,1,U,.64],[_,-1,N,1],[_,1,N,1.14]])f(O.clone().addScaledVector(b,K),V===(K===1)?R:D,J,v*$,e?1.04:.98);A.push(F,F+1,F+2,F+2,F+1,F+3)}let C=e?t?36:55:t?30:46;for(let x=0;x<C;x++){let _=(x+r()*.77)/C,y=x*2.39996+r()*.52,I=e?(i===0?.135:.265)+_*(i===0?.82:.69):.23+_*.55,M=m.clone().lerp(p,I/p.y),B=(.8+.29*r())*(e?.5*(1-.91*_):.54*Math.sqrt(1-(_-.34)**2*1.7)),v=e?.015+.08*r()+.07*_:.055+.2*r()+.064*_,w=M.clone().add(u(y,B,Math.min(1.014-I,v))),b=M.distanceTo(w),R=1+.23*Math.sin(x*7.82+i),D=(e?.43:.39)*b*(t?1.18:1)*R,N=e?0:n?1:2,U=(e?1.52:1.12)*(.58+.6*_)*(.84+r()*.4);x%(t?5:3)===0&&d(M,M.clone().lerp(w,.67),e?.006:.011,.002,t?3:4);let F=(r()-.5)*1.45;g(M,w,D,y,F,N,U),(!t||x%3!==0)&&g(M,w,D*.9,y,F+1.44,N,U*.9)}let E=new Lt;for(let[x,_,y]of[["position",o,3],["uv",c,2],["color",a,3]])E.setAttribute(x,new gt(_,y));return E.setIndex(A),E.computeVertexNormals(),E.computeBoundingSphere(),E}function m0(i,t){let e=new Ze({map:i,vertexColors:!0,side:ne,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=Wn,n.uniforms.crosswind=$i,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function I0(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function C0(){let e=new Float32Array(131072);function n(o,a,c,A,l,u,f){let h=Math.abs(c);for(let d=0;d<=h;d++){let m=d/h,p=o+Math.sign(c)*d,g=a+A*m+l*4*m*(1-m),C=u*(1-.53*m),E=f*Math.sin(Math.PI*m)**.7;for(let x=Math.max(0,Math.floor(g-C*3));x<=Math.min(255,g+C*3);x++){let _=(x-g)/C;e[x*512+p]+=E*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[c,A,l,u,f,h]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,c+o*3,-o*A,l+o*6,u,f,h)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),c=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,c);s[o*4]=128+a*A,s[o*4+1]=128+c*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Qe(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Ne,r.magFilter=ae,r.needsUpdate=!0,r}function x0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let l=0;l<256;l+=4)e.fillRect(l,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let c=e.createLinearGradient(0,0,0,128);c.addColorStop(0,"#080d2544"),c.addColorStop(.17,"#00000000"),c.addColorStop(.48,"#ffffff14"),c.addColorStop(.8,"#11132516"),c.addColorStop(1,"#11132565"),e.fillStyle=c,e.fillRect(0,0,256,128),e.restore()}),t}var IM=new L(0,-1,0),CM=new ye(1,0,0,0);function _0(i,t){return i.setFromUnitVectors(IM,t).multiply(CM)}function y0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let c=0;c<256;c++)for(let A=0;A<512;A++){let l=(c*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let u=((o>>>24)-128)/128,f=(r[l+1]-128)*.88+(r[l]-128)*.25-(255-r[l+2])*.55,d=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(c>>1&1))%3===0&&c%2===0,m=f+u*10+((A+c)%3===0?5:-2)-(d?35:0);s[l]=m>0?255:10,s[l+1]=m>0?253:16,s[l+2]=m>0?242:34,s[l+3]=Math.min(88,Math.abs(m))}e.putImageData(n,0,0);function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let c of[-1,1])e.beginPath(),e.moveTo(256+c*34,0),e.quadraticCurveTo(256+c*52,50,256+c*106,72),e.lineTo(256+c*106,255),a();for(let c of[151,221,291])e.beginPath(),e.moveTo(c,169),e.quadraticCurveTo(c+35,176,c+70,169),a();for(let c of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(c,185,64,46);e.shadowBlur=0;for(let c of[12,237,251])e.beginPath(),e.moveTo(0,c),e.lineTo(512,c),a();return t}var E0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function M0(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(E0[t%E0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function v0(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function hu(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}function Yl(i,t,e,n){let s=new Lt,r=i*t,o=e*r,a=(i-1)*t*6,c=o>65535?Uint32Array:Uint16Array,A=new c(e*a),l=0;for(let E=0;E<e;E++)for(let x=1;x<i;x++){let _=E*r+x*t;for(let y=0;y<t;y++){let I=_+y,M=_+(y+1)%t;A[l++]=I-t,A[l++]=I,A[l++]=M,A[l++]=M,A[l++]=M-t,A[l++]=I-t}}s.setIndex(new Ht(A,1));for(let E of["position","normal","color"]){let x=new Ht(new Float32Array(o*3),3);s.setAttribute(E,x.setUsage(We))}let{position:u,normal:f,color:h}=s.attributes,d=Array.from({length:e},()=>({})),m=0;function p(E,x,_){if(m===e)throw new RangeError("Limb capacity exceeded");let y=d[m],I=m++*r;return(y.skin!==E||y.kit!==x||y.side!==_)&&(n(h,I,E,x,_),y.skin=E,y.kit=x,y.side=_,rn(h,I,I+r)),I}function g(){m=0}function C(){s.setDrawRange(0,m*a),m&&(rn(u,0,m*r),rn(f,0,m*r))}return{geometry:s,position:u,normal:f,next:p,reset:g,finish:C}}var B0=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function S0(i,t){let e=i?7:12,n=i?B0.filter((v,w)=>![2,4,6,9,12].includes(w)):B0,{geometry:s,position:r,normal:o,next:a,reset:c,finish:A}=Yl(n.length,e,t,M),l=new Wt(s,new Be({vertexColors:!0,shininess:22,specular:1446673}));l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.renderOrder=-4,i||zl(l,n.length,e,[0,1,3,5,7,8,11,13,14]);let u=Array.from({length:e},(v,w)=>{let b=w*Math.PI*2/e;return[Math.sin(b),Math.cos(b)]}),f=new Float64Array(n.length*e);for(let v=0;v<n.length;v++){let w=Math.max(0,1-2*Math.abs(n[v][0]-1.5));for(let b=0;b<e;b++)f[v*e+b]=Math.max(0,u[b][1])*w}let h=new L,d=new L,m=new L,p=new L,g=new L,C=new L,E=new L,x=new L,_=new L,y=new L,I=new L;function M(v,w,b){let R=Bi(b),D=0;for(let[N,,,U]of n){let F=Math.max(0,1-Math.abs(N-1.5)*1.6);for(let[,V]of u){let O=Math.max(0,-V)*F,K=f[D++],J=U*(1-.38*O-.12*Math.max(0,-V));v.setXYZ(w++,R.r*J,R.g*J*(1-.08*K),R.b*J*(1-.1*K))}}}function B(v,w,b,R,D,N){let U=a(D);U||l.position.setFromMatrixPosition(v),h.subVectors(b,w).normalize(),d.subVectors(R,b);let F=d.length();d.normalize(),m.crossVectors(h,d);let V=Math.atan2(m.length(),h.dot(d));m.lengthSq()<1e-10&&(m.set(1,0,0),Math.abs(h.x)>.88&&m.set(0,1,0),m.addScaledVector(h,-m.dot(h))),m.normalize(),p.crossVectors(h,m);let O=Math.tan(V*.5),K=en.clamp(.052*O,.018,.091),J=K/Math.max(O,1e-6);E.copy(b).addScaledVector(h,-K);for(let $=0;$<n.length;$++){let[it,H,P]=n[$],z=V*Math.max(0,Math.min(it-1,1));g.copy(p).multiplyScalar(Math.cos(z)).addScaledVector(h,Math.sin(z)),it<=1?C.copy(E).addScaledVector(h,(it-1)*(.143-K)):it<2&&O<1e-6?C.copy(b).addScaledVector(h,2*(it-1.5)*K):it<2?C.copy(E).addScaledVector(g,J).addScaledVector(p,-J):C.copy(b).addScaledVector(d,K+(F-.013-K)*(it-2));let X=P*.001*N,q=it>=1&&it<=2?Math.min(J*.85,X):X;for(let nt=0;nt<e;nt++){let[dt,ot]=u[nt],It=ot<0?q:X,Dt=f[$*e+nt];x.copy(C).addScaledVector(m,dt*H*.001*N).addScaledVector(g,ot*It+.004*Dt*Dt).applyMatrix4(v).sub(l.position);let vt=U+$*e+nt;r.setXYZ(vt,x.x,x.y,x.z)}}for(let $=0;$<n.length;$++)for(let it=0;it<e;it++){let H=U+$*e+it;y.fromBufferAttribute(r,$===n.length-1?H:H+e).sub(x.fromBufferAttribute(r,$===0?H:H-e)),I.fromBufferAttribute(r,it===e-1?H+1-e:H+1).sub(x.fromBufferAttribute(r,it===0?H+e-1:H-1)),_.crossVectors(y,I).normalize(),o.setXYZ(H,_.x,_.y,_.z)}}return{mesh:l,add:B,reset:c,finish:A}}var qe={value:0},w0={value:null};function uu(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=qe,r.uniforms.environmentSky=w0,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function b0(i,t,e,n,s,r=!1,o){if(w0.value=s,uu(i,`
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
   float lane=(canopyUV.x-.5)*${ji}.;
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
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let c of a)uu(c,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let c of[n.leaf0,n.grove,n.crown0].filter(Boolean))uu(c,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function T0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ze({map:new dn(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function R0(i){let t=new Ht(new Float32Array(1920),3).setUsage(We),e=new Lt;e.setAttribute("position",t);let n=new Xr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new ta(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(h,d)=>Math.abs(Math.sin(29.351*d)*2187.113)%1),o=0,a=0,c=0,A=1;function l(h){if(o=0,!h.weather)return;let d=h.weather===2;n.size=d?.038:.021,n.opacity=d?.72:.44,a=h.time*3,c=h.p.s,A=h.rear?-1:1}function u(h,d,m){if(o===t.count||h.v<1.5||h.finish)return;let p=A*(h.s-c);if(p<-.6||p>18)return;let g=d.elements,C=g[8],E=g[9],x=g[10],_=g[12]+.51*C,y=g[13]+.51*E,I=g[14]+.51*x,M=Math.cos(m),B=Math.sin(m),v=1.35+Math.min(h.v,18)*.34,w=Math.min(h.id?25:100,Math.floor(h.v*(h.id?2.6:10)),t.count-o);for(let b=0;b<w;b++){let R=(b*7+h.id*29)%1020,D=(a+r[R])%1/3,N=.04+D*v*r[R+1],U=D*(r[R+2]-.5)*1.95,F=D*(1.7+r[R+3]*1.9-4.905*D);t.setXYZ(o++,_+M*U+C*N,y+F+E*N,I-B*U+x*N)}}function f(){s.visible=o>0,e.setDrawRange(0,o),o&&rn(t,0,o)}return{reset:l,add:u,finish:f}}function xM(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}function D0(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new St},speed:{value:0},flow:{value:new L},weather:qe},s=new Fe({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 }`}),r=new Wt(new Cn(2,2),s),o=new Yi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(c,A,l,u,f)=>{xM(n.flow.value,A,l,u,f);let{width:h,height:d}=i.domElement;(!e||e.image.width!==h||e.image.height!==d)&&(e?.dispose(),e=n.frame.value=new ea(h,d),e.magFilter=e.minFilter=ae,n.texel.value.set(1/h,1/d)),n.speed.value=a.matches?0:c,i.copyFramebufferToTexture(e),i.render(r,o)}}var Q0=i=>i?14:32,_M=i=>i?12:20;function F0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function L0(i,t){let e=new Uint8Array(160),n=Q0(t),s,r;function o(c,A){e[c-i+(A>0?1:0)]=1}function a(c,A,l,u,f){let h=c>0?1:0;for(let d=i;d<i+160;d+=2){let m=d-i+h;if(!e[m])continue;let p=(d-A)/2*l;if((p+l+3)*3>=u.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let g=1/0,C=1/0,E=1/0,x=-1/0,_=-1/0,y=-1/0,I=F0(Math.imul(d+h+43,1655298541)),M=.5+.5*Math.sin(d*.52+c*1.8);for(let v=0;v<n;v++){let w=I()<.48?0:I()<.7?1:2,b=w?I():.43+.57*I(),R=I(),D=p+w,N=D+(b>R?1:l),U=D+l+1,F=1-Math.max(b,R),V=Math.abs(b-R),O=Math.min(b,R),K=(m*n+v)*8;for(let H=0;H<3;H++)s[K+H]=u[3*D+H]*F+u[3*N+H]*V+u[3*U+H]*O;let J=(w===0?.085+.065*b:.16+.12*M)*(.56+I()*.96),$=I()*Math.PI*2,it=1.34*J;g=Math.min(g,s[K]-it),x=Math.max(x,s[K]+it),C=Math.min(C,s[K+1]-.095*J),_=Math.max(_,s[K+1]+1.09*J),E=Math.min(E,s[K+2]-1.03*J),y=Math.max(y,s[K+2]+1.03*J),s[K+3]=J,s[K+4]=Math.cos($),s[K+5]=Math.sin($),s[K+6]=(f[D*3+1]*F+f[N*3+1]*V+f[U*3+1]*O)*(.76+.48*I()),s[K+7]=I()*.55+.26*M}let B=6*m;r[B]=g,r[B+1]=C,r[B+2]=E,r[B+3]=x,r[B+4]=_,r[B+5]=y}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function N0(i){let t=new Zs,e=F0(20975),n=[],s=[],r=[],o=i?7:13;for(let C=0;C<o;C++){let b=function(R,D){let N=y+(.1*R+.9*R*R)*M;for(let U of[-1,1])n.push(x*N-_*U*D,I*R,_*N+x*U*D),s.push(R,w*(U<0?.92:1.08))},E=C*2.39996,x=Math.cos(E),_=Math.sin(E),y=.49*Math.sqrt(e()),I=.54+.64*e(),M=.14+.39*e(),B=(i?.047:.035)*(.72+.55*e()),v=n.length/3,w=.69+.48*e();b(0,B),b(.55,B*.65),n.push(x*(y+M),I,_*(y+M)),s.push(1,w),r.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}t.setIndex(r),t.setAttribute("position",new gt(n,3)),t.setAttribute("leaf",new gt(s,2));let a=_M(i),c=2*Q0(i)*8,A=new js(new Float32Array(c*(a/2+6)),8);A.setUsage(We),t.setAttribute("root",new Nn(A,4,0)),t.setAttribute("aspect",new Nn(A,4,4));let l=new Fe({uniforms:{weather:qe,clock:Wn,wind:$i},side:ne,vertexShader:`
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
     }`}),u=new Wt(t,l);u.frustumCulled=!1;let f=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),h=c/2,d=-1,m,p=0;function g(C,E,x,_){let y=Math.floor(E/2),I=y!==d||m!==x;if(I){d=y,m=x;let B=y-(x?a/2:5),v=y+(x?5:a/2),w=p;p=0;for(let b=Math.max(0,B);b<=v;b++){let R=C.get(Math.floor(b/80)),D=R?.grassRows;if(D)for(let N=0;N<2;N++){let U=b%80*2+N,F=U*h;if(!D[F+3])continue;let V=f[p++];V.source=D,V.bounds=R.grassBounds,V.offset=F,V.box=U*6}}for(let b=p;b<w;b++)f[b].source=f[b].bounds=null}for(let B=0;B<p;B++){let v=f[B],w=!_||!v.bounds||!wa(v.bounds,v.box,_.planes);v.visible!==w&&(v.visible=w,I=!0)}if(!I)return;let M=0;for(let B=0;B<p;B++){let{visible:v,source:w,offset:b}=f[B];if(v)for(let R=b;R<b+h;R++)A.array[M++]=w[R]}u.visible=M>0,t.instanceCount=M/8,M&&(A.clearUpdateRanges(),A.addUpdateRange(0,M),A.needsUpdate=!0)}return{mesh:u,update:g}}function U0(i,t,e,n,s){return i.get(t)?.roadY(e,n,s)??i.get(t-1)?.roadY(e,n,s)??i.get(t+1)?.roadY(e,n,s)??i.get(t)?.roadY(e-8,n,s)??i.get(t)?.roadY(e+8,n,s)}function P0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=2*Math.floor(t/2),{x:r,z:o}=i.position,a=Math.sin(i.rotation.y),c=Math.cos(i.rotation.y),A=i.rotation.x;for(let l=0;l<5;l++){let u=.51*Math.cos(A),f=u*a,h=u*c,d=U0(e,n,s,r-f,o-h),m=U0(e,n,s,r+f,o+h);if(d==null||m==null)return;let p=Math.atan2(d-m,2*u);if(i.position.y=.5*(d+m),i.rotation.x=p,Math.abs(p-A)<5e-4)return;A=p}}function fu(i,t,e){let n=t*3;function s(r,o,a,c,A){let l=c-i[r],u=A-i[r+2],f=i[o]-i[r],h=i[o+2]-i[r+2],d=i[a]-i[r],m=i[a+2]-i[r+2],p=f*m-h*d;if(Math.abs(p)<1e-8)return;let g=(l*m-u*d)/p,C=(f*u-h*l)/p;if(g>=-1e-6&&C>=-1e-6&&g+C<=1.000001)return i[r+1]+g*(i[o+1]-i[r+1])+C*(i[a+1]-i[r+1])}return(r,o,a)=>{let c=(r-e)/2;for(let A=Math.max(0,c-2);A<=c+1&&(A+1)*n<i.length;A++)for(let l=0;l<t-1;l++){let u=A*n+3*l,f=u+n,h=s(u,f,f+3,o,a)??s(u,f+3,u+3,o,a);if(h!==void 0)return h}}}import{road as lv}from"./race.js";function O0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let c=0;c<o.length;c+=3){let A=o[c],l=o[c+1],u=o[c+2],f=A%t,h=Math.floor(A/t),d=l%t,m=Math.floor(l/t),p=u%t,g=Math.floor(u/t),C=(m-h)*(p-f)-(d-f)*(g-h);if(C===1)continue;let E=Math.min(f,d,p),x=Math.max(f,d,p),_=Math.min(h,m,g),y=Math.max(h,m,g);for(let I=_;I<=y;I++)for(let M=E;M<=x;M++){let B=(I-h)*(p-f)-(M-f)*(g-h),v=(m-h)*(M-f)-(d-f)*(I-h);if(B<0||v<0||B+v>C)continue;let w=I*t+M,b=i[A]+(B*(i[l]-i[A])+v*(i[u]-i[A]))/C;s[2*w+a]=Math.round((b-i[w])*16)}}}return e&&(r(e,0),r(n,1)),s}var du=2310,pu=5500,gu=3850;function mu(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?gu:du}.,d);
  float farWeight=smoothstep(4640.,${pu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var G0=mu(!1);function k0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)e.add(n(a,c))}return(s,r)=>e.has(n(s,r))}function z0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let c=t[a],A=t[a+1],l=t[a+2],u=Math.min(c%e,A%e,l%e),f=Math.floor(Math.min(c,A,l)/e);if(Math.max(c%e,A%e,l%e)-u!==1||Math.floor(Math.max(c,A,l)/e)-f!==1||!(u+f&1)||!r(u+n,f+s))continue;let h=u+f*e,d=o[h];d===-1?o[h]=a:(t[d]=h,t[d+1]=h+e,t[d+2]=h+e+1,t[a]=h,t[a+1]=h+e+1,t[a+2]=h+1)}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){if(!(c+a&1)||r(n+c,s+a))continue;let A=6*(a*(e-1)+c),l=a*e+c;i[A+2]=l+1,i[A+3]=l+e}}var ur=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,c=0,A=0,l=0;for(s&1?a=c=A=e:r=o=l=e;(s>>=1)>1;){let f=r+a>>1,h=o+c>>1;s&1?(a=r,c=o,r=A,o=l):(r=a,o=c,a=A,c=l),A=f,l=h}let u=n*4;this.coords[u+0]=r,this.coords[u+1]=o,this.coords[u+2]=a,this.coords[u+3]=c}}createTile(t){return new Iu(t,this)}},Iu=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let c=a*4,A=n[c+0],l=n[c+1],u=n[c+2],f=n[c+3],h=A+u>>1,d=l+f>>1,m=h+d-l,p=d+A-h,g=(r[l*s+A]+r[f*s+u])/2,C=d*s+h,E=Math.abs(g-r[C]);if(o[C]=Math.max(o[C],E),a<e){let x=(l+p>>1)*s+(A+m>>1),_=(f+p>>1)*s+(u+m>>1);o[C]=Math.max(o[C],o[x],o[_])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function c(h,d,m,p,g,C){let E=h+m>>1,x=d+p>>1;Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+E]>t?(c(g,C,h,d,E,x),c(m,p,g,C,E,x)):(n[d*e+h]=n[d*e+h]||++r,n[p*e+m]=n[p*e+m]||++r,n[C*e+g]=n[C*e+g]||++r,o++)}c(0,0,a,a,a,0),c(a,a,0,0,0,a);let A=new Uint16Array(r*2),l=new Uint32Array(o*3),u=0;function f(h,d,m,p,g,C){let E=h+m>>1,x=d+p>>1;if(Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+E]>t)f(g,C,h,d,E,x),f(m,p,g,C,E,x);else{let _=n[d*e+h]-1,y=n[p*e+m]-1,I=n[C*e+g]-1;A[2*_]=h,A[2*_+1]=d,A[2*y]=m,A[2*y+1]=p,A[2*I]=g,A[2*I+1]=C,l[u++]=_,l[u++]=y,l[u++]=I}}return f(0,0,a,a,a,0),f(a,a,0,0,0,a),{vertices:A,triangles:l}}};var Cu=new Map;function H0(i,t,e=t===65?55:90){Cu.has(t)||Cu.set(t,new ur(t));let n=Cu.get(t).createTile(i);xu(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=l=>s[l*2]+t*s[l*2+1];function c(l,u){return l<t&&u<t||l>=t*(t-1)&&u>=t*(t-1)?Math.abs(l-u):l%t===u%t&&(l%t===0||l%t===t-1)?Math.abs(l-u)/t:0}function A(l,u,f){if(c(l,u)>1){let h=(l+u)/2;A(l,h,f),A(h,u,f)}else c(u,f)>1?A(u,f,l):c(f,l)>1?A(f,l,u):o.push(l,u,f)}for(let l=0;l<r.length;l+=3)A(a(r[l]),a(r[l+1]),a(r[l+2]));return new Uint16Array(o)}function xu(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let c=1;c<e.length;c++)e[c]>e[s]&&(s=c);let r=-1,o=t*.6,a=n===65?4:2;for(let c=a;c<n-a;c++)for(let A=a;A<n-a;A++){let l=c*n+A,u=e[l];if(u<1500||u<e[l+1]||u<=e[l-1]||u<e[l+n]||u<=e[l-n])continue;let f=u-Math.max(e[l-a],e[l+a],e[l-n*a],e[l+n*a]);f>o&&(o=f,r=l)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}var Ro={value:null};async function V0(){if(Ro.value)return;let i;try{if(i=new Uint8Array(await vo("pavement.pack")),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Qe(i,i.length===2?1:256,i.length===2?1:2048,ln);t.wrapS=t.wrapT=ke,t.magFilter=ae,t.minFilter=Ne,t.generateMipmaps=!0,t.needsUpdate=!0,Ro.value=t}var K0=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function Wl(i,t,e){return`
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
  `}import{places as EM,at as Ds,direction as yM,section as MM,verge as _u,shoulder as Y0}from"./race.js";var ql=new Map;for(let i of Object.values(EM.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),c={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,l=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let u=Math.floor((t-A)/32);u<=Math.floor((t+A)/32);u++)for(let f=Math.floor((e-l)/32);f<=Math.floor((e+l)/32);f++){let h=u*65536+f;ql.has(h)||ql.set(h,[]),ql.get(h).push(c)}}function W0(i,t,e){let n=ql.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),c=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+c*c<(e+.8)**2)return!1}return!0}var Fa=new Map;for(let i=0;i<=65e3;i+=4){let t=Ds(i,0),e=Ds(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);Fa.has(n)||Fa.set(n,[]),Fa.get(n).push(t,e,i)}function Eu(i,t,e){if(!W0(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=Fa.get(r*65536+o);if(a)for(let c=0;c<a.length;c+=3){let A=i-a[c],l=t-a[c+1];if(A*A+l*l<(7+e)**2)return!1}}return!0}function q0(i){let t=i.elements,e=t[12],n=t[14];if(!W0(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let c=Fa.get(o*65536+a);if(c)for(let A=0;A<c.length;A+=3){let l=e-c[A],u=n-c[A+1];if(!(l*l+u*u>225))for(let f=c[A+2];f<c[A+2]+4&&f<65e3;f+=2){let h=e-Ds(f+2,0),d=n-Ds(f+2,1),m=l-h,p=u-d,g=Math.min(1,Math.max(0,(l*m+u*p)/Math.max(1e-9,m*m+p*p))),C=l-g*m,E=u-g*p,x=Math.hypot(C,E),_=Math.abs(C*t[0]+E*t[2])+Math.abs(C*t[4]+E*t[6])+Math.abs(C*t[8]+E*t[10]);if(x*x<=_+x*(Math.max(Y0(f),Y0(f+2))+.05))return!1;l=h,u=d}}}return!0}function J0(i,t,e,n){if(!(Ds(i)<1280))for(let s=i;s<Math.min(65e3,i+160);s+=8){let r=MM(s);if(_u[r+5]!==1)for(let o of[-1,1]){let a=r+(o>0?2:0);if(_u[a]>=2||_u[a+1]<15)continue;let c=Math.imul(s+o,2654435761)>>>0,A=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;if(A()>.61+.24*Math.sin(s*.073))continue;let l=yM(s),u=Math.cos(l),f=Math.sin(l),h=12+A()*22,d=.56+A()**2*1.7,m=l+.25+A()*.42;for(let p=0;p<(e?4:7);p++){let g=p===0?d:d*(.12+.66*A()**2),C=o*(h-(p===0?0:A()*6)),E=p===0?0:(A()-.5)*11,x=Ds(s,0)+u*C+f*E,_=Ds(s,1)-f*C+u*E,y=t(x,_);if(y==null||y<Ds(s)-.5||!Eu(x,_,2.3*g))continue;let I=g*(.47+.55*A());n(x,y-I*.24,_,g*.81,I,g*(1.06+.49*A()),(A()-.5)*.52,m+A()*.41,o*(.1+.44*A()),A()>.5?14806001:12962754)}}}}var Jl=`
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
`;function X0(i,t,e,n,s){let r=192/(n-1);function o(a,c){let A=t*192+a*r,l=e*192+c*r,u=s(A-r,l),f=s(A+r,l),h=s(A,l-r),d=s(A,l+r),m=u==null||f==null?0:u-f,p=h==null||d==null?0:h-d,g=1/Math.hypot(m,2*r,p);i.setXYZ(c*n+a,m*g,2*r*g,p*g)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Xl=`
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
}`;function yu(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}var La=64;function Z0(i,t,e,n){let s=n?1:0;for(let r=s+1;r<i.length;r++){let o=i[r],a=o===t?-1/0:e*(o.s-t.s),c=Math.min(r,La);for(;c>s&&i[c-1]!==t&&e*(i[c-1].s-t.s)>a;)c<La&&(i[c]=i[c-1]),c--;c<La&&c!==r&&(i[c]=o)}i.length>La&&(i.length=La)}function j0(i){let t=i.count,e=i.instanceMatrix.array,n=i.instanceColor.array,s=e.slice(0,t*16),r=n.slice(0,t*3),o=i.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new ee,c=Array.from({length:t},(u,f)=>o.boundingSphere.clone().applyMatrix4(a.fromArray(s,f*16))),A=Int16Array.from({length:t},(u,f)=>f),l=new Int16Array(t);return yu(i),i.instanceMatrix.setUsage(We),i.instanceColor.setUsage(We),(u,f)=>{let h=0,d=t;for(let C=0;C<t;C++)f&&f.intersectsSphere(c[C])?l[h++]=C:u.intersectsSphere(c[C])&&(l[--d]=C);i.sunCount=h,i.castShadow=h>0;let m=h+t-d,p=m,g=-1;for(let C=0;C<m;C++){let E=C<h?l[C]:l[t-1-(C-h)];if(A[C]!==E){A[C]=E,C<p&&(p=C),g=C;for(let x=0;x<16;x++)e[C*16+x]=s[E*16+x];for(let x=0;x<3;x++)n[C*3+x]=r[E*3+x]}}i.count=m,g>=p&&(rn(i.instanceMatrix,p,g+1),rn(i.instanceColor,p,g+1))}}function Zl(i){return new js(new Float32Array(3510*i),i).setUsage(We)}function jl(i,t){let e=new Zs;e.setAttribute("position",new gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s,r]of t)e.setAttribute(n,new Nn(i,s,r));return e}function $l(i,t){let{data:e,count:n}=t;i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,n*e.stride),e.needsUpdate=!0)}var fr=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),tg=new L,eg=new L;function $0(i,t,e,n,s,r,o,a,c){let A=i.point(tg.set(e,n,s)),l=i.point(eg.set(r,o,a));t(A.x,A.y,A.z,l.x,l.y,l.z,c)}function tA(i,t,e){let n=t.point(tg.set(0,.344+fr[0][0],-.51+fr[0][1]));for(let s=1;s<fr.length;s++){let[r,o]=fr[s],a=t.point(eg.set(0,.344+r,-.51+o));i(n.x,n.y,n.z,a.x,a.y,a.z,.024),n.copy(a)}for(let s=1;s<fr.length;s++){let[r,o]=fr[s-1],[a,c]=fr[s];i(0,.344+r,.51+o,0,.344+a,.51+c,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),$0(t,i,0,.94,-.37,0,.95,-.51,.019),$0(t,i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var ng=10,vM=new L(1,-1,1),BM=new xt(1646634);function SM(){let i=Zl(ng),t=new ee,e=new ee,n=new ee,s,r,o=0,a=0,c=null,A=1;function l(m){o=0,t.copy(m.matrixWorldInverse)}function u(m,p,g,C,E){a=m,A=1-en.smoothstep(C,9,15),s=Bi(p),r=Bi(g),c=E}function f(m,p,g,C,E,x,_,y){c?.segment(m,p,g,C,E,x,_);let I=e.elements,M=i.array,B=I[2]*m+I[6]*p+I[10]*g+I[14],v=I[2]*C+I[6]*E+I[10]*x+I[14];if(B>-.25||v>-.25||o>=i.count)return;let w=o++*ng;M[w++]=I[0]*m+I[4]*p+I[8]*g+I[12],M[w++]=I[1]*m+I[5]*p+I[9]*g+I[13],M[w++]=B,M[w++]=I[0]*C+I[4]*E+I[8]*x+I[12],M[w++]=I[1]*C+I[5]*E+I[9]*x+I[13],M[w++]=v;let b=y===!0?s:y===r?r:BM;M[w++]=_*A,M[w++]=b.r,M[w++]=b.g,M[w]=b.b}function h(m,p,g){c?.begin(m),n.makeRotationZ(-2*a).scale(vM),e.multiplyMatrices(t,m).multiply(n),tA(f,p,g)}function d(m,p,g,C=!1){f(m.x,m.y,m.z,p.x,p.y,p.z,g,C?r:!1)}return{reset:l,select:u,bike:h,limb:d,data:i,get count(){return o}}}function ig(i){let t=SM(),e=new Hi,n=new hn(i?320:512,i?192:320),s=jl(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new Fe({vertexShader:`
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
   }`}),o=new Wt(s,r);o.frustumCulled=!1,e.add(o);function a(A,l){l.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),$l(s,t);let u=A.getRenderTarget(),f=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,l),A.setRenderTarget(u),A.setClearAlpha(f)}function c(A){let l=A.onBeforeCompile;A.onBeforeCompile=function(u,f){l.call(this,u,f),u.uniforms.wetRiders={value:n.texture},u.vertexShader=`varying vec4 reflectionClip;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),u.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+u.fragmentShader}}return{batch:t,render:a,receive:c}}var Mu=512,vu=16,sg=5;function wM(i){let t=new L(...i).normalize(),e=new L(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new ee().makeBasis(e,n,t).transpose(),r=Zl(sg),o=new ee,a=o.elements,c=0;function A(d,m,p){c=0;let g=vu/Mu,C=E=>-g*Math.round((E.x*d+E.y*m+E.z*p)/g);s.setPosition(C(e),C(n),0)}function l(d,m,p,g,C,E,x){let _=r.array,y=c++*sg;_[y++]=a[0]*d+a[4]*m+a[8]*p+a[12],_[y++]=a[1]*d+a[5]*m+a[9]*p+a[13],_[y++]=a[0]*g+a[4]*C+a[8]*E+a[12],_[y++]=a[1]*g+a[5]*C+a[9]*E+a[13],_[y]=x}function u(d,m,p){l(d.x,d.y,d.z,m.x,m.y,m.z,p)}function f(d){o.multiplyMatrices(s,d)}function h(d,m,p){f(d),tA(l,m,p)}return{field:s,reset:A,data:r,begin:f,segment:l,bike:h,limb:u,get count(){return c}}}function rg(i){let t=wM(i),e=new hn(Mu,Mu,{format:ze,depthBuffer:!1}),n=new Hi,s=new Yi;n.background=new xt(0);let r=jl(t.data,[["ends",4,0],["radius",1,4]]),o=new Fe({depthWrite:!1,depthTest:!1,blending:io,blendEquation:Al,blendSrc:ma,blendDst:ma,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/vu},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Wt(r,o);a.frustumCulled=!1,n.add(a);function c(l){$l(r,t),l.setRenderTarget(e),l.render(n,s),l.setRenderTarget(null)}function A(l){let u=l.onBeforeCompile,f=l.customProgramCacheKey();l.customProgramCacheKey=()=>f+"-peloton",l.onBeforeCompile=function(h,d){u.call(this,h,d),h.uniforms.riderMap={value:e.texture},h.uniforms.sunField={value:t.field},h.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+h.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+vu+".+vec2(.5);"),h.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+h.fragmentShader}}return{batch:t,render:c,receive:A}}var og="vec3(188.,203.,216.)/255.";function Na(i,t,e=null,n=null){return new Fe({side:ne,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:Ro,chalkMap:Bo,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:qe},vertexShader:(t?au:"")+`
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
      ${t?cu:""}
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
    }`,fragmentShader:(t?lu:"")+`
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
        ${t?Wl("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${og}:vec3(.92,.91,.9),haze),1.);
    }`})}function ag(i){return new Fe({uniforms:{clouds:{value:i},weather:qe},side:je,depthWrite:!1,vertexShader:`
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
       overcast=mix(${og},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var eA={x:43313.4,z:16197.5,y:1607.4,r:9.8},cg;function lg(i,t,e,n,s){let{x:r,y:o,z:a,r:c}=eA,A=s?48:80;function l(f,h){let d=[],m=[],p=[],g=[];for(let x=0;x<A;x++){let _=2*Math.PI*x/A;for(let y=0;y<f.length;y++){let[I,M,B]=f[y],v=I*Math.cos(_),w=I*Math.sin(_);if(d.push(r+v,o+M-w*.003,a+w),m.push(v/5,w/5),p.push(B,B,B),y){let b=x*f.length+y,R=(x+1)%A*f.length+y;g.push(b-1,R-1,b,R-1,R,b)}}}let C=new Lt;for(let[x,_,y]of[["position",d,3],["uv",m,2],["color",p,3]])C.setAttribute(x,new gt(_,y));C.setIndex(g),C.computeVertexNormals();let E=new Wt(C,h);E.receiveShadow=!0,i.add(E)}cg??=Na(e.map,!1),l([[c-.45,.14,2.9],[c,.11,3.4],[c+.04,-.072,1.48],[c+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],cg),l([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[c-.4,.08,.69]],n),l([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let u=(...f)=>i.shape(...f);for(let f=0;f<13;f++){let h=f*2.4,d=1+Math.sqrt(f)*1.47,m=.9+.36*Math.cos(f*13.23);for(let p=0;p<2;p++)u("leaf"+(2+f%2),9998182,d*Math.cos(h),.86+m*.22,d*Math.sin(h),2.7,m,1,0,h+p*Math.PI*.5)}for(let f of[0,1.52,2.96,4.48])for(let h=0;h<2;h++)u("leaf3",9539432,2*Math.cos(f),2.98,2*Math.sin(f),3.8,5.7,1,0,f+h*Math.PI*.5);for(let[f,h,d,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(h,m,d),t.rotation.set(0,f,0),t.updateMatrix();for(let p of[-.88,.88])u("bar",7765119,p,.65,0,.045,1.28,.045);u("box",15066846,0,1.42,0,3.34,.87,.09),u("box",1133977,0,1.42,.053,3.26,.78,.036);for(let p=-2;p<=2;p++)for(let g of[-1,1])u("box",16184553,p*.63,1.42+g*.151,.083,.434,.137,.026,0,0,-g*.84)}}function bM(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,c=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,l=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(l)<1e-8&&Math.abs(c)>o.d)continue;let u=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,f=Math.abs(l)<1e-8?-1/0:(c-Math.sign(l)*o.d)/l,h=Math.max(0,u,f);if(h>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(l)<1e-8?1/0:(c+Math.sign(l)*o.d)/l)>h&&(r=h)}return r}function Ag({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(f,h,d){let m=f;for(let p=0;p<2;p++){let g=t(m);m-=(h-i(m,0))*Math.sin(g)+(d-i(m,1))*Math.cos(g)}return m}function c(f,h,d,m,p){let g=a(f,h,d);if(!n(g))return m;let C=i(g);return p-C<2.54||Math.abs(C-m)>2.35?m:Math.hypot(h-i(g,0),d-i(g,1))-e(g)<7.3?C+.075:m}function A(f,h,d,m,p,g){let C=a(f,m,p);if(!n(C)||g-i(C)<2.2||g-i(C)>4.8)return!1;let E=i(C,0)-m,x=i(C,1)-p,_=Math.hypot(E,x),y=_-e(C);return y<.45||y>7.4?!1:E*(m-h)+x*(p-d)>.64*_*Math.hypot(m-h,p-d)}let l=new Map;function u(f,h){let d=[];for(let C=f/160-1;C<=f/160+1;C++)for(let[E,x,_,,y,I,M]of s[C]??[])E<f-44||E>f+204||d.push({x,z:_,radius:Math.hypot(y,I)*.5+17,w:y/2,d:I/2,c:Math.cos(M),t:Math.sin(M)});if(!d.length)return;let m=[3,.014,.09,.235,.262],p=[3,.198,.569,.811,.597],g=14536634;for(let C of[-1,1]){let I=function(B){h([B.pt(1.68,-.43),B.pt(2.06,-.43),B.pt(2.06,B.top+.09),B.pt(1.68,B.top+.09)],g,m,[.22,.22,.74,.74])},M=function(){x&&I(x),x=null},E,x;for(let B=f;B<=f+160;B+=2){if(!n(B)){M(),E=null;continue}let v=i(B,0),w=i(B,1),b=i(B),R=e(B),D=C*Math.cos(t(B)),N=-C*Math.sin(t(B)),U=(P,z)=>[v+D*(R+P),b+z,w+N*(R+P)],F=bM(v,w,D,N,d)-R,V=P=>r(v+D*(R+P),w+N*(R+P))??b,O=F<7.4&&V(F)<b+1.4,K=O?Math.max(1.48,F+.52):1.76,J=1-.46*o(B,C*(R+1.24)),$=V(12)-b,it=Math.min(1.96,.78+.34*Math.max(0,$));l.set(C*B,K);let H={pt:U,dist:F,approach:O,light:J,top:it,bank:$};if(E){let P=E,z=H;if(!(P.approach||z.approach)&&d.some(q=>(q.x-v)*D+(q.z-w)*N>0&&(q.x-v)**2+(q.z-w)**2<q.radius*q.radius)&&Math.min(P.dist,z.dist)>2.5&&(Math.max(P.bank,z.bank)>.12||Math.floor((B+C*4)/2)%12<9)){x||I(P),x=z;let q=(ot,It,Dt,vt,wt,Ct,re)=>h([P.pt(ot,It(P)),z.pt(ot,It(z)),z.pt(Dt,vt(z)),P.pt(Dt,vt(P))],Ct,wt,re),nt=ot=>ot.top,dt=ot=>ot.top+.092;q(1.68,()=>-.43,1.68,nt,m,g,[.16,.16,z.light*.84,P.light*.84]),q(1.68-.042,nt,1.68-.042,dt,p,11839642,[.53,.53,.8,.8]),q(1.68-.042,dt,2.06,dt,p,15655633,[P.light,z.light,z.light,P.light]),q(2.06,dt,2.06,()=>-1.4,m,9076334,[.85,.85,.28,.28])}else M()}E=H}M()}}return{threshold:c,shopClear:A,build:u,width:(f,h)=>l.get(h*f)??(n(f)&&f>960?1.76:void 0)}}function hg(i,t,e,n){if(i?.signal===void 0||i.line[0]!==t||e!==-i.side)return 0;let s=n-i.signal;return s>=0&&s<.96?Math.sin(s*Math.PI/.48)**2:0}var ug={near:{Type:Uint16Array,stride:49,size:651*2403},terrain:{Type:Int16Array,stride:1280,size:1280*640},relief:{Type:Uint8Array,stride:2048,size:2048*1024}};function TM(i,t){let{Type:e,stride:n,size:s}=ug[i],r=new e(t);if(r.length!==s)throw Error("Incomplete survey "+i);for(let o=1;o<n;o++)r[o]+=r[o-1];r[n]+=r[n-1]+r[0];for(let o=n+1;o<r.length;o++)r[o]+=r[o-1]+r[o-n]-r[o-n-1];return t}async function nA(i){if(typeof DecompressionStream=="function")try{return TM(i,await vo(i+".pack"))}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=ug[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function fg(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,c,A,l,u=1,f){e.fill(1/0),n.fill(-1);for(let h=0;h<o.length;h++){let d=o[h];if(d===a)continue;let m=s[d.id],p=u*(d.s-a.s);if(d!==c&&p>=t+m*.65)continue;let g=d.x-a.x-A*.45,C=d===c?-1/0:p+(f?f.body[d.id]:g*g*(l<1?1.3:.56))-m*.85,E=i-1;if(!(C>=e[E])){for(;E>0&&C<e[E-1];)e[E]=e[E-1],n[E]=n[E-1],E--;e[E]=C,n[E]=d.id}}s.fill(0),s[a.id]=1;for(let h=0;h<i&&n[h]>=0;h++)s[n[h]]=1;return s}}function dg(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,c){if(o<=0)return 1/0;let A=Math.abs(s),l=Math.abs(r);if(A>=o+a||l>=o+c)return 1/0;let u=Math.max(0,(A+a-o)/(2*a)),f=Math.max(0,(l+c-o)/(2*c));return 1.35*(A/o)**2+6*(u+f)}function n(s,r,o,a){let c=o.elements,A=a.elements,l=c[0]*r.x+c[4]*r.y+c[8]*r.z+c[12],u=c[1]*r.x+c[5]*r.y+c[9]*r.z+c[13],f=c[3]*r.x+c[7]*r.y+c[11]*r.z+c[15];i[s]=e(l+.34*c[4],u+.34*c[5],f+.34*c[7],.32*A[0],.54*A[5]),t[s]=e(l-.32*c[4],u-.32*c[5],f-.32*c[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function pg(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),c=t.get(o*1e3+a);if(c===void 0)return null;let A=(s-192*o)/(4*n),l=(r-192*a)/(4*n),u=c+n*(Math.floor(A)+49*Math.floor(l)),f=A%1,h=l%1;return((1-Math.max(f,h))*i[u]+Math.min(f,h)*i[u+50*n]+Math.max(0,f-h)*i[u+n]+Math.max(0,h-f)*i[u+49*n])/20}}function gg(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(c,A,l,u){let f=i.length/3,h=Math.min(c.y-.18,l-1.5);r=Math.max(r,c.y-l),i.push(c.x,c.y,c.z,c.x,h,c.z);let d=c.x/9,m=c.z/9;t.push(d,m,d,m),e.push(u[0],0,u[2],u[0],0,u[2]),s.push(1,1,1,.57,.57,.57),A||n.push(f-2,f-1,f,f,f-1,f+1)}function a(c,A){if(r<.03)return;let l=new Lt;for(let[f,h,d]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])l.setAttribute(f,new gt(h,d));l.setIndex(n);let u=new Wt(l,A);u.receiveShadow=!0,c.add(u)}return{add:o,finish:a}}async function iA(i,t,e,n,s){async function r(o,a={}){let c=await fetch(o,{signal:e});if(!c.ok)throw Error("Photo "+o+" returned "+c.status);let A=await c.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}function Ua(i){i.dispose(),i.image.close()}function sA(i,t,e,n,s,r){let o={},a=Array.from({length:n},(l,u)=>({id:-1,request:null,map:o[e+"Map"+u]={value:i},rect:o[e+"Rect"+u]={value:new L}}));async function c(l,u,f,h,d){if(l.request?.abort(),l.request=null,l.map.value!==i&&Ua(l.map.value),l.map.value=i,l.rect.value.set(0,0,0),l.id=u,u<0)return;let m=l.request=new AbortController;try{let p=await iA(f,t,m.signal,s,r);if(l.request!==m){p.close();return}let g=new Ke(p);g.flipY=!1,g.colorSpace=ge,g.anisotropy=t?1:4,g.needsUpdate=!0,l.map.value=g,l.rect.value.set(h,d,0)}catch(p){m.signal.aborted||console.warn("Using regional imagery for "+f,p)}finally{l.request===m&&(l.request=null)}}function A(l,u){let f=l.rect.value;l.map.value!==i&&f.z<1&&(f.z=Math.min(1,f.z+u))}return{uniforms:o,slots:a,replace:c,fade:A}}var mg=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var RM=new Set(mg),Si=768;function Ig(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=sA(i,t,"valley",4,Si,Si);return{uniforms:e,update(o,a,c){let A=Math.floor(o/Si-.5),l=Math.floor(a/Si-.5);for(let u=A;u<A+2;u++)for(let f=l;f<l+2;f++){let h=n[(u&1)+2*(f&1)],d=u*1e3+f;if(r(h,c*2.5),h.id===d)continue;let m=Math.max(0,Math.abs(o-(u+.5)*Si)-Si/2),p=Math.max(0,Math.abs(a-(f+.5)*Si)-Si/2),C=m*m+p*p<=365*365&&RM.has(d)?d:h.id>=0&&Math.abs(Math.floor(h.id/1e3)-u)<=2&&Math.abs(h.id%1e3-f)<=2?h.id:-1;C!==h.id&&s(h,C,"valley/"+u+"-"+f+".jpg",u*Si,f*Si)}}}}var rA=`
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
}`;function Cg(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let c=[],A=[],l=[],u=[],f=new L,h=r?6:12;for(let p=o;p<=a;p+=r?2:1){let g=e(p),C=n(p),x=1.1+en.smoothstep(p,512,578)*(1-en.smoothstep(p,757,816))*(9+1.5*Math.sin(p*.142)+.6*Math.cos(p*.61));for(let _=0;_<=h;_++){let y=_/h,I=-.76+x*y,M=p+.55*I,B=.38*Math.sin(M*1.18)+.6*Math.sin(M*.42)+.13*Math.cos(p*6.72+I*3),v=C+1.82+y*y*3.6+B*(.6+y*.3)+.21*Math.sin(p*.07);f.set(v,I,0).applyMatrix4(g);let w=c.length/3;c.push(f.x,f.y,f.z),l.push((p+.26*I)/6.7,I/6);let b=(.84+.24*Math.sin(M*1.18))*(.44+.56*en.smoothstep(I,-.45,1.1));if(u.push(b*.37,b*(.64+y*.22),b*(1.19-.34*y)),p>o&&_){let R=w-h-1;A.push(R-1,R,w,w,w-1,R-1)}}}let d=new Lt;for(let[p,g,C]of[["position",c,3],["uv",l,2],["color",u,3]])d.setAttribute(p,new gt(g,C));d.setIndex(A),d.computeVertexNormals(),s.cutting??=new Te({map:s.stone.map,side:ne,vertexColors:!0,flatShading:!0});let m=new Wt(d,s.cutting);m.receiveShadow=!0,m.castShadow=!r,i.add(m)}var DM=Math.PI,xg=DM*2,Qs=i=>Math.min(1,Math.max(0,i));function QM(i,t,e){let n=.04+.22*e,s=t>1e-6?Math.sin(t)/t:1;return-Math.cos(2*(i-n)+t)*s}function FM(i){let t=(i.watts??310)/(Math.max(50,i.rpm??80)*(xg/60));return Qs((t-30)/50)}function _g(i,t,e,n,s,r=0,o=0){let a=i.gridOrigin==null?2:Math.max(0,i.s-i.gridOrigin),c=Qs((a-.075)/(.78+i.id%6*.048)),A=1-c*c*(3-2*c),l=i.support??(i.id%3===1?-1:1),u=A*A,f=i.phase,h=(i.stand||0)*(1-e),d=h*h*(3-2*h),m=4*d*(1-d),p=d-.085*m,g=(i.drive??1)*(1-.72*e),C=g*Qs((i.watts??310)/430),E=i.barLoad??FM(i),x=.62+.38*E,_=Math.sin(f-.14),y=d?Math.sin(f-.14-.12*d*_*_):_,I=y*(1+.18*d*E*(1-y*y)),M=-QM(f,0,d),B=Qs((10-i.v)*.2),v=i.id?(i.id*37%23-11)/11:0,w=d*g,b=w*(i.posture||0)*(1-A),R=-.092*l*u-(.012*C+((.083+.012*v)*w+.018*b)*x)*I,D=.075*l*u+(.54+.3*d)*R-.004*g*Math.sin(f+.21),N=-.52*R-(.013*C+.042*w)*Math.cos(f-.17),U=-(.018*C+.065*w)*Math.sin(f+.18),F=-.06,V=-Math.sin(U)*Math.cos(N),O=Math.sin(N),K=.088*Math.cos(U)*Math.cos(N),J=.088*(O*Math.cos(F)-V*Math.sin(F)),$=.088*(O*Math.sin(F)+V*Math.cos(F)),it=Qs((Math.abs(t-.4)-.1)/.3),H=it*it*(3-2*it)*(i.brakeLoad||0)*(1-d)*(1-A)*(1-e)*(1-Math.abs(r))*(1-(i.tops||0))*(1-.65*Math.abs(o)),P=H*(.052+.12*t*t),z=.046*(1-u)+d*(.05-.011*M)+.006*m-.066*u+.037*4*A*(1-A),X=p*(.121+.012*B)+.158*A-.013*H,q=Math.sin(s*(2.8+.01*(i.id%17))+i.id)*.006,nt=-.976+P+.114*(i.tops||0)*(1-e)+.23*u-.33*t+d*(.045*B-.055)+g*(.007+.017*d)*M+q,dt=o*(1-e)*(1-Math.abs(r))*(1-d),ot=-R*1.27-dt*(.22+i.id%5*.018),It=-R*.8-dt*(.64+i.id%7*.024),Dt=dt*(1-g)*(.48+i.id%6*.04),vt=.21*r+g*(.017+(.055*d+.021*b)*x)*Math.sin(f+.38),wt=1.063+z,Ct=.166-X,re=n*1.06,Xt=Math.cos(ot),_e=Math.sin(ot),Ae=Math.cos(nt),Ie=Math.sin(nt),fe=.47*re,Ce=D-_e*Ae*fe,W=wt+Xt*Ae*fe,ce=Ct+Ie*fe,zt=Math.cos(vt),Vt=-Math.sin(vt),lt=Ce+(.24-.19*d)*R+.062*dt;return{rock:R,rise:P,ankleDrive:d+(1-d)*g,tension:g*(1-A)*Qs((i.watts??0)/(Math.max(50,i.rpm??80)*(55*xg/60))),heelRise:.125+.16*d+.025*v+.02*b,free:A,support:l,travel:a,hipX:K,hipY:J,hipZ:$,hipRoll:N,hipYaw:U,hipPitch:F,sway:D,lift:z,shift:X,pitch:nt,roll:ot,twist:vt,y:wt,z:Ct,torso:re,sx:Ce,sy:W,sz:ce,headX:lt,headRoll:It,kneeOpen:Dt,rightX:Xt*zt+_e*Ie*Vt,rightY:_e*zt-Xt*Ie*Vt,rightZ:Ae*Vt}}function Bu(i,t){let e=Qs(2*t-(i>0?1:0));return e*e*(3-2*e)}function Eg(i,t,e){if(e<0){let s=Bu(t,-e);return i.x=t*(.208-.091*s),i.y=.958-.011*s+.043*Math.sin(Math.PI*s),i.z=-.579+.051*s,i}let n=Qs(e*2-(t>0?1:0));return n=n*n*(3-2*n),i.x=t*(.208+.034*Math.sin(Math.PI*n)),i.y=.958-.117*n,i.z=-.579-.033*n-.014*Math.sin(Math.PI*n),i}var oA=[2,.024,.512,.091,.571];function yg(i,t,e,n,s,r,o,a,c){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let l=(e+n)/2,u=Math.min(1.45,A*.22),f=s+r*1.075,h=f-u*.31,d=h-.17;for(let C of[-.5,0,.5]){let E=l+C*A;if(!c(t(E,d),t(E,d,u)))return!1}let m=2*Math.round(A/.88)+1,p=[2314059,9318443,3231344][a],g=16775390;for(let C=0;C<m;C++){let E=l+A*(C/m-.5),x=l+A*((C+1)/m-.5),_=C%2?g:p,y=t(E,h,u),I=t(x,h,u);i([y,I,t(x,f,.025),t(E,f,.025)],oA,[.92,1,.67,.61],_);let M=t(E,d+.032,u),B=t(x,d+.032,u);i([M,B,I,y],oA,[.77,.74,.62,.64],_),o||i([B,M,t((E+x)/2,d,u)],oA,[.74,.77,.82],_)}for(let C of[l-A/2,l+A/2])i([t(C,h,.02),t(C,h,u),t(C,f,.02)],oA,[.34,.58,.68],p);return!0}var Do=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],dr=2226.6;function Mg(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=dr-6.3,a=dr-13.7;for(let c=0;c<Do.length;c++){let p=function(g,C,E,x,_,y=0,I=r,M=null){i([m(C,E,y),m(g,E,y),m(g,x,y),m(C,x,y)],I,M,_)},[A,l]=Do[c],[u,f]=Do[(c+1)%Do.length],h=Math.hypot(u-A,f-l),d=Math.ceil(h/2.5),m=(g,C,E)=>[A+(u-A)*g+(f-l)*E/h,C,l+(f-l)*g-(u-A)*E/h];for(let g=0;g<d;g++){let C=g/d,E=(g+1)/d;p(C,E,e,o,11577242,0,s,[.29,.29,.75,.75]),p(C,E,o,dr,7830913,0,r,[.82,.82,.55,.55]),p(C,E,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),p(C,C+.135/h,o,dr,3553603,.12),n||(p(C,E,o+2.8,o+2.92,2436409,.1),p(C,E,o+4.16,o+4.34,2698806,.1),p(C,E,o+.2,o+.48,10367537,.1))}if(p(0,1,dr-.42,dr,2369077,.19),c===0||c===6)for(let g of[.12,.57])p(g,g+.28,a-.8,o-.46,3487283,.08),p(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[c,A,l,u]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([c,A,l].map(f=>[Do[f][0],dr,Do[f][1]]),u,[0,0,4,3])}function Rg(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,c=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),A=Math.round((217+c)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([A,A,A,255],4*(256*n+s))}let e=new Qe(t,256,256);return e.wrapS=e.wrapT=ke,e.generateMipmaps=!0,e.minFilter=Ne,e.magFilter=ae,e.needsUpdate=!0,new Te({map:e,vertexColors:!0,side:ne})}var Su=[3,.012,.03,.165,.94],wu=[3,.012,.21,.158,.42],vg=[3,.38,.63,.62,.91],Bg=[0,1,2,4,5,6,7,8],Sg=[16182754,14273977,14738394,16179659,13818590],wg=[4671825,3422530,5461603,4212304,6642773,9916473];function bg(){let i=[],t=[],e=[],n=[],s=new xt,r,o,a,c;function A(f,h,d){r=f,o=h,a=Math.cos(d),c=Math.sin(d)}function l(f,h,d,m){let p=i.length/3;s.set(h);let[g,C,E,x]=d;for(let _=0;_<f.length;_++){let[y,I,M]=f[_];i.push(r+a*y+c*M,I,o+a*M-c*y);let B=m?.[_]??1;t.push(s.r*B,s.g*B,s.b*B),e.push(f.length===3&&_===2?(g+E)*.5:_===1||_===2?E:g,_<2?C:x)}n.push(p,p+1,p+2),f.length===4&&n.push(p,p+2,p+3)}function u(f,h){if(!n.length)return;let d=new Lt;for(let[p,g,C]of[["position",i,3],["uv",e,2],["color",t,3]])d.setAttribute(p,new gt(g,C));d.setIndex(n),d.computeVertexNormals();let m=new Wt(d,h);m.castShadow=m.receiveShadow=!0,f.add(m)}return{origin:A,face:l,add:u}}function Tg([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*Dg(i,t,e,n,s,r,o,a,c){if(!t?.length&&!a)return;let A=bg(),l=bg(),u=0;for(let[f,h,d,m,p,g,C,E]of t??[]){let $=function(it,H,P,z,X,q){for(let nt=0;nt<4;nt++){let dt=(ot,It)=>[it+P*[1,1,-1,-1][ot%4],It,H+P*[1,-1,-1,1][ot%4]];if(K([dt(nt,z),dt(nt+1,z),dt(nt+1,X),dt(nt,X)],Su,null,q?y:11373429),q){let ot=dt(nt,X),It=dt(nt+1,X);l.face([ot,It,[it,X+P*2.75,H]],4212308,[0,0,1,2])}}q||l.face([[it-P,X,H+P],[it+P,X,H+P],[it+P,X,H-P],[it-P,X,H-P]],3157289,[0,0,.25,.25])};++u%3===0&&(yield i);let x=e(),_=e(),y=Sg[Math.floor(x*Sg.length)],I=wg[Math.floor(_*wg.length)],M=Math.cos(C),B=Math.sin(C),v=(it,H)=>n(h+it*M+H*B,d-it*B+H*M)??s(f),w=p/2,b=g/2,R=[v(-w,-b),v(w,-b),v(w,b),v(-w,b)],D=v(0,0)-.14,N=Math.min(D-10,...R)-2.8,U=D+m,F=E?.86:Math.min(.53+.34*x,5.5/b),V=U+b*F,O=E?3:m<4.7?x<.6?3:7:Bg[Math.floor(_*73+x*51)%Bg.length];A.origin(h,d,C),l.origin(h,d,C);let K=(it,H,P,z=y)=>A.face(it,z,Tg(H),P);if(f===64860&&Math.abs(h-26526.97)<.1){Mg(K,l,N,o);continue}for(let it=0;it<4;it++){let H=it%2?g:p,P=(nt,dt,ot=0)=>{switch(it){case 0:return[nt,dt,b+ot];case 1:return[w+ot,dt,-nt];case 2:return[-nt,dt,-b-ot];default:return[-w-ot,dt,nt]}},z=(nt,dt,ot,It,Dt,vt,wt,Ct)=>K([P(nt,ot,Ct),P(dt,ot,Ct),P(dt,It,Ct),P(nt,It,Ct)],Dt,vt,wt),X=Math.max(1,Math.round(H/9.5)),q=H/X;for(let nt=0;nt<X;nt++){let dt=-H/2+nt*q,ot=dt+q,[It,,Dt]=P((dt+ot)*.5,0),vt=Math.min(D,Math.max(D-8,v(It,Dt)-.18)),wt=a&&!E?a.threshold(f,h+It*M+Dt*B,d-It*B+Dt*M,vt,U):vt,Ct=U-wt,re=Math.max(1,Math.min(7,Math.round(Ct/3.05))),Xt=E?3:nt===0||O===5?O:(O+nt*2)%9,Ae=(it+nt)%2?.987:.013,Ie=1-Ae,fe=lt=>{let[le,,Ut]=P(lt,0);return v(le,Ut)},Ce=fe(dt),W=fe(ot),ce=v(It,Dt),zt=wt-Math.min(Ce,ce,W),Vt=zt>.38?Math.max(N,wt-zt-.65):wt;if(Vt>N+.001&&z(dt,ot,N,Vt,Su,[.19,.19,.48,.48],11246477),zt>.38){let lt=Math.ceil((wt-Vt)/(o?2.6:1.6)),le=Math.ceil(q/(o?3.8:2.6)),Ut=(Qt,Q)=>.38+.49*en.smoothstep(Qt-Q,-.05,.84);for(let Qt=0;Qt<le;Qt++){let Q=dt+q*Qt/le,S=dt+q*(Qt+1)/le,Y=fe(Q),ct=fe(S);for(let rt=0;rt<lt;rt++){let pt=Vt+(wt-Vt)*rt/lt,At=Vt+(wt-Vt)*(rt+1)/lt,tt=.05+.105*((rt+Qt)%3);z(Q,S,pt,At,[3,.012,tt,.232,tt+.16],[Ut(pt,Y),Ut(pt,ct),Ut(At,ct),Ut(At,Y)],14602947)}}!o&&zt>.83&&z(dt,ot,wt-.14,wt,[3,.204,.57,.82,.6],null,12104358,.034)}if(E){z(dt,ot,wt,U,Su,[.57,.57,.83,.83]);let lt=(dt+ot)/2;z(lt-.72,lt+.72,wt+Ct*.28,U-1.12,vg,null,7563106,.045)}else{let lt=re===1?U:wt+Ct*2/re,le=Ct/re,Ut=Math.max(Ce,ce,W)-wt,Qt=Ut>.78?Math.min(re,Math.ceil((Ut-.65)/le)):0;if(Qt){let Q=wt+Qt*le,S=Math.ceil(q/(o?4.6:3.8));for(let Y=0;Y<S;Y++){let ct=dt+Y*q/S,rt=dt+(Y+1)*q/S,pt=fe(ct),At=fe(rt),tt=(st,ft)=>.32+.56*en.smoothstep(st-ft,-.08,.95);for(let st=0;st<Qt;st++){let ft=wt+st*le,Rt=ft+le,G=.02+.052*((Y+st)%3);z(ct,rt,ft,Rt,[3,.012,G,.235,G+.335],[tt(ft,pt),tt(ft,At),tt(Rt,At),tt(Rt,pt)],14602947)}}Qt<re&&!o&&z(dt,ot,Q-.115,Q,[3,.2,.57,.82,.6],null,12104358,.032)}else{let Q=!1;Xt===8&&re>=2&&a?.shopClear&&(Q=yg(K,P,dt,ot,wt,le,o,Math.floor(x*3),([Y,ct,rt],[pt,,At])=>a.shopClear(f,h+Y*M+rt*B,d-Y*B+rt*M,h+pt*M+At*B,d-pt*B+At*M,ct)));let S=re>2?1:.76;if(Q){let Y=wt+1.075*le,ct=.012+.976*1.075/2;z(dt,ot,wt,Y,[Xt,Ae,.012,Ie,ct],[.62,.62,.38,.38]),z(dt,ot,Y,lt,[Xt,Ae,ct,Ie,.988],[.89,.89,S,S])}else z(dt,ot,wt,lt,[Xt,Ae,.012,Ie,re===1?.485:.988],[.63,.63,S,S])}for(let Q=Qt||2;Q<re;Q++)z(dt,ot,wt+Ct*Q/re,wt+Ct*(Q+1)/re,[Xt,Ae,.52,Ie,.987],[1,1,.78,.78])}}it%2&&(K([P(-b,U),P(b,U),P(0,V)],[0,.17,.51,.74,.596],[.71,.71,.52],O===4?14661797:O===1||O===3?11643553:y),V-U>1.65&&!o&&(z(-.51,.51,U+.12,U+1.24,wu,null,4602164,.035),z(-.43,.43,U+.18,U+1.17,vg,null,11840163,.05))),!o&&!(it%2)&&z(-w,w,U-.16,U,wu,null,4864304,.045)}let J=.31;for(let it of[-1,1]){let H=-it*(w+J),P=-H,z=it*(b+J),X=U-F*J,q=(p+J*2)/3.2,nt=Math.hypot(b+J,V-X)/3.2;l.face([[H,X,z],[P,X,z],[P,V,0],[H,V,0]],I,[0,0,q,nt]),K([[H,X-.16,z],[P,X-.16,z],[P,X,z],[H,X,z]],wu,null,4667698)}E&&t.some(([,it,H,,P,z,,X])=>X&&P*z>p*g&&Math.hypot(it-h,H-d)<26)||(E?$(w*.54,0,Math.min(.4*w,.65*b,2.4),D,V+3.2,!0):m>4.3&&$(p*(x-.5)*.74,.15*b,.32,U-.15,V+.45+_,!1))}a&&(yield i,A.origin(0,0,0),a.build(c,(f,h,d,m)=>A.face(f,h,Tg(d),m))),yield i,A.add(i,r.wall),l.add(i,r.slate)}function Qg(i,t,e,n,s,r,o,a){let c=[],A=[],l=[],u=[],f=new L,h=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let p of[-1,1]){let g=!1;for(let C=t;C<=t+160;C+=2){let E=s(C);if(!g&&!E)continue;let x=e(C),_=n(C),y=1-.57*o(C,p*(_+.7)),I=a?.width(C,p)??1.35;h[6][0]=I,h[6][2]=I>1.76?.43:.52,h[7][0]=I+.01;for(let M=0;M<h.length;M++){let[B,v,w]=h[M],b=c.length/3;if(f.set(p*(_+B),v,0).applyMatrix4(x),c.push(f.x,f.y,f.z),A.push(w*.72*y,w*.69*y,w*.63*y),l.push(B,C/2),g&&M){let R=b-h.length;u.push(R-1,b-1,b,R-1,b,R)}}g=E}}if(!u.length)return;let d=new Lt;d.setAttribute("position",new gt(c,3)),d.setAttribute("color",new gt(A,3)),d.setAttribute("uv",new gt(l,2)),d.setIndex(u),d.computeVertexNormals();let m=new Wt(d,r);m.receiveShadow=!0,i.add(m)}function Fg(i){let t=new Te({side:ne,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var bu=new Map;function Lg(i,t){bu.has(t)||bu.set(t,new ur(t));let e=bu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return xu(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let c=r[a]*2;o[a]=s[c]+s[c+1]*t}return o}}var aA=`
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
}`,Tu=new Map;function Ng(i,t){let e=i*100+t;if(Tu.has(e))return Tu.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,c=a+t/2*(i+1),A=[];for(let l=0;l<t;l+=o===0?1:t)A.push(a+l*i);for(let l=0;l<t;l+=r+t===i-1?1:t)A.push(a+t*i+l);for(let l=t;l>0;l-=o+t===i-1?1:t)A.push(a+l*i+t);for(let l=t;l>0;l-=r===0?1:t)A.push(a+l);for(let l=0;l<A.length;l++)n.push(c,A[l],A[(l+1)%A.length])}let s=new ps(n,1);return Tu.set(e,s),s}var Ug=()=>Ru("woodlight",1,ze),Pg=()=>Ru("crags",1,ze),Og=()=>Ru("pasture",2,ln);async function Ru(i,t,e){let n=[];try{let c=await fetch(i+".mip"),A=new Uint8Array(await c.arrayBuffer());if(!c.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let l=0;for(let u=512;u>=1;u/=2){let f=l+u*u*t;n.push({data:A.subarray(l,f),width:u,height:u}),l=f}}catch(c){console.warn("Using neutral lighting for "+i,c),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Qe(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ke,a.magFilter=ae,a.minFilter=Ne,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Gg(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let c=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let l=A*o/128,u=Math.floor(l),f=n(l-u),h=u*o,d=(u+1)%o*o;for(let m=0;m<128;m++){let p=m*o/128,g=Math.floor(p),C=(g+1)%o,E=n(p-g),x=c[h+g]*(1-E)+c[h+C]*E,_=c[d+g]*(1-E)+c[d+C]*E;t[A*128+m]+=a*(x*(1-f)+_*f)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Qe(new Uint8Array(s.buffer),128,128,ze);return r.wrapS=r.wrapT=ke,r.minFilter=r.magFilter=ae,r.needsUpdate=!0,r}function kg(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],c=[];for(let m of[0,1,5,8,11,13,14])for(let p=0;p<=r;p++){let g=m*s+p*(s-1)/r,C=o.length/3;o.push(...n.attributes.position.array.subarray(3*g,3*g+3)),a.push(...n.attributes.uv.array.subarray(2*g,2*g+2)),p&&m&&c.push(C-r-2,C-r-1,C-1,C-1,C-r-1,C)}let A=i.bunchJersey=new Lt;A.setAttribute("position",new gt(o,3)),A.setAttribute("uv",new gt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(c),A.computeVertexNormals();let l=t.bunchJersey=new Te({map:t.jersey.map});l.onBeforeCompile=t.jersey.onBeforeCompile,l.customProgramCacheKey=t.jersey.customProgramCacheKey;let u=new Te({vertexColors:!0});u.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let f=1645353,h=15527144;function d(m,p,g=e?5:6){let C=[],E=[],x=[];for(let[y,I,M]of p){let B=new xt(M);for(let v=0;v<g;v++){let w=v*2*Math.PI/g,b=C.length/3,R=v===g-1?b-v:b+1;C.push(Math.sin(w)*I,y-.5,Math.cos(w)*I),E.push(B.r,B.g,B.b),b>=g&&x.push(b-g,R-g,b,b,R-g,R)}}let _=i[m]=new Lt;_.setAttribute("position",new gt(C,3)),_.setAttribute("color",new gt(E,3)),_.setIndex(x),_.computeVertexNormals(),t[m]=u}d("bunchThigh",[[-.14,.013,f],[-.04,.085,f],[.14,.1,f],[.64,.081,f],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),d("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,h],[.94,.033,h],[1.08,.036,h]]),d("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,f],[1.1,.044,f]],4),i.bunchSleeve=new an(.052,.075,1,6,1,!0)}var zg=[7300,7900,9e3,9700,9800,10500,10400,10600];function Hg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=sA(i,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let c=Math.floor((o+14.03-26400)/4e3);for(let A=c;A<=c+1;A++){let l=n[A&1],u=A>=0&&A<zg.length?A:-1;l.id!==u&&s(l,u,"ridges/"+u+".jpg",22400+4e3*u,zg[u]),r(l,a*2)}}}}var cA=`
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
}`;function Du(){let i=[],t,e;function n(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of i)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:i,update:n}}function Vg(i,t,e,n){let s=Du(),r=Du(),o=Du(),a=[],c=[];for(let A of i.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?c.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,l,u,f,h)=>{let d=t-A,m=d<(n?95:210)&&-d<(l?320:170),p=d<29;s.update(m,p),r.update(d<(n?88:155)&&-d<(l?320:176)),o.update(d<(n?175:320)&&!(u&&t<960&&A<960),d<52&&-d<212),i.updatePlants?.(A,l);for(let g of c)g.updateCrowd(A);for(let g of a)g.visible=m,m&&g.selectRocks(f,p?h:null)}}function Kg(i,t){let e,n,s,r=0,o=0,a=0,c=0,A=0;function l(f,h,d){let m=Math.min(d,1.45),p=i&&t?Math.sqrt(62e4/(f*h)):m;n=Math.min(m,p),e=Math.min(i?.55:.7,n);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(f*h)));return s=Math.max(e,Math.min(n,i?g:m)),r=A=o=c=0,a=5,s}function u(f){if(!(f>0)||f>.25){c=0;return}if(c=f>=.125?c+1:0,c>=4&&s>e)return r=A=o=c=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,f),++r<15)return;let h=o/r;o=r=0,A=h<.0175?A+1:0;let d=h>.045?Math.sqrt(.03/h):h>.026?.91:A>=6?1.055:1,m=Math.min(n,Math.max(e,s*d));if(m!==s)return A=0,a=3,s=m,s}return{reset:l,sample:u}}var LM=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function Yg(i,t,e=LM,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function c(d){let m=i(d);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function A(d){let m=d.iterator.next();d.value=m.value,d.done=m.done}function l(){a||s<0||!e||r?.done||(a=!0,e(u,{timeout:65}))}function u(d){if(a=!1,s<0)return;let m=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(m>=.25||n()-o>=65){let p=n()+Math.min(2,m);for(r??=c(s);!r.done&&(A(r),!(n()>=p)););o=n()}l()}function f(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=n(),l())}function h(d){let m=d===s&&r?r:c(d);for(d===s&&(s=-1,r=null);!m.done;)A(m);return m.value}return{prepare:f,take:h}}async function Wg(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),_o("granite",e)]);s.colorSpace=ge,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ke,t.stone=new Te({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=qe,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let c=r[o++],A=r[o++];if(a>=3===e||a===4){let l=new Lt,u=new Ys(new Float32Array(n,o*4,c*8),8);l.setAttribute("position",new Nn(u,3,0)),l.setAttribute("normal",new Nn(u,3,3)),l.setAttribute("uv",new Nn(u,2,6)),l.setIndex(new Ht(new Uint16Array(new Uint32Array(n,(o+c*8)*4,A)),1)),a===4&&!e?(i.scree=l,t.scree=t.stone):i["scan"+a%3]=l,t["scan"+a%3]=t.stone}o+=c*8+A}}function qg(i,t=!1){i.anisotropy=1;let e=new Ze({map:i,vertexColors:!0,side:ne,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=qe,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=Wn,n.uniforms.grassWind=$i,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function Jg(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],c=[],A=[],l=[],u=new L;function f(m,p,g,C,E,x,_,y){let I=t?5:10,M=.65+.25*Math.sin(.185*p+g)+.1*Math.sin(.047*p),B=_?Math.round(M*(t?5:11)):0,v=y&&x>.14?Math.round(M*(t?8:21)):0,w=9+5*(1+Math.sin(.17*p+g)),b;for(let R=0;R<I+B+v;R++){let D=R>=I+B;R===I+B&&(b=n,n=Math.imul(p+g,7585053));let N=R>=I,U=s()*2-1,F=D?w+s()*7:N?3.12+s()*s()*5.8:R===0?.12+.18*s():.42+s()*s()*2.3,V=F>.63&&(E>=2||N&&s()<.22),O=D?s()<.75?0:1:R===0?0:s()<.36?1:s()<.13?s()<.6?4:5:V?[2,3,6,7][Math.floor(s()*4)]:0,K=.5+.5*Math.sin(.41*p+1.7*g+.93*F);(O===4||O===5)&&K<.57&&(O=0);let J=(N?1:(.66+.34*K)*Math.min(1,.56+.48*F))*(O===4?.74:1)*(.41+s()*.58)*(R===0?.48:V?1.65:1)*(.52+M)*(D?.64:1),$=Math.min(1.34*J,.2+1.78*F),it=-.05-.055*Math.max(0,F-.36)**2-J*.1,H=s()*1.88-.94,P=Math.cos(H)*$*.5,z=Math.sin(H)*$*.5,X,q;if(N&&(u.set(g*(C+F)-P,0,U-z).applyMatrix4(m),D&&!y(u.x,u.z,$)||(X=_(u.x,u.z),u.set(g*(C+F)+P,0,U+z).applyMatrix4(m),q=_(u.x,u.z),X==null||q==null||Math.abs(X-q)>J*.85)))continue;let nt=O%4*.25,dt=O<4?.5:0,ot=(1.35+s()*.79)*(E>=2?.9:1.14)*(O===1?.53:O===4?.38:O===5?.76:1),It=g*(C+F),Dt=e&&!N?e(p-U+z,It-P):0,vt=e&&!N?e(p-U-z,It+P):0,wt=r.length/3;N||l.push(wt*3,g,p);for(let Ct=0;Ct<4;Ct++){let re=Ct%2?1:-1,Xt=Ct>=2?1:0;u.set(g*(C+F)+re*P,it+Xt*J,U+re*z).applyMatrix4(m),N&&(u.y=(re<0?X:q)+(Xt-.19)*J),r.push(u.x,u.y,u.z);let _e=re<0?Dt:vt,Ae=ot*(Xt?1.24:.46)*(t?1.22:1);o.push(Ae*(x>.2?1.1:1)*(1-.58*_e),Ae*(1-.49*_e),Ae*.96*(1-.32*_e)),a.push(nt+(re>0?.247:.003),dt+(Xt?.493:.007))}c.push(wt,wt+1,wt+2,wt+2,wt+1,wt+3)}b!==void 0&&(n=b)}function h(m,p,g){let C=g&&new Float32Array(g.pos.length/3);for(let E=0;E<l.length;E+=3){if(l[E+1]!==m)continue;let x=l[E],_=l[E+2],y=r[x+7]-r[x+1];if(g){let{pos:I,columns:M,begin:B}=g,v=(r[x]+r[x+3])*.5,w=(r[x+2]+r[x+5])*.5,b=.62+Math.min(1.18,y)*.94,R=(_-B)/2,D=Math.min(.56,.68*y);for(let N=R-1;N<=R+1;N++)if(!(N<=0||(N+1)*M>=C.length))for(let U=N*M;U<(N+1)*M;U++){let F=I[3*U]-v,V=I[3*U+2]-w,O=1-(F*F+V*V)/(b*b);O>0&&(C[U]=Math.max(C[U],D*O*O))}}for(let I=x;I<=x+3;I+=3){let M=p(_,r[I],r[I+2]);M!=null&&(r[I+1]=M-.18*y,r[I+7]=M+.82*y)}}if(g)for(let E=0;E<C.length;E++)g.colors[E*3]*=1-C[E],g.colors[E*3+1]*=1-.89*C[E],g.colors[E*3+2]*=1-.77*C[E]}function d(m,p){if(!c.length)return;let g=new Lt;g.setAttribute("position",new gt(r,3)),g.setAttribute("color",new gt(o,3)),g.setAttribute("uv",new gt(a,2)),g.setIndex(c);let C=new Wt(g,p);A.push(c.length),m.updatePlants=(E,x=!1)=>{let _=t?40:66,y=Math.max(0,Math.floor((E-i-(x?_:7))/2)),I=Math.min(A.length-1,Math.ceil((E-i+(x?7:_))/2));C.visible=I>y&&A[I]>A[y],C.visible&&g.setDrawRange(A[y],A[I]-A[y])},m.add(C)}return{add:f,finish:d,groundRoots:h,mark:()=>A.push(c.length)}}var Xg=new Be({side:ne,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});Xg.onBeforeCompile=i=>{i.uniforms.weather=qe,i.vertexShader=`varying vec2 panel;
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
  `)};var Qu=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function Zg(){let i=[],t=[],e=[],n=[],s=new L;function r(a,c,A,l,u){for(let f=0;f<Qu.length;f++){let[h,d,m]=Qu[f],p=i.length/3;if(s.set((l+h)*a,d,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(m,m,m),e.push(c,d),u&&f){let g=p-Qu.length;n.push(g-1,g,p,p,p-1,g-1)}}}function o(a){if(!n.length)return;let c=new Lt;for(let[l,u,f]of[["position",i,3],["uv",e,2],["color",t,3]])c.setAttribute(l,new gt(u,f));c.setIndex(n),c.computeVertexNormals();let A=new Wt(c,Xg);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var Se=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function nm(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*Se(o,0,.32)*(1-Se(o,.48,1))*(1-Se(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function im(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(Se(n,0,.18),1-Se(n,.82,1)),r=Math.min(Se(n,.3,.47),1-Se(n,.53,.7)),o=Math.min(Se(n,0,.16),1-Se(n,.2,.37))+Math.min(Se(n,.63,.8),1-Se(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Pa=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function sm(i,t,e,n,s,r,o=0,a=0,c,A=-.09){let l=($,it,H,P)=>n("bidon",16777215,$,it,H,1,1,1,P);for(let $=0;$<2;$++)$<e&&l(...Pa[$]);if(!t)return;let{u,drink:f,reach:h,sip:d,slot:m}=t,p=Math.min(Se(u,.18,.44),1-Se(u,.56,.82)),g=Se(u,.54,.72),C=Se(p,0,.32),E=!f&&c?$h(c,m,C):null,[x,_,y,I]=f?Pa[m]:[.119,1.22,.17,0],M=I+(1.18-I)*p+.71*d,B=.065,v=B*(1-p),w=f?new L(x+.036,_+B*Math.cos(I),y+B*Math.sin(I)):E?new L(E.x+.012,E.y-.018,E.z):new L(x,_,y),b=A+.15*d,R=o+.075*Math.sin(a),D=-.075*Math.cos(a),N=s+.081+D*Math.cos(b)+.106*Math.sin(b),U=r-.122+D*Math.sin(b)-.106*Math.cos(b),F=.012+.012*p,V=.018+.014*p,O=f?new L(R+.036,N-.105*Math.cos(M),U-.105*Math.sin(M)):new L(R+F,N-V-.054*Math.cos(1.42),U-.054*Math.sin(1.42)),K=1-p,J=w.multiplyScalar(K*K*K).addScaledVector(new L(f?.33:.39,f?.86:1.01,f?-.17:.08),3*K*K*p).addScaledVector(new L(.32,1.04,r-.43),3*K*p*p).addScaledVector(O,p**3);if(i.lerp(J,h),i.x+=(f?.095:.14+(2-m)*.024)*4*h*(1-h),f||(i.y-=(2-m)*.021*4*h*(1-h)),f)u<.18||u>.82?l(x,_,y,I):l(i.x-.036,i.y-v*Math.cos(M),i.z-v*Math.sin(M),M);else if(E&&u<.82){let $=u<.18?E:new L(i.x-F,i.y+V,i.z),it=1-Se(u,.757,.82);tu(n,$,p,g,xp(m,C)*it)}}var NM=new L(0,0,1),jg=new L,$g=new ye,tm=new ye,em=new un;function rm(i,t,e,n,s,r){return jg.subVectors(t,i).normalize(),$g.setFromUnitVectors(NM,jg),tm.setFromEuler(em.set(n,s,r)).slerp($g,e),em.setFromQuaternion(tm)}var UM=new L,PM=new L;function om(i,t,e,n,s=0,r=0,o=0){let a=UM.subVectors(t,i),c=a.length();a.normalize();let A=Se(o,0,.42)*(1-Se(t.y,1.13,1.36)),l=PM.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*A,.86-1.35*s-.8*A);l.addScaledVector(a,-l.dot(a)).normalize();let u=.304,f=.315,h=(c*c+u*u-f*f)/(2*Math.max(.01,c));n.copy(i).addScaledVector(a,h).addScaledVector(l,Math.sqrt(Math.max(0,u*u-h*h)))}function am(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=Se(s,-.3,.85)*(1-Se(s,2.3,4.25)),a=Se(r,0,.38)*(1-Se(r,.98,1.72));e=Math.max(e,o*a)}return e}function cm(i,t,e,n,s,r,o){let a=new L(n*.135,1.19,.185),c=r<2,A=s?-.046:.052,l=t.clone();l.y+=A;let u=c?Pa[r]:null,f=u?new L(n*.07,u[1]+A,u[2]-.03):a,h=new L(n*.36,1.01,.012),d=Se(e,0,.19),m=Se(e,.19,.45),p=Se(e,.16,.45),g=Se(e,.55,.7),C=Se(e,.7,.87),E=Se(e,.87,1);if(s){let y=i.clone();i.lerp(a,d).lerp(l,m).lerp(y,Se(e,.55,.86))}else{let y=i.clone();i.lerp(l,p).lerp(h,g).lerp(f,C).lerp(y,E)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=A;let _=s?0:(u?.[3]??0)*C;if(!s&&e>=.87){if(!c)return;x.set(u[0],u[1],u[2])}c?o("bidon",16777215,x.x,x.y,x.z,1,1,1,_):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function lm(i){return Se(i,.59,.78)*(1-Se(i,.87,1))}function lA(){return{pedal:new L,ankle:new L,knee:new L,hip:new L,shoe:null,quad:0,calf:0,pitch:0}}var OM=new L,GM=new L,kM=new L;function hm(i,t,e,n,s=0,r=0,o=null,a=lA()){let c=i+(t>0?Math.PI:0),A=Math.cos(c),l=Math.sin(c),u=a.pedal.set(.095*t,.32+.169*A,.03-.169*l),h=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*l+.068*A+.062*l*A,d=-.055+(o?.ankleDrive??1)*(h+.055),m=u;if(o?.support===t&&o.free>0){let{free:D,travel:N,rock:U}=o,F=4*D*(1-D),V=t*(.242+.012*(1-t)),O=(.038-V*Math.sin(U))/Math.cos(U);m=(a.shoe&&a.shoe!==u?a.shoe:new L).set(V,O,-.066+Math.min(N,.21)),m.lerp(u,1-D),m.x+=t*.052*F,m.y+=.065*F,d+=(-.39-d)*D}let p=a.ankle.set(m.x,m.y+.063*Math.cos(d)-.065*Math.sin(d),m.z+.063*Math.sin(d)+.065*Math.cos(d)),g=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),C=OM.subVectors(g,p),E=C.length();C.normalize();let x=Math.max(0,-t*r)*Math.max(0,A),_=GM.set(t*(.045+.045*A+x),C.z,-C.y);_.addScaledVector(C,-_.dot(C)).normalize();let y=.449,I=.439,M=(E*E+I*I-y*y)/(2*E),B=Math.sqrt(Math.max(0,I*I-M*M)),v=a.knee.copy(p).addScaledVector(C,M);if(t*(v.x+B*_.x)<.087&&B>1e-6){let D=kM.set(t,0,0);D.addScaledVector(C,-D.dot(C)).normalize();let N=Math.min(1,(.087-t*v.x)/(B*Math.abs(D.x)));_.addScaledVector(D,-_.dot(D)).normalize().multiplyScalar(Math.sqrt(1-N*N)).addScaledVector(D,N)}v.addScaledVector(_,B);let w=o?.tension??0,b=Math.max(0,.866*l+.5*A),R=Math.max(0,.766*l-.643*A);return a.quad=w*b*b,a.calf=w*R*R,a.shoe=m,a.pitch=d,a}var Am=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function um(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(x=>Am[x]):Am.slice(),e=t.findIndex(([x])=>x===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,{geometry:r,position:o,normal:a,next:c,reset:A,finish:l}=Yl(t.length,n,s,C);r.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(x=>x[4]===2),last:t.findLastIndex(x=>x[4]===2)};let u=new Be({vertexColors:!0,shininess:15,specular:1513252}),f=new Wt(r,u);i||zl(f,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,f.renderOrder=-4;let h=[new xt(2435128),null,null,new xt(15658737)],d=Array.from({length:n},(x,_)=>[Math.sin(2*Math.PI*_/n),Math.cos(2*Math.PI*_/n)]),m=[-1,1].map(x=>{let _=new Float32Array(t.length*n);for(let[y,[I,,,,M]]of t.entries())for(let[B,[v,w]]of d.entries()){let b=Math.max(0,-x*v),R=Math.max(0,w),D=Math.exp(-(((I-1)/.105)**2)),N=Math.exp(-(((I-1.32)/.21)**2)),U=Math.exp(-(((I-.655)/.052)**2)),F=Math.exp(-(((I-1.56)/.048)**2)),V=M===0&&x*v>.55?1.52:1,O=M===2?.88-.3*D*R-.24*U-.15*F+N*(.29*R-.17*b)+.14*R*R:1;_[y*n+B]=V*O*(1-.36*b)*(I<.15?.72:1)*(I>1.93?.76:1)}return _}),p=[-1,1].map(x=>{let _=v=>t.map(([w,b,R,D])=>d.map(([N,U])=>{let F=x*N,V=Math.max(0,U),O=Math.max(0,-U),K=(It,Dt)=>Math.exp(-(((w-It)/Dt)**2)),J=K(1.36,.166)*Math.max(0,-F),$=K(1.275,.135)*Math.max(0,F),it=J+$,H=K(1.8,.123),P=K(.69,.184)*Math.max(0,-F),z=N*(b+.004*it+.003*P-.004*H*V+.003*K(1.94-.033*F,.05)),X=D+U*R+V*(.018*it-.005*K(1.32,.17)+.004*H*V)-O*(.005*P+.004*K(.99,.064)*O),q=w>1.06&&w<1.55?K(1.31-.036*F,.129):0,nt=w>.15&&w<.94?K(.58-.07*F,.203):0,dt=N*(q*(.0027*V-.0012*O)+nt*(.0027*O-.001*V)),ot=q*V*(.002+.005*it)-nt*O*(.003+.002*P);return new L(z+v*dt,-.444*w,X+v*ot)})),y=_(0),I=_(1);function M(v,w,b){let R=v[Math.min(w+1,v.length-1)][b].clone().sub(v[Math.max(0,w-1)][b]),D=v[w][(b+1)%n].clone().sub(v[w][(b+n-1)%n]);return R.cross(D).normalize()}let B=new Float32Array(y.length*n*12);for(let v=0;v<y.length;v++)for(let w=0;w<n;w++){let b=y[v][w],R=M(y,v,w),D=M(I,v,w).sub(R),N=Math.max(0,.142-Math.abs(t[v][0]-1))**2/(4*.142)*(1-en.smoothstep(b.z,-.025,.047)),U=v*n+w;B.set([b.x,b.z,R.x,R.y,R.z,N,I[v][w].x-b.x,I[v][w].z-b.z,D.x,D.y,D.z,m[x>0?1:0][U]],12*U)}return B}),g=t.map(([x])=>en.smoothstep(x,.56,1.44));function C(x,_,y,I,M){let B=p[M>0?1:0];h[1]=Bi(I),h[2]=Bi(y);let v=11;for(let w of t){let b=h[w[4]];for(let R=0;R<n;R++,v+=12){let D=B[v];x.setXYZ(_++,D*b.r,D*b.g,D*b.b)}}}function E(x,_,y,I,M){let{hip:B,knee:v,ankle:w}=_,b=Math.atan2(v.z-B.z,B.y-v.y),R=Math.atan2(w.z-v.z,v.y-w.y),D=B.x+w.x-2*v.x,N=B.y+w.y-2*v.y,U=B.z+w.z-2*v.z,F=x.elements,V=p[y>0?1:0],O=0,K=c(I,M,y);K||f.position.set(F[12],F[13],F[14]);let J=F[12]-f.position.x,$=F[13]-f.position.y,it=F[14]-f.position.z;for(let H=0;H<t.length;H++){let P=t[H][0],z=P<1?B:v,X=P<1?v:w,q=P<1?P:P-1,nt=z.x+(X.x-z.x)*q,dt=z.y+(X.y-z.y)*q,ot=z.z+(X.z-z.z)*q,It=g[H],Dt=b+(R-b)*It,vt=Math.sin(Dt),wt=Math.cos(Dt),Ct=P<1?_.quad:_.calf;for(let re=0;re<n;re++,O+=12){let Xt=V[O]+Ct*V[O+6],_e=V[O+1]+Ct*V[O+7],Ae=V[O+2]+Ct*V[O+8],Ie=V[O+3]+Ct*V[O+9],fe=V[O+4]+Ct*V[O+10],Ce=V[O+5],W=nt+Xt+Ce*D,ce=dt+vt*_e+Ce*N,zt=ot+wt*_e+Ce*U,Vt=fe*vt+Ie*wt,lt=fe*wt-Ie*vt;o.setXYZ(K,F[0]*W+F[4]*ce+F[8]*zt+J,F[1]*W+F[5]*ce+F[9]*zt+$,F[2]*W+F[6]*ce+F[10]*zt+it),a.setXYZ(K,F[0]*Ae+F[4]*Vt+F[8]*lt,F[1]*Ae+F[5]*Vt+F[9]*lt,F[2]*Ae+F[6]*Vt+F[10]*lt),K++}}}return{mesh:f,add:E,finish:l,reset:A,rivals:s/2-1}}function ts(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Lt;c.morphTargetsRelative=a;let A=0;for(let l=0;l<i.length;++l){let u=i[l],f=0,h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(A,d,l),A+=d}}if(e){let l=0,u=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let d=0;d<h.count;++d)u.push(h.getX(d)+l);l+=i[f].attributes.position.count}c.setIndex(u)}for(let l in r){let u=fm(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){let h=[];for(let m=0;m<o[l].length;++m)h.push(o[l][m][f]);let d=fm(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(d)}}}return c}function fm(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let l=i[A];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=l.isInterleavedBufferAttribute?Ye:l.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Ht(o,e,n),c=0;for(let A=0;A<i.length;++A){let l=i[A];if(l.isInterleavedBufferAttribute){let u=c/e;for(let f=0,h=l.count;f<h;f++)for(let d=0;d<e;d++){let m=l.getComponent(f,d);a.setComponent(f+u,d,m)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var zM=new Float64Array(1),nT=new Int32Array(zM.buffer);var Fu=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Oa=1514277,AA=3290435,HM=16119023,Lu=10924734;function Nu(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(d=>Fu[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>Fu[d]):Fu,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,m])=>[-d,m])),o=[],a=[],c=[],A=r.length;for(let[d,m,p,g]of n)for(let[C,[E,x]]of r.entries()){let _=o.length/3;o.push(E*m,p+(g-p)*x,d);let y=x<=.15?Oa:x<.2||d>32&&d<117&&x>.85?AA:d>=128?Oa:d>=117?Lu:HM;if(new xt(y).multiplyScalar(x<.25?.68:1).toArray(a,_*3),_>=A){let I=C===A-1?_-A+1:_+1;c.push(_-A,_,I,I,I-A,_-A)}}for(let d=1;d<A-1;d++){let m=o.length/3-A;c.push(0,d,d+1,m,m+d+1,m+d)}let l=new Lt;l.setIndex(c),l.setAttribute("position",new gt(o,3)),l.setAttribute("color",new gt(a,3)),l.computeVertexNormals();let u=[l];function f(d,m,p,g,C){d.translate(p,g,C),d.deleteAttribute("uv");let E=[],x=new xt(m);for(let _=0;_<d.attributes.position.count;_++)x.toArray(E,_*3);d.setAttribute("color",new gt(E,3)),u.push(d)}if(!t){f(new Mn(44,7,45),AA,0,3,0),f(new Mn(37,6,28),Oa,0,8,99);for(let[p,g,C]of[[-34,73,51],[1,91,48]]){let E=new Vn([-1,-.74,0,.74,1].map(x=>new L(x*C,g+2-21*x*x,p)));f(new oi(E,i?4:8,3.4,5),Lu,0,0,0);for(let x of[-1,1]){let _=new an(10,11,7,i?7:12).rotateZ(Math.PI/2);f(_,Oa,x*(C-1),g-20,p),i||f(new an(6,6,1,10).rotateZ(Math.PI/2),Lu,x*(C+2.5),g-20,p)}}let d=new Wt(l,null),m=new pa;m.ray.direction.set(0,-1,0),d.material={side:Rn};for(let p of[-1,1])if(f(new Mn(6,8,41).rotateX(.41),Oa,p*40,52,77),!i)for(let g=0;g<5;g++)for(let C=0;C<2;C++){let E=-92+g*7,x=p*(18+C*9);m.ray.origin.set(x,120,E);let _=m.intersectObject(d,!1)[0],y=new oa(1.6,6);y.applyQuaternion(new ye().setFromUnitVectors(new L(0,0,1),_.face.normal)),f(y,AA,x,_.point.y+.45,E)}}let h=ts(u);for(let d of u)d.dispose();return h.scale(.001,.001,.001)}var Uu=()=>new Be({vertexColors:!0,shininess:34,specular:2369072});function Pu(i,t){let e=[],n=[],s=[];function c(l,u){let f=e.length/3;for(let[d,[m,p,g,C,E,x]]of l.entries()){let _=x===null?new xt(0):new xt(x);for(let y=0;y<u;y++){let I=2*Math.PI*y/u;if(e.push(i*(m+C*Math.cos(I)),p+E*Math.sin(I),g),n.push(_.r,_.g,_.b),!d)continue;let M=f+d*u+y,B=f+d*u+(y+1)%u;s.push(M-u,B-u,M,M,B-u,B)}}let h=f+(l.length-1)*u;for(let d=1;d<u-1;d++)s.push(f,f+d+1,f+d,h,h+d,h+d+1)}c([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let l=0;l<4;l++){let u=.036-l*.017,f=-.062+.004*l;c([[u-.009,-.034,f-.004,.005,.006,null],[u-.003,-.021,f,.008,.014,null],[u,.001,f+.012,.009,.013,null],[u,.006,-.033,.009,.014,null]],t?4:5)}c([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Lt;return A.setAttribute("position",new gt(e,3)),A.setAttribute("color",new gt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function dm(){let i=new Te({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var pm=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function gm(i,t){let e=i?t?16:24:36,n=new Cn(1,1,e,pm.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);pm.forEach(([a,c,A,l],u)=>{for(let f=0;f<=e;f++){let h=2*f/e-1,d=Math.PI*h*(.41+.59*h*h),m=-Math.sin(d)*c,p=Math.cos(d),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),C=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),E=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),x=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(u*(e+1)+f,m,a,l-A*p-Math.max(0,p)*(g+C+E+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function mm(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Ht(e,1)),i.setAttribute("bib",new Tn(new Float32Array(160),1));let s=new Be({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var uA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],hA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function Im(i,t,e){let n=new Lt;return n.setAttribute("position",new gt(i,3)),n.setAttribute("color",new gt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function Cm(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let c=0;c<uA.length;c++){let[A,l,u,f]=uA[c],h=hA[c],d=a===0?0:h,m=a===6?0:h;for(let p=-1;p<=r+1;p++){let g=p<0||p>r,C=Math.min(1,Math.max(0,p/r)),E=(a+d+C*(1-d-m))/7,x=(E-.5)*Math.PI,_=g?.013:p===0||p===r?.002:0,y=t.length/3;t.push(Math.sin(x)*(l-_),u+Math.cos(x)*(f-_),A-(g&&c>=5?.009:0));let I=g?.024:c===8?.18:p===0||p===r?.76:1;if(e.push(I,I,I),s.push(E,c/8),c&&p>=0){let M=y-r-3;n.push(M-1,y-1,y,M-1,y,M)}}}let o=Im(t,e,n);return o.setAttribute("uv",new gt(s,2)),o}function xm(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let l of e){let[u,f,h,d]=uA[l];for(let m=0;m<=t;m++){let p=m/t,g=Math.PI*(p-.5),C=n.length/3;n.push(f*Math.sin(g),h+d*Math.cos(g),u),o.push(p,l/8);let E=m===0||m===t?.38:1;s.push(E,E,E),l&&m&&r.push(C-t-2,C-1,C,C-t-2,C,C-t-1)}}let a=n.length/3;for(let l=0;l<e.length;l++){let[u,f,h]=uA[e[l]];for(let m of[-1,1])n.push(m*f,h,u),o.push(0,0),s.push(.025,.025,.025);let d=a+2*l;l&&r.push(d-2,d-1,d,d,d-1,d+1)}let c=(e.length-1)*(t+1);for(let l=1;l<t;l++)r.push(0,l,l+1,c,c+l+1,c+l);let A=Im(n,s,r);return A.setAttribute("uv",new gt(o,2)),A}function _m(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,c=Math.abs(a-3.5),A=o*8,l=Math.floor(A),u=hA[l]+(A-l)*(hA[l+1]-hA[l]),f=Math.abs(a-Math.round(a)),h=a>.5&&a<6.5&&f<u,d=1,m=0,p=0;(c>2.55&&o>.22+.17*(c-2.55)||c<.44&&o>.47+c*.32||c>1.6&&o>.68&&o<.76)&&(d=0,m=1),(c>2.55&&c<2.72&&o>.33&&o<.71||c<.41&&o>.73&&o<.76)&&(d=0,m=0,p=1);let g=h?.017:f<u+.048&&c<3?.54:1,C=4*(n*256+s);t[C]=Math.round(d*g*255),t[C+1]=Math.round(m*g*255),t[C+2]=Math.round(p*g*255),t[C+3]=255}let e=new Qe(t,256,256);return e.generateMipmaps=!0,e.minFilter=Ne,e.magFilter=ae,e.needsUpdate=!0,e}function Ou(i,t,e,n){i.setAttribute("trim",new Tn(new Float32Array(480),3).setUsage(We));let s={vertexColors:!0,map:t,side:e?ne:Rn},r=e&&!n?new qs({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Be({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function Em(i,t,e){i.leftGlove=Pu(-1,e),i.rightGlove=Pu(1,e),t.leftGlove=t.rightGlove=dm();let n=e?8:16,s=1579814,r=790297,o=4408404,a=12813145,c=new Be({vertexColors:!0,shininess:20,specular:2236970}),A=[];function l(p,g){let C=new xt(g),E=new Float32Array(p.attributes.position.count*3);for(let x=0;x<E.length;x+=3)C.toArray(E,x);p.setAttribute("color",new Ht(E,3)),A.push(p)}function u(p,g=c){i[p]=ts(A),t[p]=p==="head"||p==="packHead"?mm(i[p],A):g;for(let C of A)C.dispose();A.length=0}function f(p,g,C,E,x,_,y,I=0){l(new cn(1,n,Math.max(5,n/2)).scale(x,_,y).rotateX(I).translate(g,C,E),p)}function h(p,g,C){l(new oi(new Vn(g.map(E=>new L(...E))),e?4:9,C,e?3:5),p)}function d(p,g){l(gm(p,e),g);let C=p?10:22,E=[.033,.026,.014,.005,-.017,-.024],x=new Cn(1,1,C,E.length-1),_=[];for(let[y,I]of E.entries())for(let M=0;M<=C;M++){let B=2.82*(M/C-.5),v=Math.abs(Math.sin(B)),w=y>2?.016*Math.pow(v,4)+.014*Math.max(0,1-v*5):0;x.attributes.position.setXYZ(y*(C+1)+M,-.096*Math.sin(B),I+w,-.007-.116*Math.cos(B)+.05*I+4.8*I*I),_.push(0,y===0||y===E.length-1?0:1,0)}x.computeVertexNormals(),x.setAttribute("color",new gt(_,3)),x.userData.region=2,A.push(x)}d(!1,a),f(4139299,0,.015,.035,.092,.091,.085);for(let p of[-1,1]){let g=p*.087;f(a,g,-.021,.018,.016,.03,.019,-.2),h(s,[[g,.07,-.039],[g,-.022,-.009],[g*.77,-.071,.016],[g*.9,.069,.068]],.005),h(r,[[g*.77,-.071,.016],[g*.61,-.095,-.012],[g*.15,-.113,-.021]],.005),h(s,[[g,.019,-.065],[g*1.09,.019,-.026],[g*1.03,.005,.038]],.005)}f(r,0,.064,.012,.105,.086,.137,.18),f(s,0,.004,.115,.035,.015,.012),f(o,0,.004,.126,.015,.012,.005),u("head");{let p=(g,C,E,x,_,y,I)=>l(new cn(1,e?6:8,e?4:5).scale(x,_,y).translate(g,C,E),I);d(!0,16777215),p(0,.006,.043,.09,.088,.077,4730935),p(0,.065,.015,.104,.083,.135,2368821),p(0,.005,.123,.03,.014,.009,6711420);for(let g of[-1,1]){let C=.087*g;p(C,-.024,.013,.013,.027,.018,15128008),A.at(-1).userData.region=3;for(let[E,x]of[[new L(C,.05,-.05),new L(C*.88,-.081,.005)],[new L(C*.88,-.081,.005),new L(C,.05,.075)]]){let _=new an(.005,.005,E.distanceTo(x),4,1,!0);_.applyQuaternion(new ye().setFromUnitVectors(new L(0,1,0),x.clone().sub(E).normalize())),l(_.translate(...E.lerp(x,.5).toArray()),2434097)}}u("packHead")}i.helmet=xm(e),i.shell=Cm(e);let m=_m();t.helmet=Ou(i.helmet,m,!1,e),t.shell=Ou(i.shell,m,!0,e),i.shoe=Nu(e),t.shoe=Uu()}function ym(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],c=[],A=e?14:28;for(let d=0;d<r.length;d++){let[m,p,g,C]=r[d];for(let E=0;E<=A;E++){let x=E/A,_=(x-.5)*Math.PI*2,y=Math.sin(_),I=Math.cos(_),M=.014*Math.exp(-y*y*35)*Math.max(0,I),B=o.length/3;o.push(y*p,m,C+g*I-M),a.push(x,(m+.108)/.232),d&&E&&c.push(B-A-2,B-A-1,B-1,B-1,B-A-1,B)}}let l=new Lt;l.setAttribute("position",new gt(o,3)),l.setAttribute("uv",new gt(a,2)),l.setIndex(c),l.computeVertexNormals();let u=document.createElement("canvas"),f=e?256:512;u.width=4*f,u.height=6*f/4;let h=u.getContext("2d");n.forEach(([d,m,p],g)=>{h.save(),h.translate(g%4*f,Math.floor(g/4)*f/4),h.scale(f/1024,f/1024),h.beginPath(),h.rect(0,0,1024,256),h.clip(),h.fillStyle="#242739",h.fillRect(0,0,1024,256);for(let E of[-1,1]){h.beginPath(),h.moveTo(512+E*62,256),h.bezierCurveTo(512+E*145,164,512+E*87,70,512+E*78,0),h.lineTo(512+E*222,0),h.lineTo(512+E*230,256),h.closePath(),h.fillStyle="#32374c",h.fill(),h.strokeStyle="#151928",h.lineWidth=6,h.stroke(),h.lineWidth=1,h.strokeStyle="#53576a",h.stroke();let x=512+E*124;h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(x-21,112,42,8),h.fillStyle="#dae2e7",h.fillRect(x-13,125,26,4),h.beginPath(),h.moveTo(512+E*165,0),h.quadraticCurveTo(512+E*213,98,512+E*178,250),h.lineWidth=9,h.strokeStyle="#"+p.toString(16).padStart(6,"0"),h.stroke();let _=h.createRadialGradient(512+E*59,130,4,512+E*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),h.fillStyle=_,h.fillRect(300,0,424,256)}h.strokeStyle="#121626",h.lineWidth=3,h.beginPath(),h.moveTo(512,136),h.lineTo(512,256),h.stroke(),h.textAlign="center",h.fillStyle="#efeff4",h.font="italic 900 36px Arial",h.fillText(d,512,109,158),h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(470,115,84,4);let C=h.createLinearGradient(0,0,0,256);C.addColorStop(0,"#0a0f27bd"),C.addColorStop(.32,"#00000000"),C.addColorStop(.63,"#00000000"),C.addColorStop(.93,"#070916bc"),h.fillStyle=C,h.fillRect(0,0,1024,256),h.restore()}),t.bibPanel=s(l,new Be({shininess:13,specular:1513504}),u,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=l}function Mm(i,t,e=!1){i.packShoe=Nu(e,!0),t.packShoe=Uu()}var pr=Math.PI*2,Qo=.0127,Ga=.057,Gu=50,Bm=23,Sm=Gu/Bm,ku=i=>.039+yo.indexOf(i)*.00348,zu=i=>i===50?Ga:.048;function wm({front:i,rear:t}){let e=zu(i),n=ku(t),s=[{x:e,y:.32,z:.03,r:i*Qo/pr},{x:n,y:.344,z:.51,r:t*Qo/pr},{x:n,y:0,z:.504,r:-11*Qo/pr},{x:n,y:0,z:0,r:12*Qo/pr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let c=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(c),s[3].z=s[2].z+.095*Math.sin(c),bm(!0,s).at(-1).distance<120*Qo?r=c:o=c}return s}var fA=wm({front:Gu,rear:Bm}),Hu=Ss.map(wm);function bm(i,t=fA){let e=t.map(({y:r,z:o,r:a},c)=>{let A=t[(c+1)%t.length],l=A.y-r,u=A.z-o;return Math.atan2(u,l)-Math.acos((a-A.r)/Math.hypot(l,u))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:c}=t[r],A=e[(r+3)%4],l=Math.sign(c),u=l*((l*(e[r]-A)+pr)%pr),f=t[r].x??Ga,h=Math.ceil(Math.abs(u)*(i?4:8));for(let d=0;d<=h;d++){let m=A+u*d/h,p=Math.cos(m),g=Math.sin(m),C=o+p*c,E=a+g*c;d?s+=Math.abs(u*c)/h:r&&(s+=Math.hypot(C-n.at(-1).y,E-n.at(-1).z,f-n.at(-1).x)),n.push({x:f,y:C,z:E,ny:p,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function VM(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Qe(i,64,16);return t.colorSpace=ge,t.wrapS=ke,t.magFilter=ae,t.minFilter=Ne,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Tm(i,t,e){i.driveChain=vm(e,fA);let n=Hu.map(s=>vm(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new Be({map:VM(),shininess:42,specular:3685698})}function vm(i,t){let e=bm(i,t),n=e.at(-1).distance,s=Math.round(n/(Qo*2)),r=[],o=[],a=[],c=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:u,y:f,z:h,ny:d,nz:m,distance:p}of e)for(let g=0;g<4;g++){let C=A[g],E=A[(g+1)%4],x=(C[0]+E[0])*.5,_=(C[1]+E[1])*.5,y=r.length/3;for(let[I,M]of[C,E])r.push(u+I*.0031,f+d*M*.0042,h+m*M*.0042),o.push(x,_*d,_*m),a.push(p*s/n,M*.5+.5);y>=8&&c.push(y-8,y-7,y,y,y-7,y+1)}let l=new Lt;return l.setAttribute("position",new gt(r,3)),l.setAttribute("normal",new gt(o,3)),l.setAttribute("uv",new gt(a,2)),l.setIndex(c),l}function Rm(i){let t=i*Gu/(2*pr);return t-Math.floor(t)}function Dm(i,t,e){let n=L,s=Math.PI,r=2*s,o=1382691,a=3290691,c=1053207,A=15987695,l=9804450,u=16763909,f=[],h=!1,d=[],m=e?6:12,p=e?24:48,g=e?new Be({vertexColors:!0,shininess:50}):new qs({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Be({vertexColors:!0,shininess:21,specular:3684410});function E(P,z){let X=new Float32Array(3*P.attributes.position.count),q=new xt(z);for(let nt=0;nt<X.length;nt+=3)q.toArray(X,nt);P.setAttribute("color",new Ht(X,3)),P.userData.teamPaint=z===u,(h?f:d).push(P)}function x(P,z=C,X=d){let q=X;if(i[P]=ts(q),P==="carbonFork"||P==="carbonFrame"||P==="carbonWheel"){let nt=new Uint8Array(i[P].attributes.position.count),dt=0;for(let ot of q){let It=dt+ot.attributes.position.count;ot.userData.teamPaint&&nt.fill(1,dt,It),dt=It}i[P].setAttribute("teamPaint",new Ht(nt,1))}t[P]=z;for(let nt of q)nt.dispose();q.length=0}function _(P,z,X,q,nt=X,dt=m,ot=!1){let It=new n(...P),Dt=new n(...z).sub(It),vt=It.clone().addScaledVector(Dt,.5),wt=new an(nt,X,Dt.length(),dt,1,!ot);wt.applyQuaternion(new ye().setFromUnitVectors(new n(0,1,0),Dt.normalize())),E(wt.translate(...vt.toArray()),q)}function y(P,z,X,q,nt=p){_([P-X/2,0,0],[P+X/2,0,0],z,q,z,nt,!0)}function I(P,z,X,q=10){let nt=new Vn(P.map(dt=>new n(...dt)));E(new oi(nt,e?Math.ceil(q*.65):q,z,m),X)}function M(P,z,X,q,nt,dt,ot,It=0){E(new cn(1,m+2,e?5:8).scale(q,nt,dt).rotateX(It).translate(P,z,X),ot)}let B=[0,.32,.03],v=[0,.795,.147],w=[0,.712,-.442],b=[0,.868,-.395];_(B,v,.035,u,.022),_(v,[0,.93+.046,.185],.017,o,.014),_(B,w,.039,u,.031),_(w,b,.03,o,.024),_(v,b,.019,o,.025),h=!0,_(b,[0,.91,-.382],.018,a),_([0,.91,-.382],[0,.93,-.528],.021,a,.016),_([-.185,.93,-.528],[.185,.93,-.528],.015,a),h=!1,_([-.065,.32,.03],[.065,.32,.03],.036,o,.036,m,!0);for(let P of[-1,1]){let z=[P*.074,.344,.51],X=[P*.045,.344,-.51],q=P*.207;_(z,[P*.019,.728,.132],.009,u,.014),_(z,[P*.039,.32,.03],.01,o,.019),h=!0,_(X,[P*.02,.712,-.442],.012,u,.021),h=!1,_([P*.019,.728,.132],v,.014,u,.017),_([P*.055,.344,.51],[P*.074,.344,.51],.015,l,.011,m,!0),h=!0,I([[P*.164,.93,-.528],[q,.93,-.557],[q,.914,-.607],[q,.84,-.612],[q,.789,-.535],[q,.785,-.438]],.015,c,15),_([q,.898,-.59],[q,.96,-.617],.021,a,.014),M(q,.952,-.613,.017,.016,.018,c),M(q,.917,-.602,.021,.023,.031,a,.3),_([q,.785,-.442],[q,.785,-.436],.015,a,.015,m,!0),_([q,.916,-.618],[q,.812,-.637],.009,l,.005),e||(I([[q,.923,-.56],[P*.149,.86,-.54],[P*.072,.829,-.34],[0,.755,-.415]],.002,c),h=!1,_([P*.023,.93+.046,.264],[P*.022,.944+.046,.106],.004,l)),h=!1}M(0,.95+.046,.208,.082,.021,.112,o,-.035),M(0,.945+.046,.113,.034,.017,.089,c),M(0,.949+.046,.278,.06,.008,.029,u);for(let[,P,z,X]of Pa){let q=Math.cos(X),nt=Math.sin(X),dt=Math.sign(X),ot=(Dt,vt,wt=0)=>[wt,P+Dt*q-dt*vt*nt,z+Dt*nt+dt*vt*q],It=(Dt,vt,wt=.004,Ct=a)=>_(Dt,vt,wt,Ct,wt,e?4:6);It(ot(-.135,.044),ot(.005,.044),.006),It(ot(-.136,.044),ot(-.136,-.012));for(let Dt of[-.105,-.041])It(ot(Dt,.04),ot(Dt,.068),.006,l);for(let Dt of[-1,1]){let vt=ot(-.116,0,Dt*.041),wt=ot(-.012,0,Dt*.041);It(ot(-.127,.044),vt),It(vt,wt),It(wt,ot(.002,.044))}}let R=[.085,.302,.535];_([.078,.344,.51],R,.009,a,.013),_([.076,.344,.51],[.087,.344,.51],.011,l,.011,m,!0);for(let[P,z,X]of[[-.51,.18,-.04],[.51,-.79,-.066]]){h=P<0;let q=.344+.072*Math.cos(z),nt=P+.072*Math.sin(z),dt=(X-.034)/2;E(new Mn(.028+Math.abs(X+.034),.026,.053).rotateX(z).translate(dt,q,nt),o),e||E(new Mn(.004,.012,.032).rotateX(z).translate(X-.014,q,nt),l)}h=!1;let D=d.reduce((P,z)=>P+z.attributes.position.count,0);function N(P){let z=P[2].x??.057,X=[z+.016,P[2].y,P[2].z];for(let q of[-.011,.011])_([R[0],R[1],R[2]+q],[X[0],X[1],X[2]+q],.007,o);_([z+.008,P[2].y,P[2].z],X,.014,a,.017,m,!0);for(let q of[-1,1]){let nt=z+q*.007;_([nt,P[2].y,P[2].z],[nt,P[3].y,P[3].z],.006,a,.005)}for(let{y:q,z:nt,r:dt}of P.slice(2)){let ot=Math.abs(dt)-.003;_([z-.002,q,nt],[z+.002,q,nt],ot,c,ot,e?10:18,!0),_([z-.009,q,nt],[z+.009,q,nt],.007,l,.007,m,!0),_([z+.009,q,nt],[z+.011,q,nt],.004,c,.004,6,!0)}}N(fA),x("carbonFrame",g);let U=i.carbonFrame,F=["position","normal"],V=F.map(P=>U.attributes[P].array.slice(D*3)),O=Hu.map(P=>{N(P);let z=ts(d);for(let q of d)q.dispose();d.length=0;let X=F.map(q=>z.attributes[q].array);return z.dispose(),X}),K;U.userData.setGear=P=>{if(K===P)return;K=P;let z=O[P]??V;for(let X=0;X<F.length;X++){let q=U.attributes[F[X]];q.array.set(z[X],D*3),q.clearUpdateRanges(),q.addUpdateRange(D*3,z[X].length),q.needsUpdate=!0}},Tm(i,t,e),Gp(i,t,D,O,V),x("carbonFork",t.rivalFrame,f);let J=P=>[0,P,0];_(J(-.134),J(.035),.037,A,.038,m,!0),_(J(-.102),J(-.045),.039,o),_(J(.014),J(.036),.039,u),_(J(.035),J(.067),.038,A,.029),_(J(.067),J(.085),.029,o,.016,m,!0),_(J(.085),J(.105),.009,u,.01,m,!0),x("bidon"),E(new Kn(.329,.015,e?5:8,p).rotateY(s/2),c);let $=new ms([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([P,z])=>new St(P,z)),p).rotateZ(s/2);E($,a),y(0,.015,.085,l,m);for(let P of[-1,1]){let q=function(nt,dt){if(P>0){let ot=nt.index.array;for(let It=0;It<ot.length;It+=3)[ot[It],ot[It+1]]=[ot[It+1],ot[It]];nt.computeVertexNormals()}E(nt,dt)},z=-.034+P*9e-4,X=(nt,dt,ot,It=0,Dt=r)=>new xi(nt,dt,ot,1,It,Dt).rotateY(-s/2).translate(z,0,0);q(X(.063,.08,e?18:36),11383477),q(X(.013,.027,e?12:24),a);for(let nt=0;nt<6;nt++){let dt=r*nt/6;q(X(.026,.064,3,dt,.17),5856868)}}for(let P=0;P<3;P++)for(let z of[-1,1]){let X=r*P/3;E(new xi(.296,.307,e?4:8,1,X,.39).rotateY(z*s/2).translate(z*.012,0,0),A),E(new xi(.296,.307,3,1,X+.42,.105).rotateY(z*s/2).translate(z*.012,0,0),u)}let it=d[0].index.count;x("carbonWheel",Da(C)),i.carbonWheel.userData.shadowIndices=it;for(let[P,z]of yo.entries())y(ku(z),z*.0127/r-.0016,.0016,P%2?l:7830918,e?10:20);y(.056,.016,.038,o,m);for(let P=0;P<5;P++){let z=r*P/5;_([.074,.013*Math.cos(z),.013*Math.sin(z)],[.076,.013*Math.cos(z),.013*Math.sin(z)],.003,l,.003,5,!0)}x("cassette");function H(P,z,X,q){for(let nt of[-1,1])E(new xi(P,z,p).rotateY(nt*s/2).translate(X+nt*.002,0,0),q);_([X-.002,0,0],[X+.002,0,0],z,q,z,p)}H(.073,.096,Ga,c),H(.096,.1,Ga,l),H(.056,.067,zu(34),a),y(.06,.037,.022,a,m);for(let P=0;P<5;P++){let z=r*P/5,X=(q,nt)=>[q,nt*Math.cos(z),nt*Math.sin(z)];_(X(.063,.025),X(.06,.081),.014,a,.009),_(X(.051,.078),X(.07,.078),.004,l,.004,6,!0)}for(let P of[-1,1])_([P*.077,0,0],[P*.078,P*.169,0],.018,o,.012),_([P*.078,P*.169,0],[P*.114,P*.169,0],.007,l);x("crankset")}function Qm(i,t,e){let n=new L(0,1,0),s=16777215,r=2106411,o=8949396,a=1315606,c=new Be({vertexColors:!0,shininess:39,specular:5133148}),A=[],l=[],u=!1;function f(I,M){let B=new Float32Array(3*I.attributes.position.count),v=new xt(M);for(let w=0;w<B.length;w+=3)v.toArray(B,w);I.setAttribute("color",new Ht(B,3)),I.userData.teamPaint=M===s,(u?l:A).push(I)}function h(I,M,B,v,w=B,b=e?4:6){let R=new L(...I),D=new L(...M),N=new an(w,B,R.distanceTo(D),b,1,!0),U=R.clone().lerp(D,.5);N.applyQuaternion(new ye().setFromUnitVectors(n,D.sub(R).normalize())),N.translate(...U.toArray()),f(N,v)}function d(I,M,B=A){let v=B;if(i[I]=ts(v),t[I]=c,M){let w=new Uint8Array(i[I].attributes.position.count),b=0;for(let R of v){let D=b+R.attributes.position.count;R.userData.teamPaint&&w.fill(1,b,D),b=D}i[I].setAttribute("teamPaint",new Ht(w,1)),t[I]=Da(M)}for(let w of v)w.dispose();v.length=0}let m=[0,.32,.03],p=[0,.79,.15],g=[0,.86,-.39],C=[0,.945,-.533];for(let I of[-1,1]){let M=[I*.062,.344,.51],B=[I*.046,.344,-.51];if(h(M,p,.009,s,.015),h(M,m,.012,r,.023),u=!0,h(B,g,.011,s,.024),h(C,[I*.208,.945,-.533],.017,a),!e){let v=I*.208,w=new Vn([new L(v,.945,-.533),new L(v,.922,-.603),new L(v,.85,-.613),new L(v,.795,-.54),new L(v,.79,-.435)]);f(new oi(w,7,.015,4),a),h([v,.911,-.599],[v,.962,-.62],.022,r,.014,5),h([v,.923,-.617],[v,.825,-.641],.008,o,.004,4)}u=!1}h(m,p,.033,s,.024),h(p,[0,.93+.046,.19],.018,r),h(p,g,.02,r,.026),u=!0,h(g,C,.018,r),u=!1,d("raceFork",c,l),f(new cn(1,8,4).scale(.085,.026,.14).translate(0,.947+.046,.16),a),e||(h([.053,.344,.51],[.075,.344,.51],.063,o,.029,14),h([.063,.32,.03],[.078,.32,.03],.097,r,.097,20),h([.072,.416,.03],[.064,.399,.51],.004,o),h([.072,.224,.03],[.064,.234,.5],.004,o),h([.064,.234,.5],[.064,.344,.51],.014,r)),h(m,g,.039,s,.029),h([0,.666,-.176],[0,.674,-.182],.018,s),d("frameset",c);let E=[0,.344,.51],x=[0,.344,-.51];for(let[I,M,B,v=r]of[[E,p,.014,s],[E,m,.014],[p,g,.023],[p,m,.025,s],[m,g,.031,s],[p,[0,.95+.046,.19],.02],[g,x,.019,s],[g,C,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])h(I,M,B,v,B,3);d("bunchFrame",new Te({vertexColors:!0}));let _=e?16:28;f(new Kn(.327,.017,e?4:6,_).rotateY(Math.PI/2),a);let y=A[0].index.count;if(!e)for(let I of[-1,1]){h([I*.008,0,0],[I*.013,0,0],.278,3356483,.316,_);let M=A.at(-1),B=M.index.array;for(let v=0;v<B.length;v+=3){let w=B[v];B[v]=B[v+1],B[v+1]=w}M.computeVertexNormals()}h([-.05,0,0],[.05,0,0],.017,o),d("raceWheel"),i.raceWheel.userData.shadowIndices=y,i.distantWheel=new Kn(.316,.028,3,12).rotateY(Math.PI/2),i.distantBall=new cn(1,6,4)}function dA(i,t,e,n){return new Fe({side:Rn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:qe},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":G0)+`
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
  }`,fragmentShader:cA+(e?rA:"")+aA+(e?Jl+Xl:"")+`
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
  }`})}var es=256,ci=512,Fm=4,KM=48;function Lm(){let i={value:null},t={value:0},e,n,s,r,o,a,c,A,l,u,f=!1;function h(g,C,E){A.min.x=Math.min(A.min.x,C),A.max.x=Math.max(A.max.x,E),A.min.y=Math.min(A.min.y,g),A.max.y=Math.max(A.max.y,g+1)}function d(g){if(!e)return;let C=i.value;if(f)C.needsUpdate=!0,g.initTexture(C),f=!1;else if(!A.isEmpty())g.copyTextureToTexture(c,C,A,A.min);else return;A.makeEmpty()}function m(){r=new Uint8Array(es*ci),o=new Float64Array(176),a=new Float32Array(176),l=new Uint16Array(ci),u=new Uint16Array(ci),A=new ga,c=new Qe(r,es,ci,ze);let g=new Qe(r,es,ci,ze);g.wrapT=ke,g.magFilter=g.minFilter=ae,i.value=g}function p(g){if(g.weather!==2){e=null;return}r||m();let C=Math.floor((g.p.s-KM)*Fm),E=e!==g||g.time<n||C<s||C>=s+ci;if(!(!E&&g.time===n&&C===s)){if(E)f=!0,r.fill(0),l.fill(es),u.fill(0),o.fill(NaN);else for(let x=s;x<C;x++){let _=x&ci-1,y=l[_],I=u[_];if(y>=I)continue;let M=_*es;r.fill(0,M+y,M+I),h(_,y,I),l[_]=es,u[_]=0}s=C,t.value=g.p.s,e=g,n=g.time;for(let x of g.group){let _=x.id;if(x.s<t.value-50||x.s>t.value+84){o[_]=NaN;continue}let y=Math.max(-.26,Math.min(.26,Math.atan2(x.crossSpeed||0,Math.max(3,x.v)))),I=(x.s-.51*Math.cos(y))*Fm-.5,M=(x.x-.51*Math.sin(y))*32+es/2-.5,B=o[_],v=a[_];if(o[_]=I,a[_]=M,!(I>B)||B>=C+ci||I<C||I-B>ci)continue;let w=Math.min(Math.floor(I),C+ci-1);for(let b=Math.max(C,Math.floor(B)+1);b<=w;b++){let R=v+(M-v)*((b-B)/(I-B)),D=b&ci-1,N=D*es,U=Math.max(0,Math.ceil(R-1.6)),F=Math.min(es,Math.floor(R+1.6)+1);if(!(U>=F)){for(let V=U;V<F;V++){let O=(V-R)/1.6,K=N+V;r[K]=Math.min(255,r[K]+Math.round((1-O*O)*137))}l[D]=Math.min(l[D],U),u[D]=Math.max(u[D],F),h(D,U,F)}}}}}return{texture:i,focus:t,update:p,flush:d}}import{direction as YM}from"./race.js";var Jn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],WM=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],Nm=Jn.map((i,t)=>YM(i)+WM[t]*Math.PI/180),Pm=Jn.at(-1);function Om(i){return i<0||i>=Pm}function Um(i){if(Om(i))return-1;let t=0;for(;Jn[t+1]<=i;)t++;return t}function qM(i){let t=new Map;function e(n){for(let[s,r]of t)n>=0&&s>=n&&s<n+3||(r.controller.abort(),r.texture&&Ua(r.texture),t.delete(s));if(!(n<0)){for(let s=n;s<Math.min(n+3,Jn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=i(Jn[s],r.controller.signal).then(o=>{t.get(s)!==r?Ua(o):r.texture=o}).catch(()=>{})}return t.get(n)?.ready}}return{move:e,get:n=>t.get(n)?.texture,count:()=>t.size}}function Gm(i,t,e){let n=qM(async(l,u)=>{let f=await iA("d618/"+l+".webp",t,u,1280,736),h=new Ke(f);return h.flipY=!1,h.generateMipmaps=!1,h.minFilter=ae,h.needsUpdate=!0,h}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new St},travel:{value:new St}},r=new Wt(new cn(450,32,18),new Fe({side:je,uniforms:s,depthWrite:!1,depthTest:!1,blending:io,blendSrc:Ia,blendDst:Ca,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new zn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let c=Um(e);a.hidden=!0,r.visible=!1;let A=(l,u,f=!1)=>{if(c<0&&Om(l))return!1;(c<0||l<Jn[c]||l>=Jn[c+1])&&(c=Um(l),n.move(c));let h=n.get(c),d=n.get(c+1),m=!f&&c>=0&&!!(h||d);if(m!==r.visible&&(r.visible=m,a.hidden=!m),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(u.position),r.updateMatrixWorld();let p=(l-Jn[c])/(Jn[c+1]-Jn[c]),g=h&&d?en.smoothstep(p,.28,.72):0,C=!h||g===1,E=C?c+1:c;return s.first.value=C?d:h,s.second.value=d||null,s.blend.value=C?0:g,s.axis.value.set(Nm[E],Nm[c+1]),s.travel.value.set(l-Jn[E],l-Jn[c+1]),s.alpha.value=1-en.smoothstep(l,817,Pm),l<817};return A.ready=n.move(c),A}var pA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var gr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},GT=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function km(i){return new TextDecoder().decode(i)}function zm(i){let t=new Uint8Array(i.buffer,i.byteOffset,Bn.length);if(t[0]!==Bn[0]||t[1]!==Bn[1]||t[2]!==Bn[2]||t[3]!==Bn[3]||t[4]!==Bn[4]||t[5]!==Bn[5]||t[6]!==Bn[6]||t[7]!==Bn[7]||t[8]!==Bn[8]||t[9]!==Bn[9]||t[10]!==Bn[10]||t[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new gr(i,Bn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),A=s._nextUint64(),l=s._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new gr(i,Bn.length+n,u,!0);for(let J=0,$=Math.max(e.levelCount,1);J<$;J++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let h=new gr(i,r,o,!0);h._skip(4);let d=h._nextUint16(),m=h._nextUint16(),p=h._nextUint16(),g=h._nextUint16(),C={vendorId:d,descriptorType:m,versionNumber:p,colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},E=(g/4-6)/4;for(let J=0;J<E;J++){let $={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&$.channelType?($.sampleLower=h._nextInt32(),$.sampleUpper=h._nextInt32()):($.sampleLower=h._nextUint32(),$.sampleUpper=h._nextUint32()),C.samples[J]=$}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new gr(i,a,c,!0);for(;x._offset<c;){let J=x._nextUint32(),$=x._scan(J),it=km($);if(e.keyValue[it]=x._nextUint8Array(J-$.byteLength-1),it.match(/^ktx/i)){let H=km(e.keyValue[it]);e.keyValue[it]=H.substring(0,H.lastIndexOf("\0"))}x._skip(J%4?4-J%4:0)}if(l<=0)return e;let _=new gr(i,A,l,!0),y=_._nextUint16(),I=_._nextUint16(),M=_._nextUint32(),B=_._nextUint32(),v=_._nextUint32(),w=_._nextUint32(),b=[];for(let J=0,$=Math.max(e.levelCount,1);J<$;J++)b.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let R=A+_._offset,D=R+M,N=D+B,U=N+v,F=new Uint8Array(i.buffer,i.byteOffset+R,M),V=new Uint8Array(i.buffer,i.byteOffset+D,B),O=new Uint8Array(i.buffer,i.byteOffset+N,v),K=new Uint8Array(i.buffer,i.byteOffset+U,w);return e.globalData={endpointCount:y,selectorCount:I,imageDescs:b,endpointsData:F,selectorsData:V,tablesData:O,extendedData:K},e}var ka,Ue,Fo,wi,Vu={env:{emscripten_notify_memory_growth:i=>{Fo=new Uint8Array(Ue.exports.memory.buffer),wi=new DataView(Fo.buffer)}}},Vm=class{init(){return ka||(typeof fetch<"u"?ka=fetch(`data:application/wasm;base64,${Hm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Vu)).then(this._init):ka=WebAssembly.instantiate(Buffer.from(Hm,"base64"),Vu).then(this._init),ka)}_init(i){Ue=i.instance,Vu.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Ue)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Ue.exports.malloc(e);if(Fo.set(i,n),t===0&&(t=Number(Ue.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Ue.exports.free(n);let a=[];for(let u of this.decodeStreaming([i]))a.push(u);if(a.length===1)return a[0];let c=a.reduce((u,f)=>u+f.byteLength,0),A=new Uint8Array(c),l=0;for(let u of a)A.set(u,l),l+=u.byteLength;return A}let s=Ue.exports.malloc(t),r=Ue.exports.ZSTD_decompress(s,t,n,e),o=Fo.slice(s,s+r);return Ue.exports.free(n),Ue.exports.free(s),o}*decodeStreaming(i){if(!Ue)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Ue.exports.ZSTD_DStreamInSize(),e=Ue.exports.malloc(t),n=Ue.exports.ZSTD_DStreamOutSize(),s=Ue.exports.malloc(n),r=Ue.exports.ZSTD_createDCtx(),o=4,a=4,c=Ue.exports.malloc(12),A=Ue.exports.malloc(12),l=0;for(let u of i){let f=Ue.exports.malloc(u.byteLength);for(Fo.set(u,f),wi.setInt32(c,f,!0),wi.setInt32(c+o,u.byteLength,!0),wi.setInt32(c+o+a,0,!0);wi.getUint32(c+o+a,!0)<wi.getUint32(c+o,!0);){wi.setInt32(A,s,!0),wi.setInt32(A+o,n,!0),wi.setInt32(A+o+a,0,!0),l=Ue.exports.ZSTD_decompressStream(r,A,c);let h=wi.getUint32(A+o+a,!0);yield Fo.slice(s,s+h)}Ue.exports.free(f)}if(Ue.exports.ZSTD_freeDCtx(r),Ue.exports.free(e),Ue.exports.free(s),Ue.exports.free(c),Ue.exports.free(A),l!==0)throw new Error("Incomplete stream, more data expected.")}},Hm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var Km="display-p3",Ym="display-p3-linear";var KT={...pe.spaces[ge],outputColorSpaceConfig:{drawingBufferColorSpace:ge,toneMappingMode:"extended"}};var ev=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),nv=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Ku=new WeakMap,Yu=0,Wu,ns=class i extends Ki{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new pA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Js(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Js(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(nv),s=e.loadAsync(ev)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),l=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:l},[l]),A})}),Yu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Yu++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Js(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Ku.has(t))return Ku.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:c,type:A,dfdFlags:l}}=t;if(n==="error")return Promise.reject(s);let u;if(e.faceCount===6)u=new Zr(r,c,A);else{let f=r[0].mipmaps;u=e.layerCount>1?new na(f,o,a,e.layerCount,c,A):new gs(f,o,a,c,A)}return u.minFilter=r[0].mipmaps.length===1?ae:Ne,u.magFilter=ae,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=NI(e),u.premultiplyAlpha=!!(l&1),u}async _createTexture(t,e={}){let n=zm(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return rv(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return Ku.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Yu--}};ns.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ns.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ns.EngineFormat={RGBAFormat:tn,RGBA_ASTC_4x4_Format:Xi,RGB_BPTC_UNSIGNED_Format:uo,RGBA_BPTC_Format:vs,RGBA_ETC2_EAC_Format:or,RGBA_PVRTC_4BPPV1_Format:ys,RGBA_S3TC_DXT5_Format:Ji,RGB_ETC1_Format:co,RGB_ETC2_Format:rr,RGB_PVRTC_4BPPV1_Format:ao,RGBA_S3TC_DXT1_Format:qi};ns.EngineType={UnsignedByteType:jt,HalfFloatType:$e,FloatType:Ye};ns.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:C,height:E,hasAlpha:x,format:_,type:y,dfdFlags:I}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:C,height:E,hasAlpha:x,format:_,type:y,dfdFlags:I}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function a(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=m.getWidth(),E=m.getHeight(),x=m.getLayers()||1,_=m.getLevels(),y=m.getFaces(),I=m.getHasAlpha(),M=m.getDFDFlags(),{transcoderFormat:B,engineFormat:v,engineType:w}=u(g,C,E,I);if(!C||!E||!_)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let b=[],R=[];for(let D=0;D<y;D++){let N=[];for(let U=0;U<_;U++){let F=[],V,O;for(let J=0;J<x;J++){let $=m.getImageLevelInfo(U,J,D);D===0&&U===0&&J===0&&($.origWidth%4!==0||$.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(V=$.origWidth,O=$.origHeight):(V=$.width,O=$.height);let it=new Uint8Array(m.getImageTranscodedSizeInBytes(U,J,0,B)),H=m.transcodeImage(it,U,J,D,B,0,-1,-1);if(w===s.HalfFloatType&&(it=new Uint16Array(it.buffer,it.byteOffset,it.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");F.push(it)}let K=h(F);N.push({data:K,width:V,height:O}),R.push(K.buffer)}b.push({mipmaps:N,width:C,height:E,format:v,type:w})}return p(),{faces:b,buffers:R,width:C,height:E,hasAlpha:I,dfdFlags:M,format:v,type:w}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],l={[o.ETC1S]:A.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[o.UASTC]:A.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:A.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function u(d,m,p,g){let C=l[d];for(let E=0;E<C.length;E++){let x=C[E];if(x.if&&!i[x.if]||!x.basisFormat.includes(d)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(m)&&f(p)))continue;let _=x.transcoderFormat[g?1:0],y=x.engineFormat[g?1:0],I=x.engineType[0];return{transcoderFormat:_,engineFormat:y,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let m=0;for(let C=0;C<d.length;C++){let E=d[C];m+=E.byteLength}let p=new Uint8Array(m),g=0;for(let C=0;C<d.length;C++){let E=d[C];p.set(E,g),g+=E.byteLength}return p}};var iv=new Set([tn,ir,ln,ze]),sv=new Set([91]),qu={109:tn,103:ln,100:ze,97:tn,83:ln,76:ze,91:tn,43:tn,37:tn,22:ln,16:ln,15:ze,9:ze,123:ir,122:ir,152:or,148:rr,153:lo,154:Ao,155:ar,156:ho,1000066e3:Xi,158:Xi,157:Xi,1000066004:Ms,166:Ms,165:Ms,134:qi,133:qi,132:Es,131:Es,138:Ji,137:Ji,140:po,139:fo,142:go,141:cr,146:vs,145:vs,1000054005:ys,1000054001:ys,1000054004:sr,1000054e3:sr},mr={109:Ye,103:Ye,100:Ye,97:$e,83:$e,76:$e,91:Wi,43:jt,37:jt,22:jt,16:jt,15:jt,9:jt,123:ro,122:oo,152:jt,148:jt,153:jt,154:jt,155:jt,156:jt,1000066e3:$e,158:jt,157:jt,1000066004:$e,166:jt,165:jt,134:jt,133:jt,132:jt,131:jt,138:jt,137:jt,140:jt,139:jt,142:jt,141:jt,146:jt,145:jt,1000054005:jt,1000054001:jt,1000054004:jt,1000054e3:jt};async function rv(i){let{vkFormat:t}=i;if(qu[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);mr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(Wu||(Wu=new Promise((o,a)=>{let c=new Vm;c.init().then(()=>o(c),a)})),e=await Wu);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),c=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,l=i.levels[o],u;if(i.supercompressionScheme===0)u=l.levelData;else if(i.supercompressionScheme===2)u=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;mr[t]===Ye?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):mr[t]===$e||mr[t]===Wi?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):mr[t]===ro||mr[t]===oo?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:c,depth:A})}let s=i.levelCount===0||n.length>1,r;if(iv.has(qu[t]))r=i.pixelDepth===0?new Qe(n[0].data,i.pixelWidth,i.pixelHeight):new Kr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?so:be,r.magFilter=be,r.generateMipmaps=i.levelCount===0,r.normalized=sv.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let c=[];for(let A of n){let l=A.data.length/6;c.push({data:A.data.subarray(a*l,(a+1)*l),width:A.width,height:A.height})}o.push({mipmaps:c,width:i.pixelWidth,height:i.pixelHeight})}r=new Zr(o)}else r=new gs(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Ne:ae,r.magFilter=ae}return r.type=mr[t],r.format=qu[t],r.colorSpace=NI(i),r.needsUpdate=!0,r}function NI(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ge:Vs:t.colorPrimaries===10?t.transferFunction===2?Km:Ym:t.colorPrimaries===0?Yn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Yn)}var is=[["VELOCE",16764672,1514022],["SERRA",1662919,6479866],["NORD",16466225,2629691],["OCTANE",16447726,1666214],["AZUR",1029791,1322569],["MAUVE",7681979,16762010],["ROSEL",16138630,5707576],["RIVAGE",2042952,14937589],["SAPIN",2524498,11597209],["MISTRAL",16742692,2764613],["CIME",12774433,1651011],["VAREN",3882883,16301384],["ORBE",6537976,2434390],["CARMIN",10820918,16107908],["LUMEN",16773090,15220274],["OC\xC9AN",32392,13235199],["ALTO",13016306,3613294],["BRUME",3755104,7468238],["VALL\xC9E",11128758,1201741],["HAUTE",16142881,16374903],["\xC9LAN",1187123,16327538],["SOLIS",16756036,9780260]];function UI(i){return i===0?17:i===16?1:i+1}var Ot={};function za(i,t,e,n=0,s=1){let r=new Cn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Ot[t]=e}function Ha(i,t,e,n,s){return i.setAttribute("tile",new Tn(new Float32Array(160),1)),t.map=new dn(e),t.map.colorSpace=ge,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function PI(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Ha(i.sleeve,new Te,x0(is),4,6);t&&(s.map.anisotropy=1),Ot.sleeve=s}function ov(i,t){let e=C0(),n=y0(e),s=t?24:40,r=[],o=[],a=[],c=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];c.forEach(([d,m,p],g)=>{for(let C=0;C<=s;C++){let E=(C/s-.5)*Math.PI*2,x=r.length/3,_=Math.max(0,Math.cos(E)),y=Math.abs(E)<1.32?Math.cos(E*Math.PI/.88)**2:0,I=g===5?1:g===4?.36:0,M=y*(g===5||g===6?.006:g===4?.002:0),B=y*(.007*I+.0025*Math.max(0,1-Math.abs(d-.098)/.065)),v=.002*Math.cos(E*7.14)*Math.max(0,1-d/.18),w=-.012*Math.exp(-E*E*7)*Math.exp(-((d-.39)**2)*90),b=.004*Math.sin(53*d+Math.abs(E)*5)*Math.sin(d*6);r.push(Math.sin(E)*(m+B),d-M,(p+B)*Math.cos(E)+.027*Math.sin(d*6)+_*(v+w+b)),a.push(C/s,d/.52),g&&C&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),i.jersey=new Lt,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new gt(r,3)),i.jersey.setAttribute("uv",new gt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let l=A.getContext("2d"),u=d=>"#"+d.toString(16).padStart(6,"0");is.forEach(([d,m,p],g)=>{l.save(),l.translate(g%4*512,Math.floor(g/4)*256),l.beginPath(),l.rect(0,0,512,256),l.clip(),l.fillStyle=u(m),l.fillRect(0,0,512,256),l.fillStyle=u(p),l.fillRect(0,0,512,11),l.save();for(let _ of[-1,1])l.save(),l.translate(256,0),l.scale(_,1),l.beginPath(),l.moveTo(107,256),l.bezierCurveTo(81,173,155,95,37,0),l.lineTo(169,0),l.lineTo(214,256),l.closePath(),l.fill(),l.lineWidth=2,l.strokeStyle="rgba(250,252,255,.65)",l.stroke(),l.restore();if(g%4===1)for(let _=0;_<5;_++)l.beginPath(),l.moveTo(123+_*17,0),l.lineTo(218+_*9,74),l.lineTo(132+_*17,0),l.fill();else if(g%4===2)l.fillRect(0,24,512,26),l.fillRect(0,54,512,5);else if(g%4===3){l.globalAlpha=.17;for(let _=14;_<236;_+=17)for(let y=151;y<386;y+=15)l.beginPath(),l.arc(y+Math.sin(_)*5,_,2+_*.008,0,2*Math.PI),l.fill()}l.restore(),l.fillRect(0,236,512,20),l.save(),g%4===1&&l.transform(1,-.17,0,1,0,46),g%4===2&&l.transform(1,.12,0,1,0,-30),l.fillRect(0,148,512,9+g%3*6),l.fillRect(0,141,512,3),g%4===3&&(l.fillRect(0,8,512,51),l.fillRect(0,60,512,2)),l.restore();let C=l.createLinearGradient(161,0,351,0);C.addColorStop(0,"rgba(0,0,18,.28)"),C.addColorStop(.5,"rgba(3,3,3,0)"),C.addColorStop(1,"rgba(0,0,18,.28)"),l.fillStyle=C,l.fillRect(0,0,512,256);let E=_=>(_>>16)*.3+(_>>8&255)*.59+(_&255)*.11>143?"#111423":"#fffdf7";l.fillStyle=E(m),l.textAlign="center",l.font="italic 900 38px Arial",l.save(),l.translate(256,112),l.scale(153/l.measureText(d).width,1),l.fillText(d,0,0),l.restore(),l.font="bold 10px Arial",l.fillText("R A C I N G",256,125);for(let _ of[6,506])l.save(),l.translate(_,0),l.font="italic 900 29px Arial",l.fillText(d,0,107,124),l.font="bold 10px Arial",l.fillText("C Y C L I S M E",0,121,80),l.fillRect(-58,70,25,4),l.fillRect(33,70,25,4),l.fillStyle="rgba(9,15,30,.43)",l.fillRect(-1.5,11,3,226),l.fillStyle="rgba(255,255,255,.36)",l.fillRect(1.5,11,1.5,226),l.fillRect(-3,22,6,11),l.restore();M0(l,g,l.fillStyle,u(p),E(p));let x=l.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),l.fillStyle=x,l.fillRect(147,163,218,78),l.fillStyle="rgba(0,0,0,.16)",l.fillRect(150,168,212,3);for(let _ of[221,291])l.fillRect(_,168,2,70);l.fillStyle="rgba(255,255,255,.2)",l.fillRect(150,171,212,2),l.drawImage(n,0,0),l.restore()}),Ot.jersey=Ha(i.jersey,new jr({roughness:.8,side:ne}),A,4,6),t||(Ot.jersey.normalMap=e,Ot.jersey.normalScale.set(.85,.85));let f=document.createElement("canvas");f.width=2048,f.height=968;let h=f.getContext("2d");h.textAlign="center",h.font="900 72px Arial";for(let d=0;d<176;d++){let m=d%16*128,p=Math.floor(d/16)*88;h.fillStyle="#faf8ee",h.fillRect(m,p,128,88),h.fillStyle="#cd301b",h.fillRect(m,p,128,13),h.save(),h.fillStyle="white",h.font="900 10px Arial",h.fillText("PYR\xC9N\xC9ES",m+64,p+11),h.restore(),h.fillStyle="#333746";for(let C of[7,121])for(let E of[6,81])h.beginPath(),h.arc(m+C,p+E,3,0,2*Math.PI),h.fill(),h.save(),h.fillStyle="#ffffff",h.fillRect(m+C-1.5,p+E-1.5,3,1.5),h.restore();let g=h.createLinearGradient(m,p,m+65,p+32);g.addColorStop(0,"#20202938"),g.addColorStop(.39,"#00000000"),g.addColorStop(.47,"#21243a22"),g.addColorStop(.6,"#00000000"),h.fillStyle=g,h.fillRect(m,p,128,88),h.fillStyle="#101421",h.fillText(String(UI(d)),m+64,p+78,114)}for(let d of[1,-1]){let m=new Cn(1,1,t?5:8,t?3:6),p=m.attributes.position;for(let C=0;C<p.count;C++){let E=.101+p.getY(C)*.095+d*p.getX(C)*.008,x=d*.475+p.getX(C)*.81,_=c.findIndex(([b])=>b>=E),y=c[_-1],I=c[_],M=(E-y[0])/(I[0]-y[0]),B=y[1]+M*(I[1]-y[1]),v=y[2]+M*(I[2]-y[2]),w=.0045*Math.cos(p.getX(C)*Math.PI)*(.6+.4*Math.sin(12*p.getX(C)+5*p.getY(C)));p.setXYZ(C,(B+.006+w)*Math.sin(x),E,(v+.007+w)*Math.cos(x)+.027*Math.sin(E*6))}m.computeVertexNormals();let g=d===1?"number":"numberLeft";i[g]=m,Ot[g]=Ha(m,new Te,f,16,11)}Ot.numberLeft.map=Ot.number.map}async function OI(i,t,e,n){let s=new ns().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(C){return console.warn(C),new Xs().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),V0()]);ov(t,n),av(t),cv(t);let[a,c,A,l,u,f,h,d]=await o;s.dispose();for(let g of[a,c,A,l,u,f,h,d])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=ge,g.anisotropy=4);f.wrapS=f.wrapT=ke,e.map=f,Ot.meadow=qg(h,n);let m=new Ze({map:a,alphaTest:.33,side:ne,vertexColors:!0});if(c){c.anisotropy=n?1:4;let g=m0(c,n);for(let C=0;C<4;C++)t["crown"+C]=g0(C,n),Ot["crown"+C]=g}let p=Xp;for(let g=0;g<4;g++)za(t,"leaf"+g,m,p[g]+.009,p[g+1]-.009),t["leaf"+g].setAttribute("color",new gt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));za(t,"fans",new Ze({map:A,alphaTest:.35,side:ne})),Ot.supporters=Ot.fans.clone(),Ot.supporters.map=l,Ot.railfans=d&&Ot.fans.clone(),d&&(Ot.railfans.map=d),Ot.wall=new Te({map:u,side:ne,vertexColors:!0}),Ot.slate=Rg(),Ot.paving=Fg(f)}function av(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new dn(t);n.colorSpace=ge,n.anisotropy=4,za(i,"banner",new Te({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,c,A],l)=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=c,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let u=r.createLinearGradient(0,0,0,256);for(let[f,h]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])u.addColorStop(f,"rgba(10,13,27,"+h+")");r.fillStyle=u,r.fillRect(0,0,1024,256);for(let f of[17,256,512,768,1007])for(let h of[18,238]){r.save(),r.translate(f,h),r.scale(1,h===18?1:-1);for(let d of[-1,1]){let m=d*68,p=r.createLinearGradient(0,0,m,78);p.addColorStop(0,"#11152945"),p.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(m*.15,39,m,78),r.quadraticCurveTo(m*.32,33,0,0),r.fillStyle=p,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[d,m]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,d,0,2*Math.PI),r.fillStyle=m,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new dn(s);o.colorSpace=ge,o.anisotropy=4,Ot.sponsor=new Te({map:o,side:ne,vertexColors:!0}),Ot.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function cv(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,c=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,c),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,c*.66,a,c*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,c-14);let l=new dn(r);l.colorSpace=ge,l.anisotropy=4,za(i,t,new Ze({map:l}))}}function GI(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let c=new dn(o);return c.colorSpace=ge,c.anisotropy=4,za(i,r,new Ze({map:c})),r}import{at as rs,roundabout as gA,roadSlope as WI,rollBend as qI,direction as os,angle as _A,clamp as Ti,places as kI,verge as Xn,section as mA,shoulder as Wa}from"./race.js";var Qn=L,as=Math.PI,Sn=1382439,Ge=16119278,Av=16764672,zI=is.map(i=>i[1]),ue=new fn,Fs=new Qn,Lo=new Qn,li=new ye,Zu=new ye,JI=new un,EA=new ee,yA=new ee,Va=new xt,hv=new Qn(0,1,0),xe=new Qn,HI=new Float64Array(4);function MA(i,t=0,e=0,n=0){if(i>65e3)return Up(ue,i-65e3,t,e,n);Ta(HI,0,i,t),Ra(ue,HI,0,i,n,WI(i),e),ue.updateMatrix()}function tf(i){return MA(i),ue.matrix}var we={ball:new cn(1,10,7),bar:new an(1,1,1,7),box:new Mn,wheel:new Kn(.317,.026,5,24).rotateY(as/2),pine:new aa(1,1,9),shadow:new Cn(2,2).rotateX(-as/2)};for(let[i,t]of Object.entries({sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]}))we[i]=new ms(t.map(([e,n])=>new St(n,e-.5)),12);var ef=new Te,uv=T0(),fv=new Set(["ball","bar","shadow","distantBall"]),qa=class extends zn{constructor(t){super(),this.riders=t==="riders",this.section=t==="section",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),t.count&&(!this.riders&&(this.section&&eu(t,t.count),t.computeBoundingSphere(),(t.material===Ot.stone||t.material===Ot.crown0)&&(t.selectRocks=j0(t)),t.frustumCulled=!0,this.section)||(rn(t.instanceMatrix,0,t.count),this.riders||rn(t.instanceColor,0,t.count))))}addPart(t,e,n=!1){let s=this.parts[t];if(s)this.section&&s.count===s.instanceMatrix.count&&eu(s,s.count*2);else{let A=this.riders?fv.has(t)?1700:160:this.section?16:650;s=this.parts[t]=new Ws(we[t],Ot[t]||(t==="shadow"?uv:ef),A),this.lighting&&t!=="shadow"&&(s.material===ef&&(s.material=this.riderPaint),this.lighting.attach(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number"&&t!=="numberLeft";let l=s.geometry.userData.shadowIndices;!Ft&&this.riders&&s.castShadow?yu(s):l&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,l),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}n||EA.compose(Fs,li,Lo),s.setMatrixAt(s.count,yA.multiplyMatrices(ue.matrix,EA));let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&Vp(r,s.count,this.helmetTrim),o&&su(o,s.count,this.riderId),a&&su(a,s.count,e);let c=a?Ge:e;return this.riders?Hp(s,s.count++,c):s.setColorAt(s.count++,Va.set(c)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),yA}wheels(t,e,n){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/Zi);Zu.set(Math.sin(r),0,0,Math.cos(r)),Lo.setScalar(1),Fs.set(0,Zi,-.51),ss.orient(li.copy(Zu)),this.spokes.add(this.addPart(s,n),t.v,e),Fs.z=.51,li.copy(Zu),this.spokes.add(this.addPart(s,n),t.v,e)}shape(t,e,n,s,r,o,a,c,A=0,l=0,u=0,f=0){if(Lo.set(o,a,c),t==="carbonFork"||t==="raceFork")Fs.copy(ss.offset),li.copy(ss.rotation);else{if(Fs.set(n,s,r),A===0&&l===0&&u===0)li.identity();else{let h=t==="jersey"||t==="bunchJersey"||t==="number"||t==="numberLeft"?"ZXY":"XYZ";li.setFromEuler(JI.set(A,l,u,h))}(t==="leftGlove"||t==="rightGlove")&&ss.orient(li,f)}this.addPart(t,e)}rod(t,e,n,s,r="bar"){xe.subVectors(n,e);let o=xe.length();Fs.lerpVectors(e,n,.5),Lo.set(s,o,s),xe.divideScalar(o||1),r==="sleeve"?_0(li,xe):li.setFromUnitVectors(hv,xe),this.addPart(r,t)}};function dv(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return MA(s,r),{point:new Qn(0,1.294,.018).applyMatrix4(ue.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var ss=fp(),pv=lA(),gv=lA(),VI=new Qn(0,.32,.03),IA=new Qn,ju=new Qn,mv=new Qn,Iv=new Qn,Cv=new Qn,xv=new Qn;function _v(i,t,e,n,s,r,o,a,c,A){i.riderId=t.id;let l=t.s,u=t.phase,f=zI[t.team%zI.length],h=[12813145,15838849,9721139,14259559][t.id%4],d=is[t.team][t.id%2?1:2],m=t===e.p?c:qI(l,t.x,t.v,t.id),p=Ti(-Math.atan2(t.crossSpeed||0,Math.max(3,t.v)),-.26,.26),g=t===r?.helper,C=r&&(g||!t.id)?r.side*(g?-1:1):0,E=C?Math.sin(Math.PI*r.u):0,x=im(t),_=x?.reach||0,y=t.id?.925+t.id*37%15*.01:1,I=t.id?.955+t.id*11%10*.01:1,M=C&&!g&&e.bottles<2?lm(r.u):0,B=(t.posture??(t.tuck?1:0))*(1-_)*(1-M)+1.32*M+(x?.lean??0),v=Ti(Math.atan(m*t.v*t.v/9.81),-.48,.48),w=t.id?C||x?0:nm(t,e.time,v,B):Ka*(1-_)*(1-E)*(1-.55*B),b=_g(t,B,Math.max(_,M,E),I,e.time,w,v),{sway:R,lift:D,shift:N,pitch:U,roll:F,twist:V,torso:O,headX:K}=b,J=b.sy+.036,$=b.sz,it=t.bank||0,H=Math.abs(l-CA)>(Ft?5:23),P=t.id*4;if(Ra(ue,A,P,l,p),P0(ue,l,i.roadSections),ue.updateMatrix(),e.weather&&i.spray.add(t,ue.matrix,A[P+3]),i.shape("shadow",Ge,.14,.03,0,.49,1,1.1),!H){i.shape("shadow",Ge,.03,.016,0,.17,1,.89);for(let Ct of[-.51,.51])i.shape("shadow",Ge,0,.005,Ct,.084,1,.235)}if(b.free>0&&!H){let Ct=.098*b.free*b.free;i.shape("shadow",Ge,.25*b.support,.036,-.14+Math.min(b.travel,.21),Ct,1,1.55*Ct)}ue.rotation.z=v+b.rock+it+(t.windLean||0),ue.updateMatrix();let{shape:z,rod:X,ball:q}=i;t.id||Cp(t,e.gels,z,b),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(ue.rotation.z,f,h,Math.abs(t.s-e.p.s),a),a=i.mirror),(a||!H)&&ss.turn(Math.atan((m+it*9.81/Math.max(12,t.v*t.v))*1.02)),a&&a.bike(ue.matrix,ss,b);let nt=t.id===i.closeBike;if(H||z(!t.id||nt?"carbonFork":"raceFork",t.id?d:16763909,0,0,0,1,1,1),H){z("bunchFrame",d,0,0,0,1,1,1);for(let Ct of[-.51,.51])z("distantWheel",Sn,0,Zi,Ct,1,1,1)}else!t.id||nt?(nt?(we.rivalFrame.userData.setGear(t.gear),z("rivalFrame",d,0,0,0,1,1,1)):(we.carbonFrame.userData.setGear(t.gear),z("carbonFrame",Ge,0,0,0,1,1,1),Ot.driveChain.map.offset.x=t.links==null?Rm(u):t.links/2,z("driveChain",Ge,0,0,0,1,1,1),i.parts.driveChain.geometry=we.driveChain.userData.select(t.gear)),z("cassette",Ge,0,Zi,.51,1,1,1,-(t.cassetteAngle??u*Sm)),z("crankset",Ge,0,.32,.03,1,1,1,as-u),i.wheels(t,!0,nt?d:16763909)):(z("frameset",d,0,0,0,1,1,1),i.wheels(t,!1,Ge));if(H?z("distantBall",Sn,R,1.024+D,.158-N,.176,.125,.14):z("bibPanel",t.team,R,1.034+D,.158-N,1,1,1,b.hipPitch,b.hipYaw,b.hipRoll),z(H||Ft&&!o?"bunchJersey":"jersey",t.team,R,1.063+D,.166-N,y,O,1,U,V,F),Math.abs(l-CA)<15)for(let Ct of[-1,1])z(Ct===1?"number":"numberLeft",t.id,R,1.063+D,.166-N,y,O,1,U,V,F);for(let Ct of[-1,1]){let re=hm(u,Ct,D,N,R,b.kneeOpen,b,Ct<0?pv:gv),{hip:Xt,knee:_e,ankle:Ae,pedal:Ie,shoe:fe,pitch:Ce}=re;a&&(a.limb(Xt,_e,.081),a.limb(_e,Ae,.053,!0),a.limb(Ae,fe,.052),a.limb(VI,Ie,.019)),o?n.add(ue.matrix,re,Ct,h,f):(X(h,Xt,_e,1,"bunchThigh"),X(h,_e,Ae,1,"bunchCalf"),H||X(f,IA.lerpVectors(Xt,_e,.59),ju.lerpVectors(Xt,_e,.65),1,"cuff")),H?z("distantBall",Ge,fe.x,fe.y+.025,fe.z+.021,.052,.049,.137,Ce):z(t.id?"packShoe":"shoe",Ge,fe.x,fe.y,fe.z,1,1,1,Ce),fe!==Ie&&!H&&z("box",Sn,Ie.x,Ie.y,Ie.z,.067,.016,.083),t.id&&!nt&&!H&&X(Sn,VI,Ie,.017);let W=Ct*.175*y,ce=mv.set(b.sx+b.rightX*W,b.sy+b.rightY*W,b.sz+b.rightZ*W),zt=Iv,Vt=t.tops||0,lt=Eg(Cv,Ct,Vt?-Vt:(t.posture??(t.tuck?1:0))*(1-_)*(1-E));if(H||ss.point(lt),Ct===1&&(!t.id||x)&&sm(lt,x,t.id?0:e.bottles,z,t.id?J-.018:J,$,K,b.headRoll,b,t.id?-.11:-.09),Ct===1&&t.id&&!H&&!x?.drink&&z("bidon",Ge,0,.558,-.128,1,1,1,-.85),C===Ct){let Qt=xv.copy(r.point).applyMatrix4(yA.copy(ue.matrix).invert());cm(lt,Qt,r.u,Ct,g,e.bottles,z)}let le=hg(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Ct,e.time);if(om(ce,lt,Ct,zt,C===Ct?E:0,le,Ct===1?_:0),a&&(a.limb(ce,zt,.052),a.limb(zt,lt,.041,!0)),H){X(f,ce,zt,y,"bunchSleeve"),X(h,zt,lt,1,"bunchArm");continue}let Ut=IA.lerpVectors(ce,zt,.74);if(X(t.team,ce,Ut,y,"sleeve"),o?s.add(ue.matrix,ce,zt,lt,h,y):(X(h,ce,zt,.048),q(h,zt.x,zt.y,zt.z,.047,.047,.047),X(h,zt,lt,1,"arm")),o){let Qt=C===Ct?E:Ct===1?_:0,Q=Bu(Ct,Vt)*(1-Qt),S=Vt?0:Ti((.958-lt.y)/.117,0,1)*(1-Qt),Y=-.32*S-.28*Q,ct=Ct*(.2*Qt+.24*Q),rt=Ct*(.18*S+1.14*Qt),pt=Ct===1&&_&&!x?.drink?rm(lt,zt,_,Y,ct,rt):null;z(Ct===1?"rightGlove":"leftGlove",h,lt.x,lt.y,lt.z,1,1,1,pt?.x??Y,pt?.y??ct,pt?.z??rt,Qt)}else q(Sn,lt.x,lt.y,lt.z,.05,.047,.065);t.id&&!nt&&Ft&&X(Sn,ss.point(IA.set(Ct*.208,.958,-.579)),ss.point(ju.set(Ct*.208,.82,-.51)),.019)}let dt=-.14*B+.42*b.rise+.15*(x?.sip||0),ot=J+.081,It=$-.122,Dt=t.team%5===2?Ge:t.team%5===4?d:f;if(i.helmetTrim=Dt===is[t.team][2]?f:is[t.team][2],H){z("distantBall",h,K,ot-.05,It+.031,.094,.122,.121,-.53),e.rear&&z("distantBall",1717326,K,ot-.023,It-.063,.098,.034,.061,-.14),z("helmet",Dt,K,ot-.018,It,1,1,1,-.11+dt,0,b.headRoll);return}let wt=(Ti(_A(os(l+8)-A[P+3])*.62,-.39,.39)*(1-Math.abs(w))+1.3*w-.52*C*E+(t.id?.027*Math.sin(u*.47+t.id):xA*1.8))*(1-_);X(h,IA.set(b.sx,J-.064,$+.02),ju.set(K,ot-.03,It+.046),.067),t.id?o||x||e.rear&&Math.abs(l-CA)<10?z("packHead",h,K,ot-.018,It,1,1,1,-.11+dt,wt,b.headRoll):(q(h,K,ot-.035,It,.092,.103,.106,-.35),e.rear&&q(1717326,K,ot-.023,It-.063,.098,.034,.061,-.14)):z("head",Ge,K,ot,It,1,1,1,-.09+dt,wt,b.headRoll),z(o?"shell":"helmet",Dt,K,ot-(t.id?.018:0),It,1,1,1,(t.id?-.11:-.09)+dt,wt,b.headRoll)}var CA=0,Ka=0,Ft=!1,xA=0,KI=async i=>{let t=await _o(i,Ft);return t.wrapS=t.wrapT=ke,t.colorSpace=ge,t.anisotropy=Ft?1:4,t},cs,Dn=new Be({specular:3420206,shininess:11,color:11775917,side:ne});Dn.onBeforeCompile=i=>{e0(i,cs.map),i.uniforms.pavementField=Ro,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",K0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",Wl("map","vMapUv","diffuseColor.rgb"))};var Ai=new Te({vertexColors:!0,color:12241025,side:ne}),bi=new Te({vertexColors:!0,side:ne});function sf(i,t,e,n,s){let r=new Lt;for(let[a,c,A]of[["position",i,3],["uv",e,2],["color",s,3]])c&&r.setAttribute(a,new gt(c,A));r.setIndex(t),r.computeVertexNormals();let o=new Wt(r,n);return o.receiveShadow=n===Dn||n===Ai||n===bi,o}var Ya,Ir,XI,$u,nf;function YI(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let c=0;c<i.length;c+=Ft?6:3){let A=t+i[c],l=e+i[c+1],u=((A*73856093^l*19349663)>>>0)%997/997,f=Ir(A,l)-2.6,h=i[c+2],d=Math.floor(u*(h===0?4:2))+(h===2?2:0),m=u*73.63%1,p=11+m*10,g=p*((d<2?.235:.31)+.1*(u*149.73%1)),C=we["leaf"+d].attributes.uv;for(let E of[u*3,u*3+1.571]){let x=g*Math.cos(E),_=g*Math.sin(E),y=s.length/3;for(let I=0;I<4;I++){let M=I%2?1:-1;s.push(A+x*M,f+(I<2?p:0),l+_*M),o.push(C.getX(m<.5?I^1:I),C.getY(I));let B=(I<2?.84:.23)*(.73+u*.27);a.push(.85*B,B,.88*B)}r.push(y,y+2,y+1,y+1,y+2,y+3)}}for(let c of n){let A=we["leaf"+c.kind].attributes.uv;for(let l of[c.turn,c.turn+Math.PI/2]){let u=Math.cos(l)*c.width*.5,f=-Math.sin(l)*c.width*.5,h=s.length/3;for(let d=0;d<4;d++){let m=d%2?1:-1;s.push(c.x+u*m,c.y+(d<2?c.height:0),c.z+f*m),o.push(A.getX(c.flip<0?d^1:d),A.getY(d));let p=c.light*(d<2?1:.27);a.push(.98*p,1.06*p,.84*p)}r.push(h,h+2,h+1,h+1,h+2,h+3)}}return sf(s,r,o,Ot.grove,a)}async function Ev(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),nA("near"),Ep()]),o=new DataView(n),a=new Map;for(let _=0;_<o.byteLength;){let y=o.getUint16(_+4,!0);y&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,y*3)),_+=6+y*3}let c=new Uint16Array(s),A=new Map,l=new Map;Ir=jp(c,A);let u=_p(r,Ir);Ya=pg(c,A,Ft);let f=(await t)?.ground,h=Ft?2:1,d=48/h+1,m=Ng(d,Ft?4:2),p=(d-1)**2*6,g=Wh(d,m.array),C,E,x;return function(y,I){let M=Math.floor(y/192),B=Math.floor(I/192);if(!(C===M&&E===B)){C=M,E=B,x??=yp(u,a,v=>{let w=YI([],0,0,v);return w.geometry.index.setUsage(We),i.add(w),w}),x(M,B);for(let[v,w]of l)if(Math.abs(Math.floor(v/1e3)-M)>2||Math.abs(v%1e3-B)>2){l.delete(v),i.remove(w),w.geometry.dispose();for(let b of w.children)b.geometry.dispose()}for(let v=M-2;v<=M+2;v++)for(let w=B-2;w<=B+2;w++){let b=v*1e3+w,R=A.get(b);if(!R||l.has(b))continue;let D=new Float32Array(d*d*3),N=new Float32Array(d*d*2),U=new Uint8Array(d*d*3),F=0;for(let $=0;$<49;$+=h)for(let it=0;it<49;it+=h){let H=v*192+it*4,P=w*192+$*4;D[F*3]=H,D[F*3+1]=c[R+$*49+it]/20,D[F*3+2]=P;let z=(f?.[R+$*49+it]||0)/255;U[F*3]=255-180*z,U[F*3+1]=255-160*z,U[F*3+2]=255-121*z,N[F*2]=H/9,N[F*2+1]=P/9,F++}let V=new Lt;V.setAttribute("position",new Ht(D,3)),V.setAttribute("uv",new Ht(N,2)),V.setAttribute("color",new Ht(U,3,!0)),V.setIndex(new Ht(g.subarray(0,p),1)),V.computeVertexNormals(),X0(V.attributes.normal,v,w,d,Ir),V.setIndex(new Ht(g,1));let O=Ar(V,V.index,0,p),K=Ar(V,V.index,p,m.count),J=new Wt(V,XI??Ai);J.receiveShadow=!Ft,J.onBeforeRender=($,it,H)=>{Math.max(Math.abs(H.position.x-(v+.5)*192),Math.abs(H.position.z-(w+.5)*192))>(Ft?212:272)?K(e):O(e)},J.renderOrder=-3,a.has(b)&&J.add(YI(a.get(b),v*192,w*192,u.get(b))),i.add(J),l.set(b,J)}}}}async function yv(i,t,e){let[n,s,r,o,a,c,A]=await Promise.all([_o("france",Ft),nA("relief"),nA("terrain"),Pg(),Og(),Ug(),Ft?null:Mp(),t]),l=new Qe(new Uint8Array(s),2048,1024,ze);l.magFilter=ae,l.minFilter=Ne,l.generateMipmaps=!0,l.needsUpdate=!0,n.colorSpace=ge,n.anisotropy=Ft?1:4;let u=Hg(n,Ft),f=Ig(n,Ft);Object.assign(u.uniforms,f.uniforms),u.valley=f,u.uniforms.cloudMap={value:Gg()},u.uniforms.cloudTime=Wn,u.uniforms.woodMap={value:c},u.uniforms.pastureMap={value:a},u.uniforms.cragMap={value:o},u.uniforms.reliefMap={value:l};let h=Ft?dA(n,u,null,bi):null;Ft&&(XI=dA(n,u,Ai,bi),Ot.bank=dA(n,u,Ai,bi),Ot.bank.side=ne);let d=cA+aA+`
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
  `,m=oe.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of Ft?[]:[bi,Ai])I.onBeforeCompile=M=>{Object.assign(M.uniforms,u.uniforms,{mountainWeather:qe}),M.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),M.uniforms.outcrop={value:bi.map},M.uniforms.aerial={value:n},M.vertexShader=`varying vec2 photoUv; varying float altitude;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),M.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+M.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",d+rA+Jl+Xl+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let p=new Int16Array(r),g=new Ze({vertexColors:!0,map:n,side:ne});g.onBeforeCompile=I=>{Object.assign(I.uniforms,u.uniforms,{mountainWeather:qe}),I.vertexShader=mu(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:bi.map},I.fragmentShader=I.fragmentShader.replace("void main() {",d+"void main() {").replace("#include <fog_fragment>",`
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
 `)};let{cols:C,step:E,elevation:x,tile:_}=hp(p,Ft,rs),y=k0(lv,E*28.06);for(let I=128;I<=896;I+=128)for(let M=384;M<=2176;M+=128){let{geometry:B,detailed:v}=_(M,I),w=new Wt(B,h??g),b=new Ht(H0(x,C),1);if(v){let R=new Ht(Lg(x,C)(Ft?28:12),1);z0(B.index.array,R.array,C,M/E,I/E,y);let D=O0(x,C,R.array,b.array);B.setAttribute("ridgeDelta",new Ht(D,2)),A&&vp(B,A,M,I);let N=Ar(B,B.index),U=Ar(B,R),F=Ar(B,b),V=(M+64)*28.06,O=(I+64)*28.06;w.onBeforeRender=(K,J,$)=>{let it=Math.max(Math.abs(V-$.position.x),Math.abs(O-$.position.z));it<(Ft?du:gu)?N(e):it<pu?U(e):F(e)}}else{B.setIndex(b);let R=Ar(B,b);w.onBeforeRender=()=>R(e)}w.renderOrder=2,i.add(w)}return u}function*Mv(i,t,e,n){let s=Math.min(t+160,bs);if(!(!vn(t)&&!vn(s))){c0(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],c=[],A=[],l=[],u=o?8:4,f=Ot[["sponsor","fans","supporters"][r]],h=o&&f0(r-1,f,f.userData.cheerDepth,e,n);for(let m of[-1,1])for(let p=t||-16;p<s;p+=u)for(let g=0;g<=(o&&!Ft?1:0);g++){let C=p;if(C>=0&&!vn(C))continue;let E=Math.floor(C/u)+m*17+g*213,x=.5+.5*Math.sin(E*107.14),_=(2+p/8+g+(m>0?1:0))%2;if(o&&r!==1+_)continue;let y=_A(os(C+u)-os(C)),I=m*_A(os(C+u+10)-os(C-10))<-.38;if(g&&I||o&&(y*m<-.61||g&&(x<.37||Math.abs(y)>.32)))continue;let M=o?x>.5:m>0;if(o){h.add(C,m,g,M,I,E);continue}let B=-.05,v=1.08,w=new xt(Ge).multiplyScalar(.86+.14*x),b=(Math.floor(C/12)+3)%3;for(let R=0;R<=u;R++){let D=C+R;e(D);let N=a.length/3;xe.set((n(D)-.24)*m,0,0).applyMatrix4(ue.matrix);for(let U of[0,1]){a.push(xe.x,xe.y+B+U*v,xe.z);let F=M?1-R/u:R/u;c.push(F,(2-b+.007+.986*U)/3),l.push(w.r,w.g,w.b)}if(R){let U=N-2,F=N,V=N+1,O=N-1;m>0?A.push(U,V,F,U,O,V):A.push(U,F,V,U,V,O)}}}if(!o&&!a.length)continue;f.vertexColors=!0;let d=o?h.finish():sf(a,A,c,f,l);d&&(d.castShadow=!Ft,d.receiveShadow=!o,i.add(d))}}}function*vv(i){let t=new qa("section"),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=m=>Xn[mA(m+1)+5]===1&&!vn(m)&&!gA(m)&&(m<512||m>=816),o=s<960?null:Ag({at:rs,direction:os,shoulder:Wa,urban:r,homes:kI.homes,ground:Ir,shade:cs.verge});yield*Dg(t,kI.homes[i],n,Ir,rs,Ot,Ft,o,s),yield t;let{frame:a,edge:c}=Fp(s,ue.matrix,tf,Wa);Qg(t,s,a,c,r,Ot.paving,cs.verge,o),Cg(t,s,a,c,Ot,Ft),yield t,yield*Mv(t,s,a,c),yield t;let A=Zg();for(let m of[-1,1]){let p=!1;for(let g=s;g<Math.min(s+160,65e3);g+=4){let C=mA(g);if(vn(g)||Xn[C+5]===1&&!(g>=460&&g<904&&m===-1)||Xn[C+(m>0?3:1)]>=-17){p=!1;continue}for(let E=p?2:0;E<=4;E+=2)A.add(m,g+E,a(g+E),c(g+E),E!==0);p=!0}}A.finish(t);let l=L0(s,Ft),u=Jg(s,Ft,cs.verge);for(let m=s;m<Math.min(s+160,65e3);m+=2){(m-s)%16===0&&(yield t),u.mark();let p=mA(m);if(vn(m)||gA(m))continue;let g=a(m),C=c(m),E=Xn[p+5]===1&&(m<512||m>=816);for(let x of[-1,1]){let _=p+(x>0?2:0);if(o?.width(m,x)>1.76||E&&Xn[_]<2&&(Math.cos(m*.146+x)<-.08||(m+x*4)%26<6))continue;let y=!E&&m>910&&Xn[_]<2;y&&(xe.set(x*(C+6),0,0).applyMatrix4(g),y=Af(m,xe.x,xe.z)),!E&&m>910&&l.allow(m,x),u.add(g,m,x,C+(E?1.83:0),E?Math.max(2,Xn[_]):Xn[_],Xn[_+1]*.01,y?Ya:null,y&&g.elements[13]>1350?Eu:null)}}let f=gg();for(let m of[0,-1,1]){yield t;let p=[],g=[],C=[],E=[],x=[],_=m?[]:null,y=m?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],I=s||-32;for(let B=I;B<=Math.min(s+160,bs);B+=2){a(B);let v=c(B),w=m&&.47+.53*Ti((B-770)/120,0,1),b=m&&.065*Math.cos(B/41),R=m&&gA(B);for(let D=0;D<y.length;D++){let N=m?(v+(y[D]-3.7)*w)*m:v*Math.sign(y[D]),U=p.length/3,F=Math.max(0,Math.abs(N)-v-.36),V=m?-.035+F*(b+.04*n())-F**2*.053:0;if(xe.set(N,V,0).applyMatrix4(ue.matrix),B>bs-8&&Pp(xe,B,Ya(xe.x,xe.z)??xe.y),m&&D>=3){let O=Ya(xe.x,xe.z)??xe.y-1,K=(D-2)/3,J=Ti(O-.28-xe.y,-1.25,.18);xe.y+=J*K*K,D===y.length-1&&f.add(xe,B===I,O,ue.matrix.elements)}if(R&&Math.hypot(xe.x-eA.x,xe.z-eA.z)<20&&(xe.y-=.36),p.push(xe.x,xe.y,xe.z),m?g.push(xe.x/9,xe.z/9):g.push(y[D]/5,B/5),!m)E.push(N,B),Yp(x,B,N);else{let O=cs.verge(B,N);_.push(1-.52*O,1-.46*O,1-.33*O)}if(D&&B>I){let O=U-y.length;C.push(O-1,U-1,U,O-1,U,O)}}}yield t,m&&u.groundRoots(m,fu(p,y.length,I),{pos:p,columns:y.length,begin:I,colors:_}),m&&(yield t,l.scatter(m,I,y.length,p,_),t.grassRows=l.rows,t.grassBounds=l.bounds);let M=sf(p,C,g,m?nf??Ai:Dn,_);m||M.geometry.setAttribute("roadPlace",new gt(E,2)),m||M.geometry.setAttribute("chalkPlace",new gt(x,3)),m||(t.roadY=fu(M.geometry.attributes.position.array,2,I)),t.add(M)}yield t,u.finish(t,Ot.meadow),f.finish(t,Ft?Ot.bank:Ai),yield t,ue.position.set(0,0,0),ue.rotation.set(0,0,0),ue.updateMatrix(),J0(s,Ya,Ft,(m,p,g,C,E,x,_,y,I,M)=>{Ft?t.shape("scan1",M,m,p,g,C,E,x,_,y,I):(t.scree??=[]).push([M,m,p,g,C,E,x,_,y,I])});let h=(...m)=>t.shape(...m);function d(m,p,g,C,E,x,_,y,I,M,B=0){Fs.set(g,C,E),Lo.set(x,_,y),li.setFromEuler(JI.set(I,M,B,"XYZ")),EA.compose(Fs,li,Lo),q0(yA.multiplyMatrices(ue.matrix,EA))&&t.addPart(m,p,!0)}for(let m=s;m<Math.min(s+160,bs);m+=4){(m-s)%32===0&&(yield t),a(m);let p=c(m),g=mA(m),C=Xn[g+5]===1&&(m<512||m>=816),E=vn(m);for(let _ of[-1,1]){let y=g+(_>0?2:0),I=Xn[y],M=Xn[y+1]*.01,B=_*(p-.24);if(E)h("box",Sn,B,.51,0,.08,1.04,.065);else if(C&&!gA(m)&&_===1&&m%36===0&&m>=960){let w=p+.78;h("box",3422784,w,2.79,0,.103,5.52,.103),h("box",2567217,w,.38,0,.196,.7,.196),h("box",3422784,w-.46,5.56,0,.071,1.11,.071,0,0,1.41),h("box",2370866,w-1.07,5.67,0,.59,.112,.27),h("box",15656124,w-1.07,5.605,0,.46,.034,.216)}else(!C||_===-1&&m>=460&&m<904)&&M<-.17?(h("box",8817032,_*(p+.265),.3,-.065,.099,.93,.128),m%12===0&&(h("box",2633010,_*(p+.113),.731,-.05,.095,.19,.035),h("box",_===1?16774621:14848322,_*(p+.113),.739,-.027,.062,.125,.015))):!C&&m%40===0&&M<.08&&(h("bar",Ge,B+_*.81,.43,0,.095,.94,.095),h("bar",12723476,B+_*.81,.75,0,.098,.15,.098));if(_===-1&&m>=510&&m<810){let w=.5+.5*Math.sin(m*.073);for(let b=0;b<2;b++){let R=2.9+w*1.6+.45*Math.cos(m*3+b);h("leaf"+(2+(m/4+b)%2),b?8683368:9804658,-p-1.65-.54*b,-.63+w*.75,-b*1.95,R,2.25+w*1.25,1,0,1.34+.48*Math.sin(m+b))}}let v=Zp(m,_,Ir);if(v){let{x:w,y:b,z:R,kind:D,width:N,height:U,turn:F,flip:V,light:O,warmth:K}=v;if(ue.position.set(w,b,R),ue.rotation.set(0,0,0),ue.updateMatrix(),we["crown"+D])Va.setRGB(O*(.78+.24*K),O,O*(.95-.23*K)),h("crown"+D,Va.getHex(),0,0,0,N,U,N,0,F+(V<0?Math.PI:0));else for(let J of[F,F+Math.PI/2])Va.setRGB(O*(.78+.24*K),O,O*(.95-.23*K)),h("leaf"+D,Va.getHex(),0,U*.5,0,N*V,U,1,0,J);a(m)}if(!C&&m>=910){if(M>.19&&!E&&I<2&&n()>.15){let w=Math.min(3.8,.6+M*5.4),b=Math.sin(m*.097+_)+.65*Math.sin(m*.253),R=Ti(.48+.42*b+.32*(n()-.5),.1,1),D=Math.floor(n()*3),N=3.54+n()*.93,U=.83+n()*.82,F=1.31+n()*1.54,V=.52*(n()-.5),O=n()*.84-.42+(m%8?as:0),K=-_*(.08+n()*.23);R>.21&&d("scan"+D,R>.65?14278886:12371379,_*(p+N),-.36,V*3.8,U*(.58+.42*R),Math.min(w*(.18+.67*R),U*1.17),F*(.46+.54*R),V,O,K)}if(!E&&n()<.46){let w=.18+n()*.64;d("scan"+Math.floor(n()*3),15000792,_*(p+w+.35+n()*1.2),-.14,n()*2,w,w*.78,w*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(m)){let _=m===64e3,y=_?13769778:Av,I=2*p+.4;for(let M of[-1,1]){let B=M*I/2;h("box",Sn,B,2.2,0,.56,4.5,.7),h("box",y,B,2.35,.36,.46,3,.04),h("banner",Ge,B,2.35,.395,2.86,.45,1,0,0,M*as/2);for(let v=0;v<3;v++)h("box",Ge,B,.24+v*.19,.37,.48,.09,.025)}if(h("box",Sn,0,4.4,0,I+.58,1.42,.73),h("gate"+m,Ge,0,4.4,.38,I+.5,1.31,1),m===65e3){for(let M=0;M<36;M++){let B=(I+.5)/36;h("box",M%2?Ge:Sn,(M-17.5)*B,3.66,.33,B,.15,.1)}for(let M of[-1,1]){let B=M*I*.5;h("box",Sn,B,5.31,0,.42,.49,.39),h("ball",16468022,B,5.34,.2,.11,.11,.06)}}if(_)for(let M=0;M<10;M++)h("box",y,0,3.65-M*.088,0,1-.096*M,.093,.08);else h("box",Ge,0,.015,0,I-.55,.021,.48),h("box",Sn,0,.029,0,I-.55,.012,.06)}if(m%1e3===0&&(m>=1e3&&m<15e3||m>=29e3&&m<37e3||m>=49e3&&m<64e3)){let _=m<15e3?15e3:m<37e3?37e3:65e3,y=rs(m),I=GI(we,m,_,y,rs(m+1e3)-y),M=p+.18;h("bar",12435385,M,1.13,0,.048,2.38,.048),h("box",Sn,M,2.31,0,.8,1.06,.085),h(I,Ge,M,2.31,.05,.765,1.02,1)}let x=(m<15e3?15e3:m<37e3?37e3:65e3)-m;if([5e3,3e3,1e3,500,300,200,100].includes(x)&&m!==64e3)for(let _ of[-1,1]){if(_===1&&x>=1e3)continue;let y=_*(p-.12);h("bar",Sn,y,1.23,0,.05,2.5,.05),h("box",Sn,y,2.55,0,1.05,.79,.1),h("sign"+x,Ge,y,2.55,.062,1,.75,1)}}if(s===0){for(let[m,p]of p0.entries()){MA(p.s+.93,p.x);let g=m===0?16763426:15197142;h("box",g,0,.012,0,.83,.006,.075);for(let C of[-1,1])h("box",g,.38*C,.012,.21,.07,.006,.42)}MA(10.8),h("box",Ge,0,.014,0,6.76,.006,.18)}return s===16e3&&lg(t,ue,Dn,nf??Ai,Ft),yield t,t.road=t.children.find(m=>m.material===Dn),t.renderOrder=-2,t.finish(),t.updateVisibility=Vg(t,s,Ot,Ft),t}async function wR(i="auto",t=0,e){Wp();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Ft=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Ft?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Ft,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let c=new Ul({canvas:n,context:a});document.body.prepend(c.domElement);let A=new Hi,l=new yn(58,1,.09,13400),u=new qa("riders");u.shape=u.shape.bind(u),u.rod=u.rod.bind(u),u.ball=u.shape.bind(null,"ball"),u.renderOrder=-4,A.fog=new jo(15787735,18e-5);let f=Promise.all([KI("grass_path_2"),KI("rocky_terrain_02"),_o("sky",Ft)]).then(([S,Y,ct])=>(Ai.map=S,bi.map=Y,ct)),h=Gm(A,Ft,t),d=new zn,m=new Ci;d.renderOrder=0,A.add(d),A.add(new ua(13361151,16767930,1.49),u);let p=new da(16769981,3.52);p.position.set(...So),A.add(p),Ft&&(we.ball=new cn(1,6,3),we.bar=new an(1,1,1,5,1,!0),we.wheel=new Kn(.317,.027,4,15).rotateY(as/2)),Ft||(c.shadowMap.enabled=!0,c.shadowMap.type=$s,p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.028,p.shadow.bias=-28e-5,A.add(p.target));let g=$p(),C=[Ev(d,g,m),Wg(we,Ot,Ft),yv(d,f,m),OI(c,we,Dn,Ft),h.ready,g],E=0;e?.(E,C.length);let[x,,_,,,y]=await Promise.all(C.map(async S=>{let Y=await S;return e?.(++E,C.length),Y})),I=await f;I.wrapS=ke;let M=new Wt(new cn(11300,Ft?32:64,Ft?16:32),ag(I));if(M.renderOrder=5,d.add(M),cs=t0(y?.bits,c.capabilities.maxTextureSize),Ft){for(let S of[Ot.leaf0,Ot.wall,Ot.jersey,Ot.number])S.map.anisotropy=1;Dn.map.anisotropy=o?1:2,$u=Na(Dn.map,!0,!1,cs.map),nf=Na(Ai.map,!1,bi.map);for(let S of["arm","cuff","sleeve"]){let Y=we[S];if(Y?.parameters.points){let ct=Y.parameters.points,rt=ct.length>4?ct.filter((pt,At)=>At%2===0||At===ct.length-1):ct;we[S]=new ms(rt,S==="sleeve"?10:6)}}}let B=we.arm.attributes.position,v=new Float32Array(B.count*3);for(let S=0;S<B.count;S++){let Y=B.getY(S)+.5,ct=.66+.4*Math.sin(Math.PI*(.12+.88*Y));v.fill(ct,S*3,S*3+3)}we.arm.setAttribute("color",new Ht(v,3)),Ot.arm=new Te({vertexColors:!0}),PI(we,Ft),Em(we,Ot,Ft),mp(we,Ot),ym(we,Ot,Ft,is,Ha),Mm(we,Ot,Ft);let w=um(Ft),b=[],R=new Uint8Array(176),D=new Float64Array(4*R.length),N=new si(new Qn,1.9),U=Op(),F=Ft?4.35:9,V=fg(w.rivals,F),O=dg(),K=new ee,J=S0(Ft,2*(w.rivals+1));hu(w.mesh,qe),hu(J.mesh,qe),A.add(w.mesh,J.mesh),u.spokes=Sp(Ft,2),A.add(u.spokes.mesh),Dm(we,Ot,Ft),dp(Ot,I,qe),Qm(we,Ot,Ft),kg(we,Ot,Ft),Ft||pp(we);for(let S of[Ot.jersey,Ot.sleeve,Ot.bibPanel])v0(S,qe);Ft&&(we.distantBall=new cn(1,5,3),we.distantWheel=new Kn(.317,.028,3,9).rotateY(as/2));for(let S of[Ot.fans,Ot.supporters,Ot.railfans])S&&(S.userData.cheerDepth=u0(S));Ot.grove=Ot.leaf0.clone(),Ot.grove.vertexColors=!0,I0(Ot.grove);let $=Lm();b0(Dn,Ai,bi,Ot,I,!0,$),y?.bits&&(u.lighting=n0(cs.map,Ft),u.riderPaint=ef.clone(),u.lighting.attach(w.mesh.material),u.lighting.attach(J.mesh.material));let it=Ft?rg(So):null;it&&(it.receive($u),it.receive(Dn));let H=ig(Ft);H.receive(Dn);let P=D0(c,Ft),z=-1,X=new Map,q=Kg(Ft,o);function nt(S){for(let Y of S.children)Y.isInstancedMesh?Y.dispose():Y.geometry.dispose()}u.roadSections=X,u.spray=R0(A);let dt=Yg(vv,nt),ot=N0(Ft);A.add(ot.mesh);let It=gp(tf,Wa,bs);A.add(It);let Dt;if(Ot.railfans){let S=d0(Ot.railfans,tf,Wa);for(let Y=-16;Y<bs;Y+=8){if(Y>=0&&!vn(Y))continue;let ct=_A(os(Y+18)-os(Y-10));for(let rt of[-1,1])rt*ct>=-.38&&S.add(Y,rt)}Dt=S.finish(),Dt&&(Dt.castShadow=!Ft,A.add(Dt))}let vt=Ft?null:new qa("scree");vt&&A.add(vt),A.updateMatrixWorld(!0),A.matrixWorldAutoUpdate=!1;let wt=-1,Ct=new Qn,re,Xt,_e;function Ae(){re===innerWidth&&Xt===innerHeight&&_e===devicePixelRatio||(re=innerWidth,Xt=innerHeight,_e=devicePixelRatio,l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),c.setDrawingBufferSize(innerWidth,innerHeight,q.reset(innerWidth,innerHeight,devicePixelRatio)))}let Ie=l.fov,fe,Ce,W,ce,zt,Vt,lt,le;function Ut(){fe=Qp(),Ce=null,W=ce=zt=Vt=Ka=xA=0,lt=1,le=Ie,l.fov!==le&&(l.fov=le,l.updateProjectionMatrix())}Ut(),Q.resetRide=Ut;let Qt=matchMedia("(prefers-reduced-motion: reduce)");return Q.sampleSnow=$.update,Q;function Q(S,Y,ct=!0,rt=S.bridgeId,pt=S.support()){Ae(),$.update(S),$.flush(c),bo.value=S.p.s,To.value=Qt.matches?0:1,$i.value=S.wind??0,Qt.matches||(Wn.value+=Math.min(.1,Y));let At=S.p,tt=CA=At.s,st=Math.floor(tt/160),ft=!!S.rear,Rt=ft?-1:1;Math.abs(Ka)<.01&&(lt=At.x<0?-1:1),Ka+=((ft?lt:0)-Ka)*(1-Math.exp(-Y*11)),cs.update(st),u.lighting?.update(tt,S.weather);let G=rs(tt,0),at=rs(tt,1),ht=WI(tt);x(G,at),S.countdown>2.4&&tt<20&&!S.weather&&!ft||(_.update(G,Y),_.valley.update(G,at,Y));let mt=wt!==st;if(mt){wt=st;for(let[T,k]of X)(T<st-1||T>st+2)&&(A.remove(k),X.delete(T),nt(k));for(let T=Math.max(st-1,0);T<=Math.min(st+2,406);T++)if(!X.has(T)){let k=dt.take(T);A.add(k),X.set(T,k)}dt.prepare(st+3<=406?st+3:-1)}if(vt&&mt){vt.reset(),ue.position.set(0,0,0),ue.rotation.set(0,0,0),ue.updateMatrix();for(let T of X.values())if(T.scree)for(let k of T.scree)vt.shape("scree",...k);vt.finish(),vt.visible=!!vt.parts.scree?.count}Dt?.updateCrowd(tt),It.updateRange(tt);let yt=Ti(-(At.crossSpeed||0)*.062,-.1,.1);xA+=(yt-xA)*(1-Math.exp(-Y*8)),u.reset(),u.spokes.reset(S.time),u.spray.reset(S),w.reset(),J.reset();let Bt=Math.tan(l.fov*as/360)*l.aspect,Yt=os(tt+1.4),ut=Math.sin(Yt),$t=Math.cos(Yt),Gt=G+At.x*$t,Mt=at-At.x*ut,se=At.id*4;Ta(D,se,tt,At.x,G,at);let He=D[se+3],wn=qI(tt,At.x,At.v,At.id),No=Math.atan(wn*At.v*At.v/9.81),Ri=Ti(At.v/(10+At.v)*1.4,0,1);W+=(Ti(No*.04,-.02,.02)-W)*(1-Math.exp(-Y*6));let Ja=Ce===null?1:1-Math.exp(-Y*5);ce+=((S.camera==="shoulder"?1:0)-ce)*Ja,Vt+=((S.camera==="pack"?1:0)-Vt)*Ja,le+=((l.aspect<1?70:54)+Ri*(l.aspect<1?7:12)+Vt*4-le)*(1-Math.exp(-Y*4)),Math.abs(l.fov-le)>.04&&(l.fov=le,l.updateProjectionMatrix()),Ce=Rp(Ce,He,Y);let Ls=Math.sin(Ce),Ns=Math.cos(Ce);Ra(ue,D,se,tt,0,ht);let An=l.aspect<1,Di=(An?3.86:3.27)-ce*(An?.89:.82)+Vt*1.25-Ri*(1-ce-Vt)*(An?.3:.52),Uo=ce>.01?am(At,S.group):0;zt+=(Uo-zt)*(1-Math.exp(-Y*(Uo>zt?9:3)));let Cr=ce*(1-.78*zt)*Math.min(An?.61:1.28,Math.max(0,Wa(tt)-At.x-.55)),xr=Math.atan2(Cr,Di)*(An?.8:.55),Xa=1.93-ce*(.49-.24*zt)+Vt*.86;l.position.copy(ue.position).add(xe.set(Ls*Di+Ns*Cr,Xa-ht*Di-(.32-.09*ce+.22*(1-ce-Vt))*Ri+.004*(At.drive??1)*Math.sin(At.phase*2),Ns*Di-Ls*Cr)),l.rotation.set(Math.atan(ht)-(l.aspect<1?.284:.156)+.069*Ri-Vt*.089-ce*(An?-.023:.031)-ce*zt*.065,Ce+xr+Dp(No,At.bank+(At.windLean||0),Di),W,"YXZ");let Qi=fe(l,S,Y);if(ft){let T=An?4.25:3.18,k=-lt*(An?.81:1.43);l.position.copy(ue.position).add(xe.set(-Ls*T+Ns*k,1.69+ht*T,-Ns*T-Ls*k)),l.rotation.set(-Math.atan(ht)-(An?.187:.132),Ce+as-Math.atan2(k,T)*.62,-W,"YXZ")}Ft||(p.target.position.copy(ue.position),p.position.copy(ue.position).add(xe.set(...So))),l.updateMatrixWorld(),m.setFromProjectionMatrix(K.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),ot.update(X,tt,ft,m);let hi=null;Ft||(p.updateMatrixWorld(),p.target.updateMatrixWorld(),p.shadow.updateMatrices(p),hi=p.shadow.getFrustum());let bn=S.weather||0,Za=h(bn?901:tt,l,ft||!!Qi);for(let T of X.values())T.updateVisibility(tt,ft,Za,m,hi),Ft&&(mt||bn!==z)&&(T.road.material=bn?Dn:$u);vt?.visible&&vt.parts.scree.selectRocks(m,hi);let Fi=dv(S,pt),Li=null;if(b.length=0,Fi){let T=Fi.helper;Ta(D,T.id*4,T.s,T.x),b.push(T),O.bike[T.id]=0,R[T.id]=1}for(let T=S.group.length-1;T>=0;T--){let k=S.group[ft?S.group.length-1-T:T],et=Rt*(k.s-tt);if(k!==Fi?.helper&&et>=(ft?-.25:Qi?-10:-1.35)&&et<(ft?155:170)&&k.s>=(ft?-29:0)&&(!k.finish||k===At)){let Z=k.id*4;if(k!==At){let j=rs(k.s,0),_t=rs(k.s,1);if(!Qi||et>12){let Nt=j+k.x*$t-Gt,Et=_t-k.x*ut-Mt,bt=4-Rt*(Nt*ut+Et*$t);if(bt<-1||Math.abs(Nt*$t-Et*ut)>2+bt*(Bt+.16))continue}Ta(D,Z,k.s,k.x,j,_t)}if(N.center.fromArray(D,Z),N.center.y+=.8,R[k.id]=hi?.intersectsSphere(N)?1:0,(et>16||Qi&&et<-1.35)&&!R[k.id]&&!m.intersectsSphere(N))continue;k!==At&&et<F+.65&&O.project(k.id,N.center,K,l.projectionMatrix),k.id===rt&&(Li=k),b.push(k)}}Z0(b,At,Rt,Fi?.helper),Li&&!b.includes(Li)&&(Li=null);let ja=ft?-lt:Qi||(S.camera==="shoulder"?1:0),$a=V(b,At,Fi?.helper,ja,l.aspect,Rt,O);u.closeBike=U(b,At,Rt,ja,$a,O),u.mirror=S.weather===1?H.batch:null,u.mirror?.reset(l),it&&it.batch.reset(Gt,D[se+1],Mt);for(let T of b){u.inSun=R[T.id];let k=it&&Math.abs(T.s-tt)<16?it.batch:null;_v(u,T,S,w,J,Fi,$a[T.id],k,wn,D)}it&&it.render(c),u.mirror&&H.render(c,l),u.finish(),u.spokes.finish(),w.finish(),J.finish(),bn!==z&&(z=qe.value=bn,p.color.set(bn?15267327:16769981),p.intensity=[3.52,1.48,1.96][bn],A.fog.density=[18e-5,.0016,.0032][bn],A.fog.color.set(bn?12372952:15787735),Dn.specular.set(bn?10001824:3420206),Dn.shininess=bn?52:11),u.spray.finish(),d.renderOrder=!ft&&!bn&&tt<900?-7:0,M.position.copy(l.position),M.updateMatrixWorld(),w.mesh.updateMatrixWorld(),J.mesh.updateMatrixWorld();let Po=ct&&q.sample(Y);if(Po&&c.setDrawingBufferSize(innerWidth,innerHeight,Po),c.render(A,l),P(Ri,Qi?l:null,ut,$t,ht),Li&&(Ra(ue,D,Li.id*4,Li.s),Ct.copy(ue.position),Ct.y+=1.86,Ct.project(l),Math.abs(Ct.z)<1&&Math.abs(Ct.x)<.93&&Math.abs(Ct.y)<.85))return Ct}}export{wR as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
