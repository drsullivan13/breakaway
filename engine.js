import{at as rf,road as Ir,length as of}from"./race.js";var os=40,Ai=new Float32Array(of/os*4);for(let i=0;i<Ai.length;i+=4){let t=i/4*(os/5)*3,e=Ir[t],n=e,s=Ir[t+1],r=s;for(let o=t+3;o<=t+os/5*3;o+=3)e=Math.min(e,Ir[o]),n=Math.max(n,Ir[o]),s=Math.min(s,Ir[o+1]),r=Math.max(r,Ir[o+1]);Ai[i]=e,Ai[i+1]=s,Ai[i+2]=n,Ai[i+3]=r}function af(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,c=Math.floor((a-320)/os)*os;for(let A=c;A<=a+320;A+=os){let l=Math.max(0,Math.min(Ai.length-4,A/os*4));if(t<Ai[l]-n||e<Ai[l+1]-n||t>Ai[l+2]+n||e>Ai[l+3]+n)continue;let u=Math.min(320,A-a+os-s);for(let f=Math.max(-320,A-a);f<=u;f+=s){if(Math.abs(f)<r)continue;let h=i+f;if(o&&(h<0||h>of))continue;let d=t-rf(h,0),g=e-rf(h,1);if(d*d+g*g<n*n)return!1}}return!0}function cf(i,t,e){return af(i,t,e,7,5,15,!1)}function lf(i,t,e){return af(i,t,e,11,10,20,!0)}var Jf=0,nh=1,Xf=2;var Js=1,Zf=2,jr=3,bn=0,je=1,ie=2,Xs=0,$r=1,ih=2,sh=3,rh=4,to=5;var Zs=100,jf=101,$f=102,td=103,rl=104,ed=200,fa=201,nd=202,id=203,da=204,pa=205,sd=206,rd=207,od=208,ad=209,cd=210,ld=211,Ad=212,hd=213,ud=214,Mc=0,Sc=1,wc=2,Nr=3,bc=4,Tc=5,Rc=6,Dc=7,ga=0,fd=1,dd=2,Ii=0,oh=1,ah=2,ch=3,lh=4,Ah=5,hh=6,uh=7;var fh=300,Ci=301,ms=302,ma=303,Ia=304,ke=1e3,ni=1001,Qc=1002,Se=1003,eo=1004;var dh=1005;var Ae=1006,pd=1007;var Le=1008;var Zt=1009,ph=1010,gh=1011,Gi=1012,ol=1013,oi=1014,We=1015,$e=1016,al=1017,cl=1018,js=1020,no=35902,io=35899,mh=1021,$s=1022,tn=1023,fi=1026,xi=1027,He=1028,ll=1029,ln=1030,Al=1031;var hl=1033,Is=33776,ki=33777,Ca=33778,zi=33779,so=35840,ul=35841,Cs=35842,tr=35843,ro=36196,er=37492,nr=37496,oo=37488,ao=37489,ir=37490,co=37491,Hi=37808,fl=37809,dl=37810,pl=37811,xs=37812,gl=37813,ml=37814,Il=37815,Cl=37816,xl=37817,_l=37818,El=37819,yl=37820,vl=37821,_s=36492,Bl=36494,lo=36495,Ao=36283,ho=36284,sr=36285,uo=36286;var Ko=2300,Fc=2301,vc=2302,YA=2303,WA=2400,qA=2401,JA=2402;var gd=3200,Ih=3201;var fo=0,md=1,Yn="",de="srgb",Gs="srgb-linear",Ur="linear",_e="srgb";var Bc=7680;var Id=519,Cd=512,xd=513,_d=514,Ch=515,Ed=516,yd=517,xh=518,_h=519,Eh=35044,qe=35048;var yh="300 es",Gn=2e3,Pr=2001;function JI(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var XI={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(XI.Float16Array=Float16Array);function ZI(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=Or("canvas");return i.style.display="block",i}var Af={},Gr=null;function Yo(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function Bd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Bd(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=Bd(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in Af||(Af[t]=!0,Jt(...i))}function Md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sd={[Mc]:Mc,[wc]:Rc,[bc]:bc,[Nr]:Tc,[Sc]:Sc,[Rc]:wc,[Dc]:Dc,[Tc]:Nr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,ko=Math.PI/180,kr=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function jI(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $I(i,t,e){return i!==t?(e-i)/(t-i):0}function zo(i,t,e){return(1-e)*i+e*t}function tC(i,t,e,n){return zo(i,t,1-Math.exp(-e*n))}function eC(i,t=1){return t-Math.abs(vh(i,t*2)-t)}function nC(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function iC(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sC(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rC(i,t){return i+Math.random()*(t-i)}function oC(i){return i*(.5-Math.random())}function aC(i){i!==void 0&&(hf=i);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cC(i){return i*ko}function lC(i){return i*kr}function AC(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hC(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uC(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),A=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),h=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*A);break;case"YZY":i.set(c*f,a*l,c*u,a*A);break;case"ZXZ":i.set(c*u,c*f,a*l,a*A);break;case"XZX":i.set(a*l,c*d,c*h,a*A);break;case"YXY":i.set(c*h,a*l,c*d,a*A);break;case"ZYZ":i.set(c*d,c*h,a*l,a*A);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var en={DEG2RAD:ko,RAD2DEG:kr,generateUUID:Es,clamp:he,euclideanModulo:vh,mapLinear:jI,inverseLerp:$I,lerp:zo,damp:tC,pingpong:eC,smoothstep:nC,smootherstep:iC,randInt:sC,randFloat:rC,randFloatSpread:oC,seededRandom:aC,degToRad:cC,radToDeg:lC,isPowerOfTwo:AC,ceilPowerOfTwo:hC,floorPowerOfTwo:xa,setQuaternionFromProperEuler:uC,normalize:Mh,denormalize:Bh},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],A=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],h=r[o+1],d=r[o+2],g=r[o+3];if(u!==g||c!==f||A!==h||l!==d){let p=c*f+A*h+l*d+u*g;p<0&&(f=-f,h=-h,d=-d,g=-g,p=-p);let m=1-a;if(p<.9995){let C=Math.acos(p),E=Math.sin(C);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E,c=c*m+f*a,A=A*m+h*a,l=l*m+d*a,u=u*m+g*a}else{c=c*m+f*a,A=A*m+h*a,l=l*m+d*a,u=u*m+g*a;let C=1/Math.sqrt(c*c+A*A+l*l+u*u);c*=C,A*=C,l*=C,u*=C}}t[e]=c,t[e+1]=A,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],A=n[s+2],l=n[s+3],u=r[o],f=r[o+1],h=r[o+2],d=r[o+3];return t[e]=a*d+l*u+c*h-A*f,t[e+1]=c*d+l*f+A*u-a*h,t[e+2]=A*d+l*h+a*f-c*u,t[e+3]=l*d-a*u-c*f-A*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,A=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),h=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=f*l*u+A*h*d,this._y=A*h*u-f*l*d,this._z=A*l*d+f*h*u,this._w=A*l*u-f*h*d;break;case"YXZ":this._x=f*l*u+A*h*d,this._y=A*h*u-f*l*d,this._z=A*l*d-f*h*u,this._w=A*l*u+f*h*d;break;case"ZXY":this._x=f*l*u-A*h*d,this._y=A*h*u+f*l*d,this._z=A*l*d+f*h*u,this._w=A*l*u-f*h*d;break;case"ZYX":this._x=f*l*u-A*h*d,this._y=A*h*u+f*l*d,this._z=A*l*d-f*h*u,this._w=A*l*u+f*h*d;break;case"YZX":this._x=f*l*u+A*h*d,this._y=A*h*u+f*l*d,this._z=A*l*d-f*h*u,this._w=A*l*u-f*h*d;break;case"XZY":this._x=f*l*u-A*h*d,this._y=A*h*u-f*l*d,this._z=A*l*d+f*h*u,this._w=A*l*u+f*h*d;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],A=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(l-c)*h,this._y=(r-A)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(l-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+A)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-A)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+l)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+A)/h,this._y=(c+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,A=e._z,l=e._w;return this._x=n*l+o*a+s*A-r*c,this._y=s*l+o*c+r*a-n*A,this._z=r*l+o*A+n*c-s*a,this._w=o*l-n*a-s*c-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let A=Math.acos(a),l=Math.sin(A);c=Math.sin(c*A)/l,e=Math.sin(e*A)/l,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,A=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*A+o*u-a*l,this.y=n+c*l+a*A-r*u,this.z=s+c*u+r*l-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _A.copy(this).projectOnVector(t),this.sub(_A)}reflect(t){return this.sub(_A.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_A=new F,uf=new Ie,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A)}set(t,e,n,s,r,o,a,c,A){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],A=n[1],l=n[4],u=n[7],f=n[2],h=n[5],d=n[8],g=s[0],p=s[3],m=s[6],C=s[1],E=s[4],x=s[7],_=s[2],y=s[5],I=s[8];return r[0]=o*g+a*C+c*_,r[3]=o*p+a*E+c*y,r[6]=o*m+a*x+c*I,r[1]=A*g+l*C+u*_,r[4]=A*p+l*E+u*y,r[7]=A*m+l*x+u*I,r[2]=f*g+h*C+d*_,r[5]=f*p+h*E+d*y,r[8]=f*m+h*x+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8];return e*o*l-e*a*A-n*r*l+n*a*c+s*r*A-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],u=l*o-a*A,f=a*c-l*r,h=A*r-o*c,d=e*u+n*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*A-l*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(l*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=h*g,t[7]=(n*c-A*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),A=Math.sin(r);return this.set(n*c,n*A,-n*(c*o+A*a)+o+t,-s*A,s*c,-s*(-A*o+c*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(EA.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(EA.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(EA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},EA=new $t,ff=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fC(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var fe=fC();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Or("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dC=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dC++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yA(s[o].image)):r.push(yA(s[o]))}else r=yA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var pC=0,vA=new F,Ke=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=Ae,o=Le,a=tn,c=Zt,A=i.DEFAULT_ANISOTROPY,l=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pC++}),this.uuid=Es(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vA).x}get height(){return this.source.getSize(vA).y}get depth(){return this.source.getSize(vA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ke:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ke:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=fh;Ke.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,A=c[0],l=c[4],u=c[8],f=c[1],h=c[5],d=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+g)<.1&&Math.abs(d+p)<.1&&Math.abs(A+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(A+1)/2,x=(h+1)/2,_=(m+1)/2,y=(l+f)/4,I=(u+g)/4,v=(d+p)/4;return E>x&&E>_?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=I/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=v/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=I/r,s=v/r),this.set(n,s,r,e),this}let C=Math.sqrt((p-d)*(p-d)+(u-g)*(u-g)+(f-l)*(f-l));return Math.abs(C)<.001&&(C=1),this.x=(p-d)/C,this.y=(u-g)/C,this.z=(f-l)/C,this.w=Math.acos((A+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wo=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,A,l,u,f,h,d,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A,l,u,f,h,d,g,p)}set(t,e,n,s,r,o,a,c,A,l,u,f,h,d,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=A,m[6]=l,m[10]=u,m[14]=f,m[3]=h,m[7]=d,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),A=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*l,h=o*u,d=a*l,g=a*u;e[0]=c*l,e[4]=-c*u,e[8]=A,e[1]=h+d*A,e[5]=f-g*A,e[9]=-a*c,e[2]=g-f*A,e[6]=d+h*A,e[10]=o*c}else if(t.order==="YXZ"){let f=c*l,h=c*u,d=A*l,g=A*u;e[0]=f+g*a,e[4]=d*a-h,e[8]=o*A,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=h*a-d,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*l,h=c*u,d=A*l,g=A*u;e[0]=f-g*a,e[4]=-o*u,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*l,e[9]=g-f*a,e[2]=-o*A,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*l,h=o*u,d=a*l,g=a*u;e[0]=c*l,e[4]=d*A-h,e[8]=f*A+g,e[1]=c*u,e[5]=g*A+f,e[9]=h*A-d,e[2]=-A,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,h=o*A,d=a*c,g=a*A;e[0]=c*l,e[4]=g-f*u,e[8]=d*u+h,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-A*l,e[6]=h*u+d,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*c,h=o*A,d=a*c,g=a*A;e[0]=c*l,e[4]=-u,e[8]=A*l,e[1]=f*u+g,e[5]=o*l,e[9]=h*u-d,e[2]=d*u-h,e[6]=a*l,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gC,t,mC)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),as.crossVectors(n,Dn),as.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),as.crossVectors(n,Dn)),as.normalize(),Xa.crossVectors(Dn,as),s[0]=as.x,s[4]=Xa.x,s[8]=Dn.x,s[1]=as.y,s[5]=Xa.y,s[9]=Dn.y,s[2]=as.z,s[6]=Xa.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],A=n[12],l=n[1],u=n[5],f=n[9],h=n[13],d=n[2],g=n[6],p=n[10],m=n[14],C=n[3],E=n[7],x=n[11],_=n[15],y=s[0],I=s[4],v=s[8],M=s[12],B=s[1],S=s[5],w=s[9],b=s[13],D=s[2],L=s[6],U=s[10],N=s[14],H=s[3],G=s[7],K=s[11],Z=s[15];return r[0]=o*y+a*B+c*D+A*H,r[4]=o*I+a*S+c*L+A*G,r[8]=o*v+a*w+c*U+A*K,r[12]=o*M+a*b+c*N+A*Z,r[1]=l*y+u*B+f*D+h*H,r[5]=l*I+u*S+f*L+h*G,r[9]=l*v+u*w+f*U+h*K,r[13]=l*M+u*b+f*N+h*Z,r[2]=d*y+g*B+p*D+m*H,r[6]=d*I+g*S+p*L+m*G,r[10]=d*v+g*w+p*U+m*K,r[14]=d*M+g*b+p*N+m*Z,r[3]=C*y+E*B+x*D+_*H,r[7]=C*I+E*S+x*L+_*G,r[11]=C*v+E*w+x*U+_*K,r[15]=C*M+E*b+x*N+_*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],A=t[13],l=t[2],u=t[6],f=t[10],h=t[14],d=t[3],g=t[7],p=t[11],m=t[15],C=c*h-A*f,E=a*h-A*u,x=a*f-c*u,_=o*h-A*l,y=o*f-c*l,I=o*u-a*l;return e*(g*C-p*E+m*x)-n*(d*C-p*_+m*y)+s*(d*E-g*_+m*I)-r*(d*x-g*y+p*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],A=t[6],l=t[10];return e*(o*l-a*A)-n*(r*l-a*c)+s*(r*A-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],u=t[9],f=t[10],h=t[11],d=t[12],g=t[13],p=t[14],m=t[15],C=e*a-n*o,E=e*c-s*o,x=e*A-r*o,_=n*c-s*a,y=n*A-r*a,I=s*A-r*c,v=l*g-u*d,M=l*p-f*d,B=l*m-h*d,S=u*p-f*g,w=u*m-h*g,b=f*m-h*p,D=C*b-E*w+x*S+_*B-y*M+I*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*b-c*w+A*S)*L,t[1]=(s*w-n*b-r*S)*L,t[2]=(g*I-p*y+m*_)*L,t[3]=(f*y-u*I-h*_)*L,t[4]=(c*B-o*b-A*M)*L,t[5]=(e*b-s*B+r*M)*L,t[6]=(p*x-d*I-m*E)*L,t[7]=(l*I-f*x+h*E)*L,t[8]=(o*w-a*B+A*v)*L,t[9]=(n*B-e*w-r*v)*L,t[10]=(d*y-g*x+m*C)*L,t[11]=(u*x-l*y-h*C)*L,t[12]=(a*M-o*S-c*v)*L,t[13]=(e*S-n*M+s*v)*L,t[14]=(g*E-d*_-p*C)*L,t[15]=(l*_-u*E+f*C)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,A=r*o,l=r*a;return this.set(A*o+n,A*a-s*c,A*c+s*a,0,A*a+s*c,l*a+n,l*c-s*o,0,A*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,A=r+r,l=o+o,u=a+a,f=r*A,h=r*l,d=r*u,g=o*l,p=o*u,m=a*u,C=c*A,E=c*l,x=c*u,_=n.x,y=n.y,I=n.z;return s[0]=(1-(g+m))*_,s[1]=(h+x)*_,s[2]=(d-E)*_,s[3]=0,s[4]=(h-x)*y,s[5]=(1-(f+m))*y,s[6]=(p+C)*y,s[7]=0,s[8]=(d+E)*I,s[9]=(p-C)*I,s[10]=(1-(f+g))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),c=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let A=1/o,l=1/a,u=1/c;return Zn.elements[0]*=A,Zn.elements[1]*=A,Zn.elements[2]*=A,Zn.elements[4]*=l,Zn.elements[5]*=l,Zn.elements[6]*=l,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Gn,c=!1){let A=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,g;if(c)d=r/(o-r),g=o*r/(o-r);else if(a===Gn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=f,A[12]=0,A[1]=0,A[5]=u,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=g,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,c=!1){let A=this.elements,l=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),d,g;if(c)d=1/(o-r),g=o/(o-r);else if(a===Gn)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Pr)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=0,A[12]=f,A[1]=0,A[5]=u,A[9]=0,A[13]=h,A[2]=0,A[6]=0,A[10]=d,A[14]=g,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new F,Zn=new ne,gC=new F(0,0,0),mC=new F(1,1,1),as=new F,Xa=new F,Dn=new F,pf=new ne,gf=new Ie,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],A=s[5],l=s[9],u=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,A),this._z=0);break;case"YXZ":this._x=Math.asin(-he(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},IC=0,mf=new F,_r=new Ie,bi=new ne,Za=new F,Lo=new F,CC=new F,xC=new Ie,If=new F(1,0,0),Cf=new F(0,1,0),xf=new F(0,0,1),_f={type:"added"},_C={type:"removed"},Er={type:"childadded",child:null},BA={type:"childremoved",child:null},MA=!0,SA=!0,un=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new hn,n=new Ie,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new $t}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=MA,this.matrixWorldAutoUpdate=SA,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(If,t)}rotateY(t){return this.rotateOnAxis(Cf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(If,t)}translateY(t){return this.translateOnAxis(Cf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Lo,Za,this.up):bi.lookAt(Za,Lo,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(bi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Er.child=t,this.dispatchEvent(Er),Er.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_C),BA.child=t,this.dispatchEvent(BA),BA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,CC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,xC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let u=c[A];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,A=this.material.length;c<A;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),A=o(t.textures),l=o(t.images),u=o(t.shapes),f=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),A.length>0&&(n.textures=A),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let A in a){let l=a[A];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),MA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),MA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),SA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),SA=t}};un.DEFAULT_UP=new F(0,1,0);var zn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},EC={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(A,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let l=A.joints["index-finger-tip"],u=A.joints["thumb-tip"],f=l.position.distanceTo(u.position),h=.02,d=.005;A.inputState.pinching&&f>h+d?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&f<=h-d&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(EC)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function wA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=vh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wA(o,r,t+1/3),this.g=wA(o,r,t),this.b=wA(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return fe.workingToColorSpace(In.copy(this),t),Math.round(he(In.r*255,0,255))*65536+Math.round(he(In.g*255,0,255))*256+Math.round(he(In.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,A,l=(a+o)/2;if(a===o)c=0,A=0;else{let u=o-a;switch(A=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=A,t.l=l,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=de){fe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Ls),jn.s===0&&(jn.h=Ls.h),Ls.s===0&&(Ls.h=jn.h);let n=zo(jn.h,Ls.h,e),s=zo(jn.s,Ls.s,e),r=zo(jn.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new xt;xt.NAMES=wd;var qo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ni=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new F,Ti=new F,bA=new F,Ri=new F,yr=new F,vr=new F,Ef=new F,TA=new F,RA=new F,DA=new F,QA=new Te,FA=new Te,LA=new Te,Jo=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ti.subVectors(n,e),bA.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ti),c=$n.dot(bA),A=Ti.dot(Ti),l=Ti.dot(bA),u=o*A-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(A*c-a*l)*f,d=(o*l-a*c)*f;return r.set(1-h-d,d,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return QA.setScalar(0),FA.setScalar(0),LA.setScalar(0),QA.fromBufferAttribute(t,e),FA.fromBufferAttribute(t,n),LA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(QA,r.x),o.addScaledVector(FA,r.y),o.addScaledVector(LA,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ti.subVectors(t,e),$n.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),$n.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),vr.subVectors(r,n),TA.subVectors(t,n);let c=yr.dot(TA),A=vr.dot(TA);if(c<=0&&A<=0)return e.copy(n);RA.subVectors(t,s);let l=yr.dot(RA),u=vr.dot(RA);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*A;if(f<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),e.copy(n).addScaledVector(yr,o);DA.subVectors(t,r);let h=yr.dot(DA),d=vr.dot(DA);if(d>=0&&h<=d)return e.copy(r);let g=h*A-c*d;if(g<=0&&A>=0&&d<=0)return a=A/(A-d),e.copy(n).addScaledVector(vr,a);let p=l*d-h*u;if(p<=0&&u-l>=0&&h-d>=0)return Ef.subVectors(r,s),a=(u-l)/(u-l+(h-d)),e.copy(s).addScaledVector(Ef,a);let m=1/(p+g+f);return o=g*m,a=f*m,e.copy(n).addScaledVector(yr,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(No),$a.subVectors(this.max,No),Br.subVectors(t.a,No),Mr.subVectors(t.b,No),Sr.subVectors(t.c,No),!NA(yC,Br,Mr,Sr,$a)))return!1;cs.subVectors(Mr,Br),ls.subVectors(Sr,Mr),Ns.subVectors(Br,Sr);let e=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Ns.z,Ns.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Ns.z,0,-Ns.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Ns.y,Ns.x,0];return NA(e,Br,Mr,Sr,$a)?(tc.crossVectors(cs,ls),e=[tc.x,tc.y,tc.z],NA(e,Br,Mr,Sr,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new F,new F,new F,new F,new F,new F,new F,new F],ti=new F,ja=new pi,Br=new F,Mr=new F,Sr=new F,cs=new F,ls=new F,Ns=new F,No=new F,$a=new F,tc=new F,Us=new F,yC=[1,0,0,0,1,0,0,0,1];function NA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=t.dot(Us),A=e.dot(Us),l=n.dot(Us);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>a)return!1}return!0}var Je=new F,ec=new wt,vC=0,zt=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=We,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mh(t,this.array)}};var hs=class extends zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var dt=class extends zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},BC=new pi,Uo=new F,UA=new F,ii=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):BC.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(UA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(UA)),this.expandByPoint(Uo.copy(t.center).sub(UA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},MC=0,On=new ne,PA=new un,wr=new F,Qn=new pi,Po=new pi,hi=new F,nc=new F,ic=new F,Ft=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MC++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(JI(t)?Kr:hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return PA.lookAt(t),PA.updateMatrix(),this.applyMatrix4(PA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,Qn.min),ic.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(nc.addVectors(Qn.min,Po.min),ic.addVectors(Qn.max,Po.max),Qn.expandByPoint(nc),Qn.expandByPoint(ic)):(Qn.expandByPoint(Po.min),Qn.expandByPoint(Po.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let A=0,l=a.count;A<l;A++)hi.fromBufferAttribute(a,A),c&&(wr.fromBufferAttribute(t,A),hi.add(wr)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],A=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new F,c[M]=new F;let l=new F,u=new F,f=new F,h=new wt,d=new wt,g=new wt,p=new F,m=new F;function C(M,B,S){A[M]=A[B]=A[S]=1,l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,M),d.fromBufferAttribute(r,B),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),d.sub(h),g.sub(h);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(w),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[M].add(p),a[B].add(p),a[S].add(p),c[M].add(m),c[B].add(m),c[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let M=0,B=E.length;M<B;++M){let S=E[M],w=S.start,b=S.count;for(let D=w,L=Math.min(t.count,w+b);D<L;D+=3)C(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new F,_=new F,y=new F,I=new F;function v(M){y.fromBufferAttribute(s,M),I.copy(y);let B=a[M];x.copy(B),x.sub(y.multiplyScalar(y.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(I.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(I,x).normalize()),_.crossVectors(I,B);let w=_.dot(c[M])<0?-1:1;o.setXYZW(M,x.x,x.y,x.z,w)}for(let M=0,B=n.count;M<B;++M)A[M]&&v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,A=new F,l=new F,u=new F;if(t)for(let f=0,h=t.count;f<h;f+=3){let d=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),A.fromBufferAttribute(n,p),a.add(l),c.add(l),A.add(l),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,A.x,A.y,A.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,c){let A=a.array,l=a.itemSize,u=a.normalized,f=new A.constructor(c.length*l),h=0,d=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?h=c[g]*a.data.stride+a.offset:h=c[g]*l;for(let m=0;m<l;m++)f[d++]=A[h++]}return new zt(f,l,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],A=t(c,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let c=[],A=r[a];for(let l=0,u=A.length;l<u;l++){let f=A[l],h=t(f,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(t[A]=c[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let A=n[c];t.data.attributes[c]=A.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let u=0,f=A.length;u<f;u++){let h=A[u];l.push(h.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let l=s[A];this.setAttribute(A,l.clone(e))}let r=t.morphAttributes;for(let A in r){let l=[],u=r[A];for(let f=0,h=u.length;f<h;f++)l.push(u[f].clone(e));this.morphAttributes[A]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,l=o.length;A<l;A++){let u=o[A];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new F,Fn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ml(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mh(t,this.data.array)}},OA=new F,SC=new F,wC=new $t,ei=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=OA.subVectors(n,e).cross(SC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(OA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wC.getNormalMatrix(t),s=this.coplanarPoint(OA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bC=0,si=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bC++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=$r,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new F,GA=new F,sc=new F,rc=new F,Yr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){GA.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),rc.copy(this.origin).sub(GA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sc),a=rc.dot(this.direction),c=-rc.dot(sc),A=rc.lengthSq(),l=Math.abs(1-o*o),u,f,h,d;if(l>0)if(u=o*c-a,f=o*a-c,d=r*l,u>=0)if(f>=-d)if(f<=d){let g=1/l;u*=g,f*=g,h=u*(u+o*f+2*a)+f*(o*u+f+2*c)+A}else f=r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*c)+A;else f=-r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*c)+A;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+A):f<=d?(u=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+A):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+A);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*c)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(GA).addScaledVector(sc,f),h}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,A=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return A>=0?(n=(t.min.x-f.x)*A,s=(t.max.x-f.x)*A):(n=(t.max.x-f.x)*A,s=(t.min.x-f.x)*A),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,A=a.y,l=a.z,u=t.x-o.x,f=t.y-o.y,h=t.z-o.z,d=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=n.x-o.x,C=n.y-o.y,E=n.z-o.z,x=Math.abs(c),_=Math.abs(A),y=Math.abs(l),I,v,M,B,S,w,b,D,L,U,N,H;if(x>=_&&x>=y?(M=c,w=u,L=d,H=m,c>=0?(I=A,v=l,B=f,S=h,b=g,D=p,U=C,N=E):(I=l,v=A,B=h,S=f,b=p,D=g,U=E,N=C)):_>=y?(M=A,w=f,L=g,H=C,A>=0?(I=l,v=c,B=h,S=u,b=p,D=d,U=E,N=m):(I=c,v=l,B=u,S=h,b=d,D=p,U=m,N=E)):(M=l,w=h,L=p,H=E,l>=0?(I=c,v=A,B=u,S=f,b=d,D=g,U=m,N=C):(I=A,v=c,B=f,S=u,b=g,D=d,U=C,N=m)),M===0)return null;let G=I/M,K=v/M,Z=1/M,et=B-G*w,ot=S-K*w,k=b-G*L,P=D-K*L,V=U-G*H,j=N-K*H,q=V*P-j*k,it=et*j-ot*V,gt=k*ot-P*et;if(s){if(q<0||it<0||gt<0)return null}else if((q<0||it<0||gt<0)&&(q>0||it>0||gt>0))return null;let ct=q+it+gt;if(ct===0)return null;let It=Z*(q*w+it*L+gt*H);return(ct>0?It<0:It>0)?null:this.at(It/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vf=new ne,Ps=new Yr,oc=new ii,Bf=new F,ac=new F,cc=new F,lc=new F,Mf=new F,Sf=new F,wf=new F,Ac=new wt,hc=new wt,uc=new wt,kA=new Te,fc=new Te,bf=new F,dc=new F,Yt=class extends un{constructor(t=new Ft,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){fc.setScalar(0);for(let A=0,l=o.length;A<l;A++){let u=c[A];u!==0&&(kA.fromBufferAttribute(o[A],e),a?fc.addScaledVector(kA,u):fc.addScaledVector(kA.sub(n),u))}n.add(fc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(oc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(oc,Bf)===null||Ps.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let p=f[d],m=o[p.materialIndex],C=Math.max(p.start,h.start),E=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,_=E;x<_;x+=3){let y=a.getX(x),I=a.getX(x+1),v=a.getX(x+2);s=pc(this,m,t,n,A,l,u,y,I,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let p=d,m=g;p<m;p+=3){let C=a.getX(p),E=a.getX(p+1),x=a.getX(p+2);s=pc(this,o,t,n,A,l,u,C,E,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let p=f[d],m=o[p.materialIndex],C=Math.max(p.start,h.start),E=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,_=E;x<_;x+=3){let y=x,I=x+1,v=x+2;s=pc(this,m,t,n,A,l,u,y,I,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let p=d,m=g;p<m;p+=3){let C=p,E=p+1,x=p+2;s=pc(this,o,t,n,A,l,u,C,E,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function TC(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bn,a),c===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(dc);return A<e.near||A>e.far?null:{distance:A,point:dc.clone(),object:i}}function pc(i,t,e,n,s,r,o,a,c,A){i.getVertexAttribute("position",a,ac),i.getVertexAttribute("position",c,cc),i.getVertexAttribute("position",A,lc);let l=TC(i,t,e,n,ac,cc,lc,bf);if(l){let u=new F;Jo.getBarycoord(bf,ac,cc,lc,u),s&&(i.getVertexAttribute("uv",a,Ac),i.getVertexAttribute("uv",c,hc),i.getVertexAttribute("uv",A,uc),l.uv=new wt().addScaledVector(Ac,u.x).addScaledVector(hc,u.y).addScaledVector(uc,u.z)),r&&(i.getVertexAttribute("uv1",a,Ac),i.getVertexAttribute("uv1",c,hc),i.getVertexAttribute("uv1",A,uc),l.uv1=new wt().addScaledVector(Ac,u.x).addScaledVector(hc,u.y).addScaledVector(uc,u.z)),o&&(i.getVertexAttribute("normal",a,Mf),i.getVertexAttribute("normal",c,Sf),i.getVertexAttribute("normal",A,wf),l.normal=new F().addScaledVector(Mf,u.x).addScaledVector(Sf,u.y).addScaledVector(wf,u.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:A,normal:new F,materialIndex:0};Jo.getNormal(ac,cc,lc,f.normal),l.face=f,l.barycoord=u}return l}var Re=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,A=Se,l=Se,u,f){super(null,o,a,c,A,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class extends zt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new ne,Tf=new ne,gc=[],Rf=new pi,RC=new ne,Oo=new Yt,Go=new ii,Hs=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,RC)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Rf.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Go.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Tf.multiplyMatrices(n,br),Oo.matrixWorld=Tf,Oo.raycast(t,gc);for(let o=0,a=gc.length;o<a;o++){let c=gc[o];c.instanceId=r,c.object=this,e.push(c)}gc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Re(new Float32Array(s*this.count),s,this.count,He,We));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new ii,DC=new wt(.5,.5),mc=new F,gi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],A=r[3],l=r[4],u=r[5],f=r[6],h=r[7],d=r[8],g=r[9],p=r[10],m=r[11],C=r[12],E=r[13],x=r[14],_=r[15];if(s[0].setComponents(A-o,h-l,m-d,_-C).normalize(),s[1].setComponents(A+o,h+l,m+d,_+C).normalize(),s[2].setComponents(A+a,h+u,m+g,_+E).normalize(),s[3].setComponents(A-a,h-u,m-g,_-E).normalize(),n)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(A-c,h-f,m-p,_-x).normalize();else if(s[4].setComponents(A-c,h-f,m-p,_-x).normalize(),e===Gn)s[5].setComponents(A+c,h+f,m+p,_+x).normalize();else if(e===Pr)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=DC.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new ne,Uc=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gi),n[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qf=new ne,XA=new Yr,Ic=new ii,Cc=new F,Xo=class extends un{constructor(t=new Ft,e=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;Qf.copy(s).invert(),XA.copy(t.ray).applyMatrix4(Qf);let a=r/s.getMaxScaleOnAxis(),c=a*a,A=n.index,u=n.attributes.position;if(A!==null){let f=Math.max(0,o.start),h=Math.min(A.count,o.start+o.count);for(let d=f,g=h;d<g;d++){let p=A.getX(d);Cc.fromBufferAttribute(u,p),Ff(Cc,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let d=f,g=h;d<g;d++)Cc.fromBufferAttribute(u,d),Ff(Cc,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ff(i,t,e,n,s,r,o){let a=XA.distanceSqToPoint(i);if(a<e){let c=new F;XA.closestPointToPoint(i,c),c.applyMatrix4(n);let A=s.ray.origin.distanceTo(c);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends Ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Se,this.minFilter=Se,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this}},us=class extends Ke{constructor(t=[],e,n,s,r,o,a,c,A,l,u,f){super(null,o,a,c,A,l,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},jo=class extends us{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ni,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qr=class extends us{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ci),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},$o=class extends Ke{constructor(t=[],e=Ci,n,s,r,o,a,c,A,l){super(t,e,n,s,r,o,a,c,A,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fn=class extends Ke{constructor(t,e,n,s,r,o,a,c,A){super(t,e,n,s,r,o,a,c,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Ke{constructor(t,e,n=oi,s,r,o,a=Se,c=Se,A,l=fi,u=1){if(l!==fi&&l!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,l,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Ui{constructor(t,e=oi,n=Ci,s,r,o=Se,a=Se,c,A=fi){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,n,s,r,o,a,c,A),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class i extends Ft{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],A=[],l=[],u=[],f=0,h=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(A,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(u,2));function d(g,p,m,C,E,x,_,y,I,v,M){let B=x/I,S=_/v,w=x/2,b=_/2,D=y/2,L=I+1,U=v+1,N=0,H=0,G=new F;for(let K=0;K<U;K++){let Z=K*S-b;for(let et=0;et<L;et++){let ot=et*B-w;G[g]=ot*C,G[p]=Z*E,G[m]=D,A.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[m]=y>0?1:-1,l.push(G.x,G.y,G.z),u.push(et/I),u.push(1-K/v),N+=1}}for(let K=0;K<v;K++)for(let Z=0;Z<I;Z++){let et=f+Z+L*K,ot=f+Z+L*(K+1),k=f+(Z+1)+L*(K+1),P=f+(Z+1)+L*K;c.push(et,ot,P),c.push(ot,k,P),H+=6}a.addGroup(h,H,M),h+=H,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var na=class i extends Ft{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],A=new F,l=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let h=n+u/e*s;A.x=t*Math.cos(h),A.y=t*Math.sin(h),o.push(A.x,A.y,A.z),a.push(0,0,1),l.x=(o[f]/t+1)/2,l.y=(o[f+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},an=class i extends Ft{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let A=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],h=[],d=0,g=[],p=n/2,m=0;C(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(h,2));function C(){let x=new F,_=new F,y=0,I=(e-t)/n;for(let v=0;v<=r;v++){let M=[],B=v/r,S=B*(e-t)+t;for(let w=0;w<=s;w++){let b=w/s,D=b*c+a,L=Math.sin(D),U=Math.cos(D);_.x=S*L,_.y=-B*n+p,_.z=S*U,u.push(_.x,_.y,_.z),x.set(L,I,U).normalize(),f.push(x.x,x.y,x.z),h.push(b,1-B),M.push(d++)}g.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let B=g[M][v],S=g[M+1][v],w=g[M+1][v+1],b=g[M][v+1];(t>0||M!==0)&&(l.push(B,S,b),y+=3),(e>0||M!==r-1)&&(l.push(S,w,b),y+=3)}A.addGroup(m,y,0),m+=y}function E(x){let _=d,y=new wt,I=new F,v=0,M=x===!0?t:e,B=x===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,p*B,0),f.push(0,B,0),h.push(.5,.5),d++;let S=d;for(let w=0;w<=s;w++){let D=w/s*c+a,L=Math.cos(D),U=Math.sin(D);I.x=M*U,I.y=p*B,I.z=M*L,u.push(I.x,I.y,I.z),f.push(0,B,0),y.x=L*.5+.5,y.y=U*.5*B+.5,h.push(y.x,y.y),d++}for(let w=0;w<s;w++){let b=_+w,D=S+w;x===!0?l.push(D,D+1,b):l.push(D+1,D,b),v+=3}A.addGroup(m,v,x===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class i extends an{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,A;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,h=(o-l)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new ne;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let A=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=A&&(A=l,n.set(1,0,0)),u<=A&&(A=u,n.set(0,1,0)),f<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(he(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,d))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(he(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],h*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,h=A-this.aY;c=f*l-h*u+this.aX,A=f*u+h*l+this.aY}return n.set(c,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends sa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,A){s(o,a,A*(a-r),A*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,A,l,u){let f=(o-r)/A-(a-r)/(A+l)+(a-o)/l,h=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,h*=l,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lf=new F,Nf=new F,zA=new Sh,HA=new Sh,VA=new Sh,Vn=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let A,l;this.closed||a>0?A=s[(a-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),A=Nf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(A.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(l),h);g<1e-4&&(g=1),d<1e-4&&(d=g),p<1e-4&&(p=g),zA.initNonuniformCatmullRom(A.x,u.x,f.x,l.x,d,g,p),HA.initNonuniformCatmullRom(A.y,u.y,f.y,l.y,d,g,p),VA.initNonuniformCatmullRom(A.z,u.z,f.z,l.z,d,g,p)}else this.curveType==="catmullrom"&&(zA.initCatmullRom(A.x,u.x,f.x,l.x,this.tension),HA.initCatmullRom(A.y,u.y,f.y,l.y,this.tension),VA.initCatmullRom(A.z,u.z,f.z,l.z,this.tension));return n.set(zA.calc(c),HA.calc(c),VA.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function QC(i,t){let e=1-i;return e*e*t}function FC(i,t){return 2*(1-i)*i*t}function LC(i,t){return i*i*t}function Ho(i,t,e,n){return QC(i,t)+FC(i,e)+LC(i,n)}function NC(i,t){let e=1-i;return e*e*e*t}function UC(i,t){let e=1-i;return 3*e*e*i*t}function PC(i,t){return 3*(1-i)*i*i*t}function OC(i,t){return i*i*i*t}function Vo(i,t,e,n,s){return NC(i,t)+UC(i,e)+PC(i,n)+OC(i,s)}var Oc=class extends Hn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends Hn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y),Vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kc=class extends Hn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends Hn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends Hn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Hn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y),Ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],A=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uf(a,c.x,A.x,l.x,u.x),Uf(a,c.y,A.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},GC=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Vn,CubicBezierCurve:Oc,CubicBezierCurve3:Gc,EllipseCurve:sa,LineCurve:kc,LineCurve3:zc,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:ra,SplineCurve:Vc});var fs=class i extends Ft{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],A=[],l=1/e,u=new F,f=new wt,h=new F,d=new F,g=new F,p=0,m=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:p=t[C+1].x-t[C].x,m=t[C+1].y-t[C].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:g.normalize(),c.push(g.x,g.y,g.z);break;default:p=t[C+1].x-t[C].x,m=t[C+1].y-t[C].y,h.x=m*1,h.y=-p,h.z=m*0,d.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),c.push(h.x,h.y,h.z),g.copy(d)}for(let C=0;C<=e;C++){let E=n+C*l*s,x=Math.sin(E),_=Math.cos(E);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*_,o.push(u.x,u.y,u.z),f.x=C/e,f.y=y/(t.length-1),a.push(f.x,f.y);let I=c[3*y+0]*x,v=c[3*y+1],M=c[3*y+0]*_;A.push(I,v,M)}}for(let C=0;C<e;C++)for(let E=0;E<t.length-1;E++){let x=E+C*t.length,_=x,y=x+t.length,I=x+t.length+1,v=x+1;r.push(_,y,v),r.push(I,v,y)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class i extends Ft{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),A=a+1,l=c+1,u=t/a,f=e/c,h=[],d=[],g=[],p=[];for(let m=0;m<l;m++){let C=m*f-o;for(let E=0;E<A;E++){let x=E*u-r;d.push(x,-C,0),g.push(0,0,1),p.push(E/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let C=0;C<a;C++){let E=C+A*m,x=C+A*(m+1),_=C+1+A*(m+1),y=C+1+A*m;h.push(E,x,y),h.push(x,_,y)}this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mi=class i extends Ft{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],A=[],l=[],u=t,f=(e-t)/s,h=new F,d=new wt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*o;h.x=u*Math.cos(m),h.y=u*Math.sin(m),c.push(h.x,h.y,h.z),A.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,l.push(d.x,d.y)}u+=f}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let C=m+p,E=C,x=C+n+1,_=C+n+2,y=C+1;a.push(E,x,y),a.push(x,_,y)}}this.setIndex(a),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(A,3)),this.setAttribute("uv",new dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cn=class i extends Ft{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),A=0,l=[],u=new F,f=new F,h=[],d=[],g=[],p=[];for(let m=0;m<=n;m++){let C=[],E=m/n,x=o+E*a,_=t*Math.cos(x),y=Math.sqrt(t*t-_*_),I=0;m===0&&o===0?I=.5/e:m===n&&c===Math.PI&&(I=-.5/e);for(let v=0;v<=e;v++){let M=v/e,B=s+M*r;u.x=-y*Math.cos(B),u.y=_,u.z=y*Math.sin(B),d.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(M+I,1-E),C.push(A++)}l.push(C)}for(let m=0;m<n;m++)for(let C=0;C<e;C++){let E=l[m][C+1],x=l[m][C],_=l[m+1][C],y=l[m+1][C+1];(m!==0||o>0)&&h.push(E,x,y),(m!==n-1||c<Math.PI)&&h.push(x,_,y)}this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class i extends Ft{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],A=[],l=[],u=[],f=new F,h=new F,d=new F;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let m=0;m<=s;m++){let C=m/s*r;h.x=(t+e*Math.cos(p))*Math.cos(C),h.y=(t+e*Math.cos(p))*Math.sin(C),h.z=e*Math.sin(p),A.push(h.x,h.y,h.z),f.x=t*Math.cos(C),f.y=t*Math.sin(C),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),u.push(m/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let m=(s+1)*g+p-1,C=(s+1)*(g-1)+p-1,E=(s+1)*(g-1)+p,x=(s+1)*g+p;c.push(m,C,x),c.push(C,E,x)}this.setIndex(c),this.setAttribute("position",new dt(A,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class i extends Ft{constructor(t=new ra(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,A=new wt,l=new F,u=[],f=[],h=[],d=[];g(),this.setIndex(d),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(h,2));function g(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),C(),m()}function p(E){l=t.getPointAt(E/e,l);let x=o.normals[E],_=o.binormals[E];for(let y=0;y<=s;y++){let I=y/s*Math.PI*2,v=Math.sin(I),M=-Math.cos(I);c.x=M*x.x+v*_.x,c.y=M*x.y+v*_.y,c.z=M*x.z+v*_.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){let _=(s+1)*(E-1)+(x-1),y=(s+1)*E+(x-1),I=(s+1)*E+x,v=(s+1)*(E-1)+x;d.push(_,y,v),d.push(y,I,v)}}function C(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)A.x=E/e,A.y=x/s,h.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new GC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function Pf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kC(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var bd={clone:rr,merge:xn},zC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zC,this.fragmentShader=HC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=kC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kc=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vs=class extends Jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ee=class extends si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var we=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xr=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:WA,endingEnd:WA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qA:r=t,a=2*e-n;break;case JA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qA:o=t,c=2*n-e;break;case JA:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let A=(n-e)*.5,l=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,d=(n-e)/(s-e),g=d*d,p=g*d,m=-f*p+2*f*g-f*d,C=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*d+1,E=(-1-h)*p+(1.5+h)*g+.5*d,x=h*p-h*g;for(let _=0;_!==a;++_)r[_]=m*o[l+_]+C*o[A+_]+E*o[c+_]+x*o[u+_];return r}},qc=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==a;++f)r[f]=o[A+f]*u+o[c+f]*l;return r}},Jc=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xc=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let d=(n-e)/(s-e),g=1-d;for(let p=0;p!==a;++p)r[p]=o[A+p]*g+o[c+p]*d;return r}let f=a*2,h=t-1;for(let d=0;d!==a;++d){let g=o[A+d],p=o[c+d],m=h*f+d*2,C=u[m],E=u[m+1],x=t*f+d*2,_=l[x],y=l[x+1],I=KC(n,e,C,_,s);r[d]=Td(I,g,E,y,p)}return r}};function Td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function VC(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function KC(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Td(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=VC(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xc(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Fc:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case YA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return YA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xc(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xc(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ZI(s))for(let a=0,c=s.length;a!==c;++a){let A=s[a];if(isNaN(A)){Xt("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,A=t[a],l=t[a+1];if(A!==l&&(a!==1||A!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,h=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[f+d]||g!==e[h+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,A=0;A!==n;++A)e[c+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Fc;var ps=class extends Ln{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ko;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="color";var jc=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="number";var $c=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),A=t*a;for(let l=A+a;A!==l;A+=4)Ie.slerpFlat(r,0,o,A-a,o,A,c);return r}},oa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ln{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ko;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var Lr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(kf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!kf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return A.push(l,u),this},this.removeHandler=function(l){let u=A.indexOf(l);return u!==-1&&A.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=A.length;u<f;u+=2){let h=A[u],d=A[u+1];if(h.global&&(h.lastIndex=0),h.test(l))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new el,Pi=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},ZA=class extends Error{constructor(t,e){super(t),this.response=e}},Ks=class extends Pi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Lr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Fi[t]!==void 0){Fi[t].push({onLoad:e,onProgress:n,onError:s});return}Fi[t]=[],Fi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&Jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let l=Fi[t],u=A.body.getReader(),f=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0,g=0,p=new ReadableStream({start(m){C();function C(){u.read().then(({done:E,value:x})=>{if(E)m.close();else{g+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:d,loaded:g,total:h});for(let y=0,I=l.length;y<I;y++){let v=l[y];v.onProgress&&v.onProgress(_)}m.enqueue(x),C()}},E=>{m.error(E)})}}});return new Response(p)}else throw new ZA(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(c){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return A.json();default:if(a==="")return A.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return A.arrayBuffer().then(d=>h.decode(d))}}}).then(A=>{Lr.add(`file:${t}`,A);let l=Fi[t];delete Fi[t];for(let u=0,f=l.length;u<f;u++){let h=l[u];h.onLoad&&h.onLoad(A)}}).catch(A=>{let l=Fi[t];if(l===void 0)throw this.manager.itemError(t),A;delete Fi[t];for(let u=0,f=l.length;u<f;u++){let h=l[u];h.onError&&h.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,nl=class extends Pi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Lr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Rr.get(o);u===void 0&&(u=[],Rr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Or("img");function c(){l(),e&&e(this);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let h=u[f];h.onLoad&&h.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function A(u){l(),s&&s(u),Lr.remove(`image:${t}`);let f=Rr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onError&&d.onError(u)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Lr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ys=class extends Pi{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new nl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},aa=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},KA=new ne,zf=new F,Hf=new F,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),Hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){KA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(KA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(KA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=new F,Ec=new Ie,ui=new F,Oi=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,Ec,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Ec,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_c,Ec,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Ec,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new F,Vf=new wt,Kf=new wt,vn=class extends Oi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Vf,Kf),e.subVectors(Kf,Vf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/A,s*=o.width/c,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var la=class extends Oi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jA=class extends il{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new jA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},qs=class extends zs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Dr=-90,Qr=1,Zr=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Dr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new vn(Dr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new vn(Dr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new vn(Dr,Qr,t,e);a.layers=this.layers,this.add(a);let c=new vn(Dr,Qr,t,e);c.layers=this.layers,this.add(c);let A=new vn(Dr,Qr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let A of e)this.remove(A);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,A,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,f,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},sl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",YC=new RegExp("["+bh+"]","g"),Th="[^"+bh+"]",WC="[^"+bh.replace("\\.","")+"]",qC=/((?:WC+[\/:])*)/.source.replace("WC",Th),JC=/(WCOD+)?/.source.replace("WCOD",WC),XC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),ZC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),jC=new RegExp("^"+qC+JC+XC+ZC+"$"),$C=["material","materials","bones","map"],yc=["__proto__","constructor","prototype"],$A=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(YC,"")}static parseTrackName(t){let e=jC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$C.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yc.includes(n)||yc.includes(e.objectIndex)||yc.includes(s)||yc.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===A){A=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=$A;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UB=new Float32Array(1);var Yf=new ne,ha=class{constructor(t,e,n=0,s=1/0){this.ray=new Yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(t,e=!0,n=[]){return th(t,this,n,e),n.sort(Wf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,n,e);return n.sort(Wf),n}};function Wf(i,t){return i.distance-t.distance}function th(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],t,e,!0)}}var eh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},qf=new wt,ua=class{constructor(t=new wt(1/0,1/0),e=new wt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Rh(i,t,e,n){let s=tx(n);switch(e){case mh:return i*t;case He:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case ln:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case $s:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case Is:case ki:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case zi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case tr:return Math.max(i,16)*Math.max(t,8)/4;case so:case Cs:return Math.max(i,8)*Math.max(t,8)/2;case ro:case er:case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xs:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _s:case Bl:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sr:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tx(i){switch(i){case Zt:case ph:return{byteLength:1,components:1};case Gi:case gh:case $e:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case oi:case ol:case We:return{byteLength:4,components:1};case no:case io:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $d(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rx(i){let t=new WeakMap;function e(c,A){let l=c.array,u=c.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(A,h),i.bufferData(A,l,u),c.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,A,l){let u=A.array,f=A.updateRanges;if(i.bindBuffer(l,c),f.length===0)i.bufferSubData(l,0,u);else{f.sort(s);let h=0;for(let d=1;d<f.length;d++){let g=f[h],p=f[d];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++h,f[h]=p)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let p=f[d];i.bufferSubData(l,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(c,A){return c.start-A.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let A=t.get(c);A&&(i.deleteBuffer(A.buffer),t.delete(c))}function a(c,A){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,A));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,A),l.version=c.version}}return{get:r,remove:o,update:a}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ANISOTROPY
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C1=`#if defined( USE_MORPHCOLORS )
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
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,b1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,E_=`#define LAMBERT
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
}`,y_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
}`,R_=`#define TOON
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
}`,D_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:cx,alphamap_pars_fragment:lx,alphatest_fragment:Ax,alphatest_pars_fragment:hx,aomap_fragment:ux,aomap_pars_fragment:fx,batching_pars_vertex:dx,batching_vertex:px,begin_vertex:gx,beginnormal_vertex:mx,bsdfs:Ix,iridescence_fragment:Cx,bumpmap_pars_fragment:xx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:yx,clipping_planes_vertex:vx,color_fragment:Bx,color_pars_fragment:Mx,color_pars_vertex:Sx,color_vertex:wx,common:bx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Dx,emissivemap_fragment:Qx,emissivemap_pars_fragment:Fx,colorspace_fragment:Lx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Px,envmap_pars_fragment:Ox,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:Zx,envmap_vertex:kx,fog_vertex:zx,fog_pars_vertex:Hx,fog_fragment:Vx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Wx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Xx,lights_toon_fragment:jx,lights_toon_pars_fragment:$x,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:h1,map_fragment:u1,map_pars_fragment:f1,map_particle_fragment:d1,map_particle_pars_fragment:p1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:m1,morphinstance_vertex:I1,morphcolor_vertex:C1,morphnormal_vertex:x1,morphtarget_pars_vertex:_1,morphtarget_vertex:E1,normal_fragment_begin:y1,normal_fragment_maps:v1,normal_pars_fragment:B1,normal_pars_vertex:M1,normal_vertex:S1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:b1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:D1,opaque_fragment:Q1,packing:F1,premultiplied_alpha_fragment:L1,project_vertex:N1,dithering_fragment:U1,dithering_pars_fragment:P1,roughnessmap_fragment:O1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:z1,shadowmap_vertex:H1,shadowmask_pars_fragment:V1,skinbase_vertex:K1,skinning_pars_vertex:Y1,skinning_vertex:W1,skinnormal_vertex:q1,specularmap_fragment:J1,specularmap_pars_fragment:X1,tonemapping_fragment:Z1,tonemapping_pars_fragment:j1,transmission_fragment:$1,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:c_,cube_vert:l_,cube_frag:A_,depth_vert:h_,depth_frag:u_,distance_vert:f_,distance_frag:d_,equirect_vert:p_,equirect_frag:g_,linedashed_vert:m_,linedashed_frag:I_,meshbasic_vert:C_,meshbasic_frag:x_,meshlambert_vert:__,meshlambert_frag:E_,meshmatcap_vert:y_,meshmatcap_frag:v_,meshnormal_vert:B_,meshnormal_frag:M_,meshphong_vert:S_,meshphong_frag:w_,meshphysical_vert:b_,meshphysical_frag:T_,meshtoon_vert:R_,meshtoon_frag:D_,points_vert:Q_,points_frag:F_,shadow_vert:L_,shadow_frag:N_,sprite_vert:U_,sprite_frag:P_},ya=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Xs});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Le&&(e.minFilter=Ae),new Zr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Yt(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tl(i,t,e){return new ya(i,{minFilter:Le,generateMipmaps:t,type:$e,colorSpace:Gs,depthBuffer:e})}function go(i,t,e){return new De({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:je,blending:Xs,depthTest:!1,depthWrite:!1})}function Dd(i){return go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qd(i){return go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O_=256,Fd=256,G_=512,Fh=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xa(6/r),16),O_),a=Math.min(2*o,Fd),c=2/a,A=2/o,l=Math.max(Math.sqrt(Math.max(r*r-A*A/3-c*c/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tl(o,!1,!1),n.texture.minFilter=Ae);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=k_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xa(s),Fd),G_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function k_(){return go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Ei={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ei.physical={uniforms:xn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Sl={r:0,b:0,g:0},z_=new ne,tp=new $t;tp.set(-1,0,0,0,1,0,0,0,1);function H_(i,t,e,n,s,r){let o=new xt(0),a=s===!0?0:1,c,A,l=null,u=0,f=null,h=new WeakMap,d=null;function g(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let I=y.mapping;(I===Ci||I===ms||I===ma||I===Ia)&&_.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(_):y=t.get(y)}return y}function p(_){let y=_.background,I=h.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},h.set(_,I));let v=_.backgroundBlurriness;if(I.texture!==y||I.version!==y.pmremVersion||I.blurriness!==v){let M=y.image;if(!(M&&(y.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;d===null&&(d=new Fh(i)),I.renderTarget=d.fromTexture(y,v,I.renderTarget),I.texture!==y&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),y.addEventListener("dispose",I.onTextureDispose),I.texture=y),I.version=y.pmremVersion,I.blurriness=v}return I.renderTarget.texture}function m(_){let y=!1,I=g(_);I===null?E(o,a):I&&I.isColor&&(E(I,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(_,y){let I=g(y);I&&I.isCubeTexture?(A===void 0&&(A=new Yt(new Bn(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:rr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(v,M,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(y.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(tp),A.material.toneMapped=fe.getTransfer(I.colorSpace)!==_e,(l!==I||u!==I.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,l=I,u=I.version,f=i.toneMapping),A.layers.enableAll(),_.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Yt(new Cn(2,2),new De({name:"BackgroundMaterial",uniforms:rr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(I.colorSpace)!==_e,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(l!==I||u!==I.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=I,u=I.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function E(_,y){_.getRGB(Sl,wh(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,r)}function x(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,E(o,a)},render:m,addToRenderList:C,dispose:x}}function V_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,w,b,D,L){let U=!1,N=u(S,D,b,w);r!==N&&(r=N,A(r.object)),U=h(S,D,b,L),U&&d(S,D,b,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(S,w,b,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function A(S){return i.bindVertexArray(S)}function l(S){return i.deleteVertexArray(S)}function u(S,w,b,D){let L=D.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let N=S.isInstancedMesh===!0?S.id:0,H=U[N];H===void 0&&(H={},U[N]=H);let G=H[b.id];G===void 0&&(G={},H[b.id]=G);let K=G[L];return K===void 0&&(K=f(c()),G[L]=K),K}function f(S){let w=[],b=[],D=[];for(let L=0;L<e;L++)w[L]=0,b[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:b,attributeDivisors:D,object:S,attributes:{},index:null}}function h(S,w,b,D){let L=r.attributes,U=w.attributes,N=0,H=b.getAttributes();for(let G in H)if(H[G].location>=0){let Z=L[G],et=U[G];if(et===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),Z===void 0||Z.attribute!==et||et&&Z.data!==et.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function d(S,w,b,D){let L={},U=w.attributes,N=0,H=b.getAttributes();for(let G in H)if(H[G].location>=0){let Z=U[G];Z===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let et={};et.attribute=Z,Z&&Z.data&&(et.data=Z.data),L[G]=et,N++}r.attributes=L,r.attributesNum=N,r.index=D}function g(){let S=r.newAttributes;for(let w=0,b=S.length;w<b;w++)S[w]=0}function p(S){m(S,0)}function m(S,w){let b=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;b[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),L[S]!==w&&(i.vertexAttribDivisor(S,w),L[S]=w)}function C(){let S=r.newAttributes,w=r.enabledAttributes;for(let b=0,D=w.length;b<D;b++)w[b]!==S[b]&&(i.disableVertexAttribArray(b),w[b]=0)}function E(S,w,b,D,L,U,N){N===!0?i.vertexAttribIPointer(S,w,b,L,U):i.vertexAttribPointer(S,w,b,D,L,U)}function x(S,w,b,D){g();let L=D.attributes,U=b.getAttributes(),N=w.defaultAttributeValues;for(let H in U){let G=U[H];if(G.location>=0){let K=L[H];if(K===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let Z=K.normalized,et=K.itemSize,ot=t.get(K);if(ot===void 0)continue;let k=ot.buffer,P=ot.type,V=ot.bytesPerElement,j=P===i.INT||P===i.UNSIGNED_INT||K.gpuType===ol;if(K.isInterleavedBufferAttribute){let q=K.data,it=q.isInterleavedBuffer===!0?q.stride:q.itemSize,gt=K.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,q.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ct=0;ct<G.locationSize;ct++)E(G.location+ct,et/G.locationSize,P,Z,it*V,(gt+et/G.locationSize*ct)*V,j)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)m(G.location+q,K.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<G.locationSize;q++)p(G.location+q);i.bindBuffer(i.ARRAY_BUFFER,k);for(let q=0;q<G.locationSize;q++)E(G.location+q,et/G.locationSize,P,Z,et*V,et/G.locationSize*q*V,j)}}else if(N!==void 0){let Z=N[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}C()}function _(){M();for(let S in n){let w=n[S];for(let b in w){let D=w[b];for(let L in D){let U=D[L];for(let N in U)l(U[N].object),delete U[N];delete D[L]}}delete n[S]}}function y(S){if(n[S.id]===void 0)return;let w=n[S.id];for(let b in w){let D=w[b];for(let L in D){let U=D[L];for(let N in U)l(U[N].object),delete U[N];delete D[L]}}delete n[S.id]}function I(S){for(let w in n){let b=n[w];for(let D in b){let L=b[D];if(L[S.id]===void 0)continue;let U=L[S.id];for(let N in U)l(U[N].object),delete U[N];delete L[S.id]}}}function v(S){for(let w in n){let b=n[w],D=S.isInstancedMesh===!0?S.id:0,L=b[D];if(L!==void 0){for(let U in L){let N=L[U];for(let H in N)l(N[H].object),delete N[H];delete L[U]}delete b[D],Object.keys(b).length===0&&delete n[w]}}}function M(){B(),o=!0,r!==s&&(r=s,A(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:p,disableUnusedAttributes:C}}function K_(i,t,e){let n;function s(c){n=c}function r(c,A){i.drawArrays(n,c,A),e.update(A,n,1)}function o(c,A,l){l!==0&&(i.drawArraysInstanced(n,c,A,l),e.update(A,n,l))}function a(c,A,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,A,0,l);let f=0;for(let h=0;h<l;h++)f+=A[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==tn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let v=I===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Zt&&I!==We&&!v&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",l=c(A);l!==A&&(Jt("WebGLRenderer:",A,"not supported, using",l,"instead."),A=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:x,maxSamples:_,samples:y}}function W_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||s;return s=f,n=u.length,h},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,h){let d=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!p)r?l(null):A();else{let C=r?0:n,E=C*4,x=m.clippingState||null;c.value=x,x=l(d,f,E,h);for(let _=0;_!==E;++_)x[_]=e[_];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=C}};function A(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,h,d){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,d!==!0||p===null){let m=h+g*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=h;E!==g;++E,x+=4)o.copy(u[E]).applyMatrix4(C,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Ld=256,q_=3,J_=20,ep=256,np=16,X_=3,Z_=new F,j_=new xt,Rl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z_}=r,c=this._renderer;this._setSize(o);let A=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,d=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(j_));let p=new Zr(n,s,l);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=d,t.background=g,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,xa(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===ms?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tl(t,!1,!1),n=Math.log2(t)-q_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$_(),this._integrationMaterial=tE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-X_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ep*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=eE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $_(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function tE(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:np}},`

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
	`)}function eE(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function nE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===ma||h===Ia)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let g=new ya(d.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",A),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,d=h===ma||h===Ia,g=h===Ci||h===ms;if(d||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Rl(i)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let C=f.image;return d&&C&&C.height>0||g&&C&&c(C)?(n===null&&(n=new Rl(i)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",l),p.texture):null}}}return f}function a(f,h){return h===ma?f.mapping=Ci:h===Ia&&(f.mapping=ms),f}function c(f){let h=0,d=6;for(let g=0;g<d;g++)f[g]!==void 0&&h++;return h===d}function A(f){let h=f.target;h.removeEventListener("dispose",A);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function l(f){let h=f.target;h.removeEventListener("dispose",l);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function iE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function sE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function A(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function l(d){let g=d.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function u(d){let g=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let C=g!==null?g.count:p.count-1,E=p.count>=65535?Kr:hs,x=new E(Math.ceil(C/3)*6,1),_=x.array;if(g!==null){let I=g.array;m=g.version;for(let v=0,M=0;v<C;v+=3){let B=I[v+0],S=I[v+1],w=I[v+2];_[M++]=B,_[M++]=S,_[M++]=S,_[M++]=w,_[M++]=w,_[M++]=B}}else{m=p.version;for(let I=0,v=0;I<C;I+=3){let M=I+0,B=I+1,S=I+2;_[v++]=M,_[v++]=B,_[v++]=B,_[v++]=S,_[v++]=S,_[v++]=M}}x.version=m;let y=r.get(d);y&&t.remove(y),r.set(d,x)}function f(d){let g=r.get(d);if(g){let p=d.index;p!==null&&g.version<p.version&&u(d)}else u(d);return r.get(d)}function h(){for(let d in s){let g=s[d].deref();g!==void 0&&c(g)}}return{get:A,update:l,getWireframeAttribute:f,dispose:h}}function rE(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function A(u,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,u*o,h),e.update(f,n,h))}function l(u,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,h);let g=0;for(let p=0;p<h;p++)g+=f[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=A,this.renderMultiDraw=l}function oE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function aE(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let A=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;h===!0&&(E=1),d===!0&&(E=2),g===!0&&(E=3);let x=a.attributes.position.count*E,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*_*4*u),I=new Wo(y,x,_,u);I.type=We,I.needsUpdate=!0;let v=E*4;for(let B=0;B<u;B++){let S=p[B],w=m[B],b=C[B],D=x*_*4*B;for(let L=0;L<S.count;L++){let U=L*v;h===!0&&(s.fromBufferAttribute(S,L),y[D+U+0]=s.x,y[D+U+1]=s.y,y[D+U+2]=s.z,y[D+U+3]=0),d===!0&&(s.fromBufferAttribute(w,L),y[D+U+4]=s.x,y[D+U+5]=s.y,y[D+U+6]=s.z,y[D+U+7]=0),g===!0&&(s.fromBufferAttribute(b,L),y[D+U+8]=s.x,y[D+U+9]=s.y,y[D+U+10]=s.z,y[D+U+11]=b.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new wt(x,_)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let g=0;g<A.length;g++)h+=A[g];let d=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",A)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cE(i,t,e,n,s){let r=new WeakMap;function o(A){let l=s.render.frame,u=A.geometry,f=t.get(A,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",c)===!1&&A.addEventListener("dispose",c),r.get(A)!==l&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,l))),A.isSkinnedMesh){let h=A.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function a(){r=new WeakMap}function c(A){let l=A.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}var lE={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function AE(i,t,e,n,s,r){let o=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,A=null,l=new Ft;l.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Yt(l,u),h=new la(-1,1,1,-1,0,1),d=null,g=null,p=!1,m,C=null,E=[],x=!1,_=performance.now();this.setSize=function(y,I){o.setSize(y,I),a!==null&&a.setSize(y,I),c!==null&&c.setSize(y,I);for(let v=0;v<E.length;v++){let M=E[v];M.setSize&&M.setSize(y,I)}},this.setEffects=function(y){E=y,x=E.length>0&&E[0].isRenderPass===!0;let I=o.width,v=o.height;E.length>0&&a===null&&(a=new An(I,v,{type:$e,depthBuffer:!1,stencilBuffer:!1}),c=new An(I,v,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(B=>B.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&A===null&&(A=new Ui(I,v),r===!0&&(A.format=xi,A.type=js)),o.dispose(),o.depthTexture=M?A:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let B=0;B<E.length;B++){let S=E[B];S.setSize&&S.setSize(I,v),M&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(A)}},this.begin=function(y,I){if(p||y.toneMapping===Ii&&E.length===0)return!1;if(C=I,I!==null){let v=I.width,M=I.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Ii,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=m,p=!0;let I=performance.now(),v=(I-_)/1e3;_=I;let M=o,B=a;for(let S=0;S<E.length;S++){let w=E[S];w.enabled!==!1&&(w.render(y,B,M,v),w.needsSwap!==!1&&(M=B,B=B===a?c:a))}if(d!==y.outputColorSpace||g!==y.toneMapping){d=y.outputColorSpace,g=y.toneMapping,u.defines={},fe.getTransfer(d)===_e&&(u.defines.SRGB_TRANSFER="");let S=lE[g];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(C),y.render(f,h),C=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A!==null&&A.dispose(),l.dispose(),u.dispose()}}var ip=new Ke,sp=new Ui(1,1),rp=new ta(1),op=new Wo,ap=new zr,cp=new $o,Nd=[],Ud=[],Pd=new Float32Array(16),Od=new Float32Array(9),Gd=new Float32Array(4);function mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function uE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function fE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function dE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function pE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),sn(e,n)}}function gE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),sn(e,n)}}function mE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),sn(e,n)}}function IE(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function CE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function xE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function _E(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function EE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function vE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function BE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=_h,i.needsUpdate=!0),i}function ME(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(sp):r=ip,e.setTexture2D(t||r,s)}function SE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ap,s)}function wE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(rp):r=cp,e.setTextureCube(t||r,s)}function bE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||op,s)}function TE(i){switch(i){case 5126:return hE;case 35664:return uE;case 35665:return fE;case 35666:return dE;case 35674:return pE;case 35675:return gE;case 35676:return mE;case 5124:case 35670:return IE;case 35667:case 35671:return CE;case 35668:case 35672:return xE;case 35669:case 35673:return _E;case 5125:return EE;case 36294:return yE;case 36295:return vE;case 36296:return BE;case 35678:case 36198:case 36298:case 36306:case 35682:return ME;case 35679:case 36299:case 36307:return SE;case 35680:case 36300:case 36308:case 36293:return wE;case 36289:case 36303:case 36311:case 36292:return bE}}function RE(i,t){i.uniform1fv(this.addr,t)}function DE(i,t){let e=mo(t,this.size,2);i.uniform2fv(this.addr,e)}function QE(i,t){let e=mo(t,this.size,3);i.uniform3fv(this.addr,e)}function FE(i,t){let e=mo(t,this.size,4);i.uniform4fv(this.addr,e)}function LE(i,t){let e=mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function NE(i,t){let e=mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function UE(i,t){let e=mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function PE(i,t){i.uniform1iv(this.addr,t)}function OE(i,t){i.uniform2iv(this.addr,t)}function GE(i,t){i.uniform3iv(this.addr,t)}function kE(i,t){i.uniform4iv(this.addr,t)}function zE(i,t){i.uniform1uiv(this.addr,t)}function HE(i,t){i.uniform2uiv(this.addr,t)}function VE(i,t){i.uniform3uiv(this.addr,t)}function KE(i,t){i.uniform4uiv(this.addr,t)}function YE(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(sp):o=ip;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function WE(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ap,r[o])}function qE(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(rp):o=cp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function JE(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||op,r[o])}function XE(i){switch(i){case 5126:return RE;case 35664:return DE;case 35665:return QE;case 35666:return FE;case 35674:return LE;case 35675:return NE;case 35676:return UE;case 5124:case 35670:return PE;case 35667:case 35671:return OE;case 35668:case 35672:return GE;case 35669:case 35673:return kE;case 5125:return zE;case 36294:return HE;case 36295:return VE;case 36296:return KE;case 35678:case 36198:case 36298:case 36306:case 35682:return YE;case 35679:case 36299:case 36307:return WE;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return JE}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=TE(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=XE(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function ZE(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],c=r[2]==="]",A=r[3];if(c&&(a=a|0),A===void 0||A==="["&&o+2===s){kd(e,A===void 0?new Lh(a,i,t):new Nh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Uh(a),kd(e,u)),e=u}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ZE(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jE=37297,$E=0;function ty(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hd=new $t;function ey(i){fe._getMatrix(Hd,fe.workingColorSpace,i);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ty(i.getShaderSource(t),a)}else return r}function ny(i,t){let e=ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iy={[oh]:"Linear",[ah]:"Reinhard",[ch]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[Ah]:"Custom"};function sy(i,t){let e=iy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new F;function ry(){fe.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function Kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(ly,Ay)}function Ay(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(hy,uy)}function uy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var fy={[Js]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function dy(i){return fy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var py={[ms]:"ENVMAP_MODE_REFRACTION"};function gy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":py[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[ga]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function Iy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":my[i.combine]||"ENVMAP_BLENDING_NONE"}function Cy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dy(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=gy(e),u=Iy(e),f=oy(e),h=ay(r),d=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ea).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(g=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,ny("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Ph(o),o=Kd(o,e),o=Yd(o,e),a=Ph(a),a=Kd(a,e),a=Yd(a,e),o=Wd(o),a=Wd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=m+g+o,E=m+p+a,x=zd(s,s.VERTEX_SHADER,C),_=zd(s,s.FRAGMENT_SHADER,E);s.attachShader(d,x),s.attachShader(d,_),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(B){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(d)||"",w=s.getShaderInfoLog(x)||"",b=s.getShaderInfoLog(_)||"",D=S.trim(),L=w.trim(),U=b.trim(),N=!0,H=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,_);else{let G=Vd(s,x,"vertex"),K=Vd(s,_,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+D+`
`+G+`
`+K)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(L===""||U==="")&&(H=!1);H&&(B.diagnostics={runnable:N,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(x),s.deleteShader(_),I=new po(s,d),v=cy(s,d)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(d,jE)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$E++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=_,this}var xy=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=xy++,this.code=t,this.usedTimes=0}};function _y(i){return i===ln||i===ir||i===sr}function Ey(i,t,e,n,s,r){let o=new Hr,a=new Oh,c=new Set,A=[],l=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(I){return c.add(I),I===0?"uv":`uv${I}`}function d(I,v,M,B,S,w){let b=B.fog,D=S.geometry,L=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,U=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,N=t.get(I.envMap||L,U),H=f[I.type],G=n.precision;I.precision!==null&&(G=n.getMaxPrecision(I.precision),G!==I.precision&&Jt("WebGLProgram.getParameters:",I.precision,"not supported, using",G,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=K!==void 0?K.length:0,et=0;D.morphAttributes.position!==void 0&&(et=1),D.morphAttributes.normal!==void 0&&(et=2),D.morphAttributes.color!==void 0&&(et=3);let ot,k,P,V;if(H){let yt=Ei[H];ot=yt.vertexShader,k=yt.fragmentShader}else{ot=I.vertexShader,k=I.fragmentShader;let yt=a.getVertexShaderStage(I),le=a.getFragmentShaderStage(I);a.update(I,yt,le),P=yt.id,V=le.id}let j=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),it=S.isInstancedMesh===!0,gt=S.isBatchedMesh===!0,ct=!!I.map,It=!!I.matcap,Dt=!!N,Rt=Dt&&N.isPMREMTexture===!0,Mt=!!I.aoMap,Kt=!!I.lightMap,te=!!I.bumpMap&&I.wireframe===!1,re=!!I.normalMap,Ge=!!I.displacementMap,Pt=!!I.emissiveMap,Qe=!!I.metalnessMap,ve=!!I.roughnessMap,Be=I.anisotropy>0,Y=I.clearcoat>0,Ce=I.diffuseRoughness>0,Vt=I.dispersion>0,jt=I.retroreflectivity>0,At=I.iridescence>0,ee=I.sheen>0,vt=I.transmission>0,Lt=Be&&!!I.anisotropyMap,Q=Y&&!!I.clearcoatMap,T=Y&&!!I.clearcoatNormalMap,z=Y&&!!I.clearcoatRoughnessMap,nt=Ce&&!!I.diffuseRoughnessMap,st=At&&!!I.iridescenceMap,ut=At&&!!I.iridescenceThicknessMap,pt=ee&&!!I.sheenColorMap,rt=ee&&!!I.sheenRoughnessMap,tt=!!I.specularMap,lt=!!I.specularColorMap,St=!!I.specularIntensityMap,O=vt&&!!I.transmissionMap,at=vt&&!!I.thicknessMap,ht=!!I.gradientMap,mt=!!I.alphaMap,Ct=I.alphaTest>0,Bt=!!I.alphaHash,Wt=!!I.extensions,ft=Ii;I.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ae=Rt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ut={shaderID:H,shaderType:I.type,shaderName:I.name,vertexShader:ot,fragmentShader:k,defines:I.defines,customVertexShaderID:P,customFragmentShaderID:V,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:G,batching:gt,batchingColor:gt&&S._colorsTexture!==null,instancing:it,instancingColor:it&&S.instanceColor!==null,instancingMorph:it&&S.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ct,matcap:It,envMap:Dt,envMapMode:Dt&&N.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?ae.length-1:null,envMapSize:Rt?ae[0].width:null,aoMap:Mt,lightMap:Kt,bumpMap:te,normalMap:re,displacementMap:Ge,emissiveMap:Pt,normalMapObjectSpace:re&&I.normalMapType===md,normalMapTangentSpace:re&&I.normalMapType===fo,packedNormalMap:re&&I.normalMapType===fo&&_y(I.normalMap.format),metalnessMap:Qe,roughnessMap:ve,anisotropy:Be,anisotropyMap:Lt,clearcoat:Y,clearcoatMap:Q,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:Ce,diffuseRoughnessMap:nt,dispersion:Vt,retroreflection:jt,iridescence:At,iridescenceMap:st,iridescenceThicknessMap:ut,sheen:ee,sheenColorMap:pt,sheenRoughnessMap:rt,specularMap:tt,specularColorMap:lt,specularIntensityMap:St,transmission:vt,transmissionMap:O,thicknessMap:at,gradientMap:ht,opaque:I.transparent===!1&&I.blending===$r&&I.alphaToCoverage===!1,alphaMap:mt,alphaTest:Ct,alphaHash:Bt,combine:I.combine,mapUv:ct&&h(I.map.channel),aoMapUv:Mt&&h(I.aoMap.channel),lightMapUv:Kt&&h(I.lightMap.channel),bumpMapUv:te&&h(I.bumpMap.channel),normalMapUv:re&&h(I.normalMap.channel),displacementMapUv:Ge&&h(I.displacementMap.channel),emissiveMapUv:Pt&&h(I.emissiveMap.channel),metalnessMapUv:Qe&&h(I.metalnessMap.channel),roughnessMapUv:ve&&h(I.roughnessMap.channel),anisotropyMapUv:Lt&&h(I.anisotropyMap.channel),clearcoatMapUv:Q&&h(I.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&h(I.diffuseRoughnessMap.channel),iridescenceMapUv:st&&h(I.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&h(I.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&h(I.sheenColorMap.channel),sheenRoughnessMapUv:rt&&h(I.sheenRoughnessMap.channel),specularMapUv:tt&&h(I.specularMap.channel),specularColorMapUv:lt&&h(I.specularColorMap.channel),specularIntensityMapUv:St&&h(I.specularIntensityMap.channel),transmissionMapUv:O&&h(I.transmissionMap.channel),thicknessMapUv:at&&h(I.thicknessMap.channel),alphaMapUv:mt&&h(I.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(re||Be),vertexNormals:!!D.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!D.attributes.uv&&(ct||mt),fog:!!b,useFog:I.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||D.attributes.normal===void 0&&re===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:et,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:ct&&I.map.isVideoTexture===!0&&fe.getTransfer(I.map.colorSpace)===_e,decodeVideoTextureEmissive:Pt&&I.emissiveMap.isVideoTexture===!0&&fe.getTransfer(I.emissiveMap.colorSpace)===_e,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===ie,flipSided:I.side===je,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Wt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&I.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function g(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let M in I.defines)v.push(M),v.push(I.defines[M]);return I.isRawShaderMaterial===!1&&(p(v,I),m(v,I)),v.push(I.customProgramCacheKey),v.join()}function p(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapPMREM),I.push(v.envMapMaxLod),I.push(v.envMapSize),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.diffuseRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.numSunLights),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numSunLightShadows),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbeGrids),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function m(I,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function C(I){let v=f[I.type],M;if(v){let B=Ei[v];M=bd.clone(B.uniforms)}else M=I.uniforms;return M}function E(I,v){let M=l.get(v);return M!==void 0?++M.usedTimes:(M=new Cy(i,v,I,s),A.push(M),l.set(v,M)),M}function x(I){if(--I.usedTimes===0){let v=A.indexOf(I);A[v]=A[A.length-1],A.pop(),l.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function y(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:C,acquireProgram:E,releaseProgram:x,releaseShaderCache:_,programs:A,dispose:y}}function yy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,d,g,p,m){let C=i[t];return C===void 0?(C={id:f.id,object:f,geometry:h,material:d,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},i[t]=C):(C.id=f.id,C.object=f,C.geometry=h,C.material=d,C.materialVariant=o(f),C.groupOrder=g,C.renderOrder=f.renderOrder,C.z=p,C.group=m),t++,C}function c(f,h,d,g,p,m,C){C.reversedDepth===!0&&(p=-p);let E=a(f,h,d,g,p,m);d.transmission>0?n.push(E):d.transparent===!0?s.push(E):e.push(E)}function A(f,h,d,g,p,m){let C=a(f,h,d,g,p,m);d.transmission>0?n.unshift(C):d.transparent===!0?s.unshift(C):e.unshift(C)}function l(f,h){e.length>1&&e.sort(f||vy),n.length>1&&n.sort(h||Jd),s.length>1&&s.sort(h||Jd)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:A,finish:u,sort:l}}function By(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xd,i.set(n,[o])):s>=r.length?(o=new Xd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function My(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new xt};break;case"SpotLight":e={position:new F,direction:new F,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wy=0;function by(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ty(i){let t=new My,e=Sy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ne,o=new ne;function a(A){let l=0,u=0,f=0,h=0,d=0,g=0,p=0,m=0,C=0,E=0,x=0,_=0,y=0,I=0,v=0,M=0;A.sort(by);for(let S=0,w=A.length;S<w;S++){let b=A[S],D=b.color,L=b.intensity,U=b.distance,N=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ln?N=b.shadow.map.texture:N=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)l+=D.r*L,u+=D.g*L,f+=D.b*L;else if(b.isSunLight){let H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,K=e.get(b);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[d]=K,n.sunShadowMap[d]=N;let Z=G.getViewportCount();for(let et=0;et<Z;et++)n.sunShadowMatrix[g+et]=G.getMatrix(et),n.sunShadowCascade[g+et]=G._cascadeData[et];g+=Z,d++}n.sun[h]=H,h++}else if(b.isDirectionalLight){let H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,K=e.get(b);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=b.shadow.matrix,_++}n.directional[p]=H,p++}else if(b.isSpotLight){let H=t.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(D).multiplyScalar(L),H.distance=U,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,n.spot[C]=H;let G=b.shadow;if(b.map&&(n.spotLightMap[v]=b.map,v++,G.updateMatrices(b),b.castShadow&&M++),n.spotLightMatrix[C]=G.matrix,b.castShadow){let K=e.get(b);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[C]=K,n.spotShadowMap[C]=N,I++}C++}else if(b.isRectAreaLight){let H=t.get(b);H.color.copy(D).multiplyScalar(L),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),n.rectArea[E]=H,E++}else if(b.isPointLight){let H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){let G=b.shadow,K=e.get(b);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=b.shadow.matrix,y++}n.point[m]=H,m++}else if(b.isHemisphereLight){let H=t.get(b);H.skyColor.copy(b.color).multiplyScalar(L),H.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[x]=H,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let B=n.hash;(B.sunLength!==h||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==C||B.rectAreaLength!==E||B.hemiLength!==x||B.numSunShadows!==d||B.numDirectionalShadows!==_||B.numPointShadows!==y||B.numSpotShadows!==I||B.numSpotMaps!==v)&&(n.sun.length=h,n.directional.length=p,n.spot.length=C,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,B.sunLength=h,B.directionalLength=p,B.pointLength=m,B.spotLength=C,B.rectAreaLength=E,B.hemiLength=x,B.numSunShadows=d,B.numDirectionalShadows=_,B.numPointShadows=y,B.numSpotShadows=I,B.numSpotMaps=v,n.version=wy++)}function c(A,l){let u=0,f=0,h=0,d=0,g=0,p=0,m=l.matrixWorldInverse;for(let C=0,E=A.length;C<E;C++){let x=A[C];if(x.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function Zd(i){let t=new Ty(i),e=[],n=[],s=[];function r(u){l.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function A(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:A,pushLight:o,pushShadow:a}}function Ry(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zd(i),t.set(s,[a])):r>=o.length?(a=new Zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`,Fy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ly=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],jd=new ne,_a=new F,Qh=new F;function Ny(i,t,e){let n=new gi,s=new wt,r=new wt,o=new Te,a=new Xr,c=new Yc,A={},l=e.maxTextureSize,u={[bn]:je,[je]:bn,[ie]:ie},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Dy,fragmentShader:Qy}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let d=new Ft;d.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Yt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;this.render=function(y,I,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Zf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let M=i.getRenderTarget(),B=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Xs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let b=m!==this.type;b&&I.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=y.length;D<L;D++){let U=y[D],N=U.shadow;if(N===void 0){Jt("WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||b===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===jr){if(U.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new An(s.x,s.y,{format:ln,type:$e,minFilter:Ae,magFilter:Ae,generateMipmaps:!1}),N.map.texture.name=U.name+".shadowMap",N.map.depthTexture=new Ui(s.x,s.y,We),N.map.depthTexture.name=U.name+".shadowMapDepth",N.map.depthTexture.format=fi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Se,N.map.depthTexture.magFilter=Se}else U.isPointLight?(N.map=new ya(s.x),N.map.depthTexture=new ta(s.x,oi)):(N.map=new An(s.x,s.y),N.map.depthTexture=new Ui(s.x,s.y,oi)),N.map.depthTexture.name=U.name+".shadowMap",N.map.depthTexture.format=fi,this.type===Js?(N.map.depthTexture.compareFunction=G?xh:Ch,N.map.depthTexture.minFilter=Ae,N.map.depthTexture.magFilter=Ae):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Se,N.map.depthTexture.magFilter=Se);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();U.isPointLight!==!0&&N.updateMatrices(U,v);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let et=0;et<K;et++){let ot=N.getCamera(et);if(U.isPointLight){let k=N.camera,P=N.matrix,V=U.distance||k.far;V!==k.far&&(k.far=V,k.updateProjectionMatrix()),_a.setFromMatrixPosition(U.matrixWorld),k.position.copy(_a),Qh.copy(k.position),Qh.add(Fy[et]),k.up.copy(Ly[et]),k.lookAt(Qh),k.updateMatrixWorld(),P.makeTranslation(-_a.x,-_a.y,-_a.z),jd.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(jd,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,et),i.clear();else{et===0&&(i.setRenderTarget(N.map),i.clear());let k=N.getViewport(et);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),w.viewport(o)}n=N.getFrustum(et),x(I,v,ot,U,Z,this.type)}N.isPointLightShadow!==!0&&this.type===jr&&C(N,v),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,B,S)};function C(y,I){let v=t.update(g);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new An(s.x,s.y,{format:ln,type:$e}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(I,null,v,f,g,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(I,null,v,h,g,null)}function E(y,I,v,M){let B=null,S=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(S!==void 0)B=S;else if(B=v.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let w=B.uuid,b=I.uuid,D=A[w];D===void 0&&(D={},A[w]=D);let L=D[b];L===void 0&&(L=B.clone(),D[b]=L,I.addEventListener("dispose",_)),B=L}if(B.visible=I.visible,B.wireframe=I.wireframe,M===jr?B.side=I.shadowSide!==null?I.shadowSide:I.side:B.side=I.shadowSide!==null?I.shadowSide:u[I.side],B.alphaMap=I.alphaMap,B.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,B.map=I.map,B.clipShadows=I.clipShadows,B.clippingPlanes=I.clippingPlanes,B.clipIntersection=I.clipIntersection,B.displacementMap=I.displacementMap,B.displacementScale=I.displacementScale,B.displacementBias=I.displacementBias,B.wireframeLinewidth=I.wireframeLinewidth,B.linewidth=I.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let w=i.properties.get(B);w.light=v}return B}function x(y,I,v,M,B,S){if(y.visible===!1)return;if(y.layers.test(B)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===jr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let D=t.update(y),L=y.material;if(Array.isArray(L)){let U=D.groups;for(let N=0,H=U.length;N<H;N++){let G=U[N],K=L[G.materialIndex];if(K&&K.visible){let Z=E(y,K,M,S);y.onBeforeShadow(i,y,I,v,D,Z,G),i.renderBufferDirect(v,null,D,Z,y,G),y.onAfterShadow(i,y,I,v,D,Z,G)}}}else if(L.visible){let U=E(y,L,M,S);y.onBeforeShadow(i,y,I,v,D,U,null),i.renderBufferDirect(v,null,D,U,y,null),y.onAfterShadow(i,y,I,v,D,U,null)}}let b=y.children;for(let D=0,L=b.length;D<L;D++)x(b[D],I,v,M,B,S)}function _(y){y.target.removeEventListener("dispose",_);for(let v in A){let M=A[v],B=y.target.uuid;B in M&&(M[B].dispose(),delete M[B])}}}function Uy(i,t){function e(){let O=!1,at=new Te,ht=null,mt=new Te(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!O&&(i.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){O=Ct},setClear:function(Ct,Bt,Wt,ft,ae){ae===!0&&(Ct*=ft,Bt*=ft,Wt*=ft),at.set(Ct,Bt,Wt,ft),mt.equals(at)===!1&&(i.clearColor(Ct,Bt,Wt,ft),mt.copy(at))},reset:function(){O=!1,ht=null,mt.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,ht=null,mt=null,Ct=null;return{setReversed:function(Bt){if(at!==Bt){let Wt=t.get("EXT_clip_control");Bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),at=Bt;let ft=Ct;Ct=null,this.setClear(ft)}},getReversed:function(){return at},setTest:function(Bt){Bt?q(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Bt){ht!==Bt&&!O&&(i.depthMask(Bt),ht=Bt)},setFunc:function(Bt){if(at&&(Bt=Sd[Bt]),mt!==Bt){switch(Bt){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Bt}},setLocked:function(Bt){O=Bt},setClear:function(Bt){Ct!==Bt&&(Ct=Bt,at&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){O=!1,ht=null,mt=null,Ct=null,at=!1}}}function s(){let O=!1,at=null,ht=null,mt=null,Ct=null,Bt=null,Wt=null,ft=null,ae=null;return{setTest:function(Ut){O||(Ut?q(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(Ut){at!==Ut&&!O&&(i.stencilMask(Ut),at=Ut)},setFunc:function(Ut,yt,le){(ht!==Ut||mt!==yt||Ct!==le)&&(i.stencilFunc(Ut,yt,le),ht=Ut,mt=yt,Ct=le)},setOp:function(Ut,yt,le){(Bt!==Ut||Wt!==yt||ft!==le)&&(i.stencilOp(Ut,yt,le),Bt=Ut,Wt=yt,ft=le)},setLocked:function(Ut){O=Ut},setClear:function(Ut){ae!==Ut&&(i.clearStencil(Ut),ae=Ut)},reset:function(){O=!1,at=null,ht=null,mt=null,Ct=null,Bt=null,Wt=null,ft=null,ae=null}}}let r=new e,o=new n,a=new s,c={},A=new WeakMap,l={},u={},f={},h=new WeakMap,d=[],g=null,p=!1,m=null,C=null,E=null,x=null,_=null,y=null,I=null,v=new xt(0,0,0),M=0,B=!1,S=null,w=null,b=null,D=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=H>=2);let K=null,Z={},et=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),k=new Te().fromArray(et),P=new Te().fromArray(ot);function V(O,at,ht,mt){let Ct=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(O,Bt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<ht;Wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(at+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Bt}let j={};j[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Nr),re(!1),Ge(nh),q(i.CULL_FACE),Kt(Xs);function q(O){l[O]!==!0&&(i.enable(O),l[O]=!0)}function it(O){l[O]!==!1&&(i.disable(O),l[O]=!1)}function gt(O,at){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===at&&f[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),f[i.DRAW_FRAMEBUFFER]=at,f[i.READ_FRAMEBUFFER]=at,!0):f[O]===at?!1:(i.bindFramebuffer(O,at),f[O]=at,!0)}function ct(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function It(O,at){let ht=d,mt=!1;if(O){ht=h.get(at),ht===void 0&&(ht=[],h.set(at,ht));let Ct=O.textures;if(ht.length!==Ct.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Wt=Ct.length;Bt<Wt;Bt++)ht[Bt]=i.COLOR_ATTACHMENT0+Bt;ht.length=Ct.length,mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ht)}function Dt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Rt={[Zs]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};Rt[td]=i.MIN,Rt[rl]=i.MAX;let Mt={[ed]:i.ZERO,[fa]:i.ONE,[nd]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(O,at,ht,mt,Ct,Bt,Wt,ft,ae,Ut){if(O===Xs){p===!0&&(it(i.BLEND),p=!1);return}if(p===!1&&(q(i.BLEND),p=!0),O!==to){if(O!==m||Ut!==B){if((C!==Zs||_!==Zs)&&(i.blendEquation(i.FUNC_ADD),C=Zs,_=Zs),Ut)switch(O){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}E=null,x=null,y=null,I=null,v.set(0,0,0),M=0,m=O,B=Ut}return}Ct=Ct||at,Bt=Bt||ht,Wt=Wt||mt,(at!==C||Ct!==_)&&(i.blendEquationSeparate(Rt[at],Rt[Ct]),C=at,_=Ct),(ht!==E||mt!==x||Bt!==y||Wt!==I)&&(i.blendFuncSeparate(Mt[ht],Mt[mt],Mt[Bt],Mt[Wt]),E=ht,x=mt,y=Bt,I=Wt),(ft.equals(v)===!1||ae!==M)&&(i.blendColor(ft.r,ft.g,ft.b,ae),v.copy(ft),M=ae),m=O,B=!1}function te(O,at){O.side===ie?it(i.CULL_FACE):q(i.CULL_FACE);let ht=O.side===je;at&&(ht=!ht),re(ht),O.blending===$r&&O.transparent===!1?Kt(Xs):Kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let mt=O.stencilWrite;a.setTest(mt),mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Ge(O){O!==Jf?(q(i.CULL_FACE),O!==w&&(O===nh?i.cullFace(i.BACK):O===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),w=O}function Pt(O){O!==b&&(N&&i.lineWidth(O),b=O)}function Qe(O,at,ht){O?(q(i.POLYGON_OFFSET_FILL),(D!==at||L!==ht)&&(D=at,L=ht,o.getReversed()&&(at=-at,ht=-ht),i.polygonOffset(at,ht))):it(i.POLYGON_OFFSET_FILL)}function ve(O){O?q(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Be(O){O===void 0&&(O=i.TEXTURE0+U-1),K!==O&&(i.activeTexture(O),K=O)}function Y(O,at,ht){ht===void 0&&(K===null?ht=i.TEXTURE0+U-1:ht=K);let mt=Z[ht];mt===void 0&&(mt={type:void 0,texture:void 0},Z[ht]=mt),(mt.type!==O||mt.texture!==at)&&(K!==ht&&(i.activeTexture(ht),K=ht),i.bindTexture(O,at||j[O]),mt.type=O,mt.texture=at)}function Ce(){let O=Z[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function At(){try{i.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ee(){try{i.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Q(){try{i.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function z(){try{i.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function nt(){try{i.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function st(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ut(O,at){u[O]!==at&&(i.pixelStorei(O,at),u[O]=at)}function pt(O){k.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),k.copy(O))}function rt(O){P.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),P.copy(O))}function tt(O,at){let ht=A.get(at);ht===void 0&&(ht=new WeakMap,A.set(at,ht));let mt=ht.get(O);mt===void 0&&(mt=i.getUniformBlockIndex(at,O.name),i.uniformBlockBinding(at,mt,mt),ht.set(O,mt))}function lt(O,at,ht){let Ct=A.get(at).get(O);c[Ct]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ht),c[Ct]=ht)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},K=null,Z={},f={},c={},h=new WeakMap,d=[],g=null,p=!1,m=null,C=null,E=null,x=null,_=null,y=null,I=null,v=new xt(0,0,0),M=0,B=!1,S=null,w=null,b=null,D=null,L=null,k.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:it,bindFramebuffer:gt,getBoundFramebuffer:ct,drawBuffers:It,useProgram:Dt,setBlending:Kt,setMaterial:te,setFlipSided:re,setCullFace:Ge,setLineWidth:Pt,setPolygonOffset:Qe,setScissorTest:ve,activeTexture:Be,bindTexture:Y,unbindTexture:Ce,compressedTexImage2D:Vt,compressedTexImage3D:jt,texImage2D:z,texImage3D:nt,pixelStorei:ut,getParameter:st,updateUBOMapping:tt,uniformBlockBinding:lt,texStorage2D:Q,texStorage3D:T,texSubImage2D:At,texSubImage3D:ee,compressedTexSubImage2D:vt,compressedTexSubImage3D:Lt,scissor:pt,viewport:rt,reset:St}}function Py(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new wt,l=new WeakMap,u=new Set,f,h=new WeakMap,d=new Set,g=new FinalizationRegistry(Q=>d.delete(Q)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(Q,T){return p?new OffscreenCanvas(Q,T):Or("canvas")}function C(Q,T,z){let nt=1,st=Lt(Q);if((st.width>z||st.height>z)&&(nt=z/Math.max(st.width,st.height)),nt<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let ut=Math.floor(nt*st.width),pt=Math.floor(nt*st.height);f===void 0&&(f=m(ut,pt));let rt=T?m(ut,pt):f;return rt.width=ut,rt.height=pt,rt.getContext("2d").drawImage(Q,0,0,ut,pt),Jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ut+"x"+pt+")."),rt}else return"data"in Q&&Jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),Q;return Q}function E(Q){return Q.type===We&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Q.generateMipmaps}function x(Q){i.generateMipmap(Q)}function _(Q){return Q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?i.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Q,T,z,nt,st,ut=!1){if(Q!==null){if(i[Q]!==void 0)return i[Q];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===i.RED&&(z===i.FLOAT&&(rt=i.R32F),z===i.HALF_FLOAT&&(rt=i.R16F),z===i.UNSIGNED_BYTE&&(rt=i.R8),z===i.UNSIGNED_SHORT&&pt&&(rt=pt.R16_EXT),z===i.SHORT&&pt&&(rt=pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(rt=i.R8UI),z===i.UNSIGNED_SHORT&&(rt=i.R16UI),z===i.UNSIGNED_INT&&(rt=i.R32UI),z===i.BYTE&&(rt=i.R8I),z===i.SHORT&&(rt=i.R16I),z===i.INT&&(rt=i.R32I)),T===i.RG&&(z===i.FLOAT&&(rt=i.RG32F),z===i.HALF_FLOAT&&(rt=i.RG16F),z===i.UNSIGNED_BYTE&&(rt=i.RG8),z===i.UNSIGNED_SHORT&&pt&&(rt=pt.RG16_EXT),z===i.SHORT&&pt&&(rt=pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),z===i.UNSIGNED_INT&&(rt=i.RG32UI),z===i.BYTE&&(rt=i.RG8I),z===i.SHORT&&(rt=i.RG16I),z===i.INT&&(rt=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),z===i.UNSIGNED_INT&&(rt=i.RGB32UI),z===i.BYTE&&(rt=i.RGB8I),z===i.SHORT&&(rt=i.RGB16I),z===i.INT&&(rt=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),z===i.BYTE&&(rt=i.RGBA8I),z===i.SHORT&&(rt=i.RGBA16I),z===i.INT&&(rt=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_SHORT&&pt&&(rt=pt.RGB16_EXT),z===i.SHORT&&pt&&(rt=pt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),T===i.RGBA){let tt=ut?Ur:fe.getTransfer(st);z===i.FLOAT&&(rt=i.RGBA32F),z===i.HALF_FLOAT&&(rt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(rt=tt===_e?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&pt&&(rt=pt.RGBA16_EXT),z===i.SHORT&&pt&&(rt=pt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function I(Q,T){let z;return Q?T===null||T===oi||T===js?z=i.DEPTH24_STENCIL8:T===We?z=i.DEPTH32F_STENCIL8:T===Gi&&(z=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===js?z=i.DEPTH_COMPONENT24:T===We?z=i.DEPTH_COMPONENT32F:T===Gi&&(z=i.DEPTH_COMPONENT16),z}function v(Q,T){return E(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==Se&&Q.minFilter!==Ae?Math.log2(Math.max(T.width,T.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?T.mipmaps.length:1}function M(Q){let T=new WeakRef(Q);n.get(Q).__ref=T,d.add(T),g.register(Q,T,T)}function B(Q){let T=n.get(Q).__ref;T!==void 0&&(d.delete(T),g.unregister(T))}function S(Q){b(Q.target)}function w(Q){D(Q.target)}function b(Q){Q.removeEventListener("dispose",S),B(Q),U(Q),Q.isVideoTexture&&l.delete(Q),Q.isHTMLTexture&&u.delete(Q)}function D(Q){Q.removeEventListener("dispose",w),B(Q),H(Q)}function L(){for(let Q of d){let T=Q.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):b(T))}d.clear(),u.clear()}function U(Q){let T=n.get(Q);if(T.__webglInit===void 0)return;let z=Q.source,nt=h.get(z);if(nt){let st=nt[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&N(Q),Object.keys(nt).length===0&&h.delete(z)}n.remove(Q)}function N(Q){let T=n.get(Q);i.deleteTexture(T.__webglTexture);let z=Q.source,nt=h.get(z);delete nt[T.__cacheKey],o.memory.textures--}function H(Q){let T=n.get(Q);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=Q.depthTexture;if(z&&z.renderTarget===Q&&b(z),Q.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let ut=0;ut<T.__webglFramebuffer[st].length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[st][ut]);else i.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)i.deleteFramebuffer(T.__webglFramebuffer[st]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=Q.textures;for(let st=0,ut=nt.length;st<ut;st++){let pt=n.get(nt[st]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(nt[st])}n.remove(Q)}let G=0;function K(){G=0}function Z(){return G}function et(Q){G=Q}function ot(){let Q=G;return Q>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,Q}function k(Q){let T=[];return T.push(Q.wrapS),T.push(Q.wrapT),T.push(Q.wrapR||0),T.push(Q.magFilter),T.push(Q.minFilter),T.push(Q.anisotropy),T.push(Q.internalFormat),T.push(Q.format),T.push(Q.type),T.push(Q.generateMipmaps),T.push(Q.mipmapsAutoUpdate),T.push(Q.premultiplyAlpha),T.push(Q.flipY),T.push(Q.unpackAlignment),T.push(Q.colorSpace),T.join()}function P(Q,T){let z=n.get(Q);if(Q.isVideoTexture&&ee(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&z.__version!==Q.version){let nt=Q.image;if(nt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(z,Q,T);return}}else Q.isExternalTexture&&(z.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function V(Q,T){let z=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&z.__version!==Q.version){Kt(z,Q,T);return}else Q.isExternalTexture&&(z.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function j(Q,T){let z=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&z.__version!==Q.version){Kt(z,Q,T);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function q(Q,T){let z=n.get(Q);if(Q.version>0&&z.__version!==Q.version){te(z,Q,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let it={[ke]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Qc]:i.MIRRORED_REPEAT},gt={[Se]:i.NEAREST,[eo]:i.NEAREST_MIPMAP_NEAREST,[dh]:i.NEAREST_MIPMAP_LINEAR,[Ae]:i.LINEAR,[pd]:i.LINEAR_MIPMAP_NEAREST,[Le]:i.LINEAR_MIPMAP_LINEAR},ct={[Cd]:i.NEVER,[_h]:i.ALWAYS,[xd]:i.LESS,[Ch]:i.LEQUAL,[_d]:i.EQUAL,[xh]:i.GEQUAL,[Ed]:i.GREATER,[yd]:i.NOTEQUAL};function It(Q,T){let z=T.magFilter,nt=T.minFilter;if(T.type===We&&T.format!==fi&&T.format!==xi&&t.has("OES_texture_float_linear")===!1&&((z!==Se||nt!==Se&&nt!==eo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Se,nt=nt!==Se&&nt!==Ae&&T.mipmaps.length>0?eo:Se),i.texParameteri(Q,i.TEXTURE_WRAP_S,it[T.wrapS]),i.texParameteri(Q,i.TEXTURE_WRAP_T,it[T.wrapT]),(Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Q,i.TEXTURE_WRAP_R,it[T.wrapR]),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,gt[z]),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,gt[nt]),T.compareFunction&&(i.texParameteri(Q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Q,i.TEXTURE_COMPARE_FUNC,ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Se||T.minFilter!==dh&&T.minFilter!==Le||T.type===We&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Q,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(Q,T){let z=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,T.addEventListener("dispose",S),M(T));let nt=T.source,st=h.get(nt);st===void 0&&(st={},h.set(nt,st));let ut=k(T);if(ut!==Q.__cacheKey){st[ut]===void 0&&(st[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),st[ut].usedTimes++;let pt=st[Q.__cacheKey];pt!==void 0&&(st[Q.__cacheKey].usedTimes--,pt.usedTimes===0&&N(T)),Q.__cacheKey=ut,Q.__webglTexture=st[ut].texture}return z}function Rt(Q,T,z){return Math.floor(Math.floor(Q/z)/T)}function Mt(Q,T,z,nt){let ut=Q.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,nt,T.data);else{ut.sort((St,O)=>St.start-O.start);let pt=0;for(let St=1;St<ut.length;St++){let O=ut[pt],at=ut[St],ht=O.start+O.count,mt=Rt(at.start,T.width,4),Ct=Rt(O.start,T.width,4);at.start<=ht+1&&mt===Ct&&Rt(at.start+at.count-1,T.width,4)===mt?O.count=Math.max(O.count,at.start+at.count-O.start):(++pt,ut[pt]=at)}ut.length=pt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let St=0,O=ut.length;St<O;St++){let at=ut[St],ht=Math.floor(at.start/4),mt=Math.ceil(at.count/4),Ct=ht%T.width,Bt=Math.floor(ht/T.width),Wt=mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Bt,Wt,ft,z,nt,T.data)}Q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Kt(Q,T,z){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);let st=Dt(Q,T),ut=T.source;e.bindTexture(nt,Q.__webglTexture,i.TEXTURE0+z);let pt=n.get(ut);if(ut.version!==pt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=fe.getPrimaries(fe.workingColorSpace),ae=T.colorSpace===Yn?null:fe.getPrimaries(T.colorSpace),Ut=T.colorSpace===Yn||ft===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=C(T.image,!1,s.maxTextureSize);tt=vt(T,tt);let lt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),O=y(T.internalFormat,lt,St,T.normalized,T.colorSpace,T.isVideoTexture);It(nt,T);let at,ht=T.mipmaps,mt=T.isVideoTexture!==!0,Ct=pt.__version===void 0||st===!0,Bt=ut.dataReady,Wt=v(T,tt);if(T.isDepthTexture)O=I(T.format===xi,T.type),Ct&&(mt?e.texStorage2D(i.TEXTURE_2D,1,O,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,O,tt.width,tt.height,0,lt,St,null));else if(T.isDataTexture)if(ht.length>0){mt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,O,ht[0].width,ht[0].height);for(let ft=0,ae=ht.length;ft<ae;ft++)at=ht[ft],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,at.width,at.height,lt,St,at.data):e.texImage2D(i.TEXTURE_2D,ft,O,at.width,at.height,0,lt,St,at.data);T.generateMipmaps=!1}else mt?(Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,O,tt.width,tt.height),Bt&&Mt(T,tt,lt,St)):e.texImage2D(i.TEXTURE_2D,0,O,tt.width,tt.height,0,lt,St,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,O,ht[0].width,ht[0].height,tt.depth);for(let ft=0,ae=ht.length;ft<ae;ft++)if(at=ht[ft],T.format!==tn)if(lt!==null)if(mt){if(Bt)if(T.layerUpdates.size>0){let Ut=Rh(at.width,at.height,T.format,T.type);for(let yt of T.layerUpdates){let le=at.data.subarray(yt*Ut/at.data.BYTES_PER_ELEMENT,(yt+1)*Ut/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,yt,at.width,at.height,1,lt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,at.width,at.height,tt.depth,lt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,O,at.width,at.height,tt.depth,0,at.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,at.width,at.height,tt.depth,lt,St,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,O,at.width,at.height,tt.depth,0,lt,St,at.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{mt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,O,ht[0].width,ht[0].height);for(let ft=0,ae=ht.length;ft<ae;ft++)at=ht[ft],T.format!==tn?lt!==null?mt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,at.width,at.height,lt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,O,at.width,at.height,0,at.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,at.width,at.height,lt,St,at.data):e.texImage2D(i.TEXTURE_2D,ft,O,at.width,at.height,0,lt,St,at.data)}else if(T.isDataArrayTexture)if(mt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,O,tt.width,tt.height,tt.depth),Bt)if(T.layerUpdates.size>0){let ft=Rh(tt.width,tt.height,T.format,T.type);for(let ae of T.layerUpdates){let Ut=tt.data.subarray(ae*ft/tt.data.BYTES_PER_ELEMENT,(ae+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,tt.width,tt.height,1,lt,St,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,lt,St,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,tt.width,tt.height,tt.depth,0,lt,St,tt.data);else if(T.isData3DTexture)mt?(Ct&&e.texStorage3D(i.TEXTURE_3D,Wt,O,tt.width,tt.height,tt.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,lt,St,tt.data)):e.texImage3D(i.TEXTURE_3D,0,O,tt.width,tt.height,tt.depth,0,lt,St,tt.data);else if(T.isFramebufferTexture){if(Ct)if(mt)e.texStorage2D(i.TEXTURE_2D,Wt,O,tt.width,tt.height);else{let ft=tt.width,ae=tt.height;for(let Ut=0;Ut<Wt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,O,ft,ae,0,lt,St,null),ft>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ft){ft.appendChild(tt),u.add(T),ft.onpaint=le=>{let ze=le.changedElements;for(let dn of u)ze.includes(dn.image)&&(dn.needsUpdate=!0)},ft.requestPaint();return}let ae;try{ae=ft.getElementImageDefaultSize(tt)}catch(le){if(le.name!=="InvalidStateError")throw le;ft.requestPaint();return}let Ut=Math.ceil(ae.width),yt=Math.ceil(ae.height);if(Ut===0||yt===0)return;(Ct||Q.__width!==Ut||Q.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),Q.__width=Ut,Q.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Ut,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(mt&&Ct){let ft=Lt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Wt,O,ft.width,ft.height)}for(let ft=0,ae=ht.length;ft<ae;ft++)at=ht[ft],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,lt,St,at):e.texImage2D(i.TEXTURE_2D,ft,O,lt,St,at);T.generateMipmaps=!1}else if(mt){if(Ct){let ft=Lt(tt);e.texStorage2D(i.TEXTURE_2D,Wt,O,ft.width,ft.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,St,tt)}else e.texImage2D(i.TEXTURE_2D,0,O,lt,St,tt);E(T)&&T.mipmapsAutoUpdate===!0&&x(nt),pt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}Q.__version=T.version}function te(Q,T,z){if(T.image.length!==6)return;let nt=Dt(Q,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+z);let ut=n.get(st);if(st.version!==ut.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);let pt=fe.getPrimaries(fe.workingColorSpace),rt=T.colorSpace===Yn?null:fe.getPrimaries(T.colorSpace),tt=T.colorSpace===Yn||pt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,O=[];for(let yt=0;yt<6;yt++)!lt&&!St?O[yt]=C(T.image[yt],!0,s.maxCubemapSize):O[yt]=St?T.image[yt].image:T.image[yt],O[yt]=vt(T,O[yt]);let at=O[0],ht=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),Ct=y(T.internalFormat,ht,mt,T.normalized,T.colorSpace),Bt=T.isVideoTexture!==!0,Wt=ut.__version===void 0||nt===!0,ft=st.dataReady,ae=v(T,at);It(i.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(Ct=I(T.format===xi,T.type),Wt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ct,at.width,at.height,0,ht,mt,null)}else if(lt){Bt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ct,at.width,at.height);for(let yt=0;yt<6;yt++){Ut=O[yt].mipmaps;for(let le=0;le<Ut.length;le++){let ze=Ut[le];T.format!==tn?ht!==null?Bt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le,0,0,ze.width,ze.height,ht,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le,Ct,ze.width,ze.height,0,ze.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le,0,0,ze.width,ze.height,ht,mt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le,Ct,ze.width,ze.height,0,ht,mt,ze.data)}}}else{if(Ut=T.mipmaps,Bt&&Wt){Ut.length>0&&ae++;let yt=Lt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ct,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(St){Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,O[yt].width,O[yt].height,ht,mt,O[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ct,O[yt].width,O[yt].height,0,ht,mt,O[yt].data);for(let le=0;le<Ut.length;le++){let dn=Ut[le].image[yt].image;Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le+1,0,0,dn.width,dn.height,ht,mt,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le+1,Ct,dn.width,dn.height,0,ht,mt,dn.data)}}else{Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ht,mt,O[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ct,ht,mt,O[yt]);for(let le=0;le<Ut.length;le++){let ze=Ut[le];Bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le+1,0,0,ht,mt,ze.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,le+1,Ct,ht,mt,ze.image[yt])}}}E(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ut.__version=st.version,T.onUpdate&&T.onUpdate(T)}Q.__version=T.version}function re(Q,T,z,nt,st,ut){let pt=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),tt=y(z.internalFormat,pt,rt,z.normalized,z.colorSpace),lt=n.get(T),St=n.get(z);if(St.__renderTarget=T,!lt.__hasExternalTextures){let O=Math.max(1,T.width>>ut),at=Math.max(1,T.height>>ut);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ut,tt,O,at,T.depth,0,pt,rt,null):e.texImage2D(st,ut,tt,O,at,0,pt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Q),At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,st,St.__webglTexture,0,jt(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,st,St.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(Q,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,Q),T.depthBuffer){let nt=T.depthTexture,st=nt&&nt.isDepthTexture?nt.type:null,ut=I(T.stencilBuffer,st),pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(T),ut,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(T),ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Q)}else{let nt=T.textures;for(let st=0;st<nt.length;st++){let ut=nt[st],pt=r.convert(ut.format,ut.colorSpace),rt=r.convert(ut.type),tt=y(ut.internalFormat,pt,rt,ut.normalized,ut.colorSpace);At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(T),tt,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(Q,T,z){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Q),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let ut=nt?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),nt?q(T.depthTexture,0):P(T.depthTexture,0);let pt=st.__webglTexture,rt=jt(T),tt=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,lt=T.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===fi)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,tt,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,tt,pt,0);else if(T.depthTexture.format===xi)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,tt,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,tt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(Q){let T=n.get(Q),z=Q.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==Q.depthTexture){let nt=Q.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",st)};nt.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=nt}if(Q.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)Pt(T.__webglFramebuffer[nt],Q,nt);else Q.texture.mipmaps.length>0?Pt(T.__webglFramebuffer[0],Q,0):Pt(T.__webglFramebuffer,Q,0);else if(z){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ge(T.__webglDepthbuffer[nt],Q,!1);else{let st=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}}else if(Q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ge(T.__webglDepthbuffer,Q,!1);else{let st=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(Q,T,z){let nt=n.get(Q);T!==void 0&&re(nt.__webglFramebuffer,Q,Q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Qe(Q)}function Be(Q){let T=Q.texture,z=n.get(Q),nt=n.get(T);Q.addEventListener("dispose",w),M(Q);let st=Q.textures,ut=Q.isWebGLCubeRenderTarget===!0,pt=st.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),ut){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let tt=0;tt<T.mipmaps.length;tt++)z.__webglFramebuffer[rt][tt]=i.createFramebuffer()}else z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)z.__webglFramebuffer[rt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pt)for(let rt=0,tt=st.length;rt<tt;rt++){let lt=n.get(st[rt]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(Q.samples>0&&At(Q)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<st.length;rt++){let tt=st[rt];z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);let lt=r.convert(tt.format,tt.colorSpace),St=r.convert(tt.type),O=y(tt.internalFormat,lt,St,tt.normalized,tt.colorSpace,Q.isXRRenderTarget===!0),at=jt(Q);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,O,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Q.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(z.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),It(i.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)re(z.__webglFramebuffer[rt][tt],Q,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,tt);else re(z.__webglFramebuffer[rt],Q,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let rt=0,tt=st.length;rt<tt;rt++){let lt=st[rt],St=n.get(lt),O=i.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(O=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,St.__webglTexture),It(O,lt),re(z.__webglFramebuffer,Q,lt,i.COLOR_ATTACHMENT0+rt,O,0),E(lt)&&x(O)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(rt=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,nt.__webglTexture),It(rt,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)re(z.__webglFramebuffer[tt],Q,T,i.COLOR_ATTACHMENT0,rt,tt);else re(z.__webglFramebuffer,Q,T,i.COLOR_ATTACHMENT0,rt,0);E(T)?x(rt):T.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}Q.depthBuffer&&Qe(Q)}function Y(Q){let T=Q.textures;for(let z=0,nt=T.length;z<nt;z++){let st=T[z];if(E(st)&&st.mipmapsAutoUpdate===!0){let ut=_(Q),pt=n.get(st).__webglTexture;e.bindTexture(ut,pt),x(ut),e.unbindTexture()}}}let Ce=[];function Vt(Q){if(Q.samples>0){if(At(Q)===!1){let T=Q.textures,z=Q.width,nt=Q.height,st=i.COLOR_BUFFER_BIT,ut=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(Q),rt=T.length>1;if(rt)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[lt]);let St=n.get(T[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,z,nt,0,0,z,nt,st,i.NEAREST),c===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+lt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&Ce.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[lt]);let St=n.get(T[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&c){let T=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function jt(Q){return Math.min(s.maxSamples,Q.samples)}function At(Q){let T=n.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ee(Q){let T=o.render.frame;l.get(Q)!==T&&(l.set(Q,T),Q.update())}function vt(Q,T){let z=Q.colorSpace,nt=Q.format,st=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||z!==Gs&&z!==Yn&&(fe.getTransfer(z)===_e?(nt!==tn||st!==Zt)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",z)),T}function Lt(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(A.width=Q.naturalWidth||Q.width,A.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(A.width=Q.displayWidth,A.height=Q.displayHeight):(A.width=Q.width,A.height=Q.height),A}this.allocateTextureUnit=ot,this.resetTextureUnits=K,this.getTextureUnits=Z,this.setTextureUnits=et,this.setTexture2D=P,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=ve,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=At,this.dispose=L}function Oy(i,t){function e(n,s=Yn){let r,o=fe.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===no)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===io)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===gh)return i.SHORT;if(n===Gi)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===We)return i.FLOAT;if(n===$e)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===$s)return i.RGB;if(n===tn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===He)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===ln)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Is||n===ki||n===Ca||n===zi)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ki)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ki)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ul||n===Cs||n===tr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===er||n===nr||n===oo||n===ao||n===ir||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===er)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nr)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hi||n===fl||n===dl||n===pl||n===xs||n===gl||n===ml||n===Il||n===Cl||n===xl||n===_l||n===El||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hi)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xs)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_s||n===Bl||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_s)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===ho||n===sr||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Gy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,A=null,l=null,u=null,f=null,h=null,d=null,g=typeof XRWebGLBinding<"u",p=new kh,m={},C=e.getContextAttributes(),E=null,x=null,_=[],y=[],I=new wt,v=null,M=null,B=new vn;B.viewport=new Te;let S=new vn;S.viewport=new Te;let w=[B,S],b=new sl,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let P=_[k];return P===void 0&&(P=new Vr,_[k]=P),P.getTargetRaySpace()},this.getControllerGrip=function(k){let P=_[k];return P===void 0&&(P=new Vr,_[k]=P),P.getGripSpace()},this.getHand=function(k){let P=_[k];return P===void 0&&(P=new Vr,_[k]=P),P.getHandSpace()};function U(k){let P=y.indexOf(k.inputSource);if(P===-1)return;let V=_[P];V!==void 0&&(V.update(k.inputSource,k.frame,A||o),V.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let k=0;k<_.length;k++){let P=y[k];P!==null&&(y[k]=null,_[k].disconnect(P))}D=null,L=null,p.reset();for(let k in m)delete m[k];if(t.setRenderTarget(E),h=null,f=null,u=null,s=null,x=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(I.width,I.height,!1),M!==null){let k=M.camera;k.fov=M.fov,k.zoom=M.zoom,k.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(k){A=k},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),C.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,j=null,q=null;C.depth&&(q=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=C.stencil?xi:fi,j=C.stencil?js:oi);let it={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new An(f.textureWidth,f.textureHeight,{format:tn,type:Zt,depthTexture:new Ui(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new An(h.framebufferWidth,h.framebufferHeight,{format:tn,type:Zt,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),A=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(k){for(let P=0;P<k.removed.length;P++){let V=k.removed[P],j=y.indexOf(V);j>=0&&(y[j]=null,_[j].disconnect(V))}for(let P=0;P<k.added.length;P++){let V=k.added[P],j=y.indexOf(V);if(j===-1){for(let it=0;it<_.length;it++)if(it>=y.length){y.push(V),j=it;break}else if(y[it]===null){y[it]=V,j=it;break}if(j===-1)break}let q=_[j];q&&q.connect(V)}}function G(k,P){P===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(P.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let P=k.near,V=k.far;p.texture!==null&&(p.depthNear>0&&(P=p.depthNear),p.depthFar>0&&(V=p.depthFar)),b.near=S.near=B.near=P,b.far=S.far=B.far=V,(D!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,L=b.far),b.layers.mask=k.layers.mask|6,B.layers.mask=b.layers.mask&-5,S.layers.mask=b.layers.mask&-3;let j=k.parent,q=b.cameras;G(b,j);for(let it=0;it<q.length;it++)G(q[it],j);b.projectionMatrix.copy(B.projectionMatrix),b.projectionMatrixInverse.copy(B.projectionMatrixInverse),M===null&&k.isPerspectiveCamera&&(M={camera:k,fov:k.fov,zoom:k.zoom}),K(k,b,j)};function K(k,P,V){V===null?k.matrix.copy(P.matrixWorld):(k.matrix.copy(V.matrixWorld),k.matrix.invert(),k.matrix.multiply(P.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=kr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(b)},this.getCameraTexture=function(k){return m[k]};let Z=null;function et(k,P){if(l=P.getViewerPose(A||o),d=P,l!==null){let V=l.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let j=!1;V.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let ct=0;ct<V.length;ct++){let It=V[ct],Dt=null;if(h!==null)Dt=h.getViewport(It);else{let Mt=u.getViewSubImage(f,It);Dt=Mt.viewport,ct===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(x))}let Rt=w[ct];Rt===void 0&&(Rt=new vn,Rt.layers.enable(ct),Rt.viewport=new Te,w[ct]=Rt),Rt.matrix.fromArray(It.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(It.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ct===0&&(b.matrix.copy(Rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(Rt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let ct=u.getDepthInformation(V[0]);ct&&ct.isValid&&ct.texture&&p.init(ct,s.renderState)}if(q&&q.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let ct=0;ct<V.length;ct++){let It=V[ct].camera;if(It){let Dt=m[It];Dt||(Dt=new ea,m[It]=Dt);let Rt=u.getCameraImage(It);Dt.sourceTexture=Rt}}}}for(let V=0;V<_.length;V++){let j=y[V],q=_[V];j!==null&&q!==void 0&&q.update(j,P,A||o)}Z&&Z(k,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),d=null}let ot=new $d;ot.setAnimationLoop(et),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},zy=new ne,lp=new $t;lp.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,wh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,C,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),l(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,C,E):m.isSpriteMaterial?A(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let C=t.get(m),E=C.envMap,x=C.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,C,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*C,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function A(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,C){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let C=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vy(i,t,e,n){let s={},r={};function o(C,E){let x=E.program;n.uniformBlockBinding(C,x,s[C.id])}function a(C,E){let x=s[C.id];x===void 0&&(d(C),x=c(C),s[C.id]=x,C.addEventListener("dispose",p));let _=E.program;n.updateUBOMapping(C,_);let y=t.render.frame;r[C.id]!==y&&(A(C),r[C.id]=y)}function c(C){let E=i.createBuffer(),x=C.__size,_=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function A(C){let E=s[C.id],x=C.uniforms,_=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,I=x.length;y<I;y++){let v=x[y];if(Array.isArray(v))for(let M=0,B=v.length;M<B;M++)l(v[M],y,M,_);else l(v,y,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(C,E,x,_){if(f(C,E,x,_)===!0){let y=C.__offset,I=C.value;if(Array.isArray(I)){let v=0;for(let M=0;M<I.length;M++){let B=I[M],S=g(B,!0);u(B,C.__data,v),v+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else u(I,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}function u(C,E,x){typeof C=="number"||typeof C=="boolean"?E[x]=C:C.isMatrix3?(E[x]=C.elements[0],E[x+1]=C.elements[1],E[x+2]=C.elements[2],E[x+3]=0,E[x+4]=C.elements[3],E[x+5]=C.elements[4],E[x+6]=C.elements[5],E[x+7]=0,E[x+8]=C.elements[6],E[x+9]=C.elements[7],E[x+10]=C.elements[8],E[x+11]=0):ArrayBuffer.isView(C)?E.set(C.subarray(0,E.length-x),x):C.toArray(E,x)}function f(C,E,x,_){let y=C.value,I=E+"_"+x;if(Array.isArray(y)){_[I]===void 0&&(_[I]=[]);let v=_[I],M=!1;for(let B=0;B<y.length;B++)h(y[B],v,B)===!0&&(M=!0);return M}return h(y,_,I)}function h(C,E,x){if(E[x]===void 0)return typeof C=="number"||typeof C=="boolean"?E[x]=C:ArrayBuffer.isView(C)?E[x]=C.slice():E[x]=C.clone(),!0;{let _=E[x];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return E[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(_.equals(C)===!1)return _.copy(C),!0}}return!1}function d(C){let E=C.uniforms,x=0,_=16;for(let I=0,v=E.length;I<v;I++){let M=Array.isArray(E[I])?E[I]:[E[I]];for(let B=0,S=M.length;B<S;B++){let w=M[B],b=Array.isArray(w.value)?w.value:[w.value],D=Array.isArray(E[I])||Array.isArray(w.value),L=x;for(let N=0,H=b.length;N<H;N++){let G=b[N],K=g(G,D),Z=x%_,et=Z%K.boundary,ot=Z+et;x+=et,ot!==0&&_-ot<K.storage&&(x+=_-ot),N===0&&(L=x),x+=K.storage}let U=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new U((x-L)/Float32Array.BYTES_PER_ELEMENT),w.__offset=L}}let y=x%_;return y>0&&(x+=_-y),C.__size=x,C.__cache={},this}function g(C,E){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",C),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(C){let E=C.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:m}}var Ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Yy(){return _i===null&&(_i=new Re(Ky,16,16,ln,$e),_i.name="DFG_LUT",_i.minFilter=Ae,_i.magFilter=Ae,_i.wrapS=ni,_i.wrapT=ni,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Dl=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:A=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Zt}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=h,p=new Set([hl,Al,ll]),m=new Set([Zt,oi,Gi,js,al,cl]),C=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,y=null,I=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,S=!1,w=null,b=null,D=null,L=null;this._outputColorSpace=de;let U=0,N=0,H=null,G=-1,K=null,Z=new Te,et=new Te,ot=null,k=new xt(0),P=0,V=e.width,j=e.height,q=1,it=null,gt=null,ct=new Te(0,0,V,j),It=new Te(0,0,V,j),Dt=!1,Rt=new gi,Mt=new Uc,Kt=!1,te=!1,re=new ne,Ge=new F,Pt=new Te,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Be(){return H===null?q:1}let Y=n;function Ce(R,W){return e.getContext(R,W)}let Vt,jt,At,ee,vt,Lt,Q,T,z,nt,st,ut,pt,rt,tt,lt,St,O,at,ht,mt,Ct,Bt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:A,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",yt,!1),Y===null){let W="webgl2";if(Y=Ce(W,R),Y===null)throw Ce(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(R){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Xt("WebGLRenderer: "+R.message),R}function Wt(){Vt=new iE(Y),Vt.init(),mt=new Oy(Y,Vt),jt=new Y_(Y,Vt,t,mt),At=new Uy(Y,Vt),jt.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),b=Y.createFramebuffer(),D=Y.createFramebuffer(),L=Y.createFramebuffer(),ee=new oE(Y),vt=new yy,Lt=new Py(Y,Vt,At,vt,jt,mt,ee),Q=new nE(B),T=new rx(Y),Ct=new V_(Y,T),z=new sE(Y,T,ee,Ct),nt=new cE(Y,z,T,Ct,ee),O=new aE(Y,jt,Lt),tt=new W_(vt),st=new Ey(B,Q,Vt,jt,Ct,tt),ut=new Hy(B,vt),pt=new By,rt=new Ry(Vt),St=new H_(B,Q,At,nt,d,c),lt=new Ny(B,nt,jt),Bt=new Vy(Y,ee,jt,At),at=new K_(Y,Vt,ee),ht=new rE(Y,Vt,ee),ee.programs=st.programs,B.capabilities=jt,B.extensions=Vt,B.properties=vt,B.renderLists=pt,B.shadowMap=lt,B.state=At,B.info=ee}g!==Zt&&(M=new AE(g,e.width,e.height,a,s,r));let ft=new zh(B,Y);this.xr=ft,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R===void 0||R===q||(q=R,this.setSize(V,j,!1))},this.getSize=function(R){return R.set(V,j)},this.setSize=function(R,W,X=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,j=W,e.width=Math.floor(R*q),e.height=Math.floor(W*q),X===!0&&(e.style.width=R+"px",e.style.height=W+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(V*q,j*q).floor()},this.setDrawingBufferSize=function(R,W,X){V=R,j=W,q=X,e.width=Math.floor(R*X),e.height=Math.floor(W*X),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(g===Zt){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,W,X,J){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,W,X,J),At.viewport(Z.copy(ct).multiplyScalar(Be()).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,W,X,J){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,W,X,J),At.scissor(et.copy(It).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){At.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,X=!0){let J=0;if(R){let $=!1;if(H!==null){let _t=H.texture.format;$=p.has(_t)}if($){let _t=H.texture.type,Nt=m.has(_t),Et=St.getClearColor(),bt=St.getClearAlpha(),Ht=Et.r,qt=Et.g,pe=Et.b;Nt?(C[0]=Ht,C[1]=qt,C[2]=pe,C[3]=bt,Y.clearBufferuiv(Y.COLOR,0,C)):(E[0]=Ht,E[1]=qt,E[2]=pe,E[3]=bt,Y.clearBufferiv(Y.COLOR,0,E))}else J|=Y.COLOR_BUFFER_BIT}W&&(J|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(J|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Y.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),w=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),M!==null&&M.dispose(),St.dispose(),pt.dispose(),rt.dispose(),Lt.dispose(),vt.dispose(),Q.dispose(),nt.dispose(),z.dispose(),Ct.dispose(),Bt.dispose(),st.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",es),ft.removeEventListener("sessionend",Qo),Un.stop()};function ae(R){R.preventDefault(),Yo("WebGLRenderer: Context Lost."),S=!0}function Ut(){Yo("WebGLRenderer: Context Restored."),S=!1;let R=ee.autoReset,W=lt.enabled,X=lt.autoUpdate,J=lt.needsUpdate,$=lt.type;Wt(),ee.autoReset=R,lt.enabled=W,lt.autoUpdate=X,lt.needsUpdate=J,lt.type=$}function yt(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function le(R){let W=R.target;W.removeEventListener("dispose",le),ze(W)}function ze(R){dn(R),vt.remove(R)}function dn(R){let W=vt.get(R).programs;W!==void 0&&(W.forEach(function(X){st.releaseProgram(X)}),(R.isShaderMaterial||R.isNodeMaterial)&&st.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,X,J,$,_t){W===null&&(W=Qe);let Nt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Et=xA(R,W,X,J,$);At.setMaterial(J,Nt);let bt=X.index,Ht=1;if(J.wireframe===!0){if(bt=z.getWireframeAttribute(X),bt===void 0)return;Ht=2}let qt=X.drawRange,pe=X.attributes.position,kt=qt.start*Ht,ue=(qt.start+qt.count)*Ht;_t!==null&&(kt=Math.max(kt,_t.start*Ht),ue=Math.min(ue,(_t.start+_t.count)*Ht)),bt!==null?(kt=Math.max(kt,0),ue=Math.min(ue,bt.count)):pe!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,pe.count));let Ve=ue-kt;if(Ve<0||Ve===1/0)return;Ct.setup($,J,Et,X,bt);let Fe,be=at;if(bt!==null&&(Fe=T.get(bt),be=ht,be.setIndex(Fe)),$.isMesh)J.wireframe===!0?(At.setLineWidth(J.wireframeLinewidth*Be()),be.setMode(Y.LINES)):be.setMode(Y.TRIANGLES);else if($.isLine){let pn=J.linewidth;pn===void 0&&(pn=1),At.setLineWidth(pn*Be()),$.isLineSegments?be.setMode(Y.LINES):$.isLineLoop?be.setMode(Y.LINE_LOOP):be.setMode(Y.LINE_STRIP)}else $.isPoints?be.setMode(Y.POINTS):$.isSprite&&be.setMode(Y.TRIANGLES);if($.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))be.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let pn=$._multiDrawStarts,Ot=$._multiDrawCounts,En=$._multiDrawCount,xe=bt?T.get(bt).bytesPerElement:1,Qs=vt.get(J).currentProgram.getUniforms();for(let gn=0;gn<En;gn++)Qs.setValue(Y,"_gl_DrawID",gn),be.render(pn[gn]/xe,Ot[gn])}else if($.isInstancedMesh)be.renderInstances(kt,Ve,$.count);else if(X.isInstancedBufferGeometry){let pn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ot=Math.min(X.instanceCount,pn);be.renderInstances(kt,Ve,Ot)}else be.render(kt,Ve)};function Ya(R,W,X,J){w!==null&&R.isNodeMaterial&&w.setObject(J,R),Kt===!0&&tt.setState(R,X,!1),R.transparent===!0&&R.side===ie&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,Rs(R,W,J),R.side=bn,R.needsUpdate=!0,Rs(R,W,J),R.side=ie):Rs(R,W,J)}this.compile=function(R,W,X=null){X===null&&(X=R),w!==null&&w.renderStart(R,W,X),y=rt.get(X),y.init(W),v.push(y),X.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==X&&R.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),w!==null&&w.updateLights(y.state.lightsArray),te=this.localClippingEnabled,Kt=tt.init(this.clippingPlanes,te),Kt===!0&&tt.setGlobalState(this.clippingPlanes,W),w!==null&&lt.render(y.state.shadowsArray,X,W);let J=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _t=$.material;if(_t)if(Array.isArray(_t))for(let Nt=0;Nt<_t.length;Nt++){let Et=_t[Nt];Ya(Et,X,W,$),J.add(Et)}else Ya(_t,X,W,$),J.add(_t)}),y=v.pop(),w!==null&&w.renderEnd(),J},this.compileAsync=function(R,W,X=null){let J=this.compile(R,W,X);return new Promise($=>{function _t(){if(J.forEach(function(Nt){let bt=vt.get(Nt).currentProgram;(bt===void 0||bt.isReady())&&J.delete(Nt)}),J.size===0){$(R);return}setTimeout(_t,10)}Vt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let pr=null;function Wa(R){pr&&pr(R)}function es(){Un.stop()}function Qo(){Un.start()}let Un=new $d;Un.setAnimationLoop(Wa),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(R){pr=R,ft.setAnimationLoop(R),R===null?Un.stop():Un.start()},ft.addEventListener("sessionstart",es),ft.addEventListener("sessionend",Qo),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;w!==null&&w.renderStart(R,W);let X=ft.enabled===!0&&ft.isPresenting===!0,J=M!==null&&(H===null||X)&&M.begin(B,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(W),W=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,W,H),y=rt.get(R,v.length),y.init(W),y.state.textureUnits=Lt.getTextureUnits(),v.push(y),re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Mt.setFromArrayCamera(W):Rt.setFromProjectionMatrix(re,Gn,W.reversedDepth),te=this.localClippingEnabled,Kt=tt.init(this.clippingPlanes,te),_=pt.get(R,I.length),_.init(),I.push(_),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Nt=B.xr.getDepthSensingMesh();Nt!==null&&ns(Nt,W,-1/0,B.sortObjects)}ns(R,W,0,B.sortObjects),_.finish(),w!==null&&w.updateLights(y.state.lightsArray),B.sortObjects===!0&&_.sort(it,gt),ve=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ve&&St.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&tt.beginShadows();let $=y.state.shadowsArray;if(lt.render($,R,W),Kt===!0&&tt.endShadows(),(J&&M.hasRenderPass())===!1){let Nt=_.opaque,Et=_.transmissive;if(y.setupLights(),W.isArrayCamera){let bt=W.cameras;if(Et.length>0)for(let Ht=0,qt=bt.length;Ht<qt;Ht++){let pe=bt[Ht];is(Nt,Et,R,pe)}ve&&St.render(R);for(let Ht=0,qt=bt.length;Ht<qt;Ht++){let pe=bt[Ht];Pn(_,R,pe,pe.viewport)}}else Et.length>0&&is(Nt,Et,R,W),ve&&St.render(R),Pn(_,R,W)}H!==null&&N===0&&(Lt.updateMultisampleRenderTarget(H),Lt.updateRenderTargetMipmap(H)),J&&M.end(B),R.isScene===!0&&R.onAfterRender(B,R,W),Ct.resetDefaultState(),G=-1,K=null,v.pop(),v.length>0?(y=v[v.length-1],Lt.setTextureUnits(y.state.textureUnits),Kt===!0&&tt.setGlobalState(B.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,w!==null&&w.renderEnd()};function ns(R,W,X,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Nt=W.isArrayCamera?Mt:Rt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){J&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(re);let Et=nt.update(R),bt=R.material;bt.visible&&_.push(R,Et,bt,X,Pt.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=W.isArrayCamera?Mt:Rt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let Et=nt.update(R),bt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Pt.copy(Et.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(re)),Array.isArray(bt)){let Ht=Et.groups;for(let qt=0,pe=Ht.length;qt<pe;qt++){let kt=Ht[qt],ue=bt[kt.materialIndex];ue&&ue.visible&&_.push(R,Et,ue,X,Pt.z,kt,W)}}else bt.visible&&_.push(R,Et,bt,X,Pt.z,null,W)}}}let _t=R.children;for(let Nt=0,Et=_t.length;Nt<Et;Nt++)ns(_t[Nt],W,X,J)}function Pn(R,W,X,J){let{opaque:$,transmissive:_t,transparent:Nt}=R;y.setupLightsView(X),Kt===!0&&tt.setGlobalState(B.clippingPlanes,X),J&&At.viewport(Z.copy(J)),$.length>0&&Ts($,W,X),_t.length>0&&Ts(_t,W,X),Nt.length>0&&Ts(Nt,W,X),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function is(R,W,X,J){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let kt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new An(1,1,{generateMipmaps:!0,type:kt?$e:Zt,minFilter:Le,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let _t=y.state.transmissionRenderTarget[J.id],Nt=J.viewport||Z;_t.setSize(Nt.z*B.transmissionResolutionScale,Nt.w*B.transmissionResolutionScale);let Et=B.getRenderTarget(),bt=B.getActiveCubeFace(),Ht=B.getActiveMipmapLevel();B.setRenderTarget(_t),B.getClearColor(k),P=B.getClearAlpha(),P<1&&B.setClearColor(16777215,.5),B.clear(),ve&&St.render(X);let qt=B.toneMapping;B.toneMapping=Ii;let pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),Kt===!0&&tt.setGlobalState(B.clippingPlanes,J),Ts(R,X,J),Lt.updateMultisampleRenderTarget(_t),Lt.updateRenderTargetMipmap(_t),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Ve=W.length;ue<Ve;ue++){let Fe=W[ue],{object:be,geometry:pn,material:Ot,group:En}=Fe;if(Ot.side===ie&&be.layers.test(J.layers)){let xe=Ot.side;Ot.side=je,Ot.needsUpdate=!0,gr(be,X,J,pn,Ot,En),Ot.side=xe,Ot.needsUpdate=!0,kt=!0}}kt===!0&&(Lt.updateMultisampleRenderTarget(_t),Lt.updateRenderTargetMipmap(_t))}B.setRenderTarget(Et,bt,Ht),B.setClearColor(k,P),pe!==void 0&&(J.viewport=pe),B.toneMapping=qt}function Ts(R,W,X){let J=W.isScene===!0?W.overrideMaterial:null;for(let $=0,_t=R.length;$<_t;$++){let Nt=R[$],{object:Et,geometry:bt,group:Ht}=Nt,qt=Nt.material;qt.allowOverride===!0&&J!==null&&(qt=J),Et.layers.test(X.layers)&&gr(Et,W,X,bt,qt,Ht)}}function gr(R,W,X,J,$,_t){w!==null&&$.isNodeMaterial&&w.setObject(R,$),R.onBeforeRender(B,W,X,J,$,_t),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(B,W,X,J,R,_t),$.transparent===!0&&$.side===ie&&$.forceSinglePass===!1?($.side=je,$.needsUpdate=!0,B.renderBufferDirect(X,W,J,$,R,_t),$.side=bn,$.needsUpdate=!0,B.renderBufferDirect(X,W,J,$,R,_t),$.side=ie):B.renderBufferDirect(X,W,J,$,R,_t),R.onAfterRender(B,W,X,J,$,_t)}function qa(R){let W=0;for(let X of R)X.texture!==null&&W++;return W}function Rs(R,W,X){W.isScene!==!0&&(W=Qe);let J=vt.get(R),$=y.state.lights,_t=y.state.shadowsArray,Nt=$.state.version,Et=st.getParameters(R,$.state,_t,W,X,y.state.lightProbeGridArray),bt=st.getProgramCacheKey(Et),Ht=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=Q.get(R.envMap||J.environment,qt),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",le),Ht=new Map,J.programs=Ht,J.programVariants=new Map);let pe=Ht.get(bt);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Nt)return _n(R,Et),pe}else Et.uniforms=st.getUniforms(R),w!==null&&R.isNodeMaterial&&w.build(R,X,Et),R.onBeforeCompile(Et,B),pe=st.acquireProgram(Et,bt),Ht.set(bt,pe),J.uniforms=Et.uniforms;let kt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=tt.uniform),_n(R,Et),J.needsLights=mr(R),J.lightsStateVersion=Nt,J.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.sunLights.value=$.state.sun,kt.sunLightShadows.value=$.state.sunShadow,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.sunShadowMatrix.value=$.state.sunShadowMatrix,kt.sunShadowCascade.value=$.state.sunShadowCascade,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=qa(y.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function ss(R,W,X,J,$){let _t=vt.get(R),Nt=_t.currentProgram.id+","+J+","+$,Et=_t.programVariants.get(Nt);return Et===void 0?(Et=Rs(R,W,X),_t.programVariants.set(Nt,Et)):(_t.currentProgram=Et,_t.uniformsList=null,_t.outputColorSpace=J,_t.toneMapping=$),Et}function Ds(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=po.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function _n(R,W){let X=vt.get(R);X.outputColorSpace=W.outputColorSpace,X.batching=W.batching,X.batchingColor=W.batchingColor,X.instancing=W.instancing,X.instancingColor=W.instancingColor,X.instancingMorph=W.instancingMorph,X.skinning=W.skinning,X.morphTargets=W.morphTargets,X.morphNormals=W.morphNormals,X.morphColors=W.morphColors,X.morphTargetsCount=W.morphTargetsCount,X.numClippingPlanes=W.numClippingPlanes,X.numIntersection=W.numClipIntersection,X.vertexAlphas=W.vertexAlphas,X.vertexTangents=W.vertexTangents,X.toneMapping=W.toneMapping}function xA(R,W,X,J,$){W.isScene!==!0&&(W=Qe),Lt.resetTextureUnits();let _t=W.fog,Nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Et=H===null?B.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fe.workingColorSpace,bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ht=Q.get(J.envMap||Nt,bt),qt=J.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pe=!!X.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,Ve=!!X.morphAttributes.color,Fe=Ii;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Fe=B.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pn=be!==void 0?be.length:0,Ot=vt.get(J),En=y.state.lights;if(Kt===!0&&(te===!0||R!==K)){let Ue=R===K&&J.id===G;tt.setState(J,R,Ue)}let xe=!1,Qs=!1;J.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==En.state.version||$.isBatchedMesh&&Ot.batching===!1||!$.isBatchedMesh&&Ot.batching===!0||$.isBatchedMesh&&Ot.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ot.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ot.instancing===!1||!$.isInstancedMesh&&Ot.instancing===!0||$.isSkinnedMesh&&Ot.skinning===!1||!$.isSkinnedMesh&&Ot.skinning===!0||$.isInstancedMesh&&Ot.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ot.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ot.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ot.instancingMorph===!1&&$.morphTexture!==null||Ot.envMap!==Ht||J.fog===!0&&Ot.fog!==_t||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==qt||Ot.vertexTangents!==pe||Ot.morphTargets!==kt||Ot.morphNormals!==ue||Ot.morphColors!==Ve||Ot.morphTargetsCount!==pn||Ot.numLightProbeGrids!==qa(y.state.lightProbeGridArray)?xe=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==Fe)&&(Qs=!0):(xe=!0,Ot.__version=J.version);let gn=Ot.currentProgram;(xe===!0||Qs===!0)&&(gn=Qs===!0?ss(J,W,$,Et,Fe):Rs(J,W,$),w&&J.isNodeMaterial&&w.onUpdateProgram(J,gn,Ot));let Ja=!1,rs=!1,Fs=!1,me=gn.getUniforms(),on=Ot.uniforms;if(At.useProgram(gn.program)&&(Ja=!0,rs=!0,Fs=!0),J.id!==G&&(G=J.id,rs=!0),Ja||K!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(Y,"projectionMatrix",R.projectionMatrix),me.setValue(Y,"viewMatrix",R.matrixWorldInverse);let Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(Y,Ge.setFromMatrixPosition(R.matrixWorld)),jt.logarithmicDepthBuffer&&me.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&me.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,rs=!0,Fs=!0)}if(Ot.needsLights&&(En.state.sunShadowMap.length>0&&me.setValue(Y,"sunShadowMap",En.state.sunShadowMap,Lt),En.state.directionalShadowMap.length>0&&me.setValue(Y,"directionalShadowMap",En.state.directionalShadowMap,Lt),En.state.spotShadowMap.length>0&&me.setValue(Y,"spotShadowMap",En.state.spotShadowMap,Lt),En.state.pointShadowMap.length>0&&me.setValue(Y,"pointShadowMap",En.state.pointShadowMap,Lt)),$.isSkinnedMesh){me.setOptional(Y,$,"bindMatrix"),me.setOptional(Y,$,"bindMatrixInverse");let Ue=$.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),me.setValue(Y,"boneTexture",Ue.boneTexture,Lt))}$.isBatchedMesh&&(me.setOptional(Y,$,"batchingTexture"),me.setValue(Y,"batchingTexture",$._matricesTexture,Lt),me.setOptional(Y,$,"batchingIdTexture"),me.setValue(Y,"batchingIdTexture",$._indirectTexture,Lt),me.setOptional(Y,$,"batchingColorTexture"),$._colorsTexture!==null&&me.setValue(Y,"batchingColorTexture",$._colorsTexture,Lt));let Xn=X.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&O.update($,X,gn),(rs||Ot.receiveShadow!==$.receiveShadow)&&(Ot.receiveShadow=$.receiveShadow,me.setValue(Y,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(on.envMapIntensity.value=W.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Yy()),rs){if(me.setValue(Y,"toneMappingExposure",B.toneMappingExposure),Ot.needsLights&&wi(on,Fs),_t&&J.fog===!0&&ut.refreshFogUniforms(on,_t),ut.refreshMaterialUniforms(on,J,q,j,y.state.transmissionRenderTarget[R.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ue=x,Xe=0;for(let li of y.state.lightProbeGridArray)li.texture!==null&&(Ue.textures[Xe]=li.texture,Ue.min[Xe]=li.boundingBox.min,Ue.max[Xe]=li.boundingBox.max,Ue.resolution[Xe]=li.resolution,Ue.intensity[Xe]=li.intensity,Xe++);for(let li in Ue)Ue[li].length=Xe;on.probesSH.value=Ue.textures,on.probesMin.value=Ue.min,on.probesMax.value=Ue.max,on.probesResolution.value=Ue.resolution,on.probesIntensity.value=Ue.intensity}po.upload(Y,Ds(Ot),on,Lt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(po.upload(Y,Ds(Ot),on,Lt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&me.setValue(Y,"center",$.center),me.setValue(Y,"modelViewMatrix",$.modelViewMatrix),me.setValue(Y,"normalMatrix",$.normalMatrix),me.setValue(Y,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ue=J.uniformsGroups;for(let Xe=0,li=Ue.length;Xe<li;Xe++){let sf=Ue[Xe];Bt.update(sf,gn),Bt.bind(sf,gn)}}return gn}function wi(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function mr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,W,X){let J=vt.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),vt.get(R.texture).__webglTexture=W,vt.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:X,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let X=vt.get(R);X.__webglFramebuffer=W,X.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,X=0){H=R,U=W,N=X;let J=null,$=!1,_t=!1;if(R){let Et=vt.get(R);if(Et.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(Y.FRAMEBUFFER,Et.__webglFramebuffer),Z.copy(R.viewport),et.copy(R.scissor),ot=R.scissorTest,At.viewport(Z),At.scissor(et),At.setScissorTest(ot),G=-1;return}else if(Et.__webglFramebuffer===void 0)Lt.setupRenderTarget(R);else if(Et.__hasExternalTextures)Lt.rebindTextures(R,vt.get(R.texture).__webglTexture,vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(Et.__boundDepthTexture!==qt){if(qt!==null&&vt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(R)}}let bt=R.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(_t=!0);let Ht=vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[W])?J=Ht[W][X]:J=Ht[W],$=!0):R.samples>0&&Lt.useMultisampledRTT(R)===!1?J=vt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?J=Ht[X]:J=Ht,Z.copy(R.viewport),et.copy(R.scissor),ot=R.scissorTest}else Z.copy(ct).multiplyScalar(q).round(),et.copy(It).multiplyScalar(q).round(),ot=Dt;if(X!==0&&(J=b),At.bindFramebuffer(Y.FRAMEBUFFER,J)&&At.drawBuffers(R,J),At.viewport(Z),At.scissor(et),At.setScissorTest(ot),$){let Et=vt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,Et.__webglTexture,X)}else if(_t){let Et=W;for(let bt=0;bt<R.textures.length;bt++){let Ht=vt.get(R.textures[bt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+bt,Ht.__webglTexture,X,Et)}}else if(R!==null&&X!==0){let Et=vt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Et.__webglTexture,X)}G=-1};function Fo(R){let W=vt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=jt.textureFormatReadable(R.format),W.__typeReadable=jt.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,X,J,$,_t,Nt,Et=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(bt=bt[Nt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ht=At.getBoundFramebuffer(Y.READ_FRAMEBUFFER);At.bindFramebuffer(Y.READ_FRAMEBUFFER,bt);try{let qt=R.textures[Et],pe=qt.format,kt=qt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Et);let ue=Fo(qt);if(ue.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&X>=0&&X<=R.height-$&&Y.readPixels(W,X,J,$,mt.convert(pe),mt.convert(kt),_t)}finally{At.bindFramebuffer(Y.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,W,X,J,$,_t,Nt,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(bt=bt[Nt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(W>=0&&W<=R.width-J&&X>=0&&X<=R.height-$){let Ht=At.getBoundFramebuffer(Y.READ_FRAMEBUFFER);At.bindFramebuffer(Y.READ_FRAMEBUFFER,bt);let qt=R.textures[Et],pe=qt.format,kt=qt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Et);let ue=Fo(qt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ve),Y.bufferData(Y.PIXEL_PACK_BUFFER,_t.byteLength,Y.STREAM_READ),Y.readPixels(W,X,J,$,mt.convert(pe),mt.convert(kt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(Y.READ_FRAMEBUFFER,Ht);let Fe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Md(Y,Fe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ve),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,_t),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ve),Y.deleteSync(Fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,X=0){let J=Math.pow(2,-X),$=Math.floor(R.image.width*J),_t=Math.floor(R.image.height*J),Nt=W!==null?W.x:0,Et=W!==null?W.y:0;Lt.setTexture2D(R,0),At.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,X,0,0,Nt,Et,$,_t),At.unbindTexture()},this.copyTextureToTexture=function(R,W,X=null,J=null,$=0,_t=0){let Nt,Et,bt,Ht,qt,pe,kt,ue,Ve,Fe=R.isCompressedTexture?R.mipmaps[_t]:R.image;if(X!==null)Nt=X.max.x-X.min.x,Et=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,qt=X.min.y,pe=X.isBox3?X.min.z:0;else{let me=Math.pow(2,-$);Nt=Math.floor(R.width*me),Et=Math.floor(R.height*me),R.isDataArrayTexture?bt=Fe.depth:R.isData3DTexture?bt=Math.floor(Fe.depth*me):bt=1,Ht=0,qt=0,pe=0}J!==null?(kt=J.x,ue=J.y,Ve=J.z):(kt=0,ue=0,Ve=0);let be=mt.convert(W.format),pn=mt.convert(W.type),Ot;W.isData3DTexture?(Lt.setTexture3D(W,0),Ot=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Lt.setTexture2DArray(W,0),Ot=Y.TEXTURE_2D_ARRAY):(Lt.setTexture2D(W,0),Ot=Y.TEXTURE_2D),At.activeTexture(Y.TEXTURE0),At.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),At.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),At.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);let En=At.getParameter(Y.UNPACK_ROW_LENGTH),xe=At.getParameter(Y.UNPACK_IMAGE_HEIGHT),Qs=At.getParameter(Y.UNPACK_SKIP_PIXELS),gn=At.getParameter(Y.UNPACK_SKIP_ROWS),Ja=At.getParameter(Y.UNPACK_SKIP_IMAGES);At.pixelStorei(Y.UNPACK_ROW_LENGTH,Fe.width),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Fe.height),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ht),At.pixelStorei(Y.UNPACK_SKIP_ROWS,qt),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,pe);let rs=R.isDataArrayTexture||R.isData3DTexture,Fs=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let me=vt.get(R),on=vt.get(W),Xn=vt.get(me.__renderTarget),Ue=vt.get(on.__renderTarget);At.bindFramebuffer(Y.READ_FRAMEBUFFER,Xn.__webglFramebuffer),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Xe=0;Xe<bt;Xe++)rs&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,vt.get(R).__webglTexture,$,pe+Xe),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,vt.get(W).__webglTexture,_t,Ve+Xe)),Y.blitFramebuffer(Ht,qt,Ht+Nt,qt+Et,kt,ue,kt+Nt,ue+Et,Y.DEPTH_BUFFER_BIT,Y.NEAREST);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||vt.has(R)){let me=vt.get(R),on=vt.get(W);At.bindFramebuffer(Y.READ_FRAMEBUFFER,D),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,L);for(let Xn=0;Xn<bt;Xn++)rs?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,me.__webglTexture,$,pe+Xn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,me.__webglTexture,$),Fs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,on.__webglTexture,_t,Ve+Xn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,on.__webglTexture,_t),$!==0?Y.blitFramebuffer(Ht,qt,Ht+Nt,qt+Et,kt,ue,kt+Nt,ue+Et,Y.COLOR_BUFFER_BIT,Y.NEAREST):Fs?Y.copyTexSubImage3D(Ot,_t,kt,ue,Ve+Xn,Ht,qt,Nt,Et):Y.copyTexSubImage2D(Ot,_t,kt,ue,Ht,qt,Nt,Et);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Ot,_t,kt,ue,Ve,Nt,Et,bt,be,pn,Fe.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ot,_t,kt,ue,Ve,Fe.width,Fe.height,bt,be,Fe.data):Y.texSubImage3D(Ot,_t,kt,ue,Ve,Nt,Et,bt,be,pn,Fe):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,_t,kt,ue,Nt,Et,be,pn,Fe.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,_t,kt,ue,Fe.width,Fe.height,be,Fe.data):Y.texSubImage2D(Y.TEXTURE_2D,_t,kt,ue,Nt,Et,be,pn,Fe);At.pixelStorei(Y.UNPACK_ROW_LENGTH,En),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,xe),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,Qs),At.pixelStorei(Y.UNPACK_SKIP_ROWS,gn),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ja),_t===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ot),At.unbindTexture()},this.initRenderTarget=function(R){vt.get(R).__webglFramebuffer===void 0&&Lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Lt.setTextureCube(R,0):R.isData3DTexture?Lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Lt.setTexture2DArray(R,0):Lt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){U=0,N=0,H=null,At.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function Hh(i,t){let e=(i-1)**2*6,n=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<i;r++)for(let o=1;o<i;o++){let a=r*i+o;n[s++]=a-i-1,n[s++]=a-1,n[s++]=a,n[s++]=a-i-1,n[s++]=a,n[s++]=a-i}return t&&n.set(t,e),n}var Ll=128*28.06,Nl=5900;function Wy(i){let t=new Set;for(let e=0;e<=65e3;e+=500){let n=i(e,0),s=i(e,1),r=Math.ceil((n-Nl)/Ll-.5),o=Math.floor((n+Nl)/Ll-.5),a=Math.ceil((s-Nl)/Ll-.5),c=Math.floor((s+Nl)/Ll-.5);for(let A=a;A<=c;A++)for(let l=r;l<=o;l++)t.add(A*32+l)}return(e,n)=>t.has(n/128*32+e/128)}var qy=[3363633,7569482,9078900,11842474].map(i=>new xt(i));function Ap(i,t,e){let n=t?4:2,s=128/n+1,r=s*s,o=Wy(e),a=new zt(Hh(s),1),c=new zt(new Int16Array(2*r),2),A=new Float32Array(r);function l(u,f){let h=new Ft,d=new Float32Array(r*3),g=t?null:new Float32Array(r*2),p=t?null:new Float32Array(r*3),m=0;for(let E=0;E<=128;E+=n)for(let x=0;x<=128;x+=n){let _=i[(f+E)*640+(u+x)/2];if(A[m]=_,d[3*m]=(u+x)*28.06,d[3*m+1]=_,d[3*m+2]=(f+E)*28.06,!t){g[2*m]=(u+x-255.5)/2048,g[2*m+1]=1-(f+E+.5)/1024;let y=qy[_>2520?3:_>2080?2:_>1660?1:0],I=.74+.4*Math.random();p[3*m]=y.r*I,p[3*m+1]=y.g*I,p[3*m+2]=y.b*I}m++}h.setAttribute("position",new zt(d,3)),g&&h.setAttribute("uv",new zt(g,2)),p&&h.setAttribute("color",new zt(p,3));let C=o(u,f);return h.setIndex(C?a.clone():a),h.computeVertexNormals(),C||h.setAttribute("ridgeDelta",c),{geometry:h,detailed:C}}return{cols:s,step:n,elevation:A,tile:l}}function va(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function or(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),c=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let l=e,u=0;l<A;l+=a,u+=6){let f=1/0,h=1/0,d=1/0,g=-1/0,p=-1/0,m=-1/0,C=Math.min(A,l+a);for(let E=l;E<C;E++){let x=o[E],_=x*3,y=s[_],I=s[_+1],v=s[_+2];f=Math.min(f,y),g=Math.max(g,y),d=Math.min(d,v),m=Math.max(m,v);let M=r?r[x*2]/16:0,B=r?r[x*2+1]/16:0;h=Math.min(h,I+Math.min(0,M,B)),p=Math.max(p,I+Math.max(0,M,B))}c[u]=f,c[u+1]=h,c[u+2]=d,c[u+3]=g,c[u+4]=p,c[u+5]=m}return function({planes:u}){let f=0,h=c.length;for(;f<h&&va(c,f,u);)f+=6;for(;h>f+6&&va(c,h-6,u);)h-=6;let d=Math.min(n,f/6*a);i.setIndex(t),i.setDrawRange(e+d,Math.min(n,h/6*a)-d)}}var Vh=new F(0,.344,-.51),hp=new F(0,.868,-.395).sub(Vh).normalize();function up(){let i=new Ie,t=new F,e=new Ie;function n(o){i.setFromAxisAngle(hp,Math.atan2(Math.sin(o),hp.y*Math.cos(o))),t.copy(Vh).applyQuaternion(i).negate().add(Vh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function Ba(i,t,e,n){let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+n,i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)}}function Jy(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new fn(i);return n.anisotropy=2,n}function fp(i,t,e){let n=Jy();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,c){r.call(this,a,c),a.uniforms.bikeInk={value:n};let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)},Ba(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function Io(i,t){let e=new Ys;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Kh(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),c=i.index.array,A=(n.length-1)*(e/s)*6,l=new c.constructor(c.length+a*A);l.set(c);let u=c.length;for(let f=0;f<a;f++)for(let h=1;h<n.length;h++){let d=(f*t+n[h-1])*o,g=(f*t+n[h])*o;for(let p=0;p<e;p+=s){let m=r?p+s:(p+s)%e;l.set(r?[d+p,d+m,g+p,g+p,d+m,g+m]:[d+p,g+p,g+m,g+m,d+m,d+p],u),u+=6}}i.setIndex(new zt(l,1)),i.setDrawRange(0,c.length),i.userData.shadowStart=c.length,i.userData.shadowIndices=A}function dp(i){Kh(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Kh(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function Ul(i,t,e,n){let s=i.geometry;Kh(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,c;i.onBeforeShadow=()=>{c=s.drawRange.count,s.setDrawRange(o,Math.round(c/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,c)}import{spectatorZone as Xy}from"./summit.js";function pp(i,t,e){let n=[],s=[],r=[],o=[],a=new xt(11252149),c=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(E=>E.map(x=>new xt(x))),A=new F;function l(E,x){return new F(x*(t(E)-.24),0,0).applyMatrix4(i(E))}function u(E,x,_,y,I,v,M){A.lerpVectors(E,x,_);let B=y/Math.hypot(x.z-E.z,x.x-E.x);n.push(A.x+(E.z-x.z)*B,A.y+I,A.z+(x.x-E.x)*B),s.push(v.r*M,v.g*M,v.b*M)}function f(E){let x=n.length/3-1;r.push(x-E-1,x-E,x,x-E-1,x,x-1)}let h=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(E,x,_){for(let y=0;y<=1;y++)for(let I=0;I<h.length;I++){let[v,M,B]=h[I];u(E,x,y,_*v,M,a,B),y&&I&&f(h.length)}}function g(E,x,_,y,I,v){let M=.65+.12*Math.sin(I);for(let B=0;B<3;B++)for(let S=0;S<=6;S++){let w=(B+S/6)/3,b=.19+w*1.62,D=Math.sin(w*27+I)+.45*Math.cos(w*48+I),L=.047*Math.sin(I*5)*(w-.5),U=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*D,.86+L,.88],[-.042+.013*D,1-M+.018*D+L,.81],[-.044+.013*D,.986-M+.018*D+L,.59]];for(let N=0;N<U.length;N++){let[H,G,K]=U[N];u(b<=1?E:x,b<=1?x:_,b<=1?b:b-1,y*H,G,v[y<0?B:2-B],K*(1-.09*D)),N&&S&&f(U.length)}}}for(let E=-16;E<e;E+=4){if(E>=0&&!Xy(E))continue;let x=r.length;for(let _ of[-1,1]){let y=Array.from({length:5},(M,B)=>l(E+B,_));for(let M=0;M<4;M++)d(y[M],y[M+1],_);let I=Math.sin(E*39.71+_*7.6)*43831,v=I-Math.floor(I);v<.135&&g(y[1],y[2],y[3],_,E,c[v<.085?0:v<.115?1:2])}o.push({s:E,first:x,end:r.length})}let p=new Ft;p.setAttribute("position",new dt(n,3)),p.setAttribute("color",new dt(s,3)),p.setIndex(r),p.computeVertexNormals();let m=new Yt(p,new Ee({side:ie,vertexColors:!0,shininess:36,specular:3422267}));m.receiveShadow=!0,m.frustumCulled=!1;let C;return m.updateRange=E=>{let x=Math.floor(E/4)*4;if(x===C)return;C=x;let _=p.index.count,y=0;for(let I of o)Math.abs(I.s-x)<=48&&(_=Math.min(_,I.first),y=I.end);m.visible=y>_,p.setDrawRange(_,Math.max(0,y-_))},m}function gp(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[c,A,l,u]of e){let f=new xt(u);for(let[h,[d,g]]of o.entries()){let p=n.length/3,m=h===7?p-7:p+1;n.push(A*d,c,l*g+85e-5*Math.sin(135*c+d*3)),s.push(f.r,f.g,f.b),p>=8&&r.push(p-8,p,m-8,m-8,p,m)}}let a=i.gelPacket=new Ft;a.setAttribute("position",new dt(n,3)),a.setAttribute("color",new dt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Ee({vertexColors:!0,shininess:47,specular:5460057})}var ar=new hn,Yh=new Ie,Wh=new Ie,mp=new Ie,Co=new F,Zy=[.55,.854,1.157],qh=[.036,.044,.039];function Ip(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)Jh(n,r,0,e)}function Jh(i,t,e,n){let s=Zy[t];Yh.setFromEuler(ar.set(i.pitch,i.twist,i.roll,"ZXY"));let r=qh[t]+e*(.108-qh[t]);return Co.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Yh),Co.x+=i.sway,Co.y+=1.063+i.lift,Co.z+=.166-i.shift,Wh.copy(Yh).multiply(mp.setFromEuler(ar.set(.08,s,-.06*(t-1),"XYZ"))),n&&Xh(n,Co,0,0,r/.108),Co}function Xh(i,t,e,n,s){Wh.slerp(mp.setFromEuler(ar.set(1.42,0,0,"XYZ")),e),ar.setFromQuaternion(Wh,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,ar.x,ar.y,ar.z)}function Cp(i,t){return t+(1-t)*qh[i]/.108}function xp(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),c=t(o,a);if(c==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let l=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,u=e.getUint8(s+6)/10,f=Math.min(.92,.13*u);n.get(A).push({s:r,x:o,z:a,y:c-f,height:u+f,width:e.getUint8(s+7)/10,turn:l*Math.PI,flip:l<.5?-1:1,kind:2+Math.floor(l*157)%2,light:.78+.28*(l*33%1)})}return n}async function _p(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function Ep(i,t,e){let n=[],s=[];for(let[A,l]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,l.length*12]),n.push(...l));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,c=a.array.slice();return r.frustumCulled=!1,(A,l)=>{let u=0;for(let[f,h,d,g]of s)Math.abs(f-A)>2||Math.abs(h-l)>2||(a.array.set(c.subarray(d,d+g),u),u+=g);r.visible=u>0,o.setDrawRange(0,u),u&&(a.clearUpdateRanges(),a.addUpdateRange(0,u),a.needsUpdate=!0)}}function jy(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function yp(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return jy(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function vp(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,c=Object.entries(a).map(([g,p])=>{let m=new p.array.constructor((r+s.length)*p.itemSize);return m.set(p.array),i.setAttribute(g,new zt(m,p.itemSize)),[m,p.itemSize]});for(let g=0;g<s.length;g++){let p=s[g],m=p&127,C=p>>>12&127,E=m&1,x=(C&1)*((m>>1)+(C>>1)&1?-1:1),_=(m-E+(C-x)*65)/2,y=(m+E+(C+x)*65)/2,I=r+g;o[m+129*C]=I;for(let[M,B]of c)for(let S=0;S<B;S++){let w=(M[B*_+S]+M[B*y+S])*.5;M[B*I+S]=M instanceof Int16Array?Math.round(w):w}let v=(p>>24)*.25;a.position.array[I*3+1]+=v,a.ridgeDelta.array[I*2]-=v*16}let A=i.index.array,l=new Uint16Array(A.length+6*s.length),u=0;function f(g,p,m){l[u++]=g,l[u++]=p,l[u++]=m}function h(g,p){return o[g+p+64*(Math.floor(g/65)+Math.floor(p/65))]}function d(g,p,m,C,E,x){if(!C&&!E&&!x)return f(g,p,m);if(!C||x&&!E)return d(p,m,g,E,x,C);f(g,C,x||m),x?(f(C,p,E),f(E,m,x),f(C,E,x)):E?(f(C,p,E),f(C,E,m)):f(C,p,m)}for(let g=0;g<A.length;g+=3){let p=A[g],m=A[g+1],C=A[g+2];d(p,m,C,h(p,m),h(m,C),h(C,p))}if(u!==l.length)throw Error("Inconsistent crest edges");i.setIndex(new zt(l,1))}import{wheelRadius as mA}from"./gearing.js";function rn(i,t,e){let n=t*i.itemSize,s=e*i.itemSize,r=i.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(n,r.start),r.count=o-r.start}else{let o=i.instanceSpan??={start:0,count:0};o.start=n,o.count=s-n,i.updateRanges.push(o)}i.needsUpdate=!0}function Zh(i,t){i.instanceMatrix.count!==t&&(Bp(i.instanceMatrix,t),Bp(i.instanceColor,t))}function Bp(i,t){let e=t*i.itemSize,n=new Float32Array(e);n.set(i.array.subarray(0,e)),i.array=n,i.count=t}import{wheelRadius as $y}from"./gearing.js";function tv(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*$y)))}function Mp(i,t=1){let n=new mi(.05,1,i?16:32).rotateY(Math.PI/2),s=new wn(new Float32Array(128/t*3),3,!1,t).setUsage(qe);n.setAttribute("spokeParams",s);let r=new De({transparent:!0,depthWrite:!1,side:ie,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Hs(n,r,128);o.instanceMatrix.setUsage(qe),o.frustumCulled=!1,o.count=0;let a,c=1/60;function A(f){o.count=0,a==null||f<a?c=1/60:f>a&&(c=f-a),a=f}function l(f,h,d){if(o.count%t===0){let g=o.count/t,p=d?24:20,m=Math.fround(tv(h,c,p));(s.getY(g)!==p||s.getZ(g)!==m)&&(s.setXYZ(g,d?.289:i?.317:.282,p,m),rn(s,g,g+1))}o.setMatrixAt(o.count++,f)}function u(){o.visible=o.count>0,o.visible&&rn(o.instanceMatrix,0,o.count)}return{mesh:o,reset:A,add:l,finish:u}}import{at as xo,direction as Pl,shoulder as Sp,clamp as Ma,angle as bp}from"./race.js";function Tp(i,t,e){return i===null?t:t+Ma(bp(i-t)*Math.exp(-e*16),-.024,.024)}function Rp(i,t,e){let n=Ma(i,-.48,.48)+(t||0);return Ma(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var ys=i=>{let t=Ma(i,0,1);return t*t*(3-2*t)};function wp(i,t){return t<-.65||t>4?0:ys((i+4.5)/2.5)*ys((3-i)/2)*ys((t+.18)/.7)*ys((4-t)/1.35)}function Dp(){let i=new F,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:c}=r,A=a.s,l=!t,u=0,f=0;for(let D of c){if(D===a||D.finish)continue;let L=D.s-A;if(L<-6||L>3)continue;let U=D.x-a.x;t<=0&&(u=Math.max(u,wp(L,-U))),t>=0&&(f=Math.max(f,wp(L,U)))}l&&(t=u-f>=a.x*.38?1:-1);let h=Math.max(0,Sp(A)-.68-t*a.x),d=Math.abs(bp(Pl(A+5)-Pl(A-5))),g=Math.max(t===1?f:u,ys((2.6-h)/2.2),ys((d-.21)/.72)),p=l?1:1-Math.exp(-o*(g>e?10:2.4));if(e+=(g-e)*p,r.rear)return 0;let m=ys((1.05-s.aspect)/.65),C=2.75+m*1.28+.82*e,E=t*Math.min(h,2.68)*(1-.89*e),x=Math.sqrt(C*C-E*E),_=Math.max(0,A-x),y=Pl(_),I=Sp(_)-.61,v=Ma(a.x+E,-I,I),M=x-(A-_);s.position.set(xo(_,0)+v*Math.cos(y)+M*Math.sin(y),xo(_)+1.23+1.64*e,xo(_,1)-v*Math.sin(y)+M*Math.cos(y));let B=Pl(A),S=.32*(1-m)*(1-e);i.set(xo(A,0)+a.x*Math.cos(B)-S*Math.sin(B),xo(A)+.91+.31*e,xo(A,1)-a.x*Math.sin(B)-S*Math.cos(B));let w=Math.hypot(s.position.x-i.x,s.position.z-i.z),b=ys((2.85-w)/1.9);return s.position.y+=2.65*b,i.y-=.36*b,s.lookAt(i),t}}import{at as jh,direction as ev,roadSlope as nv}from"./race.js";function Sa(i,t,e,n,s=jh(e,0),r=jh(e,1)){let o=ev(e);i[t]=s+n*Math.cos(o),i[t+1]=jh(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function wa(i,t,e,n,s=0,r=nv(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function Qp(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(l){let u=(l-s)/2;return Number.isInteger(u)&&u>=0&&u<r?u*17:-1}function c(l){let u=a(l);if(u<0)return e(l);if(o[u+15])return t.fromArray(o,u);let f=e(l);return f.toArray(o,u),f}function A(l){let u=a(l);return u<0?n(l):o[u+16]||=n(l)}return{frame:c,edge:A}}import{at as $h,direction as iv,roadSlope as sv}from"./race.js";var vs=65040,Ol=iv(65e3),Gl=24,Fp=(Math.PI+Ol)*Gl,Lp=sv(65e3);function Np(i,t,e=0,n=0,s=0){let r=Ol-Math.min(t,Fp)/Gl,o=Math.max(0,t-Fp),a=Math.max(0,t-22),c=Lp*(t-t*t/48)-.0014*a*a,A=Lp*(1-t/24)-.0028*a;i.position.set($h(65e3,0)+Gl*(Math.cos(Ol)-Math.cos(r))+e*Math.cos(r),$h(65e3)+c,$h(65e3,1)+Gl*(Math.sin(r)-Math.sin(Ol))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function Up(i,t,e){let n=Math.min(1,Math.max(0,(t-(vs-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}import{gears as tu}from"./gearing.js";function Pp(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,c=-1;for(let A of t){if(A===e||!r[A.id])continue;let l=(A.s-e.s)*n;if(l>3.3+(i===A.id?.4:0))continue;let u=A.x-e.x-s*.68,f=l+(o?o.bike[A.id]:.27*u*u)-(i===A.id?.62:0);f<a&&(a=f,c=A.id)}return i=c,c}}function Op(i,t,e,n,s){let r=i.carbonFrame,o=new Ft,a=tu.map((p,m)=>i.driveChain.userData.select(m));a.push(i.driveChain);let c=r.attributes.position.count,A=c+Math.max(...a.map(p=>p.attributes.position.count)),l=["position","normal"];for(let p of[...l,"color"]){let m=new Float32Array(A*3);m.set(r.attributes[p].array),o.setAttribute(p,new zt(m,3))}let u=o.attributes.color,f=new Uint8Array(A);f.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new zt(f,1));for(let p=c;p<A;p++)u.setXYZ(p,.37,.4,.45);let h=r.index.count,d=new Uint16Array(h+Math.max(...a.map(p=>p.index.count)));d.set(r.index.array),o.setIndex(new zt(d,1)),o.userData.shadowIndices=h;let g=-1;o.userData.setGear=p=>{let m=tu[p]?p:tu.length;if(g===m)return;g=m;let C=a[m],E=n[m]??s;for(let x=0;x<l.length;x++){let _=l[x],y=o.attributes[_];y.array.set(E[x],e*3),y.array.set(C.attributes[_].array,c*3),y.clearUpdateRanges(),y.addUpdateRange(e*3,(A-e)*3),y.needsUpdate=!0}for(let x=0;x<C.index.count;x++)d[h+x]=c+C.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(h,C.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,h+C.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=ba(t.carbonFrame)}function ba(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var Gp=new Map;function yi(i){let t=Gp.get(i);return t||(t=new xt(i),Gp.set(i,t)),t}function kp(i,t,e){let n=t*3;return i[n]===Math.fround(e.r)&&i[n+1]===Math.fround(e.g)&&i[n+2]===Math.fround(e.b)}function zp(i,t,e){let n=yi(e);i.instanceColor&&kp(i.instanceColor.array,t,n)||(i.setColorAt(t,n),rn(i.instanceColor,t,t+1))}function Hp(i,t,e){let n=yi(e);kp(i.array,t,n)||(i.setXYZ(t,n.r,n.g,n.b),rn(i,t,t+1))}function eu(i,t,e){i.array[t]!==e&&(i.setX(t,e),rn(i,t,t+1))}import{unpack as lv}from"./packed.js";var rv=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],Vp=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let c=-2;c<=2;c++)Vp.set(i-n+2*c,{row:r,offset:o,width:a,j:c})});function Kp(i,t,e){let n=Vp.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var ov={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},_o={value:null};function Yp(){if(_o.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",rv.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],c=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,l)=>{t.save(),t.translate((l-(r.length-1)/2)*c,(n()-.5)*7),t.rotate((n()-.5)*.12);let u=ov[A==="\xC9"?"E":A].split(" ");for(let f=0;f<5;f++){t.lineWidth=f===0?12:3+n()*6,t.globalAlpha=f===0?.68:.39,t.strokeStyle=a;for(let h of u){t.beginPath();for(let d=0;d<h.length;d+=2){let g=(+h[d]-1)*c*.315+(n()-.5)*6,p=(+h[d+1]-1.5)*22+(n()-.5)*5;t.lineTo(g,p)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new fn(i);s.colorSpace=de,s.anisotropy=2,_o.value=s}var Wp=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as nu,direction as av,section as cv,verge as qp}from"./race.js";var Jp=[0,.208,.472,.697,1],Eo=[-20,15,14],Bs=96,Ms=1024,iu=407,Vi=12;function Xp(i,t,e){let n=cv(i),s=qp[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(qp[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,c=av(a),A=t*(6.65+o()*7.5),l=nu(a,0)+A*Math.cos(c),u=nu(a,1)-A*Math.sin(c);if(!cf(a,l,u))return;let f=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),h=7.6+o()*10.5,d=h*((f<2?.41:.54)+.24*o()),g=o()*Math.PI;return{s:a,x:l,z:u,y:(e(l,u)??nu(a))-.9,kind:f,height:h,width:d,turn:g,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function Zp(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,c=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(c),a%=1,c%=1,((1-c)*((1-a)*i[o]+a*i[o+1])+c*((1-a)*i[o+49]+a*i[o+50]))/20}}var su=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
`,ru=`
vChalk=chalkPlace;
canopyUV=roadPlace*vec2(1./${Vi}.,1./640.)+vec2(.5,0.);
`,ou=Wp+`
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
`;async function jp(){try{let i=new Uint8Array(await lv("canopy.bin")),t=Bs*Ms*iu/8;if(i.length<=t||(i.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:i.subarray(0,t),ground:i.subarray(t)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function $p(i,t){let e=t>=4*Ms?1:2,n=Bs*Ms/e,s=new Uint8Array(n*4),r=new Re(s,Bs,Ms*4/e,He);r.wrapT=ke,r.generateMipmaps=!0,r.magFilter=Ae,r.minFilter=Le,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(c,A){if(!i||Math.abs(A)>=Vi/2||c<1||c>=65e3)return 0;let l=Math.floor((A/Vi+.5)*Bs),u=Math.floor(c*Ms/160),f=0;for(let h=-4;h<=4;h+=2){let d=(u+h)*Bs+l;f+=i[d>>3]>>(d&7)&1}return f*.2*Math.min(1,Vi/2-Math.abs(A))},update(c){if(!(!i||c===a)){a=c;for(let A=c-1;A<=c+2;A++){let l=A&3;if(o[l]===A)continue;o[l]=A;let u=l*n;if(A<0||A>=iu)s.fill(0,u,u+n);else for(let f=0;f<Ms;f+=e){let h=(A*Ms+f)*Bs/8;for(let d=0;d<Bs/8;d++){let g=i[h++];for(let p=0;p<8;p++)s[u++]=(g>>p&1)*255}}r.needsUpdate=!0}}}}}var au=ce.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function t0(i,t){i.uniforms.chalkMap=_o,i.uniforms.forestShade={value:t},i.vertexShader=su+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+ru),i.fragmentShader=ou+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+au)}import{at as yo,direction as Av,roadSlope as hv}from"./race.js";function uv(i,t=new ne){let e=Av(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=Eo;return t.set(n,-s,r,yo(i,0),0,hv(i),o,yo(i),-s,-n,a,yo(i,1),0,0,0,1).invert()}function e0(i,t){let e=new ne,n=new F,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,l){if(uv(A,e),r.leafCentre.value=A,r.leafStrength.value=l?.31:.89,!t)for(let u=0;u<9;u++){let f=(u-4)*4,h=A+f;if(h<0||h>65e3){s[u*2]=s[u*2+1]=0;continue}n.set(yo(h,0),yo(h),yo(h,1)).applyMatrix4(e),s[u*2]=n.x,s[u*2+1]=n.y-f}}let a=new WeakSet;function c(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let l=A.onBeforeCompile,u=A.customProgramCacheKey();A.customProgramCacheKey=()=>u+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(f,h){l.call(this,f,h),Object.assign(f.uniforms,r),f.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${Vi}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),f.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+f.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${au}
      `)}}return{attach:c,update:o}}import{spectatorZone as fv}from"./summit.js";var n0=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],Ta={value:null},vo={value:0},Bo={value:1};function i0(){if(Ta.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;n0.forEach(([s,r,o,a,c],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let l=0;l<256;l+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(l,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[l,u]of[s,r].entries()){let f=Math.min(63,210/u.length);t.textAlign="center",t.fillStyle=l===0?a:c,t.font="italic 900 "+(l?83:74)+"px Arial";for(let[h,d]of[...u].entries())t.save(),t.translate(128+f*(h-(u.length-1)/2),78+l*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(d,0,0,f*.98),t.restore()}t.restore()}),Ta.value=new fn(i),Ta.value.colorSpace=de}function s0(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:c,indices:A}=i,l=new F;for(let u=t;u<e;u+=4){let f=Math.floor(u/32),h=f%2?-1:1;if(u%32!==20||!fv(u)||u<14480||f%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(u-x)));if(d<8||[100,200,300,500].some(x=>Math.abs(x-d)<6))continue;let g=n(u),p=(f*5+Math.floor(f/5))%n0.length,m=2.31+.14*Math.sin(f*37),C=.15*Math.sin(f*11),E=h*(s(u)+.81);for(let x of[!1,!0]){let _=r.length/3;for(let y=0;y<4;y++){let I=y%2,v=Math.floor(y/2),M=(I-.5)*(x?1.08:.043),B=x?(v-.5)*.65:-1.19+v*.93,S=M*Math.cos(C)-B*Math.sin(C);l.set(E+.84*S,m+B*Math.cos(C)+M*Math.sin(C),h*.54*S+(x?.025:0)).applyMatrix4(g),r.push(...l.toArray()),c.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,u,0,0),o.push((p%2+.017+.966*I)/2,(2-Math.floor(p/2)+.018+.964*v)/3)}A.push(_,_+1,_+2,_+2,_+1,_+3)}}}import{spectatorZone as dv}from"./summit.js";var Wn={value:0},Ki={value:0},o0=new Ze({side:ie,vertexColors:!0});o0.onBeforeCompile=i=>{i0(),i.uniforms.signMap=Ta,i.uniforms.passing=vo,i.uniforms.motion=Bo,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=Wn,i.uniforms.courseWind=Ki,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var pv=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],r0=[0,1,0,2,0,3,0,0,4,2,0,5,0];function gv(i){return pv[r0[i%r0.length]]}function a0(i,t,e,n,s){let r=[],o=[],a=[],c=[],A=[],l=new F;for(let f=t;f<e;f+=4){let h=Math.floor(f/32);if(!dv(f)||f%32!==4*((h*7+3)%5))continue;let d=h%2?1:-1,g=n(f),p=d*(s(f)+.48),m=new F(p,0,0).applyMatrix4(g),C=3.61+.43*Math.sin(h*43),E=gv(h),x=E[0],_=x?2:4,y=x?12:6,I=E[4]||[0,1/3,2/3,1];i.shape("bar",12764871,p,C/2,0,.021,C,.021);for(let v=0;v<3;v++){let M=new xt(E[1+v]);for(let B=0;B<=y;B++)for(let S=0;S<=_;S++){let w=x?B/y:(v+B/y)/3,b=x?I[v]+(I[v+1]-I[v])*S/_:S/_,D=r.length/3;l.set(p+d*w*1.47,C-.04-.96*b-.25*w*w,.36*w+.09*Math.sin(9*w)*w).applyMatrix4(g),r.push(l.x,l.y,l.z),o.push(w,b),a.push(d,h%19,m.x,m.z),c.push(M.r,M.g,M.b),B&&S&&A.push(D-_-2,D-1,D,D-_-2,D,D-_-1)}}}if(s0({pos:r,uv:o,wind:a,colors:c,indices:A},t,e,n,s),!r.length)return;let u=new Ft;for(let[f,h,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",c,3]])u.setAttribute(f,new dt(h,d));u.setIndex(A),i.add(new Yt(u,o0))}var c0=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function l0(i){Object.assign(i.uniforms,{raceStation:vo,cheersEnabled:Bo,cheerTime:Wn}),i.vertexShader=`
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
  `)}function h0(i){i.vertexColors=!0,i.onBeforeCompile=l0,i.map.anisotropy=4;let t=new Xr({depthPacking:Ih,map:i.map,alphaTest:i.alphaTest,side:ie});return t.onBeforeCompile=l0,t}var Nn=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function u0(i,t,e,n,s){let r=[],o=[],a=[],c=[],A=[],l=[],u=new F;function f(d,g,p,m,C,E){let x=r.length/3,_=c0[i],y=new xt(16774893),I=_.length;for(let v=0;v<=2*I;v++){let M=v>>1,B=!(v%2),S=B?M===0?0:M===I?1:(_[M-1]+_[M])/2:_[M],w=d+8*(m?1-S:S),b=E*31+M,D=B?b-1:b,L=(Nn(b)+Nn(D))*.5,U=C?.022:.057,N=C?-.095:.28+p*.66,H=(p?.24:0)+.1*L,G=n(w),K=s(w)+N,Z=6.28*Nn(b+152);for(let et of[0,.37,1]){let ot=U*(B?.38:-(.52+L*.48)),k=g*ot*(et===0?.45:1);A.push(G.elements[0]*k,G.elements[2]*k),u.set(g*K,0,0).applyMatrix4(G),r.push(u.x,u.y+.68+H+2.12*et,u.z),a.push(S,et);let P=(p?.63:.96)*(B?.91:1)*(et===0?.43:1)*(.88+.16*Nn(b+89));o.push(y.r*P,y.g*P,y.b*P),c.push(w,Z,et===0?0:et===1?1.27:.75,6.28*Nn(D+152))}}l.push({first:x,s:d,columns:2*I})}function h(){if(!l.length)return;let d=new Ft;for(let[C,E,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",c,4],["relief",A,2]])d.setAttribute(C,new dt(E,x));let g=new zt(new Uint16Array(l.length*2*c0[i].length*12),1).setUsage(qe);d.setIndex(g);let p=new Yt(d,t);p.customDepthMaterial=e,p.frustumCulled=!0;let m;return p.updateCrowd=C=>{let E=Math.floor(C/8);if(m===E)return;if(m!==void 0&&!l.some(({s:y})=>Math.abs(y/8-m)<=5!=Math.abs(y/8-E)<=5)){m=E;return}m=E;let x=0,_=g.array;for(let{first:y,s:I,columns:v}of l){let M=Math.abs(I/8-E)<=5,B=M?v:8;for(let S=0;S<B;S++){let w=y+3*Math.round(S*v/B),b=y+3*Math.round((S+1)*v/B),D=M?1:2;for(let L=0;L<2;L+=D)_[x++]=w+L,_[x++]=b+L,_[x++]=b+L+D,_[x++]=w+L,_[x++]=b+L+D,_[x++]=w+L+D}}d.setDrawRange(0,x),g.clearUpdateRanges(),g.addUpdateRange(0,x),g.needsUpdate=!0},p}return{add:f,finish:h}}var A0=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function f0(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=[],A=[],l=new F;function u(h,d){let g=h/8+d*113,p=c.length,m=3+Math.floor(Nn(g)*3),C=A0.map((x,_)=>_);for(let x=C.length-1;x>0;x--){let _=Math.floor(Nn(h*3+x)*(x+1));[C[x],C[_]]=[C[_],C[x]]}let E=.65+Nn(g+159)*1.3;for(let x=0;x<m;x++){let _=C[(d<0?0:6)+x],[y,I,v,M]=A0[_],B=g*29+x,S=h+E+x*.78+(x>=2?1.32:0)+.11*Nn(B),w=t(S),b=e(S),D=.89+.17*Nn(B+99),L=D*(I-y)/(M-v),U=.42+.21*Nn(B+9),N=6.28*Nn(B+88),H=d<0,G=n.length/3;for(let K=0;K<3;K++){let Z=K*.5,et=(Z-.5)*L;for(let ot=0;ot<3;ot++){let k=ot*.5,P=.07+d*et*U+(K===1?-.046:.042)-.037*k;l.set(d*(b+P),0,d*et*Math.sqrt(1-U*U)).applyMatrix4(w),n.push(l.x,l.y+.84+D*k,l.z),s.push((y+(I-y)*(H?1-Z:Z))/1254,1-(M-(M-v)*k)/1254);let V=[.35,.92,1.03][ot]*(K===1?1:.85)*(.86+.14*Nn(B+75));r.push(V,V*.96,V*.91),o.push(0,0);let j=[1,7,8].includes(_);if(a.push(S,N,k*(j?.23:1.05),N+.4),K&&ot){let q=G+3*K+ot;c.push(q-4,q-1,q,q-4,q,q-3)}}}}A.push({s:h,first:p,end:c.length})}function f(){if(!A.length)return;let h=new Ft;for(let[p,m,C]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])h.setAttribute(p,new dt(m,C));h.setIndex(c);let d=new Yt(h,i);d.customDepthMaterial=i.userData.cheerDepth;let g;return d.updateCrowd=p=>{let m=Math.floor(p/8)*8;if(g===m)return;g=m;let C=h.index.count,E=0;for(let x of A)Math.abs(x.s-m)<=64&&(C=Math.min(C,x.first),E=x.end);d.visible=E>C,h.setDrawRange(C,Math.max(0,E-C))},d}return{add:u,finish:f}}import{frontGrid as fB}from"./start-grid.js";function d0(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],c=[],A=[],l=(x,_,y)=>new F(x,_,y),u=(x,_,y)=>l(Math.cos(x)*_,y,Math.sin(x)*_);function f(x,_,y,I,v=1){o.push(x.x,x.y,x.z),c.push(_,1-y),a.push(I,I*v,I*(v===1?1.04:.85))}let h=n?.75:.5;function d(x,_,y,I,v){let M=_.clone().sub(x).normalize(),B=M.clone().cross(l(0,0,1)).normalize(),S=M.clone().cross(B);for(let w=0;w<=v;w++){let b=w/v*2*Math.PI,D=B.clone().multiplyScalar(Math.cos(b)).addScaledVector(S,Math.sin(b)),L=(n?.66:1.22)*(.56+.73*Math.max(0,D.x*.62-D.z*.78)),U=h+.011+.228*w/v,N=o.length/3;f(x.clone().addScaledVector(D,y),U,.99,L*.71),f(_.clone().addScaledVector(D,I),U,.52,L),w&&A.push(N-2,N,N-1,N,N+1,N-1)}}let g=l(0,-.015,0),p=l(e?.012:.048,e?.975:.83,e?0:.014);d(g,p,n?.017:.024,.004,t?5:8);function m(x,_,y,I,v,M,B){let S=_.clone().sub(x).normalize(),w=u(I+Math.PI*.5,y,0).applyAxisAngle(S,v),b=M%2*.5+.008,D=b+.484,L=M===2?.508:.008,U=L+.484,N=o.length/3,H=r()>.5;for(let[G,K,Z,et]of[[x,-1,U,.56],[x,1,U,.64],[_,-1,L,1],[_,1,L,1.14]])f(G.clone().addScaledVector(w,K),H===(K===1)?b:D,Z,B*et,e?1.04:.98);A.push(N,N+1,N+2,N+2,N+1,N+3)}let C=e?t?36:55:t?30:46;for(let x=0;x<C;x++){let _=(x+r()*.77)/C,y=x*2.39996+r()*.52,I=e?(i===0?.135:.265)+_*(i===0?.82:.69):.23+_*.55,v=g.clone().lerp(p,I/p.y),M=(.8+.29*r())*(e?.5*(1-.91*_):.54*Math.sqrt(1-(_-.34)**2*1.7)),B=e?.015+.08*r()+.07*_:.055+.2*r()+.064*_,S=v.clone().add(u(y,M,Math.min(1.014-I,B))),w=v.distanceTo(S),b=1+.23*Math.sin(x*7.82+i),D=(e?.43:.39)*w*(t?1.18:1)*b,L=e?0:n?1:2,U=(e?1.52:1.12)*(.58+.6*_)*(.84+r()*.4);x%(t?5:3)===0&&d(v,v.clone().lerp(S,.67),e?.006:.011,.002,t?3:4);let N=(r()-.5)*1.45;m(v,S,D,y,N,L,U),(!t||x%3!==0)&&m(v,S,D*.9,y,N+1.44,L,U*.9)}let E=new Ft;for(let[x,_,y]of[["position",o,3],["uv",c,2],["color",a,3]])E.setAttribute(x,new dt(_,y));return E.setIndex(A),E.computeVertexNormals(),E.computeBoundingSphere(),E}function p0(i,t){let e=new Ze({map:i,vertexColors:!0,side:ie,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=Wn,n.uniforms.crosswind=Ki,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function g0(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function m0(){let e=new Float32Array(131072);function n(o,a,c,A,l,u,f){let h=Math.abs(c);for(let d=0;d<=h;d++){let g=d/h,p=o+Math.sign(c)*d,m=a+A*g+l*4*g*(1-g),C=u*(1-.53*g),E=f*Math.sin(Math.PI*g)**.7;for(let x=Math.max(0,Math.floor(m-C*3));x<=Math.min(255,m+C*3);x++){let _=(x-m)/C;e[x*512+p]+=E*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[c,A,l,u,f,h]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,c+o*3,-o*A,l+o*6,u,f,h)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),c=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,c);s[o*4]=128+a*A,s[o*4+1]=128+c*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Re(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Le,r.magFilter=Ae,r.needsUpdate=!0,r}function I0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let l=0;l<256;l+=4)e.fillRect(l,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let c=e.createLinearGradient(0,0,0,128);c.addColorStop(0,"#080d2544"),c.addColorStop(.17,"#00000000"),c.addColorStop(.48,"#ffffff14"),c.addColorStop(.8,"#11132516"),c.addColorStop(1,"#11132565"),e.fillStyle=c,e.fillRect(0,0,256,128),e.restore()}),t}var mv=new F(0,-1,0),Iv=new Ie(1,0,0,0);function C0(i,t){return i.setFromUnitVectors(mv,t).multiply(Iv)}function _0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let c=0;c<256;c++)for(let A=0;A<512;A++){let l=(c*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let u=((o>>>24)-128)/128,f=(r[l+1]-128)*.88+(r[l]-128)*.25-(255-r[l+2])*.55,d=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(c>>1&1))%3===0&&c%2===0,g=f+u*10+((A+c)%3===0?5:-2)-(d?35:0);s[l]=g>0?255:10,s[l+1]=g>0?253:16,s[l+2]=g>0?242:34,s[l+3]=Math.min(88,Math.abs(g))}e.putImageData(n,0,0);function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let c of[-1,1])e.beginPath(),e.moveTo(256+c*34,0),e.quadraticCurveTo(256+c*52,50,256+c*106,72),e.lineTo(256+c*106,255),a();for(let c of[151,221,291])e.beginPath(),e.moveTo(c,169),e.quadraticCurveTo(c+35,176,c+70,169),a();for(let c of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(c,185,64,46);e.shadowBlur=0;for(let c of[12,237,251])e.beginPath(),e.moveTo(0,c),e.lineTo(512,c),a();return t}var x0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function E0(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(x0[t%x0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function y0(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function cu(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}function kl(i,t,e,n){let s=new Ft,r=i*t,o=e*r,a=(i-1)*t*6,c=o>65535?Uint32Array:Uint16Array,A=new c(e*a),l=0;for(let E=0;E<e;E++)for(let x=1;x<i;x++){let _=E*r+x*t;for(let y=0;y<t;y++){let I=_+y,v=_+(y+1)%t;A[l++]=I-t,A[l++]=I,A[l++]=v,A[l++]=v,A[l++]=v-t,A[l++]=I-t}}s.setIndex(new zt(A,1));for(let E of["position","normal","color"]){let x=new zt(new Float32Array(o*3),3);s.setAttribute(E,x.setUsage(qe))}let{position:u,normal:f,color:h}=s.attributes,d=Array.from({length:e},()=>({})),g=0;function p(E,x,_){if(g===e)throw new RangeError("Limb capacity exceeded");let y=d[g],I=g++*r;return(y.skin!==E||y.kit!==x||y.side!==_)&&(n(h,I,E,x,_),y.skin=E,y.kit=x,y.side=_,rn(h,I,I+r)),I}function m(){g=0}function C(){s.setDrawRange(0,g*a),g&&(rn(u,0,g*r),rn(f,0,g*r))}return{geometry:s,position:u,normal:f,next:p,reset:m,finish:C}}var v0=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function B0(i,t){let e=i?7:12,n=i?v0.filter((B,S)=>![2,4,6,9,12].includes(S)):v0,{geometry:s,position:r,normal:o,next:a,reset:c,finish:A}=kl(n.length,e,t,v),l=new Yt(s,new Ee({vertexColors:!0,shininess:22,specular:1446673}));l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.renderOrder=-4,i||Ul(l,n.length,e,[0,1,3,5,7,8,11,13,14]);let u=Array.from({length:e},(B,S)=>{let w=S*Math.PI*2/e;return[Math.sin(w),Math.cos(w)]}),f=new Float64Array(n.length*e);for(let B=0;B<n.length;B++){let S=Math.max(0,1-2*Math.abs(n[B][0]-1.5));for(let w=0;w<e;w++)f[B*e+w]=Math.max(0,u[w][1])*S}let h=new F,d=new F,g=new F,p=new F,m=new F,C=new F,E=new F,x=new F,_=new F,y=new F,I=new F;function v(B,S,w){let b=yi(w),D=0;for(let[L,,,U]of n){let N=Math.max(0,1-Math.abs(L-1.5)*1.6);for(let[,H]of u){let G=Math.max(0,-H)*N,K=f[D++],Z=U*(1-.38*G-.12*Math.max(0,-H));B.setXYZ(S++,b.r*Z,b.g*Z*(1-.08*K),b.b*Z*(1-.1*K))}}}function M(B,S,w,b,D,L){let U=a(D);U||l.position.setFromMatrixPosition(B),h.subVectors(w,S).normalize(),d.subVectors(b,w);let N=d.length();d.normalize(),g.crossVectors(h,d);let H=Math.atan2(g.length(),h.dot(d));g.lengthSq()<1e-10&&(g.set(1,0,0),Math.abs(h.x)>.88&&g.set(0,1,0),g.addScaledVector(h,-g.dot(h))),g.normalize(),p.crossVectors(h,g);let G=Math.tan(H*.5),K=en.clamp(.052*G,.018,.091),Z=K/Math.max(G,1e-6);E.copy(w).addScaledVector(h,-K);for(let et=0;et<n.length;et++){let[ot,k,P]=n[et],V=H*Math.max(0,Math.min(ot-1,1));m.copy(p).multiplyScalar(Math.cos(V)).addScaledVector(h,Math.sin(V)),ot<=1?C.copy(E).addScaledVector(h,(ot-1)*(.143-K)):ot<2&&G<1e-6?C.copy(w).addScaledVector(h,2*(ot-1.5)*K):ot<2?C.copy(E).addScaledVector(m,Z).addScaledVector(p,-Z):C.copy(w).addScaledVector(d,K+(N-.013-K)*(ot-2));let j=P*.001*L,q=ot>=1&&ot<=2?Math.min(Z*.85,j):j;for(let it=0;it<e;it++){let[gt,ct]=u[it],It=ct<0?q:j,Dt=f[et*e+it];x.copy(C).addScaledVector(g,gt*k*.001*L).addScaledVector(m,ct*It+.004*Dt*Dt).applyMatrix4(B).sub(l.position);let Rt=U+et*e+it;r.setXYZ(Rt,x.x,x.y,x.z)}}for(let et=0;et<n.length;et++)for(let ot=0;ot<e;ot++){let k=U+et*e+ot;y.fromBufferAttribute(r,et===n.length-1?k:k+e).sub(x.fromBufferAttribute(r,et===0?k:k-e)),I.fromBufferAttribute(r,ot===e-1?k+1-e:k+1).sub(x.fromBufferAttribute(r,ot===0?k+e-1:k-1)),_.crossVectors(y,I).normalize(),o.setXYZ(k,_.x,_.y,_.z)}}return{mesh:l,add:M,reset:c,finish:A}}var Ye={value:0},S0={value:null};function lu(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=Ye,r.uniforms.environmentSky=S0,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function w0(i,t,e,n,s,r=!1,o){if(S0.value=s,lu(i,`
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
   float lane=(canopyUV.x-.5)*${Vi}.;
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
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let c of a)lu(c,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let c of[n.leaf0,n.grove,n.crown0].filter(Boolean))lu(c,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function b0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ze({map:new fn(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function T0(i){let t=new zt(new Float32Array(1920),3).setUsage(qe),e=new Ft;e.setAttribute("position",t);let n=new Wr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new Xo(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(h,d)=>Math.abs(Math.sin(29.351*d)*2187.113)%1),o=0,a=0,c=0,A=1;function l(h){if(o=0,!h.weather)return;let d=h.weather===2;n.size=d?.038:.021,n.opacity=d?.72:.44,a=h.time*3,c=h.p.s,A=h.rear?-1:1}function u(h,d,g){if(o===t.count||h.v<1.5||h.finish)return;let p=A*(h.s-c);if(p<-.6||p>18)return;let m=d.elements,C=m[8],E=m[9],x=m[10],_=m[12]+.51*C,y=m[13]+.51*E,I=m[14]+.51*x,v=Math.cos(g),M=Math.sin(g),B=1.35+Math.min(h.v,18)*.34,S=Math.min(h.id?25:100,Math.floor(h.v*(h.id?2.6:10)),t.count-o);for(let w=0;w<S;w++){let b=(w*7+h.id*29)%1020,D=(a+r[b])%1/3,L=.04+D*B*r[b+1],U=D*(r[b+2]-.5)*1.95,N=D*(1.7+r[b+3]*1.9-4.905*D);t.setXYZ(o++,_+v*U+C*L,y+N+E*L,I-M*U+x*L)}}function f(){s.visible=o>0,e.setDrawRange(0,o),o&&rn(t,0,o)}return{reset:l,add:u,finish:f}}function Cv(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}var M0=new WeakSet;function R0(i){if(i.transparent||M0.has(i))return;M0.add(i);let t=i.onBeforeCompile,e=i.customProgramCacheKey();i.customProgramCacheKey=()=>e+"-rider-mask",i.onBeforeCompile=function(n,s){t.call(this,n,s),n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)}}function D0(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new wt},speed:{value:0},flow:{value:new F},weather:Ye},s=new De({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 }`}),r=new Yt(new Cn(2,2),s),o=new Oi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(c,A,l,u,f)=>{Cv(n.flow.value,A,l,u,f);let{width:h,height:d}=i.domElement;(!e||e.image.width!==h||e.image.height!==d)&&(e?.dispose(),e=n.frame.value=new Zo(h,d),e.magFilter=e.minFilter=Ae,n.texel.value.set(1/h,1/d)),n.speed.value=a.matches?0:c,i.copyFramebufferToTexture(e),i.render(r,o)}}var Q0=i=>i?14:32,xv=i=>i?12:20;function F0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function L0(i,t){let e=new Uint8Array(160),n=Q0(t),s,r;function o(c,A){e[c-i+(A>0?1:0)]=1}function a(c,A,l,u,f){let h=c>0?1:0;for(let d=i;d<i+160;d+=2){let g=d-i+h;if(!e[g])continue;let p=(d-A)/2*l;if((p+l+3)*3>=u.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let m=1/0,C=1/0,E=1/0,x=-1/0,_=-1/0,y=-1/0,I=F0(Math.imul(d+h+43,1655298541)),v=.5+.5*Math.sin(d*.52+c*1.8);for(let B=0;B<n;B++){let S=I()<.48?0:I()<.7?1:2,w=S?I():.43+.57*I(),b=I(),D=p+S,L=D+(w>b?1:l),U=D+l+1,N=1-Math.max(w,b),H=Math.abs(w-b),G=Math.min(w,b),K=(g*n+B)*8;for(let k=0;k<3;k++)s[K+k]=u[3*D+k]*N+u[3*L+k]*H+u[3*U+k]*G;let Z=(S===0?.085+.065*w:.16+.12*v)*(.56+I()*.96),et=I()*Math.PI*2,ot=1.34*Z;m=Math.min(m,s[K]-ot),x=Math.max(x,s[K]+ot),C=Math.min(C,s[K+1]-.095*Z),_=Math.max(_,s[K+1]+1.09*Z),E=Math.min(E,s[K+2]-1.03*Z),y=Math.max(y,s[K+2]+1.03*Z),s[K+3]=Z,s[K+4]=Math.cos(et),s[K+5]=Math.sin(et),s[K+6]=(f[D*3+1]*N+f[L*3+1]*H+f[U*3+1]*G)*(.76+.48*I()),s[K+7]=I()*.55+.26*v}let M=6*g;r[M]=m,r[M+1]=C,r[M+2]=E,r[M+3]=x,r[M+4]=_,r[M+5]=y}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function N0(i){let t=new Ws,e=F0(20975),n=[],s=[],r=[],o=i?7:13;for(let C=0;C<o;C++){let w=function(b,D){let L=y+(.1*b+.9*b*b)*v;for(let U of[-1,1])n.push(x*L-_*U*D,I*b,_*L+x*U*D),s.push(b,S*(U<0?.92:1.08))},E=C*2.39996,x=Math.cos(E),_=Math.sin(E),y=.49*Math.sqrt(e()),I=.54+.64*e(),v=.14+.39*e(),M=(i?.047:.035)*(.72+.55*e()),B=n.length/3,S=.69+.48*e();w(0,M),w(.55,M*.65),n.push(x*(y+v),I,_*(y+v)),s.push(1,S),r.push(B,B+1,B+2,B+2,B+1,B+3,B+2,B+3,B+4)}t.setIndex(r),t.setAttribute("position",new dt(n,3)),t.setAttribute("leaf",new dt(s,2));let a=xv(i),c=2*Q0(i)*8,A=new qs(new Float32Array(c*(a/2+6)),8);A.setUsage(qe),t.setAttribute("root",new Fn(A,4,0)),t.setAttribute("aspect",new Fn(A,4,4));let l=new De({uniforms:{weather:Ye,clock:Wn,wind:Ki},side:ie,vertexShader:`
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
     }`}),u=new Yt(t,l);u.frustumCulled=!1;let f=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),h=c/2,d=-1,g,p=0;function m(C,E,x,_){let y=Math.floor(E/2),I=y!==d||g!==x;if(I){d=y,g=x;let M=y-(x?a/2:5),B=y+(x?5:a/2),S=p;p=0;for(let w=Math.max(0,M);w<=B;w++){let b=C.get(Math.floor(w/80)),D=b?.grassRows;if(D)for(let L=0;L<2;L++){let U=w%80*2+L,N=U*h;if(!D[N+3])continue;let H=f[p++];H.source=D,H.bounds=b.grassBounds,H.offset=N,H.box=U*6}}for(let w=p;w<S;w++)f[w].source=f[w].bounds=null}for(let M=0;M<p;M++){let B=f[M],S=!_||!B.bounds||!va(B.bounds,B.box,_.planes);B.visible!==S&&(B.visible=S,I=!0)}if(!I)return;let v=0;for(let M=0;M<p;M++){let{visible:B,source:S,offset:w}=f[M];if(B)for(let b=w;b<w+h;b++)A.array[v++]=S[b]}u.visible=v>0,t.instanceCount=v/8,v&&(A.clearUpdateRanges(),A.addUpdateRange(0,v),A.needsUpdate=!0)}return{mesh:u,update:m}}function U0(i,t,e,n,s,r){return e?.roadY(n,s,r)??i.get(t-1)?.roadY(n,s,r)??i.get(t+1)?.roadY(n,s,r)??e?.roadY(n-8,s,r)??e?.roadY(n+8,s,r)}function P0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=e.get(n),r=2*Math.floor(t/2),{x:o,z:a}=i.position,c=Math.sin(i.rotation.y),A=Math.cos(i.rotation.y),l=i.rotation.x;for(let u=0;u<5;u++){let f=.51*Math.cos(l),h=f*c,d=f*A,g=U0(e,n,s,r,o-h,a-d),p=U0(e,n,s,r,o+h,a+d);if(g==null||p==null)break;let m=Math.atan2(g-p,2*f);i.position.y=.5*(g+p);let C=Math.abs(m-l);if(l=m,C<5e-4)break}l!==i.rotation.x&&(i.rotation.x=l)}function Au(i,t,e){let n=t*3;function s(r,o,a,c,A){let l=c-i[r],u=A-i[r+2],f=i[o]-i[r],h=i[o+2]-i[r+2],d=i[a]-i[r],g=i[a+2]-i[r+2],p=f*g-h*d;if(Math.abs(p)<1e-8)return;let m=(l*g-u*d)/p,C=(f*u-h*l)/p;if(m>=-1e-6&&C>=-1e-6&&m+C<=1.000001)return i[r+1]+m*(i[o+1]-i[r+1])+C*(i[a+1]-i[r+1])}return(r,o,a)=>{let c=(r-e)/2;for(let A=Math.max(0,c-2);A<=c+1&&(A+1)*n<i.length;A++)for(let l=0;l<t-1;l++){let u=A*n+3*l,f=u+n,h=s(u,f,f+3,o,a)??s(u,f+3,u+3,o,a);if(h!==void 0)return h}}}import{road as dB}from"./race.js";function O0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let c=0;c<o.length;c+=3){let A=o[c],l=o[c+1],u=o[c+2],f=A%t,h=Math.floor(A/t),d=l%t,g=Math.floor(l/t),p=u%t,m=Math.floor(u/t),C=(g-h)*(p-f)-(d-f)*(m-h);if(C===1)continue;let E=Math.min(f,d,p),x=Math.max(f,d,p),_=Math.min(h,g,m),y=Math.max(h,g,m);for(let I=_;I<=y;I++)for(let v=E;v<=x;v++){let M=(I-h)*(p-f)-(v-f)*(m-h),B=(g-h)*(v-f)-(d-f)*(I-h);if(M<0||B<0||M+B>C)continue;let S=I*t+v,w=i[A]+(M*(i[l]-i[A])+B*(i[u]-i[A]))/C;s[2*S+a]=Math.round((w-i[S])*16)}}}return e&&(r(e,0),r(n,1)),s}var hu=2310,uu=5500,fu=3850;function du(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?fu:hu}.,d);
  float farWeight=smoothstep(4640.,${uu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var G0=du(!1);function k0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)e.add(n(a,c))}return(s,r)=>e.has(n(s,r))}function z0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let c=t[a],A=t[a+1],l=t[a+2],u=Math.min(c%e,A%e,l%e),f=Math.floor(Math.min(c,A,l)/e);if(Math.max(c%e,A%e,l%e)-u!==1||Math.floor(Math.max(c,A,l)/e)-f!==1||!(u+f&1)||!r(u+n,f+s))continue;let h=u+f*e,d=o[h];d===-1?o[h]=a:(t[d]=h,t[d+1]=h+e,t[d+2]=h+e+1,t[a]=h,t[a+1]=h+e+1,t[a+2]=h+1)}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){if(!(c+a&1)||r(n+c,s+a))continue;let A=6*(a*(e-1)+c),l=a*e+c;i[A+2]=l+1,i[A+3]=l+e}}var cr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,c=0,A=0,l=0;for(s&1?a=c=A=e:r=o=l=e;(s>>=1)>1;){let f=r+a>>1,h=o+c>>1;s&1?(a=r,c=o,r=A,o=l):(r=a,o=c,a=A,c=l),A=f,l=h}let u=n*4;this.coords[u+0]=r,this.coords[u+1]=o,this.coords[u+2]=a,this.coords[u+3]=c}}createTile(t){return new pu(t,this)}},pu=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let c=a*4,A=n[c+0],l=n[c+1],u=n[c+2],f=n[c+3],h=A+u>>1,d=l+f>>1,g=h+d-l,p=d+A-h,m=(r[l*s+A]+r[f*s+u])/2,C=d*s+h,E=Math.abs(m-r[C]);if(o[C]=Math.max(o[C],E),a<e){let x=(l+p>>1)*s+(A+g>>1),_=(f+p>>1)*s+(u+g>>1);o[C]=Math.max(o[C],o[x],o[_])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function c(h,d,g,p,m,C){let E=h+g>>1,x=d+p>>1;Math.abs(h-m)+Math.abs(d-C)>1&&s[x*e+E]>t?(c(m,C,h,d,E,x),c(g,p,m,C,E,x)):(n[d*e+h]=n[d*e+h]||++r,n[p*e+g]=n[p*e+g]||++r,n[C*e+m]=n[C*e+m]||++r,o++)}c(0,0,a,a,a,0),c(a,a,0,0,0,a);let A=new Uint16Array(r*2),l=new Uint32Array(o*3),u=0;function f(h,d,g,p,m,C){let E=h+g>>1,x=d+p>>1;if(Math.abs(h-m)+Math.abs(d-C)>1&&s[x*e+E]>t)f(m,C,h,d,E,x),f(g,p,m,C,E,x);else{let _=n[d*e+h]-1,y=n[p*e+g]-1,I=n[C*e+m]-1;A[2*_]=h,A[2*_+1]=d,A[2*y]=g,A[2*y+1]=p,A[2*I]=m,A[2*I+1]=C,l[u++]=_,l[u++]=y,l[u++]=I}}return f(0,0,a,a,a,0),f(a,a,0,0,0,a),{vertices:A,triangles:l}}};var gu=new Map;function H0(i,t,e=t===65?55:90){gu.has(t)||gu.set(t,new cr(t));let n=gu.get(t).createTile(i);mu(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=l=>s[l*2]+t*s[l*2+1];function c(l,u){return l<t&&u<t||l>=t*(t-1)&&u>=t*(t-1)?Math.abs(l-u):l%t===u%t&&(l%t===0||l%t===t-1)?Math.abs(l-u)/t:0}function A(l,u,f){if(c(l,u)>1){let h=(l+u)/2;A(l,h,f),A(h,u,f)}else c(u,f)>1?A(u,f,l):c(f,l)>1?A(f,l,u):o.push(l,u,f)}for(let l=0;l<r.length;l+=3)A(a(r[l]),a(r[l+1]),a(r[l+2]));return new Uint16Array(o)}function mu(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let c=1;c<e.length;c++)e[c]>e[s]&&(s=c);let r=-1,o=t*.6,a=n===65?4:2;for(let c=a;c<n-a;c++)for(let A=a;A<n-a;A++){let l=c*n+A,u=e[l];if(u<1500||u<e[l+1]||u<=e[l-1]||u<e[l+n]||u<=e[l-n])continue;let f=u-Math.max(e[l-a],e[l+a],e[l-n*a],e[l+n*a]);f>o&&(o=f,r=l)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}import{unpack as _v}from"./packed.js";var Mo={value:null};async function V0(){if(Mo.value)return;let i;try{if(i=new Uint8Array(await _v("pavement.pack")),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Re(i,i.length===2?1:256,i.length===2?1:2048,ln);t.wrapS=t.wrapT=ke,t.magFilter=Ae,t.minFilter=Le,t.generateMipmaps=!0,t.needsUpdate=!0,Mo.value=t}var K0=`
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
  `}import{places as Ev,at as Ss,direction as yv,section as vv,verge as Iu,shoulder as Y0}from"./race.js";var Hl=new Map;for(let i of Object.values(Ev.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),c={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,l=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let u=Math.floor((t-A)/32);u<=Math.floor((t+A)/32);u++)for(let f=Math.floor((e-l)/32);f<=Math.floor((e+l)/32);f++){let h=u*65536+f;Hl.has(h)||Hl.set(h,[]),Hl.get(h).push(c)}}function W0(i,t,e){let n=Hl.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),c=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+c*c<(e+.8)**2)return!1}return!0}var Ra=new Map;for(let i=0;i<=65e3;i+=4){let t=Ss(i,0),e=Ss(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);Ra.has(n)||Ra.set(n,[]),Ra.get(n).push(t,e,i)}function Cu(i,t,e){if(!W0(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=Ra.get(r*65536+o);if(a)for(let c=0;c<a.length;c+=3){let A=i-a[c],l=t-a[c+1];if(A*A+l*l<(7+e)**2)return!1}}return!0}function q0(i){let t=i.elements,e=t[12],n=t[14];if(!W0(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let c=Ra.get(o*65536+a);if(c)for(let A=0;A<c.length;A+=3){let l=e-c[A],u=n-c[A+1];if(!(l*l+u*u>225))for(let f=c[A+2];f<c[A+2]+4&&f<65e3;f+=2){let h=e-Ss(f+2,0),d=n-Ss(f+2,1),g=l-h,p=u-d,m=Math.min(1,Math.max(0,(l*g+u*p)/Math.max(1e-9,g*g+p*p))),C=l-m*g,E=u-m*p,x=Math.hypot(C,E),_=Math.abs(C*t[0]+E*t[2])+Math.abs(C*t[4]+E*t[6])+Math.abs(C*t[8]+E*t[10]);if(x*x<=_+x*(Math.max(Y0(f),Y0(f+2))+.05))return!1;l=h,u=d}}}return!0}function J0(i,t,e,n){if(!(Ss(i)<1280))for(let s=i;s<Math.min(65e3,i+160);s+=8){let r=vv(s);if(Iu[r+5]!==1)for(let o of[-1,1]){let a=r+(o>0?2:0);if(Iu[a]>=2||Iu[a+1]<15)continue;let c=Math.imul(s+o,2654435761)>>>0,A=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;if(A()>.61+.24*Math.sin(s*.073))continue;let l=yv(s),u=Math.cos(l),f=Math.sin(l),h=12+A()*22,d=.56+A()**2*1.7,g=l+.25+A()*.42;for(let p=0;p<(e?4:7);p++){let m=p===0?d:d*(.12+.66*A()**2),C=o*(h-(p===0?0:A()*6)),E=p===0?0:(A()-.5)*11,x=Ss(s,0)+u*C+f*E,_=Ss(s,1)-f*C+u*E,y=t(x,_);if(y==null||y<Ss(s)-.5||!Cu(x,_,2.3*m))continue;let I=m*(.47+.55*A());n(x,y-I*.24,_,m*.81,I,m*(1.06+.49*A()),(A()-.5)*.52,g+A()*.41,o*(.1+.44*A()),A()>.5?14806001:12962754)}}}}var Vl=`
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
`;function X0(i,t,e,n,s){let r=192/(n-1);function o(a,c){let A=t*192+a*r,l=e*192+c*r,u=s(A-r,l),f=s(A+r,l),h=s(A,l-r),d=s(A,l+r),g=u==null||f==null?0:u-f,p=h==null||d==null?0:h-d,m=1/Math.hypot(g,2*r,p);i.setXYZ(c*n+a,g*m,2*r*m,p*m)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Kl=`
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
}`;function xu(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}var So=64;function Z0(i,t,e,n){return i.length<So||t===e||n*(t.s-e.s)<n*(i[So-1].s-e.s)}function j0(i,t,e,n,s){let r=s?1:0,o=t===e?-1/0:n*(t.s-e.s),a=i.length;for(;a>r&&i[a-1]!==e&&n*(i[a-1].s-e.s)>o;)a<So&&(i[a]=i[a-1]),a--;a<So&&(i[a]=t)}function $0(i){let t=i.count,e=i.instanceMatrix.array,n=i.instanceColor.array,s=e.slice(0,t*16),r=n.slice(0,t*3),o=i.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new ne,c=Array.from({length:t},(u,f)=>o.boundingSphere.clone().applyMatrix4(a.fromArray(s,f*16))),A=Int16Array.from({length:t},(u,f)=>f),l=new Int16Array(t);return xu(i),i.instanceMatrix.setUsage(qe),i.instanceColor.setUsage(qe),(u,f)=>{let h=0,d=t;for(let C=0;C<t;C++)f&&f.intersectsSphere(c[C])?l[h++]=C:u.intersectsSphere(c[C])&&(l[--d]=C);i.sunCount=h,i.castShadow=h>0;let g=h+t-d,p=g,m=-1;for(let C=0;C<g;C++){let E=C<h?l[C]:l[t-1-(C-h)];if(A[C]!==E){A[C]=E,C<p&&(p=C),m=C;for(let x=0;x<16;x++)e[C*16+x]=s[E*16+x];for(let x=0;x<3;x++)n[C*3+x]=r[E*3+x]}}i.count=g,m>=p&&(rn(i.instanceMatrix,p,m+1),rn(i.instanceColor,p,m+1))}}function Yl(i){return new qs(new Float32Array(3510*i),i).setUsage(qe)}function Wl(i,t){let e=new Ws;e.setAttribute("position",new dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s,r]of t)e.setAttribute(n,new Fn(i,s,r));return e}function ql(i,t){let{data:e,count:n}=t;i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,n*e.stride),e.needsUpdate=!0)}var lr=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),eg=new F,ng=new F;function tg(i,t,e,n,s,r,o,a,c){let A=i.point(eg.set(e,n,s)),l=i.point(ng.set(r,o,a));t(A.x,A.y,A.z,l.x,l.y,l.z,c)}function Jl(i,t,e){let n=t.point(eg.set(0,.344+lr[0][0],-.51+lr[0][1]));for(let s=1;s<lr.length;s++){let[r,o]=lr[s],a=t.point(ng.set(0,.344+r,-.51+o));i(n.x,n.y,n.z,a.x,a.y,a.z,.024),n.copy(a)}for(let s=1;s<lr.length;s++){let[r,o]=lr[s-1],[a,c]=lr[s];i(0,.344+r,.51+o,0,.344+a,.51+c,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),tg(t,i,0,.94,-.37,0,.95,-.51,.019),tg(t,i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var ig=10,Bv=new F(1,-1,1),Mv=new xt(1646634);function Sv(){let i=Yl(ig),t=new ne,e=new ne,n=new ne,s,r,o=0,a=0,c=null,A=1;function l(g){o=0,t.copy(g.matrixWorldInverse)}function u(g,p,m,C,E){a=g,A=1-en.smoothstep(C,9,15),s=yi(p),r=yi(m),c=E}function f(g,p,m,C,E,x,_,y){c?.segment(g,p,m,C,E,x,_);let I=e.elements,v=i.array,M=I[2]*g+I[6]*p+I[10]*m+I[14],B=I[2]*C+I[6]*E+I[10]*x+I[14];if(M>-.25||B>-.25||o>=i.count)return;let S=o++*ig;v[S++]=I[0]*g+I[4]*p+I[8]*m+I[12],v[S++]=I[1]*g+I[5]*p+I[9]*m+I[13],v[S++]=M,v[S++]=I[0]*C+I[4]*E+I[8]*x+I[12],v[S++]=I[1]*C+I[5]*E+I[9]*x+I[13],v[S++]=B;let w=y===!0?s:y===r?r:Mv;v[S++]=_*A,v[S++]=w.r,v[S++]=w.g,v[S]=w.b}function h(g,p,m){c?.begin(g),n.makeRotationZ(-2*a).scale(Bv),e.multiplyMatrices(t,g).multiply(n),Jl(f,p,m)}function d(g,p,m,C=!1){f(g.x,g.y,g.z,p.x,p.y,p.z,m,C?r:!1)}return{reset:l,select:u,bike:h,limb:d,data:i,get count(){return o}}}function sg(i){let t=Sv(),e=new Ni,n=new An(i?320:512,i?192:320),s=Wl(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new De({vertexShader:`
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
   }`}),o=new Yt(s,r);o.frustumCulled=!1,e.add(o);function a(A,l){l.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),ql(s,t);let u=A.getRenderTarget(),f=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,l),A.setRenderTarget(u),A.setClearAlpha(f)}function c(A){let l=A.onBeforeCompile;A.onBeforeCompile=function(u,f){l.call(this,u,f),u.uniforms.wetRiders={value:n.texture},u.vertexShader=`varying vec4 reflectionClip;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),u.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+u.fragmentShader}}return{batch:t,render:a,receive:c}}var _u=512,Eu=16,rg=5;function wv(i){let t=new F(...i).normalize(),e=new F(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new ne().makeBasis(e,n,t).transpose(),r=Yl(rg),o=new ne,a=o.elements,c=0;function A(d,g,p){c=0;let m=Eu/_u,C=E=>-m*Math.round((E.x*d+E.y*g+E.z*p)/m);s.setPosition(C(e),C(n),0)}function l(d,g,p,m,C,E,x){let _=r.array,y=c++*rg;_[y++]=a[0]*d+a[4]*g+a[8]*p+a[12],_[y++]=a[1]*d+a[5]*g+a[9]*p+a[13],_[y++]=a[0]*m+a[4]*C+a[8]*E+a[12],_[y++]=a[1]*m+a[5]*C+a[9]*E+a[13],_[y]=x}function u(d,g,p){l(d.x,d.y,d.z,g.x,g.y,g.z,p)}function f(d){o.multiplyMatrices(s,d)}function h(d,g,p){f(d),Jl(l,g,p)}return{field:s,reset:A,data:r,begin:f,segment:l,bike:h,limb:u,get count(){return c}}}function og(i){let t=wv(i),e=new An(_u,_u,{format:He,depthBuffer:!1}),n=new Ni,s=new Oi;n.background=new xt(0);let r=Wl(t.data,[["ends",4,0],["radius",1,4]]),o=new De({depthWrite:!1,depthTest:!1,blending:to,blendEquation:rl,blendSrc:fa,blendDst:fa,vertexShader:`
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
      }`}),a=new Yt(r,o);a.frustumCulled=!1,n.add(a);function c(l){ql(r,t),l.setRenderTarget(e),l.render(n,s),l.setRenderTarget(null)}function A(l){let u=l.onBeforeCompile,f=l.customProgramCacheKey();l.customProgramCacheKey=()=>f+"-peloton",l.onBeforeCompile=function(h,d){u.call(this,h,d),h.uniforms.riderMap={value:e.texture},h.uniforms.sunField={value:t.field},h.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+h.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+Eu+".+vec2(.5);"),h.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+h.fragmentShader}}return{batch:t,render:c,receive:A}}var ag="vec3(188.,203.,216.)/255.";function Da(i,t,e=null,n=null){return new De({side:ie,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:Mo,chalkMap:_o,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:Ye},vertexShader:(t?su:"")+`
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
      ${t?ru:""}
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
    }`,fragmentShader:(t?ou:"")+`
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
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${ag}:vec3(.92,.91,.9),haze),1.);
    }`})}function cg(i){return new De({uniforms:{clouds:{value:i},weather:Ye},side:je,depthWrite:!1,vertexShader:`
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
       overcast=mix(${ag},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var Xl={x:43313.4,z:16197.5,y:1607.4,r:9.8},lg;function Ag(i,t,e,n,s){let{x:r,y:o,z:a,r:c}=Xl,A=s?48:80;function l(f,h){let d=[],g=[],p=[],m=[];for(let x=0;x<A;x++){let _=2*Math.PI*x/A;for(let y=0;y<f.length;y++){let[I,v,M]=f[y],B=I*Math.cos(_),S=I*Math.sin(_);if(d.push(r+B,o+v-S*.003,a+S),g.push(B/5,S/5),p.push(M,M,M),y){let w=x*f.length+y,b=(x+1)%A*f.length+y;m.push(w-1,b-1,w,b-1,b,w)}}}let C=new Ft;for(let[x,_,y]of[["position",d,3],["uv",g,2],["color",p,3]])C.setAttribute(x,new dt(_,y));C.setIndex(m),C.computeVertexNormals();let E=new Yt(C,h);E.receiveShadow=!0,i.add(E)}lg??=Da(e.map,!1),l([[c-.45,.14,2.9],[c,.11,3.4],[c+.04,-.072,1.48],[c+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],lg),l([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[c-.4,.08,.69]],n),l([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let u=(...f)=>i.shape(...f);for(let f=0;f<13;f++){let h=f*2.4,d=1+Math.sqrt(f)*1.47,g=.9+.36*Math.cos(f*13.23);for(let p=0;p<2;p++)u("leaf"+(2+f%2),9998182,d*Math.cos(h),.86+g*.22,d*Math.sin(h),2.7,g,1,0,h+p*Math.PI*.5)}for(let f of[0,1.52,2.96,4.48])for(let h=0;h<2;h++)u("leaf3",9539432,2*Math.cos(f),2.98,2*Math.sin(f),3.8,5.7,1,0,f+h*Math.PI*.5);for(let[f,h,d,g]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(h,g,d),t.rotation.set(0,f,0),t.updateMatrix();for(let p of[-.88,.88])u("bar",7765119,p,.65,0,.045,1.28,.045);u("box",15066846,0,1.42,0,3.34,.87,.09),u("box",1133977,0,1.42,.053,3.26,.78,.036);for(let p=-2;p<=2;p++)for(let m of[-1,1])u("box",16184553,p*.63,1.42+m*.151,.083,.434,.137,.026,0,0,-m*.84)}}function bv(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,c=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,l=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(l)<1e-8&&Math.abs(c)>o.d)continue;let u=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,f=Math.abs(l)<1e-8?-1/0:(c-Math.sign(l)*o.d)/l,h=Math.max(0,u,f);if(h>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(l)<1e-8?1/0:(c+Math.sign(l)*o.d)/l)>h&&(r=h)}return r}function hg({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(f,h,d){let g=f;for(let p=0;p<2;p++){let m=t(g);g-=(h-i(g,0))*Math.sin(m)+(d-i(g,1))*Math.cos(m)}return g}function c(f,h,d,g,p){let m=a(f,h,d);if(!n(m))return g;let C=i(m);return p-C<2.54||Math.abs(C-g)>2.35?g:Math.hypot(h-i(m,0),d-i(m,1))-e(m)<7.3?C+.075:g}function A(f,h,d,g,p,m){let C=a(f,g,p);if(!n(C)||m-i(C)<2.2||m-i(C)>4.8)return!1;let E=i(C,0)-g,x=i(C,1)-p,_=Math.hypot(E,x),y=_-e(C);return y<.45||y>7.4?!1:E*(g-h)+x*(p-d)>.64*_*Math.hypot(g-h,p-d)}let l=new Map;function u(f,h){let d=[];for(let C=f/160-1;C<=f/160+1;C++)for(let[E,x,_,,y,I,v]of s[C]??[])E<f-44||E>f+204||d.push({x,z:_,radius:Math.hypot(y,I)*.5+17,w:y/2,d:I/2,c:Math.cos(v),t:Math.sin(v)});if(!d.length)return;let g=[3,.014,.09,.235,.262],p=[3,.198,.569,.811,.597],m=14536634;for(let C of[-1,1]){let I=function(M){h([M.pt(1.68,-.43),M.pt(2.06,-.43),M.pt(2.06,M.top+.09),M.pt(1.68,M.top+.09)],m,g,[.22,.22,.74,.74])},v=function(){x&&I(x),x=null},E,x;for(let M=f;M<=f+160;M+=2){if(!n(M)){v(),E=null;continue}let B=i(M,0),S=i(M,1),w=i(M),b=e(M),D=C*Math.cos(t(M)),L=-C*Math.sin(t(M)),U=(P,V)=>[B+D*(b+P),w+V,S+L*(b+P)],N=bv(B,S,D,L,d)-b,H=P=>r(B+D*(b+P),S+L*(b+P))??w,G=N<7.4&&H(N)<w+1.4,K=G?Math.max(1.48,N+.52):1.76,Z=1-.46*o(M,C*(b+1.24)),et=H(12)-w,ot=Math.min(1.96,.78+.34*Math.max(0,et));l.set(C*M,K);let k={pt:U,dist:N,approach:G,light:Z,top:ot,bank:et};if(E){let P=E,V=k;if(!(P.approach||V.approach)&&d.some(q=>(q.x-B)*D+(q.z-S)*L>0&&(q.x-B)**2+(q.z-S)**2<q.radius*q.radius)&&Math.min(P.dist,V.dist)>2.5&&(Math.max(P.bank,V.bank)>.12||Math.floor((M+C*4)/2)%12<9)){x||I(P),x=V;let q=(ct,It,Dt,Rt,Mt,Kt,te)=>h([P.pt(ct,It(P)),V.pt(ct,It(V)),V.pt(Dt,Rt(V)),P.pt(Dt,Rt(P))],Kt,Mt,te),it=ct=>ct.top,gt=ct=>ct.top+.092;q(1.68,()=>-.43,1.68,it,g,m,[.16,.16,V.light*.84,P.light*.84]),q(1.68-.042,it,1.68-.042,gt,p,11839642,[.53,.53,.8,.8]),q(1.68-.042,gt,2.06,gt,p,15655633,[P.light,V.light,V.light,P.light]),q(2.06,gt,2.06,()=>-1.4,g,9076334,[.85,.85,.28,.28])}else v()}E=k}v()}}return{threshold:c,shopClear:A,build:u,width:(f,h)=>l.get(h*f)??(n(f)&&f>960?1.76:void 0)}}import{elbowCue as pB}from"./relay.js";import{unpack as Tv}from"./packed.js";var vu={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},yu=8192;function Rv(i,t){let e=new Uint16Array(i),n=0,s=new Uint8Array(i),r=new Uint8Array(yu);for(let o=0;o<e.length;o+=yu){let a=Math.min(yu,e.length-o),c=2*o+a;r.set(s.subarray(2*o,c));for(let A=0;A<a;A++){n=n+r[A]+(s[c+A]<<8)-128&65535;let l=o+A;e[l]=n+(l<t?0:e[l-t])}}}function Dv(i,t){let{Type:e,stride:n,size:s}=vu[i];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+i);if(e.BYTES_PER_ELEMENT===2)Rv(t,n);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<n?0:r[a-n])}return t}async function Zl(i){if(typeof DecompressionStream=="function")try{return Dv(i,await Tv(vu[i].pack))}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=vu[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function ug(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,c,A,l,u=1,f){e.fill(1/0),n.fill(-1);for(let h=0;h<o.length;h++){let d=o[h];if(d===a)continue;let g=s[d.id],p=u*(d.s-a.s);if(d!==c&&p>=t+g*.65)continue;let m=d.x-a.x-A*.45,C=d===c?-1/0:p+(f?f.body[d.id]:m*m*(l<1?1.3:.56))-g*.85,E=i-1;if(!(C>=e[E])){for(;E>0&&C<e[E-1];)e[E]=e[E-1],n[E]=n[E-1],E--;e[E]=C,n[E]=d.id}}s.fill(0),s[a.id]=1;for(let h=0;h<i&&n[h]>=0;h++)s[n[h]]=1;return s}}function fg(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,c){if(o<=0)return 1/0;let A=Math.abs(s),l=Math.abs(r);if(A>=o+a||l>=o+c)return 1/0;let u=Math.max(0,(A+a-o)/(2*a)),f=Math.max(0,(l+c-o)/(2*c));return 1.35*(A/o)**2+6*(u+f)}function n(s,r,o,a){let c=o.elements,A=a.elements,l=c[0]*r.x+c[4]*r.y+c[8]*r.z+c[12],u=c[1]*r.x+c[5]*r.y+c[9]*r.z+c[13],f=c[3]*r.x+c[7]*r.y+c[11]*r.z+c[15];i[s]=e(l+.34*c[4],u+.34*c[5],f+.34*c[7],.32*A[0],.54*A[5]),t[s]=e(l-.32*c[4],u-.32*c[5],f-.32*c[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function dg(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),c=t.get(o*1e3+a);if(c===void 0)return null;let A=(s-192*o)/(4*n),l=(r-192*a)/(4*n),u=c+n*(Math.floor(A)+49*Math.floor(l)),f=A%1,h=l%1;return((1-Math.max(f,h))*i[u]+Math.min(f,h)*i[u+50*n]+Math.max(0,f-h)*i[u+n]+Math.max(0,h-f)*i[u+49*n])/20}}function pg(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(c,A,l,u){let f=i.length/3,h=Math.min(c.y-.18,l-1.5);r=Math.max(r,c.y-l),i.push(c.x,c.y,c.z,c.x,h,c.z);let d=c.x/9,g=c.z/9;t.push(d,g,d,g),e.push(u[0],0,u[2],u[0],0,u[2]),s.push(1,1,1,.57,.57,.57),A||n.push(f-2,f-1,f,f,f-1,f+1)}function a(c,A){if(r<.03)return;let l=new Ft;for(let[f,h,d]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])l.setAttribute(f,new dt(h,d));l.setIndex(n);let u=new Yt(l,A);u.receiveShadow=!0,c.add(u)}return{add:o,finish:a}}async function jl(i,t,e,n,s){async function r(o,a={}){let c=await fetch(o,{signal:e});if(!c.ok)throw Error("Photo "+o+" returned "+c.status);let A=await c.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}function Qa(i){i.dispose(),i.image.close()}function $l(i,t,e,n,s,r){let o={},a=Array.from({length:n},(l,u)=>({id:-1,request:null,map:o[e+"Map"+u]={value:i},rect:o[e+"Rect"+u]={value:new F}}));async function c(l,u,f,h,d){if(l.request?.abort(),l.request=null,l.map.value!==i&&Qa(l.map.value),l.map.value=i,l.rect.value.set(0,0,0),l.id=u,u<0)return;let g=l.request=new AbortController;try{let p=await jl(f,t,g.signal,s,r);if(l.request!==g){p.close();return}let m=new Ke(p);m.flipY=!1,m.colorSpace=de,m.anisotropy=t?1:4,m.needsUpdate=!0,l.map.value=m,l.rect.value.set(h,d,0)}catch(p){g.signal.aborted||console.warn("Using regional imagery for "+f,p)}finally{l.request===g&&(l.request=null)}}function A(l,u){let f=l.rect.value;l.map.value!==i&&f.z<1&&(f.z=Math.min(1,f.z+u))}return{uniforms:o,slots:a,replace:c,fade:A}}var gg=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var Qv=new Set(gg),vi=768;function mg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=$l(i,t,"valley",4,vi,vi);return{uniforms:e,update(o,a,c){let A=Math.floor(o/vi-.5),l=Math.floor(a/vi-.5);for(let u=A;u<A+2;u++)for(let f=l;f<l+2;f++){let h=n[(u&1)+2*(f&1)],d=u*1e3+f;if(r(h,c*2.5),h.id===d)continue;let g=Math.max(0,Math.abs(o-(u+.5)*vi)-vi/2),p=Math.max(0,Math.abs(a-(f+.5)*vi)-vi/2),C=g*g+p*p<=365*365&&Qv.has(d)?d:h.id>=0&&Math.abs(Math.floor(h.id/1e3)-u)<=2&&Math.abs(h.id%1e3-f)<=2?h.id:-1;C!==h.id&&s(h,C,"valley/"+u+"-"+f+".jpg",u*vi,f*vi)}}}}var tA=`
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
}`;function Ig(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let c=[],A=[],l=[],u=[],f=new F,h=r?6:12;for(let p=o;p<=a;p+=r?2:1){let m=e(p),C=n(p),x=1.1+en.smoothstep(p,512,578)*(1-en.smoothstep(p,757,816))*(9+1.5*Math.sin(p*.142)+.6*Math.cos(p*.61));for(let _=0;_<=h;_++){let y=_/h,I=-.76+x*y,v=p+.55*I,M=.38*Math.sin(v*1.18)+.6*Math.sin(v*.42)+.13*Math.cos(p*6.72+I*3),B=C+1.82+y*y*3.6+M*(.6+y*.3)+.21*Math.sin(p*.07);f.set(B,I,0).applyMatrix4(m);let S=c.length/3;c.push(f.x,f.y,f.z),l.push((p+.26*I)/6.7,I/6);let w=(.84+.24*Math.sin(v*1.18))*(.44+.56*en.smoothstep(I,-.45,1.1));if(u.push(w*.37,w*(.64+y*.22),w*(1.19-.34*y)),p>o&&_){let b=S-h-1;A.push(b-1,b,S,S,S-1,b-1)}}}let d=new Ft;for(let[p,m,C]of[["position",c,3],["uv",l,2],["color",u,3]])d.setAttribute(p,new dt(m,C));d.setIndex(A),d.computeVertexNormals(),s.cutting??=new we({map:s.stone.map,side:ie,vertexColors:!0,flatShading:!0});let g=new Yt(d,s.cutting);g.receiveShadow=!0,g.castShadow=!r,i.add(g)}import{balance as gB,grip as mB,topGrip as IB}from"./cycling-motion.js";import{spectatorZone as bs}from"./summit.js";var eA=[2,.024,.512,.091,.571];function Cg(i,t,e,n,s,r,o,a,c){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let l=(e+n)/2,u=Math.min(1.45,A*.22),f=s+r*1.075,h=f-u*.31,d=h-.17;for(let C of[-.5,0,.5]){let E=l+C*A;if(!c(t(E,d),t(E,d,u)))return!1}let g=2*Math.round(A/.88)+1,p=[2314059,9318443,3231344][a],m=16775390;for(let C=0;C<g;C++){let E=l+A*(C/g-.5),x=l+A*((C+1)/g-.5),_=C%2?m:p,y=t(E,h,u),I=t(x,h,u);i([y,I,t(x,f,.025),t(E,f,.025)],eA,[.92,1,.67,.61],_);let v=t(E,d+.032,u),M=t(x,d+.032,u);i([v,M,I,y],eA,[.77,.74,.62,.64],_),o||i([M,v,t((E+x)/2,d,u)],eA,[.74,.77,.82],_)}for(let C of[l-A/2,l+A/2])i([t(C,h,.02),t(C,h,u),t(C,f,.02)],eA,[.34,.58,.68],p);return!0}var wo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],Ar=2226.6;function xg(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=Ar-6.3,a=Ar-13.7;for(let c=0;c<wo.length;c++){let p=function(m,C,E,x,_,y=0,I=r,v=null){i([g(C,E,y),g(m,E,y),g(m,x,y),g(C,x,y)],I,v,_)},[A,l]=wo[c],[u,f]=wo[(c+1)%wo.length],h=Math.hypot(u-A,f-l),d=Math.ceil(h/2.5),g=(m,C,E)=>[A+(u-A)*m+(f-l)*E/h,C,l+(f-l)*m-(u-A)*E/h];for(let m=0;m<d;m++){let C=m/d,E=(m+1)/d;p(C,E,e,o,11577242,0,s,[.29,.29,.75,.75]),p(C,E,o,Ar,7830913,0,r,[.82,.82,.55,.55]),p(C,E,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),p(C,C+.135/h,o,Ar,3553603,.12),n||(p(C,E,o+2.8,o+2.92,2436409,.1),p(C,E,o+4.16,o+4.34,2698806,.1),p(C,E,o+.2,o+.48,10367537,.1))}if(p(0,1,Ar-.42,Ar,2369077,.19),c===0||c===6)for(let m of[.12,.57])p(m,m+.28,a-.8,o-.46,3487283,.08),p(m+.015,m+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[c,A,l,u]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([c,A,l].map(f=>[wo[f][0],Ar,wo[f][1]]),u,[0,0,4,3])}function Sg(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,c=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),A=Math.round((217+c)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([A,A,A,255],4*(256*n+s))}let e=new Re(t,256,256);return e.wrapS=e.wrapT=ke,e.generateMipmaps=!0,e.minFilter=Le,e.magFilter=Ae,e.needsUpdate=!0,new we({map:e,vertexColors:!0,side:ie})}var Bu=[3,.012,.03,.165,.94],Mu=[3,.012,.21,.158,.42],_g=[3,.38,.63,.62,.91],Eg=[0,1,2,4,5,6,7,8],yg=[16182754,14273977,14738394,16179659,13818590],vg=[4671825,3422530,5461603,4212304,6642773,9916473];function Bg(){let i=[],t=[],e=[],n=[],s=new xt,r,o,a,c;function A(f,h,d){r=f,o=h,a=Math.cos(d),c=Math.sin(d)}function l(f,h,d,g){let p=i.length/3;s.set(h);let[m,C,E,x]=d;for(let _=0;_<f.length;_++){let[y,I,v]=f[_];i.push(r+a*y+c*v,I,o+a*v-c*y);let M=g?.[_]??1;t.push(s.r*M,s.g*M,s.b*M),e.push(f.length===3&&_===2?(m+E)*.5:_===1||_===2?E:m,_<2?C:x)}n.push(p,p+1,p+2),f.length===4&&n.push(p,p+2,p+3)}function u(f,h){if(!n.length)return;let d=new Ft;for(let[p,m,C]of[["position",i,3],["uv",e,2],["color",t,3]])d.setAttribute(p,new dt(m,C));d.setIndex(n),d.computeVertexNormals();let g=new Yt(d,h);g.castShadow=g.receiveShadow=!0,f.add(g)}return{origin:A,face:l,add:u}}function Mg([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*wg(i,t,e,n,s,r,o,a,c){if(!t?.length&&!a)return;let A=Bg(),l=Bg(),u=0;for(let[f,h,d,g,p,m,C,E]of t??[]){let et=function(ot,k,P,V,j,q){for(let it=0;it<4;it++){let gt=(ct,It)=>[ot+P*[1,1,-1,-1][ct%4],It,k+P*[1,-1,-1,1][ct%4]];if(K([gt(it,V),gt(it+1,V),gt(it+1,j),gt(it,j)],Bu,null,q?y:11373429),q){let ct=gt(it,j),It=gt(it+1,j);l.face([ct,It,[ot,j+P*2.75,k]],4212308,[0,0,1,2])}}q||l.face([[ot-P,j,k+P],[ot+P,j,k+P],[ot+P,j,k-P],[ot-P,j,k-P]],3157289,[0,0,.25,.25])};++u%3===0&&(yield i);let x=e(),_=e(),y=yg[Math.floor(x*yg.length)],I=vg[Math.floor(_*vg.length)],v=Math.cos(C),M=Math.sin(C),B=(ot,k)=>n(h+ot*v+k*M,d-ot*M+k*v)??s(f),S=p/2,w=m/2,b=[B(-S,-w),B(S,-w),B(S,w),B(-S,w)],D=B(0,0)-.14,L=Math.min(D-10,...b)-2.8,U=D+g,N=E?.86:Math.min(.53+.34*x,5.5/w),H=U+w*N,G=E?3:g<4.7?x<.6?3:7:Eg[Math.floor(_*73+x*51)%Eg.length];A.origin(h,d,C),l.origin(h,d,C);let K=(ot,k,P,V=y)=>A.face(ot,V,Mg(k),P);if(f===64860&&Math.abs(h-26526.97)<.1){xg(K,l,L,o);continue}for(let ot=0;ot<4;ot++){let k=ot%2?m:p,P=(it,gt,ct=0)=>{switch(ot){case 0:return[it,gt,w+ct];case 1:return[S+ct,gt,-it];case 2:return[-it,gt,-w-ct];default:return[-S-ct,gt,it]}},V=(it,gt,ct,It,Dt,Rt,Mt,Kt)=>K([P(it,ct,Kt),P(gt,ct,Kt),P(gt,It,Kt),P(it,It,Kt)],Dt,Rt,Mt),j=Math.max(1,Math.round(k/9.5)),q=k/j;for(let it=0;it<j;it++){let gt=-k/2+it*q,ct=gt+q,[It,,Dt]=P((gt+ct)*.5,0),Rt=Math.min(D,Math.max(D-8,B(It,Dt)-.18)),Mt=a&&!E?a.threshold(f,h+It*v+Dt*M,d-It*M+Dt*v,Rt,U):Rt,Kt=U-Mt,te=Math.max(1,Math.min(7,Math.round(Kt/3.05))),re=E?3:it===0||G===5?G:(G+it*2)%9,Pt=(ot+it)%2?.987:.013,Qe=1-Pt,ve=At=>{let[ee,,vt]=P(At,0);return B(ee,vt)},Be=ve(gt),Y=ve(ct),Ce=B(It,Dt),Vt=Mt-Math.min(Be,Ce,Y),jt=Vt>.38?Math.max(L,Mt-Vt-.65):Mt;if(jt>L+.001&&V(gt,ct,L,jt,Bu,[.19,.19,.48,.48],11246477),Vt>.38){let At=Math.ceil((Mt-jt)/(o?2.6:1.6)),ee=Math.ceil(q/(o?3.8:2.6)),vt=(Lt,Q)=>.38+.49*en.smoothstep(Lt-Q,-.05,.84);for(let Lt=0;Lt<ee;Lt++){let Q=gt+q*Lt/ee,T=gt+q*(Lt+1)/ee,z=ve(Q),nt=ve(T);for(let st=0;st<At;st++){let ut=jt+(Mt-jt)*st/At,pt=jt+(Mt-jt)*(st+1)/At,rt=.05+.105*((st+Lt)%3);V(Q,T,ut,pt,[3,.012,rt,.232,rt+.16],[vt(ut,z),vt(ut,nt),vt(pt,nt),vt(pt,z)],14602947)}}!o&&Vt>.83&&V(gt,ct,Mt-.14,Mt,[3,.204,.57,.82,.6],null,12104358,.034)}if(E){V(gt,ct,Mt,U,Bu,[.57,.57,.83,.83]);let At=(gt+ct)/2;V(At-.72,At+.72,Mt+Kt*.28,U-1.12,_g,null,7563106,.045)}else{let At=te===1?U:Mt+Kt*2/te,ee=Kt/te,vt=Math.max(Be,Ce,Y)-Mt,Lt=vt>.78?Math.min(te,Math.ceil((vt-.65)/ee)):0;if(Lt){let Q=Mt+Lt*ee,T=Math.ceil(q/(o?4.6:3.8));for(let z=0;z<T;z++){let nt=gt+z*q/T,st=gt+(z+1)*q/T,ut=ve(nt),pt=ve(st),rt=(tt,lt)=>.32+.56*en.smoothstep(tt-lt,-.08,.95);for(let tt=0;tt<Lt;tt++){let lt=Mt+tt*ee,St=lt+ee,O=.02+.052*((z+tt)%3);V(nt,st,lt,St,[3,.012,O,.235,O+.335],[rt(lt,ut),rt(lt,pt),rt(St,pt),rt(St,ut)],14602947)}}Lt<te&&!o&&V(gt,ct,Q-.115,Q,[3,.2,.57,.82,.6],null,12104358,.032)}else{let Q=!1;re===8&&te>=2&&a?.shopClear&&(Q=Cg(K,P,gt,ct,Mt,ee,o,Math.floor(x*3),([z,nt,st],[ut,,pt])=>a.shopClear(f,h+z*v+st*M,d-z*M+st*v,h+ut*v+pt*M,d-ut*M+pt*v,nt)));let T=te>2?1:.76;if(Q){let z=Mt+1.075*ee,nt=.012+.976*1.075/2;V(gt,ct,Mt,z,[re,Pt,.012,Qe,nt],[.62,.62,.38,.38]),V(gt,ct,z,At,[re,Pt,nt,Qe,.988],[.89,.89,T,T])}else V(gt,ct,Mt,At,[re,Pt,.012,Qe,te===1?.485:.988],[.63,.63,T,T])}for(let Q=Lt||2;Q<te;Q++)V(gt,ct,Mt+Kt*Q/te,Mt+Kt*(Q+1)/te,[re,Pt,.52,Qe,.987],[1,1,.78,.78])}}ot%2&&(K([P(-w,U),P(w,U),P(0,H)],[0,.17,.51,.74,.596],[.71,.71,.52],G===4?14661797:G===1||G===3?11643553:y),H-U>1.65&&!o&&(V(-.51,.51,U+.12,U+1.24,Mu,null,4602164,.035),V(-.43,.43,U+.18,U+1.17,_g,null,11840163,.05))),!o&&!(ot%2)&&V(-S,S,U-.16,U,Mu,null,4864304,.045)}let Z=.31;for(let ot of[-1,1]){let k=-ot*(S+Z),P=-k,V=ot*(w+Z),j=U-N*Z,q=(p+Z*2)/3.2,it=Math.hypot(w+Z,H-j)/3.2;l.face([[k,j,V],[P,j,V],[P,H,0],[k,H,0]],I,[0,0,q,it]),K([[k,j-.16,V],[P,j-.16,V],[P,j,V],[k,j,V]],Mu,null,4667698)}E&&t.some(([,ot,k,,P,V,,j])=>j&&P*V>p*m&&Math.hypot(ot-h,k-d)<26)||(E?et(S*.54,0,Math.min(.4*S,.65*w,2.4),D,H+3.2,!0):g>4.3&&et(p*(x-.5)*.74,.15*w,.32,U-.15,H+.45+_,!1))}a&&(yield i,A.origin(0,0,0),a.build(c,(f,h,d,g)=>A.face(f,h,Mg(d),g))),yield i,A.add(i,r.wall),l.add(i,r.slate)}function bg(i,t,e,n,s,r,o,a){let c=[],A=[],l=[],u=[],f=new F,h=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let p of[-1,1]){let m=!1;for(let C=t;C<=t+160;C+=2){let E=s(C);if(!m&&!E)continue;let x=e(C),_=n(C),y=1-.57*o(C,p*(_+.7)),I=a?.width(C,p)??1.35;h[6][0]=I,h[6][2]=I>1.76?.43:.52,h[7][0]=I+.01;for(let v=0;v<h.length;v++){let[M,B,S]=h[v],w=c.length/3;if(f.set(p*(_+M),B,0).applyMatrix4(x),c.push(f.x,f.y,f.z),A.push(S*.72*y,S*.69*y,S*.63*y),l.push(M,C/2),m&&v){let b=w-h.length;u.push(b-1,w-1,w,b-1,w,b)}}m=E}}if(!u.length)return;let d=new Ft;d.setAttribute("position",new dt(c,3)),d.setAttribute("color",new dt(A,3)),d.setAttribute("uv",new dt(l,2)),d.setIndex(u),d.computeVertexNormals();let g=new Yt(d,r);g.receiveShadow=!0,i.add(g)}function Tg(i){let t=new we({side:ie,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var Su=new Map;function Rg(i,t){Su.has(t)||Su.set(t,new cr(t));let e=Su.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return mu(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let c=r[a]*2;o[a]=s[c]+s[c+1]*t}return o}}var nA=`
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
}`,wu=new Map;function Dg(i,t){let e=i*100+t;if(wu.has(e))return wu.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,c=a+t/2*(i+1),A=[];for(let l=0;l<t;l+=o===0?1:t)A.push(a+l*i);for(let l=0;l<t;l+=r+t===i-1?1:t)A.push(a+t*i+l);for(let l=t;l>0;l-=o+t===i-1?1:t)A.push(a+l*i+t);for(let l=t;l>0;l-=r===0?1:t)A.push(a+l);for(let l=0;l<A.length;l++)n.push(c,A[l],A[(l+1)%A.length])}let s=new hs(n,1);return wu.set(e,s),s}var Qg=()=>bu("woodlight",1,He),Fg=()=>bu("crags",1,He),Lg=()=>bu("pasture",2,ln);async function bu(i,t,e){let n=[];try{let c=await fetch(i+".mip"),A=new Uint8Array(await c.arrayBuffer());if(!c.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let l=0;for(let u=512;u>=1;u/=2){let f=l+u*u*t;n.push({data:A.subarray(l,f),width:u,height:u}),l=f}}catch(c){console.warn("Using neutral lighting for "+i,c),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Re(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ke,a.magFilter=Ae,a.minFilter=Le,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Ng(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let c=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let l=A*o/128,u=Math.floor(l),f=n(l-u),h=u*o,d=(u+1)%o*o;for(let g=0;g<128;g++){let p=g*o/128,m=Math.floor(p),C=(m+1)%o,E=n(p-m),x=c[h+m]*(1-E)+c[h+C]*E,_=c[d+m]*(1-E)+c[d+C]*E;t[A*128+g]+=a*(x*(1-f)+_*f)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Re(new Uint8Array(s.buffer),128,128,He);return r.wrapS=r.wrapT=ke,r.minFilter=r.magFilter=Ae,r.needsUpdate=!0,r}function Ug(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],c=[];for(let g of[0,1,5,8,11,13,14])for(let p=0;p<=r;p++){let m=g*s+p*(s-1)/r,C=o.length/3;o.push(...n.attributes.position.array.subarray(3*m,3*m+3)),a.push(...n.attributes.uv.array.subarray(2*m,2*m+2)),p&&g&&c.push(C-r-2,C-r-1,C-1,C-1,C-r-1,C)}let A=i.bunchJersey=new Ft;A.setAttribute("position",new dt(o,3)),A.setAttribute("uv",new dt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(c),A.computeVertexNormals();let l=t.bunchJersey=new we({map:t.jersey.map});l.onBeforeCompile=t.jersey.onBeforeCompile,l.customProgramCacheKey=t.jersey.customProgramCacheKey;let u=new we({vertexColors:!0});u.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let f=1645353,h=15527144;function d(g,p,m=e?5:6){let C=[],E=[],x=[];for(let[y,I,v]of p){let M=new xt(v);for(let B=0;B<m;B++){let S=B*2*Math.PI/m,w=C.length/3,b=B===m-1?w-B:w+1;C.push(Math.sin(S)*I,y-.5,Math.cos(S)*I),E.push(M.r,M.g,M.b),w>=m&&x.push(w-m,b-m,w,w,b-m,b)}}let _=i[g]=new Ft;_.setAttribute("position",new dt(C,3)),_.setAttribute("color",new dt(E,3)),_.setIndex(x),_.computeVertexNormals(),t[g]=u}d("bunchThigh",[[-.14,.013,f],[-.04,.085,f],[.14,.1,f],[.64,.081,f],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),d("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,h],[.94,.033,h],[1.08,.036,h]]),d("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,f],[1.1,.044,f]],4),i.bunchSleeve=new an(.052,.075,1,6,1,!0)}var Pg=[7300,7900,9e3,9700,9800,10500,10400,10600];function Og(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=$l(i,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let c=Math.floor((o+14.03-26400)/4e3);for(let A=c;A<=c+1;A++){let l=n[A&1],u=A>=0&&A<Pg.length?A:-1;l.id!==u&&s(l,u,"ridges/"+u+".jpg",22400+4e3*u,Pg[u]),r(l,a*2)}}}}var iA=`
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
}`;function Tu(){let i=[],t,e;function n(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of i)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:i,update:n}}function Gg(i,t,e,n){let s=Tu(),r=Tu(),o=Tu(),a=[],c=[];for(let A of i.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?c.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,l,u,f,h)=>{let d=t-A,g=d<(n?95:210)&&-d<(l?320:170),p=d<29;s.update(g,p),r.update(d<(n?88:155)&&-d<(l?320:176)),o.update(d<(n?175:320)&&!(u&&t<960&&A<960),d<52&&-d<212),i.updatePlants?.(A,l);for(let m of c)m.updateCrowd(A);for(let m of a)m.visible=g,g&&m.selectRocks(f,p?h:null)}}function kg(i,t){let e,n,s,r=0,o=0,a=0,c=0,A=0;function l(f,h,d){let g=Math.min(d,1.45),p=i&&t?Math.sqrt(62e4/(f*h)):g;n=Math.min(g,p),e=Math.min(i?.55:.7,n);let m=Math.max(.68,Math.sqrt(1280*800*.68**2/(f*h)));return s=Math.max(e,Math.min(n,i?m:g)),r=A=o=c=0,a=5,s}function u(f){if(!(f>0)||f>.25){c=0;return}if(c=f>=.125?c+1:0,c>=4&&s>e)return r=A=o=c=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,f),++r<15)return;let h=o/r;o=r=0,A=h<.0175?A+1:0;let d=h>.045?Math.sqrt(.03/h):h>.026?.91:A>=6?1.055:1,g=Math.min(n,Math.max(e,s*d));if(g!==s)return A=0,a=3,s=g,s}return{reset:l,sample:u}}var Fv=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function zg(i,t,e=Fv,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function c(d){let g=i(d);return g?.next?{iterator:g,done:!1}:{value:g,done:!0}}function A(d){let g=d.iterator.next();d.value=g.value,d.done=g.done}function l(){a||s<0||!e||r?.done||(a=!0,e(u,{timeout:65}))}function u(d){if(a=!1,s<0)return;let g=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(g>=.25||n()-o>=65){let p=n()+Math.min(2,g);for(r??=c(s);!r.done&&(A(r),!(n()>=p)););o=n()}l()}function f(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=n(),l())}function h(d){let g=d===s&&r?r:c(d);for(d===s&&(s=-1,r=null);!g.done;)A(g);return g.value}return{prepare:f,take:h}}async function Hg(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),Io("granite",e)]);s.colorSpace=de,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ke,t.stone=new we({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=Ye,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let c=r[o++],A=r[o++];if(a>=3===e||a===4){let l=new Ft,u=new zs(new Float32Array(n,o*4,c*8),8);l.setAttribute("position",new Fn(u,3,0)),l.setAttribute("normal",new Fn(u,3,3)),l.setAttribute("uv",new Fn(u,2,6)),l.setIndex(new zt(new Uint16Array(new Uint32Array(n,(o+c*8)*4,A)),1)),a===4&&!e?(i.scree=l,t.scree=t.stone):i["scan"+a%3]=l,t["scan"+a%3]=t.stone}o+=c*8+A}}function Vg(i,t=!1){i.anisotropy=1;let e=new Ze({map:i,vertexColors:!0,side:ie,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=Ye,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=Wn,n.uniforms.grassWind=Ki,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function Kg(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],c=[],A=[],l=[],u=new F;function f(g,p,m,C,E,x,_,y){let I=t?5:10,v=.65+.25*Math.sin(.185*p+m)+.1*Math.sin(.047*p),M=_?Math.round(v*(t?5:11)):0,B=y&&x>.14?Math.round(v*(t?8:21)):0,S=9+5*(1+Math.sin(.17*p+m)),w;for(let b=0;b<I+M+B;b++){let D=b>=I+M;b===I+M&&(w=n,n=Math.imul(p+m,7585053));let L=b>=I,U=s()*2-1,N=D?S+s()*7:L?3.12+s()*s()*5.8:b===0?.12+.18*s():.42+s()*s()*2.3,H=N>.63&&(E>=2||L&&s()<.22),G=D?s()<.75?0:1:b===0?0:s()<.36?1:s()<.13?s()<.6?4:5:H?[2,3,6,7][Math.floor(s()*4)]:0,K=.5+.5*Math.sin(.41*p+1.7*m+.93*N);(G===4||G===5)&&K<.57&&(G=0);let Z=(L?1:(.66+.34*K)*Math.min(1,.56+.48*N))*(G===4?.74:1)*(.41+s()*.58)*(b===0?.48:H?1.65:1)*(.52+v)*(D?.64:1),et=Math.min(1.34*Z,.2+1.78*N),ot=-.05-.055*Math.max(0,N-.36)**2-Z*.1,k=s()*1.88-.94,P=Math.cos(k)*et*.5,V=Math.sin(k)*et*.5,j,q;if(L&&(u.set(m*(C+N)-P,0,U-V).applyMatrix4(g),D&&!y(u.x,u.z,et)||(j=_(u.x,u.z),u.set(m*(C+N)+P,0,U+V).applyMatrix4(g),q=_(u.x,u.z),j==null||q==null||Math.abs(j-q)>Z*.85)))continue;let it=G%4*.25,gt=G<4?.5:0,ct=(1.35+s()*.79)*(E>=2?.9:1.14)*(G===1?.53:G===4?.38:G===5?.76:1),It=m*(C+N),Dt=e&&!L?e(p-U+V,It-P):0,Rt=e&&!L?e(p-U-V,It+P):0,Mt=r.length/3;L||l.push(Mt*3,m,p);for(let Kt=0;Kt<4;Kt++){let te=Kt%2?1:-1,re=Kt>=2?1:0;u.set(m*(C+N)+te*P,ot+re*Z,U+te*V).applyMatrix4(g),L&&(u.y=(te<0?j:q)+(re-.19)*Z),r.push(u.x,u.y,u.z);let Ge=te<0?Dt:Rt,Pt=ct*(re?1.24:.46)*(t?1.22:1);o.push(Pt*(x>.2?1.1:1)*(1-.58*Ge),Pt*(1-.49*Ge),Pt*.96*(1-.32*Ge)),a.push(it+(te>0?.247:.003),gt+(re?.493:.007))}c.push(Mt,Mt+1,Mt+2,Mt+2,Mt+1,Mt+3)}w!==void 0&&(n=w)}function h(g,p,m){let C=m&&new Float32Array(m.pos.length/3);for(let E=0;E<l.length;E+=3){if(l[E+1]!==g)continue;let x=l[E],_=l[E+2],y=r[x+7]-r[x+1];if(m){let{pos:I,columns:v,begin:M}=m,B=(r[x]+r[x+3])*.5,S=(r[x+2]+r[x+5])*.5,w=.62+Math.min(1.18,y)*.94,b=(_-M)/2,D=Math.min(.56,.68*y);for(let L=b-1;L<=b+1;L++)if(!(L<=0||(L+1)*v>=C.length))for(let U=L*v;U<(L+1)*v;U++){let N=I[3*U]-B,H=I[3*U+2]-S,G=1-(N*N+H*H)/(w*w);G>0&&(C[U]=Math.max(C[U],D*G*G))}}for(let I=x;I<=x+3;I+=3){let v=p(_,r[I],r[I+2]);v!=null&&(r[I+1]=v-.18*y,r[I+7]=v+.82*y)}}if(m)for(let E=0;E<C.length;E++)m.colors[E*3]*=1-C[E],m.colors[E*3+1]*=1-.89*C[E],m.colors[E*3+2]*=1-.77*C[E]}function d(g,p){if(!c.length)return;let m=new Ft;m.setAttribute("position",new dt(r,3)),m.setAttribute("color",new dt(o,3)),m.setAttribute("uv",new dt(a,2)),m.setIndex(c);let C=new Yt(m,p);A.push(c.length),g.updatePlants=(E,x=!1)=>{let _=t?40:66,y=Math.max(0,Math.floor((E-i-(x?_:7))/2)),I=Math.min(A.length-1,Math.ceil((E-i+(x?7:_))/2));C.visible=I>y&&A[I]>A[y],C.visible&&m.setDrawRange(A[y],A[I]-A[y])},g.add(C)}return{add:f,finish:d,groundRoots:h,mark:()=>A.push(c.length)}}var Yg=new Ee({side:ie,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});Yg.onBeforeCompile=i=>{i.uniforms.weather=Ye,i.vertexShader=`varying vec2 panel;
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
  `)};var Ru=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function Wg(){let i=[],t=[],e=[],n=[],s=new F;function r(a,c,A,l,u){for(let f=0;f<Ru.length;f++){let[h,d,g]=Ru[f],p=i.length/3;if(s.set((l+h)*a,d,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(g,g,g),e.push(c,d),u&&f){let m=p-Ru.length;n.push(m-1,m,p,p,p-1,m-1)}}}function o(a){if(!n.length)return;let c=new Ft;for(let[l,u,f]of[["position",i,3],["uv",e,2],["color",t,3]])c.setAttribute(l,new dt(u,f));c.setIndex(n),c.computeVertexNormals();let A=new Yt(c,Yg);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var ye=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function jg(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*ye(o,0,.32)*(1-ye(o,.48,1))*(1-ye(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function $g(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(ye(n,0,.18),1-ye(n,.82,1)),r=Math.min(ye(n,.3,.47),1-ye(n,.53,.7)),o=Math.min(ye(n,0,.16),1-ye(n,.2,.37))+Math.min(ye(n,.63,.8),1-ye(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Fa=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function tm(i,t,e,n,s,r,o=0,a=0,c,A=-.09){let l=(et,ot,k,P)=>n("bidon",16777215,et,ot,k,1,1,1,P);for(let et=0;et<2;et++)et<e&&l(...Fa[et]);if(!t)return;let{u,drink:f,reach:h,sip:d,slot:g}=t,p=Math.min(ye(u,.18,.44),1-ye(u,.56,.82)),m=ye(u,.54,.72),C=ye(p,0,.32),E=!f&&c?Jh(c,g,C):null,[x,_,y,I]=f?Fa[g]:[.119,1.22,.17,0],v=I+(1.18-I)*p+.71*d,M=.065,B=M*(1-p),S=f?new F(x+.036,_+M*Math.cos(I),y+M*Math.sin(I)):E?new F(E.x+.012,E.y-.018,E.z):new F(x,_,y),w=A+.15*d,b=o+.075*Math.sin(a),D=-.075*Math.cos(a),L=s+.081+D*Math.cos(w)+.106*Math.sin(w),U=r-.122+D*Math.sin(w)-.106*Math.cos(w),N=.012+.012*p,H=.018+.014*p,G=f?new F(b+.036,L-.105*Math.cos(v),U-.105*Math.sin(v)):new F(b+N,L-H-.054*Math.cos(1.42),U-.054*Math.sin(1.42)),K=1-p,Z=S.multiplyScalar(K*K*K).addScaledVector(new F(f?.33:.39,f?.86:1.01,f?-.17:.08),3*K*K*p).addScaledVector(new F(.32,1.04,r-.43),3*K*p*p).addScaledVector(G,p**3);if(i.lerp(Z,h),i.x+=(f?.095:.14+(2-g)*.024)*4*h*(1-h),f||(i.y-=(2-g)*.021*4*h*(1-h)),f)u<.18||u>.82?l(x,_,y,I):l(i.x-.036,i.y-B*Math.cos(v),i.z-B*Math.sin(v),v);else if(E&&u<.82){let et=u<.18?E:new F(i.x-N,i.y+H,i.z),ot=1-ye(u,.757,.82);Xh(n,et,p,m,Cp(g,C)*ot)}}var Lv=new F(0,0,1),qg=new F,Jg=new Ie,Xg=new Ie,Zg=new hn;function em(i,t,e,n,s,r){return qg.subVectors(t,i).normalize(),Jg.setFromUnitVectors(Lv,qg),Xg.setFromEuler(Zg.set(n,s,r)).slerp(Jg,e),Zg.setFromQuaternion(Xg)}var Nv=new F,Uv=new F;function nm(i,t,e,n,s=0,r=0,o=0){let a=Nv.subVectors(t,i),c=a.length();a.normalize();let A=ye(o,0,.42)*(1-ye(t.y,1.13,1.36)),l=Uv.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*A,.86-1.35*s-.8*A);l.addScaledVector(a,-l.dot(a)).normalize();let u=.304,f=.315,h=(c*c+u*u-f*f)/(2*Math.max(.01,c));n.copy(i).addScaledVector(a,h).addScaledVector(l,Math.sqrt(Math.max(0,u*u-h*h)))}function im(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=ye(s,-.3,.85)*(1-ye(s,2.3,4.25)),a=ye(r,0,.38)*(1-ye(r,.98,1.72));e=Math.max(e,o*a)}return e}function sm(i,t,e,n,s,r,o){let a=new F(n*.135,1.19,.185),c=r<2,A=s?-.046:.052,l=t.clone();l.y+=A;let u=c?Fa[r]:null,f=u?new F(n*.07,u[1]+A,u[2]-.03):a,h=new F(n*.36,1.01,.012),d=ye(e,0,.19),g=ye(e,.19,.45),p=ye(e,.16,.45),m=ye(e,.55,.7),C=ye(e,.7,.87),E=ye(e,.87,1);if(s){let y=i.clone();i.lerp(a,d).lerp(l,g).lerp(y,ye(e,.55,.86))}else{let y=i.clone();i.lerp(l,p).lerp(h,m).lerp(f,C).lerp(y,E)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=A;let _=s?0:(u?.[3]??0)*C;if(!s&&e>=.87){if(!c)return;x.set(u[0],u[1],u[2])}c?o("bidon",16777215,x.x,x.y,x.z,1,1,1,_):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function rm(i){return ye(i,.59,.78)*(1-ye(i,.87,1))}function sA(){return{pedal:new F,ankle:new F,knee:new F,hip:new F,shoe:null,quad:0,calf:0,pitch:0}}var Pv=new F,Ov=new F,Gv=new F;function am(i,t,e,n,s=0,r=0,o=null,a=sA()){let c=i+(t>0?Math.PI:0),A=Math.cos(c),l=Math.sin(c),u=a.pedal.set(.095*t,.32+.169*A,.03-.169*l),h=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*l+.068*A+.062*l*A,d=-.055+(o?.ankleDrive??1)*(h+.055),g=u;if(o?.support===t&&o.free>0){let{free:D,travel:L,rock:U}=o,N=4*D*(1-D),H=t*(.242+.012*(1-t)),G=(.038-H*Math.sin(U))/Math.cos(U);g=(a.shoe&&a.shoe!==u?a.shoe:new F).set(H,G,-.066+Math.min(L,.21)),g.lerp(u,1-D),g.x+=t*.052*N,g.y+=.065*N,d+=(-.39-d)*D}let p=a.ankle.set(g.x,g.y+.063*Math.cos(d)-.065*Math.sin(d),g.z+.063*Math.sin(d)+.065*Math.cos(d)),m=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),C=Pv.subVectors(m,p),E=C.length();C.normalize();let x=Math.max(0,-t*r)*Math.max(0,A),_=Ov.set(t*(.045+.045*A+x),C.z,-C.y);_.addScaledVector(C,-_.dot(C)).normalize();let y=.449,I=.439,v=(E*E+I*I-y*y)/(2*E),M=Math.sqrt(Math.max(0,I*I-v*v)),B=a.knee.copy(p).addScaledVector(C,v);if(t*(B.x+M*_.x)<.087&&M>1e-6){let D=Gv.set(t,0,0);D.addScaledVector(C,-D.dot(C)).normalize();let L=Math.min(1,(.087-t*B.x)/(M*Math.abs(D.x)));_.addScaledVector(D,-_.dot(D)).normalize().multiplyScalar(Math.sqrt(1-L*L)).addScaledVector(D,L)}B.addScaledVector(_,M);let S=o?.tension??0,w=Math.max(0,.866*l+.5*A),b=Math.max(0,.766*l-.643*A);return a.quad=S*w*w,a.calf=S*b*b,a.shoe=g,a.pitch=d,a}var om=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function cm(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(x=>om[x]):om.slice(),e=t.findIndex(([x])=>x===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,{geometry:r,position:o,normal:a,next:c,reset:A,finish:l}=kl(t.length,n,s,C);r.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(x=>x[4]===2),last:t.findLastIndex(x=>x[4]===2)};let u=new Ee({vertexColors:!0,shininess:15,specular:1513252}),f=new Yt(r,u);i||Ul(f,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,f.renderOrder=-4;let h=[new xt(2435128),null,null,new xt(15658737)],d=Array.from({length:n},(x,_)=>[Math.sin(2*Math.PI*_/n),Math.cos(2*Math.PI*_/n)]),g=[-1,1].map(x=>{let _=new Float32Array(t.length*n);for(let[y,[I,,,,v]]of t.entries())for(let[M,[B,S]]of d.entries()){let w=Math.max(0,-x*B),b=Math.max(0,S),D=Math.exp(-(((I-1)/.105)**2)),L=Math.exp(-(((I-1.32)/.21)**2)),U=Math.exp(-(((I-.655)/.052)**2)),N=Math.exp(-(((I-1.56)/.048)**2)),H=v===0&&x*B>.55?1.52:1,G=v===2?.88-.3*D*b-.24*U-.15*N+L*(.29*b-.17*w)+.14*b*b:1;_[y*n+M]=H*G*(1-.36*w)*(I<.15?.72:1)*(I>1.93?.76:1)}return _}),p=[-1,1].map(x=>{let _=B=>t.map(([S,w,b,D])=>d.map(([L,U])=>{let N=x*L,H=Math.max(0,U),G=Math.max(0,-U),K=(It,Dt)=>Math.exp(-(((S-It)/Dt)**2)),Z=K(1.36,.166)*Math.max(0,-N),et=K(1.275,.135)*Math.max(0,N),ot=Z+et,k=K(1.8,.123),P=K(.69,.184)*Math.max(0,-N),V=L*(w+.004*ot+.003*P-.004*k*H+.003*K(1.94-.033*N,.05)),j=D+U*b+H*(.018*ot-.005*K(1.32,.17)+.004*k*H)-G*(.005*P+.004*K(.99,.064)*G),q=S>1.06&&S<1.55?K(1.31-.036*N,.129):0,it=S>.15&&S<.94?K(.58-.07*N,.203):0,gt=L*(q*(.0027*H-.0012*G)+it*(.0027*G-.001*H)),ct=q*H*(.002+.005*ot)-it*G*(.003+.002*P);return new F(V+B*gt,-.444*S,j+B*ct)})),y=_(0),I=_(1);function v(B,S,w){let b=B[Math.min(S+1,B.length-1)][w].clone().sub(B[Math.max(0,S-1)][w]),D=B[S][(w+1)%n].clone().sub(B[S][(w+n-1)%n]);return b.cross(D).normalize()}let M=new Float32Array(y.length*n*12);for(let B=0;B<y.length;B++)for(let S=0;S<n;S++){let w=y[B][S],b=v(y,B,S),D=v(I,B,S).sub(b),L=Math.max(0,.142-Math.abs(t[B][0]-1))**2/(4*.142)*(1-en.smoothstep(w.z,-.025,.047)),U=B*n+S;M.set([w.x,w.z,b.x,b.y,b.z,L,I[B][S].x-w.x,I[B][S].z-w.z,D.x,D.y,D.z,g[x>0?1:0][U]],12*U)}return M}),m=t.map(([x])=>en.smoothstep(x,.56,1.44));function C(x,_,y,I,v){let M=p[v>0?1:0];h[1]=yi(I),h[2]=yi(y);let B=11;for(let S of t){let w=h[S[4]];for(let b=0;b<n;b++,B+=12){let D=M[B];x.setXYZ(_++,D*w.r,D*w.g,D*w.b)}}}function E(x,_,y,I,v){let{hip:M,knee:B,ankle:S}=_,w=Math.atan2(B.z-M.z,M.y-B.y),b=Math.atan2(S.z-B.z,B.y-S.y),D=M.x+S.x-2*B.x,L=M.y+S.y-2*B.y,U=M.z+S.z-2*B.z,N=x.elements,H=p[y>0?1:0],G=0,K=c(I,v,y);K||f.position.set(N[12],N[13],N[14]);let Z=N[12]-f.position.x,et=N[13]-f.position.y,ot=N[14]-f.position.z;for(let k=0;k<t.length;k++){let P=t[k][0],V=P<1?M:B,j=P<1?B:S,q=P<1?P:P-1,it=V.x+(j.x-V.x)*q,gt=V.y+(j.y-V.y)*q,ct=V.z+(j.z-V.z)*q,It=m[k],Dt=w+(b-w)*It,Rt=Math.sin(Dt),Mt=Math.cos(Dt),Kt=P<1?_.quad:_.calf;for(let te=0;te<n;te++,G+=12){let re=H[G]+Kt*H[G+6],Ge=H[G+1]+Kt*H[G+7],Pt=H[G+2]+Kt*H[G+8],Qe=H[G+3]+Kt*H[G+9],ve=H[G+4]+Kt*H[G+10],Be=H[G+5],Y=it+re+Be*D,Ce=gt+Rt*Ge+Be*L,Vt=ct+Mt*Ge+Be*U,jt=ve*Rt+Qe*Mt,At=ve*Mt-Qe*Rt;o.setXYZ(K,N[0]*Y+N[4]*Ce+N[8]*Vt+Z,N[1]*Y+N[5]*Ce+N[9]*Vt+et,N[2]*Y+N[6]*Ce+N[10]*Vt+ot),a.setXYZ(K,N[0]*Pt+N[4]*jt+N[8]*At,N[1]*Pt+N[5]*jt+N[9]*At,N[2]*Pt+N[6]*jt+N[10]*At),K++}}}return{mesh:f,add:E,finish:l,reset:A,rivals:s/2-1}}function Yi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ft;c.morphTargetsRelative=a;let A=0;for(let l=0;l<i.length;++l){let u=i[l],f=0,h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(A,d,l),A+=d}}if(e){let l=0,u=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let d=0;d<h.count;++d)u.push(h.getX(d)+l);l+=i[f].attributes.position.count}c.setIndex(u)}for(let l in r){let u=lm(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){let h=[];for(let g=0;g<o[l].length;++g)h.push(o[l][g][f]);let d=lm(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(d)}}}return c}function lm(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let l=i[A];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=l.isInterleavedBufferAttribute?We:l.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new zt(o,e,n),c=0;for(let A=0;A<i.length;++A){let l=i[A];if(l.isInterleavedBufferAttribute){let u=c/e;for(let f=0,h=l.count;f<h;f++)for(let d=0;d<e;d++){let g=l.getComponent(f,d);a.setComponent(f+u,d,g)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var kv=new Float64Array(1),eT=new Int32Array(kv.buffer);var Du=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],La=1514277,rA=3290435,zv=16119023,Qu=10924734;function Fu(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(d=>Du[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>Du[d]):Du,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,g])=>[-d,g])),o=[],a=[],c=[],A=r.length;for(let[d,g,p,m]of n)for(let[C,[E,x]]of r.entries()){let _=o.length/3;o.push(E*g,p+(m-p)*x,d);let y=x<=.15?La:x<.2||d>32&&d<117&&x>.85?rA:d>=128?La:d>=117?Qu:zv;if(new xt(y).multiplyScalar(x<.25?.68:1).toArray(a,_*3),_>=A){let I=C===A-1?_-A+1:_+1;c.push(_-A,_,I,I,I-A,_-A)}}for(let d=1;d<A-1;d++){let g=o.length/3-A;c.push(0,d,d+1,g,g+d+1,g+d)}let l=new Ft;l.setIndex(c),l.setAttribute("position",new dt(o,3)),l.setAttribute("color",new dt(a,3)),l.computeVertexNormals();let u=[l];function f(d,g,p,m,C){d.translate(p,m,C),d.deleteAttribute("uv");let E=[],x=new xt(g);for(let _=0;_<d.attributes.position.count;_++)x.toArray(E,_*3);d.setAttribute("color",new dt(E,3)),u.push(d)}if(!t){f(new Bn(44,7,45),rA,0,3,0),f(new Bn(37,6,28),La,0,8,99);for(let[p,m,C]of[[-34,73,51],[1,91,48]]){let E=new Vn([-1,-.74,0,.74,1].map(x=>new F(x*C,m+2-21*x*x,p)));f(new ri(E,i?4:8,3.4,5),Qu,0,0,0);for(let x of[-1,1]){let _=new an(10,11,7,i?7:12).rotateZ(Math.PI/2);f(_,La,x*(C-1),m-20,p),i||f(new an(6,6,1,10).rotateZ(Math.PI/2),Qu,x*(C+2.5),m-20,p)}}let d=new Yt(l,null),g=new ha;g.ray.direction.set(0,-1,0),d.material={side:bn};for(let p of[-1,1])if(f(new Bn(6,8,41).rotateX(.41),La,p*40,52,77),!i)for(let m=0;m<5;m++)for(let C=0;C<2;C++){let E=-92+m*7,x=p*(18+C*9);g.ray.origin.set(x,120,E);let _=g.intersectObject(d,!1)[0],y=new na(1.6,6);y.applyQuaternion(new Ie().setFromUnitVectors(new F(0,0,1),_.face.normal)),f(y,rA,x,_.point.y+.45,E)}}let h=Yi(u);for(let d of u)d.dispose();return h.scale(.001,.001,.001)}var Lu=()=>new Ee({vertexColors:!0,shininess:34,specular:2369072});function Nu(i,t){let e=[],n=[],s=[];function c(l,u){let f=e.length/3;for(let[d,[g,p,m,C,E,x]]of l.entries()){let _=x===null?new xt(0):new xt(x);for(let y=0;y<u;y++){let I=2*Math.PI*y/u;if(e.push(i*(g+C*Math.cos(I)),p+E*Math.sin(I),m),n.push(_.r,_.g,_.b),!d)continue;let v=f+d*u+y,M=f+d*u+(y+1)%u;s.push(v-u,M-u,v,v,M-u,M)}}let h=f+(l.length-1)*u;for(let d=1;d<u-1;d++)s.push(f,f+d+1,f+d,h,h+d,h+d+1)}c([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let l=0;l<4;l++){let u=.036-l*.017,f=-.062+.004*l;c([[u-.009,-.034,f-.004,.005,.006,null],[u-.003,-.021,f,.008,.014,null],[u,.001,f+.012,.009,.013,null],[u,.006,-.033,.009,.014,null]],t?4:5)}c([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Ft;return A.setAttribute("position",new dt(e,3)),A.setAttribute("color",new dt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function Am(){let i=new we({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var hm=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function um(i,t){let e=i?t?16:24:36,n=new Cn(1,1,e,hm.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);hm.forEach(([a,c,A,l],u)=>{for(let f=0;f<=e;f++){let h=2*f/e-1,d=Math.PI*h*(.41+.59*h*h),g=-Math.sin(d)*c,p=Math.cos(d),m=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(g/.012),C=.01*r((a+.048)/.006)*r((Math.abs(g)-.011)/.007),E=.009*r((a+.037)/.022)*r((Math.abs(g)-.043)/.022),x=.003*r((a+.075)/.012)*r(g/.022);s.setXYZ(u*(e+1)+f,g,a,l-A*p-Math.max(0,p)*(m+C+E+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function fm(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new zt(e,1)),i.setAttribute("bib",new wn(new Float32Array(160),1));let s=new Ee({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var dm=`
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
`;var aA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],oA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function pm(i,t,e){let n=new Ft;return n.setAttribute("position",new dt(i,3)),n.setAttribute("color",new dt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function gm(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let c=0;c<aA.length;c++){let[A,l,u,f]=aA[c],h=oA[c],d=a===0?0:h,g=a===6?0:h;for(let p=-1;p<=r+1;p++){let m=p<0||p>r,C=Math.min(1,Math.max(0,p/r)),E=(a+d+C*(1-d-g))/7,x=(E-.5)*Math.PI,_=m?.013:p===0||p===r?.002:0,y=t.length/3;t.push(Math.sin(x)*(l-_),u+Math.cos(x)*(f-_),A-(m&&c>=5?.009:0));let I=m?.024:c===8?.18:p===0||p===r?.76:1;if(e.push(I,I,I),s.push(E,c/8),c&&p>=0){let v=y-r-3;n.push(v-1,y-1,y,v-1,y,v)}}}let o=pm(t,e,n);return o.setAttribute("uv",new dt(s,2)),o}function mm(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let l of e){let[u,f,h,d]=aA[l];for(let g=0;g<=t;g++){let p=g/t,m=Math.PI*(p-.5),C=n.length/3;n.push(f*Math.sin(m),h+d*Math.cos(m),u),o.push(p,l/8);let E=g===0||g===t?.38:1;s.push(E,E,E),l&&g&&r.push(C-t-2,C-1,C,C-t-2,C,C-t-1)}}let a=n.length/3;for(let l=0;l<e.length;l++){let[u,f,h]=aA[e[l]];for(let g of[-1,1])n.push(g*f,h,u),o.push(0,0),s.push(.025,.025,.025);let d=a+2*l;l&&r.push(d-2,d-1,d,d,d-1,d+1)}let c=(e.length-1)*(t+1);for(let l=1;l<t;l++)r.push(0,l,l+1,c,c+l+1,c+l);let A=pm(n,s,r);return A.setAttribute("uv",new dt(o,2)),A}function Im(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,c=Math.abs(a-3.5),A=o*8,l=Math.floor(A),u=oA[l]+(A-l)*(oA[l+1]-oA[l]),f=Math.abs(a-Math.round(a)),h=a>.5&&a<6.5&&f<u,d=1,g=0,p=0;(c>2.55&&o>.22+.17*(c-2.55)||c<.44&&o>.47+c*.32||c>1.6&&o>.68&&o<.76)&&(d=0,g=1),(c>2.55&&c<2.72&&o>.33&&o<.71||c<.41&&o>.73&&o<.76)&&(d=0,g=0,p=1);let m=h?.017:f<u+.048&&c<3?.54:1,C=4*(n*256+s);t[C]=Math.round(d*m*255),t[C+1]=Math.round(g*m*255),t[C+2]=Math.round(p*m*255),t[C+3]=255}let e=new Re(t,256,256);return e.generateMipmaps=!0,e.minFilter=Le,e.magFilter=Ae,e.needsUpdate=!0,e}function Uu(i,t,e,n){i.setAttribute("trim",new wn(new Float32Array(480),3).setUsage(qe));let s={vertexColors:!0,map:t,side:e?ie:bn},r=e&&!n?new Vs({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Ee({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function Cm(i,t,e,n,s){i.leftGlove=Nu(-1,e),i.rightGlove=Nu(1,e),t.leftGlove=t.rightGlove=Am();let r=e?8:16,o=1579814,a=790297,c=4408404,A=12813145,l=new Ee({vertexColors:!0,shininess:20,specular:2236970}),u=[];function f(C,E){let x=new xt(E),_=new Float32Array(C.attributes.position.count*3);for(let y=0;y<_.length;y+=3)x.toArray(_,y);C.setAttribute("color",new zt(_,3)),u.push(C)}function h(C,E=l){i[C]=Yi(u),t[C]=C==="head"||C==="packHead"?fm(i[C],u):E;for(let x of u)x.dispose();u.length=0}function d(C,E,x,_,y,I,v,M=0){f(new cn(1,r,Math.max(5,r/2)).scale(y,I,v).rotateX(M).translate(E,x,_),C)}function g(C,E,x){f(new ri(new Vn(E.map(_=>new F(..._))),e?4:9,x,e?3:5),C)}function p(C,E){f(um(C,e),E);let x=C?10:22,_=[.033,.026,.014,.005,-.017,-.024],y=new Cn(1,1,x,_.length-1),I=[];for(let[v,M]of _.entries())for(let B=0;B<=x;B++){let S=2.82*(B/x-.5),w=Math.abs(Math.sin(S)),b=v>2?.016*Math.pow(w,4)+.014*Math.max(0,1-w*5):0;y.attributes.position.setXYZ(v*(x+1)+B,-.096*Math.sin(S),M+b,-.007-.116*Math.cos(S)+.05*M+4.8*M*M),I.push(0,v===0||v===_.length-1?0:1,0)}y.computeVertexNormals(),y.setAttribute("color",new dt(I,3)),y.userData.region=2,u.push(y)}p(!1,A),d(4139299,0,.015,.035,.092,.091,.085);for(let C of[-1,1]){let E=C*.087;d(A,E,-.021,.018,.016,.03,.019,-.2),g(o,[[E,.07,-.039],[E,-.022,-.009],[E*.77,-.071,.016],[E*.9,.069,.068]],.005),g(a,[[E*.77,-.071,.016],[E*.61,-.095,-.012],[E*.15,-.113,-.021]],.005),g(o,[[E,.019,-.065],[E*1.09,.019,-.026],[E*1.03,.005,.038]],.005)}d(a,0,.064,.012,.105,.086,.137,.18),d(o,0,.004,.115,.035,.015,.012),d(c,0,.004,.126,.015,.012,.005),h("head");{let C=(E,x,_,y,I,v,M)=>f(new cn(1,e?6:8,e?4:5).scale(y,I,v).translate(E,x,_),M);p(!0,16777215),C(0,.006,.043,.09,.088,.077,4730935),C(0,.065,.015,.104,.083,.135,2368821),C(0,.005,.123,.03,.014,.009,6711420);for(let E of[-1,1]){let x=.087*E;C(x,-.024,.013,.013,.027,.018,15128008),u.at(-1).userData.region=3;for(let[_,y]of[[new F(x,.05,-.05),new F(x*.88,-.081,.005)],[new F(x*.88,-.081,.005),new F(x,.05,.075)]]){let I=new an(.005,.005,_.distanceTo(y),4,1,!0);I.applyQuaternion(new Ie().setFromUnitVectors(new F(0,1,0),y.clone().sub(_).normalize())),f(I.translate(..._.lerp(y,.5).toArray()),2434097)}}h("packHead")}i.helmet=mm(e),i.shell=gm(e);let m=Im();if(t.helmet=Uu(i.helmet,m,!1,e),t.shell=Uu(i.shell,m,!0,e),n){for(let C of[t.head,t.packHead])Ba(C,n,s,dm);e||Ba(t.shell,n,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}i.shoe=Fu(e),t.shoe=Lu()}function xm(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],c=[],A=e?14:28;for(let d=0;d<r.length;d++){let[g,p,m,C]=r[d];for(let E=0;E<=A;E++){let x=E/A,_=(x-.5)*Math.PI*2,y=Math.sin(_),I=Math.cos(_),v=.014*Math.exp(-y*y*35)*Math.max(0,I),M=o.length/3;o.push(y*p,g,C+m*I-v),a.push(x,(g+.108)/.232),d&&E&&c.push(M-A-2,M-A-1,M-1,M-1,M-A-1,M)}}let l=new Ft;l.setAttribute("position",new dt(o,3)),l.setAttribute("uv",new dt(a,2)),l.setIndex(c),l.computeVertexNormals();let u=document.createElement("canvas"),f=e?256:512;u.width=4*f,u.height=6*f/4;let h=u.getContext("2d");n.forEach(([d,g,p],m)=>{h.save(),h.translate(m%4*f,Math.floor(m/4)*f/4),h.scale(f/1024,f/1024),h.beginPath(),h.rect(0,0,1024,256),h.clip(),h.fillStyle="#242739",h.fillRect(0,0,1024,256);for(let E of[-1,1]){h.beginPath(),h.moveTo(512+E*62,256),h.bezierCurveTo(512+E*145,164,512+E*87,70,512+E*78,0),h.lineTo(512+E*222,0),h.lineTo(512+E*230,256),h.closePath(),h.fillStyle="#32374c",h.fill(),h.strokeStyle="#151928",h.lineWidth=6,h.stroke(),h.lineWidth=1,h.strokeStyle="#53576a",h.stroke();let x=512+E*124;h.fillStyle="#"+g.toString(16).padStart(6,"0"),h.fillRect(x-21,112,42,8),h.fillStyle="#dae2e7",h.fillRect(x-13,125,26,4),h.beginPath(),h.moveTo(512+E*165,0),h.quadraticCurveTo(512+E*213,98,512+E*178,250),h.lineWidth=9,h.strokeStyle="#"+p.toString(16).padStart(6,"0"),h.stroke();let _=h.createRadialGradient(512+E*59,130,4,512+E*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),h.fillStyle=_,h.fillRect(300,0,424,256)}h.strokeStyle="#121626",h.lineWidth=3,h.beginPath(),h.moveTo(512,136),h.lineTo(512,256),h.stroke(),h.textAlign="center",h.fillStyle="#efeff4",h.font="italic 900 36px Arial",h.fillText(d,512,109,158),h.fillStyle="#"+g.toString(16).padStart(6,"0"),h.fillRect(470,115,84,4);let C=h.createLinearGradient(0,0,0,256);C.addColorStop(0,"#0a0f27bd"),C.addColorStop(.32,"#00000000"),C.addColorStop(.63,"#00000000"),C.addColorStop(.93,"#070916bc"),h.fillStyle=C,h.fillRect(0,0,1024,256),h.restore()}),t.bibPanel=s(l,new Ee({shininess:13,specular:1513504}),u,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=l}function _m(i,t,e=!1){i.packShoe=Fu(e,!0),t.packShoe=Lu()}import{gears as Hv,sprockets as Vv}from"./gearing.js";var hr=Math.PI*2,bo=.0127,Na=.057,Pu=50,ym=23,vm=Pu/ym,Ou=i=>.039+Vv.indexOf(i)*.00348,Gu=i=>i===50?Na:.048;function Bm({front:i,rear:t}){let e=Gu(i),n=Ou(t),s=[{x:e,y:.32,z:.03,r:i*bo/hr},{x:n,y:.344,z:.51,r:t*bo/hr},{x:n,y:0,z:.504,r:-11*bo/hr},{x:n,y:0,z:0,r:12*bo/hr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let c=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(c),s[3].z=s[2].z+.095*Math.sin(c),Mm(!0,s).at(-1).distance<120*bo?r=c:o=c}return s}var cA=Bm({front:Pu,rear:ym}),ku=Hv.map(Bm);function Mm(i,t=cA){let e=t.map(({y:r,z:o,r:a},c)=>{let A=t[(c+1)%t.length],l=A.y-r,u=A.z-o;return Math.atan2(u,l)-Math.acos((a-A.r)/Math.hypot(l,u))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:c}=t[r],A=e[(r+3)%4],l=Math.sign(c),u=l*((l*(e[r]-A)+hr)%hr),f=t[r].x??Na,h=Math.ceil(Math.abs(u)*(i?4:8));for(let d=0;d<=h;d++){let g=A+u*d/h,p=Math.cos(g),m=Math.sin(g),C=o+p*c,E=a+m*c;d?s+=Math.abs(u*c)/h:r&&(s+=Math.hypot(C-n.at(-1).y,E-n.at(-1).z,f-n.at(-1).x)),n.push({x:f,y:C,z:E,ny:p,nz:m,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function Kv(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Re(i,64,16);return t.colorSpace=de,t.wrapS=ke,t.magFilter=Ae,t.minFilter=Le,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Sm(i,t,e){i.driveChain=Em(e,cA);let n=ku.map(s=>Em(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new Ee({map:Kv(),shininess:42,specular:3685698})}function Em(i,t){let e=Mm(i,t),n=e.at(-1).distance,s=Math.round(n/(bo*2)),r=[],o=[],a=[],c=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:u,y:f,z:h,ny:d,nz:g,distance:p}of e)for(let m=0;m<4;m++){let C=A[m],E=A[(m+1)%4],x=(C[0]+E[0])*.5,_=(C[1]+E[1])*.5,y=r.length/3;for(let[I,v]of[C,E])r.push(u+I*.0031,f+d*v*.0042,h+g*v*.0042),o.push(x,_*d,_*g),a.push(p*s/n,v*.5+.5);y>=8&&c.push(y-8,y-7,y,y,y-7,y+1)}let l=new Ft;return l.setAttribute("position",new dt(r,3)),l.setAttribute("normal",new dt(o,3)),l.setAttribute("uv",new dt(a,2)),l.setIndex(c),l}function wm(i){let t=i*Pu/(2*hr);return t-Math.floor(t)}import{saddleRise as To}from"./bike-fit.js";import{sprockets as Yv}from"./gearing.js";function bm(i,t,e){let n=F,s=Math.PI,r=2*s,o=1382691,a=3290691,c=1053207,A=15987695,l=9804450,u=16763909,f=[],h=!1,d=[],g=e?6:12,p=e?24:48,m=e?new Ee({vertexColors:!0,shininess:50}):new Vs({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Ee({vertexColors:!0,shininess:21,specular:3684410});function E(P,V){let j=new Float32Array(3*P.attributes.position.count),q=new xt(V);for(let it=0;it<j.length;it+=3)q.toArray(j,it);P.setAttribute("color",new zt(j,3)),P.userData.teamPaint=V===u,(h?f:d).push(P)}function x(P,V=C,j=d){let q=j;if(i[P]=Yi(q),P==="carbonFork"||P==="carbonFrame"||P==="carbonWheel"){let it=new Uint8Array(i[P].attributes.position.count),gt=0;for(let ct of q){let It=gt+ct.attributes.position.count;ct.userData.teamPaint&&it.fill(1,gt,It),gt=It}i[P].setAttribute("teamPaint",new zt(it,1))}t[P]=V;for(let it of q)it.dispose();q.length=0}function _(P,V,j,q,it=j,gt=g,ct=!1){let It=new n(...P),Dt=new n(...V).sub(It),Rt=It.clone().addScaledVector(Dt,.5),Mt=new an(it,j,Dt.length(),gt,1,!ct);Mt.applyQuaternion(new Ie().setFromUnitVectors(new n(0,1,0),Dt.normalize())),E(Mt.translate(...Rt.toArray()),q)}function y(P,V,j,q,it=p){_([P-j/2,0,0],[P+j/2,0,0],V,q,V,it,!0)}function I(P,V,j,q=10){let it=new Vn(P.map(gt=>new n(...gt)));E(new ri(it,e?Math.ceil(q*.65):q,V,g),j)}function v(P,V,j,q,it,gt,ct,It=0){E(new cn(1,g+2,e?5:8).scale(q,it,gt).rotateX(It).translate(P,V,j),ct)}let M=[0,.32,.03],B=[0,.795,.147],S=[0,.712,-.442],w=[0,.868,-.395];_(M,B,.035,u,.022),_(B,[0,.93+To,.185],.017,o,.014),_(M,S,.039,u,.031),_(S,w,.03,o,.024),_(B,w,.019,o,.025),h=!0,_(w,[0,.91,-.382],.018,a),_([0,.91,-.382],[0,.93,-.528],.021,a,.016),_([-.185,.93,-.528],[.185,.93,-.528],.015,a),h=!1,_([-.065,.32,.03],[.065,.32,.03],.036,o,.036,g,!0);for(let P of[-1,1]){let V=[P*.074,.344,.51],j=[P*.045,.344,-.51],q=P*.207;_(V,[P*.019,.728,.132],.009,u,.014),_(V,[P*.039,.32,.03],.01,o,.019),h=!0,_(j,[P*.02,.712,-.442],.012,u,.021),h=!1,_([P*.019,.728,.132],B,.014,u,.017),_([P*.055,.344,.51],[P*.074,.344,.51],.015,l,.011,g,!0),h=!0,I([[P*.164,.93,-.528],[q,.93,-.557],[q,.914,-.607],[q,.84,-.612],[q,.789,-.535],[q,.785,-.438]],.015,c,15),_([q,.898,-.59],[q,.96,-.617],.021,a,.014),v(q,.952,-.613,.017,.016,.018,c),v(q,.917,-.602,.021,.023,.031,a,.3),_([q,.785,-.442],[q,.785,-.436],.015,a,.015,g,!0),_([q,.916,-.618],[q,.812,-.637],.009,l,.005),e||(I([[q,.923,-.56],[P*.149,.86,-.54],[P*.072,.829,-.34],[0,.755,-.415]],.002,c),h=!1,_([P*.023,.93+To,.264],[P*.022,.944+To,.106],.004,l)),h=!1}v(0,.95+To,.208,.082,.021,.112,o,-.035),v(0,.945+To,.113,.034,.017,.089,c),v(0,.949+To,.278,.06,.008,.029,u);for(let[,P,V,j]of Fa){let q=Math.cos(j),it=Math.sin(j),gt=Math.sign(j),ct=(Dt,Rt,Mt=0)=>[Mt,P+Dt*q-gt*Rt*it,V+Dt*it+gt*Rt*q],It=(Dt,Rt,Mt=.004,Kt=a)=>_(Dt,Rt,Mt,Kt,Mt,e?4:6);It(ct(-.135,.044),ct(.005,.044),.006),It(ct(-.136,.044),ct(-.136,-.012));for(let Dt of[-.105,-.041])It(ct(Dt,.04),ct(Dt,.068),.006,l);for(let Dt of[-1,1]){let Rt=ct(-.116,0,Dt*.041),Mt=ct(-.012,0,Dt*.041);It(ct(-.127,.044),Rt),It(Rt,Mt),It(Mt,ct(.002,.044))}}let b=[.085,.302,.535];_([.078,.344,.51],b,.009,a,.013),_([.076,.344,.51],[.087,.344,.51],.011,l,.011,g,!0);for(let[P,V,j]of[[-.51,.18,-.04],[.51,-.79,-.066]]){h=P<0;let q=.344+.072*Math.cos(V),it=P+.072*Math.sin(V),gt=(j-.034)/2;E(new Bn(.028+Math.abs(j+.034),.026,.053).rotateX(V).translate(gt,q,it),o),e||E(new Bn(.004,.012,.032).rotateX(V).translate(j-.014,q,it),l)}h=!1;let D=d.reduce((P,V)=>P+V.attributes.position.count,0);function L(P){let V=P[2].x??.057,j=[V+.016,P[2].y,P[2].z];for(let q of[-.011,.011])_([b[0],b[1],b[2]+q],[j[0],j[1],j[2]+q],.007,o);_([V+.008,P[2].y,P[2].z],j,.014,a,.017,g,!0);for(let q of[-1,1]){let it=V+q*.007;_([it,P[2].y,P[2].z],[it,P[3].y,P[3].z],.006,a,.005)}for(let{y:q,z:it,r:gt}of P.slice(2)){let ct=Math.abs(gt)-.003;_([V-.002,q,it],[V+.002,q,it],ct,c,ct,e?10:18,!0),_([V-.009,q,it],[V+.009,q,it],.007,l,.007,g,!0),_([V+.009,q,it],[V+.011,q,it],.004,c,.004,6,!0)}}L(cA),x("carbonFrame",m);let U=i.carbonFrame,N=["position","normal"],H=N.map(P=>U.attributes[P].array.slice(D*3)),G=ku.map(P=>{L(P);let V=Yi(d);for(let q of d)q.dispose();d.length=0;let j=N.map(q=>V.attributes[q].array);return V.dispose(),j}),K;U.userData.setGear=P=>{if(K===P)return;K=P;let V=G[P]??H;for(let j=0;j<N.length;j++){let q=U.attributes[N[j]];q.array.set(V[j],D*3),q.clearUpdateRanges(),q.addUpdateRange(D*3,V[j].length),q.needsUpdate=!0}},Sm(i,t,e),Op(i,t,D,G,H),x("carbonFork",t.rivalFrame,f);let Z=P=>[0,P,0];_(Z(-.134),Z(.035),.037,A,.038,g,!0),_(Z(-.102),Z(-.045),.039,o),_(Z(.014),Z(.036),.039,u),_(Z(.035),Z(.067),.038,A,.029),_(Z(.067),Z(.085),.029,o,.016,g,!0),_(Z(.085),Z(.105),.009,u,.01,g,!0),x("bidon"),E(new Kn(.329,.015,e?5:8,p).rotateY(s/2),c);let et=new fs([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([P,V])=>new wt(P,V)),p).rotateZ(s/2);E(et,a),y(0,.015,.085,l,g);for(let P of[-1,1]){let q=function(it,gt){if(P>0){let ct=it.index.array;for(let It=0;It<ct.length;It+=3)[ct[It],ct[It+1]]=[ct[It+1],ct[It]];it.computeVertexNormals()}E(it,gt)},V=-.034+P*9e-4,j=(it,gt,ct,It=0,Dt=r)=>new mi(it,gt,ct,1,It,Dt).rotateY(-s/2).translate(V,0,0);q(j(.063,.08,e?18:36),11383477),q(j(.013,.027,e?12:24),a);for(let it=0;it<6;it++){let gt=r*it/6;q(j(.026,.064,3,gt,.17),5856868)}}for(let P=0;P<3;P++)for(let V of[-1,1]){let j=r*P/3;E(new mi(.296,.307,e?4:8,1,j,.39).rotateY(V*s/2).translate(V*.012,0,0),A),E(new mi(.296,.307,3,1,j+.42,.105).rotateY(V*s/2).translate(V*.012,0,0),u)}let ot=d[0].index.count;x("carbonWheel",ba(C)),i.carbonWheel.userData.shadowIndices=ot;for(let[P,V]of Yv.entries())y(Ou(V),V*.0127/r-.0016,.0016,P%2?l:7830918,e?10:20);y(.056,.016,.038,o,g);for(let P=0;P<5;P++){let V=r*P/5;_([.074,.013*Math.cos(V),.013*Math.sin(V)],[.076,.013*Math.cos(V),.013*Math.sin(V)],.003,l,.003,5,!0)}x("cassette");function k(P,V,j,q){for(let it of[-1,1])E(new mi(P,V,p).rotateY(it*s/2).translate(j+it*.002,0,0),q);_([j-.002,0,0],[j+.002,0,0],V,q,V,p)}k(.073,.096,Na,c),k(.096,.1,Na,l),k(.056,.067,Gu(34),a),y(.06,.037,.022,a,g);for(let P=0;P<5;P++){let V=r*P/5,j=(q,it)=>[q,it*Math.cos(V),it*Math.sin(V)];_(j(.063,.025),j(.06,.081),.014,a,.009),_(j(.051,.078),j(.07,.078),.004,l,.004,6,!0)}for(let P of[-1,1])_([P*.077,0,0],[P*.078,P*.169,0],.018,o,.012),_([P*.078,P*.169,0],[P*.114,P*.169,0],.007,l);x("crankset")}import{saddleRise as zu}from"./bike-fit.js";function Tm(i,t,e){let n=new F(0,1,0),s=16777215,r=2106411,o=8949396,a=1315606,c=new Ee({vertexColors:!0,shininess:39,specular:5133148}),A=[],l=[],u=!1;function f(I,v){let M=new Float32Array(3*I.attributes.position.count),B=new xt(v);for(let S=0;S<M.length;S+=3)B.toArray(M,S);I.setAttribute("color",new zt(M,3)),I.userData.teamPaint=v===s,(u?l:A).push(I)}function h(I,v,M,B,S=M,w=e?4:6){let b=new F(...I),D=new F(...v),L=new an(S,M,b.distanceTo(D),w,1,!0),U=b.clone().lerp(D,.5);L.applyQuaternion(new Ie().setFromUnitVectors(n,D.sub(b).normalize())),L.translate(...U.toArray()),f(L,B)}function d(I,v,M=A){let B=M;if(i[I]=Yi(B),t[I]=c,v){let S=new Uint8Array(i[I].attributes.position.count),w=0;for(let b of B){let D=w+b.attributes.position.count;b.userData.teamPaint&&S.fill(1,w,D),w=D}i[I].setAttribute("teamPaint",new zt(S,1)),t[I]=ba(v)}for(let S of B)S.dispose();B.length=0}let g=[0,.32,.03],p=[0,.79,.15],m=[0,.86,-.39],C=[0,.945,-.533];for(let I of[-1,1]){let v=[I*.062,.344,.51],M=[I*.046,.344,-.51];if(h(v,p,.009,s,.015),h(v,g,.012,r,.023),u=!0,h(M,m,.011,s,.024),h(C,[I*.208,.945,-.533],.017,a),!e){let B=I*.208,S=new Vn([new F(B,.945,-.533),new F(B,.922,-.603),new F(B,.85,-.613),new F(B,.795,-.54),new F(B,.79,-.435)]);f(new ri(S,7,.015,4),a),h([B,.911,-.599],[B,.962,-.62],.022,r,.014,5),h([B,.923,-.617],[B,.825,-.641],.008,o,.004,4)}u=!1}h(g,p,.033,s,.024),h(p,[0,.93+zu,.19],.018,r),h(p,m,.02,r,.026),u=!0,h(m,C,.018,r),u=!1,d("raceFork",c,l),f(new cn(1,8,4).scale(.085,.026,.14).translate(0,.947+zu,.16),a),e||(h([.053,.344,.51],[.075,.344,.51],.063,o,.029,14),h([.063,.32,.03],[.078,.32,.03],.097,r,.097,20),h([.072,.416,.03],[.064,.399,.51],.004,o),h([.072,.224,.03],[.064,.234,.5],.004,o),h([.064,.234,.5],[.064,.344,.51],.014,r)),h(g,m,.039,s,.029),h([0,.666,-.176],[0,.674,-.182],.018,s),d("frameset",c);let E=[0,.344,.51],x=[0,.344,-.51];for(let[I,v,M,B=r]of[[E,p,.014,s],[E,g,.014],[p,m,.023],[p,g,.025,s],[g,m,.031,s],[p,[0,.95+zu,.19],.02],[m,x,.019,s],[m,C,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])h(I,v,M,B,M,3);d("bunchFrame",new we({vertexColors:!0}));let _=e?16:28;f(new Kn(.327,.017,e?4:6,_).rotateY(Math.PI/2),a);let y=A[0].index.count;if(!e)for(let I of[-1,1]){h([I*.008,0,0],[I*.013,0,0],.278,3356483,.316,_);let v=A.at(-1),M=v.index.array;for(let B=0;B<M.length;B+=3){let S=M[B];M[B]=M[B+1],M[B+1]=S}v.computeVertexNormals()}h([-.05,0,0],[.05,0,0],.017,o),d("raceWheel"),i.raceWheel.userData.shadowIndices=y,i.distantWheel=new Kn(.316,.028,3,12).rotateY(Math.PI/2),i.distantBall=new cn(1,6,4)}function lA(i,t,e,n){return new De({side:bn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:Ye},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":G0)+`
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
  }`})}import{firstAtOrBehind as Wv}from"./field-order.js";var Wi=256,ai=512,Rm=4,qv=48;function Dm(){let i={value:null},t={value:0},e,n,s,r,o,a,c,A=0,l,u,f,h,d=!1;function g(E,x,_){u.min.x=Math.min(u.min.x,x),u.max.x=Math.max(u.max.x,_),u.min.y=Math.min(u.min.y,E),u.max.y=Math.max(u.max.y,E+1)}function p(E){if(!e)return;let x=i.value;if(d)x.needsUpdate=!0,E.initTexture(x),d=!1;else if(!u.isEmpty())E.copyTextureToTexture(l,x,u,u.min);else return;u.makeEmpty()}function m(){r=new Uint8Array(Wi*ai),o=new Float64Array(176),a=new Float32Array(176),c=new Uint32Array(176),f=new Uint16Array(ai),h=new Uint16Array(ai),u=new ua,l=new Re(r,Wi,ai,He);let E=new Re(r,Wi,ai,He);E.wrapT=ke,E.magFilter=E.minFilter=Ae,i.value=E}function C(E,x=E.group){if(E.weather!==2){e=null;return}r||m();let _=Math.floor((E.p.s-qv)*Rm),y=e!==E||E.time<n||_<s||_>=s+ai;if(!y&&E.time===n&&_===s)return;if(y)d=!0,r.fill(0),f.fill(Wi),h.fill(0),c.fill(0),A=1;else for(let w=s;w<_;w++){let b=w&ai-1,D=f[b],L=h[b];if(D>=L)continue;let U=b*Wi;r.fill(0,U+D,U+L),g(b,D,L),f[b]=Wi,h[b]=0}s=_,t.value=E.p.s,e=E,n=E.time,A++;let I=t.value-50,v=t.value+84,M=!y&&E.maxAdvance!=null,B=M?Wv(x,v):0,S=M?I-E.maxAdvance-.001:-1/0;for(let w=B;w<x.length;w++){let b=x[w];if(b.previous<S)break;if(b.s<I||b.s>v)continue;let D=b.id,L=Math.max(-.26,Math.min(.26,Math.atan2(b.crossSpeed||0,Math.max(3,b.v)))),U=(b.s-.51*Math.cos(L))*Rm-.5,N=(b.x-.51*Math.sin(L))*32+Wi/2-.5,H=c[D]===A-1?o[D]:NaN,G=a[D];if(c[D]=A,o[D]=U,a[D]=N,!(U>H)||H>=_+ai||U<_||U-H>ai)continue;let K=Math.min(Math.floor(U),_+ai-1);for(let Z=Math.max(_,Math.floor(H)+1);Z<=K;Z++){let et=G+(N-G)*((Z-H)/(U-H)),ot=Z&ai-1,k=ot*Wi,P=Math.max(0,Math.ceil(et-1.6)),V=Math.min(Wi,Math.floor(et+1.6)+1);if(!(P>=V)){for(let j=P;j<V;j++){let q=(j-et)/1.6,it=k+j;r[it]=Math.min(255,r[it]+Math.round((1-q*q)*137))}f[ot]=Math.min(f[ot],P),h[ot]=Math.max(h[ot],V),g(ot,P,V)}}}}return{texture:i,focus:t,update:C,flush:p}}import{direction as Jv}from"./race.js";var qn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],Xv=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],Qm=qn.map((i,t)=>Jv(i)+Xv[t]*Math.PI/180),Lm=qn.at(-1);function Nm(i){return i<0||i>=Lm}function Fm(i){if(Nm(i))return-1;let t=0;for(;qn[t+1]<=i;)t++;return t}function Zv(i){let t=new Map;function e(n){for(let[s,r]of t)n>=0&&s>=n&&s<n+3||(r.controller.abort(),r.texture&&Qa(r.texture),t.delete(s));if(!(n<0)){for(let s=n;s<Math.min(n+3,qn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=i(qn[s],r.controller.signal).then(o=>{t.get(s)!==r?Qa(o):r.texture=o}).catch(()=>{})}return t.get(n)?.ready}}return{move:e,get:n=>t.get(n)?.texture,count:()=>t.size}}function Um(i,t,e){let n=Zv(async(l,u)=>{let f=await jl("d618/"+l+".webp",t,u,1280,736),h=new Ke(f);return h.flipY=!1,h.generateMipmaps=!1,h.minFilter=Ae,h.needsUpdate=!0,h}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new wt},travel:{value:new wt}},r=new Yt(new cn(450,32,18),new De({side:je,uniforms:s,depthWrite:!1,depthTest:!1,blending:to,blendSrc:da,blendDst:pa,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new zn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let c=Fm(e);a.hidden=!0,r.visible=!1;let A=(l,u,f=!1)=>{if(c<0&&Nm(l))return!1;(c<0||l<qn[c]||l>=qn[c+1])&&(c=Fm(l),n.move(c));let h=n.get(c),d=n.get(c+1),g=!f&&c>=0&&!!(h||d);if(g!==r.visible&&(r.visible=g,a.hidden=!g),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(u.position),r.updateMatrixWorld();let p=(l-qn[c])/(qn[c+1]-qn[c]),m=h&&d?en.smoothstep(p,.28,.72):0,C=!h||m===1,E=C?c+1:c;return s.first.value=C?d:h,s.second.value=d||null,s.blend.value=C?0:m,s.axis.value.set(Qm[E],Qm[c+1]),s.travel.value.set(l-qn[E],l-qn[c+1]),s.alpha.value=1-en.smoothstep(l,817,Lm),l<817};return A.ready=n.move(c),A}var AA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var ur=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},kT=new Uint8Array([0]),Mn=[171,75,84,88,32,50,48,187,13,10,26,10];function Pm(i){return new TextDecoder().decode(i)}function Om(i){let t=new Uint8Array(i.buffer,i.byteOffset,Mn.length);if(t[0]!==Mn[0]||t[1]!==Mn[1]||t[2]!==Mn[2]||t[3]!==Mn[3]||t[4]!==Mn[4]||t[5]!==Mn[5]||t[6]!==Mn[6]||t[7]!==Mn[7]||t[8]!==Mn[8]||t[9]!==Mn[9]||t[10]!==Mn[10]||t[11]!==Mn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new ur(i,Mn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),A=s._nextUint64(),l=s._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new ur(i,Mn.length+n,u,!0);for(let Z=0,et=Math.max(e.levelCount,1);Z<et;Z++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let h=new ur(i,r,o,!0);h._skip(4);let d=h._nextUint16(),g=h._nextUint16(),p=h._nextUint16(),m=h._nextUint16(),C={vendorId:d,descriptorType:g,versionNumber:p,colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},E=(m/4-6)/4;for(let Z=0;Z<E;Z++){let et={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&et.channelType?(et.sampleLower=h._nextInt32(),et.sampleUpper=h._nextInt32()):(et.sampleLower=h._nextUint32(),et.sampleUpper=h._nextUint32()),C.samples[Z]=et}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new ur(i,a,c,!0);for(;x._offset<c;){let Z=x._nextUint32(),et=x._scan(Z),ot=Pm(et);if(e.keyValue[ot]=x._nextUint8Array(Z-et.byteLength-1),ot.match(/^ktx/i)){let k=Pm(e.keyValue[ot]);e.keyValue[ot]=k.substring(0,k.lastIndexOf("\0"))}x._skip(Z%4?4-Z%4:0)}if(l<=0)return e;let _=new ur(i,A,l,!0),y=_._nextUint16(),I=_._nextUint16(),v=_._nextUint32(),M=_._nextUint32(),B=_._nextUint32(),S=_._nextUint32(),w=[];for(let Z=0,et=Math.max(e.levelCount,1);Z<et;Z++)w.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let b=A+_._offset,D=b+v,L=D+M,U=L+B,N=new Uint8Array(i.buffer,i.byteOffset+b,v),H=new Uint8Array(i.buffer,i.byteOffset+D,M),G=new Uint8Array(i.buffer,i.byteOffset+L,B),K=new Uint8Array(i.buffer,i.byteOffset+U,S);return e.globalData={endpointCount:y,selectorCount:I,imageDescs:w,endpointsData:N,selectorsData:H,tablesData:G,extendedData:K},e}var Ua,Ne,Ro,Bi,Hu={env:{emscripten_notify_memory_growth:i=>{Ro=new Uint8Array(Ne.exports.memory.buffer),Bi=new DataView(Ro.buffer)}}},km=class{init(){return Ua||(typeof fetch<"u"?Ua=fetch(`data:application/wasm;base64,${Gm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Hu)).then(this._init):Ua=WebAssembly.instantiate(Buffer.from(Gm,"base64"),Hu).then(this._init),Ua)}_init(i){Ne=i.instance,Hu.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Ne)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Ne.exports.malloc(e);if(Ro.set(i,n),t===0&&(t=Number(Ne.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Ne.exports.free(n);let a=[];for(let u of this.decodeStreaming([i]))a.push(u);if(a.length===1)return a[0];let c=a.reduce((u,f)=>u+f.byteLength,0),A=new Uint8Array(c),l=0;for(let u of a)A.set(u,l),l+=u.byteLength;return A}let s=Ne.exports.malloc(t),r=Ne.exports.ZSTD_decompress(s,t,n,e),o=Ro.slice(s,s+r);return Ne.exports.free(n),Ne.exports.free(s),o}*decodeStreaming(i){if(!Ne)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Ne.exports.ZSTD_DStreamInSize(),e=Ne.exports.malloc(t),n=Ne.exports.ZSTD_DStreamOutSize(),s=Ne.exports.malloc(n),r=Ne.exports.ZSTD_createDCtx(),o=4,a=4,c=Ne.exports.malloc(12),A=Ne.exports.malloc(12),l=0;for(let u of i){let f=Ne.exports.malloc(u.byteLength);for(Ro.set(u,f),Bi.setInt32(c,f,!0),Bi.setInt32(c+o,u.byteLength,!0),Bi.setInt32(c+o+a,0,!0);Bi.getUint32(c+o+a,!0)<Bi.getUint32(c+o,!0);){Bi.setInt32(A,s,!0),Bi.setInt32(A+o,n,!0),Bi.setInt32(A+o+a,0,!0),l=Ne.exports.ZSTD_decompressStream(r,A,c);let h=Bi.getUint32(A+o+a,!0);yield Ro.slice(s,s+h)}Ne.exports.free(f)}if(Ne.exports.ZSTD_freeDCtx(r),Ne.exports.free(e),Ne.exports.free(s),Ne.exports.free(c),Ne.exports.free(A),l!==0)throw new Error("Incomplete stream, more data expected.")}},Gm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var zm="display-p3",Hm="display-p3-linear";var YT={...fe.spaces[de],outputColorSpaceConfig:{drawingBufferColorSpace:de,toneMappingMode:"extended"}};var sB=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),rB=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Vu=new WeakMap,Ku=0,Yu,qi=class i extends Pi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new AA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Ks(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Ks(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(rB),s=e.loadAsync(sB)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),l=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:l},[l]),A})}),Ku>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ku++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ks(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Vu.has(t))return Vu.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:c,type:A,dfdFlags:l}}=t;if(n==="error")return Promise.reject(s);let u;if(e.faceCount===6)u=new qr(r,c,A);else{let f=r[0].mipmaps;u=e.layerCount>1?new jo(f,o,a,e.layerCount,c,A):new us(f,o,a,c,A)}return u.minFilter=r[0].mipmaps.length===1?Ae:Le,u.magFilter=Ae,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=QI(e),u.premultiplyAlpha=!!(l&1),u}async _createTexture(t,e={}){let n=Om(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return cB(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return Vu.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ku--}};qi.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};qi.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};qi.EngineFormat={RGBAFormat:tn,RGBA_ASTC_4x4_Format:Hi,RGB_BPTC_UNSIGNED_Format:lo,RGBA_BPTC_Format:_s,RGBA_ETC2_EAC_Format:nr,RGBA_PVRTC_4BPPV1_Format:Cs,RGBA_S3TC_DXT5_Format:zi,RGB_ETC1_Format:ro,RGB_ETC2_Format:er,RGB_PVRTC_4BPPV1_Format:so,RGBA_S3TC_DXT1_Format:ki};qi.EngineType={UnsignedByteType:Zt,HalfFloatType:$e,FloatType:We};qi.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":i=g.config,a(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:m,width:C,height:E,hasAlpha:x,format:_,type:y,dfdFlags:I}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:p,width:C,height:E,hasAlpha:x,format:_,type:y,dfdFlags:I}},m)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function a(d){t=new Promise(g=>{e={wasmBinary:d,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(d){let g=new e.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=g.getWidth(),E=g.getHeight(),x=g.getLayers()||1,_=g.getLevels(),y=g.getFaces(),I=g.getHasAlpha(),v=g.getDFDFlags(),{transcoderFormat:M,engineFormat:B,engineType:S}=u(m,C,E,I);if(!C||!E||!_)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let w=[],b=[];for(let D=0;D<y;D++){let L=[];for(let U=0;U<_;U++){let N=[],H,G;for(let Z=0;Z<x;Z++){let et=g.getImageLevelInfo(U,Z,D);D===0&&U===0&&Z===0&&(et.origWidth%4!==0||et.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(H=et.origWidth,G=et.origHeight):(H=et.width,G=et.height);let ot=new Uint8Array(g.getImageTranscodedSizeInBytes(U,Z,0,M)),k=g.transcodeImage(ot,U,Z,D,M,0,-1,-1);if(S===s.HalfFloatType&&(ot=new Uint16Array(ot.buffer,ot.byteOffset,ot.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!k)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(ot)}let K=h(N);L.push({data:K,width:H,height:G}),b.push(K.buffer)}w.push({mipmaps:L,width:C,height:E,format:B,type:S})}return p(),{faces:w,buffers:b,width:C,height:E,hasAlpha:I,dfdFlags:v,format:B,type:S}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],l={[o.ETC1S]:A.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,g)=>d.priorityETC1S-g.priorityETC1S),[o.UASTC]:A.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,g)=>d.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:A.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,g)=>d.priorityHDR-g.priorityHDR)};function u(d,g,p,m){let C=l[d];for(let E=0;E<C.length;E++){let x=C[E];if(x.if&&!i[x.if]||!x.basisFormat.includes(d)||m&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(g)&&f(p)))continue;let _=x.transcoderFormat[m?1:0],y=x.engineFormat[m?1:0],I=x.engineType[0];return{transcoderFormat:_,engineFormat:y,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let g=0;for(let C=0;C<d.length;C++){let E=d[C];g+=E.byteLength}let p=new Uint8Array(g),m=0;for(let C=0;C<d.length;C++){let E=d[C];p.set(E,m),m+=E.byteLength}return p}};var oB=new Set([tn,$s,ln,He]),aB=new Set([91]),Wu={109:tn,103:ln,100:He,97:tn,83:ln,76:He,91:tn,43:tn,37:tn,22:ln,16:ln,15:He,9:He,123:$s,122:$s,152:nr,148:er,153:oo,154:ao,155:ir,156:co,1000066e3:Hi,158:Hi,157:Hi,1000066004:xs,166:xs,165:xs,134:ki,133:ki,132:Is,131:Is,138:zi,137:zi,140:ho,139:Ao,142:uo,141:sr,146:_s,145:_s,1000054005:Cs,1000054001:Cs,1000054004:tr,1000054e3:tr},fr={109:We,103:We,100:We,97:$e,83:$e,76:$e,91:Gi,43:Zt,37:Zt,22:Zt,16:Zt,15:Zt,9:Zt,123:no,122:io,152:Zt,148:Zt,153:Zt,154:Zt,155:Zt,156:Zt,1000066e3:$e,158:Zt,157:Zt,1000066004:$e,166:Zt,165:Zt,134:Zt,133:Zt,132:Zt,131:Zt,138:Zt,137:Zt,140:Zt,139:Zt,142:Zt,141:Zt,146:Zt,145:Zt,1000054005:Zt,1000054001:Zt,1000054004:Zt,1000054e3:Zt};async function cB(i){let{vkFormat:t}=i;if(Wu[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);fr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(Yu||(Yu=new Promise((o,a)=>{let c=new km;c.init().then(()=>o(c),a)})),e=await Yu);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),c=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,l=i.levels[o],u;if(i.supercompressionScheme===0)u=l.levelData;else if(i.supercompressionScheme===2)u=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;fr[t]===We?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):fr[t]===$e||fr[t]===Gi?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):fr[t]===no||fr[t]===io?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:c,depth:A})}let s=i.levelCount===0||n.length>1,r;if(oB.has(Wu[t]))r=i.pixelDepth===0?new Re(n[0].data,i.pixelWidth,i.pixelHeight):new zr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?eo:Se,r.magFilter=Se,r.generateMipmaps=i.levelCount===0,r.normalized=aB.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let c=[];for(let A of n){let l=A.data.length/6;c.push({data:A.data.subarray(a*l,(a+1)*l),width:A.width,height:A.height})}o.push({mipmaps:c,width:i.pixelWidth,height:i.pixelHeight})}r=new qr(o)}else r=new us(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Le:Ae,r.magFilter=Ae}return r.type=fr[t],r.format=Wu[t],r.colorSpace=QI(i),r.needsUpdate=!0,r}function QI(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?de:Gs:t.colorPrimaries===10?t.transferFunction===2?zm:Hm:t.colorPrimaries===0?Yn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Yn)}import{teams as ws,bib as lB}from"./teams.js";var Gt={};function Pa(i,t,e,n=0,s=1){let r=new Cn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Gt[t]=e}function Oa(i,t,e,n,s){return i.setAttribute("tile",new wn(new Float32Array(160),1)),t.map=new fn(e),t.map.colorSpace=de,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function FI(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Oa(i.sleeve,new we,I0(ws),4,6);t&&(s.map.anisotropy=1),Gt.sleeve=s}function AB(i,t){let e=m0(),n=_0(e),s=t?24:40,r=[],o=[],a=[],c=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];c.forEach(([d,g,p],m)=>{for(let C=0;C<=s;C++){let E=(C/s-.5)*Math.PI*2,x=r.length/3,_=Math.max(0,Math.cos(E)),y=Math.abs(E)<1.32?Math.cos(E*Math.PI/.88)**2:0,I=m===5?1:m===4?.36:0,v=y*(m===5||m===6?.006:m===4?.002:0),M=y*(.007*I+.0025*Math.max(0,1-Math.abs(d-.098)/.065)),B=.002*Math.cos(E*7.14)*Math.max(0,1-d/.18),S=-.012*Math.exp(-E*E*7)*Math.exp(-((d-.39)**2)*90),w=.004*Math.sin(53*d+Math.abs(E)*5)*Math.sin(d*6);r.push(Math.sin(E)*(g+M),d-v,(p+M)*Math.cos(E)+.027*Math.sin(d*6)+_*(B+S+w)),a.push(C/s,d/.52),m&&C&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),i.jersey=new Ft,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new dt(r,3)),i.jersey.setAttribute("uv",new dt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let l=A.getContext("2d"),u=d=>"#"+d.toString(16).padStart(6,"0");ws.forEach(([d,g,p],m)=>{l.save(),l.translate(m%4*512,Math.floor(m/4)*256),l.beginPath(),l.rect(0,0,512,256),l.clip(),l.fillStyle=u(g),l.fillRect(0,0,512,256),l.fillStyle=u(p),l.fillRect(0,0,512,11),l.save();for(let _ of[-1,1])l.save(),l.translate(256,0),l.scale(_,1),l.beginPath(),l.moveTo(107,256),l.bezierCurveTo(81,173,155,95,37,0),l.lineTo(169,0),l.lineTo(214,256),l.closePath(),l.fill(),l.lineWidth=2,l.strokeStyle="rgba(250,252,255,.65)",l.stroke(),l.restore();if(m%4===1)for(let _=0;_<5;_++)l.beginPath(),l.moveTo(123+_*17,0),l.lineTo(218+_*9,74),l.lineTo(132+_*17,0),l.fill();else if(m%4===2)l.fillRect(0,24,512,26),l.fillRect(0,54,512,5);else if(m%4===3){l.globalAlpha=.17;for(let _=14;_<236;_+=17)for(let y=151;y<386;y+=15)l.beginPath(),l.arc(y+Math.sin(_)*5,_,2+_*.008,0,2*Math.PI),l.fill()}l.restore(),l.fillRect(0,236,512,20),l.save(),m%4===1&&l.transform(1,-.17,0,1,0,46),m%4===2&&l.transform(1,.12,0,1,0,-30),l.fillRect(0,148,512,9+m%3*6),l.fillRect(0,141,512,3),m%4===3&&(l.fillRect(0,8,512,51),l.fillRect(0,60,512,2)),l.restore();let C=l.createLinearGradient(161,0,351,0);C.addColorStop(0,"rgba(0,0,18,.28)"),C.addColorStop(.5,"rgba(3,3,3,0)"),C.addColorStop(1,"rgba(0,0,18,.28)"),l.fillStyle=C,l.fillRect(0,0,512,256);let E=_=>(_>>16)*.3+(_>>8&255)*.59+(_&255)*.11>143?"#111423":"#fffdf7";l.fillStyle=E(g),l.textAlign="center",l.font="italic 900 38px Arial",l.save(),l.translate(256,112),l.scale(153/l.measureText(d).width,1),l.fillText(d,0,0),l.restore(),l.font="bold 10px Arial",l.fillText("R A C I N G",256,125);for(let _ of[6,506])l.save(),l.translate(_,0),l.font="italic 900 29px Arial",l.fillText(d,0,107,124),l.font="bold 10px Arial",l.fillText("C Y C L I S M E",0,121,80),l.fillRect(-58,70,25,4),l.fillRect(33,70,25,4),l.fillStyle="rgba(9,15,30,.43)",l.fillRect(-1.5,11,3,226),l.fillStyle="rgba(255,255,255,.36)",l.fillRect(1.5,11,1.5,226),l.fillRect(-3,22,6,11),l.restore();E0(l,m,l.fillStyle,u(p),E(p));let x=l.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),l.fillStyle=x,l.fillRect(147,163,218,78),l.fillStyle="rgba(0,0,0,.16)",l.fillRect(150,168,212,3);for(let _ of[221,291])l.fillRect(_,168,2,70);l.fillStyle="rgba(255,255,255,.2)",l.fillRect(150,171,212,2),l.drawImage(n,0,0),l.restore()}),Gt.jersey=Oa(i.jersey,new Jr({roughness:.8,side:ie}),A,4,6),t||(Gt.jersey.normalMap=e,Gt.jersey.normalScale.set(.85,.85));let f=document.createElement("canvas");f.width=2048,f.height=968;let h=f.getContext("2d");h.textAlign="center",h.font="900 72px Arial";for(let d=0;d<176;d++){let g=d%16*128,p=Math.floor(d/16)*88;h.fillStyle="#faf8ee",h.fillRect(g,p,128,88),h.fillStyle="#cd301b",h.fillRect(g,p,128,13),h.save(),h.fillStyle="white",h.font="900 10px Arial",h.fillText("PYR\xC9N\xC9ES",g+64,p+11),h.restore(),h.fillStyle="#333746";for(let C of[7,121])for(let E of[6,81])h.beginPath(),h.arc(g+C,p+E,3,0,2*Math.PI),h.fill(),h.save(),h.fillStyle="#ffffff",h.fillRect(g+C-1.5,p+E-1.5,3,1.5),h.restore();let m=h.createLinearGradient(g,p,g+65,p+32);m.addColorStop(0,"#20202938"),m.addColorStop(.39,"#00000000"),m.addColorStop(.47,"#21243a22"),m.addColorStop(.6,"#00000000"),h.fillStyle=m,h.fillRect(g,p,128,88),h.fillStyle="#101421",h.fillText(String(lB(d)),g+64,p+78,114)}for(let d of[1,-1]){let g=new Cn(1,1,t?5:8,t?3:6),p=g.attributes.position;for(let C=0;C<p.count;C++){let E=.101+p.getY(C)*.095+d*p.getX(C)*.008,x=d*.475+p.getX(C)*.81,_=c.findIndex(([w])=>w>=E),y=c[_-1],I=c[_],v=(E-y[0])/(I[0]-y[0]),M=y[1]+v*(I[1]-y[1]),B=y[2]+v*(I[2]-y[2]),S=.0045*Math.cos(p.getX(C)*Math.PI)*(.6+.4*Math.sin(12*p.getX(C)+5*p.getY(C)));p.setXYZ(C,(M+.006+S)*Math.sin(x),E,(B+.007+S)*Math.cos(x)+.027*Math.sin(E*6))}g.computeVertexNormals();let m=d===1?"number":"numberLeft";i[m]=g,Gt[m]=Oa(g,new we,f,16,11)}Gt.numberLeft.map=Gt.number.map}async function LI(i,t,e,n){let s=new qi().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async m=>{try{return await s.loadAsync(m+".ktx2")}catch(C){return console.warn(C),new Ys().loadAsync(m+(m==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),V0()]);AB(t,n),hB(t),uB(t);let[a,c,A,l,u,f,h,d]=await o;s.dispose();for(let m of[a,c,A,l,u,f,h,d])m&&(m.isCompressedTexture&&(m.repeat.y=-1,m.offset.y=1),m.colorSpace=de,m.anisotropy=4);f.wrapS=f.wrapT=ke,e.map=f,Gt.meadow=Vg(h,n);let g=new Ze({map:a,alphaTest:.33,side:ie,vertexColors:!0});if(c){c.anisotropy=n?1:4;let m=p0(c,n);for(let C=0;C<4;C++)t["crown"+C]=d0(C,n),Gt["crown"+C]=m}let p=Jp;for(let m=0;m<4;m++)Pa(t,"leaf"+m,g,p[m]+.009,p[m+1]-.009),t["leaf"+m].setAttribute("color",new dt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));Pa(t,"fans",new Ze({map:A,alphaTest:.35,side:ie})),Gt.supporters=Gt.fans.clone(),Gt.supporters.map=l,Gt.railfans=d&&Gt.fans.clone(),d&&(Gt.railfans.map=d),Gt.wall=new we({map:u,side:ie,vertexColors:!0}),Gt.slate=Sg(),Gt.paving=Tg(f)}function hB(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new fn(t);n.colorSpace=de,n.anisotropy=4,Pa(i,"banner",new we({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,c,A])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=c,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let l=r.createLinearGradient(0,0,0,256);for(let[u,f]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])l.addColorStop(u,"rgba(10,13,27,"+f+")");r.fillStyle=l,r.fillRect(0,0,1024,256);for(let u of[17,256,512,768,1007])for(let f of[18,238]){r.save(),r.translate(u,f),r.scale(1,f===18?1:-1);for(let h of[-1,1]){let d=h*68,g=r.createLinearGradient(0,0,d,78);g.addColorStop(0,"#11152945"),g.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(d*.15,39,d,78),r.quadraticCurveTo(d*.32,33,0,0),r.fillStyle=g,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[h,d]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,h,0,2*Math.PI),r.fillStyle=d,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new fn(s);o.colorSpace=de,o.anisotropy=4,Gt.sponsor=new we({map:o,side:ie,vertexColors:!0}),Gt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function uB(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,c=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,c),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,c*.66,a,c*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,c-14);let l=new fn(r);l.colorSpace=de,l.anisotropy=4,Pa(i,t,new Ze({map:l}))}}function NI(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let c=new fn(o);return c.colorSpace=de,c.anisotropy=4,Pa(i,r,new Ze({map:c})),r}import{at as Ga,roadXZ as UI,roundabout as hA,roadSlope as KI,rollBend as YI,direction as ji,angle as IA,clamp as Si,places as PI,verge as Jn,section as uA,shoulder as Va}from"./race.js";var Rn=F,$i=Math.PI,Sn=1382439,Oe=16119278,CB=16764672,OI=ws.map(i=>i[1]),oe=new un,Ji=new Rn,Do=new Rn,Xi=new Ie,Xu=new Ie,WI=new hn,GI=new ne,dA=new ne,ka=new xt,xB=new Rn(0,1,0),ge=new Rn,kI=new Float64Array(4);function CA(i,t=0,e=0,n=0){if(i>65e3)return Np(oe,i-65e3,t,e,n);Sa(kI,0,i,t),wa(oe,kI,0,i,n,KI(i),e),oe.updateMatrix()}function tf(i){return CA(i),oe.matrix}var Me={ball:new cn(1,10,7),bar:new an(1,1,1,7),box:new Bn,wheel:new Kn(.317,.026,5,24).rotateY($i/2),pine:new ia(1,1,9),shadow:new Cn(2,2).rotateX(-$i/2)};for(let[i,t]of Object.entries({sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]}))Me[i]=new fs(t.map(([e,n])=>new wt(n,e-.5)),12);var Zu=new we,_B=b0(),EB={bar:7,ball:6,distantBall:5,shadow:5,box:3,bidon:4},Ka=class extends zn{constructor(t){super(),this.riders=t==="riders",this.section=t==="section",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),t.count&&(!this.riders&&(this.section&&Zh(t,t.count),t.computeBoundingSphere(),(t.material===Gt.stone||t.material===Gt.crown0)&&(t.selectRocks=$0(t)),t.frustumCulled=!0,this.section)||(rn(t.instanceMatrix,0,t.count),this.riders||rn(t.instanceColor,0,t.count))))}prepareRiderMaterial(t){this.lighting?.attach(t),Qt||R0(t)}transform(){return GI.compose(Ji,Xi,Do),dA.multiplyMatrices(oe.matrix,GI)}addPart(t,e,n=this.transform()){let s=this.parts[t];if(s)this.section&&s.count===s.instanceMatrix.count&&Zh(s,s.count*2);else{let A=this.riders?So*(EB[t]??2):this.section?16:650;s=this.parts[t]=new Hs(Me[t],Gt[t]||(t==="shadow"?_B:Zu),A),this.riders&&t!=="shadow"&&(s.material===Zu&&(s.material=this.riderPaint??=Zu.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number"&&t!=="numberLeft";let l=s.geometry.userData.shadowIndices;!Qt&&this.riders&&s.castShadow?xu(s):l&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,l),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,n);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&Hp(r,s.count,this.helmetTrim),o&&eu(o,s.count,this.riderId),a&&eu(a,s.count,e);let c=a?Oe:e;return this.riders?zp(s,s.count++,c):s.setColorAt(s.count++,ka.set(c)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),n}wheels(t,e,n){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/mA);Xu.set(Math.sin(r),0,0,Math.cos(r)),Do.setScalar(1),Ji.set(0,mA,-.51),Zi.orient(Xi.copy(Xu)),this.spokes.add(this.addPart(s,n),t.v,e),Ji.z=.51,Xi.copy(Xu),this.spokes.add(this.addPart(s,n),t.v,e)}shape(t,e,n,s,r,o,a,c,A=0,l=0,u=0,f=0){if(Do.set(o,a,c),t==="carbonFork"||t==="raceFork")Ji.copy(Zi.offset),Xi.copy(Zi.rotation);else{Ji.set(n,s,r);let h=t==="leftGlove"||t==="rightGlove";if(A===0&&l===0&&u===0&&!h)return Ji.applyMatrix4(oe.matrix),dA.copy(oe.matrix).scale(Do).setPosition(Ji),this.addPart(t,e,dA);let d=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";Xi.setFromEuler(WI.set(A,l,u,d)),h&&Zi.orient(Xi,f)}return this.addPart(t,e)}rod(t,e,n,s,r="bar"){ge.subVectors(n,e);let o=ge.length();Ji.lerpVectors(e,n,.5),Do.set(s,o,s),ge.divideScalar(o||1),r==="sleeve"?C0(Xi,ge):Xi.setFromUnitVectors(xB,ge),this.addPart(r,t)}};function yB(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return CA(s,r),{point:new Rn(0,1.294,.018).applyMatrix4(oe.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var Zi=up(),vB=sA(),BB=sA(),zI=new Rn(0,.32,.03),fA=new Rn,ju=new Rn,MB=new Rn,SB=new Rn,wB=new Rn,bB=new Rn;function TB(i,t,e,n,s,r,o,a,c,A){i.riderId=t.id;let l=t.s,u=t.phase,f=OI[t.team%OI.length],h=[12813145,15838849,9721139,14259559][t.id%4],d=ws[t.team][t.id%2?1:2],g=t===e.p?c:YI(l,t.x,t.v,t.id),p=Si(-Math.atan2(t.crossSpeed||0,Math.max(3,t.v)),-.26,.26),m=t===r?.helper,C=r&&(m||!t.id)?r.side*(m?-1:1):0,E=C?Math.sin(Math.PI*r.u):0,x=$g(t),_=x?.reach||0,y=t.id?.925+t.id*37%15*.01:1,I=t.id?.955+t.id*11%10*.01:1,v=C&&!m&&e.bottles<2?rm(r.u):0,M=(t.posture??(t.tuck?1:0))*(1-_)*(1-v)+1.32*v+(x?.lean??0),B=Si(Math.atan(g*t.v*t.v/9.81),-.48,.48),S=t.id?C||x?0:jg(t,e.time,B,M):za*(1-_)*(1-E)*(1-.55*M),w=gB(t,M,Math.max(_,v,E),I,e.time,S,B),{sway:b,lift:D,shift:L,pitch:U,roll:N,twist:H,torso:G,headX:K}=w,Z=w.sy+.036,et=w.sz,ot=t.bank||0,k=Math.abs(l-pA)>(Qt?5:23),P=t.id*4;if(wa(oe,A,P,l,p),P0(oe,l,i.roadSections),oe.updateMatrix(),e.weather&&i.spray.add(t,oe.matrix,A[P+3]),i.shape("shadow",Oe,.14,.03,0,.49,1,1.1),!k){i.shape("shadow",Oe,.03,.016,0,.17,1,.89);for(let Pt of[-.51,.51])i.shape("shadow",Oe,0,.005,Pt,.084,1,.235)}if(w.free>0&&!k){let Pt=.098*w.free*w.free;i.shape("shadow",Oe,.25*w.support,.036,-.14+Math.min(w.travel,.21),Pt,1,1.55*Pt)}oe.rotation.z=B+w.rock+ot+(t.windLean||0),oe.updateMatrix();let{shape:V,rod:j,ball:q}=i;t.id||Ip(t,e.gels,V,w),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(oe.rotation.z,f,h,Math.abs(t.s-e.p.s),a),a=i.mirror),(a||!k)&&Zi.turn(Math.atan((g+ot*9.81/Math.max(12,t.v*t.v))*1.02)),a&&a.bike(oe.matrix,Zi,w);let it=t.id===i.closeBike;if(k||V(!t.id||it?"carbonFork":"raceFork",t.id?d:16763909,0,0,0,1,1,1),k){i.addPart("bunchFrame",d,oe.matrix);for(let Pt of[-.51,.51])V("distantWheel",Sn,0,mA,Pt,1,1,1)}else!t.id||it?(it?(Me.rivalFrame.userData.setGear(t.gear),i.addPart("rivalFrame",d,oe.matrix)):(Me.carbonFrame.userData.setGear(t.gear),i.addPart("carbonFrame",Oe,oe.matrix),Gt.driveChain.map.offset.x=t.links==null?wm(u):t.links/2,i.addPart("driveChain",Oe,oe.matrix),i.parts.driveChain.geometry=Me.driveChain.userData.select(t.gear)),V("cassette",Oe,0,mA,.51,1,1,1,-(t.cassetteAngle??u*vm)),V("crankset",Oe,0,.32,.03,1,1,1,$i-u),i.wheels(t,!0,it?d:16763909)):(i.addPart("frameset",d,oe.matrix),i.wheels(t,!1,Oe));k?V("distantBall",Sn,b,1.024+D,.158-L,.176,.125,.14):V("bibPanel",t.team,b,1.034+D,.158-L,1,1,1,w.hipPitch,w.hipYaw,w.hipRoll);let gt=V(k||Qt&&!o?"bunchJersey":"jersey",t.team,b,1.063+D,.166-L,y,G,1,U,H,N);Math.abs(l-pA)<15&&(i.addPart("numberLeft",t.id,gt),i.addPart("number",t.id,gt));for(let Pt of[-1,1]){let Qe=am(u,Pt,D,L,b,w.kneeOpen,w,Pt<0?vB:BB),{hip:ve,knee:Be,ankle:Y,pedal:Ce,shoe:Vt,pitch:jt}=Qe;a&&(a.limb(ve,Be,.081),a.limb(Be,Y,.053,!0),a.limb(Y,Vt,.052),a.limb(zI,Ce,.019)),o?n.add(oe.matrix,Qe,Pt,h,f):(j(h,ve,Be,1,"bunchThigh"),j(h,Be,Y,1,"bunchCalf"),k||j(f,fA.lerpVectors(ve,Be,.59),ju.lerpVectors(ve,Be,.65),1,"cuff")),k?V("distantBall",Oe,Vt.x,Vt.y+.025,Vt.z+.021,.052,.049,.137,jt):V(t.id?"packShoe":"shoe",Oe,Vt.x,Vt.y,Vt.z,1,1,1,jt),Vt!==Ce&&!k&&V("box",Sn,Ce.x,Ce.y,Ce.z,.067,.016,.083),t.id&&!it&&!k&&j(Sn,zI,Ce,.017);let At=Pt*.175*y,ee=MB.set(w.sx+w.rightX*At,w.sy+w.rightY*At,w.sz+w.rightZ*At),vt=SB,Lt=t.tops||0,Q=mB(wB,Pt,Lt?-Lt:(t.posture??(t.tuck?1:0))*(1-_)*(1-E));if(k||Zi.point(Q),Pt===1&&(!t.id||x)&&tm(Q,x,t.id?0:e.bottles,V,t.id?Z-.018:Z,et,K,w.headRoll,w,t.id?-.11:-.09),Pt===1&&t.id&&!k&&!x?.drink&&V("bidon",Oe,0,.558,-.128,1,1,1,-.85),C===Pt){let nt=bB.copy(r.point).applyMatrix4(dA.copy(oe.matrix).invert());sm(Q,nt,r.u,Pt,m,e.bottles,V)}let T=pB(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Pt,e.time);if(nm(ee,Q,Pt,vt,C===Pt?E:0,T,Pt===1?_:0),a&&(a.limb(ee,vt,.052),a.limb(vt,Q,.041,!0)),k){j(f,ee,vt,y,"bunchSleeve"),j(h,vt,Q,1,"bunchArm");continue}let z=fA.lerpVectors(ee,vt,.74);if(j(t.team,ee,z,y,"sleeve"),o?s.add(oe.matrix,ee,vt,Q,h,y):(j(h,ee,vt,.048),q(h,vt.x,vt.y,vt.z,.047,.047,.047),j(h,vt,Q,1,"arm")),o){let nt=C===Pt?E:Pt===1?_:0,st=IB(Pt,Lt)*(1-nt),ut=Lt?0:Si((.958-Q.y)/.117,0,1)*(1-nt),pt=-.32*ut-.28*st,rt=Pt*(.2*nt+.24*st),tt=Pt*(.18*ut+1.14*nt),lt=Pt===1&&_&&!x?.drink?em(Q,vt,_,pt,rt,tt):null;V(Pt===1?"rightGlove":"leftGlove",h,Q.x,Q.y,Q.z,1,1,1,lt?.x??pt,lt?.y??rt,lt?.z??tt,nt)}else q(Sn,Q.x,Q.y,Q.z,.05,.047,.065);t.id&&!it&&Qt&&j(Sn,Zi.point(fA.set(Pt*.208,.958,-.579)),Zi.point(ju.set(Pt*.208,.82,-.51)),.019)}let ct=-.14*M+.42*w.rise+.15*(x?.sip||0),It=Z+.081,Dt=et-.122,Rt=t.team%5===2?Oe:t.team%5===4?d:f;if(i.helmetTrim=Rt===ws[t.team][2]?f:ws[t.team][2],k){V("distantBall",h,K,It-.05,Dt+.031,.094,.122,.121,-.53),e.rear&&V("distantBall",1717326,K,It-.023,Dt-.063,.098,.034,.061,-.14),V("helmet",Rt,K,It-.018,Dt,1,1,1,-.11+ct,0,w.headRoll);return}let Kt=(Si(IA(ji(l+8)-A[P+3])*.62,-.39,.39)*(1-Math.abs(S))+1.3*S-.52*C*E+(t.id?.027*Math.sin(u*.47+t.id):gA*1.8))*(1-_);j(h,fA.set(w.sx,Z-.064,et+.02),ju.set(K,It-.03,Dt+.046),.067);let te=o?"shell":"helmet",re=t.id?o||x||e.rear&&Math.abs(l-pA)<10?"packHead":null:"head";re||(q(h,K,It-.035,Dt,.092,.103,.106,-.35),e.rear&&q(1717326,K,It-.023,Dt-.063,.098,.034,.061,-.14));let Ge=V(re??te,re?t.id?h:Oe:Rt,K,It-(t.id?.018:0),Dt,1,1,1,(t.id?-.11:-.09)+ct,Kt,w.headRoll);re&&i.addPart(te,Rt,Ge)}var pA=0,za=0,Qt=!1,gA=0,HI=async i=>{let t=await Io(i,Qt);return t.wrapS=t.wrapT=ke,t.colorSpace=de,t.anisotropy=Qt?1:4,t},ts,Tn=new Ee({specular:3420206,shininess:11,color:11775917,side:ie});Tn.onBeforeCompile=i=>{t0(i,ts.map),i.uniforms.pavementField=Mo,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",K0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",zl("map","vMapUv","diffuseColor.rgb"))};var ci=new we({vertexColors:!0,color:12241025,side:ie}),Mi=new we({vertexColors:!0,side:ie});function nf(i,t,e,n,s){let r=new Ft;for(let[a,c,A]of[["position",i,3],["uv",e,2],["color",s,3]])c&&r.setAttribute(a,new dt(c,A));r.setIndex(t),r.computeVertexNormals();let o=new Yt(r,n);return o.receiveShadow=n===Tn||n===ci||n===Mi,o}var Ha,dr,qI,$u,ef;function VI(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let c=0;c<i.length;c+=Qt?6:3){let A=t+i[c],l=e+i[c+1],u=((A*73856093^l*19349663)>>>0)%997/997,f=dr(A,l)-2.6,h=i[c+2],d=Math.floor(u*(h===0?4:2))+(h===2?2:0),g=u*73.63%1,p=11+g*10,m=p*((d<2?.235:.31)+.1*(u*149.73%1)),C=Me["leaf"+d].attributes.uv;for(let E of[u*3,u*3+1.571]){let x=m*Math.cos(E),_=m*Math.sin(E),y=s.length/3;for(let I=0;I<4;I++){let v=I%2?1:-1;s.push(A+x*v,f+(I<2?p:0),l+_*v),o.push(C.getX(g<.5?I^1:I),C.getY(I));let M=(I<2?.84:.23)*(.73+u*.27);a.push(.85*M,M,.88*M)}r.push(y,y+2,y+1,y+1,y+2,y+3)}}for(let c of n){let A=Me["leaf"+c.kind].attributes.uv;for(let l of[c.turn,c.turn+Math.PI/2]){let u=Math.cos(l)*c.width*.5,f=-Math.sin(l)*c.width*.5,h=s.length/3;for(let d=0;d<4;d++){let g=d%2?1:-1;s.push(c.x+u*g,c.y+(d<2?c.height:0),c.z+f*g),o.push(A.getX(c.flip<0?d^1:d),A.getY(d));let p=c.light*(d<2?1:.27);a.push(.98*p,1.06*p,.84*p)}r.push(h,h+2,h+1,h+1,h+2,h+3)}}return nf(s,r,o,Gt.grove,a)}async function RB(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),Zl("near"),_p()]),o=new DataView(n),a=new Map;for(let _=0;_<o.byteLength;){let y=o.getUint16(_+4,!0);y&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,y*3)),_+=6+y*3}let c=new Uint16Array(s),A=new Map,l=new Map;dr=Zp(c,A);let u=xp(r,dr);Ha=dg(c,A,Qt);let f=(await t)?.ground,h=Qt?2:1,d=48/h+1,g=Dg(d,Qt?4:2),p=(d-1)**2*6,m=Hh(d,g.array),C,E,x;return function(y,I){let v=Math.floor(y/192),M=Math.floor(I/192);if(!(C===v&&E===M)){C=v,E=M,x??=Ep(u,a,B=>{let S=VI([],0,0,B);return S.geometry.index.setUsage(qe),i.add(S),S}),x(v,M);for(let[B,S]of l)if(Math.abs(Math.floor(B/1e3)-v)>2||Math.abs(B%1e3-M)>2){l.delete(B),i.remove(S),S.geometry.dispose();for(let w of S.children)w.geometry.dispose()}for(let B=v-2;B<=v+2;B++)for(let S=M-2;S<=M+2;S++){let w=B*1e3+S,b=A.get(w);if(!b||l.has(w))continue;let D=new Float32Array(d*d*3),L=new Float32Array(d*d*2),U=new Uint8Array(d*d*3),N=0;for(let et=0;et<49;et+=h)for(let ot=0;ot<49;ot+=h){let k=B*192+ot*4,P=S*192+et*4;D[N*3]=k,D[N*3+1]=c[b+et*49+ot]/20,D[N*3+2]=P;let V=(f?.[b+et*49+ot]||0)/255;U[N*3]=255-180*V,U[N*3+1]=255-160*V,U[N*3+2]=255-121*V,L[N*2]=k/9,L[N*2+1]=P/9,N++}let H=new Ft;H.setAttribute("position",new zt(D,3)),H.setAttribute("uv",new zt(L,2)),H.setAttribute("color",new zt(U,3,!0)),H.setIndex(new zt(m.subarray(0,p),1)),H.computeVertexNormals(),X0(H.attributes.normal,B,S,d,dr),H.setIndex(new zt(m,1));let G=or(H,H.index,0,p),K=or(H,H.index,p,g.count),Z=new Yt(H,qI??ci);Z.receiveShadow=!Qt,Z.onBeforeRender=(et,ot,k)=>{Math.max(Math.abs(k.position.x-(B+.5)*192),Math.abs(k.position.z-(S+.5)*192))>(Qt?212:272)?K(e):G(e)},Z.renderOrder=-3,a.has(w)&&Z.add(VI(a.get(w),B*192,S*192,u.get(w))),i.add(Z),l.set(w,Z)}}}}async function DB(i,t,e){let[n,s,r,o,a,c,A]=await Promise.all([Io("france",Qt),Zl("relief"),Zl("terrain"),Fg(),Lg(),Qg(),Qt?null:yp(),t]),l=new Re(new Uint8Array(s),2048,1024,He);l.magFilter=Ae,l.minFilter=Le,l.generateMipmaps=!0,l.needsUpdate=!0,n.colorSpace=de,n.anisotropy=Qt?1:4;let u=Og(n,Qt),f=mg(n,Qt);Object.assign(u.uniforms,f.uniforms),u.valley=f,u.uniforms.cloudMap={value:Ng()},u.uniforms.cloudTime=Wn,u.uniforms.woodMap={value:c},u.uniforms.pastureMap={value:a},u.uniforms.cragMap={value:o},u.uniforms.reliefMap={value:l};let h=Qt?lA(n,u,null,Mi):null;Qt&&(qI=lA(n,u,ci,Mi),Gt.bank=lA(n,u,ci,Mi),Gt.bank.side=ie);let d=iA+nA+`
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
  `,g=ce.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of Qt?[]:[Mi,ci])I.onBeforeCompile=v=>{Object.assign(v.uniforms,u.uniforms,{mountainWeather:Ye}),v.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),v.uniforms.outcrop={value:Mi.map},v.uniforms.aerial={value:n},v.vertexShader=`varying vec2 photoUv; varying float altitude;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),v.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+v.fragmentShader.replace("#include <lights_fragment_begin>",g).replace("void main() {",d+tA+Vl+Kl+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let p=new Int16Array(r),m=new Ze({vertexColors:!0,map:n,side:ie});m.onBeforeCompile=I=>{Object.assign(I.uniforms,u.uniforms,{mountainWeather:Ye}),I.vertexShader=du(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:Mi.map},I.fragmentShader=I.fragmentShader.replace("void main() {",d+"void main() {").replace("#include <fog_fragment>",`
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
 `)};let{cols:C,step:E,elevation:x,tile:_}=Ap(p,Qt,Ga),y=k0(dB,E*28.06);for(let I=128;I<=896;I+=128)for(let v=384;v<=2176;v+=128){let{geometry:M,detailed:B}=_(v,I),S=new Yt(M,h??m),w=new zt(H0(x,C),1);if(B){let b=new zt(Rg(x,C)(Qt?28:12),1);z0(M.index.array,b.array,C,v/E,I/E,y);let D=O0(x,C,b.array,w.array);M.setAttribute("ridgeDelta",new zt(D,2)),A&&vp(M,A,v,I);let L=or(M,M.index),U=or(M,b),N=or(M,w),H=(v+64)*28.06,G=(I+64)*28.06;S.onBeforeRender=(K,Z,et)=>{let ot=Math.max(Math.abs(H-et.position.x),Math.abs(G-et.position.z));ot<(Qt?hu:fu)?L(e):ot<uu?U(e):N(e)}}else{M.setIndex(w);let b=or(M,w);S.onBeforeRender=()=>b(e)}S.renderOrder=2,i.add(S)}return u}function*QB(i,t,e,n){let s=Math.min(t+160,vs);if(!(!bs(t)&&!bs(s))){a0(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],c=[],A=[],l=[],u=o?8:4,f=Gt[["sponsor","fans","supporters"][r]],h=o&&u0(r-1,f,f.userData.cheerDepth,e,n);for(let g of[-1,1])for(let p=t||-16;p<s;p+=u)for(let m=0;m<=(o&&!Qt?1:0);m++){let C=p;if(C>=0&&!bs(C))continue;let E=Math.floor(C/u)+g*17+m*213,x=.5+.5*Math.sin(E*107.14),_=(2+p/8+m+(g>0?1:0))%2;if(o&&r!==1+_)continue;let y=IA(ji(C+u)-ji(C)),I=g*IA(ji(C+u+10)-ji(C-10))<-.38;if(m&&I||o&&(y*g<-.61||m&&(x<.37||Math.abs(y)>.32)))continue;let v=o?x>.5:g>0;if(o){h.add(C,g,m,v,I,E);continue}let M=-.05,B=1.08,S=new xt(Oe).multiplyScalar(.86+.14*x),w=(Math.floor(C/12)+3)%3;for(let b=0;b<=u;b++){let D=C+b;e(D);let L=a.length/3;ge.set((n(D)-.24)*g,0,0).applyMatrix4(oe.matrix);for(let U of[0,1]){a.push(ge.x,ge.y+M+U*B,ge.z);let N=v?1-b/u:b/u;c.push(N,(2-w+.007+.986*U)/3),l.push(S.r,S.g,S.b)}if(b){let U=L-2,N=L,H=L+1,G=L-1;g>0?A.push(U,H,N,U,G,H):A.push(U,N,H,U,H,G)}}}if(!o&&!a.length)continue;f.vertexColors=!0;let d=o?h.finish():nf(a,A,c,f,l);d&&(d.castShadow=!Qt,d.receiveShadow=!o,i.add(d))}}}function*FB(i){let t=new Ka("section"),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=g=>Jn[uA(g+1)+5]===1&&!bs(g)&&!hA(g)&&(g<512||g>=816),o=s<960?null:hg({at:Ga,direction:ji,shoulder:Va,urban:r,homes:PI.homes,ground:dr,shade:ts.verge});yield*wg(t,PI.homes[i],n,dr,Ga,Gt,Qt,o,s),yield t;let{frame:a,edge:c}=Qp(s,oe.matrix,tf,Va);bg(t,s,a,c,r,Gt.paving,ts.verge,o),Ig(t,s,a,c,Gt,Qt),yield t,yield*QB(t,s,a,c),yield t;let A=Wg();for(let g of[-1,1]){let p=!1;for(let m=s;m<Math.min(s+160,65e3);m+=4){let C=uA(m);if(bs(m)||Jn[C+5]===1&&!(m>=460&&m<904&&g===-1)||Jn[C+(g>0?3:1)]>=-17){p=!1;continue}for(let E=p?2:0;E<=4;E+=2)A.add(g,m+E,a(m+E),c(m+E),E!==0);p=!0}}A.finish(t);let l=L0(s,Qt),u=Kg(s,Qt,ts.verge);for(let g=s;g<Math.min(s+160,65e3);g+=2){(g-s)%16===0&&(yield t),u.mark();let p=uA(g);if(bs(g)||hA(g))continue;let m=a(g),C=c(g),E=Jn[p+5]===1&&(g<512||g>=816);for(let x of[-1,1]){let _=p+(x>0?2:0);if(o?.width(g,x)>1.76||E&&Jn[_]<2&&(Math.cos(g*.146+x)<-.08||(g+x*4)%26<6))continue;let y=!E&&g>910&&Jn[_]<2;y&&(ge.set(x*(C+6),0,0).applyMatrix4(m),y=lf(g,ge.x,ge.z)),!E&&g>910&&l.allow(g,x),u.add(m,g,x,C+(E?1.83:0),E?Math.max(2,Jn[_]):Jn[_],Jn[_+1]*.01,y?Ha:null,y&&m.elements[13]>1350?Cu:null)}}let f=pg();for(let g of[0,-1,1]){yield t;let p=[],m=[],C=[],E=[],x=[],_=g?[]:null,y=g?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],I=s||-32;for(let M=I;M<=Math.min(s+160,vs);M+=2){a(M);let B=c(M),S=g&&.47+.53*Si((M-770)/120,0,1),w=g&&.065*Math.cos(M/41),b=g&&hA(M);for(let D=0;D<y.length;D++){let L=g?(B+(y[D]-3.7)*S)*g:B*Math.sign(y[D]),U=p.length/3,N=Math.max(0,Math.abs(L)-B-.36),H=g?-.035+N*(w+.04*n())-N**2*.053:0;if(ge.set(L,H,0).applyMatrix4(oe.matrix),M>vs-8&&Up(ge,M,Ha(ge.x,ge.z)??ge.y),g&&D>=3){let G=Ha(ge.x,ge.z)??ge.y-1,K=(D-2)/3,Z=Si(G-.28-ge.y,-1.25,.18);ge.y+=Z*K*K,D===y.length-1&&f.add(ge,M===I,G,oe.matrix.elements)}if(b&&Math.hypot(ge.x-Xl.x,ge.z-Xl.z)<20&&(ge.y-=.36),p.push(ge.x,ge.y,ge.z),g?m.push(ge.x/9,ge.z/9):m.push(y[D]/5,M/5),!g)E.push(L,M),Kp(x,M,L);else{let G=ts.verge(M,L);_.push(1-.52*G,1-.46*G,1-.33*G)}if(D&&M>I){let G=U-y.length;C.push(G-1,U-1,U,G-1,U,G)}}}yield t,g&&u.groundRoots(g,Au(p,y.length,I),{pos:p,columns:y.length,begin:I,colors:_}),g&&(yield t,l.scatter(g,I,y.length,p,_),t.grassRows=l.rows,t.grassBounds=l.bounds);let v=nf(p,C,m,g?ef??ci:Tn,_);g||v.geometry.setAttribute("roadPlace",new dt(E,2)),g||v.geometry.setAttribute("chalkPlace",new dt(x,3)),g||(t.roadY=Au(v.geometry.attributes.position.array,2,I)),t.add(v)}yield t,u.finish(t,Gt.meadow),f.finish(t,Qt?Gt.bank:ci),yield t,oe.position.set(0,0,0),oe.rotation.set(0,0,0),oe.updateMatrix(),J0(s,Ha,Qt,(g,p,m,C,E,x,_,y,I,v)=>{Qt?t.shape("scan1",v,g,p,m,C,E,x,_,y,I):(t.scree??=[]).push([v,g,p,m,C,E,x,_,y,I])});let h=(...g)=>t.shape(...g);function d(g,p,m,C,E,x,_,y,I,v,M=0){Ji.set(m,C,E),Do.set(x,_,y),Xi.setFromEuler(WI.set(I,v,M,"XYZ"));let B=t.transform();q0(B)&&t.addPart(g,p,B)}for(let g=s;g<Math.min(s+160,vs);g+=4){(g-s)%32===0&&(yield t),a(g);let p=c(g),m=uA(g),C=Jn[m+5]===1&&(g<512||g>=816),E=bs(g);for(let _ of[-1,1]){let y=m+(_>0?2:0),I=Jn[y],v=Jn[y+1]*.01,M=_*(p-.24);if(E)h("box",Sn,M,.51,0,.08,1.04,.065);else if(C&&!hA(g)&&_===1&&g%36===0&&g>=960){let S=p+.78;h("box",3422784,S,2.79,0,.103,5.52,.103),h("box",2567217,S,.38,0,.196,.7,.196),h("box",3422784,S-.46,5.56,0,.071,1.11,.071,0,0,1.41),h("box",2370866,S-1.07,5.67,0,.59,.112,.27),h("box",15656124,S-1.07,5.605,0,.46,.034,.216)}else(!C||_===-1&&g>=460&&g<904)&&v<-.17?(h("box",8817032,_*(p+.265),.3,-.065,.099,.93,.128),g%12===0&&(h("box",2633010,_*(p+.113),.731,-.05,.095,.19,.035),h("box",_===1?16774621:14848322,_*(p+.113),.739,-.027,.062,.125,.015))):!C&&g%40===0&&v<.08&&(h("bar",Oe,M+_*.81,.43,0,.095,.94,.095),h("bar",12723476,M+_*.81,.75,0,.098,.15,.098));if(_===-1&&g>=510&&g<810){let S=.5+.5*Math.sin(g*.073);for(let w=0;w<2;w++){let b=2.9+S*1.6+.45*Math.cos(g*3+w);h("leaf"+(2+(g/4+w)%2),w?8683368:9804658,-p-1.65-.54*w,-.63+S*.75,-w*1.95,b,2.25+S*1.25,1,0,1.34+.48*Math.sin(g+w))}}let B=Xp(g,_,dr);if(B){let{x:S,y:w,z:b,kind:D,width:L,height:U,turn:N,flip:H,light:G,warmth:K}=B;if(oe.position.set(S,w,b),oe.rotation.set(0,0,0),oe.updateMatrix(),Me["crown"+D])ka.setRGB(G*(.78+.24*K),G,G*(.95-.23*K)),h("crown"+D,ka.getHex(),0,0,0,L,U,L,0,N+(H<0?Math.PI:0));else for(let Z of[N,N+Math.PI/2])ka.setRGB(G*(.78+.24*K),G,G*(.95-.23*K)),h("leaf"+D,ka.getHex(),0,U*.5,0,L*H,U,1,0,Z);a(g)}if(!C&&g>=910){if(v>.19&&!E&&I<2&&n()>.15){let S=Math.min(3.8,.6+v*5.4),w=Math.sin(g*.097+_)+.65*Math.sin(g*.253),b=Si(.48+.42*w+.32*(n()-.5),.1,1),D=Math.floor(n()*3),L=3.54+n()*.93,U=.83+n()*.82,N=1.31+n()*1.54,H=.52*(n()-.5),G=n()*.84-.42+(g%8?$i:0),K=-_*(.08+n()*.23);b>.21&&d("scan"+D,b>.65?14278886:12371379,_*(p+L),-.36,H*3.8,U*(.58+.42*b),Math.min(S*(.18+.67*b),U*1.17),N*(.46+.54*b),H,G,K)}if(!E&&n()<.46){let S=.18+n()*.64;d("scan"+Math.floor(n()*3),15000792,_*(p+S+.35+n()*1.2),-.14,n()*2,S,S*.78,S*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(g)){let _=g===64e3,y=_?13769778:CB,I=2*p+.4;for(let v of[-1,1]){let M=v*I/2;h("box",Sn,M,2.2,0,.56,4.5,.7),h("box",y,M,2.35,.36,.46,3,.04),h("banner",Oe,M,2.35,.395,2.86,.45,1,0,0,v*$i/2);for(let B=0;B<3;B++)h("box",Oe,M,.24+B*.19,.37,.48,.09,.025)}if(h("box",Sn,0,4.4,0,I+.58,1.42,.73),h("gate"+g,Oe,0,4.4,.38,I+.5,1.31,1),g===65e3){for(let v=0;v<36;v++){let M=(I+.5)/36;h("box",v%2?Oe:Sn,(v-17.5)*M,3.66,.33,M,.15,.1)}for(let v of[-1,1]){let M=v*I*.5;h("box",Sn,M,5.31,0,.42,.49,.39),h("ball",16468022,M,5.34,.2,.11,.11,.06)}}if(_)for(let v=0;v<10;v++)h("box",y,0,3.65-v*.088,0,1-.096*v,.093,.08);else h("box",Oe,0,.015,0,I-.55,.021,.48),h("box",Sn,0,.029,0,I-.55,.012,.06)}if(g%1e3===0&&(g>=1e3&&g<15e3||g>=29e3&&g<37e3||g>=49e3&&g<64e3)){let _=g<15e3?15e3:g<37e3?37e3:65e3,y=Ga(g),I=NI(Me,g,_,y,Ga(g+1e3)-y),v=p+.18;h("bar",12435385,v,1.13,0,.048,2.38,.048),h("box",Sn,v,2.31,0,.8,1.06,.085),h(I,Oe,v,2.31,.05,.765,1.02,1)}let x=(g<15e3?15e3:g<37e3?37e3:65e3)-g;if([5e3,3e3,1e3,500,300,200,100].includes(x)&&g!==64e3)for(let _ of[-1,1]){if(_===1&&x>=1e3)continue;let y=_*(p-.12);h("bar",Sn,y,1.23,0,.05,2.5,.05),h("box",Sn,y,2.55,0,1.05,.79,.1),h("sign"+x,Oe,y,2.55,.062,1,.75,1)}}if(s===0){for(let[g,p]of fB.entries()){CA(p.s+.93,p.x);let m=g===0?16763426:15197142;h("box",m,0,.012,0,.83,.006,.075);for(let C of[-1,1])h("box",m,.38*C,.012,.21,.07,.006,.42)}CA(10.8),h("box",Oe,0,.014,0,6.76,.006,.18)}return s===16e3&&Ag(t,oe,Tn,ef??ci,Qt),yield t,t.road=t.children.find(g=>g.material===Tn),t.renderOrder=-2,t.finish(),t.updateVisibility=Gg(t,s,Gt,Qt),t}async function wR(i="auto",t=0,e){Yp();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Qt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Qt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Qt,alpha:!Qt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let c=new Dl({canvas:n,context:a});c.setClearAlpha(1),document.body.prepend(c.domElement);let A=new Ni,l=new vn(58,1,.09,13400),u=new Ka("riders");u.shape=u.shape.bind(u),u.rod=u.rod.bind(u),u.ball=u.shape.bind(null,"ball"),u.renderOrder=-4,A.fog=new qo(15787735,18e-5);let f=Promise.all([HI("grass_path_2"),HI("rocky_terrain_02"),Io("sky",Qt)]).then(([z,nt,st])=>(ci.map=z,Mi.map=nt,st)),h=Um(A,Qt,t),d=new zn,g=new gi;d.renderOrder=0,A.add(d),A.add(new ca(13361151,16767930,1.49),u);let p=new Aa(16769981,3.52);p.position.set(...Eo),A.add(p),Qt&&(Me.ball=new cn(1,6,3),Me.bar=new an(1,1,1,5,1,!0),Me.wheel=new Kn(.317,.027,4,15).rotateY($i/2)),Qt||(c.shadowMap.enabled=!0,c.shadowMap.type=Js,p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.028,p.shadow.bias=-28e-5,A.add(p.target));let m=jp(),C=[RB(d,m,g),Hg(Me,Gt,Qt),DB(d,f,g),LI(c,Me,Tn,Qt),h.ready,m],E=0;e?.(E,C.length);let[x,,_,,,y]=await Promise.all(C.map(async z=>{let nt=await z;return e?.(++E,C.length),nt})),I=await f;I.wrapS=ke;let v=new Yt(new cn(11300,Qt?32:64,Qt?16:32),cg(I));if(v.renderOrder=5,d.add(v),ts=$p(y?.bits,c.capabilities.maxTextureSize),Qt){for(let z of[Gt.leaf0,Gt.wall,Gt.jersey,Gt.number])z.map.anisotropy=1;Tn.map.anisotropy=o?1:2,$u=Da(Tn.map,!0,!1,ts.map),ef=Da(ci.map,!1,Mi.map);for(let z of["arm","cuff","sleeve"]){let nt=Me[z];if(nt?.parameters.points){let st=nt.parameters.points,ut=st.length>4?st.filter((pt,rt)=>rt%2===0||rt===st.length-1):st;Me[z]=new fs(ut,z==="sleeve"?10:6)}}}let M=Me.arm.attributes.position,B=new Float32Array(M.count*3);for(let z=0;z<M.count;z++){let nt=M.getY(z)+.5,st=.66+.4*Math.sin(Math.PI*(.12+.88*nt));B.fill(st,z*3,z*3+3)}Me.arm.setAttribute("color",new zt(B,3)),Gt.arm=new we({vertexColors:!0}),FI(Me,Qt),Cm(Me,Gt,Qt,I,Ye),gp(Me,Gt),xm(Me,Gt,Qt,ws,Oa),_m(Me,Gt,Qt);let S=cm(Qt),w=[],b=new Uint8Array(176),D={},L=new Float64Array(4*b.length),U=new ii(new Rn,1.9),N=Pp(),H=Qt?4.35:9,G=ug(S.rivals,H),K=fg(),Z=new ne,et=B0(Qt,2*(S.rivals+1));cu(S.mesh,Ye),cu(et.mesh,Ye),A.add(S.mesh,et.mesh),u.spokes=Mp(Qt,2),A.add(u.spokes.mesh),bm(Me,Gt,Qt),fp(Gt,I,Ye),Tm(Me,Gt,Qt),Ug(Me,Gt,Qt),Qt||dp(Me);for(let z of[Gt.jersey,Gt.sleeve,Gt.bibPanel])y0(z,Ye);Qt&&(Me.distantBall=new cn(1,5,3),Me.distantWheel=new Kn(.317,.028,3,9).rotateY($i/2));for(let z of[Gt.fans,Gt.supporters,Gt.railfans])z&&(z.userData.cheerDepth=h0(z));Gt.grove=Gt.leaf0.clone(),Gt.grove.vertexColors=!0,g0(Gt.grove);let ot=Dm();w0(Tn,ci,Mi,Gt,I,!0,ot),y?.bits&&(u.lighting=e0(ts.map,Qt)),u.prepareRiderMaterial(S.mesh.material),u.prepareRiderMaterial(et.mesh.material);let k=Qt?og(Eo):null;k&&(k.receive($u),k.receive(Tn));let P=sg(Qt);P.receive(Tn);let V=D0(c,Qt),j=-1,q=new Map,it=kg(Qt,o);function gt(z){for(let nt of z.children)nt.isInstancedMesh?nt.dispose():nt.geometry.dispose()}u.roadSections=q,u.spray=T0(A);let ct=zg(FB,gt),It=N0(Qt);A.add(It.mesh);let Dt=pp(tf,Va,vs);A.add(Dt);let Rt;if(Gt.railfans){let z=f0(Gt.railfans,tf,Va);for(let nt=-16;nt<vs;nt+=8){if(nt>=0&&!bs(nt))continue;let st=IA(ji(nt+18)-ji(nt-10));for(let ut of[-1,1])ut*st>=-.38&&z.add(nt,ut)}Rt=z.finish(),Rt&&(Rt.castShadow=!Qt,A.add(Rt))}let Mt=Qt?null:new Ka("scree");Mt&&A.add(Mt),A.updateMatrixWorld(!0),A.matrixWorldAutoUpdate=!1;let Kt=-1,te=new Rn,re,Ge,Pt;function Qe(){re===innerWidth&&Ge===innerHeight&&Pt===devicePixelRatio||(re=innerWidth,Ge=innerHeight,Pt=devicePixelRatio,l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),c.setDrawingBufferSize(innerWidth,innerHeight,it.reset(innerWidth,innerHeight,devicePixelRatio)))}let ve=l.fov,Be,Y,Ce,Vt,jt,At,ee,vt;function Lt(){Be=Dp(),Y=null,Ce=Vt=jt=At=za=gA=0,ee=1,vt=ve,l.fov!==vt&&(l.fov=vt,l.updateProjectionMatrix())}Lt(),T.resetRide=Lt;let Q=matchMedia("(prefers-reduced-motion: reduce)");return T.sampleSnow=ot.update,T;function T(z,nt,st=!0,ut=z.bridgeId,pt=z.support(),rt=z.group){Qe(),ot.update(z,rt),z.weather===2&&ot.flush(c),vo.value=z.p.s,Bo.value=Q.matches?0:1,Ki.value=z.wind??0,Q.matches||(Wn.value+=Math.min(.1,nt));let tt=z.p,lt=pA=tt.s,St=Math.floor(lt/160),O=!!z.rear,at=O?-1:1;Math.abs(za)<.01&&(ee=tt.x<0?-1:1),za+=((O?ee:0)-za)*(1-Math.exp(-nt*11)),ts.update(St),u.lighting?.update(lt,z.weather);let{x:ht,z:mt}=UI(lt,D),Ct=KI(lt);x(ht,mt),z.countdown>2.4&&lt<20&&!z.weather&&!O||(_.update(ht,nt),_.valley.update(ht,mt,nt));let Bt=Kt!==St;if(Bt){Kt=St;for(let[X,J]of q)(X<St-1||X>St+2)&&(A.remove(J),q.delete(X),gt(J));for(let X=Math.max(St-1,0);X<=Math.min(St+2,406);X++)if(!q.has(X)){let J=ct.take(X);A.add(J),q.set(X,J)}ct.prepare(St+3<=406?St+3:-1)}if(Mt&&Bt){Mt.reset(),oe.position.set(0,0,0),oe.rotation.set(0,0,0),oe.updateMatrix();for(let X of q.values())if(X.scree)for(let J of X.scree)Mt.shape("scree",...J);Mt.finish(),Mt.visible=!!Mt.parts.scree?.count}Rt?.updateCrowd(lt),Dt.updateRange(lt);let Wt=Si(-(tt.crossSpeed||0)*.062,-.1,.1);gA+=(Wt-gA)*(1-Math.exp(-nt*8)),u.reset(),u.spokes.reset(z.time),u.spray.reset(z),S.reset(),et.reset();let ft=Math.tan(l.fov*$i/360)*l.aspect,ae=ji(lt+1.4),Ut=Math.sin(ae),yt=Math.cos(ae),le=ht+tt.x*yt,ze=mt-tt.x*Ut,dn=tt.id*4;Sa(L,dn,lt,tt.x,ht,mt);let Ya=L[dn+3],pr=YI(lt,tt.x,tt.v,tt.id),Wa=Math.atan(pr*tt.v*tt.v/9.81),es=Si(tt.v/(10+tt.v)*1.4,0,1);Ce+=(Si(Wa*.04,-.02,.02)-Ce)*(1-Math.exp(-nt*6));let Qo=Y===null?1:1-Math.exp(-nt*5);Vt+=((z.camera==="shoulder"?1:0)-Vt)*Qo,At+=((z.camera==="pack"?1:0)-At)*Qo,vt+=((l.aspect<1?70:54)+es*(l.aspect<1?7:12)+At*4-vt)*(1-Math.exp(-nt*4)),Math.abs(l.fov-vt)>.04&&(l.fov=vt,l.updateProjectionMatrix()),Y=Tp(Y,Ya,nt);let Un=Math.sin(Y),ns=Math.cos(Y);wa(oe,L,dn,lt,0,Ct);let Pn=l.aspect<1,is=(Pn?3.86:3.27)-Vt*(Pn?.89:.82)+At*1.25-es*(1-Vt-At)*(Pn?.3:.52),Ts=Vt>.01?im(tt,rt):0;jt+=(Ts-jt)*(1-Math.exp(-nt*(Ts>jt?9:3)));let gr=Vt*(1-.78*jt)*Math.min(Pn?.61:1.28,Math.max(0,Va(lt)-tt.x-.55)),qa=Math.atan2(gr,is)*(Pn?.8:.55),Rs=1.93-Vt*(.49-.24*jt)+At*.86;l.position.copy(oe.position).add(ge.set(Un*is+ns*gr,Rs-Ct*is-(.32-.09*Vt+.22*(1-Vt-At))*es+.004*(tt.drive??1)*Math.sin(tt.phase*2),ns*is-Un*gr)),l.rotation.set(Math.atan(Ct)-(l.aspect<1?.284:.156)+.069*es-At*.089-Vt*(Pn?-.023:.031)-Vt*jt*.065,Y+qa+Rp(Wa,tt.bank+(tt.windLean||0),is),Ce,"YXZ");let ss=Be(l,z,nt);if(O){let X=Pn?4.25:3.18,J=-ee*(Pn?.81:1.43);l.position.copy(oe.position).add(ge.set(-Un*X+ns*J,1.69+Ct*X,-ns*X-Un*J)),l.rotation.set(-Math.atan(Ct)-(Pn?.187:.132),Y+$i-Math.atan2(J,X)*.62,-Ce,"YXZ")}Qt||(p.target.position.copy(oe.position),p.position.copy(oe.position).add(ge.set(...Eo))),l.updateMatrixWorld(),g.setFromProjectionMatrix(Z.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),It.update(q,lt,O,g);let Ds=null;Qt||(p.updateMatrixWorld(),p.target.updateMatrixWorld(),p.shadow.updateMatrices(p),Ds=p.shadow.getFrustum());let _n=z.weather||0,xA=h(_n?901:lt,l,O||!!ss);for(let X of q.values())X.updateVisibility(lt,O,xA,g,Ds),Qt&&(Bt||_n!==j)&&(X.road.material=_n?Tn:$u);Mt?.visible&&Mt.parts.scree.selectRocks(g,Ds);let wi=yB(z,pt),mr=null;if(w.length=0,wi){let X=wi.helper;Sa(L,X.id*4,X.s,X.x),w.push(X),K.bike[X.id]=0,b[X.id]=1}for(let X=rt.length-1;X>=0;X--){let J=rt[O?rt.length-1-X:X],$=at*(J.s-lt);if(J!==wi?.helper&&$>=(O?-.25:ss?-10:-1.35)&&$<(O?155:170)&&J.s>=(O?-29:0)&&(!J.finish||J===tt)&&Z0(w,J,tt,at)){let _t=J.id*4;if(J!==tt){let{x:Nt,z:Et}=UI(J.s,D);if(!ss||$>12){let bt=Nt+J.x*yt-le,Ht=Et-J.x*Ut-ze,qt=4-at*(bt*Ut+Ht*yt);if(qt<-1||Math.abs(bt*yt-Ht*Ut)>2+qt*(ft+.16))continue}Sa(L,_t,J.s,J.x,Nt,Et)}if(U.center.fromArray(L,_t),U.center.y+=.8,b[J.id]=Ds?.intersectsSphere(U)?1:0,($>16||ss&&$<-1.35)&&!b[J.id]&&!g.intersectsSphere(U))continue;J!==tt&&$<H+.65&&K.project(J.id,U.center,Z,l.projectionMatrix),j0(w,J,tt,at,wi?.helper)}}let Fo=O?-ee:ss||(z.camera==="shoulder"?1:0),R=G(w,tt,wi?.helper,Fo,l.aspect,at,K);u.closeBike=N(w,tt,at,Fo,R,K),u.mirror=z.weather===1?P.batch:null,u.mirror?.reset(l),k&&k.batch.reset(le,L[dn+1],ze);for(let X of w){X.id===ut&&X!==wi?.helper&&(mr=X),u.inSun=b[X.id];let J=k&&Math.abs(X.s-lt)<16?k.batch:null;TB(u,X,z,S,et,wi,R[X.id],J,pr,L)}k&&k.render(c),u.mirror&&P.render(c,l),u.finish(),u.spokes.finish(),S.finish(),et.finish(),_n!==j&&(j=Ye.value=_n,p.color.set(_n?15267327:16769981),p.intensity=[3.52,1.48,1.96][_n],A.fog.density=[18e-5,.0016,.0032][_n],A.fog.color.set(_n?12372952:15787735),Tn.specular.set(_n?10001824:3420206),Tn.shininess=_n?52:11),u.spray.finish(),d.renderOrder=!O&&!_n&&lt<900?-7:0,v.position.copy(l.position),v.updateMatrixWorld(),S.mesh.updateMatrixWorld(),et.mesh.updateMatrixWorld();let W=st&&it.sample(nt);if(W&&c.setDrawingBufferSize(innerWidth,innerHeight,W),c.render(A,l),V(es,ss?l:null,Ut,yt,Ct),mr&&(wa(oe,L,mr.id*4,mr.s),te.copy(oe.position),te.y+=1.86,te.project(l),Math.abs(te.z)<1&&Math.abs(te.x)<.93&&Math.abs(te.y)<.85))return te}}export{wR as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
