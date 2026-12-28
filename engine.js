import{at as nf,road as _r,length as sf}from"./race.js";var cs=40,di=new Float32Array(sf/cs*4);for(let i=0;i<di.length;i+=4){let t=i/4*(cs/5)*3,e=_r[t],n=e,s=_r[t+1],r=s;for(let o=t+3;o<=t+cs/5*3;o+=3)e=Math.min(e,_r[o]),n=Math.max(n,_r[o]),s=Math.min(s,_r[o+1]),r=Math.max(r,_r[o+1]);di[i]=e,di[i+1]=s,di[i+2]=n,di[i+3]=r}function rf(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,l=Math.floor((a-320)/cs)*cs;for(let A=l;A<=a+320;A+=cs){let c=Math.max(0,Math.min(di.length-4,A/cs*4));if(t<di[c]-n||e<di[c+1]-n||t>di[c+2]+n||e>di[c+3]+n)continue;let u=Math.min(320,A-a+cs-s);for(let f=Math.max(-320,A-a);f<=u;f+=s){if(Math.abs(f)<r)continue;let h=i+f;if(o&&(h<0||h>sf))continue;let d=t-nf(h,0),m=e-nf(h,1);if(d*d+m*m<n*n)return!1}}return!0}function of(i,t,e){return rf(i,t,e,7,5,15,!1)}function af(i,t,e){return rf(i,t,e,11,10,20,!0)}var Wf=0,ih=1,qf=2;var Xs=1,Jf=2,eo=3,Tn=0,$e=1,ne=2,Zs=0,no=1,sh=2,rh=3,oh=4,io=5;var js=100,Xf=101,Zf=102,jf=103,ol=104,$f=200,da=201,td=202,ed=203,pa=204,ga=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,cd=212,ld=213,Ad=214,Sc=0,wc=1,bc=2,Or=3,Tc=4,Rc=5,Dc=6,Qc=7,ma=0,hd=1,ud=2,Ei=0,ah=1,ch=2,lh=3,Ah=4,hh=5,uh=6,fh=7;var dh=300,yi=301,Cs=302,Ia=303,Ca=304,ze=1e3,si=1001,Fc=1002,Te=1003,so=1004;var ph=1005;var ae=1006,fd=1007;var Ue=1008;var $t=1009,gh=1010,mh=1011,Ki=1012,al=1013,ci=1014,qe=1015,tn=1016,cl=1017,ll=1018,$s=1020,ro=35902,oo=35899,Ih=1021,tr=1022,en=1023,mi=1026,Mi=1027,Ve=1028,Al=1029,An=1030,hl=1031;var ul=1033,xs=33776,Yi=33777,xa=33778,Wi=33779,ao=35840,fl=35841,_s=35842,er=35843,co=36196,nr=37492,ir=37496,lo=37488,Ao=37489,sr=37490,ho=37491,qi=37808,dl=37809,pl=37810,gl=37811,Es=37812,ml=37813,Il=37814,Cl=37815,xl=37816,_l=37817,El=37818,yl=37819,Ml=37820,vl=37821,ys=36492,Bl=36494,uo=36495,fo=36283,po=36284,rr=36285,go=36286;var Yo=2300,Lc=2301,vc=2302,WA=2303,qA=2400,JA=2401,XA=2402;var dd=3200,Ch=3201;var mo=0,pd=1,Wn="",ge="srgb",ks="srgb-linear",Gr="linear",Be="srgb";var Bc=7680;var gd=519,md=512,Id=513,Cd=514,xh=515,xd=516,_d=517,_h=518,Eh=519,yh=35044,Ke=35048;var Mh="300 es",kn=2e3,kr=2001;function WI(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qI={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qI.Float16Array=Float16Array);function JI(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=zr("canvas");return i.style.display="block",i}var cf={},Hr=null;function Wo(...i){let t="THREE."+i.shift();Hr?Hr("log",t,...i):console.log(t,...i)}function yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=yd(i);let t="THREE."+i.shift();if(Hr)Hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=yd(i);let t="THREE."+i.shift();if(Hr)Hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in cf||(cf[t]=!0,Jt(...i))}function Md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[Sc]:Sc,[bc]:Dc,[Tc]:Tc,[Or]:Rc,[wc]:wc,[Dc]:bc,[Qc]:Qc,[Rc]:Or},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,zo=Math.PI/180,Vr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function XI(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ZI(i,t,e){return i!==t?(e-i)/(t-i):0}function Ho(i,t,e){return(1-e)*i+e*t}function jI(i,t,e,n){return Ho(i,t,1-Math.exp(-e*n))}function $I(i,t=1){return t-Math.abs(vh(i,t*2)-t)}function t1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function e1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function n1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function i1(i,t){return i+Math.random()*(t-i)}function s1(i){return i*(.5-Math.random())}function r1(i){i!==void 0&&(lf=i);let t=lf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function o1(i){return i*zo}function a1(i){return i*Vr}function c1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function l1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function _a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function A1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),A=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),h=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*u,l*f,a*A);break;case"YZY":i.set(l*f,a*c,l*u,a*A);break;case"ZXZ":i.set(l*u,l*f,a*c,a*A);break;case"XZX":i.set(a*c,l*d,l*h,a*A);break;case"YXY":i.set(l*h,a*c,l*d,a*A);break;case"ZYZ":i.set(l*d,l*h,a*c,a*A);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nn={DEG2RAD:zo,RAD2DEG:Vr,generateUUID:Ms,clamp:Ae,euclideanModulo:vh,mapLinear:XI,inverseLerp:ZI,lerp:Ho,damp:jI,pingpong:$I,smoothstep:t1,smootherstep:e1,randInt:n1,randFloat:i1,randFloatSpread:s1,seededRandom:r1,degToRad:o1,radToDeg:a1,isPowerOfTwo:c1,ceilPowerOfTwo:l1,floorPowerOfTwo:_a,setQuaternionFromProperEuler:A1,normalize:Sh,denormalize:Bh},St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],A=n[s+1],c=n[s+2],u=n[s+3],f=r[o+0],h=r[o+1],d=r[o+2],m=r[o+3];if(u!==m||l!==f||A!==h||c!==d){let p=l*f+A*h+c*d+u*m;p<0&&(f=-f,h=-h,d=-d,m=-m,p=-p);let g=1-a;if(p<.9995){let C=Math.acos(p),E=Math.sin(C);g=Math.sin(g*C)/E,a=Math.sin(a*C)/E,l=l*g+f*a,A=A*g+h*a,c=c*g+d*a,u=u*g+m*a}else{l=l*g+f*a,A=A*g+h*a,c=c*g+d*a,u=u*g+m*a;let C=1/Math.sqrt(l*l+A*A+c*c+u*u);l*=C,A*=C,c*=C,u*=C}}t[e]=l,t[e+1]=A,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],A=n[s+2],c=n[s+3],u=r[o],f=r[o+1],h=r[o+2],d=r[o+3];return t[e]=a*d+c*u+l*h-A*f,t[e+1]=l*d+c*f+A*u-a*h,t[e+2]=A*d+c*h+a*f-l*u,t[e+3]=c*d-a*u-l*f-A*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,A=a(n/2),c=a(s/2),u=a(r/2),f=l(n/2),h=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*c*u+A*h*d,this._y=A*h*u-f*c*d,this._z=A*c*d+f*h*u,this._w=A*c*u-f*h*d;break;case"YXZ":this._x=f*c*u+A*h*d,this._y=A*h*u-f*c*d,this._z=A*c*d-f*h*u,this._w=A*c*u+f*h*d;break;case"ZXY":this._x=f*c*u-A*h*d,this._y=A*h*u+f*c*d,this._z=A*c*d+f*h*u,this._w=A*c*u-f*h*d;break;case"ZYX":this._x=f*c*u-A*h*d,this._y=A*h*u+f*c*d,this._z=A*c*d-f*h*u,this._w=A*c*u+f*h*d;break;case"YZX":this._x=f*c*u+A*h*d,this._y=A*h*u+f*c*d,this._z=A*c*d-f*h*u,this._w=A*c*u-f*h*d;break;case"XZY":this._x=f*c*u-A*h*d,this._y=A*h*u-f*c*d,this._z=A*c*d+f*h*u,this._w=A*c*u+f*h*d;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],A=e[2],c=e[6],u=e[10],f=n+a+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-A)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+A)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-A)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+A)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,A=e._z,c=e._w;return this._x=n*c+o*a+s*A-r*l,this._y=s*c+o*l+r*a-n*A,this._z=r*c+o*A+n*l-s*a,this._w=o*c-n*a-s*l-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let A=Math.acos(a),c=Math.sin(A);l=Math.sin(l*A)/c,e=Math.sin(e*A)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,A=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*A+o*u-a*c,this.y=n+l*c+a*A-r*u,this.z=s+l*u+r*c-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return EA.copy(this).projectOnVector(t),this.sub(EA)}reflect(t){return this.sub(EA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},EA=new F,Af=new Me,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A)}set(t,e,n,s,r,o,a,l,A){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],A=n[1],c=n[4],u=n[7],f=n[2],h=n[5],d=n[8],m=s[0],p=s[3],g=s[6],C=s[1],E=s[4],x=s[7],_=s[2],y=s[5],I=s[8];return r[0]=o*m+a*C+l*_,r[3]=o*p+a*E+l*y,r[6]=o*g+a*x+l*I,r[1]=A*m+c*C+u*_,r[4]=A*p+c*E+u*y,r[7]=A*g+c*x+u*I,r[2]=f*m+h*C+d*_,r[5]=f*p+h*E+d*y,r[8]=f*g+h*x+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8];return e*o*c-e*a*A-n*r*c+n*a*l+s*r*A-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],u=c*o-a*A,f=a*l-c*r,h=A*r-o*l,d=e*u+n*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(s*A-c*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(c*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=h*m,t[7]=(n*l-A*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),A=Math.sin(r);return this.set(n*l,n*A,-n*(l*o+A*a)+o+t,-s*A,s*l,-s*(-A*o+l*a)+a+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yA.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yA.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yA=new te,hf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h1(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var pe=h1();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Er===void 0&&(Er=zr("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u1=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(MA(s[o].image)):r.push(MA(s[o]))}else r=MA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function MA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var f1=0,vA=new F,We=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=ae,o=Ue,a=en,l=$t,A=i.DEFAULT_ANISOTROPY,c=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Ms(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vA).x}get height(){return this.source.getSize(vA).y}get depth(){return this.source.getSize(vA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=dh;We.DEFAULT_ANISOTROPY=1;var Qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,A=l[0],c=l[4],u=l[8],f=l[1],h=l[5],d=l[9],m=l[2],p=l[6],g=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+p)<.1&&Math.abs(A+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(A+1)/2,x=(h+1)/2,_=(g+1)/2,y=(c+f)/4,I=(u+m)/4,M=(d+p)/4;return E>x&&E>_?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=I/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=I/r,s=M/r),this.set(n,s,r,e),this}let C=Math.sqrt((p-d)*(p-d)+(u-m)*(u-m)+(f-c)*(f-c));return Math.abs(C)<.001&&(C=1),this.x=(p-d)/C,this.y=(u-m)/C,this.z=(f-c)/C,this.w=Math.acos((A+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kr=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,A,c,u,f,h,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A,c,u,f,h,d,m,p)}set(t,e,n,s,r,o,a,l,A,c,u,f,h,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=A,g[6]=c,g[10]=u,g[14]=f,g[3]=h,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),A=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,h=o*u,d=a*c,m=a*u;e[0]=l*c,e[4]=-l*u,e[8]=A,e[1]=h+d*A,e[5]=f-m*A,e[9]=-a*l,e[2]=m-f*A,e[6]=d+h*A,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,h=l*u,d=A*c,m=A*u;e[0]=f+m*a,e[4]=d*a-h,e[8]=o*A,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=h*a-d,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,h=l*u,d=A*c,m=A*u;e[0]=f-m*a,e[4]=-o*u,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*c,e[9]=m-f*a,e[2]=-o*A,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,h=o*u,d=a*c,m=a*u;e[0]=l*c,e[4]=d*A-h,e[8]=f*A+m,e[1]=l*u,e[5]=m*A+f,e[9]=h*A-d,e[2]=-A,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*A,d=a*l,m=a*A;e[0]=l*c,e[4]=m-f*u,e[8]=d*u+h,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-A*c,e[6]=h*u+d,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*l,h=o*A,d=a*l,m=a*A;e[0]=l*c,e[4]=-u,e[8]=A*c,e[1]=f*u+m,e[5]=o*c,e[9]=h*u-d,e[2]=d*u-h,e[6]=a*c,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d1,t,p1)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ls.crossVectors(n,Fn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ls.crossVectors(n,Fn)),ls.normalize(),Za.crossVectors(Fn,ls),s[0]=ls.x,s[4]=Za.x,s[8]=Fn.x,s[1]=ls.y,s[5]=Za.y,s[9]=Fn.y,s[2]=ls.z,s[6]=Za.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],A=n[12],c=n[1],u=n[5],f=n[9],h=n[13],d=n[2],m=n[6],p=n[10],g=n[14],C=n[3],E=n[7],x=n[11],_=n[15],y=s[0],I=s[4],M=s[8],v=s[12],B=s[1],b=s[5],w=s[9],R=s[13],Q=s[2],L=s[6],U=s[10],N=s[14],V=s[3],P=s[7],z=s[11],J=s[15];return r[0]=o*y+a*B+l*Q+A*V,r[4]=o*I+a*b+l*L+A*P,r[8]=o*M+a*w+l*U+A*z,r[12]=o*v+a*R+l*N+A*J,r[1]=c*y+u*B+f*Q+h*V,r[5]=c*I+u*b+f*L+h*P,r[9]=c*M+u*w+f*U+h*z,r[13]=c*v+u*R+f*N+h*J,r[2]=d*y+m*B+p*Q+g*V,r[6]=d*I+m*b+p*L+g*P,r[10]=d*M+m*w+p*U+g*z,r[14]=d*v+m*R+p*N+g*J,r[3]=C*y+E*B+x*Q+_*V,r[7]=C*I+E*b+x*L+_*P,r[11]=C*M+E*w+x*U+_*z,r[15]=C*v+E*R+x*N+_*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],A=t[13],c=t[2],u=t[6],f=t[10],h=t[14],d=t[3],m=t[7],p=t[11],g=t[15],C=l*h-A*f,E=a*h-A*u,x=a*f-l*u,_=o*h-A*c,y=o*f-l*c,I=o*u-a*c;return e*(m*C-p*E+g*x)-n*(d*C-p*_+g*y)+s*(d*E-m*_+g*I)-r*(d*x-m*y+p*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],A=t[6],c=t[10];return e*(o*c-a*A)-n*(r*c-a*l)+s*(r*A-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],u=t[9],f=t[10],h=t[11],d=t[12],m=t[13],p=t[14],g=t[15],C=e*a-n*o,E=e*l-s*o,x=e*A-r*o,_=n*l-s*a,y=n*A-r*a,I=s*A-r*l,M=c*m-u*d,v=c*p-f*d,B=c*g-h*d,b=u*p-f*m,w=u*g-h*m,R=f*g-h*p,Q=C*R-E*w+x*b+_*B-y*v+I*M;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/Q;return t[0]=(a*R-l*w+A*b)*L,t[1]=(s*w-n*R-r*b)*L,t[2]=(m*I-p*y+g*_)*L,t[3]=(f*y-u*I-h*_)*L,t[4]=(l*B-o*R-A*v)*L,t[5]=(e*R-s*B+r*v)*L,t[6]=(p*x-d*I-g*E)*L,t[7]=(c*I-f*x+h*E)*L,t[8]=(o*w-a*B+A*M)*L,t[9]=(n*B-e*w-r*M)*L,t[10]=(d*y-m*x+g*C)*L,t[11]=(u*x-c*y-h*C)*L,t[12]=(a*v-o*b-l*M)*L,t[13]=(e*b-n*v+s*M)*L,t[14]=(m*E-d*_-p*C)*L,t[15]=(c*_-u*E+f*C)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,A=r*o,c=r*a;return this.set(A*o+n,A*a-s*l,A*l+s*a,0,A*a+s*l,c*a+n,c*l-s*o,0,A*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,A=r+r,c=o+o,u=a+a,f=r*A,h=r*c,d=r*u,m=o*c,p=o*u,g=a*u,C=l*A,E=l*c,x=l*u,_=n.x,y=n.y,I=n.z;return s[0]=(1-(m+g))*_,s[1]=(h+x)*_,s[2]=(d-E)*_,s[3]=0,s[4]=(h-x)*y,s[5]=(1-(f+g))*y,s[6]=(p+C)*y,s[7]=0,s[8]=(d+E)*I,s[9]=(p-C)*I,s[10]=(1-(f+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let A=1/o,c=1/a,u=1/l;return $n.elements[0]*=A,$n.elements[1]*=A,$n.elements[2]*=A,$n.elements[4]*=c,$n.elements[5]*=c,$n.elements[6]*=c,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=kn,l=!1){let A=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,m;if(l)d=r/(o-r),m=o*r/(o-r);else if(a===kn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===kr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=f,A[12]=0,A[1]=0,A[5]=u,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,l=!1){let A=this.elements,c=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),d,m;if(l)d=1/(o-r),m=o/(o-r);else if(a===kn)d=-2/(o-r),m=-(o+r)/(o-r);else if(a===kr)d=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=0,A[12]=f,A[1]=0,A[5]=u,A[9]=0,A[13]=h,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},yr=new F,$n=new ee,d1=new F(0,0,0),p1=new F(1,1,1),ls=new F,Za=new F,Fn=new F,ff=new ee,df=new Me,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],A=s[5],c=s[9],u=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,A),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,A)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g1=0,pf=new F,Mr=new Me,Fi=new ee,ja=new F,No=new F,m1=new F,I1=new Me,gf=new F(1,0,0),mf=new F(0,1,0),If=new F(0,0,1),Cf={type:"added"},C1={type:"removed"},vr={type:"childadded",child:null},BA={type:"childremoved",child:null},SA=!0,wA=!0,fn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new un,n=new Me,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new te}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=SA,this.matrixWorldAutoUpdate=wA,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(If,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(If,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(No,ja,this.up):Fi.lookAt(ja,No,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Fi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),vr.child=t,this.dispatchEvent(vr),vr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C1),BA.child=t,this.dispatchEvent(BA),BA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,m1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,I1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let A=0,c=l.length;A<c;A++){let u=l[A];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,A=this.material.length;l<A;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),A=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),A.length>0&&(n.textures=A),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let A in a){let c=a[A];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),SA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),SA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wA=t}};fn.DEFAULT_UP=new F(0,1,0);var Hn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(A,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let c=A.joints["index-finger-tip"],u=A.joints["thumb-tip"],f=c.position.distanceTo(u.position),h=.02,d=.005;A.inputState.pinching&&f>h+d?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&f<=h-d&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function bA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=vh(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bA(o,r,t+1/3),this.g=bA(o,r,t),this.b=bA(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=Bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return pe.workingToColorSpace(In.copy(this),t),Math.round(Ae(In.r*255,0,255))*65536+Math.round(Ae(In.g*255,0,255))*256+Math.round(Ae(In.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,A,c=(a+o)/2;if(a===o)l=0,A=0;else{let u=o-a;switch(A=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=A,t.l=c,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ge){pe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Ns),ti.s===0&&(ti.h=Ns.h),Ns.s===0&&(Ns.h=ti.h);let n=Ho(ti.h,Ns.h,e),s=Ho(ti.s,Ns.s,e),r=Ho(ti.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new _t;_t.NAMES=Bd;var Jo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ki=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new F,Li=new F,TA=new F,Ni=new F,Br=new F,Sr=new F,xf=new F,RA=new F,DA=new F,QA=new F,FA=new Qe,LA=new Qe,NA=new Qe,Xo=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Li.subVectors(n,e),TA.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Li),l=ei.dot(TA),A=Li.dot(Li),c=Li.dot(TA),u=o*A-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(A*l-a*c)*f,d=(o*c-a*l)*f;return r.set(1-h-d,d,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return FA.setScalar(0),LA.setScalar(0),NA.setScalar(0),FA.fromBufferAttribute(t,e),LA.fromBufferAttribute(t,n),NA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(FA,r.x),o.addScaledVector(LA,r.y),o.addScaledVector(NA,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Li.subVectors(t,e),ei.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),Sr.subVectors(r,n),RA.subVectors(t,n);let l=Br.dot(RA),A=Sr.dot(RA);if(l<=0&&A<=0)return e.copy(n);DA.subVectors(t,s);let c=Br.dot(DA),u=Sr.dot(DA);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*A;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Br,o);QA.subVectors(t,r);let h=Br.dot(QA),d=Sr.dot(QA);if(d>=0&&h<=d)return e.copy(r);let m=h*A-l*d;if(m<=0&&A>=0&&d<=0)return a=A/(A-d),e.copy(n).addScaledVector(Sr,a);let p=c*d-h*u;if(p<=0&&u-c>=0&&h-d>=0)return xf.subVectors(r,s),a=(u-c)/(u-c+(h-d)),e.copy(s).addScaledVector(xf,a);let g=1/(p+m+f);return o=m*g,a=f*g,e.copy(n).addScaledVector(Br,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Uo),tc.subVectors(this.max,Uo),wr.subVectors(t.a,Uo),br.subVectors(t.b,Uo),Tr.subVectors(t.c,Uo),!UA(_1,wr,br,Tr,tc)))return!1;As.subVectors(br,wr),hs.subVectors(Tr,br),Us.subVectors(wr,Tr);let e=[0,-As.z,As.y,0,-hs.z,hs.y,0,-Us.z,Us.y,As.z,0,-As.x,hs.z,0,-hs.x,Us.z,0,-Us.x,-As.y,As.x,0,-hs.y,hs.x,0,-Us.y,Us.x,0];return UA(e,wr,br,Tr,tc)?(ec.crossVectors(As,hs),e=[ec.x,ec.y,ec.z],UA(e,wr,br,Tr,tc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new F,new F,new F,new F,new F,new F,new F,new F],ni=new F,$a=new Ci,wr=new F,br=new F,Tr=new F,As=new F,hs=new F,Us=new F,Uo=new F,tc=new F,ec=new F,Ps=new F,_1=[1,0,0,0,1,0,0,0,1];function UA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),A=e.dot(Ps),c=n.dot(Ps);if(Math.max(-Math.max(l,A,c),Math.min(l,A,c))>a)return!1}return!0}var Xe=new F,nc=new St,E1=0,Ht=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sh(t,this.array)}};var fs=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pt=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}},y1=new Ci,Po=new F,PA=new F,ri=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):y1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(PA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(PA)),this.expandByPoint(Po.copy(t.center).sub(PA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},M1=0,Gn=new ee,OA=new fn,Rr=new F,Ln=new Ci,Oo=new Ci,pi=new F,ic=new F,sc=new F,Ft=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(WI(t)?qr:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return OA.lookAt(t),OA.updateMatrix(),this.applyMatrix4(OA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,Ln.min),sc.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(sc)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(ic.addVectors(Ln.min,Oo.min),sc.addVectors(Ln.max,Oo.max),Ln.expandByPoint(ic),Ln.expandByPoint(sc)):(Ln.expandByPoint(Oo.min),Ln.expandByPoint(Oo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let A=0,c=a.count;A<c;A++)pi.fromBufferAttribute(a,A),l&&(Rr.fromBufferAttribute(t,A),pi.add(Rr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],A=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new F,l[v]=new F;let c=new F,u=new F,f=new F,h=new St,d=new St,m=new St,p=new F,g=new F;function C(v,B,b){A[v]=A[B]=A[b]=1,c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,b),h.fromBufferAttribute(r,v),d.fromBufferAttribute(r,B),m.fromBufferAttribute(r,b),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(w),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(w),a[v].add(p),a[B].add(p),a[b].add(p),l[v].add(g),l[B].add(g),l[b].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let v=0,B=E.length;v<B;++v){let b=E[v],w=b.start,R=b.count;for(let Q=w,L=Math.min(t.count,w+R);Q<L;Q+=3)C(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new F,_=new F,y=new F,I=new F;function M(v){y.fromBufferAttribute(s,v),I.copy(y);let B=a[v];x.copy(B),x.sub(y.multiplyScalar(y.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(I.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(I,x).normalize()),_.crossVectors(I,B);let w=_.dot(l[v])<0?-1:1;o.setXYZW(v,x.x,x.y,x.z,w)}for(let v=0,B=n.count;v<B;++v)A[v]&&M(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,A=new F,c=new F,u=new F;if(t)for(let f=0,h=t.count;f<h;f+=3){let d=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,m),A.fromBufferAttribute(n,p),a.add(c),l.add(c),A.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,A.x,A.y,A.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let A=a.array,c=a.itemSize,u=a.normalized,f=new A.constructor(l.length*c),h=0,d=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?h=l[m]*a.data.stride+a.offset:h=l[m]*c;for(let g=0;g<c;g++)f[d++]=A[h++]}return new Ht(f,c,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],A=t(l,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let l=[],A=r[a];for(let c=0,u=A.length;c<u;c++){let f=A[c],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let A in l)l[A]!==void 0&&(t[A]=l[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let A=n[l];t.data.attributes[l]=A.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let A=this.morphAttributes[l],c=[];for(let u=0,f=A.length;u<f;u++){let h=A[u];c.push(h.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let c=s[A];this.setAttribute(A,c.clone(e))}let r=t.morphAttributes;for(let A in r){let c=[],u=r[A];for(let f=0,h=u.length;f<h;f++)c.push(u[f].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,c=o.length;A<c;A++){let u=o[A];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _f(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new F,Nn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ht(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sh(t,this.data.array)}},GA=new F,v1=new F,B1=new te,ii=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=GA.subVectors(n,e).cross(v1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(GA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B1.getNormalMatrix(t),s=this.coplanarPoint(GA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},S1=0,oi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=no,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ga,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new F,kA=new F,rc=new F,oc=new F,Jr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kA.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),oc.copy(this.origin).sub(kA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rc),a=oc.dot(this.direction),l=-oc.dot(rc),A=oc.lengthSq(),c=Math.abs(1-o*o),u,f,h,d;if(c>0)if(u=o*l-a,f=o*a-l,d=r*c,u>=0)if(f>=-d)if(f<=d){let m=1/c;u*=m,f*=m,h=u*(u+o*f+2*a)+f*(o*u+f+2*l)+A}else f=r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*l)+A;else f=-r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*l)+A;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),h=-u*u+f*(f+2*l)+A):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+A):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),h=-u*u+f*(f+2*l)+A);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*l)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kA).addScaledVector(rc,f),h}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,A=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return A>=0?(n=(t.min.x-f.x)*A,s=(t.max.x-f.x)*A):(n=(t.max.x-f.x)*A,s=(t.min.x-f.x)*A),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,A=a.y,c=a.z,u=t.x-o.x,f=t.y-o.y,h=t.z-o.z,d=e.x-o.x,m=e.y-o.y,p=e.z-o.z,g=n.x-o.x,C=n.y-o.y,E=n.z-o.z,x=Math.abs(l),_=Math.abs(A),y=Math.abs(c),I,M,v,B,b,w,R,Q,L,U,N,V;if(x>=_&&x>=y?(v=l,w=u,L=d,V=g,l>=0?(I=A,M=c,B=f,b=h,R=m,Q=p,U=C,N=E):(I=c,M=A,B=h,b=f,R=p,Q=m,U=E,N=C)):_>=y?(v=A,w=f,L=m,V=C,A>=0?(I=c,M=l,B=h,b=u,R=p,Q=d,U=E,N=g):(I=l,M=c,B=u,b=h,R=d,Q=p,U=g,N=E)):(v=c,w=h,L=p,V=E,c>=0?(I=l,M=A,B=u,b=f,R=d,Q=m,U=g,N=C):(I=A,M=l,B=f,b=u,R=m,Q=d,U=C,N=g)),v===0)return null;let P=I/v,z=M/v,J=1/v,Z=B-P*w,nt=b-z*w,H=R-P*L,O=Q-z*L,k=U-P*V,j=N-z*V,Y=k*O-j*H,it=Z*j-nt*k,ut=H*nt-O*Z;if(s){if(Y<0||it<0||ut<0)return null}else if((Y<0||it<0||ut<0)&&(Y>0||it>0||ut>0))return null;let ot=Y+it+ut;if(ot===0)return null;let mt=J*(Y*w+it*L+ut*V);return(ot>0?mt<0:mt>0)?null:this.at(mt/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ef=new ee,Os=new Jr,ac=new ri,yf=new F,cc=new F,lc=new F,Ac=new F,Mf=new F,vf=new F,Bf=new F,hc=new St,uc=new St,fc=new St,zA=new Qe,dc=new Qe,Sf=new F,pc=new F,qt=class extends fn{constructor(t=new Ft,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){dc.setScalar(0);for(let A=0,c=o.length;A<c;A++){let u=l[A];u!==0&&(zA.fromBufferAttribute(o[A],e),a?dc.addScaledVector(zA,u):dc.addScaledVector(zA.sub(n),u))}n.add(dc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(ac.containsPoint(Os.origin)===!1&&(Os.intersectSphere(ac,yf)===null||Os.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(Ef.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,A=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),E=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,_=E;x<_;x+=3){let y=a.getX(x),I=a.getX(x+1),M=a.getX(x+2);s=gc(this,g,t,n,A,c,u,y,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(a.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=a.getX(p),E=a.getX(p+1),x=a.getX(p+2);s=gc(this,o,t,n,A,c,u,C,E,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),E=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,_=E;x<_;x+=3){let y=x,I=x+1,M=x+2;s=gc(this,g,t,n,A,c,u,y,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=p,E=p+1,x=p+2;s=gc(this,o,t,n,A,c,u,C,E,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function w1(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Tn,a),l===null)return null;pc.copy(a),pc.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(pc);return A<e.near||A>e.far?null:{distance:A,point:pc.clone(),object:i}}function gc(i,t,e,n,s,r,o,a,l,A){i.getVertexAttribute("position",a,cc),i.getVertexAttribute("position",l,lc),i.getVertexAttribute("position",A,Ac);let c=w1(i,t,e,n,cc,lc,Ac,Sf);if(c){let u=new F;Xo.getBarycoord(Sf,cc,lc,Ac,u),s&&(i.getVertexAttribute("uv",a,hc),i.getVertexAttribute("uv",l,uc),i.getVertexAttribute("uv",A,fc),c.uv=new St().addScaledVector(hc,u.x).addScaledVector(uc,u.y).addScaledVector(fc,u.z)),r&&(i.getVertexAttribute("uv1",a,hc),i.getVertexAttribute("uv1",l,uc),i.getVertexAttribute("uv1",A,fc),c.uv1=new St().addScaledVector(hc,u.x).addScaledVector(uc,u.y).addScaledVector(fc,u.z)),o&&(i.getVertexAttribute("normal",a,Mf),i.getVertexAttribute("normal",l,vf),i.getVertexAttribute("normal",A,Bf),c.normal=new F().addScaledVector(Mf,u.x).addScaledVector(vf,u.y).addScaledVector(Bf,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:A,normal:new F,materialIndex:0};Xo.getNormal(cc,lc,Ac,f.normal),c.face=f,c.barycoord=u}return c}var Fe=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,A=Te,c=Te,u,f){super(null,o,a,l,A,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new ee,wf=new ee,mc=[],bf=new Ci,b1=new ee,Go=new qt,ko=new ri,Vs=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),bf.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),ko.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),wf.multiplyMatrices(n,Dr),Go.matrixWorld=wf,Go.raycast(t,mc);for(let o=0,a=mc.length;o<a;o++){let l=mc[o];l.instanceId=r,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fe(new Float32Array(s*this.count),s,this.count,Ve,qe));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new ri,T1=new St(.5,.5),Ic=new F,xi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],A=r[3],c=r[4],u=r[5],f=r[6],h=r[7],d=r[8],m=r[9],p=r[10],g=r[11],C=r[12],E=r[13],x=r[14],_=r[15];if(s[0].setComponents(A-o,h-c,g-d,_-C).normalize(),s[1].setComponents(A+o,h+c,g+d,_+C).normalize(),s[2].setComponents(A+a,h+u,g+m,_+E).normalize(),s[3].setComponents(A-a,h-u,g-m,_-E).normalize(),n)s[4].setComponents(l,f,p,x).normalize(),s[5].setComponents(A-l,h-f,g-p,_-x).normalize();else if(s[4].setComponents(A-l,h-f,g-p,_-x).normalize(),e===kn)s[5].setComponents(A+l,h+f,g+p,_+x).normalize();else if(e===kr)s[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=T1.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ic.x=s.normal.x>0?t.max.x:t.min.x,Ic.y=s.normal.y>0?t.max.y:t.min.y,Ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new ee,Pc=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xr=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rf=new ee,ZA=new Jr,Cc=new ri,xc=new F,Zo=class extends fn{constructor(t=new Ft,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,t.ray.intersectsSphere(Cc)===!1)return;Rf.copy(s).invert(),ZA.copy(t.ray).applyMatrix4(Rf);let a=r/s.getMaxScaleOnAxis(),l=a*a,A=n.index,u=n.attributes.position;if(A!==null){let f=Math.max(0,o.start),h=Math.min(A.count,o.start+o.count);for(let d=f,m=h;d<m;d++){let p=A.getX(d);xc.fromBufferAttribute(u,p),Df(xc,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let d=f,m=h;d<m;d++)xc.fromBufferAttribute(u,d),Df(xc,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Df(i,t,e,n,s,r,o){let a=ZA.distanceSqToPoint(i);if(a<e){let l=new F;ZA.closestPointToPoint(i,l),l.applyMatrix4(n);let A=s.ray.origin.distanceTo(l);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jo=class extends We{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Te,this.minFilter=Te,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this}},ds=class extends We{constructor(t=[],e,n,s,r,o,a,l,A,c,u,f){super(null,o,a,l,A,c,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},$o=class extends ds{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=si,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Zr=class extends ds{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,yi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ta=class extends We{constructor(t=[],e=yi,n,s,r,o,a,l,A,c){super(t,e,n,s,r,o,a,l,A,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends We{constructor(t,e,n,s,r,o,a,l,A){super(t,e,n,s,r,o,a,l,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends We{constructor(t,e,n=ci,s,r,o,a=Te,l=Te,A,c=mi,u=1){if(c!==mi&&c!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,c,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends zi{constructor(t,e=ci,n=yi,s,r,o=Te,a=Te,l,A=mi){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,A),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends Ft{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],A=[],c=[],u=[],f=0,h=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(A,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2));function d(m,p,g,C,E,x,_,y,I,M,v){let B=x/I,b=_/M,w=x/2,R=_/2,Q=y/2,L=I+1,U=M+1,N=0,V=0,P=new F;for(let z=0;z<U;z++){let J=z*b-R;for(let Z=0;Z<L;Z++){let nt=Z*B-w;P[m]=nt*C,P[p]=J*E,P[g]=Q,A.push(P.x,P.y,P.z),P[m]=0,P[p]=0,P[g]=y>0?1:-1,c.push(P.x,P.y,P.z),u.push(Z/I),u.push(1-z/M),N+=1}}for(let z=0;z<M;z++)for(let J=0;J<I;J++){let Z=f+J+L*z,nt=f+J+L*(z+1),H=f+(J+1)+L*(z+1),O=f+(J+1)+L*z;l.push(Z,nt,O),l.push(nt,H,O),V+=6}a.addGroup(h,V,v),h+=V,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ia=class i extends Ft{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],A=new F,c=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let h=n+u/e*s;A.x=t*Math.cos(h),A.y=t*Math.sin(h),o.push(A.x,A.y,A.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class i extends Ft{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let A=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],h=[],d=0,m=[],p=n/2,g=0;C(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function C(){let x=new F,_=new F,y=0,I=(e-t)/n;for(let M=0;M<=r;M++){let v=[],B=M/r,b=B*(e-t)+t;for(let w=0;w<=s;w++){let R=w/s,Q=R*l+a,L=Math.sin(Q),U=Math.cos(Q);_.x=b*L,_.y=-B*n+p,_.z=b*U,u.push(_.x,_.y,_.z),x.set(L,I,U).normalize(),f.push(x.x,x.y,x.z),h.push(R,1-B),v.push(d++)}m.push(v)}for(let M=0;M<s;M++)for(let v=0;v<r;v++){let B=m[v][M],b=m[v+1][M],w=m[v+1][M+1],R=m[v][M+1];(t>0||v!==0)&&(c.push(B,b,R),y+=3),(e>0||v!==r-1)&&(c.push(b,w,R),y+=3)}A.addGroup(g,y,0),g+=y}function E(x){let _=d,y=new St,I=new F,M=0,v=x===!0?t:e,B=x===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,p*B,0),f.push(0,B,0),h.push(.5,.5),d++;let b=d;for(let w=0;w<=s;w++){let Q=w/s*l+a,L=Math.cos(Q),U=Math.sin(Q);I.x=v*U,I.y=p*B,I.z=v*L,u.push(I.x,I.y,I.z),f.push(0,B,0),y.x=L*.5+.5,y.y=U*.5*B+.5,h.push(y.x,y.y),d++}for(let w=0;w<s;w++){let R=_+w,Q=b+w;x===!0?c.push(Q,Q+1,R):c.push(Q+1,Q,R),M+=3}A.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,A;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],f=n[s+1]-c,h=(o-c)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ee;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let A=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=A&&(A=c,n.set(1,0,0)),u<=A&&(A=u,n.set(0,1,0)),f<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ae(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,d))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Ae(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],h*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,h=A-this.aY;l=f*c-h*u+this.aX,A=f*u+h*c+this.aY}return n.set(l,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends ra{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,A){s(o,a,A*(a-r),A*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,A,c,u){let f=(o-r)/A-(a-r)/(A+c)+(a-o)/c,h=(a-o)/c-(l-o)/(c+u)+(l-a)/u;f*=c,h*=c,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qf=new F,Ff=new F,HA=new wh,VA=new wh,KA=new wh,Kn=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let A,c;this.closed||a>0?A=s[(a-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),A=Ff);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(A.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(c),h);m<1e-4&&(m=1),d<1e-4&&(d=m),p<1e-4&&(p=m),HA.initNonuniformCatmullRom(A.x,u.x,f.x,c.x,d,m,p),VA.initNonuniformCatmullRom(A.y,u.y,f.y,c.y,d,m,p),KA.initNonuniformCatmullRom(A.z,u.z,f.z,c.z,d,m,p)}else this.curveType==="catmullrom"&&(HA.initCatmullRom(A.x,u.x,f.x,c.x,this.tension),VA.initCatmullRom(A.y,u.y,f.y,c.y,this.tension),KA.initCatmullRom(A.z,u.z,f.z,c.z,this.tension));return n.set(HA.calc(l),VA.calc(l),KA.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function R1(i,t){let e=1-i;return e*e*t}function D1(i,t){return 2*(1-i)*i*t}function Q1(i,t){return i*i*t}function Vo(i,t,e,n){return R1(i,t)+D1(i,e)+Q1(i,n)}function F1(i,t){let e=1-i;return e*e*e*t}function L1(i,t){let e=1-i;return 3*e*e*i*t}function N1(i,t){return 3*(1-i)*i*i*t}function U1(i,t){return i*i*i*t}function Ko(i,t,e,n,s){return F1(i,t)+L1(i,e)+N1(i,n)+U1(i,s)}var Gc=class extends Vn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kc=class extends Vn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y),Ko(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zc=class extends Vn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends Vn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends Vn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,s.x,r.x,o.x),Vo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Vn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,s.x,r.x,o.x),Vo(t,s.y,r.y,o.y),Vo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],A=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lf(a,l.x,A.x,c.x,u.x),Lf(a,l.y,A.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},P1=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:Kn,CubicBezierCurve:Gc,CubicBezierCurve3:kc,EllipseCurve:ra,LineCurve:zc,LineCurve3:Hc,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:oa,SplineCurve:Kc});var ps=class i extends Ft{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],A=[],c=1/e,u=new F,f=new St,h=new F,d=new F,m=new F,p=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,m.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,d.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),l.push(h.x,h.y,h.z),m.copy(d)}for(let C=0;C<=e;C++){let E=n+C*c*s,x=Math.sin(E),_=Math.cos(E);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*_,o.push(u.x,u.y,u.z),f.x=C/e,f.y=y/(t.length-1),a.push(f.x,f.y);let I=l[3*y+0]*x,M=l[3*y+1],v=l[3*y+0]*_;A.push(I,M,v)}}for(let C=0;C<e;C++)for(let E=0;E<t.length-1;E++){let x=E+C*t.length,_=x,y=x+t.length,I=x+t.length+1,M=x+1;r.push(_,y,M),r.push(I,M,y)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class i extends Ft{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),A=a+1,c=l+1,u=t/a,f=e/l,h=[],d=[],m=[],p=[];for(let g=0;g<c;g++){let C=g*f-o;for(let E=0;E<A;E++){let x=E*u-r;d.push(x,-C,0),m.push(0,0,1),p.push(E/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<a;C++){let E=C+A*g,x=C+A*(g+1),_=C+1+A*(g+1),y=C+1+A*g;h.push(E,x,y),h.push(x,_,y)}this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_i=class i extends Ft{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],A=[],c=[],u=t,f=(e-t)/s,h=new F,d=new St;for(let m=0;m<=s;m++){for(let p=0;p<=n;p++){let g=r+p/n*o;h.x=u*Math.cos(g),h.y=u*Math.sin(g),l.push(h.x,h.y,h.z),A.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,c.push(d.x,d.y)}u+=f}for(let m=0;m<s;m++){let p=m*(n+1);for(let g=0;g<n;g++){let C=g+p,E=C,x=C+n+1,_=C+n+2,y=C+1;a.push(E,x,y),a.push(x,_,y)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(A,3)),this.setAttribute("uv",new pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ln=class i extends Ft{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),A=0,c=[],u=new F,f=new F,h=[],d=[],m=[],p=[];for(let g=0;g<=n;g++){let C=[],E=g/n,x=o+E*a,_=t*Math.cos(x),y=Math.sqrt(t*t-_*_),I=0;g===0&&o===0?I=.5/e:g===n&&l===Math.PI&&(I=-.5/e);for(let M=0;M<=e;M++){let v=M/e,B=s+v*r;u.x=-y*Math.cos(B),u.y=_,u.z=y*Math.sin(B),d.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(v+I,1-E),C.push(A++)}c.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let E=c[g][C+1],x=c[g][C],_=c[g+1][C],y=c[g+1][C+1];(g!==0||o>0)&&h.push(E,x,y),(g!==n-1||l<Math.PI)&&h.push(x,_,y)}this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yn=class i extends Ft{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],A=[],c=[],u=[],f=new F,h=new F,d=new F;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let g=0;g<=s;g++){let C=g/s*r;h.x=(t+e*Math.cos(p))*Math.cos(C),h.y=(t+e*Math.cos(p))*Math.sin(C),h.z=e*Math.sin(p),A.push(h.x,h.y,h.z),f.x=t*Math.cos(C),f.y=t*Math.sin(C),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(g/s),u.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let g=(s+1)*m+p-1,C=(s+1)*(m-1)+p-1,E=(s+1)*(m-1)+p,x=(s+1)*m+p;l.push(g,C,x),l.push(C,E,x)}this.setIndex(l),this.setAttribute("position",new pt(A,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ai=class i extends Ft{constructor(t=new oa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,A=new St,c=new F,u=[],f=[],h=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function m(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),C(),g()}function p(E){c=t.getPointAt(E/e,c);let x=o.normals[E],_=o.binormals[E];for(let y=0;y<=s;y++){let I=y/s*Math.PI*2,M=Math.sin(I),v=-Math.cos(I);l.x=v*x.x+M*_.x,l.y=v*x.y+M*_.y,l.z=v*x.z+M*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){let _=(s+1)*(E-1)+(x-1),y=(s+1)*E+(x-1),I=(s+1)*E+x,M=(s+1)*(E-1)+x;d.push(_,y,M),d.push(y,I,M)}}function C(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)A.x=E/e,A.y=x/s,h.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new P1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Sd={clone:or,merge:xn},G1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=O1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jr=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ks=class extends jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Se=class extends oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _t(16777215),this.specular=new _t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Re=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$r=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _c(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qA,endingEnd:qA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case JA:r=t,a=2*e-n;break;case XA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case JA:o=t,l=2*n-e;break;case XA:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let A=(n-e)*.5,c=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-f*p+2*f*m-f*d,C=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*d+1,E=(-1-h)*p+(1.5+h)*m+.5*d,x=h*p-h*m;for(let _=0;_!==a;++_)r[_]=g*o[c+_]+C*o[A+_]+E*o[l+_]+x*o[u+_];return r}},Jc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[A+f]*u+o[l+f]*c;return r}},Xc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zc=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==a;++p)r[p]=o[A+p]*m+o[l+p]*d;return r}let f=a*2,h=t-1;for(let d=0;d!==a;++d){let m=o[A+d],p=o[l+d],g=h*f+d*2,C=u[g],E=u[g+1],x=t*f+d*2,_=c[x],y=c[x+1],I=H1(n,e,C,_,s);r[d]=wd(I,m,E,y,p)}return r}};function wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function z1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function H1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=z1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_c(t.settings)&&(n.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Lc:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case WA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return WA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_c(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_c(this.settings)&&(Pf(this.settings.inTangents,t),Pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&JI(s))for(let a=0,l=s.length;a!==l;++a){let A=s[a];if(isNaN(A)){Zt("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,A=t[a],c=t[a+1];if(A!==c&&(a!==1||A!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,h=u+n;for(let d=0;d!==n;++d){let m=e[u+d];if(m!==e[f+d]||m!==e[h+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,A=0;A!==n;++A)e[l+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Lc;var ms=class extends Un{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Yo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="color";var $c=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};$c.prototype.ValueTypeName="number";var tl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),A=t*a;for(let c=A+a;A!==c;A+=4)Me.slerpFlat(r,0,o,A-a,o,A,l);return r}},aa=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Un{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Yo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var Pr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Of(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Of(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Of(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return A.push(c,u),this},this.removeHandler=function(c){let u=A.indexOf(c);return u!==-1&&A.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=A.length;u<f;u+=2){let h=A[u],d=A[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new nl,Hi=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},jA=class extends Error{constructor(t,e){super(t),this.response=e}},Ys=class extends Hi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Oi[t]!==void 0){Oi[t].push({onLoad:e,onProgress:n,onError:s});return}Oi[t]=[],Oi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&Jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let c=Oi[t],u=A.body.getReader(),f=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0,m=0,p=new ReadableStream({start(g){C();function C(){u.read().then(({done:E,value:x})=>{if(E)g.close();else{m+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:h});for(let y=0,I=c.length;y<I;y++){let M=c[y];M.onProgress&&M.onProgress(_)}g.enqueue(x),C()}},E=>{g.error(E)})}}});return new Response(p)}else throw new jA(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(l){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return A.json();default:if(a==="")return A.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return A.arrayBuffer().then(d=>h.decode(d))}}}).then(A=>{Pr.add(`file:${t}`,A);let c=Oi[t];delete Oi[t];for(let u=0,f=c.length;u<f;u++){let h=c[u];h.onLoad&&h.onLoad(A)}}).catch(A=>{let c=Oi[t];if(c===void 0)throw this.manager.itemError(t),A;delete Oi[t];for(let u=0,f=c.length;u<f;u++){let h=c[u];h.onError&&h.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,il=class extends Hi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Fr.get(o);u===void 0&&(u=[],Fr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=zr("img");function l(){c(),e&&e(this);let u=Fr.get(this)||[];for(let f=0;f<u.length;f++){let h=u[f];h.onLoad&&h.onLoad(this)}Fr.delete(this),r.manager.itemEnd(t)}function A(u){c(),s&&s(u),Pr.remove(`image:${t}`);let f=Fr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onError&&d.onError(u)}Fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ws=class extends Hi{constructor(t){super(t)}load(t,e,n,s){let r=new We,o=new il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ca=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},YA=new ee,Gf=new F,kf=new F,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){YA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(YA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(YA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=new F,yc=new Me,gi=new F,Vi=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ec,yc,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,yc,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ec,yc,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,yc,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new F,zf=new St,Hf=new St,yn=class extends Vi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,zf,Hf),e.subVectors(Hf,zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/A,s*=o.width/l,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Aa=class extends Vi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$A=class extends sl{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new $A}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qs=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Js=class extends Hs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Lr=-90,Nr=1,to=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Lr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Lr,Nr,t,e);r.layers=this.layers,this.add(r);let o=new yn(Lr,Nr,t,e);o.layers=this.layers,this.add(o);let a=new yn(Lr,Nr,t,e);a.layers=this.layers,this.add(a);let l=new yn(Lr,Nr,t,e);l.layers=this.layers,this.add(l);let A=new yn(Lr,Nr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let A of e)this.remove(A);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,A,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},rl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",V1=new RegExp("["+Th+"]","g"),Rh="[^"+Th+"]",K1="[^"+Th.replace("\\.","")+"]",Y1=/((?:WC+[\/:])*)/.source.replace("WC",Rh),W1=/(WCOD+)?/.source.replace("WCOD",K1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),X1=new RegExp("^"+Y1+W1+q1+J1+"$"),Z1=["material","materials","bones","map"],Mc=["__proto__","constructor","prototype"],th=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(t){let e=X1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mc.includes(n)||Mc.includes(e.objectIndex)||Mc.includes(s)||Mc.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=th;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);var Vf=new ee,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new Jr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(t,e=!0,n=[]){return eh(t,this,n,e),n.sort(Kf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)eh(t[s],this,n,e);return n.sort(Kf),n}};function Kf(i,t){return i.distance-t.distance}function eh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],t,e,!0)}}var nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Yf=new St,fa=class{constructor(t=new St(1/0,1/0),e=new St(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Dh(i,t,e,n){let s=j1(n);switch(e){case Ih:return i*t;case Ve:return i*t/s.components*s.byteLength;case Al:return i*t/s.components*s.byteLength;case An:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case tr:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case xs:case Yi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case Wi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case er:return Math.max(i,16)*Math.max(t,8)/4;case ao:case _s:return Math.max(i,8)*Math.max(t,8)/2;case co:case nr:case lo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Es:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ys:case Bl:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rr:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j1(i){switch(i){case $t:case gh:return{byteLength:1,components:1};case Ki:case mh:case tn:return{byteLength:2,components:1};case cl:case ll:return{byteLength:2,components:4};case ci:case al:case qe:return{byteLength:4,components:1};case ro:case oo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function iC(i){let t=new WeakMap;function e(l,A){let c=l.array,u=l.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(A,h),i.bufferData(A,c,u),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,A,c){let u=A.array,f=A.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,u);else{f.sort(s);let h=0;for(let d=1;d<f.length;d++){let m=f[h],p=f[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++h,f[h]=p)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let p=f[d];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(l,A){return l.start-A.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let A=t.get(l);A&&(i.deleteBuffer(A.buffer),t.delete(l))}function a(l,A){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,A));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,A),c.version=l.version}}return{get:r,remove:o,update:a}}var sC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rC=`#ifdef USE_ALPHAHASH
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
#endif`,oC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,AC=`#ifdef USE_AOMAP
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
#endif`,hC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uC=`#ifdef USE_BATCHING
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
#endif`,fC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mC=`#ifdef USE_IRIDESCENCE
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
#endif`,IC=`#ifdef USE_BUMPMAP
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
#endif`,CC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_C=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,MC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SC=`#define PI 3.141592653589793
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
} // validated`,wC=`vec3 transformedNormal = objectNormal;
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
#endif`,bC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QC="gl_FragColor = linearToOutputTexel( gl_FragColor );",FC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LC=`#ifdef USE_ENVMAP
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
#endif`,NC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UC=`#ifdef USE_ENVMAP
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
#endif`,PC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OC=`#ifdef USE_ENVMAP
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
#endif`,GC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VC=`#ifdef USE_GRADIENTMAP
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
}`,KC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,WC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,JC=`#ifdef USE_ANISOTROPY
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
#endif`,XC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$C=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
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
#endif`,ex=`uniform sampler2D dfgLUT;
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform float backgroundBlurriness;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,A_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,v_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,T_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:sC,alphahash_pars_fragment:rC,alphamap_fragment:oC,alphamap_pars_fragment:aC,alphatest_fragment:cC,alphatest_pars_fragment:lC,aomap_fragment:AC,aomap_pars_fragment:hC,batching_pars_vertex:uC,batching_vertex:fC,begin_vertex:dC,beginnormal_vertex:pC,bsdfs:gC,iridescence_fragment:mC,bumpmap_pars_fragment:IC,clipping_planes_fragment:CC,clipping_planes_pars_fragment:xC,clipping_planes_pars_vertex:_C,clipping_planes_vertex:EC,color_fragment:yC,color_pars_fragment:MC,color_pars_vertex:vC,color_vertex:BC,common:SC,defaultnormal_vertex:wC,displacementmap_pars_vertex:bC,displacementmap_vertex:TC,emissivemap_fragment:RC,emissivemap_pars_fragment:DC,colorspace_fragment:QC,colorspace_pars_fragment:FC,envmap_fragment:LC,envmap_common_pars_fragment:NC,envmap_pars_fragment:UC,envmap_pars_vertex:PC,envmap_physical_pars_fragment:JC,envmap_vertex:OC,fog_vertex:GC,fog_pars_vertex:kC,fog_fragment:zC,fog_pars_fragment:HC,gradientmap_pars_fragment:VC,lightmap_pars_fragment:KC,lights_lambert_fragment:YC,lights_lambert_pars_fragment:WC,lights_pars_begin:qC,lights_toon_fragment:XC,lights_toon_pars_fragment:ZC,lights_phong_fragment:jC,lights_phong_pars_fragment:$C,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:lx,map_fragment:Ax,map_pars_fragment:hx,map_particle_fragment:ux,map_particle_pars_fragment:fx,metalnessmap_fragment:dx,metalnessmap_pars_fragment:px,morphinstance_vertex:gx,morphcolor_vertex:mx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Cx,morphtarget_vertex:xx,normal_fragment_begin:_x,normal_fragment_maps:Ex,normal_pars_fragment:yx,normal_pars_vertex:Mx,normal_vertex:vx,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Tx,opaque_fragment:Rx,packing:Dx,premultiplied_alpha_fragment:Qx,project_vertex:Fx,dithering_fragment:Lx,dithering_pars_fragment:Nx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Gx,shadowmap_vertex:kx,shadowmask_pars_fragment:zx,skinbase_vertex:Hx,skinning_pars_vertex:Vx,skinning_vertex:Kx,skinnormal_vertex:Yx,specularmap_fragment:Wx,specularmap_pars_fragment:qx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Xx,transmission_fragment:Zx,transmission_pars_fragment:jx,uv_pars_fragment:$x,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:c_,depth_vert:l_,depth_frag:A_,distance_vert:h_,distance_frag:u_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:g_,meshbasic_vert:m_,meshbasic_frag:I_,meshlambert_vert:C_,meshlambert_frag:x_,meshmatcap_vert:__,meshmatcap_frag:E_,meshnormal_vert:y_,meshnormal_frag:M_,meshphong_vert:v_,meshphong_frag:B_,meshphysical_vert:S_,meshphysical_frag:w_,meshtoon_vert:b_,meshtoon_frag:T_,points_vert:R_,points_frag:D_,shadow_vert:Q_,shadow_frag:F_,sprite_vert:L_,sprite_frag:N_},Ma=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Zs});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===Ue&&(e.minFilter=ae),new to(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new to(1,10,null),this._boxMesh=new qt(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,t,e){return new Ma(i,{minFilter:Ue,generateMipmaps:t,type:tn,colorSpace:ks,depthBuffer:e})}function Co(i,t,e){return new Le({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:$e,blending:Zs,depthTest:!1,depthWrite:!1})}function Td(i){return Co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(i){return Co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U_=256,Dd=256,P_=512,Lh=class{constructor(t){this._cubeMapGenerator=new Tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(_a(6/r),16),U_),a=Math.min(2*o,Dd),l=2/a,A=2/o,c=Math.max(Math.sqrt(Math.max(r*r-A*A/3-l*l/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rl(o,!1,!1),n.texture.minFilter=ae);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=O_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_a(s),Dd),P_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function O_(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Bi={basic:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:xn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:xn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new _t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:xn([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:xn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:xn([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:xn([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:xn([wt.common,wt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:xn([wt.lights,wt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Bi.physical={uniforms:xn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var wl={r:0,b:0,g:0},G_=new ee,jd=new te;jd.set(-1,0,0,0,1,0,0,0,1);function k_(i,t,e,n,s,r){let o=new _t(0),a=s===!0?0:1,l,A,c=null,u=0,f=null,h=new WeakMap,d=null;function m(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let I=y.mapping;(I===yi||I===Cs||I===Ia||I===Ca)&&_.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(_):y=t.get(y)}return y}function p(_){let y=_.background,I=h.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},h.set(_,I));let M=_.backgroundBlurriness;if(I.texture!==y||I.version!==y.pmremVersion||I.blurriness!==M){let v=y.image;if(!(v&&(y.isCubeTexture===!0?v.length===6&&v.includes(void 0)===!1:v.height>0)))return null;d===null&&(d=new Lh(i)),I.renderTarget=d.fromTexture(y,M,I.renderTarget),I.texture!==y&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),y.addEventListener("dispose",I.onTextureDispose),I.texture=y),I.version=y.pmremVersion,I.blurriness=M}return I.renderTarget.texture}function g(_){let y=!1,I=m(_);I===null?E(o,a):I&&I.isColor&&(E(I,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(_,y){let I=m(y);I&&I.isCubeTexture?(A===void 0&&(A=new qt(new Mn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:or(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(M,v,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(y.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(jd),A.material.toneMapped=pe.getTransfer(I.colorSpace)!==Be,(c!==I||u!==I.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,c=I,u=I.version,f=i.toneMapping),A.layers.enableAll(),_.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new qt(new Cn(2,2),new Le({name:"BackgroundMaterial",uniforms:or(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pe.getTransfer(I.colorSpace)!==Be,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(c!==I||u!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=I,u=I.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function E(_,y){_.getRGB(wl,bh(i)),e.buffers.color.setClear(wl.r,wl.g,wl.b,y,r)}function x(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,E(o,a)},render:g,addToRenderList:C,dispose:x}}function z_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,w,R,Q,L){let U=!1,N=u(b,Q,R,w);r!==N&&(r=N,A(r.object)),U=h(b,Q,R,L),U&&d(b,Q,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(b,w,R,Q),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function A(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function u(b,w,R,Q){let L=Q.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let N=b.isInstancedMesh===!0?b.id:0,V=U[N];V===void 0&&(V={},U[N]=V);let P=V[R.id];P===void 0&&(P={},V[R.id]=P);let z=P[L];return z===void 0&&(z=f(l()),P[L]=z),z}function f(b){let w=[],R=[],Q=[];for(let L=0;L<e;L++)w[L]=0,R[L]=0,Q[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:Q,object:b,attributes:{},index:null}}function h(b,w,R,Q){let L=r.attributes,U=w.attributes,N=0,V=R.getAttributes();for(let P in V)if(V[P].location>=0){let J=L[P],Z=U[P];if(Z===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),J===void 0||J.attribute!==Z||Z&&J.data!==Z.data)return!0;N++}return r.attributesNum!==N||r.index!==Q}function d(b,w,R,Q){let L={},U=w.attributes,N=0,V=R.getAttributes();for(let P in V)if(V[P].location>=0){let J=U[P];J===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let Z={};Z.attribute=J,J&&J.data&&(Z.data=J.data),L[P]=Z,N++}r.attributes=L,r.attributesNum=N,r.index=Q}function m(){let b=r.newAttributes;for(let w=0,R=b.length;w<R;w++)b[w]=0}function p(b){g(b,0)}function g(b,w){let R=r.newAttributes,Q=r.enabledAttributes,L=r.attributeDivisors;R[b]=1,Q[b]===0&&(i.enableVertexAttribArray(b),Q[b]=1),L[b]!==w&&(i.vertexAttribDivisor(b,w),L[b]=w)}function C(){let b=r.newAttributes,w=r.enabledAttributes;for(let R=0,Q=w.length;R<Q;R++)w[R]!==b[R]&&(i.disableVertexAttribArray(R),w[R]=0)}function E(b,w,R,Q,L,U,N){N===!0?i.vertexAttribIPointer(b,w,R,L,U):i.vertexAttribPointer(b,w,R,Q,L,U)}function x(b,w,R,Q){m();let L=Q.attributes,U=R.getAttributes(),N=w.defaultAttributeValues;for(let V in U){let P=U[V];if(P.location>=0){let z=L[V];if(z===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){let J=z.normalized,Z=z.itemSize,nt=t.get(z);if(nt===void 0)continue;let H=nt.buffer,O=nt.type,k=nt.bytesPerElement,j=O===i.INT||O===i.UNSIGNED_INT||z.gpuType===al;if(z.isInterleavedBufferAttribute){let Y=z.data,it=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,ut=z.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let ot=0;ot<P.locationSize;ot++)g(P.location+ot,Y.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ot=0;ot<P.locationSize;ot++)p(P.location+ot);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ot=0;ot<P.locationSize;ot++)E(P.location+ot,Z/P.locationSize,O,J,it*k,(ut+Z/P.locationSize*ot)*k,j)}else{if(z.isInstancedBufferAttribute){for(let Y=0;Y<P.locationSize;Y++)g(P.location+Y,z.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Y=0;Y<P.locationSize;Y++)p(P.location+Y);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Y=0;Y<P.locationSize;Y++)E(P.location+Y,Z/P.locationSize,O,J,Z*k,Z/P.locationSize*Y*k,j)}}else if(N!==void 0){let J=N[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(P.location,J);break;case 3:i.vertexAttrib3fv(P.location,J);break;case 4:i.vertexAttrib4fv(P.location,J);break;default:i.vertexAttrib1fv(P.location,J)}}}}C()}function _(){v();for(let b in n){let w=n[b];for(let R in w){let Q=w[R];for(let L in Q){let U=Q[L];for(let N in U)c(U[N].object),delete U[N];delete Q[L]}}delete n[b]}}function y(b){if(n[b.id]===void 0)return;let w=n[b.id];for(let R in w){let Q=w[R];for(let L in Q){let U=Q[L];for(let N in U)c(U[N].object),delete U[N];delete Q[L]}}delete n[b.id]}function I(b){for(let w in n){let R=n[w];for(let Q in R){let L=R[Q];if(L[b.id]===void 0)continue;let U=L[b.id];for(let N in U)c(U[N].object),delete U[N];delete L[b.id]}}}function M(b){for(let w in n){let R=n[w],Q=b.isInstancedMesh===!0?b.id:0,L=R[Q];if(L!==void 0){for(let U in L){let N=L[U];for(let V in N)c(N[V].object),delete N[V];delete L[U]}delete R[Q],Object.keys(R).length===0&&delete n[w]}}}function v(){B(),o=!0,r!==s&&(r=s,A(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:p,disableUnusedAttributes:C}}function H_(i,t,e){let n;function s(l){n=l}function r(l,A){i.drawArrays(n,l,A),e.update(A,n,1)}function o(l,A,c){c!==0&&(i.drawArraysInstanced(n,l,A,c),e.update(A,n,c))}function a(l,A,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,A,0,c);let f=0;for(let h=0;h<c;h++)f+=A[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==en&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let M=I===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==$t&&I!==qe&&!M&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",c=l(A);c!==A&&(Jt("WebGLRenderer:",A,"not supported, using",c,"instead."),A=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:x,maxSamples:_,samples:y}}function K_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||s;return s=f,n=u.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,h){let d=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!p)r?c(null):A();else{let C=r?0:n,E=C*4,x=g.clippingState||null;l.value=x,x=c(d,f,E,h);for(let _=0;_!==E;++_)x[_]=e[_];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=C}};function A(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,h,d){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,d!==!0||p===null){let g=h+m*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,x=h;E!==m;++E,x+=4)o.copy(u[E]).applyMatrix4(C,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Qd=256,Y_=3,W_=20,$d=256,tp=16,q_=3,J_=new F,X_=new _t,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=J_}=r,l=this._renderer;this._setSize(o);let A=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(X_));let p=new to(n,s,c);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=d,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qd,_a(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Cs?this._setSize(t.image.length===0?Qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rl(t,!1,!1),n=Math.log2(t)-Y_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=j_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-q_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($d*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Z_(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function j_(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function $_(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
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
	`)}function tE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Ia||h===Ca)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let m=new Ma(d.height);return m.fromEquirectangularTexture(i,f),t.set(f,m),f.addEventListener("dispose",A),a(m.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,d=h===Ia||h===Ca,m=h===yi||h===Cs;if(d||m){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Dl(i)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let C=f.image;return d&&C&&C.height>0||m&&C&&l(C)?(n===null&&(n=new Dl(i)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function a(f,h){return h===Ia?f.mapping=yi:h===Ca&&(f.mapping=Cs),f}function l(f){let h=0,d=6;for(let m=0;m<d;m++)f[m]!==void 0&&h++;return h===d}function A(f){let h=f.target;h.removeEventListener("dispose",A);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function c(f){let h=f.target;h.removeEventListener("dispose",c);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function eE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function nE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function A(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function u(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let C=m!==null?m.count:p.count-1,E=p.count>=65535?qr:fs,x=new E(Math.ceil(C/3)*6,1),_=x.array;if(m!==null){let I=m.array;g=m.version;for(let M=0,v=0;M<C;M+=3){let B=I[M+0],b=I[M+1],w=I[M+2];_[v++]=B,_[v++]=b,_[v++]=b,_[v++]=w,_[v++]=w,_[v++]=B}}else{g=p.version;for(let I=0,M=0;I<C;I+=3){let v=I+0,B=I+1,b=I+2;_[M++]=v,_[M++]=B,_[M++]=B,_[M++]=b,_[M++]=b,_[M++]=v}}x.version=g;let y=r.get(d);y&&t.remove(y),r.set(d,x)}function f(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&u(d)}else u(d);return r.get(d)}function h(){for(let d in s){let m=s[d].deref();m!==void 0&&l(m)}}return{get:A,update:c,getWireframeAttribute:f,dispose:h}}function iE(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function A(u,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,u*o,h),e.update(f,n,h))}function c(u,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,h);let m=0;for(let p=0;p<h;p++)m+=f[p];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=A,this.renderMultiDraw=c}function sE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rE(i,t,e){let n=new WeakMap,s=new Qe;function r(o,a,l){let A=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;h===!0&&(E=1),d===!0&&(E=2),m===!0&&(E=3);let x=a.attributes.position.count*E,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*_*4*u),I=new qo(y,x,_,u);I.type=qe,I.needsUpdate=!0;let M=E*4;for(let B=0;B<u;B++){let b=p[B],w=g[B],R=C[B],Q=x*_*4*B;for(let L=0;L<b.count;L++){let U=L*M;h===!0&&(s.fromBufferAttribute(b,L),y[Q+U+0]=s.x,y[Q+U+1]=s.y,y[Q+U+2]=s.z,y[Q+U+3]=0),d===!0&&(s.fromBufferAttribute(w,L),y[Q+U+4]=s.x,y[Q+U+5]=s.y,y[Q+U+6]=s.z,y[Q+U+7]=0),m===!0&&(s.fromBufferAttribute(R,L),y[Q+U+8]=s.x,y[Q+U+9]=s.y,y[Q+U+10]=s.z,y[Q+U+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new St(x,_)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let m=0;m<A.length;m++)h+=A[m];let d=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",A)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function oE(i,t,e,n,s){let r=new WeakMap;function o(A){let c=s.render.frame,u=A.geometry,f=t.get(A,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",l)===!1&&A.addEventListener("dispose",l),r.get(A)!==c&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,c))),A.isSkinnedMesh){let h=A.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function a(){r=new WeakMap}function l(A){let c=A.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var aE={[ah]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function cE(i,t,e,n,s,r){let o=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,A=null,c=new Ft;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new Yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qt(c,u),h=new Aa(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,C=null,E=[],x=!1,_=performance.now();this.setSize=function(y,I){o.setSize(y,I),a!==null&&a.setSize(y,I),l!==null&&l.setSize(y,I);for(let M=0;M<E.length;M++){let v=E[M];v.setSize&&v.setSize(y,I)}},this.setEffects=function(y){E=y,x=E.length>0&&E[0].isRenderPass===!0;let I=o.width,M=o.height;E.length>0&&a===null&&(a=new hn(I,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(I,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&E.some(B=>B.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&A===null&&(A=new zi(I,M),r===!0&&(A.format=Mi,A.type=$s)),o.dispose(),o.depthTexture=v?A:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let B=0;B<E.length;B++){let b=E[B];b.setSize&&b.setSize(I,M),v&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(A)}},this.begin=function(y,I){if(p||y.toneMapping===Ei&&E.length===0)return!1;if(C=I,I!==null){let M=I.width,v=I.height;(o.width!==M||o.height!==v)&&this.setSize(M,v)}return x===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=Ei,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=g,p=!0;let I=performance.now(),M=(I-_)/1e3;_=I;let v=o,B=a;for(let b=0;b<E.length;b++){let w=E[b];w.enabled!==!1&&(w.render(y,B,v,M),w.needsSwap!==!1&&(v=B,B=B===a?l:a))}if(d!==y.outputColorSpace||m!==y.toneMapping){d=y.outputColorSpace,m=y.toneMapping,u.defines={},pe.getTransfer(d)===Be&&(u.defines.SRGB_TRANSFER="");let b=aE[m];b&&(u.defines[b]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(C),y.render(f,h),C=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A!==null&&A.dispose(),c.dispose(),u.dispose()}}var ep=new We,np=new zi(1,1),ip=new ea(1),sp=new qo,rp=new Kr,op=new ta,Fd=[],Ld=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Pd=new Float32Array(4);function xo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fl(i,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function AE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function hE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function uE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function fE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),rn(e,n)}}function dE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),rn(e,n)}}function pE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),rn(e,n)}}function gE(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function IE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function CE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function xE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _E(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function EE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function yE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Ll(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function ME(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(np):r=ep,e.setTexture2D(t||r,s)}function vE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rp,s)}function BE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(ip):r=op,e.setTextureCube(t||r,s)}function SE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sp,s)}function wE(i){switch(i){case 5126:return lE;case 35664:return AE;case 35665:return hE;case 35666:return uE;case 35674:return fE;case 35675:return dE;case 35676:return pE;case 5124:case 35670:return gE;case 35667:case 35671:return mE;case 35668:case 35672:return IE;case 35669:case 35673:return CE;case 5125:return xE;case 36294:return _E;case 36295:return EE;case 36296:return yE;case 35678:case 36198:case 36298:case 36306:case 35682:return ME;case 35679:case 36299:case 36307:return vE;case 35680:case 36300:case 36308:case 36293:return BE;case 36289:case 36303:case 36311:case 36292:return SE}}function bE(i,t){i.uniform1fv(this.addr,t)}function TE(i,t){let e=xo(t,this.size,2);i.uniform2fv(this.addr,e)}function RE(i,t){let e=xo(t,this.size,3);i.uniform3fv(this.addr,e)}function DE(i,t){let e=xo(t,this.size,4);i.uniform4fv(this.addr,e)}function QE(i,t){let e=xo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function FE(i,t){let e=xo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function LE(i,t){let e=xo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function NE(i,t){i.uniform1iv(this.addr,t)}function UE(i,t){i.uniform2iv(this.addr,t)}function PE(i,t){i.uniform3iv(this.addr,t)}function OE(i,t){i.uniform4iv(this.addr,t)}function GE(i,t){i.uniform1uiv(this.addr,t)}function kE(i,t){i.uniform2uiv(this.addr,t)}function zE(i,t){i.uniform3uiv(this.addr,t)}function HE(i,t){i.uniform4uiv(this.addr,t)}function VE(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ll(np):o=ep;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function KE(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rp,r[o])}function YE(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ll(ip):o=op;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function WE(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sp,r[o])}function qE(i){switch(i){case 5126:return bE;case 35664:return TE;case 35665:return RE;case 35666:return DE;case 35674:return QE;case 35675:return FE;case 35676:return LE;case 5124:case 35670:return NE;case 35667:case 35671:return UE;case 35668:case 35672:return PE;case 35669:case 35673:return OE;case 5125:return GE;case 36294:return kE;case 36295:return zE;case 36296:return HE;case 35678:case 36198:case 36298:case 36306:case 35682:return VE;case 35679:case 36299:case 36307:return KE;case 35680:case 36300:case 36308:case 36293:return YE;case 36289:case 36303:case 36311:case 36292:return WE}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wE(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qE(e.type)}},Ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function Od(i,t){i.seq.push(t),i.map[t.id]=t}function JE(i,t,e){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],l=r[2]==="]",A=r[3];if(l&&(a=a|0),A===void 0||A==="["&&o+2===s){Od(e,A===void 0?new Nh(a,i,t):new Uh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ph(a),Od(e,u)),e=u}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);JE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var XE=37297,ZE=0;function jE(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kd=new te;function $E(i){pe._getMatrix(kd,pe.workingColorSpace,i);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jE(i.getShaderSource(t),a)}else return r}function ty(i,t){let e=$E(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[ah]:"Linear",[ch]:"Reinhard",[lh]:"Cineon",[Ah]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function ny(i,t){let e=ey[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bl=new F;function iy(){pe.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),t=bl.y.toFixed(4),e=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function oy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ya(i){return i!==""}function Hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(ay,cy)}function cy(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(i){return i.replace(ly,Ay)}function Ay(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var hy={[Xs]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function uy(i){return hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[Cs]:"ENVMAP_MODE_REFRACTION"};function dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[ma]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":py[i.combine]||"ENVMAP_BLENDING_NONE"}function my(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=uy(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=dy(e),u=gy(e),f=sy(e),h=ry(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(m=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?re.tonemapping_pars_fragment:"",e.toneMapping!==Ei?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=Oh(o),o=Hd(o,e),o=Vd(o,e),a=Oh(a),a=Hd(a,e),a=Vd(a,e),o=Kd(o),a=Kd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=g+m+o,E=g+p+a,x=Gd(s,s.VERTEX_SHADER,C),_=Gd(s,s.FRAGMENT_SHADER,E);s.attachShader(d,x),s.attachShader(d,_),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(B){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(d)||"",w=s.getShaderInfoLog(x)||"",R=s.getShaderInfoLog(_)||"",Q=b.trim(),L=w.trim(),U=R.trim(),N=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,_);else{let P=zd(s,x,"vertex"),z=zd(s,_,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+P+`
`+z)}else Q!==""?Jt("WebGLProgram: Program Info Log:",Q):(L===""||U==="")&&(V=!1);V&&(B.diagnostics={runnable:N,programLog:Q,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(x),s.deleteShader(_),I=new Io(s,d),M=oy(s,d)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(d,XE)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ZE++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=_,this}var Iy=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}};function Cy(i){return i===An||i===sr||i===rr}function xy(i,t,e,n,s,r){let o=new Yr,a=new Gh,l=new Set,A=[],c=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(I){return l.add(I),I===0?"uv":`uv${I}`}function d(I,M,v,B,b,w){let R=B.fog,Q=b.geometry,L=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,U=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,N=t.get(I.envMap||L,U),V=f[I.type],P=n.precision;I.precision!==null&&(P=n.getMaxPrecision(I.precision),P!==I.precision&&Jt("WebGLProgram.getParameters:",I.precision,"not supported, using",P,"instead."));let z=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,J=z!==void 0?z.length:0,Z=0;Q.morphAttributes.position!==void 0&&(Z=1),Q.morphAttributes.normal!==void 0&&(Z=2),Q.morphAttributes.color!==void 0&&(Z=3);let nt,H,O,k;if(V){let vt=Bi[V];nt=vt.vertexShader,H=vt.fragmentShader}else{nt=I.vertexShader,H=I.fragmentShader;let vt=a.getVertexShaderStage(I),ce=a.getFragmentShaderStage(I);a.update(I,vt,ce),O=vt.id,k=ce.id}let j=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),it=b.isInstancedMesh===!0,ut=b.isBatchedMesh===!0,ot=!!I.map,mt=!!I.matcap,Qt=!!N,bt=Qt&&N.isPMREMTexture===!0,xt=!!I.aoMap,It=!!I.lightMap,Xt=!!I.bumpMap&&I.wireframe===!1,Pt=!!I.normalMap,Ie=!!I.displacementMap,le=!!I.emissiveMap,xe=!!I.metalnessMap,me=!!I.roughnessMap,Ee=I.anisotropy>0,W=I.clearcoat>0,he=I.diffuseRoughness>0,Vt=I.dispersion>0,Yt=I.retroreflectivity>0,At=I.iridescence>0,oe=I.sheen>0,Nt=I.transmission>0,Tt=Ee&&!!I.anisotropyMap,D=W&&!!I.clearcoatMap,S=W&&!!I.clearcoatNormalMap,q=W&&!!I.clearcoatRoughnessMap,lt=he&&!!I.diffuseRoughnessMap,at=At&&!!I.iridescenceMap,ct=At&&!!I.iridescenceThicknessMap,ht=oe&&!!I.sheenColorMap,st=oe&&!!I.sheenRoughnessMap,et=!!I.specularMap,gt=!!I.specularColorMap,Rt=!!I.specularIntensityMap,G=Nt&&!!I.transmissionMap,rt=Nt&&!!I.thicknessMap,dt=!!I.gradientMap,Ct=!!I.alphaMap,Mt=I.alphaTest>0,Bt=!!I.alphaHash,Kt=!!I.extensions,ft=Ei;I.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=i.toneMapping);let se=bt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,kt={shaderID:V,shaderType:I.type,shaderName:I.name,vertexShader:nt,fragmentShader:H,defines:I.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:P,batching:ut,batchingColor:ut&&b._colorsTexture!==null,instancing:it,instancingColor:it&&b.instanceColor!==null,instancingMorph:it&&b.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ot,matcap:mt,envMap:Qt,envMapMode:Qt&&N.mapping,envMapPMREM:bt,envMapMaxLod:bt?se.length-1:null,envMapSize:bt?se[0].width:null,aoMap:xt,lightMap:It,bumpMap:Xt,normalMap:Pt,displacementMap:Ie,emissiveMap:le,normalMapObjectSpace:Pt&&I.normalMapType===pd,normalMapTangentSpace:Pt&&I.normalMapType===mo,packedNormalMap:Pt&&I.normalMapType===mo&&Cy(I.normalMap.format),metalnessMap:xe,roughnessMap:me,anisotropy:Ee,anisotropyMap:Tt,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:he,diffuseRoughnessMap:lt,dispersion:Vt,retroreflection:Yt,iridescence:At,iridescenceMap:at,iridescenceThicknessMap:ct,sheen:oe,sheenColorMap:ht,sheenRoughnessMap:st,specularMap:et,specularColorMap:gt,specularIntensityMap:Rt,transmission:Nt,transmissionMap:G,thicknessMap:rt,gradientMap:dt,opaque:I.transparent===!1&&I.blending===no&&I.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Mt,alphaHash:Bt,combine:I.combine,mapUv:ot&&h(I.map.channel),aoMapUv:xt&&h(I.aoMap.channel),lightMapUv:It&&h(I.lightMap.channel),bumpMapUv:Xt&&h(I.bumpMap.channel),normalMapUv:Pt&&h(I.normalMap.channel),displacementMapUv:Ie&&h(I.displacementMap.channel),emissiveMapUv:le&&h(I.emissiveMap.channel),metalnessMapUv:xe&&h(I.metalnessMap.channel),roughnessMapUv:me&&h(I.roughnessMap.channel),anisotropyMapUv:Tt&&h(I.anisotropyMap.channel),clearcoatMapUv:D&&h(I.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&h(I.diffuseRoughnessMap.channel),iridescenceMapUv:at&&h(I.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&h(I.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&h(I.sheenColorMap.channel),sheenRoughnessMapUv:st&&h(I.sheenRoughnessMap.channel),specularMapUv:et&&h(I.specularMap.channel),specularColorMapUv:gt&&h(I.specularColorMap.channel),specularIntensityMapUv:Rt&&h(I.specularIntensityMap.channel),transmissionMapUv:G&&h(I.transmissionMap.channel),thicknessMapUv:rt&&h(I.thicknessMap.channel),alphaMapUv:Ct&&h(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Pt||Ee),vertexNormals:!!Q.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!Q.attributes.uv&&(ot||Ct),fog:!!R,useFog:I.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||Q.attributes.normal===void 0&&Pt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:ot&&I.map.isVideoTexture===!0&&pe.getTransfer(I.map.colorSpace)===Be,decodeVideoTextureEmissive:le&&I.emissiveMap.isVideoTexture===!0&&pe.getTransfer(I.emissiveMap.colorSpace)===Be,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===ne,flipSided:I.side===$e,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Kt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&I.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function m(I){let M=[];if(I.shaderID?M.push(I.shaderID):(M.push(I.customVertexShaderID),M.push(I.customFragmentShaderID)),I.defines!==void 0)for(let v in I.defines)M.push(v),M.push(I.defines[v]);return I.isRawShaderMaterial===!1&&(p(M,I),g(M,I)),M.push(I.customProgramCacheKey),M.join()}function p(I,M){I.push(M.precision),I.push(M.outputColorSpace),I.push(M.envMapMode),I.push(M.envMapPMREM),I.push(M.envMapMaxLod),I.push(M.envMapSize),I.push(M.mapUv),I.push(M.alphaMapUv),I.push(M.lightMapUv),I.push(M.aoMapUv),I.push(M.bumpMapUv),I.push(M.normalMapUv),I.push(M.displacementMapUv),I.push(M.emissiveMapUv),I.push(M.metalnessMapUv),I.push(M.roughnessMapUv),I.push(M.anisotropyMapUv),I.push(M.clearcoatMapUv),I.push(M.clearcoatNormalMapUv),I.push(M.clearcoatRoughnessMapUv),I.push(M.diffuseRoughnessMapUv),I.push(M.iridescenceMapUv),I.push(M.iridescenceThicknessMapUv),I.push(M.sheenColorMapUv),I.push(M.sheenRoughnessMapUv),I.push(M.specularMapUv),I.push(M.specularColorMapUv),I.push(M.specularIntensityMapUv),I.push(M.transmissionMapUv),I.push(M.thicknessMapUv),I.push(M.combine),I.push(M.fogExp2),I.push(M.sizeAttenuation),I.push(M.morphTargetsCount),I.push(M.numSunLights),I.push(M.numDirLights),I.push(M.numPointLights),I.push(M.numSpotLights),I.push(M.numSpotLightMaps),I.push(M.numHemiLights),I.push(M.numRectAreaLights),I.push(M.numSunLightShadows),I.push(M.numDirLightShadows),I.push(M.numPointLightShadows),I.push(M.numSpotLightShadows),I.push(M.numSpotLightShadowsWithMaps),I.push(M.numLightProbeGrids),I.push(M.shadowMapType),I.push(M.toneMapping),I.push(M.numClippingPlanes),I.push(M.numClipIntersection),I.push(M.depthPacking)}function g(I,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function C(I){let M=f[I.type],v;if(M){let B=Bi[M];v=Sd.clone(B.uniforms)}else v=I.uniforms;return v}function E(I,M){let v=c.get(M);return v!==void 0?++v.usedTimes:(v=new my(i,M,I,s),A.push(v),c.set(M,v)),v}function x(I){if(--I.usedTimes===0){let M=A.indexOf(I);A[M]=A[A.length-1],A.pop(),c.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function y(){a.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:C,acquireProgram:E,releaseProgram:x,releaseShaderCache:_,programs:A,dispose:y}}function _y(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ey(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,d,m,p,g){let C=i[t];return C===void 0?(C={id:f.id,object:f,geometry:h,material:d,materialVariant:o(f),groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},i[t]=C):(C.id=f.id,C.object=f,C.geometry=h,C.material=d,C.materialVariant=o(f),C.groupOrder=m,C.renderOrder=f.renderOrder,C.z=p,C.group=g),t++,C}function l(f,h,d,m,p,g,C){C.reversedDepth===!0&&(p=-p);let E=a(f,h,d,m,p,g);d.transmission>0?n.push(E):d.transparent===!0?s.push(E):e.push(E)}function A(f,h,d,m,p,g){let C=a(f,h,d,m,p,g);d.transmission>0?n.unshift(C):d.transparent===!0?s.unshift(C):e.unshift(C)}function c(f,h){e.length>1&&e.sort(f||Ey),n.length>1&&n.sort(h||Wd),s.length>1&&s.sort(h||Wd)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:A,finish:u,sort:c}}function yy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qd,i.set(n,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function My(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new _t};break;case"SpotLight":e={position:new F,direction:new F,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var By=0;function Sy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wy(i){let t=new My,e=vy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ee,o=new ee;function a(A){let c=0,u=0,f=0,h=0,d=0,m=0,p=0,g=0,C=0,E=0,x=0,_=0,y=0,I=0,M=0,v=0;A.sort(Sy);for(let b=0,w=A.length;b<w;b++){let R=A[b],Q=R.color,L=R.intensity,U=R.distance,N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===An?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=Q.r*L,u+=Q.g*L,f+=Q.b*L;else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let P=R.shadow,z=e.get(R);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[d]=z,n.sunShadowMap[d]=N;let J=P.getViewportCount();for(let Z=0;Z<J;Z++)n.sunShadowMatrix[m+Z]=P.getMatrix(Z),n.sunShadowCascade[m+Z]=P._cascadeData[Z];m+=J,d++}n.sun[h]=V,h++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let P=R.shadow,z=e.get(R);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(Q).multiplyScalar(L),V.distance=U,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[C]=V;let P=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,P.updateMatrices(R),R.castShadow&&v++),n.spotLightMatrix[C]=P.matrix,R.castShadow){let z=e.get(R);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,n.spotShadow[C]=z,n.spotShadowMap[C]=N,I++}C++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(Q).multiplyScalar(L),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=V,E++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let P=R.shadow,z=e.get(R);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,z.shadowCameraNear=P.camera.near,z.shadowCameraFar=P.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(L),V.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[x]=V,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let B=n.hash;(B.sunLength!==h||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==C||B.rectAreaLength!==E||B.hemiLength!==x||B.numSunShadows!==d||B.numDirectionalShadows!==_||B.numPointShadows!==y||B.numSpotShadows!==I||B.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=p,n.spot.length=C,n.rectArea.length=E,n.point.length=g,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,B.sunLength=h,B.directionalLength=p,B.pointLength=g,B.spotLength=C,B.rectAreaLength=E,B.hemiLength=x,B.numSunShadows=d,B.numDirectionalShadows=_,B.numPointShadows=y,B.numSpotShadows=I,B.numSpotMaps=M,n.version=By++)}function l(A,c){let u=0,f=0,h=0,d=0,m=0,p=0,g=c.matrixWorldInverse;for(let C=0,E=A.length;C<E;C++){let x=A[C];if(x.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Jd(i){let t=new wy(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function A(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:A,pushLight:o,pushShadow:a}}function by(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jd(i),t.set(s,[a])):r>=o.length?(a=new Jd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`,Dy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Qy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Xd=new ee,Ea=new F,Fh=new F;function Fy(i,t,e){let n=new xi,s=new St,r=new St,o=new Qe,a=new $r,l=new Wc,A={},c=e.maxTextureSize,u={[Tn]:$e,[$e]:Tn,[ne]:ne},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Ty,fragmentShader:Ry}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let d=new Ft;d.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new qt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(y,I,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Jf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let v=i.getRenderTarget(),B=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Zs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let R=g!==this.type;R&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(L=>L.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,L=y.length;Q<L;Q++){let U=y[Q],N=U.shadow;if(N===void 0){Jt("WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=P,N.map===null||R===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===eo){if(U.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new hn(s.x,s.y,{format:An,type:tn,minFilter:ae,magFilter:ae,generateMipmaps:!1}),N.map.texture.name=U.name+".shadowMap",N.map.depthTexture=new zi(s.x,s.y,qe),N.map.depthTexture.name=U.name+".shadowMapDepth",N.map.depthTexture.format=mi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Te,N.map.depthTexture.magFilter=Te}else U.isPointLight?(N.map=new Ma(s.x),N.map.depthTexture=new ea(s.x,ci)):(N.map=new hn(s.x,s.y),N.map.depthTexture=new zi(s.x,s.y,ci)),N.map.depthTexture.name=U.name+".shadowMap",N.map.depthTexture.format=mi,this.type===Xs?(N.map.depthTexture.compareFunction=P?_h:xh,N.map.depthTexture.minFilter=ae,N.map.depthTexture.magFilter=ae):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Te,N.map.depthTexture.magFilter=Te);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();U.isPointLight!==!0&&N.updateMatrices(U,M);let J=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let Z=0;Z<z;Z++){let nt=N.getCamera(Z);if(U.isPointLight){let H=N.camera,O=N.matrix,k=U.distance||H.far;k!==H.far&&(H.far=k,H.updateProjectionMatrix()),Ea.setFromMatrixPosition(U.matrixWorld),H.position.copy(Ea),Fh.copy(H.position),Fh.add(Dy[Z]),H.up.copy(Qy[Z]),H.lookAt(Fh),H.updateMatrixWorld(),O.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Xd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Xd,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(N.map),i.clear());let H=N.getViewport(Z);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),w.viewport(o)}n=N.getFrustum(Z),x(I,M,nt,U,J,this.type)}N.isPointLightShadow!==!0&&this.type===eo&&C(N,M),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(v,B,b)};function C(y,I){let M=t.update(m);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new hn(s.x,s.y,{format:An,type:tn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(I,null,M,f,m,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(I,null,M,h,m,null)}function E(y,I,M,v){let B=null,b=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)B=b;else if(B=M.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let w=B.uuid,R=I.uuid,Q=A[w];Q===void 0&&(Q={},A[w]=Q);let L=Q[R];L===void 0&&(L=B.clone(),Q[R]=L,I.addEventListener("dispose",_)),B=L}if(B.visible=I.visible,B.wireframe=I.wireframe,v===eo?B.side=I.shadowSide!==null?I.shadowSide:I.side:B.side=I.shadowSide!==null?I.shadowSide:u[I.side],B.alphaMap=I.alphaMap,B.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,B.map=I.map,B.clipShadows=I.clipShadows,B.clippingPlanes=I.clippingPlanes,B.clipIntersection=I.clipIntersection,B.displacementMap=I.displacementMap,B.displacementScale=I.displacementScale,B.displacementBias=I.displacementBias,B.wireframeLinewidth=I.wireframeLinewidth,B.linewidth=I.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let w=i.properties.get(B);w.light=M}return B}function x(y,I,M,v,B,b){if(y.visible===!1)return;if(y.layers.test(B)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===eo)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let Q=t.update(y),L=y.material;if(Array.isArray(L)){let U=Q.groups;for(let N=0,V=U.length;N<V;N++){let P=U[N],z=L[P.materialIndex];if(z&&z.visible){let J=E(y,z,v,b);y.onBeforeShadow(i,y,I,M,Q,J,P),i.renderBufferDirect(M,null,Q,J,y,P),y.onAfterShadow(i,y,I,M,Q,J,P)}}}else if(L.visible){let U=E(y,L,v,b);y.onBeforeShadow(i,y,I,M,Q,U,null),i.renderBufferDirect(M,null,Q,U,y,null),y.onAfterShadow(i,y,I,M,Q,U,null)}}let R=y.children;for(let Q=0,L=R.length;Q<L;Q++)x(R[Q],I,M,v,B,b)}function _(y){y.target.removeEventListener("dispose",_);for(let M in A){let v=A[M],B=y.target.uuid;B in v&&(v[B].dispose(),delete v[B])}}}function Ly(i,t){function e(){let G=!1,rt=new Qe,dt=null,Ct=new Qe(0,0,0,0);return{setMask:function(Mt){dt!==Mt&&!G&&(i.colorMask(Mt,Mt,Mt,Mt),dt=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,Bt,Kt,ft,se){se===!0&&(Mt*=ft,Bt*=ft,Kt*=ft),rt.set(Mt,Bt,Kt,ft),Ct.equals(rt)===!1&&(i.clearColor(Mt,Bt,Kt,ft),Ct.copy(rt))},reset:function(){G=!1,dt=null,Ct.set(-1,0,0,0)}}}function n(){let G=!1,rt=!1,dt=null,Ct=null,Mt=null;return{setReversed:function(Bt){if(rt!==Bt){let Kt=t.get("EXT_clip_control");Bt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),rt=Bt;let ft=Mt;Mt=null,this.setClear(ft)}},getReversed:function(){return rt},setTest:function(Bt){Bt?Y(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Bt){dt!==Bt&&!G&&(i.depthMask(Bt),dt=Bt)},setFunc:function(Bt){if(rt&&(Bt=vd[Bt]),Ct!==Bt){switch(Bt){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Bt}},setLocked:function(Bt){G=Bt},setClear:function(Bt){Mt!==Bt&&(Mt=Bt,rt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){G=!1,dt=null,Ct=null,Mt=null,rt=!1}}}function s(){let G=!1,rt=null,dt=null,Ct=null,Mt=null,Bt=null,Kt=null,ft=null,se=null;return{setTest:function(kt){G||(kt?Y(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(kt){rt!==kt&&!G&&(i.stencilMask(kt),rt=kt)},setFunc:function(kt,vt,ce){(dt!==kt||Ct!==vt||Mt!==ce)&&(i.stencilFunc(kt,vt,ce),dt=kt,Ct=vt,Mt=ce)},setOp:function(kt,vt,ce){(Bt!==kt||Kt!==vt||ft!==ce)&&(i.stencilOp(kt,vt,ce),Bt=kt,Kt=vt,ft=ce)},setLocked:function(kt){G=kt},setClear:function(kt){se!==kt&&(i.clearStencil(kt),se=kt)},reset:function(){G=!1,rt=null,dt=null,Ct=null,Mt=null,Bt=null,Kt=null,ft=null,se=null}}}let r=new e,o=new n,a=new s,l={},A=new WeakMap,c={},u={},f={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,E=null,x=null,_=null,y=null,I=null,M=new _t(0,0,0),v=0,B=!1,b=null,w=null,R=null,Q=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=V>=1):P.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=V>=2);let z=null,J={},Z=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),H=new Qe().fromArray(Z),O=new Qe().fromArray(nt);function k(G,rt,dt,Ct){let Mt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(G,Bt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<dt;Kt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(rt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Bt}let j={};j[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Or),Pt(!1),Ie(ih),Y(i.CULL_FACE),It(Zs);function Y(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function it(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function ut(G,rt){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===rt&&f[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),f[i.DRAW_FRAMEBUFFER]=rt,f[i.READ_FRAMEBUFFER]=rt,!0):f[G]===rt?!1:(i.bindFramebuffer(G,rt),f[G]=rt,!0)}function ot(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function mt(G,rt){let dt=d,Ct=!1;if(G){dt=h.get(rt),dt===void 0&&(dt=[],h.set(rt,dt));let Mt=G.textures;if(dt.length!==Mt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Kt=Mt.length;Bt<Kt;Bt++)dt[Bt]=i.COLOR_ATTACHMENT0+Bt;dt.length=Mt.length,Ct=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(dt)}function Qt(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let bt={[js]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};bt[jf]=i.MIN,bt[ol]=i.MAX;let xt={[$f]:i.ZERO,[da]:i.ONE,[td]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function It(G,rt,dt,Ct,Mt,Bt,Kt,ft,se,kt){if(G===Zs){p===!0&&(it(i.BLEND),p=!1);return}if(p===!1&&(Y(i.BLEND),p=!0),G!==io){if(G!==g||kt!==B){if((C!==js||_!==js)&&(i.blendEquation(i.FUNC_ADD),C=js,_=js),kt)switch(G){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",G);break}else switch(G){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",G);break}E=null,x=null,y=null,I=null,M.set(0,0,0),v=0,g=G,B=kt}return}Mt=Mt||rt,Bt=Bt||dt,Kt=Kt||Ct,(rt!==C||Mt!==_)&&(i.blendEquationSeparate(bt[rt],bt[Mt]),C=rt,_=Mt),(dt!==E||Ct!==x||Bt!==y||Kt!==I)&&(i.blendFuncSeparate(xt[dt],xt[Ct],xt[Bt],xt[Kt]),E=dt,x=Ct,y=Bt,I=Kt),(ft.equals(M)===!1||se!==v)&&(i.blendColor(ft.r,ft.g,ft.b,se),M.copy(ft),v=se),g=G,B=!1}function Xt(G,rt){G.side===ne?it(i.CULL_FACE):Y(i.CULL_FACE);let dt=G.side===$e;rt&&(dt=!dt),Pt(dt),G.blending===no&&G.transparent===!1?It(Zs):It(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function Ie(G){G!==Wf?(Y(i.CULL_FACE),G!==w&&(G===ih?i.cullFace(i.BACK):G===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),w=G}function le(G){G!==R&&(N&&i.lineWidth(G),R=G)}function xe(G,rt,dt){G?(Y(i.POLYGON_OFFSET_FILL),(Q!==rt||L!==dt)&&(Q=rt,L=dt,o.getReversed()&&(rt=-rt,dt=-dt),i.polygonOffset(rt,dt))):it(i.POLYGON_OFFSET_FILL)}function me(G){G?Y(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Ee(G){G===void 0&&(G=i.TEXTURE0+U-1),z!==G&&(i.activeTexture(G),z=G)}function W(G,rt,dt){dt===void 0&&(z===null?dt=i.TEXTURE0+U-1:dt=z);let Ct=J[dt];Ct===void 0&&(Ct={type:void 0,texture:void 0},J[dt]=Ct),(Ct.type!==G||Ct.texture!==rt)&&(z!==dt&&(i.activeTexture(dt),z=dt),i.bindTexture(G,rt||j[G]),Ct.type=G,Ct.texture=rt)}function he(){let G=J[z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(G){Zt("WebGLState:",G)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(G){Zt("WebGLState:",G)}}function At(){try{i.texSubImage2D(...arguments)}catch(G){Zt("WebGLState:",G)}}function oe(){try{i.texSubImage3D(...arguments)}catch(G){Zt("WebGLState:",G)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Zt("WebGLState:",G)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Zt("WebGLState:",G)}}function D(){try{i.texStorage2D(...arguments)}catch(G){Zt("WebGLState:",G)}}function S(){try{i.texStorage3D(...arguments)}catch(G){Zt("WebGLState:",G)}}function q(){try{i.texImage2D(...arguments)}catch(G){Zt("WebGLState:",G)}}function lt(){try{i.texImage3D(...arguments)}catch(G){Zt("WebGLState:",G)}}function at(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function ct(G,rt){u[G]!==rt&&(i.pixelStorei(G,rt),u[G]=rt)}function ht(G){H.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function st(G){O.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),O.copy(G))}function et(G,rt){let dt=A.get(rt);dt===void 0&&(dt=new WeakMap,A.set(rt,dt));let Ct=dt.get(G);Ct===void 0&&(Ct=i.getUniformBlockIndex(rt,G.name),i.uniformBlockBinding(rt,Ct,Ct),dt.set(G,Ct))}function gt(G,rt,dt){let Mt=A.get(rt).get(G);l[Mt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,dt),l[Mt]=dt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},z=null,J={},f={},l={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,E=null,x=null,_=null,y=null,I=null,M=new _t(0,0,0),v=0,B=!1,b=null,w=null,R=null,Q=null,L=null,H.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:it,bindFramebuffer:ut,getBoundFramebuffer:ot,drawBuffers:mt,useProgram:Qt,setBlending:It,setMaterial:Xt,setFlipSided:Pt,setCullFace:Ie,setLineWidth:le,setPolygonOffset:xe,setScissorTest:me,activeTexture:Ee,bindTexture:W,unbindTexture:he,compressedTexImage2D:Vt,compressedTexImage3D:Yt,texImage2D:q,texImage3D:lt,pixelStorei:ct,getParameter:at,updateUBOMapping:et,uniformBlockBinding:gt,texStorage2D:D,texStorage3D:S,texSubImage2D:At,texSubImage3D:oe,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Tt,scissor:ht,viewport:st,reset:Rt}}function Ny(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new St,c=new WeakMap,u=new Set,f,h=new WeakMap,d=new Set,m=new FinalizationRegistry(D=>d.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return p?new OffscreenCanvas(D,S):zr("canvas")}function C(D,S,q){let lt=1,at=Tt(D);if((at.width>q||at.height>q)&&(lt=q/Math.max(at.width,at.height)),lt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ct=Math.floor(lt*at.width),ht=Math.floor(lt*at.height);f===void 0&&(f=g(ct,ht));let st=S?g(ct,ht):f;return st.width=ct,st.height=ht,st.getContext("2d").drawImage(D,0,0,ct,ht),Jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ct+"x"+ht+")."),st}else return"data"in D&&Jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function E(D){return D.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,S,q,lt,at,ct=!1){if(D!==null){if(i[D]!==void 0)return i[D];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ht;lt&&(ht=t.get("EXT_texture_norm16"),ht||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=S;if(S===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8),q===i.UNSIGNED_SHORT&&ht&&(st=ht.R16_EXT),q===i.SHORT&&ht&&(st=ht.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),S===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8),q===i.UNSIGNED_SHORT&&ht&&(st=ht.RG16_EXT),q===i.SHORT&&ht&&(st=ht.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RG8UI),q===i.UNSIGNED_SHORT&&(st=i.RG16UI),q===i.UNSIGNED_INT&&(st=i.RG32UI),q===i.BYTE&&(st=i.RG8I),q===i.SHORT&&(st=i.RG16I),q===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGB8UI),q===i.UNSIGNED_SHORT&&(st=i.RGB16UI),q===i.UNSIGNED_INT&&(st=i.RGB32UI),q===i.BYTE&&(st=i.RGB8I),q===i.SHORT&&(st=i.RGB16I),q===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),q===i.UNSIGNED_INT&&(st=i.RGBA32UI),q===i.BYTE&&(st=i.RGBA8I),q===i.SHORT&&(st=i.RGBA16I),q===i.INT&&(st=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&ht&&(st=ht.RGB16_EXT),q===i.SHORT&&ht&&(st=ht.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),S===i.RGBA){let et=ct?Gr:pe.getTransfer(at);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=et===Be?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ht&&(st=ht.RGBA16_EXT),q===i.SHORT&&ht&&(st=ht.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function I(D,S){let q;return D?S===null||S===ci||S===$s?q=i.DEPTH24_STENCIL8:S===qe?q=i.DEPTH32F_STENCIL8:S===Ki&&(q=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ci||S===$s?q=i.DEPTH_COMPONENT24:S===qe?q=i.DEPTH_COMPONENT32F:S===Ki&&(q=i.DEPTH_COMPONENT16),q}function M(D,S){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==Te&&D.minFilter!==ae?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function v(D){let S=new WeakRef(D);n.get(D).__ref=S,d.add(S),m.register(D,S,S)}function B(D){let S=n.get(D).__ref;S!==void 0&&(d.delete(S),m.unregister(S))}function b(D){R(D.target)}function w(D){Q(D.target)}function R(D){D.removeEventListener("dispose",b),B(D),U(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function Q(D){D.removeEventListener("dispose",w),B(D),V(D)}function L(){for(let D of d){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?Q(S):R(S))}d.clear(),u.clear()}function U(D){let S=n.get(D);if(S.__webglInit===void 0)return;let q=D.source,lt=h.get(q);if(lt){let at=lt[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&N(D),Object.keys(lt).length===0&&h.delete(q)}n.remove(D)}function N(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let q=D.source,lt=h.get(q);delete lt[S.__cacheKey],o.memory.textures--}function V(D){let S=n.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&R(q),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let ct=0;ct<S.__webglFramebuffer[at].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[at][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=D.textures;for(let at=0,ct=lt.length;at<ct;at++){let ht=n.get(lt[at]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(lt[at])}n.remove(D)}let P=0;function z(){P=0}function J(){return P}function Z(D){P=D}function nt(){let D=P;return D>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function H(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function O(D,S){let q=n.get(D);if(D.isVideoTexture&&oe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let lt=D.image;if(lt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(q,D,S);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function k(D,S){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){It(q,D,S);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function j(D,S){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){It(q,D,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function Y(D,S){let q=n.get(D);if(D.version>0&&q.__version!==D.version){Xt(q,D,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let it={[ze]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},ut={[Te]:i.NEAREST,[so]:i.NEAREST_MIPMAP_NEAREST,[ph]:i.NEAREST_MIPMAP_LINEAR,[ae]:i.LINEAR,[fd]:i.LINEAR_MIPMAP_NEAREST,[Ue]:i.LINEAR_MIPMAP_LINEAR},ot={[md]:i.NEVER,[Eh]:i.ALWAYS,[Id]:i.LESS,[xh]:i.LEQUAL,[Cd]:i.EQUAL,[_h]:i.GEQUAL,[xd]:i.GREATER,[_d]:i.NOTEQUAL};function mt(D,S){let q=S.magFilter,lt=S.minFilter;if(S.type===qe&&S.format!==mi&&S.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((q!==Te||lt!==Te&&lt!==so)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Te,lt=lt!==Te&&lt!==ae&&S.mipmaps.length>0?so:Te),i.texParameteri(D,i.TEXTURE_WRAP_S,it[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,it[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,it[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[lt]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==ph&&S.minFilter!==Ue||S.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(D,S){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",b),v(S));let lt=S.source,at=h.get(lt);at===void 0&&(at={},h.set(lt,at));let ct=H(S);if(ct!==D.__cacheKey){at[ct]===void 0&&(at[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[ct].usedTimes++;let ht=at[D.__cacheKey];ht!==void 0&&(at[D.__cacheKey].usedTimes--,ht.usedTimes===0&&N(S)),D.__cacheKey=ct,D.__webglTexture=at[ct].texture}return q}function bt(D,S,q){return Math.floor(Math.floor(D/q)/S)}function xt(D,S,q,lt){let ct=D.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,lt,S.data);else{ct.sort((Rt,G)=>Rt.start-G.start);let ht=0;for(let Rt=1;Rt<ct.length;Rt++){let G=ct[ht],rt=ct[Rt],dt=G.start+G.count,Ct=bt(rt.start,S.width,4),Mt=bt(G.start,S.width,4);rt.start<=dt+1&&Ct===Mt&&bt(rt.start+rt.count-1,S.width,4)===Ct?G.count=Math.max(G.count,rt.start+rt.count-G.start):(++ht,ct[ht]=rt)}ct.length=ht+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Rt=0,G=ct.length;Rt<G;Rt++){let rt=ct[Rt],dt=Math.floor(rt.start/4),Ct=Math.ceil(rt.count/4),Mt=dt%S.width,Bt=Math.floor(dt/S.width),Kt=Ct,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Bt,Kt,ft,q,lt,S.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function It(D,S,q){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);let at=Qt(D,S),ct=S.source;e.bindTexture(lt,D.__webglTexture,i.TEXTURE0+q);let ht=n.get(ct);if(ct.version!==ht.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=pe.getPrimaries(pe.workingColorSpace),se=S.colorSpace===Wn?null:pe.getPrimaries(S.colorSpace),kt=S.colorSpace===Wn||ft===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let et=C(S.image,!1,s.maxTextureSize);et=Nt(S,et);let gt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),G=y(S.internalFormat,gt,Rt,S.normalized,S.colorSpace,S.isVideoTexture);mt(lt,S);let rt,dt=S.mipmaps,Ct=S.isVideoTexture!==!0,Mt=ht.__version===void 0||at===!0,Bt=ct.dataReady,Kt=M(S,et);if(S.isDepthTexture)G=I(S.format===Mi,S.type),Mt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,G,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,G,et.width,et.height,0,gt,Rt,null));else if(S.isDataTexture)if(dt.length>0){Ct&&Mt&&e.texStorage2D(i.TEXTURE_2D,Kt,G,dt[0].width,dt[0].height);for(let ft=0,se=dt.length;ft<se;ft++)rt=dt[ft],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,gt,Rt,rt.data):e.texImage2D(i.TEXTURE_2D,ft,G,rt.width,rt.height,0,gt,Rt,rt.data);S.generateMipmaps=!1}else Ct?(Mt&&e.texStorage2D(i.TEXTURE_2D,Kt,G,et.width,et.height),Bt&&xt(S,et,gt,Rt)):e.texImage2D(i.TEXTURE_2D,0,G,et.width,et.height,0,gt,Rt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ct&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,G,dt[0].width,dt[0].height,et.depth);for(let ft=0,se=dt.length;ft<se;ft++)if(rt=dt[ft],S.format!==en)if(gt!==null)if(Ct){if(Bt)if(S.layerUpdates.size>0){let kt=Dh(rt.width,rt.height,S.format,S.type);for(let vt of S.layerUpdates){let ce=rt.data.subarray(vt*kt/rt.data.BYTES_PER_ELEMENT,(vt+1)*kt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,vt,rt.width,rt.height,1,gt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,rt.width,rt.height,et.depth,gt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,G,rt.width,rt.height,et.depth,0,rt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,rt.width,rt.height,et.depth,gt,Rt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,G,rt.width,rt.height,et.depth,0,gt,Rt,rt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ct&&Mt&&e.texStorage2D(i.TEXTURE_2D,Kt,G,dt[0].width,dt[0].height);for(let ft=0,se=dt.length;ft<se;ft++)rt=dt[ft],S.format!==en?gt!==null?Ct?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,gt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,G,rt.width,rt.height,0,rt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,gt,Rt,rt.data):e.texImage2D(i.TEXTURE_2D,ft,G,rt.width,rt.height,0,gt,Rt,rt.data)}else if(S.isDataArrayTexture)if(Ct){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,G,et.width,et.height,et.depth),Bt)if(S.layerUpdates.size>0){let ft=Dh(et.width,et.height,S.format,S.type);for(let se of S.layerUpdates){let kt=et.data.subarray(se*ft/et.data.BYTES_PER_ELEMENT,(se+1)*ft/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,et.width,et.height,1,gt,Rt,kt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Rt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,et.width,et.height,et.depth,0,gt,Rt,et.data);else if(S.isData3DTexture)Ct?(Mt&&e.texStorage3D(i.TEXTURE_3D,Kt,G,et.width,et.height,et.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Rt,et.data)):e.texImage3D(i.TEXTURE_3D,0,G,et.width,et.height,et.depth,0,gt,Rt,et.data);else if(S.isFramebufferTexture){if(Mt)if(Ct)e.texStorage2D(i.TEXTURE_2D,Kt,G,et.width,et.height);else{let ft=et.width,se=et.height;for(let kt=0;kt<Kt;kt++)e.texImage2D(i.TEXTURE_2D,kt,G,ft,se,0,gt,Rt,null),ft>>=1,se>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ft){ft.appendChild(et),u.add(S),ft.onpaint=ce=>{let He=ce.changedElements;for(let wn of u)He.includes(wn.image)&&(wn.needsUpdate=!0)},ft.requestPaint();return}let se;try{se=ft.getElementImageDefaultSize(et)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ft.requestPaint();return}let kt=Math.ceil(se.width),vt=Math.ceil(se.height);if(kt===0||vt===0)return;(Mt||D.__width!==kt||D.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=kt,D.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:kt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(Ct&&Mt){let ft=Tt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,G,ft.width,ft.height)}for(let ft=0,se=dt.length;ft<se;ft++)rt=dt[ft],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,gt,Rt,rt):e.texImage2D(i.TEXTURE_2D,ft,G,gt,Rt,rt);S.generateMipmaps=!1}else if(Ct){if(Mt){let ft=Tt(et);e.texStorage2D(i.TEXTURE_2D,Kt,G,ft.width,ft.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Rt,et)}else e.texImage2D(i.TEXTURE_2D,0,G,gt,Rt,et);E(S)&&S.mipmapsAutoUpdate===!0&&x(lt),ht.__version=ct.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Xt(D,S,q){if(S.image.length!==6)return;let lt=Qt(D,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let ct=n.get(at);if(at.version!==ct.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let ht=pe.getPrimaries(pe.workingColorSpace),st=S.colorSpace===Wn?null:pe.getPrimaries(S.colorSpace),et=S.colorSpace===Wn||ht===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,Rt=S.image[0]&&S.image[0].isDataTexture,G=[];for(let vt=0;vt<6;vt++)!gt&&!Rt?G[vt]=C(S.image[vt],!0,s.maxCubemapSize):G[vt]=Rt?S.image[vt].image:S.image[vt],G[vt]=Nt(S,G[vt]);let rt=G[0],dt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Mt=y(S.internalFormat,dt,Ct,S.normalized,S.colorSpace),Bt=S.isVideoTexture!==!0,Kt=ct.__version===void 0||lt===!0,ft=at.dataReady,se=M(S,rt);mt(i.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(Mt=I(S.format===Mi,S.type),Kt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,rt.width,rt.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Mt,rt.width,rt.height,0,dt,Ct,null)}else if(gt){Bt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Mt,rt.width,rt.height);for(let vt=0;vt<6;vt++){kt=G[vt].mipmaps;for(let ce=0;ce<kt.length;ce++){let He=kt[ce];S.format!==en?dt!==null?Bt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,0,0,He.width,He.height,dt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,Mt,He.width,He.height,0,He.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,0,0,He.width,He.height,dt,Ct,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,Mt,He.width,He.height,0,dt,Ct,He.data)}}}else{if(kt=S.mipmaps,Bt&&Kt){kt.length>0&&se++;let vt=Tt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Rt){Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,G[vt].width,G[vt].height,dt,Ct,G[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Mt,G[vt].width,G[vt].height,0,dt,Ct,G[vt].data);for(let ce=0;ce<kt.length;ce++){let wn=kt[ce].image[vt].image;Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,0,0,wn.width,wn.height,dt,Ct,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,Mt,wn.width,wn.height,0,dt,Ct,wn.data)}}else{Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,Ct,G[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Mt,dt,Ct,G[vt]);for(let ce=0;ce<kt.length;ce++){let He=kt[ce];Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,0,0,dt,Ct,He.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,Mt,dt,Ct,He.image[vt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ct.__version=at.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Pt(D,S,q,lt,at,ct){let ht=r.convert(q.format,q.colorSpace),st=r.convert(q.type),et=y(q.internalFormat,ht,st,q.normalized,q.colorSpace),gt=n.get(S),Rt=n.get(q);if(Rt.__renderTarget=S,!gt.__hasExternalTextures){let G=Math.max(1,S.width>>ct),rt=Math.max(1,S.height>>ct);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,ct,et,G,rt,S.depth,0,ht,st,null):e.texImage2D(at,ct,et,G,rt,0,ht,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,at,Rt.__webglTexture,0,Yt(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,at,Rt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(D,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let lt=S.depthTexture,at=lt&&lt.isDepthTexture?lt.type:null,ct=I(S.stencilBuffer,at),ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(S),ct,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,D)}else{let lt=S.textures;for(let at=0;at<lt.length;at++){let ct=lt[at],ht=r.convert(ct.format,ct.colorSpace),st=r.convert(ct.type),et=y(ct.internalFormat,ht,st,ct.normalized,ct.colorSpace);At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(S),et,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(S),et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(D,S,q){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(S.depthTexture);at.__renderTarget=S;let ct=lt?S.depthTexture.image[0]:S.depthTexture.image;(!at.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),lt?Y(S.depthTexture,0):O(S.depthTexture,0);let ht=at.__webglTexture,st=Yt(S),et=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,gt=S.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===mi)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,ht,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,ht,0);else if(S.depthTexture.format===Mi)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,ht,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(D){let S=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let lt=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",at)};lt.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=lt}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)le(S.__webglFramebuffer[lt],D,lt);else D.texture.mipmaps.length>0?le(S.__webglFramebuffer[0],D,0):le(S.__webglFramebuffer,D,0);else if(q){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ie(S.__webglDepthbuffer[lt],D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ct)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ie(S.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,S,q){let lt=n.get(D);S!==void 0&&Pt(lt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&xe(D)}function Ee(D){let S=D.texture,q=n.get(D),lt=n.get(S);D.addEventListener("dispose",w),v(D);let at=D.textures,ct=D.isWebGLCubeRenderTarget===!0,ht=at.length>1;if(ht||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,o.memory.textures++),ct){q.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps.length>0){q.__webglFramebuffer[st]=[];for(let et=0;et<S.mipmaps.length;et++)q.__webglFramebuffer[st][et]=i.createFramebuffer()}else q.__webglFramebuffer[st]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)q.__webglFramebuffer[st]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ht)for(let st=0,et=at.length;st<et;st++){let gt=n.get(at[st]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let et=at[st];q.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[st]);let gt=r.convert(et.format,et.colorSpace),Rt=r.convert(et.type),G=y(et.internalFormat,gt,Rt,et.normalized,et.colorSpace,D.isXRRenderTarget===!0),rt=Yt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,G,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,q.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),mt(i.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)Pt(q.__webglFramebuffer[st][et],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et);else Pt(q.__webglFramebuffer[st],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);E(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let st=0,et=at.length;st<et;st++){let gt=at[st],Rt=n.get(gt),G=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Rt.__webglTexture),mt(G,gt),Pt(q.__webglFramebuffer,D,gt,i.COLOR_ATTACHMENT0+st,G,0),E(gt)&&x(G)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,lt.__webglTexture),mt(st,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)Pt(q.__webglFramebuffer[et],D,S,i.COLOR_ATTACHMENT0,st,et);else Pt(q.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,st,0);E(S)?x(st):S.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&xe(D)}function W(D){let S=D.textures;for(let q=0,lt=S.length;q<lt;q++){let at=S[q];if(E(at)&&at.mipmapsAutoUpdate===!0){let ct=_(D),ht=n.get(at).__webglTexture;e.bindTexture(ct,ht),x(ct),e.unbindTexture()}}}let he=[];function Vt(D){if(D.samples>0){if(At(D)===!1){let S=D.textures,q=D.width,lt=D.height,at=i.COLOR_BUFFER_BIT,ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(D),st=S.length>1;if(st)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);let Rt=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,at,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&he.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);let Rt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Yt(D){return Math.min(s.maxSamples,D.samples)}function At(D){let S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function oe(D){let S=o.render.frame;c.get(D)!==S&&(c.set(D,S),D.update())}function Nt(D,S){let q=D.colorSpace,lt=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==ks&&q!==Wn&&(pe.getTransfer(q)===Be?(lt!==en||at!==$t)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),S}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(A.width=D.naturalWidth||D.width,A.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(A.width=D.displayWidth,A.height=D.displayHeight):(A.width=D.width,A.height=D.height),A}this.allocateTextureUnit=nt,this.resetTextureUnits=z,this.getTextureUnits=J,this.setTextureUnits=Z,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=me,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=At,this.dispose=L}function Uy(i,t){function e(n,s=Wn){let r,o=pe.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ro)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===mh)return i.SHORT;if(n===Ki)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===tr)return i.RGB;if(n===en)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Ve)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===An)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===xs||n===Yi||n===xa||n===Wi)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===fl||n===_s||n===er)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_s)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===er)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===nr||n===ir||n===lo||n===Ao||n===sr||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===nr)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ir)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qi||n===dl||n===pl||n===gl||n===Es||n===ml||n===Il||n===Cl||n===xl||n===_l||n===El||n===yl||n===Ml||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qi)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Es)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ys||n===Bl||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ys)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===rr||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Py,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,A=null,c=null,u=null,f=null,h=null,d=null,m=typeof XRWebGLBinding<"u",p=new zh,g={},C=e.getContextAttributes(),E=null,x=null,_=[],y=[],I=new St,M=null,v=null,B=new yn;B.viewport=new Qe;let b=new yn;b.viewport=new Qe;let w=[B,b],R=new rl,Q=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let O=_[H];return O===void 0&&(O=new Wr,_[H]=O),O.getTargetRaySpace()},this.getControllerGrip=function(H){let O=_[H];return O===void 0&&(O=new Wr,_[H]=O),O.getGripSpace()},this.getHand=function(H){let O=_[H];return O===void 0&&(O=new Wr,_[H]=O),O.getHandSpace()};function U(H){let O=y.indexOf(H.inputSource);if(O===-1)return;let k=_[O];k!==void 0&&(k.update(H.inputSource,H.frame,A||o),k.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let H=0;H<_.length;H++){let O=y[H];O!==null&&(y[H]=null,_[H].disconnect(O))}Q=null,L=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(E),h=null,f=null,u=null,s=null,x=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(I.width,I.height,!1),v!==null){let H=v.camera;H.fov=v.fov,H.zoom=v.zoom,H.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(H){A=H},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),C.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,j=null,Y=null;C.depth&&(Y=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=C.stencil?Mi:mi,j=C.stencil?$s:ci);let it={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new hn(f.textureWidth,f.textureHeight,{format:en,type:$t,depthTexture:new zi(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let k={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new hn(h.framebufferWidth,h.framebufferHeight,{format:en,type:$t,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),A=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(H){for(let O=0;O<H.removed.length;O++){let k=H.removed[O],j=y.indexOf(k);j>=0&&(y[j]=null,_[j].disconnect(k))}for(let O=0;O<H.added.length;O++){let k=H.added[O],j=y.indexOf(k);if(j===-1){for(let it=0;it<_.length;it++)if(it>=y.length){y.push(k),j=it;break}else if(y[it]===null){y[it]=k,j=it;break}if(j===-1)break}let Y=_[j];Y&&Y.connect(k)}}function P(H,O){O===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(O.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let O=H.near,k=H.far;p.texture!==null&&(p.depthNear>0&&(O=p.depthNear),p.depthFar>0&&(k=p.depthFar)),R.near=b.near=B.near=O,R.far=b.far=B.far=k,(Q!==R.near||L!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),Q=R.near,L=R.far),R.layers.mask=H.layers.mask|6,B.layers.mask=R.layers.mask&-5,b.layers.mask=R.layers.mask&-3;let j=H.parent,Y=R.cameras;P(R,j);for(let it=0;it<Y.length;it++)P(Y[it],j);R.projectionMatrix.copy(B.projectionMatrix),R.projectionMatrixInverse.copy(B.projectionMatrixInverse),v===null&&H.isPerspectiveCamera&&(v={camera:H,fov:H.fov,zoom:H.zoom}),z(H,R,j)};function z(H,O,k){k===null?H.matrix.copy(O.matrixWorld):(H.matrix.copy(k.matrixWorld),H.matrix.invert(),H.matrix.multiply(O.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(O.projectionMatrix),H.projectionMatrixInverse.copy(O.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Vr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(H){return g[H]};let J=null;function Z(H,O){if(c=O.getViewerPose(A||o),d=O,c!==null){let k=c.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let j=!1;k.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let ot=0;ot<k.length;ot++){let mt=k[ot],Qt=null;if(h!==null)Qt=h.getViewport(mt);else{let xt=u.getViewSubImage(f,mt);Qt=xt.viewport,ot===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let bt=w[ot];bt===void 0&&(bt=new yn,bt.layers.enable(ot),bt.viewport=new Qe,w[ot]=bt),bt.matrix.fromArray(mt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(mt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),ot===0&&(R.matrix.copy(bt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(bt)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let ot=u.getDepthInformation(k[0]);ot&&ot.isValid&&ot.texture&&p.init(ot,s.renderState)}if(Y&&Y.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let ot=0;ot<k.length;ot++){let mt=k[ot].camera;if(mt){let Qt=g[mt];Qt||(Qt=new na,g[mt]=Qt);let bt=u.getCameraImage(mt);Qt.sourceTexture=bt}}}}for(let k=0;k<_.length;k++){let j=y[k],Y=_[k];j!==null&&Y!==void 0&&Y.update(j,O,A||o)}J&&J(H,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),d=null}let nt=new Zd;nt.setAnimationLoop(Z),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},Gy=new ee,ap=new te;ap.set(-1,0,0,0,1,0,0,0,1);function ky(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,bh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,C,E,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,C,E):g.isSpriteMaterial?A(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===$e&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===$e&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let C=t.get(g),E=C.envMap,x=C.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ap),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,C,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*C,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,C){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let C=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zy(i,t,e,n){let s={},r={};function o(C,E){let x=E.program;n.uniformBlockBinding(C,x,s[C.id])}function a(C,E){let x=s[C.id];x===void 0&&(d(C),x=l(C),s[C.id]=x,C.addEventListener("dispose",p));let _=E.program;n.updateUBOMapping(C,_);let y=t.render.frame;r[C.id]!==y&&(A(C),r[C.id]=y)}function l(C){let E=i.createBuffer(),x=C.__size,_=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function A(C){let E=s[C.id],x=C.uniforms,_=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,I=x.length;y<I;y++){let M=x[y];if(Array.isArray(M))for(let v=0,B=M.length;v<B;v++)c(M[v],y,v,_);else c(M,y,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(C,E,x,_){if(f(C,E,x,_)===!0){let y=C.__offset,I=C.value;if(Array.isArray(I)){let M=0;for(let v=0;v<I.length;v++){let B=I[v],b=m(B,!0);u(B,C.__data,M),M+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else u(I,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}function u(C,E,x){typeof C=="number"||typeof C=="boolean"?E[x]=C:C.isMatrix3?(E[x]=C.elements[0],E[x+1]=C.elements[1],E[x+2]=C.elements[2],E[x+3]=0,E[x+4]=C.elements[3],E[x+5]=C.elements[4],E[x+6]=C.elements[5],E[x+7]=0,E[x+8]=C.elements[6],E[x+9]=C.elements[7],E[x+10]=C.elements[8],E[x+11]=0):ArrayBuffer.isView(C)?E.set(C.subarray(0,E.length-x),x):C.toArray(E,x)}function f(C,E,x,_){let y=C.value,I=E+"_"+x;if(Array.isArray(y)){_[I]===void 0&&(_[I]=[]);let M=_[I],v=!1;for(let B=0;B<y.length;B++)h(y[B],M,B)===!0&&(v=!0);return v}return h(y,_,I)}function h(C,E,x){if(E[x]===void 0)return typeof C=="number"||typeof C=="boolean"?E[x]=C:ArrayBuffer.isView(C)?E[x]=C.slice():E[x]=C.clone(),!0;{let _=E[x];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return E[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(_.equals(C)===!1)return _.copy(C),!0}}return!1}function d(C){let E=C.uniforms,x=0,_=16;for(let I=0,M=E.length;I<M;I++){let v=Array.isArray(E[I])?E[I]:[E[I]];for(let B=0,b=v.length;B<b;B++){let w=v[B],R=Array.isArray(w.value)?w.value:[w.value],Q=Array.isArray(E[I])||Array.isArray(w.value),L=x;for(let N=0,V=R.length;N<V;N++){let P=R[N],z=m(P,Q),J=x%_,Z=J%z.boundary,nt=J+Z;x+=Z,nt!==0&&_-nt<z.storage&&(x+=_-nt),N===0&&(L=x),x+=z.storage}let U=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new U((x-L)/Float32Array.BYTES_PER_ELEMENT),w.__offset=L}}let y=x%_;return y>0&&(x+=_-y),C.__size=x,C.__cache={},this}function m(C,E){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",C),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(C){let E=C.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Vy(){return vi===null&&(vi=new Fe(Hy,16,16,An,tn),vi.name="DFG_LUT",vi.minFilter=ae,vi.magFilter=ae,vi.wrapS=si,vi.wrapT=si,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Ql=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:A=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=$t}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=h,p=new Set([ul,hl,Al]),g=new Set([$t,ci,Ki,$s,cl,ll]),C=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,y=null,I=[],M=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1,w=null,R=null,Q=null,L=null;this._outputColorSpace=ge;let U=0,N=0,V=null,P=-1,z=null,J=new Qe,Z=new Qe,nt=null,H=new _t(0),O=0,k=e.width,j=e.height,Y=1,it=null,ut=null,ot=new Qe(0,0,k,j),mt=new Qe(0,0,k,j),Qt=!1,bt=new xi,xt=new Pc,It=!1,Xt=!1,Pt=new ee,Ie=new F,le=new Qe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ee(){return V===null?Y:1}let W=n;function he(T,K){return e.getContext(T,K)}let Vt,Yt,At,oe,Nt,Tt,D,S,q,lt,at,ct,ht,st,et,gt,Rt,G,rt,dt,Ct,Mt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:A,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),W===null){let K="webgl2";if(W=he(K,T),W===null)throw he(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Zt("WebGLRenderer: "+T.message),T}function Kt(){Vt=new eE(W),Vt.init(),Ct=new Uy(W,Vt),Yt=new V_(W,Vt,t,Ct),At=new Ly(W,Vt),Yt.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),R=W.createFramebuffer(),Q=W.createFramebuffer(),L=W.createFramebuffer(),oe=new sE(W),Nt=new _y,Tt=new Ny(W,Vt,At,Nt,Yt,Ct,oe),D=new tE(B),S=new iC(W),Mt=new z_(W,S),q=new nE(W,S,oe,Mt),lt=new oE(W,q,S,Mt,oe),G=new rE(W,Yt,Tt),et=new K_(Nt),at=new xy(B,D,Vt,Yt,Mt,et),ct=new ky(B,Nt),ht=new yy,st=new by(Vt),Rt=new k_(B,D,At,lt,d,l),gt=new Fy(B,lt,Yt),Bt=new zy(W,oe,Yt,At),rt=new H_(W,Vt,oe),dt=new iE(W,Vt,oe),oe.programs=at.programs,B.capabilities=Yt,B.extensions=Vt,B.properties=Nt,B.renderLists=ht,B.shadowMap=gt,B.state=At,B.info=oe}m!==$t&&(v=new cE(m,e.width,e.height,a,s,r));let ft=new Hh(B,W);this.xr=ft,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=Vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T===void 0||T===Y||(Y=T,this.setSize(k,j,!1))},this.getSize=function(T){return T.set(k,j)},this.setSize=function(T,K,tt=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,j=K,e.width=Math.floor(T*Y),e.height=Math.floor(K*Y),tt===!0&&(e.style.width=T+"px",e.style.height=K+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,T,K)},this.getDrawingBufferSize=function(T){return T.set(k*Y,j*Y).floor()},this.setDrawingBufferSize=function(T,K,tt){k=T,j=K,Y=tt,e.width=Math.floor(T*tt),e.height=Math.floor(K*tt),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,T,K)},this.setEffects=function(T){if(m===$t){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let K=0;K<T.length;K++)if(T[K].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,K,tt,X){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,K,tt,X),At.viewport(J.copy(ot).multiplyScalar(Ee()).round())},this.getScissor=function(T){return T.copy(mt)},this.setScissor=function(T,K,tt,X){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,K,tt,X),At.scissor(Z.copy(mt).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){At.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,K=!0,tt=!0){let X=0;if(T){let $=!1;if(V!==null){let Et=V.texture.format;$=p.has(Et)}if($){let Et=V.texture.type,Ut=g.has(Et),yt=Rt.getClearColor(),Dt=Rt.getClearAlpha(),Wt=yt.r,jt=yt.g,Ce=yt.b;Ut?(C[0]=Wt,C[1]=jt,C[2]=Ce,C[3]=Dt,W.clearBufferuiv(W.COLOR,0,C)):(E[0]=Wt,E[1]=jt,E[2]=Ce,E[3]=Dt,W.clearBufferiv(W.COLOR,0,E))}else X|=W.COLOR_BUFFER_BIT}K&&(X|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(X|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&W.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),w=T},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),v!==null&&v.dispose(),Rt.dispose(),ht.dispose(),st.dispose(),Tt.dispose(),Nt.dispose(),D.dispose(),lt.dispose(),q.dispose(),Mt.dispose(),Bt.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ds),ft.removeEventListener("sessionend",On),Qn.stop()};function se(T){T.preventDefault(),Wo("WebGLRenderer: Context Lost."),b=!0}function kt(){Wo("WebGLRenderer: Context Restored."),b=!1;let T=oe.autoReset,K=gt.enabled,tt=gt.autoUpdate,X=gt.needsUpdate,$=gt.type;Kt(),oe.autoReset=T,gt.enabled=K,gt.autoUpdate=tt,gt.needsUpdate=X,gt.type=$}function vt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let K=T.target;K.removeEventListener("dispose",ce),He(K)}function He(T){wn(T),Nt.remove(T)}function wn(T){let K=Nt.get(T).programs;K!==void 0&&(K.forEach(function(tt){at.releaseProgram(tt)}),(T.isShaderMaterial||T.isNodeMaterial)&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,K,tt,X,$,Et){K===null&&(K=xe);let Ut=$.isMesh&&$.matrixWorld.determinantAffine()<0,yt=Wa(T,K,tt,X,$);At.setMaterial(X,Ut);let Dt=tt.index,Wt=1;if(X.wireframe===!0){if(Dt=q.getWireframeAttribute(tt),Dt===void 0)return;Wt=2}let jt=tt.drawRange,Ce=tt.attributes.position,zt=jt.start*Wt,de=(jt.start+jt.count)*Wt;Et!==null&&(zt=Math.max(zt,Et.start*Wt),de=Math.min(de,(Et.start+Et.count)*Wt)),Dt!==null?(zt=Math.max(zt,0),de=Math.min(de,Dt.count)):Ce!=null&&(zt=Math.max(zt,0),de=Math.min(de,Ce.count));let Ye=de-zt;if(Ye<0||Ye===1/0)return;Mt.setup($,X,yt,tt,Dt);let Ne,De=rt;if(Dt!==null&&(Ne=S.get(Dt),De=dt,De.setIndex(Ne)),$.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*Ee()),De.setMode(W.LINES)):De.setMode(W.TRIANGLES);else if($.isLine){let pn=X.linewidth;pn===void 0&&(pn=1),At.setLineWidth(pn*Ee()),$.isLineSegments?De.setMode(W.LINES):$.isLineLoop?De.setMode(W.LINE_LOOP):De.setMode(W.LINE_STRIP)}else $.isPoints?De.setMode(W.POINTS):$.isSprite&&De.setMode(W.TRIANGLES);if($.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let pn=$._multiDrawStarts,Ot=$._multiDrawCounts,_n=$._multiDrawCount,ve=Dt?S.get(Dt).bytesPerElement:1,Fs=Nt.get(X).currentProgram.getUniforms();for(let gn=0;gn<_n;gn++)Fs.setValue(W,"_gl_DrawID",gn),De.render(pn[gn]/ve,Ot[gn])}else if($.isInstancedMesh)De.renderInstances(zt,Ye,$.count);else if(tt.isInstancedBufferGeometry){let pn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ot=Math.min(tt.instanceCount,pn);De.renderInstances(zt,Ye,Ot)}else De.render(zt,Ye)};function os(T,K,tt,X){w!==null&&T.isNodeMaterial&&w.setObject(X,T),It===!0&&et.setState(T,tt,!1),T.transparent===!0&&T.side===ne&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,on(T,K,X),T.side=Tn,T.needsUpdate=!0,on(T,K,X),T.side=ne):on(T,K,X)}this.compile=function(T,K,tt=null){tt===null&&(tt=T),w!==null&&w.renderStart(T,K,tt),y=st.get(tt),y.init(K),M.push(y),tt.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),T!==tt&&T.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),w!==null&&w.updateLights(y.state.lightsArray),Xt=this.localClippingEnabled,It=et.init(this.clippingPlanes,Xt),It===!0&&et.setGlobalState(this.clippingPlanes,K),w!==null&&gt.render(y.state.shadowsArray,tt,K);let X=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Et=$.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let yt=Et[Ut];os(yt,tt,K,$),X.add(yt)}else os(Et,tt,K,$),X.add(Et)}),y=M.pop(),w!==null&&w.renderEnd(),X},this.compileAsync=function(T,K,tt=null){let X=this.compile(T,K,tt);return new Promise($=>{function Et(){if(X.forEach(function(Ut){let Dt=Nt.get(Ut).currentProgram;(Dt===void 0||Dt.isReady())&&X.delete(Ut)}),X.size===0){$(T);return}setTimeout(Et,10)}Vt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let gr=null;function mr(T){gr&&gr(T)}function Ds(){Qn.stop()}function On(){Qn.start()}let Qn=new Zd;Qn.setAnimationLoop(mr),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){gr=T,ft.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},ft.addEventListener("sessionstart",Ds),ft.addEventListener("sessionend",On),this.render=function(T,K){if(K!==void 0&&K.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w!==null&&w.renderStart(T,K);let tt=ft.enabled===!0&&ft.isPresenting===!0,X=v!==null&&(V===null||tt)&&v.begin(B,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(B,T,K,V),y=st.get(T,M.length),y.init(K),y.state.textureUnits=Tt.getTextureUnits(),M.push(y),Pt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?xt.setFromArrayCamera(K):bt.setFromProjectionMatrix(Pt,kn,K.reversedDepth),Xt=this.localClippingEnabled,It=et.init(this.clippingPlanes,Xt),_=ht.get(T,I.length),_.init(),I.push(_),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ut=B.xr.getDepthSensingMesh();Ut!==null&&Ir(Ut,K,-1/0,B.sortObjects)}Ir(T,K,0,B.sortObjects),_.finish(),w!==null&&w.updateLights(y.state.lightsArray),B.sortObjects===!0&&_.sort(it,ut),me=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,me&&Rt.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),It===!0&&et.beginShadows();let $=y.state.shadowsArray;if(gt.render($,T,K),It===!0&&et.endShadows(),(X&&v.hasRenderPass())===!1){let Ut=_.opaque,yt=_.transmissive;if(y.setupLights(),K.isArrayCamera){let Dt=K.cameras;if(yt.length>0)for(let Wt=0,jt=Dt.length;Wt<jt;Wt++){let Ce=Dt[Wt];Ya(Ut,yt,T,Ce)}me&&Rt.render(T);for(let Wt=0,jt=Dt.length;Wt<jt;Wt++){let Ce=Dt[Wt];Cr(_,T,Ce,Ce.viewport)}}else yt.length>0&&Ya(Ut,yt,T,K),me&&Rt.render(T),Cr(_,T,K)}V!==null&&N===0&&(Tt.updateMultisampleRenderTarget(V),Tt.updateRenderTargetMipmap(V)),X&&v.end(B),T.isScene===!0&&T.onAfterRender(B,T,K),Mt.resetDefaultState(),P=-1,z=null,M.pop(),M.length>0?(y=M[M.length-1],Tt.setTextureUnits(y.state.textureUnits),It===!0&&et.setGlobalState(B.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,w!==null&&w.renderEnd()};function Ir(T,K,tt,X){if(T.visible===!1)return;if(T.layers.test(K.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(K);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Ut=K.isArrayCamera?xt:bt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){X&&le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let yt=lt.update(T),Dt=T.material;Dt.visible&&_.push(T,yt,Dt,tt,le.z,null,K)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=K.isArrayCamera?xt:bt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let yt=lt.update(T),Dt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),le.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),le.copy(yt.boundingSphere.center)),le.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(Dt)){let Wt=yt.groups;for(let jt=0,Ce=Wt.length;jt<Ce;jt++){let zt=Wt[jt],de=Dt[zt.materialIndex];de&&de.visible&&_.push(T,yt,de,tt,le.z,zt,K)}}else Dt.visible&&_.push(T,yt,Dt,tt,le.z,null,K)}}}let Et=T.children;for(let Ut=0,yt=Et.length;Ut<yt;Ut++)Ir(Et[Ut],K,tt,X)}function Cr(T,K,tt,X){let{opaque:$,transmissive:Et,transparent:Ut}=T;y.setupLightsView(tt),It===!0&&et.setGlobalState(B.clippingPlanes,tt),X&&At.viewport(J.copy(X)),$.length>0&&xr($,K,tt),Et.length>0&&xr(Et,K,tt),Ut.length>0&&xr(Ut,K,tt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ya(T,K,tt,X){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let zt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new hn(1,1,{generateMipmaps:!0,type:zt?tn:$t,minFilter:Ue,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Et=y.state.transmissionRenderTarget[X.id],Ut=X.viewport||J;Et.setSize(Ut.z*B.transmissionResolutionScale,Ut.w*B.transmissionResolutionScale);let yt=B.getRenderTarget(),Dt=B.getActiveCubeFace(),Wt=B.getActiveMipmapLevel();B.setRenderTarget(Et),B.getClearColor(H),O=B.getClearAlpha(),O<1&&B.setClearColor(16777215,.5),B.clear(),me&&Rt.render(tt);let jt=B.toneMapping;B.toneMapping=Ei;let Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),It===!0&&et.setGlobalState(B.clippingPlanes,X),xr(T,tt,X),Tt.updateMultisampleRenderTarget(Et),Tt.updateRenderTargetMipmap(Et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,Ye=K.length;de<Ye;de++){let Ne=K[de],{object:De,geometry:pn,material:Ot,group:_n}=Ne;if(Ot.side===ne&&De.layers.test(X.layers)){let ve=Ot.side;Ot.side=$e,Ot.needsUpdate=!0,Di(De,tt,X,pn,Ot,_n),Ot.side=ve,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(Tt.updateMultisampleRenderTarget(Et),Tt.updateRenderTargetMipmap(Et))}B.setRenderTarget(yt,Dt,Wt),B.setClearColor(H,O),Ce!==void 0&&(X.viewport=Ce),B.toneMapping=jt}function xr(T,K,tt){let X=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Et=T.length;$<Et;$++){let Ut=T[$],{object:yt,geometry:Dt,group:Wt}=Ut,jt=Ut.material;jt.allowOverride===!0&&X!==null&&(jt=X),yt.layers.test(tt.layers)&&Di(yt,K,tt,Dt,jt,Wt)}}function Di(T,K,tt,X,$,Et){w!==null&&$.isNodeMaterial&&w.setObject(T,$),T.onBeforeRender(B,K,tt,X,$,Et),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(B,K,tt,X,T,Et),$.transparent===!0&&$.side===ne&&$.forceSinglePass===!1?($.side=$e,$.needsUpdate=!0,B.renderBufferDirect(tt,K,X,$,T,Et),$.side=Tn,$.needsUpdate=!0,B.renderBufferDirect(tt,K,X,$,T,Et),$.side=ne):B.renderBufferDirect(tt,K,X,$,T,Et),T.onAfterRender(B,K,tt,X,$,Et)}function Qs(T){let K=0;for(let tt of T)tt.texture!==null&&K++;return K}function on(T,K,tt){K.isScene!==!0&&(K=xe);let X=Nt.get(T),$=y.state.lights,Et=y.state.shadowsArray,Ut=$.state.version,yt=at.getParameters(T,$.state,Et,K,tt,y.state.lightProbeGridArray),Dt=at.getProgramCacheKey(yt),Wt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?K.environment:null,X.fog=K.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=D.get(T.envMap||X.environment,jt),X.envMapRotation=X.environment!==null&&T.envMap===null?K.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",ce),Wt=new Map,X.programs=Wt,X.programVariants=new Map);let Ce=Wt.get(Dt);if(Ce!==void 0){if(X.currentProgram===Ce&&X.lightsStateVersion===Ut)return ui(T,yt),Ce}else yt.uniforms=at.getUniforms(T),w!==null&&T.isNodeMaterial&&w.build(T,tt,yt),T.onBeforeCompile(yt,B),Ce=at.acquireProgram(yt,Dt),Wt.set(Dt,Ce),X.uniforms=yt.uniforms;let zt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=et.uniform),ui(T,yt),X.needsLights=Ja(T),X.lightsStateVersion=Ut,X.needsLights&&(zt.ambientLightColor.value=$.state.ambient,zt.sunLights.value=$.state.sun,zt.sunLightShadows.value=$.state.sunShadow,zt.directionalLights.value=$.state.directional,zt.directionalLightShadows.value=$.state.directionalShadow,zt.spotLights.value=$.state.spot,zt.spotLightShadows.value=$.state.spotShadow,zt.rectAreaLights.value=$.state.rectArea,zt.ltc_1.value=$.state.rectAreaLTC1,zt.ltc_2.value=$.state.rectAreaLTC2,zt.pointLights.value=$.state.point,zt.pointLightShadows.value=$.state.pointShadow,zt.hemisphereLights.value=$.state.hemi,zt.sunShadowMatrix.value=$.state.sunShadowMatrix,zt.sunShadowCascade.value=$.state.sunShadowCascade,zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,zt.spotLightMatrix.value=$.state.spotLightMatrix,zt.spotLightMap.value=$.state.spotLightMap,zt.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Qs(y.state.lightProbeGridArray),X.currentProgram=Ce,X.uniformsList=null,Ce}function _A(T,K,tt,X,$){let Et=Nt.get(T),Ut=Et.currentProgram.id+","+X+","+$,yt=Et.programVariants.get(Ut);return yt===void 0?(yt=on(T,K,tt),Et.programVariants.set(Ut,yt)):(Et.currentProgram=yt,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=$),yt}function Qi(T){if(T.uniformsList===null){let K=T.currentProgram.getUniforms();T.uniformsList=Io.seqWithValue(K.seq,T.uniforms)}return T.uniformsList}function ui(T,K){let tt=Nt.get(T);tt.outputColorSpace=K.outputColorSpace,tt.batching=K.batching,tt.batchingColor=K.batchingColor,tt.instancing=K.instancing,tt.instancingColor=K.instancingColor,tt.instancingMorph=K.instancingMorph,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function Wa(T,K,tt,X,$){K.isScene!==!0&&(K=xe),Tt.resetTextureUnits();let Et=K.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?K.environment:null,yt=V===null?B.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pe.workingColorSpace,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Wt=D.get(X.envMap||Ut,Dt),jt=X.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Ce=!!tt.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!tt.morphAttributes.position,de=!!tt.morphAttributes.normal,Ye=!!tt.morphAttributes.color,Ne=Ei;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ne=B.toneMapping);let De=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,pn=De!==void 0?De.length:0,Ot=Nt.get(X),_n=y.state.lights;if(It===!0&&(Xt===!0||T!==z)){let Oe=T===z&&X.id===P;et.setState(X,T,Oe)}let ve=!1,Fs=!1;X.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==_n.state.version||$.isBatchedMesh&&Ot.batching===!1||!$.isBatchedMesh&&Ot.batching===!0||$.isBatchedMesh&&Ot.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ot.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ot.instancing===!1||!$.isInstancedMesh&&Ot.instancing===!0||$.isSkinnedMesh&&Ot.skinning===!1||!$.isSkinnedMesh&&Ot.skinning===!0||$.isInstancedMesh&&Ot.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ot.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ot.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ot.instancingMorph===!1&&$.morphTexture!==null||Ot.envMap!==Wt||X.fog===!0&&Ot.fog!==Et||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==et.numPlanes||Ot.numIntersection!==et.numIntersection)||Ot.vertexAlphas!==jt||Ot.vertexTangents!==Ce||Ot.morphTargets!==zt||Ot.morphNormals!==de||Ot.morphColors!==Ye||Ot.morphTargetsCount!==pn||Ot.numLightProbeGrids!==Qs(y.state.lightProbeGridArray)?ve=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==Ne)&&(Fs=!0):(ve=!0,Ot.__version=X.version);let gn=Ot.currentProgram;(ve===!0||Fs===!0)&&(gn=Fs===!0?_A(X,K,$,yt,Ne):on(X,K,$),w&&X.isNodeMaterial&&w.onUpdateProgram(X,gn,Ot));let Xa=!1,as=!1,Ls=!1,ye=gn.getUniforms(),an=Ot.uniforms;if(At.useProgram(gn.program)&&(Xa=!0,as=!0,Ls=!0),X.id!==P&&(P=X.id,as=!0),Xa||z!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(W,"projectionMatrix",T.projectionMatrix),ye.setValue(W,"viewMatrix",T.matrixWorldInverse);let Ze=ye.map.cameraPosition;Ze!==void 0&&Ze.setValue(W,Ie.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&ye.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ye.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,as=!0,Ls=!0)}if(Ot.needsLights&&(_n.state.sunShadowMap.length>0&&ye.setValue(W,"sunShadowMap",_n.state.sunShadowMap,Tt),_n.state.directionalShadowMap.length>0&&ye.setValue(W,"directionalShadowMap",_n.state.directionalShadowMap,Tt),_n.state.spotShadowMap.length>0&&ye.setValue(W,"spotShadowMap",_n.state.spotShadowMap,Tt),_n.state.pointShadowMap.length>0&&ye.setValue(W,"pointShadowMap",_n.state.pointShadowMap,Tt)),$.isSkinnedMesh){ye.setOptional(W,$,"bindMatrix"),ye.setOptional(W,$,"bindMatrixInverse");let Oe=$.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ye.setValue(W,"boneTexture",Oe.boneTexture,Tt))}$.isBatchedMesh&&(ye.setOptional(W,$,"batchingTexture"),ye.setValue(W,"batchingTexture",$._matricesTexture,Tt),ye.setOptional(W,$,"batchingIdTexture"),ye.setValue(W,"batchingIdTexture",$._indirectTexture,Tt),ye.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&ye.setValue(W,"batchingColorTexture",$._colorsTexture,Tt));let jn=tt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&G.update($,tt,gn),(as||Ot.receiveShadow!==$.receiveShadow)&&(Ot.receiveShadow=$.receiveShadow,ye.setValue(W,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&K.environment!==null&&(an.envMapIntensity.value=K.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Vy()),as){if(ye.setValue(W,"toneMappingExposure",B.toneMappingExposure),Ot.needsLights&&qa(an,Ls),Et&&X.fog===!0&&ct.refreshFogUniforms(an,Et),ct.refreshMaterialUniforms(an,X,Y,j,y.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Oe=x,Ze=0;for(let fi of y.state.lightProbeGridArray)fi.texture!==null&&(Oe.textures[Ze]=fi.texture,Oe.min[Ze]=fi.boundingBox.min,Oe.max[Ze]=fi.boundingBox.max,Oe.resolution[Ze]=fi.resolution,Oe.intensity[Ze]=fi.intensity,Ze++);for(let fi in Oe)Oe[fi].length=Ze;an.probesSH.value=Oe.textures,an.probesMin.value=Oe.min,an.probesMax.value=Oe.max,an.probesResolution.value=Oe.resolution,an.probesIntensity.value=Oe.intensity}Io.upload(W,Qi(Ot),an,Tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Io.upload(W,Qi(Ot),an,Tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ye.setValue(W,"center",$.center),ye.setValue(W,"modelViewMatrix",$.modelViewMatrix),ye.setValue(W,"normalMatrix",$.normalMatrix),ye.setValue(W,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let Oe=X.uniformsGroups;for(let Ze=0,fi=Oe.length;Ze<fi;Ze++){let ef=Oe[Ze];Bt.update(ef,gn),Bt.bind(ef,gn)}}return gn}function qa(T,K){T.ambientLightColor.needsUpdate=K,T.sunLights.needsUpdate=K,T.sunLightShadows.needsUpdate=K,T.directionalLights.needsUpdate=K,T.directionalLightShadows.needsUpdate=K,T.pointLights.needsUpdate=K,T.pointLightShadows.needsUpdate=K,T.spotLights.needsUpdate=K,T.spotLightShadows.needsUpdate=K,T.rectAreaLights.needsUpdate=K,T.hemisphereLights.needsUpdate=K}function Ja(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,K,tt){let X=Nt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=K,Nt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:tt,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,K){let tt=Nt.get(T);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(T,K=0,tt=0){V=T,U=K,N=tt;let X=null,$=!1,Et=!1;if(T){let yt=Nt.get(T);if(yt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(W.FRAMEBUFFER,yt.__webglFramebuffer),J.copy(T.viewport),Z.copy(T.scissor),nt=T.scissorTest,At.viewport(J),At.scissor(Z),At.setScissorTest(nt),P=-1;return}else if(yt.__webglFramebuffer===void 0)Tt.setupRenderTarget(T);else if(yt.__hasExternalTextures)Tt.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&Nt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Et=!0);let Wt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[K])?X=Wt[K][tt]:X=Wt[K],$=!0):T.samples>0&&Tt.useMultisampledRTT(T)===!1?X=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[tt]:X=Wt,J.copy(T.viewport),Z.copy(T.scissor),nt=T.scissorTest}else J.copy(ot).multiplyScalar(Y).round(),Z.copy(mt).multiplyScalar(Y).round(),nt=Qt;if(tt!==0&&(X=R),At.bindFramebuffer(W.FRAMEBUFFER,X)&&At.drawBuffers(T,X),At.viewport(J),At.scissor(Z),At.setScissorTest(nt),$){let yt=Nt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt.__webglTexture,tt)}else if(Et){let yt=K;for(let Dt=0;Dt<T.textures.length;Dt++){let Wt=Nt.get(T.textures[Dt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Dt,Wt.__webglTexture,tt,yt)}}else if(T!==null&&tt!==0){let yt=Nt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,tt)}P=-1};function ue(T){let K=Nt.get(T);return(K.__readFormat!==T.format||K.__readType!==T.type)&&(K.__readFormat=T.format,K.__readType=T.type,K.__formatReadable=Yt.textureFormatReadable(T.format),K.__typeReadable=Yt.textureTypeReadable(T.type)),K}this.readRenderTargetPixels=function(T,K,tt,X,$,Et,Ut,yt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Wt=At.getBoundFramebuffer(W.READ_FRAMEBUFFER);At.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);try{let jt=T.textures[yt],Ce=jt.format,zt=jt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let de=ue(jt);if(de.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=T.width-X&&tt>=0&&tt<=T.height-$&&W.readPixels(K,tt,X,$,Ct.convert(Ce),Ct.convert(zt),Et)}finally{At.bindFramebuffer(W.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,K,tt,X,$,Et,Ut,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(K>=0&&K<=T.width-X&&tt>=0&&tt<=T.height-$){let Wt=At.getBoundFramebuffer(W.READ_FRAMEBUFFER);At.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);let jt=T.textures[yt],Ce=jt.format,zt=jt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let de=ue(jt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ye),W.bufferData(W.PIXEL_PACK_BUFFER,Et.byteLength,W.STREAM_READ),W.readPixels(K,tt,X,$,Ct.convert(Ce),Ct.convert(zt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(W.READ_FRAMEBUFFER,Wt);let Ne=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Md(W,Ne,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ye),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Et),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ye),W.deleteSync(Ne),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,K=null,tt=0){let X=Math.pow(2,-tt),$=Math.floor(T.image.width*X),Et=Math.floor(T.image.height*X),Ut=K!==null?K.x:0,yt=K!==null?K.y:0;Tt.setTexture2D(T,0),At.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,tt,0,0,Ut,yt,$,Et),At.unbindTexture()},this.copyTextureToTexture=function(T,K,tt=null,X=null,$=0,Et=0){let Ut,yt,Dt,Wt,jt,Ce,zt,de,Ye,Ne=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(tt!==null)Ut=tt.max.x-tt.min.x,yt=tt.max.y-tt.min.y,Dt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,jt=tt.min.y,Ce=tt.isBox3?tt.min.z:0;else{let ye=Math.pow(2,-$);Ut=Math.floor(T.width*ye),yt=Math.floor(T.height*ye),T.isDataArrayTexture?Dt=Ne.depth:T.isData3DTexture?Dt=Math.floor(Ne.depth*ye):Dt=1,Wt=0,jt=0,Ce=0}X!==null?(zt=X.x,de=X.y,Ye=X.z):(zt=0,de=0,Ye=0);let De=Ct.convert(K.format),pn=Ct.convert(K.type),Ot;K.isData3DTexture?(Tt.setTexture3D(K,0),Ot=W.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Tt.setTexture2DArray(K,0),Ot=W.TEXTURE_2D_ARRAY):(Tt.setTexture2D(K,0),Ot=W.TEXTURE_2D),At.activeTexture(W.TEXTURE0),At.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),At.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),At.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment);let _n=At.getParameter(W.UNPACK_ROW_LENGTH),ve=At.getParameter(W.UNPACK_IMAGE_HEIGHT),Fs=At.getParameter(W.UNPACK_SKIP_PIXELS),gn=At.getParameter(W.UNPACK_SKIP_ROWS),Xa=At.getParameter(W.UNPACK_SKIP_IMAGES);At.pixelStorei(W.UNPACK_ROW_LENGTH,Ne.width),At.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ne.height),At.pixelStorei(W.UNPACK_SKIP_PIXELS,Wt),At.pixelStorei(W.UNPACK_SKIP_ROWS,jt),At.pixelStorei(W.UNPACK_SKIP_IMAGES,Ce);let as=T.isDataArrayTexture||T.isData3DTexture,Ls=K.isDataArrayTexture||K.isData3DTexture;if(T.isDepthTexture){let ye=Nt.get(T),an=Nt.get(K),jn=Nt.get(ye.__renderTarget),Oe=Nt.get(an.__renderTarget);At.bindFramebuffer(W.READ_FRAMEBUFFER,jn.__webglFramebuffer),At.bindFramebuffer(W.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ze=0;Ze<Dt;Ze++)as&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,$,Ce+Ze),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Nt.get(K).__webglTexture,Et,Ye+Ze)),W.blitFramebuffer(Wt,jt,Wt+Ut,jt+yt,zt,de,zt+Ut,de+yt,W.DEPTH_BUFFER_BIT,W.NEAREST);At.bindFramebuffer(W.READ_FRAMEBUFFER,null),At.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Nt.has(T)){let ye=Nt.get(T),an=Nt.get(K);At.bindFramebuffer(W.READ_FRAMEBUFFER,Q),At.bindFramebuffer(W.DRAW_FRAMEBUFFER,L);for(let jn=0;jn<Dt;jn++)as?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ye.__webglTexture,$,Ce+jn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ye.__webglTexture,$),Ls?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,an.__webglTexture,Et,Ye+jn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,an.__webglTexture,Et),$!==0?W.blitFramebuffer(Wt,jt,Wt+Ut,jt+yt,zt,de,zt+Ut,de+yt,W.COLOR_BUFFER_BIT,W.NEAREST):Ls?W.copyTexSubImage3D(Ot,Et,zt,de,Ye+jn,Wt,jt,Ut,yt):W.copyTexSubImage2D(Ot,Et,zt,de,Wt,jt,Ut,yt);At.bindFramebuffer(W.READ_FRAMEBUFFER,null),At.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ls?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Ot,Et,zt,de,Ye,Ut,yt,Dt,De,pn,Ne.data):K.isCompressedArrayTexture?W.compressedTexSubImage3D(Ot,Et,zt,de,Ye,Ne.width,Ne.height,Dt,De,Ne.data):W.texSubImage3D(Ot,Et,zt,de,Ye,Ut,yt,Dt,De,pn,Ne):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Et,zt,de,Ut,yt,De,pn,Ne.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Et,zt,de,Ne.width,Ne.height,De,Ne.data):W.texSubImage2D(W.TEXTURE_2D,Et,zt,de,Ut,yt,De,pn,Ne);At.pixelStorei(W.UNPACK_ROW_LENGTH,_n),At.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ve),At.pixelStorei(W.UNPACK_SKIP_PIXELS,Fs),At.pixelStorei(W.UNPACK_SKIP_ROWS,gn),At.pixelStorei(W.UNPACK_SKIP_IMAGES,Xa),Et===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&W.generateMipmap(Ot),At.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&Tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Tt.setTextureCube(T,0):T.isData3DTexture?Tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Tt.setTexture2DArray(T,0):Tt.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){U=0,N=0,V=null,At.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Vh(i,t){let e=(i-1)**2*6,n=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<i;r++)for(let o=1;o<i;o++){let a=r*i+o;n[s++]=a-i-1,n[s++]=a-1,n[s++]=a,n[s++]=a-i-1,n[s++]=a,n[s++]=a-i}return t&&n.set(t,e),n}var Nl=128*28.06,Ul=5900;function Ky(i){let t=new Set;for(let e=0;e<=65e3;e+=500){let n=i(e,0),s=i(e,1),r=Math.ceil((n-Ul)/Nl-.5),o=Math.floor((n+Ul)/Nl-.5),a=Math.ceil((s-Ul)/Nl-.5),l=Math.floor((s+Ul)/Nl-.5);for(let A=a;A<=l;A++)for(let c=r;c<=o;c++)t.add(A*32+c)}return(e,n)=>t.has(n/128*32+e/128)}var Yy=[3363633,7569482,9078900,11842474].map(i=>new _t(i));function cp(i,t,e){let n=t?4:2,s=128/n+1,r=s*s,o=Ky(e),a=new Ht(Vh(s),1),l=new Ht(new Int16Array(2*r),2),A=new Float32Array(r);function c(u,f){let h=new Ft,d=new Float32Array(r*3),m=t?null:new Float32Array(r*2),p=t?null:new Float32Array(r*3),g=0;for(let E=0;E<=128;E+=n)for(let x=0;x<=128;x+=n){let _=i[(f+E)*640+(u+x)/2];if(A[g]=_,d[3*g]=(u+x)*28.06,d[3*g+1]=_,d[3*g+2]=(f+E)*28.06,!t){m[2*g]=(u+x-255.5)/2048,m[2*g+1]=1-(f+E+.5)/1024;let y=Yy[_>2520?3:_>2080?2:_>1660?1:0],I=.74+.4*Math.random();p[3*g]=y.r*I,p[3*g+1]=y.g*I,p[3*g+2]=y.b*I}g++}h.setAttribute("position",new Ht(d,3)),m&&h.setAttribute("uv",new Ht(m,2)),p&&h.setAttribute("color",new Ht(p,3));let C=o(u,f);return h.setIndex(C?a.clone():a),h.computeVertexNormals(),C||h.setAttribute("ridgeDelta",l),{geometry:h,detailed:C}}return{cols:s,step:n,elevation:A,tile:c}}function va(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function ar(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),l=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let c=e,u=0;c<A;c+=a,u+=6){let f=1/0,h=1/0,d=1/0,m=-1/0,p=-1/0,g=-1/0,C=Math.min(A,c+a);for(let E=c;E<C;E++){let x=o[E],_=x*3,y=s[_],I=s[_+1],M=s[_+2];f=Math.min(f,y),m=Math.max(m,y),d=Math.min(d,M),g=Math.max(g,M);let v=r?r[x*2]/16:0,B=r?r[x*2+1]/16:0;h=Math.min(h,I+Math.min(0,v,B)),p=Math.max(p,I+Math.max(0,v,B))}l[u]=f,l[u+1]=h,l[u+2]=d,l[u+3]=m,l[u+4]=p,l[u+5]=g}return function({planes:u}){let f=0,h=l.length;for(;f<h&&va(l,f,u);)f+=6;for(;h>f+6&&va(l,h-6,u);)h-=6;let d=Math.min(n,f/6*a);i.setIndex(t),i.setDrawRange(e+d,Math.min(n,h/6*a)-d)}}var Kh=new F(0,.344,-.51),lp=new F(0,.868,-.395).sub(Kh).normalize();function Ap(){let i=new Me,t=new F,e=new Me;function n(o){i.setFromAxisAngle(lp,Math.atan2(Math.sin(o),lp.y*Math.cos(o))),t.copy(Kh).applyQuaternion(i).negate().add(Kh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function Wy(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new dn(i);return n.anisotropy=2,n}function hp(i,t,e){let n=Wy();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,l){r.call(this,a,l),a.uniforms.bikeSky={value:t},a.uniforms.bikeInk={value:n},a.uniforms.bikeWeather=e;let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)}}}async function _o(i,t){let e=new Ws;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Yh(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),l=i.index.array,A=(n.length-1)*(e/s)*6,c=new l.constructor(l.length+a*A);c.set(l);let u=l.length;for(let f=0;f<a;f++)for(let h=1;h<n.length;h++){let d=(f*t+n[h-1])*o,m=(f*t+n[h])*o;for(let p=0;p<e;p+=s){let g=r?p+s:(p+s)%e;c.set(r?[d+p,d+g,m+p,m+p,d+g,m+g]:[d+p,m+p,m+g,m+g,d+g,d+p],u),u+=6}}i.setIndex(new Ht(c,1)),i.setDrawRange(0,l.length),i.userData.shadowStart=l.length,i.userData.shadowIndices=A}function up(i){Yh(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Yh(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function Pl(i,t,e,n){let s=i.geometry;Yh(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,l;i.onBeforeShadow=()=>{l=s.drawRange.count,s.setDrawRange(o,Math.round(l/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,l)}var qy=[[0,460,0],[14480,15520,15e3],[36480,37520,37e3],[64480,65032,65e3]];function vn(i){return qy.some(([t,e])=>i>=t&&i<e)}function fp(i,t,e){let n=[],s=[],r=[],o=[],a=new _t(11252149),l=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(E=>E.map(x=>new _t(x))),A=new F;function c(E,x){return new F(x*(t(E)-.24),0,0).applyMatrix4(i(E))}function u(E,x,_,y,I,M,v){A.lerpVectors(E,x,_);let B=y/Math.hypot(x.z-E.z,x.x-E.x);n.push(A.x+(E.z-x.z)*B,A.y+I,A.z+(x.x-E.x)*B),s.push(M.r*v,M.g*v,M.b*v)}function f(E){let x=n.length/3-1;r.push(x-E-1,x-E,x,x-E-1,x,x-1)}let h=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(E,x,_){for(let y=0;y<=1;y++)for(let I=0;I<h.length;I++){let[M,v,B]=h[I];u(E,x,y,_*M,v,a,B),y&&I&&f(h.length)}}function m(E,x,_,y,I,M){let v=.65+.12*Math.sin(I);for(let B=0;B<3;B++)for(let b=0;b<=6;b++){let w=(B+b/6)/3,R=.19+w*1.62,Q=Math.sin(w*27+I)+.45*Math.cos(w*48+I),L=.047*Math.sin(I*5)*(w-.5),U=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*Q,.86+L,.88],[-.042+.013*Q,1-v+.018*Q+L,.81],[-.044+.013*Q,.986-v+.018*Q+L,.59]];for(let N=0;N<U.length;N++){let[V,P,z]=U[N];u(R<=1?E:x,R<=1?x:_,R<=1?R:R-1,y*V,P,M[y<0?B:2-B],z*(1-.09*Q)),N&&b&&f(U.length)}}}for(let E=-16;E<e;E+=4){if(E>=0&&!vn(E))continue;let x=r.length;for(let _ of[-1,1]){let y=Array.from({length:5},(v,B)=>c(E+B,_));for(let v=0;v<4;v++)d(y[v],y[v+1],_);let I=Math.sin(E*39.71+_*7.6)*43831,M=I-Math.floor(I);M<.135&&m(y[1],y[2],y[3],_,E,l[M<.085?0:M<.115?1:2])}o.push({s:E,first:x,end:r.length})}let p=new Ft;p.setAttribute("position",new pt(n,3)),p.setAttribute("color",new pt(s,3)),p.setIndex(r),p.computeVertexNormals();let g=new qt(p,new Se({side:ne,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let C;return g.updateRange=E=>{let x=Math.floor(E/4)*4;if(x===C)return;C=x;let _=p.index.count,y=0;for(let I of o)Math.abs(I.s-x)<=48&&(_=Math.min(_,I.first),y=I.end);g.visible=y>_,p.setDrawRange(_,Math.max(0,y-_))},g}function dp(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[l,A,c,u]of e){let f=new _t(u);for(let[h,[d,m]]of o.entries()){let p=n.length/3,g=h===7?p-7:p+1;n.push(A*d,l,c*m+85e-5*Math.sin(135*l+d*3)),s.push(f.r,f.g,f.b),p>=8&&r.push(p-8,p,g-8,g-8,p,g)}}let a=i.gelPacket=new Ft;a.setAttribute("position",new pt(n,3)),a.setAttribute("color",new pt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Se({vertexColors:!0,shininess:47,specular:5460057})}var cr=new un,Wh=new Me,qh=new Me,pp=new Me,Eo=new F,Jy=[.55,.854,1.157],Jh=[.036,.044,.039];function gp(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)Xh(n,r,0,e)}function Xh(i,t,e,n){let s=Jy[t];Wh.setFromEuler(cr.set(i.pitch,i.twist,i.roll,"ZXY"));let r=Jh[t]+e*(.108-Jh[t]);return Eo.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Wh),Eo.x+=i.sway,Eo.y+=1.063+i.lift,Eo.z+=.166-i.shift,qh.copy(Wh).multiply(pp.setFromEuler(cr.set(.08,s,-.06*(t-1),"XYZ"))),n&&Zh(n,Eo,0,0,r/.108),Eo}function Zh(i,t,e,n,s){qh.slerp(pp.setFromEuler(cr.set(1.42,0,0,"XYZ")),e),cr.setFromQuaternion(qh,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,cr.x,cr.y,cr.z)}function mp(i,t){return t+(1-t)*Jh[i]/.108}function Ip(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),l=t(o,a);if(l==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let c=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,u=e.getUint8(s+6)/10,f=Math.min(.92,.13*u);n.get(A).push({s:r,x:o,z:a,y:l-f,height:u+f,width:e.getUint8(s+7)/10,turn:c*Math.PI,flip:c<.5?-1:1,kind:2+Math.floor(c*157)%2,light:.78+.28*(c*33%1)})}return n}async function Cp(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function xp(i,t,e){let n=[],s=[];for(let[A,c]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,c.length*12]),n.push(...c));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,l=a.array.slice();return r.frustumCulled=!1,(A,c)=>{let u=0;for(let[f,h,d,m]of s)Math.abs(f-A)>2||Math.abs(h-c)>2||(a.array.set(l.subarray(d,d+m),u),u+=m);r.visible=u>0,o.setDrawRange(0,u),u&&(a.clearUpdateRanges(),a.addUpdateRange(0,u),a.needsUpdate=!0)}}function Xy(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function _p(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return Xy(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function Ep(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,l=Object.entries(a).map(([m,p])=>{let g=new p.array.constructor((r+s.length)*p.itemSize);return g.set(p.array),i.setAttribute(m,new Ht(g,p.itemSize)),[g,p.itemSize]});for(let m=0;m<s.length;m++){let p=s[m],g=p&127,C=p>>>12&127,E=g&1,x=(C&1)*((g>>1)+(C>>1)&1?-1:1),_=(g-E+(C-x)*65)/2,y=(g+E+(C+x)*65)/2,I=r+m;o[g+129*C]=I;for(let[v,B]of l)for(let b=0;b<B;b++){let w=(v[B*_+b]+v[B*y+b])*.5;v[B*I+b]=v instanceof Int16Array?Math.round(w):w}let M=(p>>24)*.25;a.position.array[I*3+1]+=M,a.ridgeDelta.array[I*2]-=M*16}let A=i.index.array,c=new Uint16Array(A.length+6*s.length),u=0;function f(m,p,g){c[u++]=m,c[u++]=p,c[u++]=g}function h(m,p){return o[m+p+64*(Math.floor(m/65)+Math.floor(p/65))]}function d(m,p,g,C,E,x){if(!C&&!E&&!x)return f(m,p,g);if(!C||x&&!E)return d(p,g,m,E,x,C);f(m,C,x||g),x?(f(C,p,E),f(E,g,x),f(C,E,x)):E?(f(C,p,E),f(C,E,g)):f(C,p,g)}for(let m=0;m<A.length;m+=3){let p=A[m],g=A[m+1],C=A[m+2];d(p,g,C,h(p,g),h(g,C),h(C,p))}if(u!==c.length)throw Error("Inconsistent crest edges");i.setIndex(new Ht(c,1))}var yo=[30,26,23,21,19,17,15,14,13,12,11],vs=[...yo.slice(0,7).map(i=>[34,i]),...yo.slice(3).map(i=>[50,i])].map(([i,t])=>({front:i,rear:t,ratio:i/t})),Ol=.344,F2=vs.at(-1).ratio*Ol*Math.PI/30;function Zy(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*Ol)))}function yp(i){let t=new _i(.05,1,i?16:32).rotateY(Math.PI/2),e=new bn(new Float32Array(384),3).setUsage(Ke);t.setAttribute("spokeParams",e);let n=new Le({transparent:!0,depthWrite:!1,side:ne,forceSinglePass:!0,vertexShader:`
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
      }`}),s=new Vs(t,n,128);s.instanceMatrix.setUsage(Ke),s.frustumCulled=!1,s.count=0;let r,o=1/60;function a(c){s.count=0,r==null||c<r?o=1/60:c>r&&(o=c-r),r=c}function l(c,u,f){let h=f?24:20;e.setXYZ(s.count,f?.289:i?.317:.282,h,Zy(u,o,h)),s.setMatrixAt(s.count++,c)}function A(){if(s.visible=s.count>0,!!s.visible)for(let c of[s.instanceMatrix,e])c.clearUpdateRanges(),c.addUpdateRange(0,s.count*c.itemSize),c.needsUpdate=!0}return{mesh:s,reset:a,add:l,finish:A}}import{at as Mo,direction as Gl,shoulder as Mp,clamp as Ba,angle as vp}from"./race.js";function Bp(i,t,e){return i===null?t:t+Ba(vp(i-t)*Math.exp(-e*16),-.024,.024)}function Sp(i,t,e){let n=Ba(i,-.48,.48)+(t||0);return Ba(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var Bs=i=>{let t=Ba(i,0,1);return t*t*(3-2*t)};function jh(i,t,e){let n=0;for(let s of t){if(s===i||s.finish)continue;let r=s.s-i.s;if(r<-6||r>3)continue;let o=(s.x-i.x)*e;if(o<-.65||o>4)continue;let a=Bs((r+4.5)/2.5)*Bs((3-r)/2)*Bs((o+.18)/.7)*Bs((4-o)/1.35);n=Math.max(n,a)}return n}function wp(){let i=new F,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:l}=r,A=a.s,c=!t;if(c){let w=jh(a,l,-1),R=jh(a,l,1);t=w-R>=a.x*.38?1:-1}let u=Math.max(0,Mp(A)-.68-t*a.x),f=Math.abs(vp(Gl(A+5)-Gl(A-5))),h=Math.max(jh(a,l,t),Bs((2.6-u)/2.2),Bs((f-.21)/.72)),d=c?1:1-Math.exp(-o*(h>e?10:2.4));if(e+=(h-e)*d,r.rear)return 0;let m=Bs((1.05-s.aspect)/.65),p=2.75+m*1.28+.82*e,g=t*Math.min(u,2.68)*(1-.89*e),C=Math.sqrt(p*p-g*g),E=Math.max(0,A-C),x=Gl(E),_=Mp(E)-.61,y=Ba(a.x+g,-_,_),I=C-(A-E);s.position.set(Mo(E,0)+y*Math.cos(x)+I*Math.sin(x),Mo(E)+1.23+1.64*e,Mo(E,1)-y*Math.sin(x)+I*Math.cos(x));let M=Gl(A),v=.32*(1-m)*(1-e);i.set(Mo(A,0)+a.x*Math.cos(M)-v*Math.sin(M),Mo(A)+.91+.31*e,Mo(A,1)-a.x*Math.sin(M)-v*Math.cos(M));let B=Math.hypot(s.position.x-i.x,s.position.z-i.z),b=Bs((2.85-B)/1.9);return s.position.y+=2.65*b,i.y-=.36*b,s.lookAt(i),t}}import{at as $h,direction as jy,roadSlope as $y}from"./race.js";function Sa(i,t,e,n,s=$h(e,0),r=$h(e,1)){let o=jy(e);i[t]=s+n*Math.cos(o),i[t+1]=$h(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function wa(i,t,e,n,s=0,r=$y(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function bp(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(c){let u=(c-s)/2;return Number.isInteger(u)&&u>=0&&u<r?u*17:-1}function l(c){let u=a(c);if(u<0)return e(c);if(o[u+15])return t.fromArray(o,u);let f=e(c);return f.toArray(o,u),f}function A(c){let u=a(c);return u<0?n(c):o[u+16]||=n(c)}return{frame:l,edge:A}}import{at as tu,direction as tM,roadSlope as eM}from"./race.js";var Ss=65040,kl=tM(65e3),zl=24,Tp=(Math.PI+kl)*zl,Rp=eM(65e3);function Dp(i,t,e=0,n=0,s=0){let r=kl-Math.min(t,Tp)/zl,o=Math.max(0,t-Tp),a=Math.max(0,t-22),l=Rp*(t-t*t/48)-.0014*a*a,A=Rp*(1-t/24)-.0028*a;i.position.set(tu(65e3,0)+zl*(Math.cos(kl)-Math.cos(r))+e*Math.cos(r),tu(65e3)+l,tu(65e3,1)+zl*(Math.sin(r)-Math.sin(kl))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function Qp(i,t,e){let n=Math.min(1,Math.max(0,(t-(Ss-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}function Fp(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,l=-1;for(let A of t){if(A===e||!r[A.id])continue;let c=(A.s-e.s)*n;if(c>3.3+(i===A.id?.4:0))continue;let u=A.x-e.x-s*.68,f=c+(o?o.bike[A.id]:.27*u*u)-(i===A.id?.62:0);f<a&&(a=f,l=A.id)}return i=l,l}}function Lp(i,t,e,n,s){let r=i.carbonFrame,o=new Ft,a=vs.map((p,g)=>i.driveChain.userData.select(g));a.push(i.driveChain);let l=r.attributes.position.count,A=l+Math.max(...a.map(p=>p.attributes.position.count)),c=["position","normal"];for(let p of[...c,"color"]){let g=new Float32Array(A*3);g.set(r.attributes[p].array),o.setAttribute(p,new Ht(g,3))}let u=o.attributes.color,f=new Uint8Array(A);f.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Ht(f,1));for(let p=l;p<A;p++)u.setXYZ(p,.37,.4,.45);let h=r.index.count,d=new Uint16Array(h+Math.max(...a.map(p=>p.index.count)));d.set(r.index.array),o.setIndex(new Ht(d,1)),o.userData.shadowIndices=h;let m=-1;o.userData.setGear=p=>{let g=vs[p]?p:vs.length;if(m===g)return;m=g;let C=a[g],E=n[g]??s;for(let x=0;x<c.length;x++){let _=c[x],y=o.attributes[_];y.array.set(E[x],e*3),y.array.set(C.attributes[_].array,l*3),y.clearUpdateRanges(),y.addUpdateRange(e*3,(A-e)*3),y.needsUpdate=!0}for(let x=0;x<C.index.count;x++)d[h+x]=l+C.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(h,C.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,h+C.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=ba(t.carbonFrame)}function ba(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var Np=new Map;function li(i){let t=Np.get(i);return t||(t=new _t(i),Np.set(i,t)),t}function Up(i,t,e){let n=li(e),s=i.instanceColor?.array,r=t*3;s&&s[r]===Math.fround(n.r)&&s[r+1]===Math.fround(n.g)&&s[r+2]===Math.fround(n.b)||(i.setColorAt(t,n),i.colorsChanged=!0)}async function nM(i){let t=await fetch(i);if(!t.ok)throw Error(i+" download "+t.status);return t}async function vo(i){let e=(await nM(i)).body.pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}var iM=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],Pp=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let l=-2;l<=2;l++)Pp.set(i-n+2*l,{row:r,offset:o,width:a,j:l})});function Op(i,t,e){let n=Pp.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var sM={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Bo={value:null};function Gp(){if(Bo.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",iM.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],l=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,c)=>{t.save(),t.translate((c-(r.length-1)/2)*l,(n()-.5)*7),t.rotate((n()-.5)*.12);let u=sM[A==="\xC9"?"E":A].split(" ");for(let f=0;f<5;f++){t.lineWidth=f===0?12:3+n()*6,t.globalAlpha=f===0?.68:.39,t.strokeStyle=a;for(let h of u){t.beginPath();for(let d=0;d<h.length;d+=2){let m=(+h[d]-1)*l*.315+(n()-.5)*6,p=(+h[d+1]-1.5)*22+(n()-.5)*5;t.lineTo(m,p)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new dn(i);s.colorSpace=ge,s.anisotropy=2,Bo.value=s}var kp=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as eu,direction as rM,section as oM,verge as zp}from"./race.js";var Hp=[0,.208,.472,.697,1],So=[-20,15,14],ws=96,bs=1024,nu=407,Ji=12;function Vp(i,t,e){let n=oM(i),s=zp[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(zp[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,l=rM(a),A=t*(6.65+o()*7.5),c=eu(a,0)+A*Math.cos(l),u=eu(a,1)-A*Math.sin(l);if(!of(a,c,u))return;let f=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),h=7.6+o()*10.5,d=h*((f<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:c,z:u,y:(e(c,u)??eu(a))-.9,kind:f,height:h,width:d,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function Kp(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,l=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(l),a%=1,l%=1,((1-l)*((1-a)*i[o]+a*i[o+1])+l*((1-a)*i[o+49]+a*i[o+50]))/20}}var iu=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
`,su=`
vChalk=chalkPlace;
canopyUV=roadPlace*vec2(1./${Ji}.,1./640.)+vec2(.5,0.);
`,ru=kp+`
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
`;async function Yp(){try{let i=new Uint8Array(await vo("canopy.bin")),t=ws*bs*nu/8;if(i.length<=t||(i.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:i.subarray(0,t),ground:i.subarray(t)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function Wp(i,t){let e=t>=4*bs?1:2,n=ws*bs/e,s=new Uint8Array(n*4),r=new Fe(s,ws,bs*4/e,Ve);r.wrapT=ze,r.generateMipmaps=!0,r.magFilter=ae,r.minFilter=Ue,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(l,A){if(!i||Math.abs(A)>=Ji/2||l<1||l>=65e3)return 0;let c=Math.floor((A/Ji+.5)*ws),u=Math.floor(l*bs/160),f=0;for(let h=-4;h<=4;h+=2){let d=(u+h)*ws+c;f+=i[d>>3]>>(d&7)&1}return f*.2*Math.min(1,Ji/2-Math.abs(A))},update(l){if(!(!i||l===a)){a=l;for(let A=l-1;A<=l+2;A++){let c=A&3;if(o[c]===A)continue;o[c]=A;let u=c*n;if(A<0||A>=nu)s.fill(0,u,u+n);else for(let f=0;f<bs;f+=e){let h=(A*bs+f)*ws/8;for(let d=0;d<ws/8;d++){let m=i[h++];for(let p=0;p<8;p++)s[u++]=(m>>p&1)*255}}r.needsUpdate=!0}}}}}var ou=re.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function qp(i,t){i.uniforms.chalkMap=Bo,i.uniforms.forestShade={value:t},i.vertexShader=iu+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+su),i.fragmentShader=ru+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+ou)}import{at as wo,direction as aM,roadSlope as cM}from"./race.js";function lM(i,t=new ee){let e=aM(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=So;return t.set(n,-s,r,wo(i,0),0,cM(i),o,wo(i),-s,-n,a,wo(i,1),0,0,0,1).invert()}function Jp(i,t){let e=new ee,n=new F,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,c){if(lM(A,e),r.leafCentre.value=A,r.leafStrength.value=c?.31:.89,!t)for(let u=0;u<9;u++){let f=(u-4)*4,h=A+f;if(h<0||h>65e3){s[u*2]=s[u*2+1]=0;continue}n.set(wo(h,0),wo(h),wo(h,1)).applyMatrix4(e),s[u*2]=n.x,s[u*2+1]=n.y-f}}let a=new WeakSet;function l(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let c=A.onBeforeCompile,u=A.customProgramCacheKey();A.customProgramCacheKey=()=>u+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(f,h){c.call(this,f,h),Object.assign(f.uniforms,r),f.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${Ji}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),f.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+f.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${ou}
      `)}}return{attach:l,update:o}}var Xp=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],Ta={value:null},bo={value:0},To={value:1};function Zp(){if(Ta.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;Xp.forEach(([s,r,o,a,l],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let c=0;c<256;c+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(c,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[c,u]of[s,r].entries()){let f=Math.min(63,210/u.length);t.textAlign="center",t.fillStyle=c===0?a:l,t.font="italic 900 "+(c?83:74)+"px Arial";for(let[h,d]of[...u].entries())t.save(),t.translate(128+f*(h-(u.length-1)/2),78+c*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(d,0,0,f*.98),t.restore()}t.restore()}),Ta.value=new dn(i),Ta.value.colorSpace=ge}function jp(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:l,indices:A}=i,c=new F;for(let u=t;u<e;u+=4){let f=Math.floor(u/32),h=f%2?-1:1;if(u%32!==20||!vn(u)||u<14480||f%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(u-x)));if(d<8||[100,200,300,500].some(x=>Math.abs(x-d)<6))continue;let m=n(u),p=(f*5+Math.floor(f/5))%Xp.length,g=2.31+.14*Math.sin(f*37),C=.15*Math.sin(f*11),E=h*(s(u)+.81);for(let x of[!1,!0]){let _=r.length/3;for(let y=0;y<4;y++){let I=y%2,M=Math.floor(y/2),v=(I-.5)*(x?1.08:.043),B=x?(M-.5)*.65:-1.19+M*.93,b=v*Math.cos(C)-B*Math.sin(C);c.set(E+.84*b,g+B*Math.cos(C)+v*Math.sin(C),h*.54*b+(x?.025:0)).applyMatrix4(m),r.push(...c.toArray()),l.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,u,0,0),o.push((p%2+.017+.966*I)/2,(2-Math.floor(p/2)+.018+.964*M)/3)}A.push(_,_+1,_+2,_+2,_+1,_+3)}}}var qn={value:0},Xi={value:0},t0=new je({side:ne,vertexColors:!0});t0.onBeforeCompile=i=>{Zp(),i.uniforms.signMap=Ta,i.uniforms.passing=bo,i.uniforms.motion=To,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=qn,i.uniforms.courseWind=Xi,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var AM=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],$p=[0,1,0,2,0,3,0,0,4,2,0,5,0];function hM(i){return AM[$p[i%$p.length]]}function e0(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=new F;for(let f=t;f<e;f+=4){let h=Math.floor(f/32);if(!vn(f)||f%32!==4*((h*7+3)%5))continue;let d=h%2?1:-1,m=n(f),p=d*(s(f)+.48),g=new F(p,0,0).applyMatrix4(m),C=3.61+.43*Math.sin(h*43),E=hM(h),x=E[0],_=x?2:4,y=x?12:6,I=E[4]||[0,1/3,2/3,1];i.shape("bar",12764871,p,C/2,0,.021,C,.021);for(let M=0;M<3;M++){let v=new _t(E[1+M]);for(let B=0;B<=y;B++)for(let b=0;b<=_;b++){let w=x?B/y:(M+B/y)/3,R=x?I[M]+(I[M+1]-I[M])*b/_:b/_,Q=r.length/3;c.set(p+d*w*1.47,C-.04-.96*R-.25*w*w,.36*w+.09*Math.sin(9*w)*w).applyMatrix4(m),r.push(c.x,c.y,c.z),o.push(w,R),a.push(d,h%19,g.x,g.z),l.push(v.r,v.g,v.b),B&&b&&A.push(Q-_-2,Q-1,Q,Q-_-2,Q,Q-_-1)}}}if(jp({pos:r,uv:o,wind:a,colors:l,indices:A},t,e,n,s),!r.length)return;let u=new Ft;for(let[f,h,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",l,3]])u.setAttribute(f,new pt(h,d));u.setIndex(A),i.add(new qt(u,t0))}var n0=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function i0(i){Object.assign(i.uniforms,{raceStation:bo,cheersEnabled:To,cheerTime:qn}),i.vertexShader=`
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
  `)}function r0(i){i.vertexColors=!0,i.onBeforeCompile=i0,i.map.anisotropy=4;let t=new $r({depthPacking:Ch,map:i.map,alphaTest:i.alphaTest,side:ne});return t.onBeforeCompile=i0,t}var Pn=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function o0(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=[],u=new F;function f(d,m,p,g,C,E){let x=r.length/3,_=n0[i],y=new _t(16774893),I=_.length;for(let M=0;M<=2*I;M++){let v=M>>1,B=!(M%2),b=B?v===0?0:v===I?1:(_[v-1]+_[v])/2:_[v],w=d+8*(g?1-b:b),R=E*31+v,Q=B?R-1:R,L=(Pn(R)+Pn(Q))*.5,U=C?.022:.057,N=C?-.095:.28+p*.66,V=(p?.24:0)+.1*L,P=n(w),z=s(w)+N,J=6.28*Pn(R+152);for(let Z of[0,.37,1]){let nt=U*(B?.38:-(.52+L*.48)),H=m*nt*(Z===0?.45:1);A.push(P.elements[0]*H,P.elements[2]*H),u.set(m*z,0,0).applyMatrix4(P),r.push(u.x,u.y+.68+V+2.12*Z,u.z),a.push(b,Z);let O=(p?.63:.96)*(B?.91:1)*(Z===0?.43:1)*(.88+.16*Pn(R+89));o.push(y.r*O,y.g*O,y.b*O),l.push(w,J,Z===0?0:Z===1?1.27:.75,6.28*Pn(Q+152))}}c.push({first:x,s:d,columns:2*I})}function h(){if(!c.length)return;let d=new Ft;for(let[C,E,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",l,4],["relief",A,2]])d.setAttribute(C,new pt(E,x));let m=new Ht(new Uint16Array(c.length*2*n0[i].length*12),1).setUsage(Ke);d.setIndex(m);let p=new qt(d,t);p.customDepthMaterial=e,p.frustumCulled=!0;let g;return p.updateCrowd=C=>{let E=Math.floor(C/8);if(g===E)return;if(g!==void 0&&!c.some(({s:y})=>Math.abs(y/8-g)<=5!=Math.abs(y/8-E)<=5)){g=E;return}g=E;let x=0,_=m.array;for(let{first:y,s:I,columns:M}of c){let v=Math.abs(I/8-E)<=5,B=v?M:8;for(let b=0;b<B;b++){let w=y+3*Math.round(b*M/B),R=y+3*Math.round((b+1)*M/B),Q=v?1:2;for(let L=0;L<2;L+=Q)_[x++]=w+L,_[x++]=R+L,_[x++]=R+L+Q,_[x++]=w+L,_[x++]=R+L+Q,_[x++]=w+L+Q}}d.setDrawRange(0,x),m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0},p}return{add:f,finish:h}}var s0=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function a0(i,t,e){let n=[],s=[],r=[],o=[],a=[],l=[],A=[],c=new F;function u(h,d){let m=h/8+d*113,p=l.length,g=3+Math.floor(Pn(m)*3),C=s0.map((x,_)=>_);for(let x=C.length-1;x>0;x--){let _=Math.floor(Pn(h*3+x)*(x+1));[C[x],C[_]]=[C[_],C[x]]}let E=.65+Pn(m+159)*1.3;for(let x=0;x<g;x++){let _=C[(d<0?0:6)+x],[y,I,M,v]=s0[_],B=m*29+x,b=h+E+x*.78+(x>=2?1.32:0)+.11*Pn(B),w=t(b),R=e(b),Q=.89+.17*Pn(B+99),L=Q*(I-y)/(v-M),U=.42+.21*Pn(B+9),N=6.28*Pn(B+88),V=d<0,P=n.length/3;for(let z=0;z<3;z++){let J=z*.5,Z=(J-.5)*L;for(let nt=0;nt<3;nt++){let H=nt*.5,O=.07+d*Z*U+(z===1?-.046:.042)-.037*H;c.set(d*(R+O),0,d*Z*Math.sqrt(1-U*U)).applyMatrix4(w),n.push(c.x,c.y+.84+Q*H,c.z),s.push((y+(I-y)*(V?1-J:J))/1254,1-(v-(v-M)*H)/1254);let k=[.35,.92,1.03][nt]*(z===1?1:.85)*(.86+.14*Pn(B+75));r.push(k,k*.96,k*.91),o.push(0,0);let j=[1,7,8].includes(_);if(a.push(b,N,H*(j?.23:1.05),N+.4),z&&nt){let Y=P+3*z+nt;l.push(Y-4,Y-1,Y,Y-4,Y,Y-3)}}}}A.push({s:h,first:p,end:l.length})}function f(){if(!A.length)return;let h=new Ft;for(let[p,g,C]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])h.setAttribute(p,new pt(g,C));h.setIndex(l);let d=new qt(h,i);d.customDepthMaterial=i.userData.cheerDepth;let m;return d.updateCrowd=p=>{let g=Math.floor(p/8)*8;if(m===g)return;m=g;let C=h.index.count,E=0;for(let x of A)Math.abs(x.s-g)<=64&&(C=Math.min(C,x.first),E=x.end);d.visible=E>C,h.setDrawRange(C,Math.max(0,E-C))},d}return{add:u,finish:f}}var uM=[16,64,104,13,32,80,144,24,120,0,8,136,72,40,52,112,56,88,160,152],gw=new Set([...uM,1,2]),fM=[1,2,3,4,5,5],c0=fM.flatMap((i,t)=>Array.from({length:i},(e,n)=>{let s=t===3&&n===3?1:t===3&&n===1?3:n;return{s:(3-t)*2.8+.27-n*.09,x:(s-(i-1)/2)*(i<4?1.65:1.14)}}));function l0(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],l=[],A=[],c=(x,_,y)=>new F(x,_,y),u=(x,_,y)=>c(Math.cos(x)*_,y,Math.sin(x)*_);function f(x,_,y,I,M=1){o.push(x.x,x.y,x.z),l.push(_,1-y),a.push(I,I*M,I*(M===1?1.04:.85))}let h=n?.75:.5;function d(x,_,y,I,M){let v=_.clone().sub(x).normalize(),B=v.clone().cross(c(0,0,1)).normalize(),b=v.clone().cross(B);for(let w=0;w<=M;w++){let R=w/M*2*Math.PI,Q=B.clone().multiplyScalar(Math.cos(R)).addScaledVector(b,Math.sin(R)),L=(n?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),U=h+.011+.228*w/M,N=o.length/3;f(x.clone().addScaledVector(Q,y),U,.99,L*.71),f(_.clone().addScaledVector(Q,I),U,.52,L),w&&A.push(N-2,N,N-1,N,N+1,N-1)}}let m=c(0,-.015,0),p=c(e?.012:.048,e?.975:.83,e?0:.014);d(m,p,n?.017:.024,.004,t?5:8);function g(x,_,y,I,M,v,B){let b=_.clone().sub(x).normalize(),w=u(I+Math.PI*.5,y,0).applyAxisAngle(b,M),R=v%2*.5+.008,Q=R+.484,L=v===2?.508:.008,U=L+.484,N=o.length/3,V=r()>.5;for(let[P,z,J,Z]of[[x,-1,U,.56],[x,1,U,.64],[_,-1,L,1],[_,1,L,1.14]])f(P.clone().addScaledVector(w,z),V===(z===1)?R:Q,J,B*Z,e?1.04:.98);A.push(N,N+1,N+2,N+2,N+1,N+3)}let C=e?t?36:55:t?30:46;for(let x=0;x<C;x++){let _=(x+r()*.77)/C,y=x*2.39996+r()*.52,I=e?(i===0?.135:.265)+_*(i===0?.82:.69):.23+_*.55,M=m.clone().lerp(p,I/p.y),v=(.8+.29*r())*(e?.5*(1-.91*_):.54*Math.sqrt(1-(_-.34)**2*1.7)),B=e?.015+.08*r()+.07*_:.055+.2*r()+.064*_,b=M.clone().add(u(y,v,Math.min(1.014-I,B))),w=M.distanceTo(b),R=1+.23*Math.sin(x*7.82+i),Q=(e?.43:.39)*w*(t?1.18:1)*R,L=e?0:n?1:2,U=(e?1.52:1.12)*(.58+.6*_)*(.84+r()*.4);x%(t?5:3)===0&&d(M,M.clone().lerp(b,.67),e?.006:.011,.002,t?3:4);let N=(r()-.5)*1.45;g(M,b,Q,y,N,L,U),(!t||x%3!==0)&&g(M,b,Q*.9,y,N+1.44,L,U*.9)}let E=new Ft;for(let[x,_,y]of[["position",o,3],["uv",l,2],["color",a,3]])E.setAttribute(x,new pt(_,y));return E.setIndex(A),E.computeVertexNormals(),E.computeBoundingSphere(),E}function A0(i,t){let e=new je({map:i,vertexColors:!0,side:ne,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=qn,n.uniforms.crosswind=Xi,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function h0(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function u0(){let e=new Float32Array(131072);function n(o,a,l,A,c,u,f){let h=Math.abs(l);for(let d=0;d<=h;d++){let m=d/h,p=o+Math.sign(l)*d,g=a+A*m+c*4*m*(1-m),C=u*(1-.53*m),E=f*Math.sin(Math.PI*m)**.7;for(let x=Math.max(0,Math.floor(g-C*3));x<=Math.min(255,g+C*3);x++){let _=(x-g)/C;e[x*512+p]+=E*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[l,A,c,u,f,h]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,l+o*3,-o*A,c+o*6,u,f,h)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),l=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,l);s[o*4]=128+a*A,s[o*4+1]=128+l*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Fe(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Ue,r.magFilter=ae,r.needsUpdate=!0,r}function f0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let c=0;c<256;c+=4)e.fillRect(c,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let l=e.createLinearGradient(0,0,0,128);l.addColorStop(0,"#080d2544"),l.addColorStop(.17,"#00000000"),l.addColorStop(.48,"#ffffff14"),l.addColorStop(.8,"#11132516"),l.addColorStop(1,"#11132565"),e.fillStyle=l,e.fillRect(0,0,256,128),e.restore()}),t}var dM=new F(0,-1,0),pM=new Me(1,0,0,0);function d0(i,t){return i.setFromUnitVectors(dM,t).multiply(pM)}function g0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let l=0;l<256;l++)for(let A=0;A<512;A++){let c=(l*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let u=((o>>>24)-128)/128,f=(r[c+1]-128)*.88+(r[c]-128)*.25-(255-r[c+2])*.55,d=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(l>>1&1))%3===0&&l%2===0,m=f+u*10+((A+l)%3===0?5:-2)-(d?35:0);s[c]=m>0?255:10,s[c+1]=m>0?253:16,s[c+2]=m>0?242:34,s[c+3]=Math.min(88,Math.abs(m))}e.putImageData(n,0,0);function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let l of[-1,1])e.beginPath(),e.moveTo(256+l*34,0),e.quadraticCurveTo(256+l*52,50,256+l*106,72),e.lineTo(256+l*106,255),a();for(let l of[151,221,291])e.beginPath(),e.moveTo(l,169),e.quadraticCurveTo(l+35,176,l+70,169),a();for(let l of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(l,185,64,46);e.shadowBlur=0;for(let l of[12,237,251])e.beginPath(),e.moveTo(0,l),e.lineTo(512,l),a();return t}var p0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function m0(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(p0[t%p0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function I0(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function au(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}var C0=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function x0(i,t){let e=i?7:12,n=i?C0.filter((v,B)=>![2,4,6,9,12].includes(B)):C0,s=n.length*e,r=new Ft,[o,a,l]=["position","normal","color"].map(v=>{let B=new Ht(new Float32Array(s*t*3),3).setUsage(Ke);return r.setAttribute(v,B),B}),A=new qt(r,new Se({vertexColors:!0,shininess:22,specular:1446673}));A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,A.renderOrder=-4;let c=[];for(let v=0;v<t;v++)for(let B=1;B<n.length;B++)for(let b=0;b<e;b++){let w=v*s+B*e+b,R=w+1-(b===e-1?e:0);c.push(w-e,w,R,R,R-e,w-e)}r.setIndex(c),i||Pl(A,n.length,e,[0,1,3,5,7,8,11,13,14]);let u=Array.from({length:e},(v,B)=>{let b=B*Math.PI*2/e;return[Math.sin(b),Math.cos(b)]}),f=new F,h=new F,d=new F,m=new F,p=new F,g=new F,C=new F,E=new F,x=new F,_=new F,y=new F,I=0;function M(v,B,b,w,R,Q){if(I===t)throw new RangeError("Arm capacity exceeded");I||A.position.setFromMatrixPosition(v);let L=I++*s,U=li(R);f.subVectors(b,B).normalize(),h.subVectors(w,b);let N=h.length();h.normalize(),d.crossVectors(f,h);let V=Math.atan2(d.length(),f.dot(h));d.lengthSq()<1e-10&&(d.set(1,0,0),Math.abs(f.x)>.88&&d.set(0,1,0),d.addScaledVector(f,-d.dot(f))),d.normalize(),m.crossVectors(f,d);let P=Math.tan(V*.5),z=nn.clamp(.052*P,.018,.091),J=z/Math.max(P,1e-6);C.copy(b).addScaledVector(f,-z);for(let Z=0;Z<n.length;Z++){let[nt,H,O,k]=n[Z],j=V*Math.max(0,Math.min(nt-1,1));p.copy(m).multiplyScalar(Math.cos(j)).addScaledVector(f,Math.sin(j)),nt<=1?g.copy(C).addScaledVector(f,(nt-1)*(.143-z)):nt<2&&P<1e-6?g.copy(b).addScaledVector(f,2*(nt-1.5)*z):nt<2?g.copy(C).addScaledVector(p,J).addScaledVector(m,-J):g.copy(b).addScaledVector(h,z+(N-.013-z)*(nt-2));for(let Y=0;Y<e;Y++){let[it,ut]=u[Y],ot=Math.max(0,-ut)*Math.max(0,1-Math.abs(nt-1.5)*1.6),mt=ut<0&&nt>=1&&nt<=2?Math.min(J*.85,O*.001*Q):O*.001*Q,Qt=Math.max(0,ut)*Math.max(0,1-2*Math.abs(nt-1.5));E.copy(g).addScaledVector(d,it*H*.001*Q).addScaledVector(p,ut*mt+.004*Qt*Qt).applyMatrix4(v).sub(A.position);let bt=L+Z*e+Y;o.setXYZ(bt,E.x,E.y,E.z);let xt=k*(1-.38*ot-.12*Math.max(0,-ut));l.setXYZ(bt,U.r*xt,U.g*xt*(1-.08*Qt),U.b*xt*(1-.1*Qt))}}for(let Z=0;Z<n.length;Z++)for(let nt=0;nt<e;nt++){let H=L+Z*e+nt;_.fromBufferAttribute(o,Z===n.length-1?H:H+e).sub(E.fromBufferAttribute(o,Z===0?H:H-e)),y.fromBufferAttribute(o,nt===e-1?H+1-e:H+1).sub(E.fromBufferAttribute(o,nt===0?H+e-1:H-1)),x.crossVectors(_,y).normalize(),a.setXYZ(H,x.x,x.y,x.z)}}return{mesh:A,add:M,reset(){I=0},finish(){r.setDrawRange(0,I*(n.length-1)*e*6);for(let v of[o,a,l])v.clearUpdateRanges(),I&&(v.addUpdateRange(0,I*s*3),v.needsUpdate=!0)}}}import{at as cu,direction as gM,roadSlope as _0}from"./race.js";var Je={value:0},E0={value:null};function lu(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=Je,r.uniforms.environmentSky=E0,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function y0(i,t,e,n,s,r=!1,o){if(E0.value=s,lu(i,`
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
   float lane=(canopyUV.x-.5)*${Ji}.;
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
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let l of a)lu(l,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let l of[n.leaf0,n.grove,n.crown0].filter(Boolean))lu(l,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function M0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new je({map:new dn(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function v0(i){let t=new Ht(new Float32Array(1920),3).setUsage(Ke),e=new Ft;e.setAttribute("position",t);let n=new Xr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new Zo(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(o,a)=>Math.abs(Math.sin(29.351*a)*2187.113)%1);return(o,a)=>{if(s.visible=o.weather>0,!s.visible)return;let l=o.weather===2;n.size=l?.038:.021,n.opacity=l?.72:.44;let A=0;for(let c of o.group){if(c.s<o.p.s-.6||c.s>o.p.s+18||c.v<1.5||c.finish)continue;let u=c.id*6;if(a&&!Number.isFinite(a[u]))continue;let f=gM(c.s),h=Math.cos(f),d=Math.sin(f),m=a?a[u]:cu(c.s,0)+c.x*h+.51*d,p=a?a[u+1]:cu(c.s)-.51*_0(c.s),g=a?a[u+2]:cu(c.s,1)-c.x*d+.51*h,C=a?a[u+3]:d,E=a?a[u+4]:-_0(c.s),x=a?a[u+5]:h,_=Math.min(c.id?25:100,Math.floor(c.v*(c.id?2.6:10)),640-A);for(let y=0;y<_;y++){let I=(y*7+c.id*29)%1020,M=(o.time*3+r[I])%1/3,v=.04+M*(1.35+Math.min(c.v,18)*.34)*r[I+1],B=M*(r[I+2]-.5)*1.95,b=M*(1.7+r[I+3]*1.9-4.905*M);t.setXYZ(A++,m+h*B+C*v,p+b+E*v,g-d*B+x*v)}}e.setDrawRange(0,A),t.needsUpdate=!0}}function mM(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}function B0(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new St},speed:{value:0},flow:{value:new F},weather:Je},s=new Le({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 }`}),r=new qt(new Cn(2,2),s),o=new Vi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(l,A,c,u,f)=>{mM(n.flow.value,A,c,u,f);let{width:h,height:d}=i.domElement;(!e||e.image.width!==h||e.image.height!==d)&&(e?.dispose(),e=n.frame.value=new jo(h,d),e.magFilter=e.minFilter=ae,n.texel.value.set(1/h,1/d)),n.speed.value=a.matches?0:l,i.copyFramebufferToTexture(e),i.render(r,o)}}var S0=i=>i?14:32,IM=i=>i?12:20;function w0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function b0(i,t){let e=new Uint8Array(160),n=S0(t),s,r;function o(l,A){e[l-i+(A>0?1:0)]=1}function a(l,A,c,u,f){let h=l>0?1:0;for(let d=i;d<i+160;d+=2){let m=d-i+h;if(!e[m])continue;let p=(d-A)/2*c;if((p+c+3)*3>=u.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let g=1/0,C=1/0,E=1/0,x=-1/0,_=-1/0,y=-1/0,I=w0(Math.imul(d+h+43,1655298541)),M=.5+.5*Math.sin(d*.52+l*1.8);for(let B=0;B<n;B++){let b=I()<.48?0:I()<.7?1:2,w=b?I():.43+.57*I(),R=I(),Q=p+b,L=Q+(w>R?1:c),U=Q+c+1,N=1-Math.max(w,R),V=Math.abs(w-R),P=Math.min(w,R),z=(m*n+B)*8;for(let H=0;H<3;H++)s[z+H]=u[3*Q+H]*N+u[3*L+H]*V+u[3*U+H]*P;let J=(b===0?.085+.065*w:.16+.12*M)*(.56+I()*.96),Z=I()*Math.PI*2,nt=1.34*J;g=Math.min(g,s[z]-nt),x=Math.max(x,s[z]+nt),C=Math.min(C,s[z+1]-.095*J),_=Math.max(_,s[z+1]+1.09*J),E=Math.min(E,s[z+2]-1.03*J),y=Math.max(y,s[z+2]+1.03*J),s[z+3]=J,s[z+4]=Math.cos(Z),s[z+5]=Math.sin(Z),s[z+6]=(f[Q*3+1]*N+f[L*3+1]*V+f[U*3+1]*P)*(.76+.48*I()),s[z+7]=I()*.55+.26*M}let v=6*m;r[v]=g,r[v+1]=C,r[v+2]=E,r[v+3]=x,r[v+4]=_,r[v+5]=y}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function T0(i){let t=new qs,e=w0(20975),n=[],s=[],r=[],o=i?7:13;for(let C=0;C<o;C++){let w=function(R,Q){let L=y+(.1*R+.9*R*R)*M;for(let U of[-1,1])n.push(x*L-_*U*Q,I*R,_*L+x*U*Q),s.push(R,b*(U<0?.92:1.08))},E=C*2.39996,x=Math.cos(E),_=Math.sin(E),y=.49*Math.sqrt(e()),I=.54+.64*e(),M=.14+.39*e(),v=(i?.047:.035)*(.72+.55*e()),B=n.length/3,b=.69+.48*e();w(0,v),w(.55,v*.65),n.push(x*(y+M),I,_*(y+M)),s.push(1,b),r.push(B,B+1,B+2,B+2,B+1,B+3,B+2,B+3,B+4)}t.setIndex(r),t.setAttribute("position",new pt(n,3)),t.setAttribute("leaf",new pt(s,2));let a=IM(i),l=2*S0(i)*8,A=new Js(new Float32Array(l*(a/2+6)),8);A.setUsage(Ke),t.setAttribute("root",new Nn(A,4,0)),t.setAttribute("aspect",new Nn(A,4,4));let c=new Le({uniforms:{weather:Je,clock:qn,wind:Xi},side:ne,vertexShader:`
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
     }`}),u=new qt(t,c);u.frustumCulled=!1;let f=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),h=l/2,d=-1,m,p=0;function g(C,E,x,_){let y=Math.floor(E/2),I=y!==d||m!==x;if(I){d=y,m=x;let v=y-(x?a/2:5),B=y+(x?5:a/2),b=p;p=0;for(let w=Math.max(0,v);w<=B;w++){let R=C.get(Math.floor(w/80)),Q=R?.grassRows;if(Q)for(let L=0;L<2;L++){let U=w%80*2+L,N=U*h;if(!Q[N+3])continue;let V=f[p++];V.source=Q,V.bounds=R.grassBounds,V.offset=N,V.box=U*6}}for(let w=p;w<b;w++)f[w].source=f[w].bounds=null}for(let v=0;v<p;v++){let B=f[v],b=!_||!B.bounds||!va(B.bounds,B.box,_.planes);B.visible!==b&&(B.visible=b,I=!0)}if(!I)return;let M=0;for(let v=0;v<p;v++){let{visible:B,source:b,offset:w}=f[v];if(B)for(let R=w;R<w+h;R++)A.array[M++]=b[R]}u.visible=M>0,t.instanceCount=M/8,M&&(A.clearUpdateRanges(),A.addUpdateRange(0,M),A.needsUpdate=!0)}return{mesh:u,update:g}}function R0(i,t,e,n,s){return i.get(t)?.roadY(e,n,s)??i.get(t-1)?.roadY(e,n,s)??i.get(t+1)?.roadY(e,n,s)??i.get(t)?.roadY(e-8,n,s)??i.get(t)?.roadY(e+8,n,s)}function D0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=2*Math.floor(t/2),{x:r,z:o}=i.position,a=Math.sin(i.rotation.y),l=Math.cos(i.rotation.y),A=i.rotation.x;for(let c=0;c<5;c++){let u=.51*Math.cos(A),f=u*a,h=u*l,d=R0(e,n,s,r-f,o-h),m=R0(e,n,s,r+f,o+h);if(d==null||m==null)return;let p=Math.atan2(d-m,2*u);if(i.position.y=.5*(d+m),i.rotation.x=p,Math.abs(p-A)<5e-4)return;A=p}}function Au(i,t,e){let n=t*3;function s(r,o,a,l,A){let c=l-i[r],u=A-i[r+2],f=i[o]-i[r],h=i[o+2]-i[r+2],d=i[a]-i[r],m=i[a+2]-i[r+2],p=f*m-h*d;if(Math.abs(p)<1e-8)return;let g=(c*m-u*d)/p,C=(f*u-h*c)/p;if(g>=-1e-6&&C>=-1e-6&&g+C<=1.000001)return i[r+1]+g*(i[o+1]-i[r+1])+C*(i[a+1]-i[r+1])}return(r,o,a)=>{let l=(r-e)/2;for(let A=Math.max(0,l-2);A<=l+1&&(A+1)*n<i.length;A++)for(let c=0;c<t-1;c++){let u=A*n+3*c,f=u+n,h=s(u,f,f+3,o,a)??s(u,f+3,u+3,o,a);if(h!==void 0)return h}}}import{road as ov}from"./race.js";function Q0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let l=0;l<o.length;l+=3){let A=o[l],c=o[l+1],u=o[l+2],f=A%t,h=Math.floor(A/t),d=c%t,m=Math.floor(c/t),p=u%t,g=Math.floor(u/t),C=(m-h)*(p-f)-(d-f)*(g-h);if(C===1)continue;let E=Math.min(f,d,p),x=Math.max(f,d,p),_=Math.min(h,m,g),y=Math.max(h,m,g);for(let I=_;I<=y;I++)for(let M=E;M<=x;M++){let v=(I-h)*(p-f)-(M-f)*(g-h),B=(m-h)*(M-f)-(d-f)*(I-h);if(v<0||B<0||v+B>C)continue;let b=I*t+M,w=i[A]+(v*(i[c]-i[A])+B*(i[u]-i[A]))/C;s[2*b+a]=Math.round((w-i[b])*16)}}}return e&&(r(e,0),r(n,1)),s}var hu=2310,uu=5500,fu=3850;function du(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?fu:hu}.,d);
  float farWeight=smoothstep(4640.,${uu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var F0=du(!1);function L0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let l=o-1;l<=o+1;l++)e.add(n(a,l))}return(s,r)=>e.has(n(s,r))}function N0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let l=t[a],A=t[a+1],c=t[a+2],u=Math.min(l%e,A%e,c%e),f=Math.floor(Math.min(l,A,c)/e);if(Math.max(l%e,A%e,c%e)-u!==1||Math.floor(Math.max(l,A,c)/e)-f!==1||!(u+f&1)||!r(u+n,f+s))continue;let h=u+f*e,d=o[h];d===-1?o[h]=a:(t[d]=h,t[d+1]=h+e,t[d+2]=h+e+1,t[a]=h,t[a+1]=h+e+1,t[a+2]=h+1)}for(let a=0;a<e-1;a++)for(let l=0;l<e-1;l++){if(!(l+a&1)||r(n+l,s+a))continue;let A=6*(a*(e-1)+l),c=a*e+l;i[A+2]=c+1,i[A+3]=c+e}}var lr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,l=0,A=0,c=0;for(s&1?a=l=A=e:r=o=c=e;(s>>=1)>1;){let f=r+a>>1,h=o+l>>1;s&1?(a=r,l=o,r=A,o=c):(r=a,o=l,a=A,l=c),A=f,c=h}let u=n*4;this.coords[u+0]=r,this.coords[u+1]=o,this.coords[u+2]=a,this.coords[u+3]=l}}createTile(t){return new pu(t,this)}},pu=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let l=a*4,A=n[l+0],c=n[l+1],u=n[l+2],f=n[l+3],h=A+u>>1,d=c+f>>1,m=h+d-c,p=d+A-h,g=(r[c*s+A]+r[f*s+u])/2,C=d*s+h,E=Math.abs(g-r[C]);if(o[C]=Math.max(o[C],E),a<e){let x=(c+p>>1)*s+(A+m>>1),_=(f+p>>1)*s+(u+m>>1);o[C]=Math.max(o[C],o[x],o[_])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function l(h,d,m,p,g,C){let E=h+m>>1,x=d+p>>1;Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+E]>t?(l(g,C,h,d,E,x),l(m,p,g,C,E,x)):(n[d*e+h]=n[d*e+h]||++r,n[p*e+m]=n[p*e+m]||++r,n[C*e+g]=n[C*e+g]||++r,o++)}l(0,0,a,a,a,0),l(a,a,0,0,0,a);let A=new Uint16Array(r*2),c=new Uint32Array(o*3),u=0;function f(h,d,m,p,g,C){let E=h+m>>1,x=d+p>>1;if(Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+E]>t)f(g,C,h,d,E,x),f(m,p,g,C,E,x);else{let _=n[d*e+h]-1,y=n[p*e+m]-1,I=n[C*e+g]-1;A[2*_]=h,A[2*_+1]=d,A[2*y]=m,A[2*y+1]=p,A[2*I]=g,A[2*I+1]=C,c[u++]=_,c[u++]=y,c[u++]=I}}return f(0,0,a,a,a,0),f(a,a,0,0,0,a),{vertices:A,triangles:c}}};var gu=new Map;function U0(i,t,e=t===65?55:90){gu.has(t)||gu.set(t,new lr(t));let n=gu.get(t).createTile(i);mu(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=c=>s[c*2]+t*s[c*2+1];function l(c,u){return c<t&&u<t||c>=t*(t-1)&&u>=t*(t-1)?Math.abs(c-u):c%t===u%t&&(c%t===0||c%t===t-1)?Math.abs(c-u)/t:0}function A(c,u,f){if(l(c,u)>1){let h=(c+u)/2;A(c,h,f),A(h,u,f)}else l(u,f)>1?A(u,f,c):l(f,c)>1?A(f,c,u):o.push(c,u,f)}for(let c=0;c<r.length;c+=3)A(a(r[c]),a(r[c+1]),a(r[c+2]));return new Uint16Array(o)}function mu(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let l=1;l<e.length;l++)e[l]>e[s]&&(s=l);let r=-1,o=t*.6,a=n===65?4:2;for(let l=a;l<n-a;l++)for(let A=a;A<n-a;A++){let c=l*n+A,u=e[c];if(u<1500||u<e[c+1]||u<=e[c-1]||u<e[c+n]||u<=e[c-n])continue;let f=u-Math.max(e[c-a],e[c+a],e[c-n*a],e[c+n*a]);f>o&&(o=f,r=c)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}var Ro={value:null};async function P0(){if(Ro.value)return;let i;try{if(i=new Uint8Array(await vo("pavement.pack")),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Fe(i,i.length===2?1:256,i.length===2?1:2048,An);t.wrapS=t.wrapT=ze,t.magFilter=ae,t.minFilter=Ue,t.generateMipmaps=!0,t.needsUpdate=!0,Ro.value=t}var O0=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function Hl(i,t,e){return`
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
  `}import{places as CM,at as Ts,direction as xM,section as _M,verge as Iu,shoulder as G0}from"./race.js";var Vl=new Map;for(let i of Object.values(CM.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),l={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,c=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let u=Math.floor((t-A)/32);u<=Math.floor((t+A)/32);u++)for(let f=Math.floor((e-c)/32);f<=Math.floor((e+c)/32);f++){let h=u*65536+f;Vl.has(h)||Vl.set(h,[]),Vl.get(h).push(l)}}function k0(i,t,e){let n=Vl.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),l=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+l*l<(e+.8)**2)return!1}return!0}var Ra=new Map;for(let i=0;i<=65e3;i+=4){let t=Ts(i,0),e=Ts(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);Ra.has(n)||Ra.set(n,[]),Ra.get(n).push(t,e,i)}function Cu(i,t,e){if(!k0(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=Ra.get(r*65536+o);if(a)for(let l=0;l<a.length;l+=3){let A=i-a[l],c=t-a[l+1];if(A*A+c*c<(7+e)**2)return!1}}return!0}function z0(i){let t=i.elements,e=t[12],n=t[14];if(!k0(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let l=Ra.get(o*65536+a);if(l)for(let A=0;A<l.length;A+=3){let c=e-l[A],u=n-l[A+1];if(!(c*c+u*u>225))for(let f=l[A+2];f<l[A+2]+4&&f<65e3;f+=2){let h=e-Ts(f+2,0),d=n-Ts(f+2,1),m=c-h,p=u-d,g=Math.min(1,Math.max(0,(c*m+u*p)/Math.max(1e-9,m*m+p*p))),C=c-g*m,E=u-g*p,x=Math.hypot(C,E),_=Math.abs(C*t[0]+E*t[2])+Math.abs(C*t[4]+E*t[6])+Math.abs(C*t[8]+E*t[10]);if(x*x<=_+x*(Math.max(G0(f),G0(f+2))+.05))return!1;c=h,u=d}}}return!0}function H0(i,t,e,n){if(!(Ts(i)<1280))for(let s=i;s<Math.min(65e3,i+160);s+=8){let r=_M(s);if(Iu[r+5]!==1)for(let o of[-1,1]){let a=r+(o>0?2:0);if(Iu[a]>=2||Iu[a+1]<15)continue;let l=Math.imul(s+o,2654435761)>>>0,A=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;if(A()>.61+.24*Math.sin(s*.073))continue;let c=xM(s),u=Math.cos(c),f=Math.sin(c),h=12+A()*22,d=.56+A()**2*1.7,m=c+.25+A()*.42;for(let p=0;p<(e?4:7);p++){let g=p===0?d:d*(.12+.66*A()**2),C=o*(h-(p===0?0:A()*6)),E=p===0?0:(A()-.5)*11,x=Ts(s,0)+u*C+f*E,_=Ts(s,1)-f*C+u*E,y=t(x,_);if(y==null||y<Ts(s)-.5||!Cu(x,_,2.3*g))continue;let I=g*(.47+.55*A());n(x,y-I*.24,_,g*.81,I,g*(1.06+.49*A()),(A()-.5)*.52,m+A()*.41,o*(.1+.44*A()),A()>.5?14806001:12962754)}}}}var Kl=`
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
`;function V0(i,t,e,n,s){let r=192/(n-1);function o(a,l){let A=t*192+a*r,c=e*192+l*r,u=s(A-r,c),f=s(A+r,c),h=s(A,c-r),d=s(A,c+r),m=u==null||f==null?0:u-f,p=h==null||d==null?0:h-d,g=1/Math.hypot(m,2*r,p);i.setXYZ(l*n+a,m*g,2*r*g,p*g)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Yl=`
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
}`;function xu(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}var Da=64;function Y0(i,t,e,n){let s=n?1:0;for(let r=s+1;r<i.length;r++){let o=i[r],a=o===t?-1/0:e*(o.s-t.s),l=Math.min(r,Da);for(;l>s&&i[l-1]!==t&&e*(i[l-1].s-t.s)>a;)l<Da&&(i[l]=i[l-1]),l--;l<Da&&l!==r&&(i[l]=o)}i.length>Da&&(i.length=Da)}function K0(i,t,e){let n=t*i.itemSize,s=e*i.itemSize,r=i.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(n,r.start),r.count=o-r.start}else i.addUpdateRange(n,s-n);i.needsUpdate=!0}function W0(i){let t=i.count,e=i.instanceMatrix.array,n=i.instanceColor.array,s=e.slice(0,t*16),r=n.slice(0,t*3),o=i.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new ee,l=Array.from({length:t},(u,f)=>o.boundingSphere.clone().applyMatrix4(a.fromArray(s,f*16))),A=Int16Array.from({length:t},(u,f)=>f),c=new Int16Array(t);return xu(i),i.instanceMatrix.setUsage(Ke),i.instanceColor.setUsage(Ke),(u,f)=>{let h=0,d=t;for(let C=0;C<t;C++)f&&f.intersectsSphere(l[C])?c[h++]=C:u.intersectsSphere(l[C])&&(c[--d]=C);i.sunCount=h,i.castShadow=h>0;let m=h+t-d,p=m,g=-1;for(let C=0;C<m;C++){let E=C<h?c[C]:c[t-1-(C-h)];if(A[C]!==E){A[C]=E,C<p&&(p=C),g=C;for(let x=0;x<16;x++)e[C*16+x]=s[E*16+x];for(let x=0;x<3;x++)n[C*3+x]=r[E*3+x]}}i.count=m,g>=p&&(K0(i.instanceMatrix,p,g+1),K0(i.instanceColor,p,g+1))}}function Wl(i){return new Js(new Float32Array(3510*i),i).setUsage(Ke)}function ql(i,t){let e=new qs;e.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s,r]of t)e.setAttribute(n,new Nn(i,s,r));return e}function Jl(i,t){let{data:e,count:n}=t;i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,n*e.stride),e.needsUpdate=!0)}var Ar=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),J0=new F,X0=new F;function q0(i,t,e,n,s,r,o,a,l){let A=i.point(J0.set(e,n,s)),c=i.point(X0.set(r,o,a));t(A.x,A.y,A.z,c.x,c.y,c.z,l)}function Xl(i,t,e){let n=t.point(J0.set(0,.344+Ar[0][0],-.51+Ar[0][1]));for(let s=1;s<Ar.length;s++){let[r,o]=Ar[s],a=t.point(X0.set(0,.344+r,-.51+o));i(n.x,n.y,n.z,a.x,a.y,a.z,.024),n.copy(a)}for(let s=1;s<Ar.length;s++){let[r,o]=Ar[s-1],[a,l]=Ar[s];i(0,.344+r,.51+o,0,.344+a,.51+l,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),q0(t,i,0,.94,-.37,0,.95,-.51,.019),q0(t,i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var Z0=10,EM=new F(1,-1,1),yM=new _t(1646634);function MM(){let i=Wl(Z0),t=new ee,e=new ee,n=new ee,s,r,o=0,a=0,l=null,A=1;function c(m){o=0,t.copy(m.matrixWorldInverse)}function u(m,p,g,C,E){a=m,A=1-nn.smoothstep(C,9,15),s=li(p),r=li(g),l=E}function f(m,p,g,C,E,x,_,y){l?.segment(m,p,g,C,E,x,_);let I=e.elements,M=i.array,v=I[2]*m+I[6]*p+I[10]*g+I[14],B=I[2]*C+I[6]*E+I[10]*x+I[14];if(v>-.25||B>-.25||o>=i.count)return;let b=o++*Z0;M[b++]=I[0]*m+I[4]*p+I[8]*g+I[12],M[b++]=I[1]*m+I[5]*p+I[9]*g+I[13],M[b++]=v,M[b++]=I[0]*C+I[4]*E+I[8]*x+I[12],M[b++]=I[1]*C+I[5]*E+I[9]*x+I[13],M[b++]=B;let w=y===!0?s:y===r?r:yM;M[b++]=_*A,M[b++]=w.r,M[b++]=w.g,M[b]=w.b}function h(m,p,g){l?.begin(m),n.makeRotationZ(-2*a).scale(EM),e.multiplyMatrices(t,m).multiply(n),Xl(f,p,g)}function d(m,p,g,C=!1){f(m.x,m.y,m.z,p.x,p.y,p.z,g,C?r:!1)}return{reset:c,select:u,bike:h,limb:d,data:i,get count(){return o}}}function j0(i){let t=MM(),e=new ki,n=new hn(i?320:512,i?192:320),s=ql(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new Le({vertexShader:`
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
   }`}),o=new qt(s,r);o.frustumCulled=!1,e.add(o);function a(A,c){c.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),Jl(s,t);let u=A.getRenderTarget(),f=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,c),A.setRenderTarget(u),A.setClearAlpha(f)}function l(A){let c=A.onBeforeCompile;A.onBeforeCompile=function(u,f){c.call(this,u,f),u.uniforms.wetRiders={value:n.texture},u.vertexShader=`varying vec4 reflectionClip;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),u.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+u.fragmentShader}}return{batch:t,render:a,receive:l}}var _u=512,Eu=16,$0=5;function vM(i){let t=new F(...i).normalize(),e=new F(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new ee().makeBasis(e,n,t).transpose(),r=Wl($0),o=new ee,a=o.elements,l=0;function A(d,m,p){l=0;let g=Eu/_u,C=E=>-g*Math.round((E.x*d+E.y*m+E.z*p)/g);s.setPosition(C(e),C(n),0)}function c(d,m,p,g,C,E,x){let _=r.array,y=l++*$0;_[y++]=a[0]*d+a[4]*m+a[8]*p+a[12],_[y++]=a[1]*d+a[5]*m+a[9]*p+a[13],_[y++]=a[0]*g+a[4]*C+a[8]*E+a[12],_[y++]=a[1]*g+a[5]*C+a[9]*E+a[13],_[y]=x}function u(d,m,p){c(d.x,d.y,d.z,m.x,m.y,m.z,p)}function f(d){o.multiplyMatrices(s,d)}function h(d,m,p){f(d),Xl(c,m,p)}return{field:s,reset:A,data:r,begin:f,segment:c,bike:h,limb:u,get count(){return l}}}function tg(i){let t=vM(i),e=new hn(_u,_u,{format:Ve,depthBuffer:!1}),n=new ki,s=new Vi;n.background=new _t(0);let r=ql(t.data,[["ends",4,0],["radius",1,4]]),o=new Le({depthWrite:!1,depthTest:!1,blending:io,blendEquation:ol,blendSrc:da,blendDst:da,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/Eu},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new qt(r,o);a.frustumCulled=!1,n.add(a);function l(c){Jl(r,t),c.setRenderTarget(e),c.render(n,s),c.setRenderTarget(null)}function A(c){let u=c.onBeforeCompile,f=c.customProgramCacheKey();c.customProgramCacheKey=()=>f+"-peloton",c.onBeforeCompile=function(h,d){u.call(this,h,d),h.uniforms.riderMap={value:e.texture},h.uniforms.sunField={value:t.field},h.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+h.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+Eu+".+vec2(.5);"),h.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+h.fragmentShader}}return{batch:t,render:l,receive:A}}var eg="vec3(188.,203.,216.)/255.";function Qa(i,t,e=null,n=null){return new Le({side:ne,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:Ro,chalkMap:Bo,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:Je},vertexShader:(t?iu:"")+`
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
      ${t?su:""}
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
    }`,fragmentShader:(t?ru:"")+`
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
        ${t?Hl("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${eg}:vec3(.92,.91,.9),haze),1.);
    }`})}function ng(i){return new Le({uniforms:{clouds:{value:i},weather:Je},side:$e,depthWrite:!1,vertexShader:`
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
       overcast=mix(${eg},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var Zl={x:43313.4,z:16197.5,y:1607.4,r:9.8},ig;function sg(i,t,e,n,s){let{x:r,y:o,z:a,r:l}=Zl,A=s?48:80;function c(f,h){let d=[],m=[],p=[],g=[];for(let x=0;x<A;x++){let _=2*Math.PI*x/A;for(let y=0;y<f.length;y++){let[I,M,v]=f[y],B=I*Math.cos(_),b=I*Math.sin(_);if(d.push(r+B,o+M-b*.003,a+b),m.push(B/5,b/5),p.push(v,v,v),y){let w=x*f.length+y,R=(x+1)%A*f.length+y;g.push(w-1,R-1,w,R-1,R,w)}}}let C=new Ft;for(let[x,_,y]of[["position",d,3],["uv",m,2],["color",p,3]])C.setAttribute(x,new pt(_,y));C.setIndex(g),C.computeVertexNormals();let E=new qt(C,h);E.receiveShadow=!0,i.add(E)}ig??=Qa(e.map,!1),c([[l-.45,.14,2.9],[l,.11,3.4],[l+.04,-.072,1.48],[l+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],ig),c([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[l-.4,.08,.69]],n),c([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let u=(...f)=>i.shape(...f);for(let f=0;f<13;f++){let h=f*2.4,d=1+Math.sqrt(f)*1.47,m=.9+.36*Math.cos(f*13.23);for(let p=0;p<2;p++)u("leaf"+(2+f%2),9998182,d*Math.cos(h),.86+m*.22,d*Math.sin(h),2.7,m,1,0,h+p*Math.PI*.5)}for(let f of[0,1.52,2.96,4.48])for(let h=0;h<2;h++)u("leaf3",9539432,2*Math.cos(f),2.98,2*Math.sin(f),3.8,5.7,1,0,f+h*Math.PI*.5);for(let[f,h,d,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(h,m,d),t.rotation.set(0,f,0),t.updateMatrix();for(let p of[-.88,.88])u("bar",7765119,p,.65,0,.045,1.28,.045);u("box",15066846,0,1.42,0,3.34,.87,.09),u("box",1133977,0,1.42,.053,3.26,.78,.036);for(let p=-2;p<=2;p++)for(let g of[-1,1])u("box",16184553,p*.63,1.42+g*.151,.083,.434,.137,.026,0,0,-g*.84)}}function BM(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,l=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,c=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(c)<1e-8&&Math.abs(l)>o.d)continue;let u=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,f=Math.abs(c)<1e-8?-1/0:(l-Math.sign(c)*o.d)/c,h=Math.max(0,u,f);if(h>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(c)<1e-8?1/0:(l+Math.sign(c)*o.d)/c)>h&&(r=h)}return r}function rg({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(f,h,d){let m=f;for(let p=0;p<2;p++){let g=t(m);m-=(h-i(m,0))*Math.sin(g)+(d-i(m,1))*Math.cos(g)}return m}function l(f,h,d,m,p){let g=a(f,h,d);if(!n(g))return m;let C=i(g);return p-C<2.54||Math.abs(C-m)>2.35?m:Math.hypot(h-i(g,0),d-i(g,1))-e(g)<7.3?C+.075:m}function A(f,h,d,m,p,g){let C=a(f,m,p);if(!n(C)||g-i(C)<2.2||g-i(C)>4.8)return!1;let E=i(C,0)-m,x=i(C,1)-p,_=Math.hypot(E,x),y=_-e(C);return y<.45||y>7.4?!1:E*(m-h)+x*(p-d)>.64*_*Math.hypot(m-h,p-d)}let c=new Map;function u(f,h){let d=[];for(let C=f/160-1;C<=f/160+1;C++)for(let[E,x,_,,y,I,M]of s[C]??[])E<f-44||E>f+204||d.push({x,z:_,radius:Math.hypot(y,I)*.5+17,w:y/2,d:I/2,c:Math.cos(M),t:Math.sin(M)});if(!d.length)return;let m=[3,.014,.09,.235,.262],p=[3,.198,.569,.811,.597],g=14536634;for(let C of[-1,1]){let I=function(v){h([v.pt(1.68,-.43),v.pt(2.06,-.43),v.pt(2.06,v.top+.09),v.pt(1.68,v.top+.09)],g,m,[.22,.22,.74,.74])},M=function(){x&&I(x),x=null},E,x;for(let v=f;v<=f+160;v+=2){if(!n(v)){M(),E=null;continue}let B=i(v,0),b=i(v,1),w=i(v),R=e(v),Q=C*Math.cos(t(v)),L=-C*Math.sin(t(v)),U=(O,k)=>[B+Q*(R+O),w+k,b+L*(R+O)],N=BM(B,b,Q,L,d)-R,V=O=>r(B+Q*(R+O),b+L*(R+O))??w,P=N<7.4&&V(N)<w+1.4,z=P?Math.max(1.48,N+.52):1.76,J=1-.46*o(v,C*(R+1.24)),Z=V(12)-w,nt=Math.min(1.96,.78+.34*Math.max(0,Z));c.set(C*v,z);let H={pt:U,dist:N,approach:P,light:J,top:nt,bank:Z};if(E){let O=E,k=H;if(!(O.approach||k.approach)&&d.some(Y=>(Y.x-B)*Q+(Y.z-b)*L>0&&(Y.x-B)**2+(Y.z-b)**2<Y.radius*Y.radius)&&Math.min(O.dist,k.dist)>2.5&&(Math.max(O.bank,k.bank)>.12||Math.floor((v+C*4)/2)%12<9)){x||I(O),x=k;let Y=(ot,mt,Qt,bt,xt,It,Xt)=>h([O.pt(ot,mt(O)),k.pt(ot,mt(k)),k.pt(Qt,bt(k)),O.pt(Qt,bt(O))],It,xt,Xt),it=ot=>ot.top,ut=ot=>ot.top+.092;Y(1.68,()=>-.43,1.68,it,m,g,[.16,.16,k.light*.84,O.light*.84]),Y(1.68-.042,it,1.68-.042,ut,p,11839642,[.53,.53,.8,.8]),Y(1.68-.042,ut,2.06,ut,p,15655633,[O.light,k.light,k.light,O.light]),Y(2.06,ut,2.06,()=>-1.4,m,9076334,[.85,.85,.28,.28])}else M()}E=H}M()}}return{threshold:l,shopClear:A,build:u,width:(f,h)=>c.get(h*f)??(n(f)&&f>960?1.76:void 0)}}function og(i,t,e,n){if(i?.signal===void 0||i.line[0]!==t||e!==-i.side)return 0;let s=n-i.signal;return s>=0&&s<.96?Math.sin(s*Math.PI/.48)**2:0}var ag={near:{Type:Uint16Array,stride:49,size:651*2403},terrain:{Type:Int16Array,stride:1280,size:1280*640},relief:{Type:Uint8Array,stride:2048,size:2048*1024}};function SM(i,t){let{Type:e,stride:n,size:s}=ag[i],r=new e(t);if(r.length!==s)throw Error("Incomplete survey "+i);for(let o=1;o<n;o++)r[o]+=r[o-1];r[n]+=r[n-1]+r[0];for(let o=n+1;o<r.length;o++)r[o]+=r[o-1]+r[o-n]-r[o-n-1];return t}async function jl(i){if(typeof DecompressionStream=="function")try{return SM(i,await vo(i+".pack"))}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=ag[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function cg(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,l,A,c,u=1,f){e.fill(1/0),n.fill(-1);for(let h=0;h<o.length;h++){let d=o[h];if(d===a)continue;let m=s[d.id],p=u*(d.s-a.s);if(d!==l&&p>=t+m*.65)continue;let g=d.x-a.x-A*.45,C=d===l?-1/0:p+(f?f.body[d.id]:g*g*(c<1?1.3:.56))-m*.85,E=i-1;if(!(C>=e[E])){for(;E>0&&C<e[E-1];)e[E]=e[E-1],n[E]=n[E-1],E--;e[E]=C,n[E]=d.id}}s.fill(0),s[a.id]=1;for(let h=0;h<i&&n[h]>=0;h++)s[n[h]]=1;return s}}function lg(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,l){if(o<=0)return 1/0;let A=Math.abs(s),c=Math.abs(r);if(A>=o+a||c>=o+l)return 1/0;let u=Math.max(0,(A+a-o)/(2*a)),f=Math.max(0,(c+l-o)/(2*l));return 1.35*(A/o)**2+6*(u+f)}function n(s,r,o,a){let l=o.elements,A=a.elements,c=l[0]*r.x+l[4]*r.y+l[8]*r.z+l[12],u=l[1]*r.x+l[5]*r.y+l[9]*r.z+l[13],f=l[3]*r.x+l[7]*r.y+l[11]*r.z+l[15];i[s]=e(c+.34*l[4],u+.34*l[5],f+.34*l[7],.32*A[0],.54*A[5]),t[s]=e(c-.32*l[4],u-.32*l[5],f-.32*l[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function Ag(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),l=t.get(o*1e3+a);if(l===void 0)return null;let A=(s-192*o)/(4*n),c=(r-192*a)/(4*n),u=l+n*(Math.floor(A)+49*Math.floor(c)),f=A%1,h=c%1;return((1-Math.max(f,h))*i[u]+Math.min(f,h)*i[u+50*n]+Math.max(0,f-h)*i[u+n]+Math.max(0,h-f)*i[u+49*n])/20}}function hg(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(l,A,c,u){let f=i.length/3,h=Math.min(l.y-.18,c-1.5);r=Math.max(r,l.y-c),i.push(l.x,l.y,l.z,l.x,h,l.z);let d=l.x/9,m=l.z/9;t.push(d,m,d,m),e.push(u[0],0,u[2],u[0],0,u[2]),s.push(1,1,1,.57,.57,.57),A||n.push(f-2,f-1,f,f,f-1,f+1)}function a(l,A){if(r<.03)return;let c=new Ft;for(let[f,h,d]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])c.setAttribute(f,new pt(h,d));c.setIndex(n);let u=new qt(c,A);u.receiveShadow=!0,l.add(u)}return{add:o,finish:a}}async function $l(i,t,e,n,s){async function r(o,a={}){let l=await fetch(o,{signal:e});if(!l.ok)throw Error("Photo "+o+" returned "+l.status);let A=await l.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}function Fa(i){i.dispose(),i.image.close()}function tA(i,t,e,n,s,r){let o={},a=Array.from({length:n},(c,u)=>({id:-1,request:null,map:o[e+"Map"+u]={value:i},rect:o[e+"Rect"+u]={value:new F}}));async function l(c,u,f,h,d){if(c.request?.abort(),c.request=null,c.map.value!==i&&Fa(c.map.value),c.map.value=i,c.rect.value.set(0,0,0),c.id=u,u<0)return;let m=c.request=new AbortController;try{let p=await $l(f,t,m.signal,s,r);if(c.request!==m){p.close();return}let g=new We(p);g.flipY=!1,g.colorSpace=ge,g.anisotropy=t?1:4,g.needsUpdate=!0,c.map.value=g,c.rect.value.set(h,d,0)}catch(p){m.signal.aborted||console.warn("Using regional imagery for "+f,p)}finally{c.request===m&&(c.request=null)}}function A(c,u){let f=c.rect.value;c.map.value!==i&&f.z<1&&(f.z=Math.min(1,f.z+u))}return{uniforms:o,slots:a,replace:l,fade:A}}var ug=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var wM=new Set(ug),Si=768;function fg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=tA(i,t,"valley",4,Si,Si);return{uniforms:e,update(o,a,l){let A=Math.floor(o/Si-.5),c=Math.floor(a/Si-.5);for(let u=A;u<A+2;u++)for(let f=c;f<c+2;f++){let h=n[(u&1)+2*(f&1)],d=u*1e3+f;if(r(h,l*2.5),h.id===d)continue;let m=Math.max(0,Math.abs(o-(u+.5)*Si)-Si/2),p=Math.max(0,Math.abs(a-(f+.5)*Si)-Si/2),C=m*m+p*p<=365*365&&wM.has(d)?d:h.id>=0&&Math.abs(Math.floor(h.id/1e3)-u)<=2&&Math.abs(h.id%1e3-f)<=2?h.id:-1;C!==h.id&&s(h,C,"valley/"+u+"-"+f+".jpg",u*Si,f*Si)}}}}var eA=`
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
}`;function dg(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let l=[],A=[],c=[],u=[],f=new F,h=r?6:12;for(let p=o;p<=a;p+=r?2:1){let g=e(p),C=n(p),x=1.1+nn.smoothstep(p,512,578)*(1-nn.smoothstep(p,757,816))*(9+1.5*Math.sin(p*.142)+.6*Math.cos(p*.61));for(let _=0;_<=h;_++){let y=_/h,I=-.76+x*y,M=p+.55*I,v=.38*Math.sin(M*1.18)+.6*Math.sin(M*.42)+.13*Math.cos(p*6.72+I*3),B=C+1.82+y*y*3.6+v*(.6+y*.3)+.21*Math.sin(p*.07);f.set(B,I,0).applyMatrix4(g);let b=l.length/3;l.push(f.x,f.y,f.z),c.push((p+.26*I)/6.7,I/6);let w=(.84+.24*Math.sin(M*1.18))*(.44+.56*nn.smoothstep(I,-.45,1.1));if(u.push(w*.37,w*(.64+y*.22),w*(1.19-.34*y)),p>o&&_){let R=b-h-1;A.push(R-1,R,b,b,b-1,R-1)}}}let d=new Ft;for(let[p,g,C]of[["position",l,3],["uv",c,2],["color",u,3]])d.setAttribute(p,new pt(g,C));d.setIndex(A),d.computeVertexNormals(),s.cutting??=new Re({map:s.stone.map,side:ne,vertexColors:!0,flatShading:!0});let m=new qt(d,s.cutting);m.receiveShadow=!0,m.castShadow=!r,i.add(m)}var bM=Math.PI,pg=bM*2,Rs=i=>Math.min(1,Math.max(0,i));function TM(i,t,e){let n=.04+.22*e,s=t>1e-6?Math.sin(t)/t:1;return-Math.cos(2*(i-n)+t)*s}function RM(i){let t=(i.watts??310)/(Math.max(50,i.rpm??80)*(pg/60));return Rs((t-30)/50)}function gg(i,t,e,n,s,r=0,o=0){let a=i.gridOrigin==null?2:Math.max(0,i.s-i.gridOrigin),l=Rs((a-.075)/(.78+i.id%6*.048)),A=1-l*l*(3-2*l),c=i.support??(i.id%3===1?-1:1),u=A*A,f=i.phase,h=(i.stand||0)*(1-e),d=h*h*(3-2*h),m=4*d*(1-d),p=d-.085*m,g=(i.drive??1)*(1-.72*e),C=g*Rs((i.watts??310)/430),E=i.barLoad??RM(i),x=.62+.38*E,_=Math.sin(f-.14),y=d?Math.sin(f-.14-.12*d*_*_):_,I=y*(1+.18*d*E*(1-y*y)),M=-TM(f,0,d),v=Rs((10-i.v)*.2),B=i.id?(i.id*37%23-11)/11:0,b=d*g,w=b*(i.posture||0)*(1-A),R=-.092*c*u-(.012*C+((.083+.012*B)*b+.018*w)*x)*I,Q=.075*c*u+(.54+.3*d)*R-.004*g*Math.sin(f+.21),L=-.52*R-(.013*C+.042*b)*Math.cos(f-.17),U=-(.018*C+.065*b)*Math.sin(f+.18),N=-.06,V=-Math.sin(U)*Math.cos(L),P=Math.sin(L),z=.088*Math.cos(U)*Math.cos(L),J=.088*(P*Math.cos(N)-V*Math.sin(N)),Z=.088*(P*Math.sin(N)+V*Math.cos(N)),nt=Rs((Math.abs(t-.4)-.1)/.3),H=nt*nt*(3-2*nt)*(i.brakeLoad||0)*(1-d)*(1-A)*(1-e)*(1-Math.abs(r))*(1-(i.tops||0))*(1-.65*Math.abs(o)),O=H*(.052+.12*t*t),k=.046*(1-u)+d*(.05-.011*M)+.006*m-.066*u+.037*4*A*(1-A),j=p*(.121+.012*v)+.158*A-.013*H,Y=Math.sin(s*(2.8+.01*(i.id%17))+i.id)*.006,it=-.976+O+.114*(i.tops||0)*(1-e)+.23*u-.33*t+d*(.045*v-.055)+g*(.007+.017*d)*M+Y,ut=o*(1-e)*(1-Math.abs(r))*(1-d),ot=-R*1.27-ut*(.22+i.id%5*.018),mt=-R*.8-ut*(.64+i.id%7*.024),Qt=ut*(1-g)*(.48+i.id%6*.04),bt=.21*r+g*(.017+(.055*d+.021*w)*x)*Math.sin(f+.38),xt=1.063+k,It=.166-j,Xt=n*1.06,Pt=Math.cos(ot),Ie=Math.sin(ot),le=Math.cos(it),xe=Math.sin(it),me=.47*Xt,Ee=Q-Ie*le*me,W=xt+Pt*le*me,he=It+xe*me,Vt=Math.cos(bt),Yt=-Math.sin(bt),At=Ee+(.24-.19*d)*R+.062*ut;return{rock:R,rise:O,ankleDrive:d+(1-d)*g,tension:g*(1-A)*Rs((i.watts??0)/(Math.max(50,i.rpm??80)*(55*pg/60))),heelRise:.125+.16*d+.025*B+.02*w,free:A,support:c,travel:a,hipX:z,hipY:J,hipZ:Z,hipRoll:L,hipYaw:U,hipPitch:N,sway:Q,lift:k,shift:j,pitch:it,roll:ot,twist:bt,y:xt,z:It,torso:Xt,sx:Ee,sy:W,sz:he,headX:At,headRoll:mt,kneeOpen:Qt,rightX:Pt*Vt+Ie*xe*Yt,rightY:Ie*Vt-Pt*xe*Yt,rightZ:le*Yt}}function yu(i,t){let e=Rs(2*t-(i>0?1:0));return e*e*(3-2*e)}function mg(i,t,e){if(e<0){let s=yu(t,-e);return i.x=t*(.208-.091*s),i.y=.958-.011*s+.043*Math.sin(Math.PI*s),i.z=-.579+.051*s,i}let n=Rs(e*2-(t>0?1:0));return n=n*n*(3-2*n),i.x=t*(.208+.034*Math.sin(Math.PI*n)),i.y=.958-.117*n,i.z=-.579-.033*n-.014*Math.sin(Math.PI*n),i}var nA=[2,.024,.512,.091,.571];function Ig(i,t,e,n,s,r,o,a,l){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let c=(e+n)/2,u=Math.min(1.45,A*.22),f=s+r*1.075,h=f-u*.31,d=h-.17;for(let C of[-.5,0,.5]){let E=c+C*A;if(!l(t(E,d),t(E,d,u)))return!1}let m=2*Math.round(A/.88)+1,p=[2314059,9318443,3231344][a],g=16775390;for(let C=0;C<m;C++){let E=c+A*(C/m-.5),x=c+A*((C+1)/m-.5),_=C%2?g:p,y=t(E,h,u),I=t(x,h,u);i([y,I,t(x,f,.025),t(E,f,.025)],nA,[.92,1,.67,.61],_);let M=t(E,d+.032,u),v=t(x,d+.032,u);i([M,v,I,y],nA,[.77,.74,.62,.64],_),o||i([v,M,t((E+x)/2,d,u)],nA,[.74,.77,.82],_)}for(let C of[c-A/2,c+A/2])i([t(C,h,.02),t(C,h,u),t(C,f,.02)],nA,[.34,.58,.68],p);return!0}var Do=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],hr=2226.6;function Cg(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=hr-6.3,a=hr-13.7;for(let l=0;l<Do.length;l++){let p=function(g,C,E,x,_,y=0,I=r,M=null){i([m(C,E,y),m(g,E,y),m(g,x,y),m(C,x,y)],I,M,_)},[A,c]=Do[l],[u,f]=Do[(l+1)%Do.length],h=Math.hypot(u-A,f-c),d=Math.ceil(h/2.5),m=(g,C,E)=>[A+(u-A)*g+(f-c)*E/h,C,c+(f-c)*g-(u-A)*E/h];for(let g=0;g<d;g++){let C=g/d,E=(g+1)/d;p(C,E,e,o,11577242,0,s,[.29,.29,.75,.75]),p(C,E,o,hr,7830913,0,r,[.82,.82,.55,.55]),p(C,E,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),p(C,C+.135/h,o,hr,3553603,.12),n||(p(C,E,o+2.8,o+2.92,2436409,.1),p(C,E,o+4.16,o+4.34,2698806,.1),p(C,E,o+.2,o+.48,10367537,.1))}if(p(0,1,hr-.42,hr,2369077,.19),l===0||l===6)for(let g of[.12,.57])p(g,g+.28,a-.8,o-.46,3487283,.08),p(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[l,A,c,u]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([l,A,c].map(f=>[Do[f][0],hr,Do[f][1]]),u,[0,0,4,3])}function Bg(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,l=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),A=Math.round((217+l)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([A,A,A,255],4*(256*n+s))}let e=new Fe(t,256,256);return e.wrapS=e.wrapT=ze,e.generateMipmaps=!0,e.minFilter=Ue,e.magFilter=ae,e.needsUpdate=!0,new Re({map:e,vertexColors:!0,side:ne})}var Mu=[3,.012,.03,.165,.94],vu=[3,.012,.21,.158,.42],xg=[3,.38,.63,.62,.91],_g=[0,1,2,4,5,6,7,8],Eg=[16182754,14273977,14738394,16179659,13818590],yg=[4671825,3422530,5461603,4212304,6642773,9916473];function Mg(){let i=[],t=[],e=[],n=[],s=new _t,r,o,a,l;function A(f,h,d){r=f,o=h,a=Math.cos(d),l=Math.sin(d)}function c(f,h,d,m){let p=i.length/3;s.set(h);let[g,C,E,x]=d;for(let _=0;_<f.length;_++){let[y,I,M]=f[_];i.push(r+a*y+l*M,I,o+a*M-l*y);let v=m?.[_]??1;t.push(s.r*v,s.g*v,s.b*v),e.push(f.length===3&&_===2?(g+E)*.5:_===1||_===2?E:g,_<2?C:x)}n.push(p,p+1,p+2),f.length===4&&n.push(p,p+2,p+3)}function u(f,h){if(!n.length)return;let d=new Ft;for(let[p,g,C]of[["position",i,3],["uv",e,2],["color",t,3]])d.setAttribute(p,new pt(g,C));d.setIndex(n),d.computeVertexNormals();let m=new qt(d,h);m.castShadow=m.receiveShadow=!0,f.add(m)}return{origin:A,face:c,add:u}}function vg([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*Sg(i,t,e,n,s,r,o,a,l){if(!t?.length&&!a)return;let A=Mg(),c=Mg(),u=0;for(let[f,h,d,m,p,g,C,E]of t??[]){let Z=function(nt,H,O,k,j,Y){for(let it=0;it<4;it++){let ut=(ot,mt)=>[nt+O*[1,1,-1,-1][ot%4],mt,H+O*[1,-1,-1,1][ot%4]];if(z([ut(it,k),ut(it+1,k),ut(it+1,j),ut(it,j)],Mu,null,Y?y:11373429),Y){let ot=ut(it,j),mt=ut(it+1,j);c.face([ot,mt,[nt,j+O*2.75,H]],4212308,[0,0,1,2])}}Y||c.face([[nt-O,j,H+O],[nt+O,j,H+O],[nt+O,j,H-O],[nt-O,j,H-O]],3157289,[0,0,.25,.25])};++u%3===0&&(yield i);let x=e(),_=e(),y=Eg[Math.floor(x*Eg.length)],I=yg[Math.floor(_*yg.length)],M=Math.cos(C),v=Math.sin(C),B=(nt,H)=>n(h+nt*M+H*v,d-nt*v+H*M)??s(f),b=p/2,w=g/2,R=[B(-b,-w),B(b,-w),B(b,w),B(-b,w)],Q=B(0,0)-.14,L=Math.min(Q-10,...R)-2.8,U=Q+m,N=E?.86:Math.min(.53+.34*x,5.5/w),V=U+w*N,P=E?3:m<4.7?x<.6?3:7:_g[Math.floor(_*73+x*51)%_g.length];A.origin(h,d,C),c.origin(h,d,C);let z=(nt,H,O,k=y)=>A.face(nt,k,vg(H),O);if(f===64860&&Math.abs(h-26526.97)<.1){Cg(z,c,L,o);continue}for(let nt=0;nt<4;nt++){let H=nt%2?g:p,O=(it,ut,ot=0)=>{switch(nt){case 0:return[it,ut,w+ot];case 1:return[b+ot,ut,-it];case 2:return[-it,ut,-w-ot];default:return[-b-ot,ut,it]}},k=(it,ut,ot,mt,Qt,bt,xt,It)=>z([O(it,ot,It),O(ut,ot,It),O(ut,mt,It),O(it,mt,It)],Qt,bt,xt),j=Math.max(1,Math.round(H/9.5)),Y=H/j;for(let it=0;it<j;it++){let ut=-H/2+it*Y,ot=ut+Y,[mt,,Qt]=O((ut+ot)*.5,0),bt=Math.min(Q,Math.max(Q-8,B(mt,Qt)-.18)),xt=a&&!E?a.threshold(f,h+mt*M+Qt*v,d-mt*v+Qt*M,bt,U):bt,It=U-xt,Xt=Math.max(1,Math.min(7,Math.round(It/3.05))),Pt=E?3:it===0||P===5?P:(P+it*2)%9,le=(nt+it)%2?.987:.013,xe=1-le,me=At=>{let[oe,,Nt]=O(At,0);return B(oe,Nt)},Ee=me(ut),W=me(ot),he=B(mt,Qt),Vt=xt-Math.min(Ee,he,W),Yt=Vt>.38?Math.max(L,xt-Vt-.65):xt;if(Yt>L+.001&&k(ut,ot,L,Yt,Mu,[.19,.19,.48,.48],11246477),Vt>.38){let At=Math.ceil((xt-Yt)/(o?2.6:1.6)),oe=Math.ceil(Y/(o?3.8:2.6)),Nt=(Tt,D)=>.38+.49*nn.smoothstep(Tt-D,-.05,.84);for(let Tt=0;Tt<oe;Tt++){let D=ut+Y*Tt/oe,S=ut+Y*(Tt+1)/oe,q=me(D),lt=me(S);for(let at=0;at<At;at++){let ct=Yt+(xt-Yt)*at/At,ht=Yt+(xt-Yt)*(at+1)/At,st=.05+.105*((at+Tt)%3);k(D,S,ct,ht,[3,.012,st,.232,st+.16],[Nt(ct,q),Nt(ct,lt),Nt(ht,lt),Nt(ht,q)],14602947)}}!o&&Vt>.83&&k(ut,ot,xt-.14,xt,[3,.204,.57,.82,.6],null,12104358,.034)}if(E){k(ut,ot,xt,U,Mu,[.57,.57,.83,.83]);let At=(ut+ot)/2;k(At-.72,At+.72,xt+It*.28,U-1.12,xg,null,7563106,.045)}else{let At=Xt===1?U:xt+It*2/Xt,oe=It/Xt,Nt=Math.max(Ee,he,W)-xt,Tt=Nt>.78?Math.min(Xt,Math.ceil((Nt-.65)/oe)):0;if(Tt){let D=xt+Tt*oe,S=Math.ceil(Y/(o?4.6:3.8));for(let q=0;q<S;q++){let lt=ut+q*Y/S,at=ut+(q+1)*Y/S,ct=me(lt),ht=me(at),st=(et,gt)=>.32+.56*nn.smoothstep(et-gt,-.08,.95);for(let et=0;et<Tt;et++){let gt=xt+et*oe,Rt=gt+oe,G=.02+.052*((q+et)%3);k(lt,at,gt,Rt,[3,.012,G,.235,G+.335],[st(gt,ct),st(gt,ht),st(Rt,ht),st(Rt,ct)],14602947)}}Tt<Xt&&!o&&k(ut,ot,D-.115,D,[3,.2,.57,.82,.6],null,12104358,.032)}else{let D=!1;Pt===8&&Xt>=2&&a?.shopClear&&(D=Ig(z,O,ut,ot,xt,oe,o,Math.floor(x*3),([q,lt,at],[ct,,ht])=>a.shopClear(f,h+q*M+at*v,d-q*v+at*M,h+ct*M+ht*v,d-ct*v+ht*M,lt)));let S=Xt>2?1:.76;if(D){let q=xt+1.075*oe,lt=.012+.976*1.075/2;k(ut,ot,xt,q,[Pt,le,.012,xe,lt],[.62,.62,.38,.38]),k(ut,ot,q,At,[Pt,le,lt,xe,.988],[.89,.89,S,S])}else k(ut,ot,xt,At,[Pt,le,.012,xe,Xt===1?.485:.988],[.63,.63,S,S])}for(let D=Tt||2;D<Xt;D++)k(ut,ot,xt+It*D/Xt,xt+It*(D+1)/Xt,[Pt,le,.52,xe,.987],[1,1,.78,.78])}}nt%2&&(z([O(-w,U),O(w,U),O(0,V)],[0,.17,.51,.74,.596],[.71,.71,.52],P===4?14661797:P===1||P===3?11643553:y),V-U>1.65&&!o&&(k(-.51,.51,U+.12,U+1.24,vu,null,4602164,.035),k(-.43,.43,U+.18,U+1.17,xg,null,11840163,.05))),!o&&!(nt%2)&&k(-b,b,U-.16,U,vu,null,4864304,.045)}let J=.31;for(let nt of[-1,1]){let H=-nt*(b+J),O=-H,k=nt*(w+J),j=U-N*J,Y=(p+J*2)/3.2,it=Math.hypot(w+J,V-j)/3.2;c.face([[H,j,k],[O,j,k],[O,V,0],[H,V,0]],I,[0,0,Y,it]),z([[H,j-.16,k],[O,j-.16,k],[O,j,k],[H,j,k]],vu,null,4667698)}E&&t.some(([,nt,H,,O,k,,j])=>j&&O*k>p*g&&Math.hypot(nt-h,H-d)<26)||(E?Z(b*.54,0,Math.min(.4*b,.65*w,2.4),Q,V+3.2,!0):m>4.3&&Z(p*(x-.5)*.74,.15*w,.32,U-.15,V+.45+_,!1))}a&&(yield i,A.origin(0,0,0),a.build(l,(f,h,d,m)=>A.face(f,h,vg(d),m))),yield i,A.add(i,r.wall),c.add(i,r.slate)}function wg(i,t,e,n,s,r,o,a){let l=[],A=[],c=[],u=[],f=new F,h=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let p of[-1,1]){let g=!1;for(let C=t;C<=t+160;C+=2){let E=s(C);if(!g&&!E)continue;let x=e(C),_=n(C),y=1-.57*o(C,p*(_+.7)),I=a?.width(C,p)??1.35;h[6][0]=I,h[6][2]=I>1.76?.43:.52,h[7][0]=I+.01;for(let M=0;M<h.length;M++){let[v,B,b]=h[M],w=l.length/3;if(f.set(p*(_+v),B,0).applyMatrix4(x),l.push(f.x,f.y,f.z),A.push(b*.72*y,b*.69*y,b*.63*y),c.push(v,C/2),g&&M){let R=w-h.length;u.push(R-1,w-1,w,R-1,w,R)}}g=E}}if(!u.length)return;let d=new Ft;d.setAttribute("position",new pt(l,3)),d.setAttribute("color",new pt(A,3)),d.setAttribute("uv",new pt(c,2)),d.setIndex(u),d.computeVertexNormals();let m=new qt(d,r);m.receiveShadow=!0,i.add(m)}function bg(i){let t=new Re({side:ne,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var Bu=new Map;function Tg(i,t){Bu.has(t)||Bu.set(t,new lr(t));let e=Bu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return mu(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let l=r[a]*2;o[a]=s[l]+s[l+1]*t}return o}}var iA=`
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
}`,Su=new Map;function Rg(i,t){let e=i*100+t;if(Su.has(e))return Su.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,l=a+t/2*(i+1),A=[];for(let c=0;c<t;c+=o===0?1:t)A.push(a+c*i);for(let c=0;c<t;c+=r+t===i-1?1:t)A.push(a+t*i+c);for(let c=t;c>0;c-=o+t===i-1?1:t)A.push(a+c*i+t);for(let c=t;c>0;c-=r===0?1:t)A.push(a+c);for(let c=0;c<A.length;c++)n.push(l,A[c],A[(c+1)%A.length])}let s=new fs(n,1);return Su.set(e,s),s}var Dg=()=>wu("woodlight",1,Ve),Qg=()=>wu("crags",1,Ve),Fg=()=>wu("pasture",2,An);async function wu(i,t,e){let n=[];try{let l=await fetch(i+".mip"),A=new Uint8Array(await l.arrayBuffer());if(!l.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let c=0;for(let u=512;u>=1;u/=2){let f=c+u*u*t;n.push({data:A.subarray(c,f),width:u,height:u}),c=f}}catch(l){console.warn("Using neutral lighting for "+i,l),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Fe(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ze,a.magFilter=ae,a.minFilter=Ue,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Lg(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let l=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let c=A*o/128,u=Math.floor(c),f=n(c-u),h=u*o,d=(u+1)%o*o;for(let m=0;m<128;m++){let p=m*o/128,g=Math.floor(p),C=(g+1)%o,E=n(p-g),x=l[h+g]*(1-E)+l[h+C]*E,_=l[d+g]*(1-E)+l[d+C]*E;t[A*128+m]+=a*(x*(1-f)+_*f)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Fe(new Uint8Array(s.buffer),128,128,Ve);return r.wrapS=r.wrapT=ze,r.minFilter=r.magFilter=ae,r.needsUpdate=!0,r}function Ng(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],l=[];for(let m of[0,1,5,8,11,13,14])for(let p=0;p<=r;p++){let g=m*s+p*(s-1)/r,C=o.length/3;o.push(...n.attributes.position.array.subarray(3*g,3*g+3)),a.push(...n.attributes.uv.array.subarray(2*g,2*g+2)),p&&m&&l.push(C-r-2,C-r-1,C-1,C-1,C-r-1,C)}let A=i.bunchJersey=new Ft;A.setAttribute("position",new pt(o,3)),A.setAttribute("uv",new pt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(l),A.computeVertexNormals();let c=t.bunchJersey=new Re({map:t.jersey.map});c.onBeforeCompile=t.jersey.onBeforeCompile,c.customProgramCacheKey=t.jersey.customProgramCacheKey;let u=new Re({vertexColors:!0});u.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let f=1645353,h=15527144;function d(m,p,g=e?5:6){let C=[],E=[],x=[];for(let[y,I,M]of p){let v=new _t(M);for(let B=0;B<g;B++){let b=B*2*Math.PI/g,w=C.length/3,R=B===g-1?w-B:w+1;C.push(Math.sin(b)*I,y-.5,Math.cos(b)*I),E.push(v.r,v.g,v.b),w>=g&&x.push(w-g,R-g,w,w,R-g,R)}}let _=i[m]=new Ft;_.setAttribute("position",new pt(C,3)),_.setAttribute("color",new pt(E,3)),_.setIndex(x),_.computeVertexNormals(),t[m]=u}d("bunchThigh",[[-.14,.013,f],[-.04,.085,f],[.14,.1,f],[.64,.081,f],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),d("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,h],[.94,.033,h],[1.08,.036,h]]),d("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,f],[1.1,.044,f]],4),i.bunchSleeve=new cn(.052,.075,1,6,1,!0)}var Ug=[7300,7900,9e3,9700,9800,10500,10400,10600];function Pg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=tA(i,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let l=Math.floor((o+14.03-26400)/4e3);for(let A=l;A<=l+1;A++){let c=n[A&1],u=A>=0&&A<Ug.length?A:-1;c.id!==u&&s(c,u,"ridges/"+u+".jpg",22400+4e3*u,Ug[u]),r(c,a*2)}}}}var sA=`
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
}`;function bu(){let i=[],t,e;function n(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of i)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:i,update:n}}function Og(i,t,e,n){let s=bu(),r=bu(),o=bu(),a=[],l=[];for(let A of i.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?l.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,c,u,f,h)=>{let d=t-A,m=d<(n?95:210)&&-d<(c?320:170),p=d<29;s.update(m,p),r.update(d<(n?88:155)&&-d<(c?320:176)),o.update(d<(n?175:320)&&!(u&&t<960&&A<960),d<52&&-d<212),i.updatePlants?.(A,c);for(let g of l)g.updateCrowd(A);for(let g of a)g.visible=m,m&&g.selectRocks(f,p?h:null)}}function Gg(i,t){let e,n,s,r=0,o=0,a=0,l=0,A=0;function c(f,h,d){let m=Math.min(d,1.45),p=i&&t?Math.sqrt(62e4/(f*h)):m;n=Math.min(m,p),e=Math.min(i?.55:.7,n);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(f*h)));return s=Math.max(e,Math.min(n,i?g:m)),r=A=o=l=0,a=5,s}function u(f){if(!(f>0)||f>.25){l=0;return}if(l=f>=.125?l+1:0,l>=4&&s>e)return r=A=o=l=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,f),++r<15)return;let h=o/r;o=r=0,A=h<.0175?A+1:0;let d=h>.045?Math.sqrt(.03/h):h>.026?.91:A>=6?1.055:1,m=Math.min(n,Math.max(e,s*d));if(m!==s)return A=0,a=3,s=m,s}return{reset:c,sample:u}}var DM=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function kg(i,t,e=DM,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function l(d){let m=i(d);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function A(d){let m=d.iterator.next();d.value=m.value,d.done=m.done}function c(){a||s<0||!e||r?.done||(a=!0,e(u,{timeout:65}))}function u(d){if(a=!1,s<0)return;let m=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(m>=.25||n()-o>=65){let p=n()+Math.min(2,m);for(r??=l(s);!r.done&&(A(r),!(n()>=p)););o=n()}c()}function f(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=n(),c())}function h(d){let m=d===s&&r?r:l(d);for(d===s&&(s=-1,r=null);!m.done;)A(m);return m.value}return{prepare:f,take:h}}async function zg(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),_o("granite",e)]);s.colorSpace=ge,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ze,t.stone=new Re({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=Je,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let l=r[o++],A=r[o++];if(a>=3===e||a===4){let c=new Ft,u=new Hs(new Float32Array(n,o*4,l*8),8);c.setAttribute("position",new Nn(u,3,0)),c.setAttribute("normal",new Nn(u,3,3)),c.setAttribute("uv",new Nn(u,2,6)),c.setIndex(new Ht(new Uint16Array(new Uint32Array(n,(o+l*8)*4,A)),1)),a===4&&!e?(i.scree=c,t.scree=t.stone):i["scan"+a%3]=c,t["scan"+a%3]=t.stone}o+=l*8+A}}function Hg(i,t=!1){i.anisotropy=1;let e=new je({map:i,vertexColors:!0,side:ne,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=Je,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=qn,n.uniforms.grassWind=Xi,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function Vg(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],l=[],A=[],c=[],u=new F;function f(m,p,g,C,E,x,_,y){let I=t?5:10,M=.65+.25*Math.sin(.185*p+g)+.1*Math.sin(.047*p),v=_?Math.round(M*(t?5:11)):0,B=y&&x>.14?Math.round(M*(t?8:21)):0,b=9+5*(1+Math.sin(.17*p+g)),w;for(let R=0;R<I+v+B;R++){let Q=R>=I+v;R===I+v&&(w=n,n=Math.imul(p+g,7585053));let L=R>=I,U=s()*2-1,N=Q?b+s()*7:L?3.12+s()*s()*5.8:R===0?.12+.18*s():.42+s()*s()*2.3,V=N>.63&&(E>=2||L&&s()<.22),P=Q?s()<.75?0:1:R===0?0:s()<.36?1:s()<.13?s()<.6?4:5:V?[2,3,6,7][Math.floor(s()*4)]:0,z=.5+.5*Math.sin(.41*p+1.7*g+.93*N);(P===4||P===5)&&z<.57&&(P=0);let J=(L?1:(.66+.34*z)*Math.min(1,.56+.48*N))*(P===4?.74:1)*(.41+s()*.58)*(R===0?.48:V?1.65:1)*(.52+M)*(Q?.64:1),Z=Math.min(1.34*J,.2+1.78*N),nt=-.05-.055*Math.max(0,N-.36)**2-J*.1,H=s()*1.88-.94,O=Math.cos(H)*Z*.5,k=Math.sin(H)*Z*.5,j,Y;if(L&&(u.set(g*(C+N)-O,0,U-k).applyMatrix4(m),Q&&!y(u.x,u.z,Z)||(j=_(u.x,u.z),u.set(g*(C+N)+O,0,U+k).applyMatrix4(m),Y=_(u.x,u.z),j==null||Y==null||Math.abs(j-Y)>J*.85)))continue;let it=P%4*.25,ut=P<4?.5:0,ot=(1.35+s()*.79)*(E>=2?.9:1.14)*(P===1?.53:P===4?.38:P===5?.76:1),mt=g*(C+N),Qt=e&&!L?e(p-U+k,mt-O):0,bt=e&&!L?e(p-U-k,mt+O):0,xt=r.length/3;L||c.push(xt*3,g,p);for(let It=0;It<4;It++){let Xt=It%2?1:-1,Pt=It>=2?1:0;u.set(g*(C+N)+Xt*O,nt+Pt*J,U+Xt*k).applyMatrix4(m),L&&(u.y=(Xt<0?j:Y)+(Pt-.19)*J),r.push(u.x,u.y,u.z);let Ie=Xt<0?Qt:bt,le=ot*(Pt?1.24:.46)*(t?1.22:1);o.push(le*(x>.2?1.1:1)*(1-.58*Ie),le*(1-.49*Ie),le*.96*(1-.32*Ie)),a.push(it+(Xt>0?.247:.003),ut+(Pt?.493:.007))}l.push(xt,xt+1,xt+2,xt+2,xt+1,xt+3)}w!==void 0&&(n=w)}function h(m,p,g){let C=g&&new Float32Array(g.pos.length/3);for(let E=0;E<c.length;E+=3){if(c[E+1]!==m)continue;let x=c[E],_=c[E+2],y=r[x+7]-r[x+1];if(g){let{pos:I,columns:M,begin:v}=g,B=(r[x]+r[x+3])*.5,b=(r[x+2]+r[x+5])*.5,w=.62+Math.min(1.18,y)*.94,R=(_-v)/2,Q=Math.min(.56,.68*y);for(let L=R-1;L<=R+1;L++)if(!(L<=0||(L+1)*M>=C.length))for(let U=L*M;U<(L+1)*M;U++){let N=I[3*U]-B,V=I[3*U+2]-b,P=1-(N*N+V*V)/(w*w);P>0&&(C[U]=Math.max(C[U],Q*P*P))}}for(let I=x;I<=x+3;I+=3){let M=p(_,r[I],r[I+2]);M!=null&&(r[I+1]=M-.18*y,r[I+7]=M+.82*y)}}if(g)for(let E=0;E<C.length;E++)g.colors[E*3]*=1-C[E],g.colors[E*3+1]*=1-.89*C[E],g.colors[E*3+2]*=1-.77*C[E]}function d(m,p){if(!l.length)return;let g=new Ft;g.setAttribute("position",new pt(r,3)),g.setAttribute("color",new pt(o,3)),g.setAttribute("uv",new pt(a,2)),g.setIndex(l);let C=new qt(g,p);A.push(l.length),m.updatePlants=(E,x=!1)=>{let _=t?40:66,y=Math.max(0,Math.floor((E-i-(x?_:7))/2)),I=Math.min(A.length-1,Math.ceil((E-i+(x?7:_))/2));C.visible=I>y&&A[I]>A[y],C.visible&&g.setDrawRange(A[y],A[I]-A[y])},m.add(C)}return{add:f,finish:d,groundRoots:h,mark:()=>A.push(l.length)}}var Kg=new Se({side:ne,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});Kg.onBeforeCompile=i=>{i.uniforms.weather=Je,i.vertexShader=`varying vec2 panel;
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
  `)};var Tu=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function Yg(){let i=[],t=[],e=[],n=[],s=new F;function r(a,l,A,c,u){for(let f=0;f<Tu.length;f++){let[h,d,m]=Tu[f],p=i.length/3;if(s.set((c+h)*a,d,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(m,m,m),e.push(l,d),u&&f){let g=p-Tu.length;n.push(g-1,g,p,p,p-1,g-1)}}}function o(a){if(!n.length)return;let l=new Ft;for(let[c,u,f]of[["position",i,3],["uv",e,2],["color",t,3]])l.setAttribute(c,new pt(u,f));l.setIndex(n),l.computeVertexNormals();let A=new qt(l,Kg);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var we=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function Zg(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*we(o,0,.32)*(1-we(o,.48,1))*(1-we(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function jg(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(we(n,0,.18),1-we(n,.82,1)),r=Math.min(we(n,.3,.47),1-we(n,.53,.7)),o=Math.min(we(n,0,.16),1-we(n,.2,.37))+Math.min(we(n,.63,.8),1-we(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var La=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function $g(i,t,e,n,s,r,o=0,a=0,l,A=-.09){let c=(Z,nt,H,O)=>n("bidon",16777215,Z,nt,H,1,1,1,O);for(let Z=0;Z<2;Z++)Z<e&&c(...La[Z]);if(!t)return;let{u,drink:f,reach:h,sip:d,slot:m}=t,p=Math.min(we(u,.18,.44),1-we(u,.56,.82)),g=we(u,.54,.72),C=we(p,0,.32),E=!f&&l?Xh(l,m,C):null,[x,_,y,I]=f?La[m]:[.119,1.22,.17,0],M=I+(1.18-I)*p+.71*d,v=.065,B=v*(1-p),b=f?new F(x+.036,_+v*Math.cos(I),y+v*Math.sin(I)):E?new F(E.x+.012,E.y-.018,E.z):new F(x,_,y),w=A+.15*d,R=o+.075*Math.sin(a),Q=-.075*Math.cos(a),L=s+.081+Q*Math.cos(w)+.106*Math.sin(w),U=r-.122+Q*Math.sin(w)-.106*Math.cos(w),N=.012+.012*p,V=.018+.014*p,P=f?new F(R+.036,L-.105*Math.cos(M),U-.105*Math.sin(M)):new F(R+N,L-V-.054*Math.cos(1.42),U-.054*Math.sin(1.42)),z=1-p,J=b.multiplyScalar(z*z*z).addScaledVector(new F(f?.33:.39,f?.86:1.01,f?-.17:.08),3*z*z*p).addScaledVector(new F(.32,1.04,r-.43),3*z*p*p).addScaledVector(P,p**3);if(i.lerp(J,h),i.x+=(f?.095:.14+(2-m)*.024)*4*h*(1-h),f||(i.y-=(2-m)*.021*4*h*(1-h)),f)u<.18||u>.82?c(x,_,y,I):c(i.x-.036,i.y-B*Math.cos(M),i.z-B*Math.sin(M),M);else if(E&&u<.82){let Z=u<.18?E:new F(i.x-N,i.y+V,i.z),nt=1-we(u,.757,.82);Zh(n,Z,p,g,mp(m,C)*nt)}}var QM=new F(0,0,1),Wg=new F,qg=new Me,Jg=new Me,Xg=new un;function tm(i,t,e,n,s,r){return Wg.subVectors(t,i).normalize(),qg.setFromUnitVectors(QM,Wg),Jg.setFromEuler(Xg.set(n,s,r)).slerp(qg,e),Xg.setFromQuaternion(Jg)}var FM=new F,LM=new F;function em(i,t,e,n,s=0,r=0,o=0){let a=FM.subVectors(t,i),l=a.length();a.normalize();let A=we(o,0,.42)*(1-we(t.y,1.13,1.36)),c=LM.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*A,.86-1.35*s-.8*A);c.addScaledVector(a,-c.dot(a)).normalize();let u=.304,f=.315,h=(l*l+u*u-f*f)/(2*Math.max(.01,l));n.copy(i).addScaledVector(a,h).addScaledVector(c,Math.sqrt(Math.max(0,u*u-h*h)))}function nm(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=we(s,-.3,.85)*(1-we(s,2.3,4.25)),a=we(r,0,.38)*(1-we(r,.98,1.72));e=Math.max(e,o*a)}return e}function im(i,t,e,n,s,r,o){let a=new F(n*.135,1.19,.185),l=r<2,A=s?-.046:.052,c=t.clone();c.y+=A;let u=l?La[r]:null,f=u?new F(n*.07,u[1]+A,u[2]-.03):a,h=new F(n*.36,1.01,.012),d=we(e,0,.19),m=we(e,.19,.45),p=we(e,.16,.45),g=we(e,.55,.7),C=we(e,.7,.87),E=we(e,.87,1);if(s){let y=i.clone();i.lerp(a,d).lerp(c,m).lerp(y,we(e,.55,.86))}else{let y=i.clone();i.lerp(c,p).lerp(h,g).lerp(f,C).lerp(y,E)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=A;let _=s?0:(u?.[3]??0)*C;if(!s&&e>=.87){if(!l)return;x.set(u[0],u[1],u[2])}l?o("bidon",16777215,x.x,x.y,x.z,1,1,1,_):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function sm(i){return we(i,.59,.78)*(1-we(i,.87,1))}function rA(){return{pedal:new F,ankle:new F,knee:new F,hip:new F,shoe:null,quad:0,calf:0,pitch:0}}var NM=new F,UM=new F,PM=new F;function om(i,t,e,n,s=0,r=0,o=null,a=rA()){let l=i+(t>0?Math.PI:0),A=Math.cos(l),c=Math.sin(l),u=a.pedal.set(.095*t,.32+.169*A,.03-.169*c),h=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*c+.068*A+.062*c*A,d=-.055+(o?.ankleDrive??1)*(h+.055),m=u;if(o?.support===t&&o.free>0){let{free:Q,travel:L,rock:U}=o,N=4*Q*(1-Q),V=t*(.242+.012*(1-t)),P=(.038-V*Math.sin(U))/Math.cos(U);m=(a.shoe&&a.shoe!==u?a.shoe:new F).set(V,P,-.066+Math.min(L,.21)),m.lerp(u,1-Q),m.x+=t*.052*N,m.y+=.065*N,d+=(-.39-d)*Q}let p=a.ankle.set(m.x,m.y+.063*Math.cos(d)-.065*Math.sin(d),m.z+.063*Math.sin(d)+.065*Math.cos(d)),g=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),C=NM.subVectors(g,p),E=C.length();C.normalize();let x=Math.max(0,-t*r)*Math.max(0,A),_=UM.set(t*(.045+.045*A+x),C.z,-C.y);_.addScaledVector(C,-_.dot(C)).normalize();let y=.449,I=.439,M=(E*E+I*I-y*y)/(2*E),v=Math.sqrt(Math.max(0,I*I-M*M)),B=a.knee.copy(p).addScaledVector(C,M);if(t*(B.x+v*_.x)<.087&&v>1e-6){let Q=PM.set(t,0,0);Q.addScaledVector(C,-Q.dot(C)).normalize();let L=Math.min(1,(.087-t*B.x)/(v*Math.abs(Q.x)));_.addScaledVector(Q,-_.dot(Q)).normalize().multiplyScalar(Math.sqrt(1-L*L)).addScaledVector(Q,L)}B.addScaledVector(_,v);let b=o?.tension??0,w=Math.max(0,.866*c+.5*A),R=Math.max(0,.766*c-.643*A);return a.quad=b*w*w,a.calf=b*R*R,a.shoe=m,a.pitch=d,a}var rm=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function am(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(y=>rm[y]):rm.slice(),e=t.findIndex(([y])=>y===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,r=n*t.length*s,o=new Ft,a=[];for(let y=0;y<s;y++)for(let I=1;I<t.length;I++)for(let M=0;M<n;M++){let v=(y*t.length+I)*n+M,B=M+1===n?v-n+1:v+1;a.push(v-n,v,B,B,B-n,v-n)}o.setIndex(a),o.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(y=>y[4]===2),last:t.findLastIndex(y=>y[4]===2)};let l=["position","normal","color"].map(y=>{let I=new Ht(new Float32Array(r*3),3).setUsage(Ke);return o.setAttribute(y,I),I}),[A,c,u]=l,f=new Se({vertexColors:!0,shininess:15,specular:1513252}),h=new qt(o,f);i||Pl(h,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!0,h.renderOrder=-4;let d=[new _t(2435128),null,null,new _t(15658737)],m=Array.from({length:n},(y,I)=>[Math.sin(2*Math.PI*I/n),Math.cos(2*Math.PI*I/n)]),p=[-1,1].map(y=>{let I=new Float32Array(t.length*n);for(let[M,[v,,,,B]]of t.entries())for(let[b,[w,R]]of m.entries()){let Q=Math.max(0,-y*w),L=Math.max(0,R),U=Math.exp(-(((v-1)/.105)**2)),N=Math.exp(-(((v-1.32)/.21)**2)),V=Math.exp(-(((v-.655)/.052)**2)),P=Math.exp(-(((v-1.56)/.048)**2)),z=B===0&&y*w>.55?1.52:1,J=B===2?.88-.3*U*L-.24*V-.15*P+N*(.29*L-.17*Q)+.14*L*L:1;I[M*n+b]=z*J*(1-.36*Q)*(v<.15?.72:1)*(v>1.93?.76:1)}return I}),g=[-1,1].map(y=>{let I=w=>t.map(([R,Q,L,U])=>m.map(([N,V])=>{let P=y*N,z=Math.max(0,V),J=Math.max(0,-V),Z=(bt,xt)=>Math.exp(-(((R-bt)/xt)**2)),nt=Z(1.36,.166)*Math.max(0,-P),H=Z(1.275,.135)*Math.max(0,P),O=nt+H,k=Z(1.8,.123),j=Z(.69,.184)*Math.max(0,-P),Y=N*(Q+.004*O+.003*j-.004*k*z+.003*Z(1.94-.033*P,.05)),it=U+V*L+z*(.018*O-.005*Z(1.32,.17)+.004*k*z)-J*(.005*j+.004*Z(.99,.064)*J),ut=R>1.06&&R<1.55?Z(1.31-.036*P,.129):0,ot=R>.15&&R<.94?Z(.58-.07*P,.203):0,mt=N*(ut*(.0027*z-.0012*J)+ot*(.0027*J-.001*z)),Qt=ut*z*(.002+.005*O)-ot*J*(.003+.002*j);return new F(Y+w*mt,-.444*R,it+w*Qt)})),M=I(0),v=I(1);function B(w,R,Q){let L=w[Math.min(R+1,w.length-1)][Q].clone().sub(w[Math.max(0,R-1)][Q]),U=w[R][(Q+1)%n].clone().sub(w[R][(Q+n-1)%n]);return L.cross(U).normalize()}let b=new Float32Array(M.length*n*12);for(let w=0;w<M.length;w++)for(let R=0;R<n;R++){let Q=M[w][R],L=B(M,w,R),U=B(v,w,R).sub(L),N=Math.max(0,.142-Math.abs(t[w][0]-1))**2/(4*.142)*(1-nn.smoothstep(Q.z,-.025,.047)),V=w*n+R;b.set([Q.x,Q.z,L.x,L.y,L.z,N,v[w][R].x-Q.x,v[w][R].z-Q.z,U.x,U.y,U.z,p[y>0?1:0][V]],12*V)}return b}),C=t.map(([y])=>nn.smoothstep(y,.56,1.44)),E=0;function x(y,I,M,v,B){let{hip:b,knee:w,ankle:R}=I,Q=Math.atan2(w.z-b.z,b.y-w.y),L=Math.atan2(R.z-w.z,w.y-R.y),U=b.x+R.x-2*w.x,N=b.y+R.y-2*w.y,V=b.z+R.z-2*w.z,P=y.elements,z=g[M>0?1:0],J=0;E||h.position.set(P[12],P[13],P[14]);let Z=P[12]-h.position.x,nt=P[13]-h.position.y,H=P[14]-h.position.z;d[1]=li(B),d[2]=li(v);for(let O=0;O<t.length;O++){let k=t[O][0],j=t[O][4],Y=k<1?b:w,it=k<1?w:R,ut=k<1?k:k-1,ot=Y.x+(it.x-Y.x)*ut,mt=Y.y+(it.y-Y.y)*ut,Qt=Y.z+(it.z-Y.z)*ut,bt=C[O],xt=Q+(L-Q)*bt,It=Math.sin(xt),Xt=Math.cos(xt),Pt=d[j],Ie=k<1?I.quad:I.calf;for(let le=0;le<n;le++,J+=12){let xe=z[J]+Ie*z[J+6],me=z[J+1]+Ie*z[J+7],Ee=z[J+2]+Ie*z[J+8],W=z[J+3]+Ie*z[J+9],he=z[J+4]+Ie*z[J+10],Vt=z[J+5],Yt=ot+xe+Vt*U,At=mt+It*me+Vt*N,oe=Qt+Xt*me+Vt*V,Nt=he*It+W*Xt,Tt=he*Xt-W*It;A.setXYZ(E,P[0]*Yt+P[4]*At+P[8]*oe+Z,P[1]*Yt+P[5]*At+P[9]*oe+nt,P[2]*Yt+P[6]*At+P[10]*oe+H),c.setXYZ(E,P[0]*Ee+P[4]*Nt+P[8]*Tt,P[1]*Ee+P[5]*Nt+P[9]*Tt,P[2]*Ee+P[6]*Nt+P[10]*Tt);let D=z[J+11];u.setXYZ(E++,D*Pt.r,D*Pt.g,D*Pt.b)}}}function _(){o.setDrawRange(0,E/n*(t.length-1)/t.length*n*6);for(let y of l)y.clearUpdateRanges(),y.addUpdateRange(0,E*3),y.needsUpdate=!0}return{mesh:h,add:x,finish:_,reset(){E=0},rivals:s/2-1}}function Zi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let A=0;for(let c=0;c<i.length;++c){let u=i[c],f=0,h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(A,d,c),A+=d}}if(e){let c=0,u=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let d=0;d<h.count;++d)u.push(h.getX(d)+c);c+=i[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=cm(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let h=[];for(let m=0;m<o[c].length;++m)h.push(o[c][m][f]);let d=cm(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(d)}}}return l}function cm(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let c=i[A];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?qe:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Ht(o,e,n),l=0;for(let A=0;A<i.length;++A){let c=i[A];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,h=c.count;f<h;f++)for(let d=0;d<e;d++){let m=c.getComponent(f,d);a.setComponent(f+u,d,m)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var OM=new Float64Array(1),Kb=new Int32Array(OM.buffer);var Ru=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Na=1514277,oA=3290435,GM=16119023,Du=10924734;function Qu(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(d=>Ru[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>Ru[d]):Ru,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,m])=>[-d,m])),o=[],a=[],l=[],A=r.length;for(let[d,m,p,g]of n)for(let[C,[E,x]]of r.entries()){let _=o.length/3;o.push(E*m,p+(g-p)*x,d);let y=x<=.15?Na:x<.2||d>32&&d<117&&x>.85?oA:d>=128?Na:d>=117?Du:GM;if(new _t(y).multiplyScalar(x<.25?.68:1).toArray(a,_*3),_>=A){let I=C===A-1?_-A+1:_+1;l.push(_-A,_,I,I,I-A,_-A)}}for(let d=1;d<A-1;d++){let m=o.length/3-A;l.push(0,d,d+1,m,m+d+1,m+d)}let c=new Ft;c.setIndex(l),c.setAttribute("position",new pt(o,3)),c.setAttribute("color",new pt(a,3)),c.computeVertexNormals();let u=[c];function f(d,m,p,g,C){d.translate(p,g,C),d.deleteAttribute("uv");let E=[],x=new _t(m);for(let _=0;_<d.attributes.position.count;_++)x.toArray(E,_*3);d.setAttribute("color",new pt(E,3)),u.push(d)}if(!t){f(new Mn(44,7,45),oA,0,3,0),f(new Mn(37,6,28),Na,0,8,99);for(let[p,g,C]of[[-34,73,51],[1,91,48]]){let E=new Kn([-1,-.74,0,.74,1].map(x=>new F(x*C,g+2-21*x*x,p)));f(new ai(E,i?4:8,3.4,5),Du,0,0,0);for(let x of[-1,1]){let _=new cn(10,11,7,i?7:12).rotateZ(Math.PI/2);f(_,Na,x*(C-1),g-20,p),i||f(new cn(6,6,1,10).rotateZ(Math.PI/2),Du,x*(C+2.5),g-20,p)}}let d=new qt(c,null),m=new ua;m.ray.direction.set(0,-1,0),d.material={side:Tn};for(let p of[-1,1])if(f(new Mn(6,8,41).rotateX(.41),Na,p*40,52,77),!i)for(let g=0;g<5;g++)for(let C=0;C<2;C++){let E=-92+g*7,x=p*(18+C*9);m.ray.origin.set(x,120,E);let _=m.intersectObject(d,!1)[0],y=new ia(1.6,6);y.applyQuaternion(new Me().setFromUnitVectors(new F(0,0,1),_.face.normal)),f(y,oA,x,_.point.y+.45,E)}}let h=Zi(u);for(let d of u)d.dispose();return h.scale(.001,.001,.001)}var Fu=()=>new Se({vertexColors:!0,shininess:34,specular:2369072});function Lu(i,t){let e=[],n=[],s=[];function l(c,u){let f=e.length/3;for(let[d,[m,p,g,C,E,x]]of c.entries()){let _=x===null?new _t(0):new _t(x);for(let y=0;y<u;y++){let I=2*Math.PI*y/u;if(e.push(i*(m+C*Math.cos(I)),p+E*Math.sin(I),g),n.push(_.r,_.g,_.b),!d)continue;let M=f+d*u+y,v=f+d*u+(y+1)%u;s.push(M-u,v-u,M,M,v-u,v)}}let h=f+(c.length-1)*u;for(let d=1;d<u-1;d++)s.push(f,f+d+1,f+d,h,h+d,h+d+1)}l([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let c=0;c<4;c++){let u=.036-c*.017,f=-.062+.004*c;l([[u-.009,-.034,f-.004,.005,.006,null],[u-.003,-.021,f,.008,.014,null],[u,.001,f+.012,.009,.013,null],[u,.006,-.033,.009,.014,null]],t?4:5)}l([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Ft;return A.setAttribute("position",new pt(e,3)),A.setAttribute("color",new pt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function lm(){let i=new Re({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var Am=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function hm(i,t){let e=i?t?16:24:36,n=new Cn(1,1,e,Am.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);Am.forEach(([a,l,A,c],u)=>{for(let f=0;f<=e;f++){let h=2*f/e-1,d=Math.PI*h*(.41+.59*h*h),m=-Math.sin(d)*l,p=Math.cos(d),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),C=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),E=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),x=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(u*(e+1)+f,m,a,c-A*p-Math.max(0,p)*(g+C+E+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function um(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Ht(e,1)),i.setAttribute("bib",new bn(new Float32Array(160),1));let s=new Se({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var cA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],aA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function fm(i,t,e){let n=new Ft;return n.setAttribute("position",new pt(i,3)),n.setAttribute("color",new pt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function dm(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let l=0;l<cA.length;l++){let[A,c,u,f]=cA[l],h=aA[l],d=a===0?0:h,m=a===6?0:h;for(let p=-1;p<=r+1;p++){let g=p<0||p>r,C=Math.min(1,Math.max(0,p/r)),E=(a+d+C*(1-d-m))/7,x=(E-.5)*Math.PI,_=g?.013:p===0||p===r?.002:0,y=t.length/3;t.push(Math.sin(x)*(c-_),u+Math.cos(x)*(f-_),A-(g&&l>=5?.009:0));let I=g?.024:l===8?.18:p===0||p===r?.76:1;if(e.push(I,I,I),s.push(E,l/8),l&&p>=0){let M=y-r-3;n.push(M-1,y-1,y,M-1,y,M)}}}let o=fm(t,e,n);return o.setAttribute("uv",new pt(s,2)),o}function pm(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let c of e){let[u,f,h,d]=cA[c];for(let m=0;m<=t;m++){let p=m/t,g=Math.PI*(p-.5),C=n.length/3;n.push(f*Math.sin(g),h+d*Math.cos(g),u),o.push(p,c/8);let E=m===0||m===t?.38:1;s.push(E,E,E),c&&m&&r.push(C-t-2,C-1,C,C-t-2,C,C-t-1)}}let a=n.length/3;for(let c=0;c<e.length;c++){let[u,f,h]=cA[e[c]];for(let m of[-1,1])n.push(m*f,h,u),o.push(0,0),s.push(.025,.025,.025);let d=a+2*c;c&&r.push(d-2,d-1,d,d,d-1,d+1)}let l=(e.length-1)*(t+1);for(let c=1;c<t;c++)r.push(0,c,c+1,l,l+c+1,l+c);let A=fm(n,s,r);return A.setAttribute("uv",new pt(o,2)),A}function gm(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,l=Math.abs(a-3.5),A=o*8,c=Math.floor(A),u=aA[c]+(A-c)*(aA[c+1]-aA[c]),f=Math.abs(a-Math.round(a)),h=a>.5&&a<6.5&&f<u,d=1,m=0,p=0;(l>2.55&&o>.22+.17*(l-2.55)||l<.44&&o>.47+l*.32||l>1.6&&o>.68&&o<.76)&&(d=0,m=1),(l>2.55&&l<2.72&&o>.33&&o<.71||l<.41&&o>.73&&o<.76)&&(d=0,m=0,p=1);let g=h?.017:f<u+.048&&l<3?.54:1,C=4*(n*256+s);t[C]=Math.round(d*g*255),t[C+1]=Math.round(m*g*255),t[C+2]=Math.round(p*g*255),t[C+3]=255}let e=new Fe(t,256,256);return e.generateMipmaps=!0,e.minFilter=Ue,e.magFilter=ae,e.needsUpdate=!0,e}function Nu(i,t,e,n){i.setAttribute("trim",new bn(new Float32Array(480),3).setUsage(Ke));let s={vertexColors:!0,map:t,side:e?ne:Tn},r=e&&!n?new Ks({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Se({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function mm(i,t,e){i.leftGlove=Lu(-1,e),i.rightGlove=Lu(1,e),t.leftGlove=t.rightGlove=lm();let n=e?8:16,s=1579814,r=790297,o=4408404,a=12813145,l=new Se({vertexColors:!0,shininess:20,specular:2236970}),A=[];function c(p,g){let C=new _t(g),E=new Float32Array(p.attributes.position.count*3);for(let x=0;x<E.length;x+=3)C.toArray(E,x);p.setAttribute("color",new Ht(E,3)),A.push(p)}function u(p,g=l){i[p]=Zi(A),t[p]=p==="head"||p==="packHead"?um(i[p],A):g;for(let C of A)C.dispose();A.length=0}function f(p,g,C,E,x,_,y,I=0){c(new ln(1,n,Math.max(5,n/2)).scale(x,_,y).rotateX(I).translate(g,C,E),p)}function h(p,g,C){c(new ai(new Kn(g.map(E=>new F(...E))),e?4:9,C,e?3:5),p)}function d(p,g){c(hm(p,e),g);let C=p?10:22,E=[.033,.026,.014,.005,-.017,-.024],x=new Cn(1,1,C,E.length-1),_=[];for(let[y,I]of E.entries())for(let M=0;M<=C;M++){let v=2.82*(M/C-.5),B=Math.abs(Math.sin(v)),b=y>2?.016*Math.pow(B,4)+.014*Math.max(0,1-B*5):0;x.attributes.position.setXYZ(y*(C+1)+M,-.096*Math.sin(v),I+b,-.007-.116*Math.cos(v)+.05*I+4.8*I*I),_.push(0,y===0||y===E.length-1?0:1,0)}x.computeVertexNormals(),x.setAttribute("color",new pt(_,3)),x.userData.region=2,A.push(x)}d(!1,a),f(4139299,0,.015,.035,.092,.091,.085);for(let p of[-1,1]){let g=p*.087;f(a,g,-.021,.018,.016,.03,.019,-.2),h(s,[[g,.07,-.039],[g,-.022,-.009],[g*.77,-.071,.016],[g*.9,.069,.068]],.005),h(r,[[g*.77,-.071,.016],[g*.61,-.095,-.012],[g*.15,-.113,-.021]],.005),h(s,[[g,.019,-.065],[g*1.09,.019,-.026],[g*1.03,.005,.038]],.005)}f(r,0,.064,.012,.105,.086,.137,.18),f(s,0,.004,.115,.035,.015,.012),f(o,0,.004,.126,.015,.012,.005),u("head");{let p=(g,C,E,x,_,y,I)=>c(new ln(1,e?6:8,e?4:5).scale(x,_,y).translate(g,C,E),I);d(!0,16777215),p(0,.006,.043,.09,.088,.077,4730935),p(0,.065,.015,.104,.083,.135,2368821),p(0,.005,.123,.03,.014,.009,6711420);for(let g of[-1,1]){let C=.087*g;p(C,-.024,.013,.013,.027,.018,15128008),A.at(-1).userData.region=3;for(let[E,x]of[[new F(C,.05,-.05),new F(C*.88,-.081,.005)],[new F(C*.88,-.081,.005),new F(C,.05,.075)]]){let _=new cn(.005,.005,E.distanceTo(x),4,1,!0);_.applyQuaternion(new Me().setFromUnitVectors(new F(0,1,0),x.clone().sub(E).normalize())),c(_.translate(...E.lerp(x,.5).toArray()),2434097)}}u("packHead")}i.helmet=pm(e),i.shell=dm(e);let m=gm();t.helmet=Nu(i.helmet,m,!1,e),t.shell=Nu(i.shell,m,!0,e),i.shoe=Qu(e),t.shoe=Fu()}function Im(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],l=[],A=e?14:28;for(let d=0;d<r.length;d++){let[m,p,g,C]=r[d];for(let E=0;E<=A;E++){let x=E/A,_=(x-.5)*Math.PI*2,y=Math.sin(_),I=Math.cos(_),M=.014*Math.exp(-y*y*35)*Math.max(0,I),v=o.length/3;o.push(y*p,m,C+g*I-M),a.push(x,(m+.108)/.232),d&&E&&l.push(v-A-2,v-A-1,v-1,v-1,v-A-1,v)}}let c=new Ft;c.setAttribute("position",new pt(o,3)),c.setAttribute("uv",new pt(a,2)),c.setIndex(l),c.computeVertexNormals();let u=document.createElement("canvas"),f=e?256:512;u.width=4*f,u.height=6*f/4;let h=u.getContext("2d");n.forEach(([d,m,p],g)=>{h.save(),h.translate(g%4*f,Math.floor(g/4)*f/4),h.scale(f/1024,f/1024),h.beginPath(),h.rect(0,0,1024,256),h.clip(),h.fillStyle="#242739",h.fillRect(0,0,1024,256);for(let E of[-1,1]){h.beginPath(),h.moveTo(512+E*62,256),h.bezierCurveTo(512+E*145,164,512+E*87,70,512+E*78,0),h.lineTo(512+E*222,0),h.lineTo(512+E*230,256),h.closePath(),h.fillStyle="#32374c",h.fill(),h.strokeStyle="#151928",h.lineWidth=6,h.stroke(),h.lineWidth=1,h.strokeStyle="#53576a",h.stroke();let x=512+E*124;h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(x-21,112,42,8),h.fillStyle="#dae2e7",h.fillRect(x-13,125,26,4),h.beginPath(),h.moveTo(512+E*165,0),h.quadraticCurveTo(512+E*213,98,512+E*178,250),h.lineWidth=9,h.strokeStyle="#"+p.toString(16).padStart(6,"0"),h.stroke();let _=h.createRadialGradient(512+E*59,130,4,512+E*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),h.fillStyle=_,h.fillRect(300,0,424,256)}h.strokeStyle="#121626",h.lineWidth=3,h.beginPath(),h.moveTo(512,136),h.lineTo(512,256),h.stroke(),h.textAlign="center",h.fillStyle="#efeff4",h.font="italic 900 36px Arial",h.fillText(d,512,109,158),h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(470,115,84,4);let C=h.createLinearGradient(0,0,0,256);C.addColorStop(0,"#0a0f27bd"),C.addColorStop(.32,"#00000000"),C.addColorStop(.63,"#00000000"),C.addColorStop(.93,"#070916bc"),h.fillStyle=C,h.fillRect(0,0,1024,256),h.restore()}),t.bibPanel=s(c,new Se({shininess:13,specular:1513504}),u,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=c}function Cm(i,t,e=!1){i.packShoe=Qu(e,!0),t.packShoe=Fu()}var ur=Math.PI*2,Qo=.0127,Ua=.057,Uu=50,_m=23,Em=Uu/_m,Pu=i=>.039+yo.indexOf(i)*.00348,Ou=i=>i===50?Ua:.048;function ym({front:i,rear:t}){let e=Ou(i),n=Pu(t),s=[{x:e,y:.32,z:.03,r:i*Qo/ur},{x:n,y:.344,z:.51,r:t*Qo/ur},{x:n,y:0,z:.504,r:-11*Qo/ur},{x:n,y:0,z:0,r:12*Qo/ur}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let l=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(l),s[3].z=s[2].z+.095*Math.sin(l),Mm(!0,s).at(-1).distance<120*Qo?r=l:o=l}return s}var lA=ym({front:Uu,rear:_m}),Gu=vs.map(ym);function Mm(i,t=lA){let e=t.map(({y:r,z:o,r:a},l)=>{let A=t[(l+1)%t.length],c=A.y-r,u=A.z-o;return Math.atan2(u,c)-Math.acos((a-A.r)/Math.hypot(c,u))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:l}=t[r],A=e[(r+3)%4],c=Math.sign(l),u=c*((c*(e[r]-A)+ur)%ur),f=t[r].x??Ua,h=Math.ceil(Math.abs(u)*(i?4:8));for(let d=0;d<=h;d++){let m=A+u*d/h,p=Math.cos(m),g=Math.sin(m),C=o+p*l,E=a+g*l;d?s+=Math.abs(u*l)/h:r&&(s+=Math.hypot(C-n.at(-1).y,E-n.at(-1).z,f-n.at(-1).x)),n.push({x:f,y:C,z:E,ny:p,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function kM(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Fe(i,64,16);return t.colorSpace=ge,t.wrapS=ze,t.magFilter=ae,t.minFilter=Ue,t.generateMipmaps=!0,t.needsUpdate=!0,t}function vm(i,t,e){i.driveChain=xm(e,lA);let n=Gu.map(s=>xm(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new Se({map:kM(),shininess:42,specular:3685698})}function xm(i,t){let e=Mm(i,t),n=e.at(-1).distance,s=Math.round(n/(Qo*2)),r=[],o=[],a=[],l=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:u,y:f,z:h,ny:d,nz:m,distance:p}of e)for(let g=0;g<4;g++){let C=A[g],E=A[(g+1)%4],x=(C[0]+E[0])*.5,_=(C[1]+E[1])*.5,y=r.length/3;for(let[I,M]of[C,E])r.push(u+I*.0031,f+d*M*.0042,h+m*M*.0042),o.push(x,_*d,_*m),a.push(p*s/n,M*.5+.5);y>=8&&l.push(y-8,y-7,y,y,y-7,y+1)}let c=new Ft;return c.setAttribute("position",new pt(r,3)),c.setAttribute("normal",new pt(o,3)),c.setAttribute("uv",new pt(a,2)),c.setIndex(l),c}function Bm(i){let t=i*Uu/(2*ur);return t-Math.floor(t)}function Sm(i,t,e){let n=F,s=Math.PI,r=2*s,o=1382691,a=3290691,l=1053207,A=15987695,c=9804450,u=16763909,f=[],h=!1,d=[],m=e?6:12,p=e?24:48,g=e?new Se({vertexColors:!0,shininess:50}):new Ks({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Se({vertexColors:!0,shininess:21,specular:3684410});function E(O,k){let j=new Float32Array(3*O.attributes.position.count),Y=new _t(k);for(let it=0;it<j.length;it+=3)Y.toArray(j,it);O.setAttribute("color",new Ht(j,3)),O.userData.teamPaint=k===u,(h?f:d).push(O)}function x(O,k=C,j=d){let Y=j;if(i[O]=Zi(Y),O==="carbonFork"||O==="carbonFrame"||O==="carbonWheel"){let it=new Uint8Array(i[O].attributes.position.count),ut=0;for(let ot of Y){let mt=ut+ot.attributes.position.count;ot.userData.teamPaint&&it.fill(1,ut,mt),ut=mt}i[O].setAttribute("teamPaint",new Ht(it,1))}t[O]=k;for(let it of Y)it.dispose();Y.length=0}function _(O,k,j,Y,it=j,ut=m,ot=!1){let mt=new n(...O),Qt=new n(...k).sub(mt),bt=mt.clone().addScaledVector(Qt,.5),xt=new cn(it,j,Qt.length(),ut,1,!ot);xt.applyQuaternion(new Me().setFromUnitVectors(new n(0,1,0),Qt.normalize())),E(xt.translate(...bt.toArray()),Y)}function y(O,k,j,Y,it=p){_([O-j/2,0,0],[O+j/2,0,0],k,Y,k,it,!0)}function I(O,k,j,Y=10){let it=new Kn(O.map(ut=>new n(...ut)));E(new ai(it,e?Math.ceil(Y*.65):Y,k,m),j)}function M(O,k,j,Y,it,ut,ot,mt=0){E(new ln(1,m+2,e?5:8).scale(Y,it,ut).rotateX(mt).translate(O,k,j),ot)}let v=[0,.32,.03],B=[0,.795,.147],b=[0,.712,-.442],w=[0,.868,-.395];_(v,B,.035,u,.022),_(B,[0,.93+.046,.185],.017,o,.014),_(v,b,.039,u,.031),_(b,w,.03,o,.024),_(B,w,.019,o,.025),h=!0,_(w,[0,.91,-.382],.018,a),_([0,.91,-.382],[0,.93,-.528],.021,a,.016),_([-.185,.93,-.528],[.185,.93,-.528],.015,a),h=!1,_([-.065,.32,.03],[.065,.32,.03],.036,o,.036,m,!0);for(let O of[-1,1]){let k=[O*.074,.344,.51],j=[O*.045,.344,-.51],Y=O*.207;_(k,[O*.019,.728,.132],.009,u,.014),_(k,[O*.039,.32,.03],.01,o,.019),h=!0,_(j,[O*.02,.712,-.442],.012,u,.021),h=!1,_([O*.019,.728,.132],B,.014,u,.017),_([O*.055,.344,.51],[O*.074,.344,.51],.015,c,.011,m,!0),h=!0,I([[O*.164,.93,-.528],[Y,.93,-.557],[Y,.914,-.607],[Y,.84,-.612],[Y,.789,-.535],[Y,.785,-.438]],.015,l,15),_([Y,.898,-.59],[Y,.96,-.617],.021,a,.014),M(Y,.952,-.613,.017,.016,.018,l),M(Y,.917,-.602,.021,.023,.031,a,.3),_([Y,.785,-.442],[Y,.785,-.436],.015,a,.015,m,!0),_([Y,.916,-.618],[Y,.812,-.637],.009,c,.005),e||(I([[Y,.923,-.56],[O*.149,.86,-.54],[O*.072,.829,-.34],[0,.755,-.415]],.002,l),h=!1,_([O*.023,.93+.046,.264],[O*.022,.944+.046,.106],.004,c)),h=!1}M(0,.95+.046,.208,.082,.021,.112,o,-.035),M(0,.945+.046,.113,.034,.017,.089,l),M(0,.949+.046,.278,.06,.008,.029,u);for(let[,O,k,j]of La){let Y=Math.cos(j),it=Math.sin(j),ut=Math.sign(j),ot=(Qt,bt,xt=0)=>[xt,O+Qt*Y-ut*bt*it,k+Qt*it+ut*bt*Y],mt=(Qt,bt,xt=.004,It=a)=>_(Qt,bt,xt,It,xt,e?4:6);mt(ot(-.135,.044),ot(.005,.044),.006),mt(ot(-.136,.044),ot(-.136,-.012));for(let Qt of[-.105,-.041])mt(ot(Qt,.04),ot(Qt,.068),.006,c);for(let Qt of[-1,1]){let bt=ot(-.116,0,Qt*.041),xt=ot(-.012,0,Qt*.041);mt(ot(-.127,.044),bt),mt(bt,xt),mt(xt,ot(.002,.044))}}let R=[.085,.302,.535];_([.078,.344,.51],R,.009,a,.013),_([.076,.344,.51],[.087,.344,.51],.011,c,.011,m,!0);for(let[O,k,j]of[[-.51,.18,-.04],[.51,-.79,-.066]]){h=O<0;let Y=.344+.072*Math.cos(k),it=O+.072*Math.sin(k),ut=(j-.034)/2;E(new Mn(.028+Math.abs(j+.034),.026,.053).rotateX(k).translate(ut,Y,it),o),e||E(new Mn(.004,.012,.032).rotateX(k).translate(j-.014,Y,it),c)}h=!1;let Q=d.reduce((O,k)=>O+k.attributes.position.count,0);function L(O){let k=O[2].x??.057,j=[k+.016,O[2].y,O[2].z];for(let Y of[-.011,.011])_([R[0],R[1],R[2]+Y],[j[0],j[1],j[2]+Y],.007,o);_([k+.008,O[2].y,O[2].z],j,.014,a,.017,m,!0);for(let Y of[-1,1]){let it=k+Y*.007;_([it,O[2].y,O[2].z],[it,O[3].y,O[3].z],.006,a,.005)}for(let{y:Y,z:it,r:ut}of O.slice(2)){let ot=Math.abs(ut)-.003;_([k-.002,Y,it],[k+.002,Y,it],ot,l,ot,e?10:18,!0),_([k-.009,Y,it],[k+.009,Y,it],.007,c,.007,m,!0),_([k+.009,Y,it],[k+.011,Y,it],.004,l,.004,6,!0)}}L(lA),x("carbonFrame",g);let U=i.carbonFrame,N=["position","normal"],V=N.map(O=>U.attributes[O].array.slice(Q*3)),P=Gu.map(O=>{L(O);let k=Zi(d);for(let Y of d)Y.dispose();d.length=0;let j=N.map(Y=>k.attributes[Y].array);return k.dispose(),j}),z;U.userData.setGear=O=>{if(z===O)return;z=O;let k=P[O]??V;for(let j=0;j<N.length;j++){let Y=U.attributes[N[j]];Y.array.set(k[j],Q*3),Y.clearUpdateRanges(),Y.addUpdateRange(Q*3,k[j].length),Y.needsUpdate=!0}},vm(i,t,e),Lp(i,t,Q,P,V),x("carbonFork",t.rivalFrame,f);let J=O=>[0,O,0];_(J(-.134),J(.035),.037,A,.038,m,!0),_(J(-.102),J(-.045),.039,o),_(J(.014),J(.036),.039,u),_(J(.035),J(.067),.038,A,.029),_(J(.067),J(.085),.029,o,.016,m,!0),_(J(.085),J(.105),.009,u,.01,m,!0),x("bidon"),E(new Yn(.329,.015,e?5:8,p).rotateY(s/2),l);let Z=new ps([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([O,k])=>new St(O,k)),p).rotateZ(s/2);E(Z,a),y(0,.015,.085,c,m);for(let O of[-1,1]){let Y=function(it,ut){if(O>0){let ot=it.index.array;for(let mt=0;mt<ot.length;mt+=3)[ot[mt],ot[mt+1]]=[ot[mt+1],ot[mt]];it.computeVertexNormals()}E(it,ut)},k=-.034+O*9e-4,j=(it,ut,ot,mt=0,Qt=r)=>new _i(it,ut,ot,1,mt,Qt).rotateY(-s/2).translate(k,0,0);Y(j(.063,.08,e?18:36),11383477),Y(j(.013,.027,e?12:24),a);for(let it=0;it<6;it++){let ut=r*it/6;Y(j(.026,.064,3,ut,.17),5856868)}}for(let O=0;O<3;O++)for(let k of[-1,1]){let j=r*O/3;E(new _i(.296,.307,e?4:8,1,j,.39).rotateY(k*s/2).translate(k*.012,0,0),A),E(new _i(.296,.307,3,1,j+.42,.105).rotateY(k*s/2).translate(k*.012,0,0),u)}let nt=d[0].index.count;x("carbonWheel",ba(C)),i.carbonWheel.userData.shadowIndices=nt;for(let[O,k]of yo.entries())y(Pu(k),k*.0127/r-.0016,.0016,O%2?c:7830918,e?10:20);y(.056,.016,.038,o,m);for(let O=0;O<5;O++){let k=r*O/5;_([.074,.013*Math.cos(k),.013*Math.sin(k)],[.076,.013*Math.cos(k),.013*Math.sin(k)],.003,c,.003,5,!0)}x("cassette");function H(O,k,j,Y){for(let it of[-1,1])E(new _i(O,k,p).rotateY(it*s/2).translate(j+it*.002,0,0),Y);_([j-.002,0,0],[j+.002,0,0],k,Y,k,p)}H(.073,.096,Ua,l),H(.096,.1,Ua,c),H(.056,.067,Ou(34),a),y(.06,.037,.022,a,m);for(let O=0;O<5;O++){let k=r*O/5,j=(Y,it)=>[Y,it*Math.cos(k),it*Math.sin(k)];_(j(.063,.025),j(.06,.081),.014,a,.009),_(j(.051,.078),j(.07,.078),.004,c,.004,6,!0)}for(let O of[-1,1])_([O*.077,0,0],[O*.078,O*.169,0],.018,o,.012),_([O*.078,O*.169,0],[O*.114,O*.169,0],.007,c);x("crankset")}function wm(i,t,e){let n=new F(0,1,0),s=16777215,r=2106411,o=8949396,a=1315606,l=new Se({vertexColors:!0,shininess:39,specular:5133148}),A=[],c=[],u=!1;function f(I,M){let v=new Float32Array(3*I.attributes.position.count),B=new _t(M);for(let b=0;b<v.length;b+=3)B.toArray(v,b);I.setAttribute("color",new Ht(v,3)),I.userData.teamPaint=M===s,(u?c:A).push(I)}function h(I,M,v,B,b=v,w=e?4:6){let R=new F(...I),Q=new F(...M),L=new cn(b,v,R.distanceTo(Q),w,1,!0),U=R.clone().lerp(Q,.5);L.applyQuaternion(new Me().setFromUnitVectors(n,Q.sub(R).normalize())),L.translate(...U.toArray()),f(L,B)}function d(I,M,v=A){let B=v;if(i[I]=Zi(B),t[I]=l,M){let b=new Uint8Array(i[I].attributes.position.count),w=0;for(let R of B){let Q=w+R.attributes.position.count;R.userData.teamPaint&&b.fill(1,w,Q),w=Q}i[I].setAttribute("teamPaint",new Ht(b,1)),t[I]=ba(M)}for(let b of B)b.dispose();B.length=0}let m=[0,.32,.03],p=[0,.79,.15],g=[0,.86,-.39],C=[0,.945,-.533];for(let I of[-1,1]){let M=[I*.062,.344,.51],v=[I*.046,.344,-.51];if(h(M,p,.009,s,.015),h(M,m,.012,r,.023),u=!0,h(v,g,.011,s,.024),h(C,[I*.208,.945,-.533],.017,a),!e){let B=I*.208,b=new Kn([new F(B,.945,-.533),new F(B,.922,-.603),new F(B,.85,-.613),new F(B,.795,-.54),new F(B,.79,-.435)]);f(new ai(b,7,.015,4),a),h([B,.911,-.599],[B,.962,-.62],.022,r,.014,5),h([B,.923,-.617],[B,.825,-.641],.008,o,.004,4)}u=!1}h(m,p,.033,s,.024),h(p,[0,.93+.046,.19],.018,r),h(p,g,.02,r,.026),u=!0,h(g,C,.018,r),u=!1,d("raceFork",l,c),f(new ln(1,8,4).scale(.085,.026,.14).translate(0,.947+.046,.16),a),e||(h([.053,.344,.51],[.075,.344,.51],.063,o,.029,14),h([.063,.32,.03],[.078,.32,.03],.097,r,.097,20),h([.072,.416,.03],[.064,.399,.51],.004,o),h([.072,.224,.03],[.064,.234,.5],.004,o),h([.064,.234,.5],[.064,.344,.51],.014,r)),h(m,g,.039,s,.029),h([0,.666,-.176],[0,.674,-.182],.018,s),d("frameset",l);let E=[0,.344,.51],x=[0,.344,-.51];for(let[I,M,v,B=r]of[[E,p,.014,s],[E,m,.014],[p,g,.023],[p,m,.025,s],[m,g,.031,s],[p,[0,.95+.046,.19],.02],[g,x,.019,s],[g,C,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])h(I,M,v,B,v,3);d("bunchFrame",new Re({vertexColors:!0}));let _=e?16:28;f(new Yn(.327,.017,e?4:6,_).rotateY(Math.PI/2),a);let y=A[0].index.count;if(!e)for(let I of[-1,1]){h([I*.008,0,0],[I*.013,0,0],.278,3356483,.316,_);let M=A.at(-1),v=M.index.array;for(let B=0;B<v.length;B+=3){let b=v[B];v[B]=v[B+1],v[B+1]=b}M.computeVertexNormals()}h([-.05,0,0],[.05,0,0],.017,o),d("raceWheel"),i.raceWheel.userData.shadowIndices=y,i.distantWheel=new Yn(.316,.028,3,12).rotateY(Math.PI/2),i.distantBall=new ln(1,6,4)}function AA(i,t,e,n){return new Le({side:Tn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:Je},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":F0)+`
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
  }`,fragmentShader:sA+(e?eA:"")+iA+(e?Kl+Yl:"")+`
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
  }`})}var ji=256,Ai=512,bm=4,zM=48;function Tm(){let i={value:null},t={value:0},e,n,s,r,o,a,l,A,c,u,f=!1;function h(g,C,E){A.min.x=Math.min(A.min.x,C),A.max.x=Math.max(A.max.x,E),A.min.y=Math.min(A.min.y,g),A.max.y=Math.max(A.max.y,g+1)}function d(g){if(!e)return;let C=i.value;if(f)C.needsUpdate=!0,g.initTexture(C),f=!1;else if(!A.isEmpty())g.copyTextureToTexture(l,C,A,A.min);else return;A.makeEmpty()}function m(){r=new Uint8Array(ji*Ai),o=new Float64Array(176),a=new Float32Array(176),c=new Uint16Array(Ai),u=new Uint16Array(Ai),A=new fa,l=new Fe(r,ji,Ai,Ve);let g=new Fe(r,ji,Ai,Ve);g.wrapT=ze,g.magFilter=g.minFilter=ae,i.value=g}function p(g){if(g.weather!==2){e=null;return}r||m();let C=Math.floor((g.p.s-zM)*bm),E=e!==g||g.time<n||C<s||C>=s+Ai;if(!(!E&&g.time===n&&C===s)){if(E)f=!0,r.fill(0),c.fill(ji),u.fill(0),o.fill(NaN);else for(let x=s;x<C;x++){let _=x&Ai-1,y=c[_],I=u[_];if(y>=I)continue;let M=_*ji;r.fill(0,M+y,M+I),h(_,y,I),c[_]=ji,u[_]=0}s=C,t.value=g.p.s,e=g,n=g.time;for(let x of g.group){let _=x.id;if(x.s<t.value-50||x.s>t.value+84){o[_]=NaN;continue}let y=Math.max(-.26,Math.min(.26,Math.atan2(x.crossSpeed||0,Math.max(3,x.v)))),I=(x.s-.51*Math.cos(y))*bm-.5,M=(x.x-.51*Math.sin(y))*32+ji/2-.5,v=o[_],B=a[_];if(o[_]=I,a[_]=M,!(I>v)||v>=C+Ai||I<C||I-v>Ai)continue;let b=Math.min(Math.floor(I),C+Ai-1);for(let w=Math.max(C,Math.floor(v)+1);w<=b;w++){let R=B+(M-B)*((w-v)/(I-v)),Q=w&Ai-1,L=Q*ji,U=Math.max(0,Math.ceil(R-1.6)),N=Math.min(ji,Math.floor(R+1.6)+1);if(!(U>=N)){for(let V=U;V<N;V++){let P=(V-R)/1.6,z=L+V;r[z]=Math.min(255,r[z]+Math.round((1-P*P)*137))}c[Q]=Math.min(c[Q],U),u[Q]=Math.max(u[Q],N),h(Q,U,N)}}}}}return{texture:i,focus:t,update:p,flush:d}}import{direction as HM}from"./race.js";var Xn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],VM=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],Rm=Xn.map((i,t)=>HM(i)+VM[t]*Math.PI/180),Qm=Xn.at(-1);function Fm(i){return i<0||i>=Qm}function Dm(i){if(Fm(i))return-1;let t=0;for(;Xn[t+1]<=i;)t++;return t}function KM(i){let t=new Map;function e(n){for(let[s,r]of t)n>=0&&s>=n&&s<n+3||(r.controller.abort(),r.texture&&Fa(r.texture),t.delete(s));if(!(n<0)){for(let s=n;s<Math.min(n+3,Xn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=i(Xn[s],r.controller.signal).then(o=>{t.get(s)!==r?Fa(o):r.texture=o}).catch(()=>{})}return t.get(n)?.ready}}return{move:e,get:n=>t.get(n)?.texture,count:()=>t.size}}function Lm(i,t,e){let n=KM(async(c,u)=>{let f=await $l("d618/"+c+".webp",t,u,1280,736),h=new We(f);return h.flipY=!1,h.generateMipmaps=!1,h.minFilter=ae,h.needsUpdate=!0,h}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new St},travel:{value:new St}},r=new qt(new ln(450,32,18),new Le({side:$e,uniforms:s,depthWrite:!1,depthTest:!1,blending:io,blendSrc:pa,blendDst:ga,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new Hn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let l=Dm(e);a.hidden=!0,r.visible=!1;let A=(c,u,f=!1)=>{if(l<0&&Fm(c))return!1;(l<0||c<Xn[l]||c>=Xn[l+1])&&(l=Dm(c),n.move(l));let h=n.get(l),d=n.get(l+1),m=!f&&l>=0&&!!(h||d);if(m!==r.visible&&(r.visible=m,a.hidden=!m),s.first.value=h||d||null,s.second.value=d||h||null,!r.visible)return!1;r.position.copy(u.position);let p=h?l:l+1,g=d?l+1:l,C=(c-Xn[l])/(Xn[l+1]-Xn[l]);return s.blend.value=nn.smoothstep(C,.28,.72),s.axis.value.set(Rm[p],Rm[g]),s.travel.value.set(c-Xn[p],c-Xn[g]),s.alpha.value=1-nn.smoothstep(c,817,Qm),c<817};return A.ready=n.move(l),A}var hA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var fr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},bT=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function Nm(i){return new TextDecoder().decode(i)}function Um(i){let t=new Uint8Array(i.buffer,i.byteOffset,Bn.length);if(t[0]!==Bn[0]||t[1]!==Bn[1]||t[2]!==Bn[2]||t[3]!==Bn[3]||t[4]!==Bn[4]||t[5]!==Bn[5]||t[6]!==Bn[6]||t[7]!==Bn[7]||t[8]!==Bn[8]||t[9]!==Bn[9]||t[10]!==Bn[10]||t[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new fr(i,Bn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),l=s._nextUint32(),A=s._nextUint64(),c=s._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new fr(i,Bn.length+n,u,!0);for(let J=0,Z=Math.max(e.levelCount,1);J<Z;J++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let h=new fr(i,r,o,!0);h._skip(4);let d=h._nextUint16(),m=h._nextUint16(),p=h._nextUint16(),g=h._nextUint16(),C={vendorId:d,descriptorType:m,versionNumber:p,colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},E=(g/4-6)/4;for(let J=0;J<E;J++){let Z={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&Z.channelType?(Z.sampleLower=h._nextInt32(),Z.sampleUpper=h._nextInt32()):(Z.sampleLower=h._nextUint32(),Z.sampleUpper=h._nextUint32()),C.samples[J]=Z}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new fr(i,a,l,!0);for(;x._offset<l;){let J=x._nextUint32(),Z=x._scan(J),nt=Nm(Z);if(e.keyValue[nt]=x._nextUint8Array(J-Z.byteLength-1),nt.match(/^ktx/i)){let H=Nm(e.keyValue[nt]);e.keyValue[nt]=H.substring(0,H.lastIndexOf("\0"))}x._skip(J%4?4-J%4:0)}if(c<=0)return e;let _=new fr(i,A,c,!0),y=_._nextUint16(),I=_._nextUint16(),M=_._nextUint32(),v=_._nextUint32(),B=_._nextUint32(),b=_._nextUint32(),w=[];for(let J=0,Z=Math.max(e.levelCount,1);J<Z;J++)w.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let R=A+_._offset,Q=R+M,L=Q+v,U=L+B,N=new Uint8Array(i.buffer,i.byteOffset+R,M),V=new Uint8Array(i.buffer,i.byteOffset+Q,v),P=new Uint8Array(i.buffer,i.byteOffset+L,B),z=new Uint8Array(i.buffer,i.byteOffset+U,b);return e.globalData={endpointCount:y,selectorCount:I,imageDescs:w,endpointsData:N,selectorsData:V,tablesData:P,extendedData:z},e}var Pa,Pe,Fo,wi,ku={env:{emscripten_notify_memory_growth:i=>{Fo=new Uint8Array(Pe.exports.memory.buffer),wi=new DataView(Fo.buffer)}}},Om=class{init(){return Pa||(typeof fetch<"u"?Pa=fetch(`data:application/wasm;base64,${Pm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,ku)).then(this._init):Pa=WebAssembly.instantiate(Buffer.from(Pm,"base64"),ku).then(this._init),Pa)}_init(i){Pe=i.instance,ku.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Pe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Pe.exports.malloc(e);if(Fo.set(i,n),t===0&&(t=Number(Pe.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Pe.exports.free(n);let a=[];for(let u of this.decodeStreaming([i]))a.push(u);if(a.length===1)return a[0];let l=a.reduce((u,f)=>u+f.byteLength,0),A=new Uint8Array(l),c=0;for(let u of a)A.set(u,c),c+=u.byteLength;return A}let s=Pe.exports.malloc(t),r=Pe.exports.ZSTD_decompress(s,t,n,e),o=Fo.slice(s,s+r);return Pe.exports.free(n),Pe.exports.free(s),o}*decodeStreaming(i){if(!Pe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Pe.exports.ZSTD_DStreamInSize(),e=Pe.exports.malloc(t),n=Pe.exports.ZSTD_DStreamOutSize(),s=Pe.exports.malloc(n),r=Pe.exports.ZSTD_createDCtx(),o=4,a=4,l=Pe.exports.malloc(12),A=Pe.exports.malloc(12),c=0;for(let u of i){let f=Pe.exports.malloc(u.byteLength);for(Fo.set(u,f),wi.setInt32(l,f,!0),wi.setInt32(l+o,u.byteLength,!0),wi.setInt32(l+o+a,0,!0);wi.getUint32(l+o+a,!0)<wi.getUint32(l+o,!0);){wi.setInt32(A,s,!0),wi.setInt32(A+o,n,!0),wi.setInt32(A+o+a,0,!0),c=Pe.exports.ZSTD_decompressStream(r,A,l);let h=wi.getUint32(A+o+a,!0);yield Fo.slice(s,s+h)}Pe.exports.free(f)}if(Pe.exports.ZSTD_freeDCtx(r),Pe.exports.free(e),Pe.exports.free(s),Pe.exports.free(l),Pe.exports.free(A),c!==0)throw new Error("Incomplete stream, more data expected.")}},Pm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var Gm="display-p3",km="display-p3-linear";var FT={...pe.spaces[ge],outputColorSpaceConfig:{drawingBufferColorSpace:ge,toneMappingMode:"extended"}};var jM=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),$M=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),zu=new WeakMap,Hu=0,Vu,$i=class i extends Hi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new hA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Ys(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Ys(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync($M),s=e.loadAsync(jM)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),A})}),Hu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Hu++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ys(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(zu.has(t))return zu.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:l,type:A,dfdFlags:c}}=t;if(n==="error")return Promise.reject(s);let u;if(e.faceCount===6)u=new Zr(r,l,A);else{let f=r[0].mipmaps;u=e.layerCount>1?new $o(f,o,a,e.layerCount,l,A):new ds(f,o,a,l,A)}return u.minFilter=r[0].mipmaps.length===1?ae:Ue,u.magFilter=ae,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=RI(e),u.premultiplyAlpha=!!(c&1),u}async _createTexture(t,e={}){let n=Um(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return nv(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(l=>this._createTextureFrom(l.data,n));return zu.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Hu--}};$i.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};$i.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};$i.EngineFormat={RGBAFormat:en,RGBA_ASTC_4x4_Format:qi,RGB_BPTC_UNSIGNED_Format:uo,RGBA_BPTC_Format:ys,RGBA_ETC2_EAC_Format:ir,RGBA_PVRTC_4BPPV1_Format:_s,RGBA_S3TC_DXT5_Format:Wi,RGB_ETC1_Format:co,RGB_ETC2_Format:nr,RGB_PVRTC_4BPPV1_Format:ao,RGBA_S3TC_DXT1_Format:Yi};$i.EngineType={UnsignedByteType:$t,HalfFloatType:tn,FloatType:qe};$i.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:C,height:E,hasAlpha:x,format:_,type:y,dfdFlags:I}=l(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:C,height:E,hasAlpha:x,format:_,type:y,dfdFlags:I}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function a(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=m.getWidth(),E=m.getHeight(),x=m.getLayers()||1,_=m.getLevels(),y=m.getFaces(),I=m.getHasAlpha(),M=m.getDFDFlags(),{transcoderFormat:v,engineFormat:B,engineType:b}=u(g,C,E,I);if(!C||!E||!_)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let w=[],R=[];for(let Q=0;Q<y;Q++){let L=[];for(let U=0;U<_;U++){let N=[],V,P;for(let J=0;J<x;J++){let Z=m.getImageLevelInfo(U,J,Q);Q===0&&U===0&&J===0&&(Z.origWidth%4!==0||Z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(V=Z.origWidth,P=Z.origHeight):(V=Z.width,P=Z.height);let nt=new Uint8Array(m.getImageTranscodedSizeInBytes(U,J,0,v)),H=m.transcodeImage(nt,U,J,Q,v,0,-1,-1);if(b===s.HalfFloatType&&(nt=new Uint16Array(nt.buffer,nt.byteOffset,nt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(nt)}let z=h(N);L.push({data:z,width:V,height:P}),R.push(z.buffer)}w.push({mipmaps:L,width:C,height:E,format:B,type:b})}return p(),{faces:w,buffers:R,width:C,height:E,hasAlpha:I,dfdFlags:M,format:B,type:b}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:A.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[o.UASTC]:A.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:A.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function u(d,m,p,g){let C=c[d];for(let E=0;E<C.length;E++){let x=C[E];if(x.if&&!i[x.if]||!x.basisFormat.includes(d)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(m)&&f(p)))continue;let _=x.transcoderFormat[g?1:0],y=x.engineFormat[g?1:0],I=x.engineType[0];return{transcoderFormat:_,engineFormat:y,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let m=0;for(let C=0;C<d.length;C++){let E=d[C];m+=E.byteLength}let p=new Uint8Array(m),g=0;for(let C=0;C<d.length;C++){let E=d[C];p.set(E,g),g+=E.byteLength}return p}};var tv=new Set([en,tr,An,Ve]),ev=new Set([91]),Ku={109:en,103:An,100:Ve,97:en,83:An,76:Ve,91:en,43:en,37:en,22:An,16:An,15:Ve,9:Ve,123:tr,122:tr,152:ir,148:nr,153:lo,154:Ao,155:sr,156:ho,1000066e3:qi,158:qi,157:qi,1000066004:Es,166:Es,165:Es,134:Yi,133:Yi,132:xs,131:xs,138:Wi,137:Wi,140:po,139:fo,142:go,141:rr,146:ys,145:ys,1000054005:_s,1000054001:_s,1000054004:er,1000054e3:er},dr={109:qe,103:qe,100:qe,97:tn,83:tn,76:tn,91:Ki,43:$t,37:$t,22:$t,16:$t,15:$t,9:$t,123:ro,122:oo,152:$t,148:$t,153:$t,154:$t,155:$t,156:$t,1000066e3:tn,158:$t,157:$t,1000066004:tn,166:$t,165:$t,134:$t,133:$t,132:$t,131:$t,138:$t,137:$t,140:$t,139:$t,142:$t,141:$t,146:$t,145:$t,1000054005:$t,1000054001:$t,1000054004:$t,1000054e3:$t};async function nv(i){let{vkFormat:t}=i;if(Ku[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);dr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(Vu||(Vu=new Promise((o,a)=>{let l=new Om;l.init().then(()=>o(l),a)})),e=await Vu);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),l=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,c=i.levels[o],u;if(i.supercompressionScheme===0)u=c.levelData;else if(i.supercompressionScheme===2)u=e.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;dr[t]===qe?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):dr[t]===tn||dr[t]===Ki?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):dr[t]===ro||dr[t]===oo?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:l,depth:A})}let s=i.levelCount===0||n.length>1,r;if(tv.has(Ku[t]))r=i.pixelDepth===0?new Fe(n[0].data,i.pixelWidth,i.pixelHeight):new Kr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?so:Te,r.magFilter=Te,r.generateMipmaps=i.levelCount===0,r.normalized=ev.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let A of n){let c=A.data.length/6;l.push({data:A.data.subarray(a*c,(a+1)*c),width:A.width,height:A.height})}o.push({mipmaps:l,width:i.pixelWidth,height:i.pixelHeight})}r=new Zr(o)}else r=new ds(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Ue:ae,r.magFilter=ae}return r.type=dr[t],r.format=Ku[t],r.colorSpace=RI(i),r.needsUpdate=!0,r}function RI(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ge:ks:t.colorPrimaries===10?t.transferFunction===2?Gm:km:t.colorPrimaries===0?Wn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Wn)}var ts=[["VELOCE",16764672,1514022],["SERRA",1662919,6479866],["NORD",16466225,2629691],["OCTANE",16447726,1666214],["AZUR",1029791,1322569],["MAUVE",7681979,16762010],["ROSEL",16138630,5707576],["RIVAGE",2042952,14937589],["SAPIN",2524498,11597209],["MISTRAL",16742692,2764613],["CIME",12774433,1651011],["VAREN",3882883,16301384],["ORBE",6537976,2434390],["CARMIN",10820918,16107908],["LUMEN",16773090,15220274],["OC\xC9AN",32392,13235199],["ALTO",13016306,3613294],["BRUME",3755104,7468238],["VALL\xC9E",11128758,1201741],["HAUTE",16142881,16374903],["\xC9LAN",1187123,16327538],["SOLIS",16756036,9780260]];function DI(i){return i===0?17:i===16?1:i+1}var Gt={};function Oa(i,t,e,n=0,s=1){let r=new Cn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Gt[t]=e}function Ga(i,t,e,n,s){return i.setAttribute("tile",new bn(new Float32Array(160),1)),t.map=new dn(e),t.map.colorSpace=ge,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function QI(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Ga(i.sleeve,new Re,f0(ts),4,6);t&&(s.map.anisotropy=1),Gt.sleeve=s}function iv(i,t){let e=u0(),n=g0(e),s=t?24:40,r=[],o=[],a=[],l=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];l.forEach(([d,m,p],g)=>{for(let C=0;C<=s;C++){let E=(C/s-.5)*Math.PI*2,x=r.length/3,_=Math.max(0,Math.cos(E)),y=Math.abs(E)<1.32?Math.cos(E*Math.PI/.88)**2:0,I=g===5?1:g===4?.36:0,M=y*(g===5||g===6?.006:g===4?.002:0),v=y*(.007*I+.0025*Math.max(0,1-Math.abs(d-.098)/.065)),B=.002*Math.cos(E*7.14)*Math.max(0,1-d/.18),b=-.012*Math.exp(-E*E*7)*Math.exp(-((d-.39)**2)*90),w=.004*Math.sin(53*d+Math.abs(E)*5)*Math.sin(d*6);r.push(Math.sin(E)*(m+v),d-M,(p+v)*Math.cos(E)+.027*Math.sin(d*6)+_*(B+b+w)),a.push(C/s,d/.52),g&&C&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),i.jersey=new Ft,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new pt(r,3)),i.jersey.setAttribute("uv",new pt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let c=A.getContext("2d"),u=d=>"#"+d.toString(16).padStart(6,"0");ts.forEach(([d,m,p],g)=>{c.save(),c.translate(g%4*512,Math.floor(g/4)*256),c.beginPath(),c.rect(0,0,512,256),c.clip(),c.fillStyle=u(m),c.fillRect(0,0,512,256),c.fillStyle=u(p),c.fillRect(0,0,512,11),c.save();for(let _ of[-1,1])c.save(),c.translate(256,0),c.scale(_,1),c.beginPath(),c.moveTo(107,256),c.bezierCurveTo(81,173,155,95,37,0),c.lineTo(169,0),c.lineTo(214,256),c.closePath(),c.fill(),c.lineWidth=2,c.strokeStyle="rgba(250,252,255,.65)",c.stroke(),c.restore();if(g%4===1)for(let _=0;_<5;_++)c.beginPath(),c.moveTo(123+_*17,0),c.lineTo(218+_*9,74),c.lineTo(132+_*17,0),c.fill();else if(g%4===2)c.fillRect(0,24,512,26),c.fillRect(0,54,512,5);else if(g%4===3){c.globalAlpha=.17;for(let _=14;_<236;_+=17)for(let y=151;y<386;y+=15)c.beginPath(),c.arc(y+Math.sin(_)*5,_,2+_*.008,0,2*Math.PI),c.fill()}c.restore(),c.fillRect(0,236,512,20),c.save(),g%4===1&&c.transform(1,-.17,0,1,0,46),g%4===2&&c.transform(1,.12,0,1,0,-30),c.fillRect(0,148,512,9+g%3*6),c.fillRect(0,141,512,3),g%4===3&&(c.fillRect(0,8,512,51),c.fillRect(0,60,512,2)),c.restore();let C=c.createLinearGradient(161,0,351,0);C.addColorStop(0,"rgba(0,0,18,.28)"),C.addColorStop(.5,"rgba(3,3,3,0)"),C.addColorStop(1,"rgba(0,0,18,.28)"),c.fillStyle=C,c.fillRect(0,0,512,256);let E=_=>(_>>16)*.3+(_>>8&255)*.59+(_&255)*.11>143?"#111423":"#fffdf7";c.fillStyle=E(m),c.textAlign="center",c.font="italic 900 38px Arial",c.save(),c.translate(256,112),c.scale(153/c.measureText(d).width,1),c.fillText(d,0,0),c.restore(),c.font="bold 10px Arial",c.fillText("R A C I N G",256,125);for(let _ of[6,506])c.save(),c.translate(_,0),c.font="italic 900 29px Arial",c.fillText(d,0,107,124),c.font="bold 10px Arial",c.fillText("C Y C L I S M E",0,121,80),c.fillRect(-58,70,25,4),c.fillRect(33,70,25,4),c.fillStyle="rgba(9,15,30,.43)",c.fillRect(-1.5,11,3,226),c.fillStyle="rgba(255,255,255,.36)",c.fillRect(1.5,11,1.5,226),c.fillRect(-3,22,6,11),c.restore();m0(c,g,c.fillStyle,u(p),E(p));let x=c.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),c.fillStyle=x,c.fillRect(147,163,218,78),c.fillStyle="rgba(0,0,0,.16)",c.fillRect(150,168,212,3);for(let _ of[221,291])c.fillRect(_,168,2,70);c.fillStyle="rgba(255,255,255,.2)",c.fillRect(150,171,212,2),c.drawImage(n,0,0),c.restore()}),Gt.jersey=Ga(i.jersey,new jr({roughness:.8,side:ne}),A,4,6),t||(Gt.jersey.normalMap=e,Gt.jersey.normalScale.set(.85,.85));let f=document.createElement("canvas");f.width=2048,f.height=968;let h=f.getContext("2d");h.textAlign="center",h.font="900 72px Arial";for(let d=0;d<176;d++){let m=d%16*128,p=Math.floor(d/16)*88;h.fillStyle="#faf8ee",h.fillRect(m,p,128,88),h.fillStyle="#cd301b",h.fillRect(m,p,128,13),h.save(),h.fillStyle="white",h.font="900 10px Arial",h.fillText("PYR\xC9N\xC9ES",m+64,p+11),h.restore(),h.fillStyle="#333746";for(let C of[7,121])for(let E of[6,81])h.beginPath(),h.arc(m+C,p+E,3,0,2*Math.PI),h.fill(),h.save(),h.fillStyle="#ffffff",h.fillRect(m+C-1.5,p+E-1.5,3,1.5),h.restore();let g=h.createLinearGradient(m,p,m+65,p+32);g.addColorStop(0,"#20202938"),g.addColorStop(.39,"#00000000"),g.addColorStop(.47,"#21243a22"),g.addColorStop(.6,"#00000000"),h.fillStyle=g,h.fillRect(m,p,128,88),h.fillStyle="#101421",h.fillText(String(DI(d)),m+64,p+78,114)}for(let d of[1,-1]){let m=new Cn(1,1,t?5:8,t?3:6),p=m.attributes.position;for(let C=0;C<p.count;C++){let E=.101+p.getY(C)*.095+d*p.getX(C)*.008,x=d*.475+p.getX(C)*.81,_=l.findIndex(([w])=>w>=E),y=l[_-1],I=l[_],M=(E-y[0])/(I[0]-y[0]),v=y[1]+M*(I[1]-y[1]),B=y[2]+M*(I[2]-y[2]),b=.0045*Math.cos(p.getX(C)*Math.PI)*(.6+.4*Math.sin(12*p.getX(C)+5*p.getY(C)));p.setXYZ(C,(v+.006+b)*Math.sin(x),E,(B+.007+b)*Math.cos(x)+.027*Math.sin(E*6))}m.computeVertexNormals();let g=d===1?"number":"numberLeft";i[g]=m,Gt[g]=Ga(m,new Re,f,16,11)}Gt.numberLeft.map=Gt.number.map}async function FI(i,t,e,n){let s=new $i().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(C){return console.warn(C),new Ws().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),P0()]);iv(t,n),sv(t),rv(t);let[a,l,A,c,u,f,h,d]=await o;s.dispose();for(let g of[a,l,A,c,u,f,h,d])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=ge,g.anisotropy=4);f.wrapS=f.wrapT=ze,e.map=f,Gt.meadow=Hg(h,n);let m=new je({map:a,alphaTest:.33,side:ne,vertexColors:!0});if(l){l.anisotropy=n?1:4;let g=A0(l,n);for(let C=0;C<4;C++)t["crown"+C]=l0(C,n),Gt["crown"+C]=g}let p=Hp;for(let g=0;g<4;g++)Oa(t,"leaf"+g,m,p[g]+.009,p[g+1]-.009),t["leaf"+g].setAttribute("color",new pt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));Oa(t,"fans",new je({map:A,alphaTest:.35,side:ne})),Gt.supporters=Gt.fans.clone(),Gt.supporters.map=c,Gt.railfans=d&&Gt.fans.clone(),d&&(Gt.railfans.map=d),Gt.wall=new Re({map:u,side:ne,vertexColors:!0}),Gt.slate=Bg(),Gt.paving=bg(f)}function sv(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new dn(t);n.colorSpace=ge,n.anisotropy=4,Oa(i,"banner",new Re({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,l,A],c)=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=l,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let u=r.createLinearGradient(0,0,0,256);for(let[f,h]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])u.addColorStop(f,"rgba(10,13,27,"+h+")");r.fillStyle=u,r.fillRect(0,0,1024,256);for(let f of[17,256,512,768,1007])for(let h of[18,238]){r.save(),r.translate(f,h),r.scale(1,h===18?1:-1);for(let d of[-1,1]){let m=d*68,p=r.createLinearGradient(0,0,m,78);p.addColorStop(0,"#11152945"),p.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(m*.15,39,m,78),r.quadraticCurveTo(m*.32,33,0,0),r.fillStyle=p,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[d,m]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,d,0,2*Math.PI),r.fillStyle=m,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new dn(s);o.colorSpace=ge,o.anisotropy=4,Gt.sponsor=new Re({map:o,side:ne,vertexColors:!0}),Gt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function rv(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,l=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,l),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,l*.66,a,l*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,l-14);let c=new dn(r);c.colorSpace=ge,c.anisotropy=4,Oa(i,t,new je({map:c}))}}function LI(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let l=new dn(o);return l.colorSpace=ge,l.anisotropy=4,Oa(i,r,new je({map:l})),r}import{at as ns,roundabout as uA,roadSlope as HI,rollBend as VI,direction as is,angle as mA,clamp as Ri,places as NI,verge as Zn,section as fA,shoulder as Ha}from"./race.js";var Dn=F,ss=Math.PI,Sn=1382439,ke=16119278,av=16764672,UI=ts.map(i=>i[1]),fe=new fn,Lo=new Dn,Va=new Dn,bi=new Me,KI=new un,IA=new ee,CA=new ee,ka=new _t,cv=new Dn(0,1,0),_e=new Dn,PI=new Float64Array(4);function xA(i,t=0,e=0,n=0){if(i>65e3)return Dp(fe,i-65e3,t,e,n);Sa(PI,0,i,t),wa(fe,PI,0,i,n,HI(i),e),fe.updateMatrix()}function Xu(i){return xA(i),fe.matrix}var be={ball:new ln(1,10,7),bar:new cn(1,1,1,7),box:new Mn,wheel:new Yn(.317,.026,5,24).rotateY(ss/2),pine:new sa(1,1,9),shadow:new Cn(2,2).rotateX(-ss/2)};for(let[i,t]of Object.entries({sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]}))be[i]=new ps(t.map(([e,n])=>new St(n,e-.5)),12);var Zu=new Re,lv=M0();function OI(i,t){i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0}var Av=new Set(["ball","bar","shadow","distantBall"]),hv=new Set(["box","bar","scree"]),Ka=class extends Hn{constructor(t=!1){super(),this.riders=t,this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),t.count&&(this.riders||(t.computeBoundingSphere(),(t.material===Gt.stone||t.material===Gt.crown0)&&(t.selectRocks=W0(t)),t.frustumCulled=!0),t.geometry.attributes.trim&&(t.geometry.attributes.trim.needsUpdate=!0),t.geometry.attributes.bib&&(t.geometry.attributes.bib.needsUpdate=!0),t.geometry.attributes.tile&&(t.geometry.attributes.tile.needsUpdate=!0),OI(t.instanceMatrix,t.count),(!this.riders||t.colorsChanged)&&(OI(t.instanceColor,t.count),t.colorsChanged=!1)))}addPart(t,e,n=!1){let s=this.parts[t];if(!s){let A=this.riders?Av.has(t)?1700:160:hv.has(t)?650:160;s=this.parts[t]=new Vs(be[t],Gt[t]||(t==="shadow"?lv:Zu),A),this.lighting&&t!=="shadow"&&(s.material===Zu&&(s.material=this.riderPaint),this.lighting.attach(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number"&&t!=="numberLeft";let c=s.geometry.userData.shadowIndices;!Lt&&this.riders&&s.castShadow?xu(s):c&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,c),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}n||IA.compose(Lo,bi,Va),s.setMatrixAt(s.count,CA.multiplyMatrices(fe.matrix,IA)),(t==="carbonWheel"||t==="raceWheel")&&this.spokes.add(CA,this.speed,t==="carbonWheel");let r=s.geometry.attributes.trim;if(r){let A=li(this.helmetTrim);r.setXYZ(s.count,A.r,A.g,A.b)}let o=s.geometry.attributes.bib;o&&o.setX(s.count,this.riderId);let a=s.geometry.attributes.tile;a&&a.setX(s.count,e);let l=a?ke:e;this.riders?Up(s,s.count++,l):s.setColorAt(s.count++,ka.set(l)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count)}shape(t,e,n,s,r,o,a,l,A=0,c=0,u=0,f=0){if(Va.set(o,a,l),t==="carbonFork"||t==="raceFork")Lo.copy(es.offset),bi.copy(es.rotation);else{Lo.set(n,s,r);let h=t==="carbonWheel"||t==="raceWheel";if(A===0&&c===0&&u===0)bi.identity();else{let d=h?"YXZ":t==="jersey"||t==="bunchJersey"||t==="number"||t==="numberLeft"?"ZXY":"XYZ";bi.setFromEuler(KI.set(A,c,u,d))}h&&r<0?es.orient(bi):(t==="leftGlove"||t==="rightGlove")&&es.orient(bi,f)}this.addPart(t,e)}rod(t,e,n,s,r="bar"){_e.subVectors(n,e);let o=_e.length();Lo.lerpVectors(e,n,.5),Va.set(s,o,s),_e.divideScalar(o||1),r==="sleeve"?d0(bi,_e):bi.setFromUnitVectors(cv,_e),this.addPart(r,t)}};function uv(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return xA(s,r),{point:new Dn(0,1.294,.018).applyMatrix4(fe.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var es=Ap(),fv=rA(),dv=rA(),GI=new Dn(0,.32,.03),dA=new Dn,qu=new Dn,pv=new Dn,gv=new Dn,mv=new Dn,Iv=new Dn;function Cv(i,t,e,n,s,r,o,a,l,A){i.riderId=t.id,i.speed=t.v;let c=t.s,u=t.phase,f=UI[t.team%UI.length],h=[12813145,15838849,9721139,14259559][t.id%4],d=ts[t.team][t.id%2?1:2],m=t===e.p?l:VI(c,t.x,t.v,t.id),p=Ri(-Math.atan2(t.crossSpeed||0,Math.max(3,t.v)),-.26,.26),g=t===r?.helper,C=r&&(g||!t.id)?r.side*(g?-1:1):0,E=C?Math.sin(Math.PI*r.u):0,x=jg(t),_=x?.reach||0,y=t.id?.925+t.id*37%15*.01:1,I=t.id?.955+t.id*11%10*.01:1,M=C&&!g&&e.bottles<2?sm(r.u):0,v=(t.posture??(t.tuck?1:0))*(1-_)*(1-M)+1.32*M+(x?.lean??0),B=Ri(Math.atan(m*t.v*t.v/9.81),-.48,.48),b=t.id?C||x?0:Zg(t,e.time,B,v):gA*(1-_)*(1-E)*(1-.55*v),w=gg(t,v,Math.max(_,M,E),I,e.time,b,B),{sway:R,lift:Q,shift:L,pitch:U,roll:N,twist:V,torso:P,headX:z}=w,J=w.sy+.036,Z=w.sz,nt=t.bank||0,H=Math.abs(c-pA)>(Lt?5:23),O=t.id*4;if(wa(fe,A,O,c,p),D0(fe,c,i.roadSections),fe.updateMatrix(),e.weather){let It=t.id*6,Xt=fe.matrix.elements;for(let Pt=0;Pt<3;Pt++)i.tracks[It+Pt]=Xt[12+Pt]+.51*Xt[8+Pt],i.tracks[It+3+Pt]=Xt[8+Pt]}if(i.shape("shadow",ke,.14,.03,0,.49,1,1.1),!H){i.shape("shadow",ke,.03,.016,0,.17,1,.89);for(let It of[-.51,.51])i.shape("shadow",ke,0,.005,It,.084,1,.235)}if(w.free>0&&!H){let It=.098*w.free*w.free;i.shape("shadow",ke,.25*w.support,.036,-.14+Math.min(w.travel,.21),It,1,1.55*It)}fe.rotation.z=B+w.rock+nt+(t.windLean||0),fe.updateMatrix();let{shape:k,rod:j,ball:Y}=i;t.id||gp(t,e.gels,k,w),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(fe.rotation.z,f,h,Math.abs(t.s-e.p.s),a),a=i.mirror),(a||!H)&&es.turn(Math.atan((m+nt*9.81/Math.max(12,t.v*t.v))*1.02)),a&&a.bike(fe.matrix,es,w);let it=t.id===i.closeBike;if(H||k(!t.id||it?"carbonFork":"raceFork",t.id?d:16763909,0,0,0,1,1,1),H){k("bunchFrame",d,0,0,0,1,1,1);for(let It of[-.51,.51])k("distantWheel",Sn,0,.344,It,1,1,1)}else if(!t.id||it){it?(be.rivalFrame.userData.setGear(t.gear),k("rivalFrame",d,0,0,0,1,1,1)):(be.carbonFrame.userData.setGear(t.gear),k("carbonFrame",ke,0,0,0,1,1,1),Gt.driveChain.map.offset.x=t.links==null?Bm(u):t.links/2,k("driveChain",ke,0,0,0,1,1,1),i.parts.driveChain.geometry=be.driveChain.userData.select(t.gear)),k("cassette",ke,0,.344,.51,1,1,1,-(t.cassetteAngle??u*Em)),k("crankset",ke,0,.32,.03,1,1,1,ss-u);for(let It of[-.51,.51])k("carbonWheel",it?d:16763909,0,.344,It,1,1,1,-(t.wheelAngle??c/.344))}else{k("frameset",d,0,0,0,1,1,1);let It=-(t.wheelAngle??c/.344);for(let Xt of[-.51,.51])k("raceWheel",ke,0,.344,Xt,1,1,1,It)}if(H?k("distantBall",Sn,R,1.024+Q,.158-L,.176,.125,.14):k("bibPanel",t.team,R,1.034+Q,.158-L,1,1,1,w.hipPitch,w.hipYaw,w.hipRoll),k(H||Lt&&!o?"bunchJersey":"jersey",t.team,R,1.063+Q,.166-L,y,P,1,U,V,N),Math.abs(c-pA)<15)for(let It of[-1,1])k(It===1?"number":"numberLeft",t.id,R,1.063+Q,.166-L,y,P,1,U,V,N);for(let It of[-1,1]){let Xt=om(u,It,Q,L,R,w.kneeOpen,w,It<0?fv:dv),{hip:Pt,knee:Ie,ankle:le,pedal:xe,shoe:me,pitch:Ee}=Xt;a&&(a.limb(Pt,Ie,.081),a.limb(Ie,le,.053,!0),a.limb(le,me,.052),a.limb(GI,xe,.019)),o?n.add(fe.matrix,Xt,It,h,f):(j(h,Pt,Ie,1,"bunchThigh"),j(h,Ie,le,1,"bunchCalf"),H||j(f,dA.lerpVectors(Pt,Ie,.59),qu.lerpVectors(Pt,Ie,.65),1,"cuff")),H?k("distantBall",ke,me.x,me.y+.025,me.z+.021,.052,.049,.137,Ee):k(t.id?"packShoe":"shoe",ke,me.x,me.y,me.z,1,1,1,Ee),me!==xe&&!H&&k("box",Sn,xe.x,xe.y,xe.z,.067,.016,.083),t.id&&!it&&!H&&j(Sn,GI,xe,.017);let W=It*.175*y,he=pv.set(w.sx+w.rightX*W,w.sy+w.rightY*W,w.sz+w.rightZ*W),Vt=gv,Yt=t.tops||0,At=mg(mv,It,Yt?-Yt:(t.posture??(t.tuck?1:0))*(1-_)*(1-E));if(H||es.point(At),It===1&&(!t.id||x)&&$g(At,x,t.id?0:e.bottles,k,t.id?J-.018:J,Z,z,w.headRoll,w,t.id?-.11:-.09),It===1&&t.id&&!H&&!x?.drink&&k("bidon",ke,0,.558,-.128,1,1,1,-.85),C===It){let Tt=Iv.copy(r.point).applyMatrix4(CA.copy(fe.matrix).invert());im(At,Tt,r.u,It,g,e.bottles,k)}let oe=og(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,It,e.time);if(em(he,At,It,Vt,C===It?E:0,oe,It===1?_:0),a&&(a.limb(he,Vt,.052),a.limb(Vt,At,.041,!0)),H){j(f,he,Vt,y,"bunchSleeve"),j(h,Vt,At,1,"bunchArm");continue}let Nt=dA.lerpVectors(he,Vt,.74);if(j(t.team,he,Nt,y,"sleeve"),o?s.add(fe.matrix,he,Vt,At,h,y):(j(h,he,Vt,.048),Y(h,Vt.x,Vt.y,Vt.z,.047,.047,.047),j(h,Vt,At,1,"arm")),o){let Tt=C===It?E:It===1?_:0,D=yu(It,Yt)*(1-Tt),S=Yt?0:Ri((.958-At.y)/.117,0,1)*(1-Tt),q=-.32*S-.28*D,lt=It*(.2*Tt+.24*D),at=It*(.18*S+1.14*Tt),ct=It===1&&_&&!x?.drink?tm(At,Vt,_,q,lt,at):null;k(It===1?"rightGlove":"leftGlove",h,At.x,At.y,At.z,1,1,1,ct?.x??q,ct?.y??lt,ct?.z??at,Tt)}else Y(Sn,At.x,At.y,At.z,.05,.047,.065);t.id&&!it&&Lt&&j(Sn,es.point(dA.set(It*.208,.958,-.579)),es.point(qu.set(It*.208,.82,-.51)),.019)}let ut=-.14*v+.42*w.rise+.15*(x?.sip||0),ot=J+.081,mt=Z-.122,Qt=t.team%5===2?ke:t.team%5===4?d:f;if(i.helmetTrim=Qt===ts[t.team][2]?f:ts[t.team][2],H){k("distantBall",h,z,ot-.05,mt+.031,.094,.122,.121,-.53),e.rear&&k("distantBall",1717326,z,ot-.023,mt-.063,.098,.034,.061,-.14),k("helmet",Qt,z,ot-.018,mt,1,1,1,-.11+ut,0,w.headRoll);return}let xt=(Ri(mA(is(c+8)-A[O+3])*.62,-.39,.39)*(1-Math.abs(b))+1.3*b-.52*C*E+(t.id?.027*Math.sin(u*.47+t.id):ju*1.8))*(1-_);j(h,dA.set(w.sx,J-.064,Z+.02),qu.set(z,ot-.03,mt+.046),.067),t.id?o||x||e.rear&&Math.abs(c-pA)<10?k("packHead",h,z,ot-.018,mt,1,1,1,-.11+ut,xt,w.headRoll):(Y(h,z,ot-.035,mt,.092,.103,.106,-.35),e.rear&&Y(1717326,z,ot-.023,mt-.063,.098,.034,.061,-.14)):k("head",ke,z,ot,mt,1,1,1,-.09+ut,xt,w.headRoll),k(o?"shell":"helmet",Qt,z,ot-(t.id?.018:0),mt,1,1,1,(t.id?-.11:-.09)+ut,xt,w.headRoll)}var pA=0,gA=0,Lt=!1,ju=0,kI=async i=>{let t=await _o(i,Lt);return t.wrapS=t.wrapT=ze,t.colorSpace=ge,t.anisotropy=Lt?1:4,t},rs,Rn=new Se({specular:3420206,shininess:11,color:11775917,side:ne});Rn.onBeforeCompile=i=>{qp(i,rs.map),i.uniforms.pavementField=Ro,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",O0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",Hl("map","vMapUv","diffuseColor.rgb"))};var hi=new Re({vertexColors:!0,color:12241025,side:ne}),Ti=new Re({vertexColors:!0,side:ne});function tf(i,t,e,n,s){let r=new Ft;for(let[a,l,A]of[["position",i,3],["uv",e,2],["color",s,3]])l&&r.setAttribute(a,new pt(l,A));r.setIndex(t),r.computeVertexNormals();let o=new qt(r,n);return o.receiveShadow=n===Rn||n===hi||n===Ti,o}var za,pr,YI,Ju,$u;function zI(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let l=0;l<i.length;l+=Lt?6:3){let A=t+i[l],c=e+i[l+1],u=((A*73856093^c*19349663)>>>0)%997/997,f=pr(A,c)-2.6,h=i[l+2],d=Math.floor(u*(h===0?4:2))+(h===2?2:0),m=u*73.63%1,p=11+m*10,g=p*((d<2?.235:.31)+.1*(u*149.73%1)),C=be["leaf"+d].attributes.uv;for(let E of[u*3,u*3+1.571]){let x=g*Math.cos(E),_=g*Math.sin(E),y=s.length/3;for(let I=0;I<4;I++){let M=I%2?1:-1;s.push(A+x*M,f+(I<2?p:0),c+_*M),o.push(C.getX(m<.5?I^1:I),C.getY(I));let v=(I<2?.84:.23)*(.73+u*.27);a.push(.85*v,v,.88*v)}r.push(y,y+2,y+1,y+1,y+2,y+3)}}for(let l of n){let A=be["leaf"+l.kind].attributes.uv;for(let c of[l.turn,l.turn+Math.PI/2]){let u=Math.cos(c)*l.width*.5,f=-Math.sin(c)*l.width*.5,h=s.length/3;for(let d=0;d<4;d++){let m=d%2?1:-1;s.push(l.x+u*m,l.y+(d<2?l.height:0),l.z+f*m),o.push(A.getX(l.flip<0?d^1:d),A.getY(d));let p=l.light*(d<2?1:.27);a.push(.98*p,1.06*p,.84*p)}r.push(h,h+2,h+1,h+1,h+2,h+3)}}return tf(s,r,o,Gt.grove,a)}async function xv(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),jl("near"),Cp()]),o=new DataView(n),a=new Map;for(let _=0;_<o.byteLength;){let y=o.getUint16(_+4,!0);y&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,y*3)),_+=6+y*3}let l=new Uint16Array(s),A=new Map,c=new Map;pr=Kp(l,A);let u=Ip(r,pr);za=Ag(l,A,Lt);let f=(await t)?.ground,h=Lt?2:1,d=48/h+1,m=Rg(d,Lt?4:2),p=(d-1)**2*6,g=Vh(d,m.array),C,E,x;return function(y,I){let M=Math.floor(y/192),v=Math.floor(I/192);if(!(C===M&&E===v)){C=M,E=v,x??=xp(u,a,B=>{let b=zI([],0,0,B);return b.geometry.index.setUsage(Ke),i.add(b),b}),x(M,v);for(let[B,b]of c)if(Math.abs(Math.floor(B/1e3)-M)>2||Math.abs(B%1e3-v)>2){c.delete(B),i.remove(b),b.geometry.dispose();for(let w of b.children)w.geometry.dispose()}for(let B=M-2;B<=M+2;B++)for(let b=v-2;b<=v+2;b++){let w=B*1e3+b,R=A.get(w);if(!R||c.has(w))continue;let Q=new Float32Array(d*d*3),L=new Float32Array(d*d*2),U=new Uint8Array(d*d*3),N=0;for(let Z=0;Z<49;Z+=h)for(let nt=0;nt<49;nt+=h){let H=B*192+nt*4,O=b*192+Z*4;Q[N*3]=H,Q[N*3+1]=l[R+Z*49+nt]/20,Q[N*3+2]=O;let k=(f?.[R+Z*49+nt]||0)/255;U[N*3]=255-180*k,U[N*3+1]=255-160*k,U[N*3+2]=255-121*k,L[N*2]=H/9,L[N*2+1]=O/9,N++}let V=new Ft;V.setAttribute("position",new Ht(Q,3)),V.setAttribute("uv",new Ht(L,2)),V.setAttribute("color",new Ht(U,3,!0)),V.setIndex(new Ht(g.subarray(0,p),1)),V.computeVertexNormals(),V0(V.attributes.normal,B,b,d,pr),V.setIndex(new Ht(g,1));let P=ar(V,V.index,0,p),z=ar(V,V.index,p,m.count),J=new qt(V,YI??hi);J.receiveShadow=!Lt,J.onBeforeRender=(Z,nt,H)=>{Math.max(Math.abs(H.position.x-(B+.5)*192),Math.abs(H.position.z-(b+.5)*192))>(Lt?212:272)?z(e):P(e)},J.renderOrder=-3,a.has(w)&&J.add(zI(a.get(w),B*192,b*192,u.get(w))),i.add(J),c.set(w,J)}}}}async function _v(i,t,e){let[n,s,r,o,a,l,A]=await Promise.all([_o("france",Lt),jl("relief"),jl("terrain"),Qg(),Fg(),Dg(),Lt?null:_p(),t]),c=new Fe(new Uint8Array(s),2048,1024,Ve);c.magFilter=ae,c.minFilter=Ue,c.generateMipmaps=!0,c.needsUpdate=!0,n.colorSpace=ge,n.anisotropy=Lt?1:4;let u=Pg(n,Lt),f=fg(n,Lt);Object.assign(u.uniforms,f.uniforms),u.valley=f,u.uniforms.cloudMap={value:Lg()},u.uniforms.cloudTime=qn,u.uniforms.woodMap={value:l},u.uniforms.pastureMap={value:a},u.uniforms.cragMap={value:o},u.uniforms.reliefMap={value:c};let h=Lt?AA(n,u,null,Ti):null;Lt&&(YI=AA(n,u,hi,Ti),Gt.bank=AA(n,u,hi,Ti),Gt.bank.side=ne);let d=sA+iA+`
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
  `,m=re.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of Lt?[]:[Ti,hi])I.onBeforeCompile=M=>{Object.assign(M.uniforms,u.uniforms,{mountainWeather:Je}),M.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),M.uniforms.outcrop={value:Ti.map},M.uniforms.aerial={value:n},M.vertexShader=`varying vec2 photoUv; varying float altitude;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),M.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+M.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",d+eA+Kl+Yl+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let p=new Int16Array(r),g=new je({vertexColors:!0,map:n,side:ne});g.onBeforeCompile=I=>{Object.assign(I.uniforms,u.uniforms,{mountainWeather:Je}),I.vertexShader=du(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:Ti.map},I.fragmentShader=I.fragmentShader.replace("void main() {",d+"void main() {").replace("#include <fog_fragment>",`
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
 `)};let{cols:C,step:E,elevation:x,tile:_}=cp(p,Lt,ns),y=L0(ov,E*28.06);for(let I=128;I<=896;I+=128)for(let M=384;M<=2176;M+=128){let{geometry:v,detailed:B}=_(M,I),b=new qt(v,h??g),w=new Ht(U0(x,C),1);if(B){let R=new Ht(Tg(x,C)(Lt?28:12),1);N0(v.index.array,R.array,C,M/E,I/E,y);let Q=Q0(x,C,R.array,w.array);v.setAttribute("ridgeDelta",new Ht(Q,2)),A&&Ep(v,A,M,I);let L=ar(v,v.index),U=ar(v,R),N=ar(v,w),V=(M+64)*28.06,P=(I+64)*28.06;b.onBeforeRender=(z,J,Z)=>{let nt=Math.max(Math.abs(V-Z.position.x),Math.abs(P-Z.position.z));nt<(Lt?hu:fu)?L(e):nt<uu?U(e):N(e)}}else{v.setIndex(w);let R=ar(v,w);b.onBeforeRender=()=>R(e)}b.renderOrder=2,i.add(b)}return u}function*Ev(i,t,e,n){let s=Math.min(t+160,Ss);if(!(!vn(t)&&!vn(s))){e0(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],l=[],A=[],c=[],u=o?8:4,f=Gt[["sponsor","fans","supporters"][r]],h=o&&o0(r-1,f,f.userData.cheerDepth,e,n);for(let m of[-1,1])for(let p=t||-16;p<s;p+=u)for(let g=0;g<=(o&&!Lt?1:0);g++){let C=p;if(C>=0&&!vn(C))continue;let E=Math.floor(C/u)+m*17+g*213,x=.5+.5*Math.sin(E*107.14),_=(2+p/8+g+(m>0?1:0))%2;if(o&&r!==1+_)continue;let y=mA(is(C+u)-is(C)),I=m*mA(is(C+u+10)-is(C-10))<-.38;if(g&&I||o&&(y*m<-.61||g&&(x<.37||Math.abs(y)>.32)))continue;let M=o?x>.5:m>0;if(o){h.add(C,m,g,M,I,E);continue}let v=-.05,B=1.08,b=new _t(ke).multiplyScalar(.86+.14*x),w=(Math.floor(C/12)+3)%3;for(let R=0;R<=u;R++){let Q=C+R;e(Q);let L=a.length/3;_e.set((n(Q)-.24)*m,0,0).applyMatrix4(fe.matrix);for(let U of[0,1]){a.push(_e.x,_e.y+v+U*B,_e.z);let N=M?1-R/u:R/u;l.push(N,(2-w+.007+.986*U)/3),c.push(b.r,b.g,b.b)}if(R){let U=L-2,N=L,V=L+1,P=L-1;m>0?A.push(U,V,N,U,P,V):A.push(U,N,V,U,V,P)}}}if(!o&&!a.length)continue;f.vertexColors=!0;let d=o?h.finish():tf(a,A,l,f,c);d&&(d.castShadow=!Lt,d.receiveShadow=!o,i.add(d))}}}function*yv(i){let t=new Ka,e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=m=>Zn[fA(m+1)+5]===1&&!vn(m)&&!uA(m)&&(m<512||m>=816),o=s<960?null:rg({at:ns,direction:is,shoulder:Ha,urban:r,homes:NI.homes,ground:pr,shade:rs.verge});yield*Sg(t,NI.homes[i],n,pr,ns,Gt,Lt,o,s),yield t;let{frame:a,edge:l}=bp(s,fe.matrix,Xu,Ha);wg(t,s,a,l,r,Gt.paving,rs.verge,o),dg(t,s,a,l,Gt,Lt),yield t,yield*Ev(t,s,a,l),yield t;let A=Yg();for(let m of[-1,1]){let p=!1;for(let g=s;g<Math.min(s+160,65e3);g+=4){let C=fA(g);if(vn(g)||Zn[C+5]===1&&!(g>=460&&g<904&&m===-1)||Zn[C+(m>0?3:1)]>=-17){p=!1;continue}for(let E=p?2:0;E<=4;E+=2)A.add(m,g+E,a(g+E),l(g+E),E!==0);p=!0}}A.finish(t);let c=b0(s,Lt),u=Vg(s,Lt,rs.verge);for(let m=s;m<Math.min(s+160,65e3);m+=2){(m-s)%16===0&&(yield t),u.mark();let p=fA(m);if(vn(m)||uA(m))continue;let g=a(m),C=l(m),E=Zn[p+5]===1&&(m<512||m>=816);for(let x of[-1,1]){let _=p+(x>0?2:0);if(o?.width(m,x)>1.76||E&&Zn[_]<2&&(Math.cos(m*.146+x)<-.08||(m+x*4)%26<6))continue;let y=!E&&m>910&&Zn[_]<2;y&&(_e.set(x*(C+6),0,0).applyMatrix4(g),y=af(m,_e.x,_e.z)),!E&&m>910&&c.allow(m,x),u.add(g,m,x,C+(E?1.83:0),E?Math.max(2,Zn[_]):Zn[_],Zn[_+1]*.01,y?za:null,y&&g.elements[13]>1350?Cu:null)}}let f=hg();for(let m of[0,-1,1]){yield t;let p=[],g=[],C=[],E=[],x=[],_=m?[]:null,y=m?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],I=s||-32;for(let v=I;v<=Math.min(s+160,Ss);v+=2){a(v);let B=l(v),b=m&&.47+.53*Ri((v-770)/120,0,1),w=m&&.065*Math.cos(v/41),R=m&&uA(v);for(let Q=0;Q<y.length;Q++){let L=m?(B+(y[Q]-3.7)*b)*m:B*Math.sign(y[Q]),U=p.length/3,N=Math.max(0,Math.abs(L)-B-.36),V=m?-.035+N*(w+.04*n())-N**2*.053:0;if(_e.set(L,V,0).applyMatrix4(fe.matrix),v>Ss-8&&Qp(_e,v,za(_e.x,_e.z)??_e.y),m&&Q>=3){let P=za(_e.x,_e.z)??_e.y-1,z=(Q-2)/3,J=Ri(P-.28-_e.y,-1.25,.18);_e.y+=J*z*z,Q===y.length-1&&f.add(_e,v===I,P,fe.matrix.elements)}if(R&&Math.hypot(_e.x-Zl.x,_e.z-Zl.z)<20&&(_e.y-=.36),p.push(_e.x,_e.y,_e.z),m?g.push(_e.x/9,_e.z/9):g.push(y[Q]/5,v/5),!m)E.push(L,v),Op(x,v,L);else{let P=rs.verge(v,L);_.push(1-.52*P,1-.46*P,1-.33*P)}if(Q&&v>I){let P=U-y.length;C.push(P-1,U-1,U,P-1,U,P)}}}yield t,m&&u.groundRoots(m,Au(p,y.length,I),{pos:p,columns:y.length,begin:I,colors:_}),m&&(yield t,c.scatter(m,I,y.length,p,_),t.grassRows=c.rows,t.grassBounds=c.bounds);let M=tf(p,C,g,m?$u??hi:Rn,_);m||M.geometry.setAttribute("roadPlace",new pt(E,2)),m||M.geometry.setAttribute("chalkPlace",new pt(x,3)),m||(t.roadY=Au(M.geometry.attributes.position.array,2,I)),t.add(M)}yield t,u.finish(t,Gt.meadow),f.finish(t,Lt?Gt.bank:hi),yield t,fe.position.set(0,0,0),fe.rotation.set(0,0,0),fe.updateMatrix(),H0(s,za,Lt,(m,p,g,C,E,x,_,y,I,M)=>{Lt?t.shape("scan1",M,m,p,g,C,E,x,_,y,I):(t.scree??=[]).push([M,m,p,g,C,E,x,_,y,I])});let h=(...m)=>t.shape(...m);function d(m,p,g,C,E,x,_,y,I,M,v=0){Lo.set(g,C,E),Va.set(x,_,y),bi.setFromEuler(KI.set(I,M,v,"XYZ")),IA.compose(Lo,bi,Va),z0(CA.multiplyMatrices(fe.matrix,IA))&&t.addPart(m,p,!0)}for(let m=s;m<Math.min(s+160,Ss);m+=4){(m-s)%32===0&&(yield t),a(m);let p=l(m),g=fA(m),C=Zn[g+5]===1&&(m<512||m>=816),E=vn(m);for(let _ of[-1,1]){let y=g+(_>0?2:0),I=Zn[y],M=Zn[y+1]*.01,v=_*(p-.24);if(E)h("box",Sn,v,.51,0,.08,1.04,.065);else if(C&&!uA(m)&&_===1&&m%36===0&&m>=960){let b=p+.78;h("box",3422784,b,2.79,0,.103,5.52,.103),h("box",2567217,b,.38,0,.196,.7,.196),h("box",3422784,b-.46,5.56,0,.071,1.11,.071,0,0,1.41),h("box",2370866,b-1.07,5.67,0,.59,.112,.27),h("box",15656124,b-1.07,5.605,0,.46,.034,.216)}else(!C||_===-1&&m>=460&&m<904)&&M<-.17?(h("box",8817032,_*(p+.265),.3,-.065,.099,.93,.128),m%12===0&&(h("box",2633010,_*(p+.113),.731,-.05,.095,.19,.035),h("box",_===1?16774621:14848322,_*(p+.113),.739,-.027,.062,.125,.015))):!C&&m%40===0&&M<.08&&(h("bar",ke,v+_*.81,.43,0,.095,.94,.095),h("bar",12723476,v+_*.81,.75,0,.098,.15,.098));if(_===-1&&m>=510&&m<810){let b=.5+.5*Math.sin(m*.073);for(let w=0;w<2;w++){let R=2.9+b*1.6+.45*Math.cos(m*3+w);h("leaf"+(2+(m/4+w)%2),w?8683368:9804658,-p-1.65-.54*w,-.63+b*.75,-w*1.95,R,2.25+b*1.25,1,0,1.34+.48*Math.sin(m+w))}}let B=Vp(m,_,pr);if(B){let{x:b,y:w,z:R,kind:Q,width:L,height:U,turn:N,flip:V,light:P,warmth:z}=B;if(fe.position.set(b,w,R),fe.rotation.set(0,0,0),fe.updateMatrix(),be["crown"+Q])ka.setRGB(P*(.78+.24*z),P,P*(.95-.23*z)),h("crown"+Q,ka.getHex(),0,0,0,L,U,L,0,N+(V<0?Math.PI:0));else for(let J of[N,N+Math.PI/2])ka.setRGB(P*(.78+.24*z),P,P*(.95-.23*z)),h("leaf"+Q,ka.getHex(),0,U*.5,0,L*V,U,1,0,J);a(m)}if(!C&&m>=910){if(M>.19&&!E&&I<2&&n()>.15){let b=Math.min(3.8,.6+M*5.4),w=Math.sin(m*.097+_)+.65*Math.sin(m*.253),R=Ri(.48+.42*w+.32*(n()-.5),.1,1),Q=Math.floor(n()*3),L=3.54+n()*.93,U=.83+n()*.82,N=1.31+n()*1.54,V=.52*(n()-.5),P=n()*.84-.42+(m%8?ss:0),z=-_*(.08+n()*.23);R>.21&&d("scan"+Q,R>.65?14278886:12371379,_*(p+L),-.36,V*3.8,U*(.58+.42*R),Math.min(b*(.18+.67*R),U*1.17),N*(.46+.54*R),V,P,z)}if(!E&&n()<.46){let b=.18+n()*.64;d("scan"+Math.floor(n()*3),15000792,_*(p+b+.35+n()*1.2),-.14,n()*2,b,b*.78,b*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(m)){let _=m===64e3,y=_?13769778:av,I=2*p+.4;for(let M of[-1,1]){let v=M*I/2;h("box",Sn,v,2.2,0,.56,4.5,.7),h("box",y,v,2.35,.36,.46,3,.04),h("banner",ke,v,2.35,.395,2.86,.45,1,0,0,M*ss/2);for(let B=0;B<3;B++)h("box",ke,v,.24+B*.19,.37,.48,.09,.025)}if(h("box",Sn,0,4.4,0,I+.58,1.42,.73),h("gate"+m,ke,0,4.4,.38,I+.5,1.31,1),m===65e3){for(let M=0;M<36;M++){let v=(I+.5)/36;h("box",M%2?ke:Sn,(M-17.5)*v,3.66,.33,v,.15,.1)}for(let M of[-1,1]){let v=M*I*.5;h("box",Sn,v,5.31,0,.42,.49,.39),h("ball",16468022,v,5.34,.2,.11,.11,.06)}}if(_)for(let M=0;M<10;M++)h("box",y,0,3.65-M*.088,0,1-.096*M,.093,.08);else h("box",ke,0,.015,0,I-.55,.021,.48),h("box",Sn,0,.029,0,I-.55,.012,.06)}if(m%1e3===0&&(m>=1e3&&m<15e3||m>=29e3&&m<37e3||m>=49e3&&m<64e3)){let _=m<15e3?15e3:m<37e3?37e3:65e3,y=ns(m),I=LI(be,m,_,y,ns(m+1e3)-y),M=p+.18;h("bar",12435385,M,1.13,0,.048,2.38,.048),h("box",Sn,M,2.31,0,.8,1.06,.085),h(I,ke,M,2.31,.05,.765,1.02,1)}let x=(m<15e3?15e3:m<37e3?37e3:65e3)-m;if([5e3,3e3,1e3,500,300,200,100].includes(x)&&m!==64e3)for(let _ of[-1,1]){if(_===1&&x>=1e3)continue;let y=_*(p-.12);h("bar",Sn,y,1.23,0,.05,2.5,.05),h("box",Sn,y,2.55,0,1.05,.79,.1),h("sign"+x,ke,y,2.55,.062,1,.75,1)}}if(s===0){for(let[m,p]of c0.entries()){xA(p.s+.93,p.x);let g=m===0?16763426:15197142;h("box",g,0,.012,0,.83,.006,.075);for(let C of[-1,1])h("box",g,.38*C,.012,.21,.07,.006,.42)}xA(10.8),h("box",ke,0,.014,0,6.76,.006,.18)}return s===16e3&&sg(t,fe,Rn,$u??hi,Lt),yield t,t.road=t.children.find(m=>m.material===Rn),t.renderOrder=-2,t.finish(),t.updateVisibility=Og(t,s,Gt,Lt),t}async function pR(i="auto",t=0,e){Gp();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Lt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Lt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Lt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let l=new Ql({canvas:n,context:a});document.body.prepend(l.domElement);let A=new ki,c=new yn(58,1,.09,13400),u=new Ka(!0);u.shape=u.shape.bind(u),u.rod=u.rod.bind(u),u.ball=u.shape.bind(null,"ball"),u.renderOrder=-4,A.fog=new Jo(15787735,18e-5);let f=Promise.all([kI("grass_path_2"),kI("rocky_terrain_02"),_o("sky",Lt)]).then(([D,S,q])=>(hi.map=D,Ti.map=S,q)),h=Lm(A,Lt,t),d=new Hn,m=new xi;d.renderOrder=0,A.add(d),A.add(new la(13361151,16767930,1.49),u);let p=new ha(16769981,3.52);p.position.set(...So),A.add(p),Lt&&(be.ball=new ln(1,6,3),be.bar=new cn(1,1,1,5,1,!0),be.wheel=new Yn(.317,.027,4,15).rotateY(ss/2)),Lt||(l.shadowMap.enabled=!0,l.shadowMap.type=Xs,p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.028,p.shadow.bias=-28e-5,A.add(p.target));let g=Yp(),C=[xv(d,g,m),zg(be,Gt,Lt),_v(d,f,m),FI(l,be,Rn,Lt),h.ready,g],E=0;e?.(E,C.length);let[x,,_,,,y]=await Promise.all(C.map(async D=>{let S=await D;return e?.(++E,C.length),S})),I=await f;I.wrapS=ze;let M=new qt(new ln(11300,Lt?32:64,Lt?16:32),ng(I));if(M.renderOrder=5,d.add(M),rs=Wp(y?.bits,l.capabilities.maxTextureSize),Lt){for(let D of[Gt.leaf0,Gt.wall,Gt.jersey,Gt.number])D.map.anisotropy=1;Rn.map.anisotropy=o?1:2,Ju=Qa(Rn.map,!0,!1,rs.map),$u=Qa(hi.map,!1,Ti.map);for(let D of["arm","cuff","sleeve"]){let S=be[D];if(S?.parameters.points){let q=S.parameters.points,lt=q.length>4?q.filter((at,ct)=>ct%2===0||ct===q.length-1):q;be[D]=new ps(lt,D==="sleeve"?10:6)}}}let v=be.arm.attributes.position,B=new Float32Array(v.count*3);for(let D=0;D<v.count;D++){let S=v.getY(D)+.5,q=.66+.4*Math.sin(Math.PI*(.12+.88*S));B.fill(q,D*3,D*3+3)}be.arm.setAttribute("color",new Ht(B,3)),Gt.arm=new Re({vertexColors:!0}),QI(be,Lt),mm(be,Gt,Lt),dp(be,Gt),Im(be,Gt,Lt,ts,Ga),Cm(be,Gt,Lt);let b=am(Lt),w=[],R=new Uint8Array(176),Q=new Float64Array(4*R.length),L=new ri(new Dn,1.9),U=Fp(),N=Lt?4.35:9,V=cg(b.rivals,N),P=lg(),z=new ee,J=x0(Lt,2*(b.rivals+1));au(b.mesh,Je),au(J.mesh,Je),A.add(b.mesh,J.mesh),u.spokes=yp(Lt),A.add(u.spokes.mesh),Sm(be,Gt,Lt),hp(Gt,I,Je),wm(be,Gt,Lt),Ng(be,Gt,Lt),Lt||up(be);for(let D of[Gt.jersey,Gt.sleeve,Gt.bibPanel])I0(D,Je);Lt&&(be.distantBall=new ln(1,5,3),be.distantWheel=new Yn(.317,.028,3,9).rotateY(ss/2));for(let D of[Gt.fans,Gt.supporters,Gt.railfans])D&&(D.userData.cheerDepth=r0(D));Gt.grove=Gt.leaf0.clone(),Gt.grove.vertexColors=!0,h0(Gt.grove);let Z=Tm();y0(Rn,hi,Ti,Gt,I,!0,Z),y?.bits&&(u.lighting=Jp(rs.map,Lt),u.riderPaint=Zu.clone(),u.lighting.attach(b.mesh.material),u.lighting.attach(J.mesh.material));let nt=Lt?tg(So):null;nt&&(nt.receive(Ju),nt.receive(Rn));let H=j0(Lt);H.receive(Rn);let O=v0(A),k=B0(l,Lt),j=-1,Y=new Map,it=Gg(Lt,o);function ut(D){for(let S of D.children)S.isInstancedMesh?S.dispose():S.geometry.dispose()}u.roadSections=Y,u.tracks=new Float64Array(1056);let ot=kg(yv,ut),mt=T0(Lt);A.add(mt.mesh);let Qt=fp(Xu,Ha,Ss);A.add(Qt);let bt;if(Gt.railfans){let D=a0(Gt.railfans,Xu,Ha);for(let S=-16;S<Ss;S+=8){if(S>=0&&!vn(S))continue;let q=mA(is(S+18)-is(S-10));for(let lt of[-1,1])lt*q>=-.38&&D.add(S,lt)}bt=D.finish(),bt&&(bt.castShadow=!Lt,A.add(bt))}let xt=Lt?null:new Ka;xt&&A.add(xt);let It=-1,Xt=wp(),Pt=new Dn,Ie,le,xe;function me(){Ie===innerWidth&&le===innerHeight&&xe===devicePixelRatio||(Ie=innerWidth,le=innerHeight,xe=devicePixelRatio,c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),l.setDrawingBufferSize(innerWidth,innerHeight,it.reset(innerWidth,innerHeight,devicePixelRatio)))}let Ee=null,W=0,he=0,Vt=0,Yt=0,At=1,oe=c.fov,Nt=matchMedia("(prefers-reduced-motion: reduce)");return Tt.sampleSnow=Z.update,Tt;function Tt(D,S,q=!0,lt=D.bridgeId,at=D.support()){me(),Z.update(D),Z.flush(l),bo.value=D.p.s,To.value=Nt.matches?0:1,Xi.value=D.wind??0,Nt.matches||(qn.value+=Math.min(.1,S));let ct=D.p,ht=pA=ct.s,st=Math.floor(ht/160),et=!!D.rear,gt=et?-1:1;Math.abs(gA)<.01&&(At=ct.x<0?-1:1),gA+=((et?At:0)-gA)*(1-Math.exp(-S*11)),rs.update(st),u.lighting?.update(ht,D.weather);let Rt=ns(ht,0),G=ns(ht,1),rt=HI(ht);x(Rt,G),D.countdown>2.4&&ht<20&&!D.weather&&!et||(_.update(Rt,S),_.valley.update(Rt,G,S));let dt=It!==st;if(dt){It=st;for(let[ue,T]of Y)(ue<st-1||ue>st+2)&&(A.remove(T),Y.delete(ue),ut(T));for(let ue=Math.max(st-1,0);ue<=Math.min(st+2,406);ue++)if(!Y.has(ue)){let T=ot.take(ue);A.add(T),Y.set(ue,T)}ot.prepare(st+3<=406?st+3:-1)}if(xt&&dt){xt.reset(),fe.position.set(0,0,0),fe.rotation.set(0,0,0),fe.updateMatrix();for(let ue of Y.values())if(ue.scree)for(let T of ue.scree)xt.shape("scree",...T);xt.finish(),xt.visible=!!xt.parts.scree?.count}bt?.updateCrowd(ht),Qt.updateRange(ht);let Ct=Ri(-(ct.crossSpeed||0)*.062,-.1,.1);ju+=(Ct-ju)*(1-Math.exp(-S*8)),u.reset(),u.spokes.reset(D.time),D.weather&&u.tracks.fill(NaN),b.reset(),J.reset();let Mt=Math.tan(c.fov*ss/360)*c.aspect,Bt=is(ht+1.4),Kt=Math.sin(Bt),ft=Math.cos(Bt),se=Rt+ct.x*ft,kt=G-ct.x*Kt,vt=ct.id*4;Sa(Q,vt,ht,ct.x,Rt,G);let ce=Q[vt+3],He=VI(ht,ct.x,ct.v,ct.id),wn=Math.atan(He*ct.v*ct.v/9.81),os=Ri(ct.v/(10+ct.v)*1.4,0,1);W+=(Ri(wn*.04,-.02,.02)-W)*(1-Math.exp(-S*6));let gr=Ee===null?1:1-Math.exp(-S*5);he+=((D.camera==="shoulder"?1:0)-he)*gr,Yt+=((D.camera==="pack"?1:0)-Yt)*gr,oe+=((c.aspect<1?70:54)+os*(c.aspect<1?7:12)+Yt*4-oe)*(1-Math.exp(-S*4)),Math.abs(c.fov-oe)>.04&&(c.fov=oe,c.updateProjectionMatrix()),Ee=Bp(Ee,ce,S);let mr=Math.sin(Ee),Ds=Math.cos(Ee);wa(fe,Q,vt,ht,0,rt);let On=c.aspect<1,Qn=(On?3.86:3.27)-he*(On?.89:.82)+Yt*1.25-os*(1-he-Yt)*(On?.3:.52),Ir=he>.01?nm(ct,D.group):0;Vt+=(Ir-Vt)*(1-Math.exp(-S*(Ir>Vt?9:3)));let Cr=he*(1-.78*Vt)*Math.min(On?.61:1.28,Math.max(0,Ha(ht)-ct.x-.55)),Ya=Math.atan2(Cr,Qn)*(On?.8:.55),xr=1.93-he*(.49-.24*Vt)+Yt*.86;c.position.copy(fe.position).add(_e.set(mr*Qn+Ds*Cr,xr-rt*Qn-(.32-.09*he+.22*(1-he-Yt))*os+.004*(ct.drive??1)*Math.sin(ct.phase*2),Ds*Qn-mr*Cr)),c.rotation.set(Math.atan(rt)-(c.aspect<1?.284:.156)+.069*os-Yt*.089-he*(On?-.023:.031)-he*Vt*.065,Ee+Ya+Sp(wn,ct.bank+(ct.windLean||0),Qn),W,"YXZ");let Di=Xt(c,D,S);if(et){let ue=On?4.25:3.18,T=-At*(On?.81:1.43);c.position.copy(fe.position).add(_e.set(-mr*ue+Ds*T,1.69+rt*ue,-Ds*ue-mr*T)),c.rotation.set(-Math.atan(rt)-(On?.187:.132),Ee+ss-Math.atan2(T,ue)*.62,-W,"YXZ")}Lt||(p.target.position.copy(fe.position),p.position.copy(fe.position).add(_e.set(...So))),c.updateMatrixWorld(),m.setFromProjectionMatrix(z.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),mt.update(Y,ht,et,m);let Qs=null;Lt||(p.updateMatrixWorld(),p.target.updateMatrixWorld(),p.shadow.updateMatrices(p),Qs=p.shadow.getFrustum());let on=D.weather||0,_A=h(on?901:ht,c,et||!!Di);for(let ue of Y.values())ue.updateVisibility(ht,et,_A,m,Qs),Lt&&(dt||on!==j)&&(ue.road.material=on?Rn:Ju);xt?.visible&&xt.parts.scree.selectRocks(m,Qs);let Qi=uv(D,at),ui=null;if(w.length=0,Qi){let ue=Qi.helper;Sa(Q,ue.id*4,ue.s,ue.x),w.push(ue),P.bike[ue.id]=0,R[ue.id]=1}for(let ue=D.group.length-1;ue>=0;ue--){let T=D.group[et?D.group.length-1-ue:ue],K=gt*(T.s-ht);if(T!==Qi?.helper&&K>=(et?-.25:Di?-10:-1.35)&&K<(et?155:170)&&T.s>=(et?-29:0)&&(!T.finish||T===ct)){let tt=T.id*4;if(T!==ct){let X=ns(T.s,0),$=ns(T.s,1);if(!Di||K>12){let Et=X+T.x*ft-se,Ut=$-T.x*Kt-kt,yt=4-gt*(Et*Kt+Ut*ft);if(yt<-1||Math.abs(Et*ft-Ut*Kt)>2+yt*(Mt+.16))continue}Sa(Q,tt,T.s,T.x,X,$)}if(L.center.fromArray(Q,tt),L.center.y+=.8,R[T.id]=Qs?.intersectsSphere(L)?1:0,(K>16||Di&&K<-1.35)&&!R[T.id]&&!m.intersectsSphere(L))continue;T!==ct&&K<N+.65&&P.project(T.id,L.center,z,c.projectionMatrix),T.id===lt&&(ui=T),w.push(T)}}Y0(w,ct,gt,Qi?.helper),ui&&!w.includes(ui)&&(ui=null);let Wa=et?-At:Di||(D.camera==="shoulder"?1:0),qa=V(w,ct,Qi?.helper,Wa,c.aspect,gt,P);u.closeBike=U(w,ct,gt,Wa,qa,P),u.mirror=D.weather===1?H.batch:null,u.mirror?.reset(c),nt&&nt.batch.reset(se,Q[vt+1],kt);for(let ue of w){u.inSun=R[ue.id];let T=nt&&Math.abs(ue.s-ht)<16?nt.batch:null;Cv(u,ue,D,b,J,Qi,qa[ue.id],T,He,Q)}nt&&nt.render(l),u.mirror&&H.render(l,c),u.finish(),u.spokes.finish(),b.finish(),J.finish(),on!==j&&(j=Je.value=on,p.color.set(on?15267327:16769981),p.intensity=[3.52,1.48,1.96][on],A.fog.density=[18e-5,.0016,.0032][on],A.fog.color.set(on?12372952:15787735),Rn.specular.set(on?10001824:3420206),Rn.shininess=on?52:11),O(D,u.tracks),d.renderOrder=!et&&!on&&ht<900?-7:0,M.position.copy(c.position);let Ja=q&&it.sample(S);if(Ja&&l.setDrawingBufferSize(innerWidth,innerHeight,Ja),l.render(A,c),k(os,Di?c:null,Kt,ft,rt),ui&&(wa(fe,Q,ui.id*4,ui.s),Pt.copy(fe.position),Pt.y+=1.86,Pt.project(c),Math.abs(Pt.z)<1&&Math.abs(Pt.x)<.93&&Math.abs(Pt.y)<.85))return Pt}}export{pR as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
