import{at as qu,road as mr,length as Ju}from"./race.js";var cs=40,di=new Float32Array(Ju/cs*4);for(let i=0;i<di.length;i+=4){let t=i/4*(cs/5)*3,e=mr[t],n=e,s=mr[t+1],r=s;for(let o=t+3;o<=t+cs/5*3;o+=3)e=Math.min(e,mr[o]),n=Math.max(n,mr[o]),s=Math.min(s,mr[o+1]),r=Math.max(r,mr[o+1]);di[i]=e,di[i+1]=s,di[i+2]=n,di[i+3]=r}function Xu(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,l=Math.floor((a-320)/cs)*cs;for(let A=l;A<=a+320;A+=cs){let c=Math.max(0,Math.min(di.length-4,A/cs*4));if(t<di[c]-n||e<di[c+1]-n||t>di[c+2]+n||e>di[c+3]+n)continue;let u=Math.min(320,A-a+cs-s);for(let f=Math.max(-320,A-a);f<=u;f+=s){if(Math.abs(f)<r)continue;let h=i+f;if(o&&(h<0||h>Ju))continue;let d=t-qu(h,0),m=e-qu(h,1);if(d*d+m*m<n*n)return!1}}return!0}function Zu(i,t,e){return Xu(i,t,e,7,5,15,!1)}function ju(i,t,e){return Xu(i,t,e,11,10,20,!0)}function Lo(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function Ir(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),l=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let c=e,u=0;c<A;c+=a,u+=6){let f=1/0,h=1/0,d=1/0,m=-1/0,p=-1/0,g=-1/0,C=Math.min(A,c+a);for(let _=c;_<C;_++){let x=o[_],y=x*3,E=s[y],I=s[y+1],M=s[y+2];f=Math.min(f,E),m=Math.max(m,E),d=Math.min(d,M),g=Math.max(g,M);let v=r?r[x*2]/16:0,B=r?r[x*2+1]/16:0;h=Math.min(h,I+Math.min(0,v,B)),p=Math.max(p,I+Math.max(0,v,B))}l[u]=f,l[u+1]=h,l[u+2]=d,l[u+3]=m,l[u+4]=p,l[u+5]=g}return function({planes:u}){let f=0,h=l.length;for(;f<h&&Lo(l,f,u);)f+=6;for(;h>f+6&&Lo(l,h-6,u);)h-=6;let d=Math.min(n,f/6*a);i.setIndex(t),i.setDrawRange(e+d,Math.min(n,h/6*a)-d)}}var Pf=0,qA=1,Of=2;var Zs=1,Gf=2,jr=3,Dn=0,tn=1,re=2,js=0,$r=1,JA=2,XA=3,ZA=4,to=5;var $s=100,kf=101,zf=102,Hf=103,el=104,Vf=200,fa=201,Kf=202,Yf=203,da=204,pa=205,Wf=206,qf=207,Jf=208,Xf=209,Zf=210,jf=211,$f=212,td=213,ed=214,Ec=0,yc=1,Mc=2,Nr=3,vc=4,Bc=5,Sc=6,wc=7,ga=0,nd=1,id=2,Ei=0,jA=1,$A=2,th=3,eh=4,nh=5,ih=6,sh=7;var rh=300,yi=301,Cs=302,ma=303,Ia=304,Ve=1e3,oi=1001,bc=1002,Re=1003,eo=1004;var oh=1005;var he=1006,sd=1007;var Pe=1008;var ne=1009,ah=1010,ch=1011,Yi=1012,nl=1013,Ai=1014,Je=1015,en=1016,il=1017,sl=1018,tr=1020,no=35902,io=35899,lh=1021,er=1022,nn=1023,mi=1026,Mi=1027,qe=1028,rl=1029,An=1030,ol=1031;var al=1033,xs=33776,Wi=33777,Ca=33778,qi=33779,so=35840,cl=35841,_s=35842,nr=35843,ro=36196,ir=37492,sr=37496,oo=37488,ao=37489,rr=37490,co=37491,Ji=37808,ll=37809,Al=37810,hl=37811,Es=37812,ul=37813,fl=37814,dl=37815,pl=37816,gl=37817,ml=37818,Il=37819,Cl=37820,xl=37821,ys=36492,_l=36494,lo=36495,Ao=36283,ho=36284,or=36285,uo=36286;var Yo=2300,Tc=2301,xc=2302,PA=2303,OA=2400,GA=2401,kA=2402;var rd=3200,Ah=3201;var fo=0,od=1,Jn="",de="srgb",Vs="srgb-linear",Ur="linear",Se="srgb";var _c=7680;var ad=519,cd=512,ld=513,Ad=514,hh=515,hd=516,ud=517,uh=518,fh=519,dh=35044,ze=35048;var ph="300 es",Hn=2e3,Pr=2001;function vI(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var BI={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(BI.Float16Array=Float16Array);function SI(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=Or("canvas");return i.style.display="block",i}var $u={},Gr=null;function Wo(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function dd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=dd(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=dd(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vn(...i){let t=i.join(" ");t in $u||($u[t]=!0,Zt(...i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gd={[Ec]:Ec,[Mc]:Sc,[vc]:vc,[Nr]:Bc,[yc]:yc,[Sc]:Mc,[wc]:wc,[Bc]:Nr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,zo=Math.PI/180,kr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function gh(i,t){return(i%t+t)%t}function wI(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bI(i,t,e){return i!==t?(e-i)/(t-i):0}function Ho(i,t,e){return(1-e)*i+e*t}function TI(i,t,e,n){return Ho(i,t,1-Math.exp(-e*n))}function RI(i,t=1){return t-Math.abs(gh(i,t*2)-t)}function DI(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function QI(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function FI(i,t){return i+Math.floor(Math.random()*(t-i+1))}function LI(i,t){return i+Math.random()*(t-i)}function NI(i){return i*(.5-Math.random())}function UI(i){i!==void 0&&(tf=i);let t=tf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function PI(i){return i*zo}function OI(i){return i*kr}function GI(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kI(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zI(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),A=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),h=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*u,l*f,a*A);break;case"YZY":i.set(l*f,a*c,l*u,a*A);break;case"ZXZ":i.set(l*u,l*f,a*c,a*A);break;case"XZX":i.set(a*c,l*d,l*h,a*A);break;case"YXY":i.set(l*h,a*c,l*d,a*A);break;case"ZYZ":i.set(l*d,l*h,a*c,a*A);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function El(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=El(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ih(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=El(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var sn={DEG2RAD:zo,RAD2DEG:kr,generateUUID:Ms,clamp:fe,euclideanModulo:gh,mapLinear:wI,inverseLerp:bI,lerp:Ho,damp:TI,pingpong:RI,smoothstep:DI,smootherstep:QI,randInt:FI,randFloat:LI,randFloatSpread:NI,seededRandom:UI,degToRad:PI,radToDeg:OI,isPowerOfTwo:GI,ceilPowerOfTwo:kI,floorPowerOfTwo:xa,setQuaternionFromProperEuler:zI,normalize:Ih,denormalize:mh},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],A=n[s+1],c=n[s+2],u=n[s+3],f=r[o+0],h=r[o+1],d=r[o+2],m=r[o+3];if(u!==m||l!==f||A!==h||c!==d){let p=l*f+A*h+c*d+u*m;p<0&&(f=-f,h=-h,d=-d,m=-m,p=-p);let g=1-a;if(p<.9995){let C=Math.acos(p),_=Math.sin(C);g=Math.sin(g*C)/_,a=Math.sin(a*C)/_,l=l*g+f*a,A=A*g+h*a,c=c*g+d*a,u=u*g+m*a}else{l=l*g+f*a,A=A*g+h*a,c=c*g+d*a,u=u*g+m*a;let C=1/Math.sqrt(l*l+A*A+c*c+u*u);l*=C,A*=C,c*=C,u*=C}}t[e]=l,t[e+1]=A,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],A=n[s+2],c=n[s+3],u=r[o],f=r[o+1],h=r[o+2],d=r[o+3];return t[e]=a*d+c*u+l*h-A*f,t[e+1]=l*d+c*f+A*u-a*h,t[e+2]=A*d+c*h+a*f-l*u,t[e+3]=c*d-a*u-l*f-A*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,A=a(n/2),c=a(s/2),u=a(r/2),f=l(n/2),h=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*c*u+A*h*d,this._y=A*h*u-f*c*d,this._z=A*c*d+f*h*u,this._w=A*c*u-f*h*d;break;case"YXZ":this._x=f*c*u+A*h*d,this._y=A*h*u-f*c*d,this._z=A*c*d-f*h*u,this._w=A*c*u+f*h*d;break;case"ZXY":this._x=f*c*u-A*h*d,this._y=A*h*u+f*c*d,this._z=A*c*d+f*h*u,this._w=A*c*u-f*h*d;break;case"ZYX":this._x=f*c*u-A*h*d,this._y=A*h*u+f*c*d,this._z=A*c*d-f*h*u,this._w=A*c*u+f*h*d;break;case"YZX":this._x=f*c*u+A*h*d,this._y=A*h*u+f*c*d,this._z=A*c*d-f*h*u,this._w=A*c*u-f*h*d;break;case"XZY":this._x=f*c*u-A*h*d,this._y=A*h*u-f*c*d,this._z=A*c*d+f*h*u,this._w=A*c*u+f*h*d;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],A=e[2],c=e[6],u=e[10],f=n+a+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-A)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+A)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-A)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+A)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,A=e._z,c=e._w;return this._x=n*c+o*a+s*A-r*l,this._y=s*c+o*l+r*a-n*A,this._z=r*c+o*A+n*l-s*a,this._w=o*c-n*a-s*l-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let A=Math.acos(a),c=Math.sin(A);l=Math.sin(l*A)/c,e=Math.sin(e*A)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,A=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*A+o*u-a*c,this.y=n+l*c+a*A-r*u,this.z=s+l*u+r*c-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fA.copy(this).projectOnVector(t),this.sub(fA)}reflect(t){return this.sub(fA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fA=new F,ef=new Me,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A)}set(t,e,n,s,r,o,a,l,A){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],A=n[1],c=n[4],u=n[7],f=n[2],h=n[5],d=n[8],m=s[0],p=s[3],g=s[6],C=s[1],_=s[4],x=s[7],y=s[2],E=s[5],I=s[8];return r[0]=o*m+a*C+l*y,r[3]=o*p+a*_+l*E,r[6]=o*g+a*x+l*I,r[1]=A*m+c*C+u*y,r[4]=A*p+c*_+u*E,r[7]=A*g+c*x+u*I,r[2]=f*m+h*C+d*y,r[5]=f*p+h*_+d*E,r[8]=f*g+h*x+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8];return e*o*c-e*a*A-n*r*c+n*a*l+s*r*A-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],u=c*o-a*A,f=a*l-c*r,h=A*r-o*l,d=e*u+n*f+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(s*A-c*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(c*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=h*m,t[7]=(n*l-A*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),A=Math.sin(r);return this.set(n*l,n*A,-n*(l*o+A*a)+o+t,-s*A,s*l,-s*(-A*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dA.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dA.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dA=new ie,nf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function HI(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var Ie=HI();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Rc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Or("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},VI=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:VI++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pA(s[o].image)):r.push(pA(s[o]))}else r=pA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var KI=0,gA=new F,Ke=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=he,o=Pe,a=nn,l=ne,A=i.DEFAULT_ANISOTROPY,c=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KI++}),this.uuid=Ms(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gA).x}get height(){return this.source.getSize(gA).y}get depth(){return this.source.getSize(gA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ve:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ve:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=rh;Ke.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,A=l[0],c=l[4],u=l[8],f=l[1],h=l[5],d=l[9],m=l[2],p=l[6],g=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+p)<.1&&Math.abs(A+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(A+1)/2,x=(h+1)/2,y=(g+1)/2,E=(c+f)/4,I=(u+m)/4,M=(d+p)/4;return _>x&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=I/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=M/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=I/r,s=M/r),this.set(n,s,r,e),this}let C=Math.sqrt((p-d)*(p-d)+(u-m)*(u-m)+(f-c)*(f-c));return Math.abs(C)<.001&&(C=1),this.x=(p-d)/C,this.y=(u-m)/C,this.z=(f-c)/C,this.w=Math.acos((A+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:he,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:he,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,A,c,u,f,h,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A,c,u,f,h,d,m,p)}set(t,e,n,s,r,o,a,l,A,c,u,f,h,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=A,g[6]=c,g[10]=u,g[14]=f,g[3]=h,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),A=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,h=o*u,d=a*c,m=a*u;e[0]=l*c,e[4]=-l*u,e[8]=A,e[1]=h+d*A,e[5]=f-m*A,e[9]=-a*l,e[2]=m-f*A,e[6]=d+h*A,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,h=l*u,d=A*c,m=A*u;e[0]=f+m*a,e[4]=d*a-h,e[8]=o*A,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=h*a-d,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,h=l*u,d=A*c,m=A*u;e[0]=f-m*a,e[4]=-o*u,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*c,e[9]=m-f*a,e[2]=-o*A,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,h=o*u,d=a*c,m=a*u;e[0]=l*c,e[4]=d*A-h,e[8]=f*A+m,e[1]=l*u,e[5]=m*A+f,e[9]=h*A-d,e[2]=-A,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*A,d=a*l,m=a*A;e[0]=l*c,e[4]=m-f*u,e[8]=d*u+h,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-A*c,e[6]=h*u+d,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*l,h=o*A,d=a*l,m=a*A;e[0]=l*c,e[4]=-u,e[8]=A*c,e[1]=f*u+m,e[5]=o*c,e[9]=h*u-d,e[2]=d*u-h,e[6]=a*c,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(YI,t,WI)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ls.crossVectors(n,Nn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ls.crossVectors(n,Nn)),ls.normalize(),Ya.crossVectors(Nn,ls),s[0]=ls.x,s[4]=Ya.x,s[8]=Nn.x,s[1]=ls.y,s[5]=Ya.y,s[9]=Nn.y,s[2]=ls.z,s[6]=Ya.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],A=n[12],c=n[1],u=n[5],f=n[9],h=n[13],d=n[2],m=n[6],p=n[10],g=n[14],C=n[3],_=n[7],x=n[11],y=n[15],E=s[0],I=s[4],M=s[8],v=s[12],B=s[1],b=s[5],S=s[9],T=s[13],Q=s[2],L=s[6],O=s[10],P=s[14],W=s[3],U=s[7],k=s[11],J=s[15];return r[0]=o*E+a*B+l*Q+A*W,r[4]=o*I+a*b+l*L+A*U,r[8]=o*M+a*S+l*O+A*k,r[12]=o*v+a*T+l*P+A*J,r[1]=c*E+u*B+f*Q+h*W,r[5]=c*I+u*b+f*L+h*U,r[9]=c*M+u*S+f*O+h*k,r[13]=c*v+u*T+f*P+h*J,r[2]=d*E+m*B+p*Q+g*W,r[6]=d*I+m*b+p*L+g*U,r[10]=d*M+m*S+p*O+g*k,r[14]=d*v+m*T+p*P+g*J,r[3]=C*E+_*B+x*Q+y*W,r[7]=C*I+_*b+x*L+y*U,r[11]=C*M+_*S+x*O+y*k,r[15]=C*v+_*T+x*P+y*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],A=t[13],c=t[2],u=t[6],f=t[10],h=t[14],d=t[3],m=t[7],p=t[11],g=t[15],C=l*h-A*f,_=a*h-A*u,x=a*f-l*u,y=o*h-A*c,E=o*f-l*c,I=o*u-a*c;return e*(m*C-p*_+g*x)-n*(d*C-p*y+g*E)+s*(d*_-m*y+g*I)-r*(d*x-m*E+p*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],A=t[6],c=t[10];return e*(o*c-a*A)-n*(r*c-a*l)+s*(r*A-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],u=t[9],f=t[10],h=t[11],d=t[12],m=t[13],p=t[14],g=t[15],C=e*a-n*o,_=e*l-s*o,x=e*A-r*o,y=n*l-s*a,E=n*A-r*a,I=s*A-r*l,M=c*m-u*d,v=c*p-f*d,B=c*g-h*d,b=u*p-f*m,S=u*g-h*m,T=f*g-h*p,Q=C*T-_*S+x*b+y*B-E*v+I*M;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/Q;return t[0]=(a*T-l*S+A*b)*L,t[1]=(s*S-n*T-r*b)*L,t[2]=(m*I-p*E+g*y)*L,t[3]=(f*E-u*I-h*y)*L,t[4]=(l*B-o*T-A*v)*L,t[5]=(e*T-s*B+r*v)*L,t[6]=(p*x-d*I-g*_)*L,t[7]=(c*I-f*x+h*_)*L,t[8]=(o*S-a*B+A*M)*L,t[9]=(n*B-e*S-r*M)*L,t[10]=(d*E-m*x+g*C)*L,t[11]=(u*x-c*E-h*C)*L,t[12]=(a*v-o*b-l*M)*L,t[13]=(e*b-n*v+s*M)*L,t[14]=(m*_-d*y-p*C)*L,t[15]=(c*y-u*_+f*C)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,A=r*o,c=r*a;return this.set(A*o+n,A*a-s*l,A*l+s*a,0,A*a+s*l,c*a+n,c*l-s*o,0,A*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,A=r+r,c=o+o,u=a+a,f=r*A,h=r*c,d=r*u,m=o*c,p=o*u,g=a*u,C=l*A,_=l*c,x=l*u,y=n.x,E=n.y,I=n.z;return s[0]=(1-(m+g))*y,s[1]=(h+x)*y,s[2]=(d-_)*y,s[3]=0,s[4]=(h-x)*E,s[5]=(1-(f+g))*E,s[6]=(p+C)*E,s[7]=0,s[8]=(d+_)*I,s[9]=(p-C)*I,s[10]=(1-(f+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let A=1/o,c=1/a,u=1/l;return ei.elements[0]*=A,ei.elements[1]*=A,ei.elements[2]*=A,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let A=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,m;if(l)d=r/(o-r),m=o*r/(o-r);else if(a===Hn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Pr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=f,A[12]=0,A[1]=0,A[5]=u,A[9]=h,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let A=this.elements,c=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),d,m;if(l)d=1/(o-r),m=o/(o-r);else if(a===Hn)d=-2/(o-r),m=-(o+r)/(o-r);else if(a===Pr)d=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=0,A[12]=f,A[1]=0,A[5]=u,A[9]=0,A[13]=h,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new F,ei=new se,YI=new F(0,0,0),WI=new F(1,1,1),ls=new F,Ya=new F,Nn=new F,rf=new se,of=new Me,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],A=s[5],c=s[9],u=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,A),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,A)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qI=0,af=new F,_r=new Me,Qi=new se,Wa=new F,No=new F,JI=new F,XI=new Me,cf=new F(1,0,0),lf=new F(0,1,0),Af=new F(0,0,1),hf={type:"added"},ZI={type:"removed"},Er={type:"childadded",child:null},mA={type:"childremoved",child:null},IA=!0,CA=!0,dn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qI++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new fn,n=new Me,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ie}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=IA,this.matrixWorldAutoUpdate=CA,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(No,Wa,this.up):Qi.lookAt(Wa,No,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Qi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),Er.child=t,this.dispatchEvent(Er),Er.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ZI),mA.child=t,this.dispatchEvent(mA),mA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,JI),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,XI,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let A=0,c=l.length;A<c;A++){let u=l[A];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,A=this.material.length;l<A;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),A=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),A.length>0&&(n.textures=A),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let A in a){let c=a[A];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),IA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),IA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CA=t}};dn.DEFAULT_UP=new F(0,1,0);var Kn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jI={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(A,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let c=A.joints["index-finger-tip"],u=A.joints["thumb-tip"],f=c.position.distanceTo(u.position),h=.02,d=.005;A.inputState.pinching&&f>h+d?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&f<=h-d&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jI)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Os={h:0,s:0,l:0};function xA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=gh(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xA(o,r,t+1/3),this.g=xA(o,r,t),this.b=xA(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Ie.workingToColorSpace(Cn.copy(this),t),Math.round(fe(Cn.r*255,0,255))*65536+Math.round(fe(Cn.g*255,0,255))*256+Math.round(fe(Cn.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,A,c=(a+o)/2;if(a===o)l=0,A=0;else{let u=o-a;switch(A=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=A,t.l=c,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=de){Ie.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Os),ni.s===0&&(ni.h=Os.h),Os.s===0&&(Os.h=ni.h);let n=Ho(ni.h,Os.h,e),s=Ho(ni.s,Os.s,e),r=Ho(ni.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ct;Ct.NAMES=md;var Jo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gi=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new F,Fi=new F,_A=new F,Li=new F,yr=new F,Mr=new F,uf=new F,EA=new F,yA=new F,MA=new F,vA=new Fe,BA=new Fe,SA=new Fe,Xo=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Fi.subVectors(n,e),_A.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Fi),l=ii.dot(_A),A=Fi.dot(Fi),c=Fi.dot(_A),u=o*A-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(A*l-a*c)*f,d=(o*c-a*l)*f;return r.set(1-h-d,d,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return vA.setScalar(0),BA.setScalar(0),SA.setScalar(0),vA.fromBufferAttribute(t,e),BA.fromBufferAttribute(t,n),SA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vA,r.x),o.addScaledVector(BA,r.y),o.addScaledVector(SA,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Fi.subVectors(t,e),ii.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ii.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),Mr.subVectors(r,n),EA.subVectors(t,n);let l=yr.dot(EA),A=Mr.dot(EA);if(l<=0&&A<=0)return e.copy(n);yA.subVectors(t,s);let c=yr.dot(yA),u=Mr.dot(yA);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*A;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(yr,o);MA.subVectors(t,r);let h=yr.dot(MA),d=Mr.dot(MA);if(d>=0&&h<=d)return e.copy(r);let m=h*A-l*d;if(m<=0&&A>=0&&d<=0)return a=A/(A-d),e.copy(n).addScaledVector(Mr,a);let p=c*d-h*u;if(p<=0&&u-c>=0&&h-d>=0)return uf.subVectors(r,s),a=(u-c)/(u-c+(h-d)),e.copy(s).addScaledVector(uf,a);let g=1/(p+m+f);return o=m*g,a=f*g,e.copy(n).addScaledVector(yr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Uo),Ja.subVectors(this.max,Uo),vr.subVectors(t.a,Uo),Br.subVectors(t.b,Uo),Sr.subVectors(t.c,Uo),!wA($I,vr,Br,Sr,Ja)))return!1;As.subVectors(Br,vr),hs.subVectors(Sr,Br),Gs.subVectors(vr,Sr);let e=[0,-As.z,As.y,0,-hs.z,hs.y,0,-Gs.z,Gs.y,As.z,0,-As.x,hs.z,0,-hs.x,Gs.z,0,-Gs.x,-As.y,As.x,0,-hs.y,hs.x,0,-Gs.y,Gs.x,0];return wA(e,vr,Br,Sr,Ja)?(Xa.crossVectors(As,hs),e=[Xa.x,Xa.y,Xa.z],wA(e,vr,Br,Sr,Ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new F,new F,new F,new F,new F,new F,new F,new F],si=new F,qa=new Ci,vr=new F,Br=new F,Sr=new F,As=new F,hs=new F,Gs=new F,Uo=new F,Ja=new F,Xa=new F,ks=new F,$I=[1,0,0,0,1,0,0,0,1];function wA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),A=e.dot(ks),c=n.dot(ks);if(Math.max(-Math.max(l,A,c),Math.min(l,A,c))>a)return!1}return!0}var Ze=new F,Za=new bt,t1=0,Jt=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?El(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ih(t,this.array)}};var fs=class extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pt=class extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},e1=new Ci,Po=new F,bA=new F,ai=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(bA)),this.expandByPoint(Po.copy(t.center).sub(bA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n1=0,zn=new se,TA=new dn,wr=new F,Un=new Ci,Oo=new Ci,pi=new F,ja=new F,$a=new F,Ft=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vI(t)?Kr:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return TA.lookAt(t),TA.updateMatrix(),this.applyMatrix4(TA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Un.min),$a.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(ja.addVectors(Un.min,Oo.min),$a.addVectors(Un.max,Oo.max),Un.expandByPoint(ja),Un.expandByPoint($a)):(Un.expandByPoint(Oo.min),Un.expandByPoint(Oo.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let A=0,c=a.count;A<c;A++)pi.fromBufferAttribute(a,A),l&&(wr.fromBufferAttribute(t,A),pi.add(wr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],A=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new F,l[v]=new F;let c=new F,u=new F,f=new F,h=new bt,d=new bt,m=new bt,p=new F,g=new F;function C(v,B,b){A[v]=A[B]=A[b]=1,c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,b),h.fromBufferAttribute(r,v),d.fromBufferAttribute(r,B),m.fromBufferAttribute(r,b),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let S=1/(d.x*m.y-m.x*d.y);isFinite(S)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(S),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(S),a[v].add(p),a[B].add(p),a[b].add(p),l[v].add(g),l[B].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let v=0,B=_.length;v<B;++v){let b=_[v],S=b.start,T=b.count;for(let Q=S,L=Math.min(t.count,S+T);Q<L;Q+=3)C(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new F,y=new F,E=new F,I=new F;function M(v){E.fromBufferAttribute(s,v),I.copy(E);let B=a[v];x.copy(B),x.sub(E.multiplyScalar(E.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(I.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(I,x).normalize()),y.crossVectors(I,B);let S=y.dot(l[v])<0?-1:1;o.setXYZW(v,x.x,x.y,x.z,S)}for(let v=0,B=n.count;v<B;++v)A[v]&&M(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,A=new F,c=new F,u=new F;if(t)for(let f=0,h=t.count;f<h;f+=3){let d=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,m),A.fromBufferAttribute(n,p),a.add(c),l.add(c),A.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,A.x,A.y,A.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let A=a.array,c=a.itemSize,u=a.normalized,f=new A.constructor(l.length*c),h=0,d=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?h=l[m]*a.data.stride+a.offset:h=l[m]*c;for(let g=0;g<c;g++)f[d++]=A[h++]}return new Jt(f,c,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],A=t(l,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let l=[],A=r[a];for(let c=0,u=A.length;c<u;c++){let f=A[c],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let A in l)l[A]!==void 0&&(t[A]=l[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let A=n[l];t.data.attributes[l]=A.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let A=this.morphAttributes[l],c=[];for(let u=0,f=A.length;u<f;u++){let h=A[u];c.push(h.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let c=s[A];this.setAttribute(A,c.clone(e))}let r=t.morphAttributes;for(let A in r){let c=[],u=r[A];for(let f=0,h=u.length;f<h;f++)c.push(u[f].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,c=o.length;A<c;A++){let u=o[A];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new F,xn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?El(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ih(t,this.data.array)}},RA=new F,i1=new F,s1=new ie,ri=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=RA.subVectors(n,e).cross(i1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(RA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s1.getNormalMatrix(t),s=this.coplanarPoint(RA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r1=0,ci=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=$r,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new F,DA=new F,tc=new F,ec=new F,Yr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){DA.copy(t).add(e).multiplyScalar(.5),tc.copy(e).sub(t).normalize(),ec.copy(this.origin).sub(DA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(tc),a=ec.dot(this.direction),l=-ec.dot(tc),A=ec.lengthSq(),c=Math.abs(1-o*o),u,f,h,d;if(c>0)if(u=o*l-a,f=o*a-l,d=r*c,u>=0)if(f>=-d)if(f<=d){let m=1/c;u*=m,f*=m,h=u*(u+o*f+2*a)+f*(o*u+f+2*l)+A}else f=r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*l)+A;else f=-r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*l)+A;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),h=-u*u+f*(f+2*l)+A):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+A):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),h=-u*u+f*(f+2*l)+A);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),h=-u*u+f*(f+2*l)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(DA).addScaledVector(tc,f),h}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,A=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return A>=0?(n=(t.min.x-f.x)*A,s=(t.max.x-f.x)*A):(n=(t.max.x-f.x)*A,s=(t.min.x-f.x)*A),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,A=a.y,c=a.z,u=t.x-o.x,f=t.y-o.y,h=t.z-o.z,d=e.x-o.x,m=e.y-o.y,p=e.z-o.z,g=n.x-o.x,C=n.y-o.y,_=n.z-o.z,x=Math.abs(l),y=Math.abs(A),E=Math.abs(c),I,M,v,B,b,S,T,Q,L,O,P,W;if(x>=y&&x>=E?(v=l,S=u,L=d,W=g,l>=0?(I=A,M=c,B=f,b=h,T=m,Q=p,O=C,P=_):(I=c,M=A,B=h,b=f,T=p,Q=m,O=_,P=C)):y>=E?(v=A,S=f,L=m,W=C,A>=0?(I=c,M=l,B=h,b=u,T=p,Q=d,O=_,P=g):(I=l,M=c,B=u,b=h,T=d,Q=p,O=g,P=_)):(v=c,S=h,L=p,W=_,c>=0?(I=l,M=A,B=u,b=f,T=d,Q=m,O=g,P=C):(I=A,M=l,B=f,b=u,T=m,Q=d,O=C,P=g)),v===0)return null;let U=I/v,k=M/v,J=1/v,Z=B-U*S,tt=b-k*S,H=T-U*L,N=Q-k*L,K=O-U*W,X=P-k*W,z=K*N-X*H,st=Z*X-tt*K,ht=H*tt-N*Z;if(s){if(z<0||st<0||ht<0)return null}else if((z<0||st<0||ht<0)&&(z>0||st>0||ht>0))return null;let at=z+st+ht;if(at===0)return null;let mt=J*(z*S+st*L+ht*W);return(at>0?mt<0:mt>0)?null:this.at(mt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new se,zs=new Yr,nc=new ai,pf=new F,ic=new F,sc=new F,rc=new F,gf=new F,mf=new F,If=new F,oc=new bt,ac=new bt,cc=new bt,QA=new Fe,lc=new Fe,Cf=new F,Ac=new F,jt=class extends dn{constructor(t=new Ft,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){lc.setScalar(0);for(let A=0,c=o.length;A<c;A++){let u=l[A];u!==0&&(QA.fromBufferAttribute(o[A],e),a?lc.addScaledVector(QA,u):lc.addScaledVector(QA.sub(n),u))}n.add(lc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(nc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(nc,pf)===null||zs.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),zs.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,A=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),_=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,y=_;x<y;x+=3){let E=a.getX(x),I=a.getX(x+1),M=a.getX(x+2);s=hc(this,g,t,n,A,c,u,E,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(a.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);s=hc(this,o,t,n,A,c,u,C,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let p=f[d],g=o[p.materialIndex],C=Math.max(p.start,h.start),_=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=C,y=_;x<y;x+=3){let E=x,I=x+1,M=x+2;s=hc(this,g,t,n,A,c,u,E,I,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let p=d,g=m;p<g;p+=3){let C=p,_=p+1,x=p+2;s=hc(this,o,t,n,A,c,u,C,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function o1(i,t,e,n,s,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Dn,a),l===null)return null;Ac.copy(a),Ac.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(Ac);return A<e.near||A>e.far?null:{distance:A,point:Ac.clone(),object:i}}function hc(i,t,e,n,s,r,o,a,l,A){i.getVertexAttribute("position",a,ic),i.getVertexAttribute("position",l,sc),i.getVertexAttribute("position",A,rc);let c=o1(i,t,e,n,ic,sc,rc,Cf);if(c){let u=new F;Xo.getBarycoord(Cf,ic,sc,rc,u),s&&(i.getVertexAttribute("uv",a,oc),i.getVertexAttribute("uv",l,ac),i.getVertexAttribute("uv",A,cc),c.uv=new bt().addScaledVector(oc,u.x).addScaledVector(ac,u.y).addScaledVector(cc,u.z)),r&&(i.getVertexAttribute("uv1",a,oc),i.getVertexAttribute("uv1",l,ac),i.getVertexAttribute("uv1",A,cc),c.uv1=new bt().addScaledVector(oc,u.x).addScaledVector(ac,u.y).addScaledVector(cc,u.z)),o&&(i.getVertexAttribute("normal",a,gf),i.getVertexAttribute("normal",l,mf),i.getVertexAttribute("normal",A,If),c.normal=new F().addScaledVector(gf,u.x).addScaledVector(mf,u.y).addScaledVector(If,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:A,normal:new F,materialIndex:0};Xo.getNormal(ic,sc,rc,f.normal),c.face=f,c.barycoord=u}return c}var Ue=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,A=Re,c=Re,u,f){super(null,o,a,l,A,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends Jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new se,xf=new se,uc=[],_f=new Ci,a1=new se,Go=new jt,ko=new ai,Ws=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),_f.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),ko.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),xf.multiplyMatrices(n,br),Go.matrixWorld=xf,Go.raycast(t,uc);for(let o=0,a=uc.length;o<a;o++){let l=uc[o];l.instanceId=r,l.object=this,e.push(l)}uc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ue(new Float32Array(s*this.count),s,this.count,qe,Je));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new ai,c1=new bt(.5,.5),fc=new F,xi=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],A=r[3],c=r[4],u=r[5],f=r[6],h=r[7],d=r[8],m=r[9],p=r[10],g=r[11],C=r[12],_=r[13],x=r[14],y=r[15];if(s[0].setComponents(A-o,h-c,g-d,y-C).normalize(),s[1].setComponents(A+o,h+c,g+d,y+C).normalize(),s[2].setComponents(A+a,h+u,g+m,y+_).normalize(),s[3].setComponents(A-a,h-u,g-m,y-_).normalize(),n)s[4].setComponents(l,f,p,x).normalize(),s[5].setComponents(A-l,h-f,g-p,y-x).normalize();else if(s[4].setComponents(A-l,h-f,g-p,y-x).normalize(),e===Hn)s[5].setComponents(A+l,h+f,g+p,y+x).normalize();else if(e===Pr)s[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=c1.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fc.x=s.normal.x>0?t.max.x:t.min.x,fc.y=s.normal.y>0?t.max.y:t.min.y,fc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new se,Qc=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yf=new se,zA=new Yr,dc=new ai,pc=new F,Zo=class extends dn{constructor(t=new Ft,e=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;yf.copy(s).invert(),zA.copy(t.ray).applyMatrix4(yf);let a=r/s.getMaxScaleOnAxis(),l=a*a,A=n.index,u=n.attributes.position;if(A!==null){let f=Math.max(0,o.start),h=Math.min(A.count,o.start+o.count);for(let d=f,m=h;d<m;d++){let p=A.getX(d);pc.fromBufferAttribute(u,p),Mf(pc,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let d=f,m=h;d<m;d++)pc.fromBufferAttribute(u,d),Mf(pc,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mf(i,t,e,n,s,r,o){let a=zA.distanceSqToPoint(i);if(a<e){let l=new F;zA.closestPointToPoint(i,l),l.applyMatrix4(n);let A=s.ray.origin.distanceTo(l);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jo=class extends Ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Re,this.minFilter=Re,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this}},ds=class extends Ke{constructor(t=[],e,n,s,r,o,a,l,A,c,u,f){super(null,o,a,l,A,c,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},$o=class extends ds{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=oi,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qr=class extends ds{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,yi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ta=class extends Ke{constructor(t=[],e=yi,n,s,r,o,a,l,A,c){super(t,e,n,s,r,o,a,l,A,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pn=class extends Ke{constructor(t,e,n,s,r,o,a,l,A){super(t,e,n,s,r,o,a,l,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Ke{constructor(t,e,n=Ai,s,r,o,a=Re,l=Re,A,c=mi,u=1){if(c!==mi&&c!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,c,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends ki{constructor(t,e=Ai,n=yi,s,r,o=Re,a=Re,l,A=mi){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,A),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class i extends Ft{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],A=[],c=[],u=[],f=0,h=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(A,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2));function d(m,p,g,C,_,x,y,E,I,M,v){let B=x/I,b=y/M,S=x/2,T=y/2,Q=E/2,L=I+1,O=M+1,P=0,W=0,U=new F;for(let k=0;k<O;k++){let J=k*b-T;for(let Z=0;Z<L;Z++){let tt=Z*B-S;U[m]=tt*C,U[p]=J*_,U[g]=Q,A.push(U.x,U.y,U.z),U[m]=0,U[p]=0,U[g]=E>0?1:-1,c.push(U.x,U.y,U.z),u.push(Z/I),u.push(1-k/M),P+=1}}for(let k=0;k<M;k++)for(let J=0;J<I;J++){let Z=f+J+L*k,tt=f+J+L*(k+1),H=f+(J+1)+L*(k+1),N=f+(J+1)+L*k;l.push(Z,tt,N),l.push(tt,H,N),W+=6}a.addGroup(h,W,v),h+=W,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ia=class i extends Ft{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],A=new F,c=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let h=n+u/e*s;A.x=t*Math.cos(h),A.y=t*Math.sin(h),o.push(A.x,A.y,A.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class i extends Ft{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let A=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],h=[],d=0,m=[],p=n/2,g=0;C(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function C(){let x=new F,y=new F,E=0,I=(e-t)/n;for(let M=0;M<=r;M++){let v=[],B=M/r,b=B*(e-t)+t;for(let S=0;S<=s;S++){let T=S/s,Q=T*l+a,L=Math.sin(Q),O=Math.cos(Q);y.x=b*L,y.y=-B*n+p,y.z=b*O,u.push(y.x,y.y,y.z),x.set(L,I,O).normalize(),f.push(x.x,x.y,x.z),h.push(T,1-B),v.push(d++)}m.push(v)}for(let M=0;M<s;M++)for(let v=0;v<r;v++){let B=m[v][M],b=m[v+1][M],S=m[v+1][M+1],T=m[v][M+1];(t>0||v!==0)&&(c.push(B,b,T),E+=3),(e>0||v!==r-1)&&(c.push(b,S,T),E+=3)}A.addGroup(g,E,0),g+=E}function _(x){let y=d,E=new bt,I=new F,M=0,v=x===!0?t:e,B=x===!0?1:-1;for(let S=1;S<=s;S++)u.push(0,p*B,0),f.push(0,B,0),h.push(.5,.5),d++;let b=d;for(let S=0;S<=s;S++){let Q=S/s*l+a,L=Math.cos(Q),O=Math.sin(Q);I.x=v*O,I.y=p*B,I.z=v*L,u.push(I.x,I.y,I.z),f.push(0,B,0),E.x=L*.5+.5,E.y=O*.5*B+.5,h.push(E.x,E.y),d++}for(let S=0;S<s;S++){let T=y+S,Q=b+S;x===!0?c.push(Q,Q+1,T):c.push(Q+1,Q,T),M+=3}A.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,A;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],f=n[s+1]-c,h=(o-c)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new se;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let A=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=A&&(A=c,n.set(1,0,0)),u<=A&&(A=u,n.set(0,1,0)),f<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(fe(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,d))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(fe(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],h*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,h=A-this.aY;l=f*c-h*u+this.aX,A=f*u+h*c+this.aY}return n.set(l,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends ra{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,A){s(o,a,A*(a-r),A*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,A,c,u){let f=(o-r)/A-(a-r)/(A+c)+(a-o)/c,h=(a-o)/c-(l-o)/(c+u)+(l-a)/u;f*=c,h*=c,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vf=new F,Bf=new F,FA=new Ch,LA=new Ch,NA=new Ch,Wn=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let A,c;this.closed||a>0?A=s[(a-1)%r]:(Bf.subVectors(s[0],s[1]).add(s[0]),A=Bf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(vf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(A.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(c),h);m<1e-4&&(m=1),d<1e-4&&(d=m),p<1e-4&&(p=m),FA.initNonuniformCatmullRom(A.x,u.x,f.x,c.x,d,m,p),LA.initNonuniformCatmullRom(A.y,u.y,f.y,c.y,d,m,p),NA.initNonuniformCatmullRom(A.z,u.z,f.z,c.z,d,m,p)}else this.curveType==="catmullrom"&&(FA.initCatmullRom(A.x,u.x,f.x,c.x,this.tension),LA.initCatmullRom(A.y,u.y,f.y,c.y,this.tension),NA.initCatmullRom(A.z,u.z,f.z,c.z,this.tension));return n.set(FA.calc(l),LA.calc(l),NA.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function l1(i,t){let e=1-i;return e*e*t}function A1(i,t){return 2*(1-i)*i*t}function h1(i,t){return i*i*t}function Vo(i,t,e,n){return l1(i,t)+A1(i,e)+h1(i,n)}function u1(i,t){let e=1-i;return e*e*e*t}function f1(i,t){let e=1-i;return 3*e*e*i*t}function d1(i,t){return 3*(1-i)*i*i*t}function p1(i,t){return i*i*i*t}function Ko(i,t,e,n,s){return u1(i,t)+f1(i,e)+d1(i,n)+p1(i,s)}var Lc=class extends Yn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nc=class extends Yn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y),Ko(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends Yn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends Yn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends Yn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,s.x,r.x,o.x),Vo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Yn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,s.x,r.x,o.x),Vo(t,s.y,r.y,o.y),Vo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],A=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sf(a,l.x,A.x,c.x,u.x),Sf(a,l.y,A.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},g1=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Wn,CubicBezierCurve:Lc,CubicBezierCurve3:Nc,EllipseCurve:ra,LineCurve:Uc,LineCurve3:Pc,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:oa,SplineCurve:Gc});var ps=class i extends Ft{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],A=[],c=1/e,u=new F,f=new bt,h=new F,d=new F,m=new F,p=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,m.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-p,h.z=g*0,d.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),l.push(h.x,h.y,h.z),m.copy(d)}for(let C=0;C<=e;C++){let _=n+C*c*s,x=Math.sin(_),y=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*y,o.push(u.x,u.y,u.z),f.x=C/e,f.y=E/(t.length-1),a.push(f.x,f.y);let I=l[3*E+0]*x,M=l[3*E+1],v=l[3*E+0]*y;A.push(I,M,v)}}for(let C=0;C<e;C++)for(let _=0;_<t.length-1;_++){let x=_+C*t.length,y=x,E=x+t.length,I=x+t.length+1,M=x+1;r.push(y,E,M),r.push(I,M,E)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _n=class i extends Ft{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),A=a+1,c=l+1,u=t/a,f=e/l,h=[],d=[],m=[],p=[];for(let g=0;g<c;g++){let C=g*f-o;for(let _=0;_<A;_++){let x=_*u-r;d.push(x,-C,0),m.push(0,0,1),p.push(_/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<a;C++){let _=C+A*g,x=C+A*(g+1),y=C+1+A*(g+1),E=C+1+A*g;h.push(_,x,E),h.push(x,y,E)}this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_i=class i extends Ft{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],A=[],c=[],u=t,f=(e-t)/s,h=new F,d=new bt;for(let m=0;m<=s;m++){for(let p=0;p<=n;p++){let g=r+p/n*o;h.x=u*Math.cos(g),h.y=u*Math.sin(g),l.push(h.x,h.y,h.z),A.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,c.push(d.x,d.y)}u+=f}for(let m=0;m<s;m++){let p=m*(n+1);for(let g=0;g<n;g++){let C=g+p,_=C,x=C+n+1,y=C+n+2,E=C+1;a.push(_,x,E),a.push(x,y,E)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(A,3)),this.setAttribute("uv",new pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ln=class i extends Ft{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),A=0,c=[],u=new F,f=new F,h=[],d=[],m=[],p=[];for(let g=0;g<=n;g++){let C=[],_=g/n,x=o+_*a,y=t*Math.cos(x),E=Math.sqrt(t*t-y*y),I=0;g===0&&o===0?I=.5/e:g===n&&l===Math.PI&&(I=-.5/e);for(let M=0;M<=e;M++){let v=M/e,B=s+v*r;u.x=-E*Math.cos(B),u.y=y,u.z=E*Math.sin(B),d.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(v+I,1-_),C.push(A++)}c.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let _=c[g][C+1],x=c[g][C],y=c[g+1][C],E=c[g+1][C+1];(g!==0||o>0)&&h.push(_,x,E),(g!==n-1||l<Math.PI)&&h.push(x,y,E)}this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qn=class i extends Ft{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],A=[],c=[],u=[],f=new F,h=new F,d=new F;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let g=0;g<=s;g++){let C=g/s*r;h.x=(t+e*Math.cos(p))*Math.cos(C),h.y=(t+e*Math.cos(p))*Math.sin(C),h.z=e*Math.sin(p),A.push(h.x,h.y,h.z),f.x=t*Math.cos(C),f.y=t*Math.sin(C),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(g/s),u.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let g=(s+1)*m+p-1,C=(s+1)*(m-1)+p-1,_=(s+1)*(m-1)+p,x=(s+1)*m+p;l.push(g,C,x),l.push(C,_,x)}this.setIndex(l),this.setAttribute("position",new pt(A,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var li=class i extends Ft{constructor(t=new oa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,A=new bt,c=new F,u=[],f=[],h=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function m(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),C(),g()}function p(_){c=t.getPointAt(_/e,c);let x=o.normals[_],y=o.binormals[_];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,M=Math.sin(I),v=-Math.cos(I);l.x=v*x.x+M*y.x,l.y=v*x.y+M*y.y,l.z=v*x.z+M*y.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let y=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),I=(s+1)*_+x,M=(s+1)*(_-1)+x;d.push(y,E,M),d.push(E,I,M)}}function C(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)A.x=_/e,A.y=x/s,h.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new g1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Id={clone:ar,merge:En},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=m1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qs=class extends Jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},we=class extends ci{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xr=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:OA,endingEnd:OA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case GA:r=t,a=2*e-n;break;case kA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case GA:o=t,l=2*n-e;break;case kA:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let A=(n-e)*.5,c=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-f*p+2*f*m-f*d,C=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*d+1,_=(-1-h)*p+(1.5+h)*m+.5*d,x=h*p-h*m;for(let y=0;y!==a;++y)r[y]=g*o[c+y]+C*o[A+y]+_*o[l+y]+x*o[u+y];return r}},Vc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[A+f]*u+o[l+f]*c;return r}},Kc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yc=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==a;++p)r[p]=o[A+p]*m+o[l+p]*d;return r}let f=a*2,h=t-1;for(let d=0;d!==a;++d){let m=o[A+d],p=o[l+d],g=h*f+d*2,C=u[g],_=u[g+1],x=t*f+d*2,y=c[x],E=c[x+1],I=_1(n,e,C,y,s);r[d]=Cd(I,m,_,E,p)}return r}};function Cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function x1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Cd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=x1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gc(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break;case PA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return PA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gc(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gc(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&SI(s))for(let a=0,l=s.length;a!==l;++a){let A=s[a];if(isNaN(A)){$t("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,A=t[a],c=t[a+1];if(A!==c&&(a!==1||A!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,h=u+n;for(let d=0;d!==n;++d){let m=e[u+d];if(m!==e[f+d]||m!==e[h+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,A=0;A!==n;++A)e[l+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Tc;var ms=class extends Pn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Yo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Wc.prototype.ValueTypeName="color";var qc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};qc.prototype.ValueTypeName="number";var Jc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),A=t*a;for(let c=A+a;A!==c;A+=4)Me.slerpFlat(r,0,o,A-a,o,A,l);return r}},aa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Pn{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Yo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Xc.prototype.ValueTypeName="vector";var Lr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return A.push(c,u),this},this.removeHandler=function(c){let u=A.indexOf(c);return u!==-1&&A.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=A.length;u<f;u+=2){let h=A[u],d=A[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new Zc,zi=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},HA=class extends Error{constructor(t,e){super(t),this.response=e}},Js=class extends zi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Lr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Pi[t]!==void 0){Pi[t].push({onLoad:e,onProgress:n,onError:s});return}Pi[t]=[],Pi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&Zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let c=Pi[t],u=A.body.getReader(),f=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),h=f?parseInt(f):0,d=h!==0,m=0,p=new ReadableStream({start(g){C();function C(){u.read().then(({done:_,value:x})=>{if(_)g.close();else{m+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:h});for(let E=0,I=c.length;E<I;E++){let M=c[E];M.onProgress&&M.onProgress(y)}g.enqueue(x),C()}},_=>{g.error(_)})}}});return new Response(p)}else throw new HA(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(l){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return A.json();default:if(a==="")return A.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return A.arrayBuffer().then(d=>h.decode(d))}}}).then(A=>{Lr.add(`file:${t}`,A);let c=Pi[t];delete Pi[t];for(let u=0,f=c.length;u<f;u++){let h=c[u];h.onLoad&&h.onLoad(A)}}).catch(A=>{let c=Pi[t];if(c===void 0)throw this.manager.itemError(t),A;delete Pi[t];for(let u=0,f=c.length;u<f;u++){let h=c[u];h.onError&&h.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,jc=class extends zi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Lr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Rr.get(o);u===void 0&&(u=[],Rr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Or("img");function l(){c(),e&&e(this);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let h=u[f];h.onLoad&&h.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function A(u){c(),s&&s(u),Lr.remove(`image:${t}`);let f=Rr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onError&&d.onError(u)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Lr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Xs=class extends zi{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ca=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},UA=new se,Df=new F,Qf=new F,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=ne,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Df.setFromMatrixPosition(t.matrixWorld),e.position.copy(Df),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){UA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(UA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(UA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mc=new F,Ic=new Me,gi=new F,Hi=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mc,Ic,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,Ic,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mc,Ic,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,Ic,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new F,Ff=new bt,Lf=new bt,vn=class extends Hi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Lf),e.subVectors(Lf,Ff)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/A,s*=o.width/l,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Aa=class extends Hi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},VA=class extends $c{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new VA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vi=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ki=class extends Ys{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Dr=-90,Qr=1,Zr=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Dr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new vn(Dr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new vn(Dr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new vn(Dr,Qr,t,e);a.layers=this.layers,this.add(a);let l=new vn(Dr,Qr,t,e);l.layers=this.layers,this.add(l);let A=new vn(Dr,Qr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let A of e)this.remove(A);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,A,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},tl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",E1=new RegExp("["+_h+"]","g"),Eh="[^"+_h+"]",y1="[^"+_h.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",Eh),v1=/(WCOD+)?/.source.replace("WCOD",y1),B1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),w1=new RegExp("^"+M1+v1+B1+S1+"$"),b1=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],KA=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=w1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(e.objectIndex)||Cc.includes(s)||Cc.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=KA;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var Nf=new se,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new Yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nf),this}intersectObject(t,e=!0,n=[]){return YA(t,this,n,e),n.sort(Uf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)YA(t[s],this,n,e);return n.sort(Uf),n}};function Uf(i,t){return i.distance-t.distance}function YA(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)YA(r[o],t,e,!0)}}var WA=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yh(i,t,e,n){let s=T1(n);switch(e){case lh:return i*t;case qe:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case An:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case er:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case xs:case Wi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case qi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:case nr:return Math.max(i,16)*Math.max(t,8)/4;case so:case _s:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ir:case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ji:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Es:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ys:case _l:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case or:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T1(i){switch(i){case ne:case ah:return{byteLength:1,components:1};case Yi:case ch:case en:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Ai:case nl:case Je:return{byteLength:4,components:1};case no:case io:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function L1(i){let t=new WeakMap;function e(l,A){let c=l.array,u=l.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(A,h),i.bufferData(A,c,u),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,A,c){let u=A.array,f=A.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,u);else{f.sort(s);let h=0;for(let d=1;d<f.length;d++){let m=f[h],p=f[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++h,f[h]=p)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let p=f[d];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(l,A){return l.start-A.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let A=t.get(l);A&&(i.deleteBuffer(A.buffer),t.delete(l))}function a(l,A){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,A));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,A),c.version=l.version}}return{get:r,remove:o,update:a}}var N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U1=`#ifdef USE_ALPHAHASH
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
#endif`,P1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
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
#endif`,K1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J1=`#ifdef USE_IRIDESCENCE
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
#endif`,X1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rC=`#define PI 3.141592653589793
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
} // validated`,oC=`vec3 transformedNormal = objectNormal;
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
#endif`,aC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hC="gl_FragColor = linearToOutputTexel( gl_FragColor );",uC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fC=`#ifdef USE_ENVMAP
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
#endif`,dC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pC=`#ifdef USE_ENVMAP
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
#endif`,gC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mC=`#ifdef USE_ENVMAP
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
#endif`,IC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_C=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EC=`#ifdef USE_GRADIENTMAP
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
}`,yC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,SC=`#ifdef USE_ANISOTROPY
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
#endif`,wC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,DC=`PhysicalMaterial material;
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
#endif`,QC=`uniform sampler2D dfgLUT;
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
}`,FC=`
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
#endif`,LC=`#if defined( RE_IndirectDiffuse )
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
#endif`,NC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UC=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,PC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KC=`#if defined( USE_POINTS_UV )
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
#endif`,YC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JC=`#if defined( USE_MORPHCOLORS )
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
#endif`,XC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZC=`#ifdef USE_MORPHTARGETS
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
#endif`,jC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$C=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sx=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform float backgroundBlurriness;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,jx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,c_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:N1,alphahash_pars_fragment:U1,alphamap_fragment:P1,alphamap_pars_fragment:O1,alphatest_fragment:G1,alphatest_pars_fragment:k1,aomap_fragment:z1,aomap_pars_fragment:H1,batching_pars_vertex:V1,batching_vertex:K1,begin_vertex:Y1,beginnormal_vertex:W1,bsdfs:q1,iridescence_fragment:J1,bumpmap_pars_fragment:X1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:tC,color_fragment:eC,color_pars_fragment:nC,color_pars_vertex:iC,color_vertex:sC,common:rC,defaultnormal_vertex:oC,displacementmap_pars_vertex:aC,displacementmap_vertex:cC,emissivemap_fragment:lC,emissivemap_pars_fragment:AC,colorspace_fragment:hC,colorspace_pars_fragment:uC,envmap_fragment:fC,envmap_common_pars_fragment:dC,envmap_pars_fragment:pC,envmap_pars_vertex:gC,envmap_physical_pars_fragment:SC,envmap_vertex:mC,fog_vertex:IC,fog_pars_vertex:CC,fog_fragment:xC,fog_pars_fragment:_C,gradientmap_pars_fragment:EC,lightmap_pars_fragment:yC,lights_lambert_fragment:MC,lights_lambert_pars_fragment:vC,lights_pars_begin:BC,lights_toon_fragment:wC,lights_toon_pars_fragment:bC,lights_phong_fragment:TC,lights_phong_pars_fragment:RC,lights_physical_fragment:DC,lights_physical_pars_fragment:QC,lights_fragment_begin:FC,lights_fragment_maps:LC,lights_fragment_end:NC,lightprobes_pars_fragment:UC,logdepthbuf_fragment:PC,logdepthbuf_pars_fragment:OC,logdepthbuf_pars_vertex:GC,logdepthbuf_vertex:kC,map_fragment:zC,map_pars_fragment:HC,map_particle_fragment:VC,map_particle_pars_fragment:KC,metalnessmap_fragment:YC,metalnessmap_pars_fragment:WC,morphinstance_vertex:qC,morphcolor_vertex:JC,morphnormal_vertex:XC,morphtarget_pars_vertex:ZC,morphtarget_vertex:jC,normal_fragment_begin:$C,normal_fragment_maps:tx,normal_pars_fragment:ex,normal_pars_vertex:nx,normal_vertex:ix,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:ax,iridescence_pars_fragment:cx,opaque_fragment:lx,packing:Ax,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Cx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:Ex,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:vx,specularmap_pars_fragment:Bx,tonemapping_fragment:Sx,tonemapping_pars_fragment:wx,transmission_fragment:bx,transmission_pars_fragment:Tx,uv_pars_fragment:Rx,uv_pars_vertex:Dx,uv_vertex:Qx,worldpos_vertex:Fx,background_vert:Lx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Px,cube_vert:Ox,cube_frag:Gx,depth_vert:kx,depth_frag:zx,distance_vert:Hx,distance_frag:Vx,equirect_vert:Kx,equirect_frag:Yx,linedashed_vert:Wx,linedashed_frag:qx,meshbasic_vert:Jx,meshbasic_frag:Xx,meshlambert_vert:Zx,meshlambert_frag:jx,meshmatcap_vert:$x,meshmatcap_frag:t_,meshnormal_vert:e_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:s_,meshphysical_vert:r_,meshphysical_frag:o_,meshtoon_vert:a_,meshtoon_frag:c_,points_vert:l_,points_frag:A_,shadow_vert:h_,shadow_frag:u_,sprite_vert:f_,sprite_frag:d_},ya=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:js});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Pe&&(e.minFilter=he),new Zr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new jt(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,t,e){return new ya(i,{minFilter:Pe,generateMipmaps:t,type:en,colorSpace:Vs,depthBuffer:e})}function go(i,t,e){return new Le({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:tn,blending:js,depthTest:!1,depthWrite:!1})}function _d(i){return go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,yd=256,g_=512,Bh=class{constructor(t){this._cubeMapGenerator=new vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xa(6/r),16),p_),a=Math.min(2*o,yd),l=2/a,A=2/o,c=Math.max(Math.sqrt(Math.max(r*r-A*A/3-l*l/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bl(o,!1,!1),n.texture.minFilter=he);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=m_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xa(s),yd),g_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function m_(){return go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Bi={basic:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:En([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:En([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:En([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:En([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:En([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:En([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:En([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:En([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:En([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:En([Tt.lights,Tt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Bi.physical={uniforms:En([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var yl={r:0,b:0,g:0},I_=new se,Hd=new ie;Hd.set(-1,0,0,0,1,0,0,0,1);function C_(i,t,e,n,s,r){let o=new Ct(0),a=s===!0?0:1,l,A,c=null,u=0,f=null,h=new WeakMap,d=null;function m(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let I=E.mapping;(I===yi||I===Cs||I===ma||I===Ia)&&y.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(y):E=t.get(E)}return E}function p(y){let E=y.background,I=h.get(y);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},h.set(y,I));let M=y.backgroundBlurriness;if(I.texture!==E||I.version!==E.pmremVersion||I.blurriness!==M){let v=E.image;if(!(v&&(E.isCubeTexture===!0?v.length===6&&v.includes(void 0)===!1:v.height>0)))return null;d===null&&(d=new Bh(i)),I.renderTarget=d.fromTexture(E,M,I.renderTarget),I.texture!==E&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),E.addEventListener("dispose",I.onTextureDispose),I.texture=E),I.version=E.pmremVersion,I.blurriness=M}return I.renderTarget.texture}function g(y){let E=!1,I=m(y);I===null?_(o,a):I&&I.isColor&&(_(I,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(y,E){let I=m(E);I&&I.isCubeTexture?(A===void 0&&(A=new jt(new Bn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:ar(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(M,v,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(E.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(Hd),A.material.toneMapped=Ie.getTransfer(I.colorSpace)!==Se,(c!==I||u!==I.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,c=I,u=I.version,f=i.toneMapping),A.layers.enableAll(),y.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new jt(new _n(2,2),new Le({name:"BackgroundMaterial",uniforms:ar(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(I.colorSpace)!==Se,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(c!==I||u!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=I,u=I.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function _(y,E){y.getRGB(yl,xh(i)),e.buffers.color.setClear(yl.r,yl.g,yl.b,E,r)}function x(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,_(o,a)},render:g,addToRenderList:C,dispose:x}}function x_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,S,T,Q,L){let O=!1,P=u(b,Q,T,S);r!==P&&(r=P,A(r.object)),O=h(b,Q,T,L),O&&d(b,Q,T,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(b,S,T,Q),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function A(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function u(b,S,T,Q){let L=Q.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let P=b.isInstancedMesh===!0?b.id:0,W=O[P];W===void 0&&(W={},O[P]=W);let U=W[T.id];U===void 0&&(U={},W[T.id]=U);let k=U[L];return k===void 0&&(k=f(l()),U[L]=k),k}function f(b){let S=[],T=[],Q=[];for(let L=0;L<e;L++)S[L]=0,T[L]=0,Q[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:T,attributeDivisors:Q,object:b,attributes:{},index:null}}function h(b,S,T,Q){let L=r.attributes,O=S.attributes,P=0,W=T.getAttributes();for(let U in W)if(W[U].location>=0){let J=L[U],Z=O[U];if(Z===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),J===void 0||J.attribute!==Z||Z&&J.data!==Z.data)return!0;P++}return r.attributesNum!==P||r.index!==Q}function d(b,S,T,Q){let L={},O=S.attributes,P=0,W=T.getAttributes();for(let U in W)if(W[U].location>=0){let J=O[U];J===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let Z={};Z.attribute=J,J&&J.data&&(Z.data=J.data),L[U]=Z,P++}r.attributes=L,r.attributesNum=P,r.index=Q}function m(){let b=r.newAttributes;for(let S=0,T=b.length;S<T;S++)b[S]=0}function p(b){g(b,0)}function g(b,S){let T=r.newAttributes,Q=r.enabledAttributes,L=r.attributeDivisors;T[b]=1,Q[b]===0&&(i.enableVertexAttribArray(b),Q[b]=1),L[b]!==S&&(i.vertexAttribDivisor(b,S),L[b]=S)}function C(){let b=r.newAttributes,S=r.enabledAttributes;for(let T=0,Q=S.length;T<Q;T++)S[T]!==b[T]&&(i.disableVertexAttribArray(T),S[T]=0)}function _(b,S,T,Q,L,O,P){P===!0?i.vertexAttribIPointer(b,S,T,L,O):i.vertexAttribPointer(b,S,T,Q,L,O)}function x(b,S,T,Q){m();let L=Q.attributes,O=T.getAttributes(),P=S.defaultAttributeValues;for(let W in O){let U=O[W];if(U.location>=0){let k=L[W];if(k===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let J=k.normalized,Z=k.itemSize,tt=t.get(k);if(tt===void 0)continue;let H=tt.buffer,N=tt.type,K=tt.bytesPerElement,X=N===i.INT||N===i.UNSIGNED_INT||k.gpuType===nl;if(k.isInterleavedBufferAttribute){let z=k.data,st=z.isInterleavedBuffer===!0?z.stride:z.itemSize,ht=k.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let at=0;at<U.locationSize;at++)g(U.location+at,z.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let at=0;at<U.locationSize;at++)p(U.location+at);i.bindBuffer(i.ARRAY_BUFFER,H);for(let at=0;at<U.locationSize;at++)_(U.location+at,Z/U.locationSize,N,J,st*K,(ht+Z/U.locationSize*at)*K,X)}else{if(k.isInstancedBufferAttribute){for(let z=0;z<U.locationSize;z++)g(U.location+z,k.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let z=0;z<U.locationSize;z++)p(U.location+z);i.bindBuffer(i.ARRAY_BUFFER,H);for(let z=0;z<U.locationSize;z++)_(U.location+z,Z/U.locationSize,N,J,Z*K,Z/U.locationSize*z*K,X)}}else if(P!==void 0){let J=P[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(U.location,J);break;case 3:i.vertexAttrib3fv(U.location,J);break;case 4:i.vertexAttrib4fv(U.location,J);break;default:i.vertexAttrib1fv(U.location,J)}}}}C()}function y(){v();for(let b in n){let S=n[b];for(let T in S){let Q=S[T];for(let L in Q){let O=Q[L];for(let P in O)c(O[P].object),delete O[P];delete Q[L]}}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let S=n[b.id];for(let T in S){let Q=S[T];for(let L in Q){let O=Q[L];for(let P in O)c(O[P].object),delete O[P];delete Q[L]}}delete n[b.id]}function I(b){for(let S in n){let T=n[S];for(let Q in T){let L=T[Q];if(L[b.id]===void 0)continue;let O=L[b.id];for(let P in O)c(O[P].object),delete O[P];delete L[b.id]}}}function M(b){for(let S in n){let T=n[S],Q=b.isInstancedMesh===!0?b.id:0,L=T[Q];if(L!==void 0){for(let O in L){let P=L[O];for(let W in P)c(P[W].object),delete P[W];delete L[O]}delete T[Q],Object.keys(T).length===0&&delete n[S]}}}function v(){B(),o=!0,r!==s&&(r=s,A(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:B,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:p,disableUnusedAttributes:C}}function __(i,t,e){let n;function s(l){n=l}function r(l,A){i.drawArrays(n,l,A),e.update(A,n,1)}function o(l,A,c){c!==0&&(i.drawArraysInstanced(n,l,A,c),e.update(A,n,c))}function a(l,A,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,A,0,c);let f=0;for(let h=0;h<c;h++)f+=A[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let M=I===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ne&&I!==Je&&!M&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",c=l(A);c!==A&&(Zt("WebGLRenderer:",A,"not supported, using",c,"instead."),A=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:C,maxVaryings:_,maxFragmentUniforms:x,maxSamples:y,samples:E}}function y_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ri,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||s;return s=f,n=u.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,h){let d=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!p)r?c(null):A();else{let C=r?0:n,_=C*4,x=g.clippingState||null;l.value=x,x=c(d,f,_,h);for(let y=0;y!==_;++y)x[y]=e[y];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=C}};function A(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,h,d){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,d!==!0||p===null){let g=h+m*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,x=h;_!==m;++_,x+=4)o.copy(u[_]).applyMatrix4(C,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Md=256,M_=3,v_=20,Vd=256,Kd=16,B_=3,S_=new F,w_=new Ct,Sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=S_}=r,l=this._renderer;this._setSize(o);let A=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(w_));let p=new Zr(n,s,c);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=d,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,xa(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Cs?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bl(t,!1,!1),n=Math.log2(t)-M_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=T_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function b_(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function T_(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function R_(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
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
	`)}function D_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===ma||h===Ia)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let m=new ya(d.height);return m.fromEquirectangularTexture(i,f),t.set(f,m),f.addEventListener("dispose",A),a(m.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,d=h===ma||h===Ia,m=h===yi||h===Cs;if(d||m){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sl(i)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let C=f.image;return d&&C&&C.height>0||m&&C&&l(C)?(n===null&&(n=new Sl(i)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function a(f,h){return h===ma?f.mapping=yi:h===Ia&&(f.mapping=Cs),f}function l(f){let h=0,d=6;for(let m=0;m<d;m++)f[m]!==void 0&&h++;return h===d}function A(f){let h=f.target;h.removeEventListener("dispose",A);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function c(f){let h=f.target;h.removeEventListener("dispose",c);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function A(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function u(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let C=m!==null?m.count:p.count-1,_=p.count>=65535?Kr:fs,x=new _(Math.ceil(C/3)*6,1),y=x.array;if(m!==null){let I=m.array;g=m.version;for(let M=0,v=0;M<C;M+=3){let B=I[M+0],b=I[M+1],S=I[M+2];y[v++]=B,y[v++]=b,y[v++]=b,y[v++]=S,y[v++]=S,y[v++]=B}}else{g=p.version;for(let I=0,M=0;I<C;I+=3){let v=I+0,B=I+1,b=I+2;y[M++]=v,y[M++]=B,y[M++]=B,y[M++]=b,y[M++]=b,y[M++]=v}}x.version=g;let E=r.get(d);E&&t.remove(E),r.set(d,x)}function f(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&u(d)}else u(d);return r.get(d)}function h(){for(let d in s){let m=s[d].deref();m!==void 0&&l(m)}}return{get:A,update:c,getWireframeAttribute:f,dispose:h}}function L_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function A(u,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,u*o,h),e.update(f,n,h))}function c(u,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,h);let m=0;for(let p=0;p<h;p++)m+=f[p];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=A,this.renderMultiDraw=c}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let A=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],_=0;h===!0&&(_=1),d===!0&&(_=2),m===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*y*4*u),I=new qo(E,x,y,u);I.type=Je,I.needsUpdate=!0;let M=_*4;for(let B=0;B<u;B++){let b=p[B],S=g[B],T=C[B],Q=x*y*4*B;for(let L=0;L<b.count;L++){let O=L*M;h===!0&&(s.fromBufferAttribute(b,L),E[Q+O+0]=s.x,E[Q+O+1]=s.y,E[Q+O+2]=s.z,E[Q+O+3]=0),d===!0&&(s.fromBufferAttribute(S,L),E[Q+O+4]=s.x,E[Q+O+5]=s.y,E[Q+O+6]=s.z,E[Q+O+7]=0),m===!0&&(s.fromBufferAttribute(T,L),E[Q+O+8]=s.x,E[Q+O+9]=s.y,E[Q+O+10]=s.z,E[Q+O+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new bt(x,y)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let m=0;m<A.length;m++)h+=A[m];let d=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",A)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P_(i,t,e,n,s){let r=new WeakMap;function o(A){let c=s.render.frame,u=A.geometry,f=t.get(A,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",l)===!1&&A.addEventListener("dispose",l),r.get(A)!==c&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,c))),A.isSkinnedMesh){let h=A.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function a(){r=new WeakMap}function l(A){let c=A.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var O_={[jA]:"LINEAR_TONE_MAPPING",[$A]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function G_(i,t,e,n,s,r){let o=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,A=null,c=new Ft;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(c,u),h=new Aa(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,C=null,_=[],x=!1,y=performance.now();this.setSize=function(E,I){o.setSize(E,I),a!==null&&a.setSize(E,I),l!==null&&l.setSize(E,I);for(let M=0;M<_.length;M++){let v=_[M];v.setSize&&v.setSize(E,I)}},this.setEffects=function(E){_=E,x=_.length>0&&_[0].isRenderPass===!0;let I=o.width,M=o.height;_.length>0&&a===null&&(a=new un(I,M,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new un(I,M,{type:en,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&_.some(B=>B.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&A===null&&(A=new ki(I,M),r===!0&&(A.format=Mi,A.type=tr)),o.dispose(),o.depthTexture=v?A:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let B=0;B<_.length;B++){let b=_[B];b.setSize&&b.setSize(I,M),v&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(A)}},this.begin=function(E,I){if(p||E.toneMapping===Ei&&_.length===0)return!1;if(C=I,I!==null){let M=I.width,v=I.height;(o.width!==M||o.height!==v)&&this.setSize(M,v)}return x===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Ei,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=g,p=!0;let I=performance.now(),M=(I-y)/1e3;y=I;let v=o,B=a;for(let b=0;b<_.length;b++){let S=_[b];S.enabled!==!1&&(S.render(E,B,v,M),S.needsSwap!==!1&&(v=B,B=B===a?l:a))}if(d!==E.outputColorSpace||m!==E.toneMapping){d=E.outputColorSpace,m=E.toneMapping,u.defines={},Ie.getTransfer(d)===Se&&(u.defines.SRGB_TRANSFER="");let b=O_[m];b&&(u.defines[b]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(C),E.render(f,h),C=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A!==null&&A.dispose(),c.dispose(),u.dispose()}}var Yd=new Ke,Wd=new ki(1,1),qd=new ea(1),Jd=new qo,Xd=new zr,Zd=new ta,vd=[],Bd=[],Sd=new Float32Array(16),wd=new Float32Array(9),bd=new Float32Array(4);function mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),on(e,n)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),on(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),on(e,n)}}function q_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function tE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function eE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Tl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function nE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(Wd):r=Yd,e.setTexture2D(t||r,s)}function iE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function sE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(qd):r=Zd,e.setTextureCube(t||r,s)}function rE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function oE(i){switch(i){case 5126:return k_;case 35664:return z_;case 35665:return H_;case 35666:return V_;case 35674:return K_;case 35675:return Y_;case 35676:return W_;case 5124:case 35670:return q_;case 35667:case 35671:return J_;case 35668:case 35672:return X_;case 35669:case 35673:return Z_;case 5125:return j_;case 36294:return $_;case 36295:return tE;case 36296:return eE;case 35678:case 36198:case 36298:case 36306:case 35682:return nE;case 35679:case 36299:case 36307:return iE;case 35680:case 36300:case 36308:case 36293:return sE;case 36289:case 36303:case 36311:case 36292:return rE}}function aE(i,t){i.uniform1fv(this.addr,t)}function cE(i,t){let e=mo(t,this.size,2);i.uniform2fv(this.addr,e)}function lE(i,t){let e=mo(t,this.size,3);i.uniform3fv(this.addr,e)}function AE(i,t){let e=mo(t,this.size,4);i.uniform4fv(this.addr,e)}function hE(i,t){let e=mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uE(i,t){let e=mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fE(i,t){let e=mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dE(i,t){i.uniform1iv(this.addr,t)}function pE(i,t){i.uniform2iv(this.addr,t)}function gE(i,t){i.uniform3iv(this.addr,t)}function mE(i,t){i.uniform4iv(this.addr,t)}function IE(i,t){i.uniform1uiv(this.addr,t)}function CE(i,t){i.uniform2uiv(this.addr,t)}function xE(i,t){i.uniform3uiv(this.addr,t)}function _E(i,t){i.uniform4uiv(this.addr,t)}function EE(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Tl(Wd):o=Yd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function yE(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xd,r[o])}function ME(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Tl(qd):o=Zd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function vE(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function BE(i){switch(i){case 5126:return aE;case 35664:return cE;case 35665:return lE;case 35666:return AE;case 35674:return hE;case 35675:return uE;case 35676:return fE;case 5124:case 35670:return dE;case 35667:case 35671:return pE;case 35668:case 35672:return gE;case 35669:case 35673:return mE;case 5125:return IE;case 36294:return CE;case 36295:return xE;case 36296:return _E;case 35678:case 36198:case 36298:case 36306:case 35682:return EE;case 35679:case 36299:case 36307:return yE;case 35680:case 36300:case 36308:case 36293:return ME;case 36289:case 36303:case 36311:case 36292:return vE}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=oE(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BE(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Td(i,t){i.seq.push(t),i.map[t.id]=t}function SE(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),o=Mh.lastIndex,a=r[1],l=r[2]==="]",A=r[3];if(l&&(a=a|0),A===void 0||A==="["&&o+2===s){Td(e,A===void 0?new Sh(a,i,t):new wh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new bh(a),Td(e,u)),e=u}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);SE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wE=37297,bE=0;function TE(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Dd=new ie;function RE(i){Ie._getMatrix(Dd,Ie.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+TE(i.getShaderSource(t),a)}else return r}function DE(i,t){let e=RE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QE={[jA]:"Linear",[$A]:"Reinhard",[th]:"Cineon",[eh]:"ACESFilmic",[ih]:"AgX",[sh]:"Neutral",[nh]:"Custom"};function FE(i,t){let e=QE[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new F;function LE(){Ie.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function UE(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function PE(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function Fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(OE,GE)}function GE(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var kE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(kE,zE)}function zE(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var HE={[Zs]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function VE(i){return HE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KE={[Cs]:"ENVMAP_MODE_REFRACTION"};function YE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":KE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WE={[ga]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function qE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WE[i.combine]||"ENVMAP_BLENDING_NONE"}function JE(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=VE(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=YE(e),u=qE(e),f=NE(e),h=UE(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(m=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?le.tonemapping_pars_fragment:"",e.toneMapping!==Ei?FE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,DE("linearToOutputTexel",e.outputColorSpace),LE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Th(o),o=Fd(o,e),o=Ld(o,e),a=Th(a),a=Fd(a,e),a=Ld(a,e),o=Nd(o),a=Nd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=g+m+o,_=g+p+a,x=Rd(s,s.VERTEX_SHADER,C),y=Rd(s,s.FRAGMENT_SHADER,_);s.attachShader(d,x),s.attachShader(d,y),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(B){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(d)||"",S=s.getShaderInfoLog(x)||"",T=s.getShaderInfoLog(y)||"",Q=b.trim(),L=S.trim(),O=T.trim(),P=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,y);else{let U=Qd(s,x,"vertex"),k=Qd(s,y,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+U+`
`+k)}else Q!==""?Zt("WebGLProgram: Program Info Log:",Q):(L===""||O==="")&&(W=!1);W&&(B.diagnostics={runnable:P,programLog:Q,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(x),s.deleteShader(y),I=new po(s,d),M=PE(s,d)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(d,wE)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bE++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=y,this}var XE=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=XE++,this.code=t,this.usedTimes=0}};function ZE(i){return i===An||i===rr||i===or}function jE(i,t,e,n,s,r){let o=new Hr,a=new Rh,l=new Set,A=[],c=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(I){return l.add(I),I===0?"uv":`uv${I}`}function d(I,M,v,B,b,S){let T=B.fog,Q=b.geometry,L=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,O=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,P=t.get(I.envMap||L,O),W=f[I.type],U=n.precision;I.precision!==null&&(U=n.getMaxPrecision(I.precision),U!==I.precision&&Zt("WebGLProgram.getParameters:",I.precision,"not supported, using",U,"instead."));let k=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,J=k!==void 0?k.length:0,Z=0;Q.morphAttributes.position!==void 0&&(Z=1),Q.morphAttributes.normal!==void 0&&(Z=2),Q.morphAttributes.color!==void 0&&(Z=3);let tt,H,N,K;if(W){let Bt=Bi[W];tt=Bt.vertexShader,H=Bt.fragmentShader}else{tt=I.vertexShader,H=I.fragmentShader;let Bt=a.getVertexShaderStage(I),Ae=a.getFragmentShaderStage(I);a.update(I,Bt,Ae),N=Bt.id,K=Ae.id}let X=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),st=b.isInstancedMesh===!0,ht=b.isBatchedMesh===!0,at=!!I.map,mt=!!I.matcap,St=!!P,wt=St&&P.isPMREMTexture===!0,xt=!!I.aoMap,Kt=!!I.lightMap,vt=!!I.bumpMap&&I.wireframe===!1,zt=!!I.normalMap,ue=!!I.displacementMap,ae=!!I.emissiveMap,ve=!!I.metalnessMap,_e=!!I.roughnessMap,pe=I.anisotropy>0,Y=I.clearcoat>0,Ce=I.diffuseRoughness>0,Xt=I.dispersion>0,Gt=I.retroreflectivity>0,ut=I.iridescence>0,Vt=I.sheen>0,Lt=I.transmission>0,Nt=pe&&!!I.anisotropyMap,D=Y&&!!I.clearcoatMap,w=Y&&!!I.clearcoatNormalMap,q=Y&&!!I.clearcoatRoughnessMap,At=Ce&&!!I.diffuseRoughnessMap,ot=ut&&!!I.iridescenceMap,ct=ut&&!!I.iridescenceThicknessMap,lt=Vt&&!!I.sheenColorMap,it=Vt&&!!I.sheenRoughnessMap,et=!!I.specularMap,gt=!!I.specularColorMap,Rt=!!I.specularIntensityMap,G=Lt&&!!I.transmissionMap,rt=Lt&&!!I.thicknessMap,dt=!!I.gradientMap,It=!!I.alphaMap,Et=I.alphaTest>0,yt=!!I.alphaHash,Yt=!!I.extensions,ft=Ei;I.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ce=wt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ot={shaderID:W,shaderType:I.type,shaderName:I.name,vertexShader:tt,fragmentShader:H,defines:I.defines,customVertexShaderID:N,customFragmentShaderID:K,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:U,batching:ht,batchingColor:ht&&b._colorsTexture!==null,instancing:st,instancingColor:st&&b.instanceColor!==null,instancingMorph:st&&b.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:at,matcap:mt,envMap:St,envMapMode:St&&P.mapping,envMapPMREM:wt,envMapMaxLod:wt?ce.length-1:null,envMapSize:wt?ce[0].width:null,aoMap:xt,lightMap:Kt,bumpMap:vt,normalMap:zt,displacementMap:ue,emissiveMap:ae,normalMapObjectSpace:zt&&I.normalMapType===od,normalMapTangentSpace:zt&&I.normalMapType===fo,packedNormalMap:zt&&I.normalMapType===fo&&ZE(I.normalMap.format),metalnessMap:ve,roughnessMap:_e,anisotropy:pe,anisotropyMap:Nt,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Ce,diffuseRoughnessMap:At,dispersion:Xt,retroreflection:Gt,iridescence:ut,iridescenceMap:ot,iridescenceThicknessMap:ct,sheen:Vt,sheenColorMap:lt,sheenRoughnessMap:it,specularMap:et,specularColorMap:gt,specularIntensityMap:Rt,transmission:Lt,transmissionMap:G,thicknessMap:rt,gradientMap:dt,opaque:I.transparent===!1&&I.blending===$r&&I.alphaToCoverage===!1,alphaMap:It,alphaTest:Et,alphaHash:yt,combine:I.combine,mapUv:at&&h(I.map.channel),aoMapUv:xt&&h(I.aoMap.channel),lightMapUv:Kt&&h(I.lightMap.channel),bumpMapUv:vt&&h(I.bumpMap.channel),normalMapUv:zt&&h(I.normalMap.channel),displacementMapUv:ue&&h(I.displacementMap.channel),emissiveMapUv:ae&&h(I.emissiveMap.channel),metalnessMapUv:ve&&h(I.metalnessMap.channel),roughnessMapUv:_e&&h(I.roughnessMap.channel),anisotropyMapUv:Nt&&h(I.anisotropyMap.channel),clearcoatMapUv:D&&h(I.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&h(I.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&h(I.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&h(I.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&h(I.sheenColorMap.channel),sheenRoughnessMapUv:it&&h(I.sheenRoughnessMap.channel),specularMapUv:et&&h(I.specularMap.channel),specularColorMapUv:gt&&h(I.specularColorMap.channel),specularIntensityMapUv:Rt&&h(I.specularIntensityMap.channel),transmissionMapUv:G&&h(I.transmissionMap.channel),thicknessMapUv:rt&&h(I.thicknessMap.channel),alphaMapUv:It&&h(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(zt||pe),vertexNormals:!!Q.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!Q.attributes.uv&&(at||It),fog:!!T,useFog:I.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||Q.attributes.normal===void 0&&zt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:S.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:at&&I.map.isVideoTexture===!0&&Ie.getTransfer(I.map.colorSpace)===Se,decodeVideoTextureEmissive:ae&&I.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(I.emissiveMap.colorSpace)===Se,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===re,flipSided:I.side===tn,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Yt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&I.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(I){let M=[];if(I.shaderID?M.push(I.shaderID):(M.push(I.customVertexShaderID),M.push(I.customFragmentShaderID)),I.defines!==void 0)for(let v in I.defines)M.push(v),M.push(I.defines[v]);return I.isRawShaderMaterial===!1&&(p(M,I),g(M,I)),M.push(I.customProgramCacheKey),M.join()}function p(I,M){I.push(M.precision),I.push(M.outputColorSpace),I.push(M.envMapMode),I.push(M.envMapPMREM),I.push(M.envMapMaxLod),I.push(M.envMapSize),I.push(M.mapUv),I.push(M.alphaMapUv),I.push(M.lightMapUv),I.push(M.aoMapUv),I.push(M.bumpMapUv),I.push(M.normalMapUv),I.push(M.displacementMapUv),I.push(M.emissiveMapUv),I.push(M.metalnessMapUv),I.push(M.roughnessMapUv),I.push(M.anisotropyMapUv),I.push(M.clearcoatMapUv),I.push(M.clearcoatNormalMapUv),I.push(M.clearcoatRoughnessMapUv),I.push(M.diffuseRoughnessMapUv),I.push(M.iridescenceMapUv),I.push(M.iridescenceThicknessMapUv),I.push(M.sheenColorMapUv),I.push(M.sheenRoughnessMapUv),I.push(M.specularMapUv),I.push(M.specularColorMapUv),I.push(M.specularIntensityMapUv),I.push(M.transmissionMapUv),I.push(M.thicknessMapUv),I.push(M.combine),I.push(M.fogExp2),I.push(M.sizeAttenuation),I.push(M.morphTargetsCount),I.push(M.numSunLights),I.push(M.numDirLights),I.push(M.numPointLights),I.push(M.numSpotLights),I.push(M.numSpotLightMaps),I.push(M.numHemiLights),I.push(M.numRectAreaLights),I.push(M.numSunLightShadows),I.push(M.numDirLightShadows),I.push(M.numPointLightShadows),I.push(M.numSpotLightShadows),I.push(M.numSpotLightShadowsWithMaps),I.push(M.numLightProbeGrids),I.push(M.shadowMapType),I.push(M.toneMapping),I.push(M.numClippingPlanes),I.push(M.numClipIntersection),I.push(M.depthPacking)}function g(I,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function C(I){let M=f[I.type],v;if(M){let B=Bi[M];v=Id.clone(B.uniforms)}else v=I.uniforms;return v}function _(I,M){let v=c.get(M);return v!==void 0?++v.usedTimes:(v=new JE(i,M,I,s),A.push(v),c.set(M,v)),v}function x(I){if(--I.usedTimes===0){let M=A.indexOf(I);A[M]=A[A.length-1],A.pop(),c.delete(I.cacheKey),I.destroy()}}function y(I){a.remove(I)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:C,acquireProgram:_,releaseProgram:x,releaseShaderCache:y,programs:A,dispose:E}}function $E(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,d,m,p,g){let C=i[t];return C===void 0?(C={id:f.id,object:f,geometry:h,material:d,materialVariant:o(f),groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},i[t]=C):(C.id=f.id,C.object=f,C.geometry=h,C.material=d,C.materialVariant=o(f),C.groupOrder=m,C.renderOrder=f.renderOrder,C.z=p,C.group=g),t++,C}function l(f,h,d,m,p,g,C){C.reversedDepth===!0&&(p=-p);let _=a(f,h,d,m,p,g);d.transmission>0?n.push(_):d.transparent===!0?s.push(_):e.push(_)}function A(f,h,d,m,p,g){let C=a(f,h,d,m,p,g);d.transmission>0?n.unshift(C):d.transparent===!0?s.unshift(C):e.unshift(C)}function c(f,h){e.length>1&&e.sort(f||ty),n.length>1&&n.sort(h||Pd),s.length>1&&s.sort(h||Pd)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:A,finish:u,sort:c}}function ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ct};break;case"SpotLight":e={position:new F,direction:new F,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sy=0;function ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function oy(i){let t=new ny,e=iy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new se,o=new se;function a(A){let c=0,u=0,f=0,h=0,d=0,m=0,p=0,g=0,C=0,_=0,x=0,y=0,E=0,I=0,M=0,v=0;A.sort(ry);for(let b=0,S=A.length;b<S;b++){let T=A[b],Q=T.color,L=T.intensity,O=T.distance,P=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===An?P=T.shadow.map.texture:P=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=Q.r*L,u+=Q.g*L,f+=Q.b*L;else if(T.isSunLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[d]=k,n.sunShadowMap[d]=P;let J=U.getViewportCount();for(let Z=0;Z<J;Z++)n.sunShadowMatrix[m+Z]=U.getMatrix(Z),n.sunShadowCascade[m+Z]=U._cascadeData[Z];m+=J,d++}n.sun[h]=W,h++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=T.shadow.matrix,y++}n.directional[p]=W,p++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(Q).multiplyScalar(L),W.distance=O,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[C]=W;let U=T.shadow;if(T.map&&(n.spotLightMap[M]=T.map,M++,U.updateMatrices(T),T.castShadow&&v++),n.spotLightMatrix[C]=U.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.spotShadow[C]=k,n.spotShadowMap[C]=P,I++}C++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(Q).multiplyScalar(L),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=W,_++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let U=T.shadow,k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=T.shadow.matrix,E++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(L),W.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[x]=W,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let B=n.hash;(B.sunLength!==h||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==C||B.rectAreaLength!==_||B.hemiLength!==x||B.numSunShadows!==d||B.numDirectionalShadows!==y||B.numPointShadows!==E||B.numSpotShadows!==I||B.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=p,n.spot.length=C,n.rectArea.length=_,n.point.length=g,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,B.sunLength=h,B.directionalLength=p,B.pointLength=g,B.spotLength=C,B.rectAreaLength=_,B.hemiLength=x,B.numSunShadows=d,B.numDirectionalShadows=y,B.numPointShadows=E,B.numSpotShadows=I,B.numSpotMaps=M,n.version=sy++)}function l(A,c){let u=0,f=0,h=0,d=0,m=0,p=0,g=c.matrixWorldInverse;for(let C=0,_=A.length;C<_;C++){let x=A[C];if(x.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Gd(i){let t=new oy(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function A(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:A,pushLight:o,pushShadow:a}}function ay(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gd(i),t.set(s,[a])):r>=o.length?(a=new Gd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,Ay=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],hy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],kd=new se,_a=new F,vh=new F;function uy(i,t,e){let n=new xi,s=new bt,r=new bt,o=new Fe,a=new Xr,l=new zc,A={},c=e.maxTextureSize,u={[Dn]:tn,[tn]:Dn,[re]:re},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let d=new Ft;d.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new jt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(E,I,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Gf&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let v=i.getRenderTarget(),B=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),S=i.state;S.setBlending(js),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let T=g!==this.type;T&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(L=>L.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,L=E.length;Q<L;Q++){let O=E[Q],P=O.shadow;if(P===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let W=P.getFrameExtents();s.multiply(W),r.copy(P.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/W.x),s.x=r.x*W.x,P.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/W.y),s.y=r.y*W.y,P.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=U,P.map===null||T===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===jr){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new un(s.x,s.y,{format:An,type:en,minFilter:he,magFilter:he,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new ki(s.x,s.y,Je),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=mi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Re,P.map.depthTexture.magFilter=Re}else O.isPointLight?(P.map=new ya(s.x),P.map.depthTexture=new ea(s.x,Ai)):(P.map=new un(s.x,s.y),P.map.depthTexture=new ki(s.x,s.y,Ai)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=mi,this.type===Zs?(P.map.depthTexture.compareFunction=U?uh:hh,P.map.depthTexture.minFilter=he,P.map.depthTexture.magFilter=he):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Re,P.map.depthTexture.magFilter=Re);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let k=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,M);let J=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let Z=0;Z<k;Z++){let tt=P.getCamera(Z);if(O.isPointLight){let H=P.camera,N=P.matrix,K=O.distance||H.far;K!==H.far&&(H.far=K,H.updateProjectionMatrix()),_a.setFromMatrixPosition(O.matrixWorld),H.position.copy(_a),vh.copy(H.position),vh.add(Ay[Z]),H.up.copy(hy[Z]),H.lookAt(vh),H.updateMatrixWorld(),N.makeTranslation(-_a.x,-_a.y,-_a.z),kd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P._frustum.setFromProjectionMatrix(kd,H.coordinateSystem,H.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(P.map),i.clear());let H=P.getViewport(Z);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),S.viewport(o)}n=P.getFrustum(Z),x(I,M,tt,O,J,this.type)}P.isPointLightShadow!==!0&&this.type===jr&&C(P,M),P.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(v,B,b)};function C(E,I){let M=t.update(m);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new un(s.x,s.y,{format:An,type:en}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,M,f,m,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,M,h,m,null)}function _(E,I,M,v){let B=null,b=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)B=b;else if(B=M.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let S=B.uuid,T=I.uuid,Q=A[S];Q===void 0&&(Q={},A[S]=Q);let L=Q[T];L===void 0&&(L=B.clone(),Q[T]=L,I.addEventListener("dispose",y)),B=L}if(B.visible=I.visible,B.wireframe=I.wireframe,v===jr?B.side=I.shadowSide!==null?I.shadowSide:I.side:B.side=I.shadowSide!==null?I.shadowSide:u[I.side],B.alphaMap=I.alphaMap,B.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,B.map=I.map,B.clipShadows=I.clipShadows,B.clippingPlanes=I.clippingPlanes,B.clipIntersection=I.clipIntersection,B.displacementMap=I.displacementMap,B.displacementScale=I.displacementScale,B.displacementBias=I.displacementBias,B.wireframeLinewidth=I.wireframeLinewidth,B.linewidth=I.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let S=i.properties.get(B);S.light=M}return B}function x(E,I,M,v,B,b){if(E.visible===!1)return;if(E.layers.test(B)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===jr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let Q=t.update(E),L=E.material;if(Array.isArray(L)){let O=Q.groups;for(let P=0,W=O.length;P<W;P++){let U=O[P],k=L[U.materialIndex];if(k&&k.visible){let J=_(E,k,v,b);E.onBeforeShadow(i,E,I,M,Q,J,U),i.renderBufferDirect(M,null,Q,J,E,U),E.onAfterShadow(i,E,I,M,Q,J,U)}}}else if(L.visible){let O=_(E,L,v,b);E.onBeforeShadow(i,E,I,M,Q,O,null),i.renderBufferDirect(M,null,Q,O,E,null),E.onAfterShadow(i,E,I,M,Q,O,null)}}let T=E.children;for(let Q=0,L=T.length;Q<L;Q++)x(T[Q],I,M,v,B,b)}function y(E){E.target.removeEventListener("dispose",y);for(let M in A){let v=A[M],B=E.target.uuid;B in v&&(v[B].dispose(),delete v[B])}}}function fy(i,t){function e(){let G=!1,rt=new Fe,dt=null,It=new Fe(0,0,0,0);return{setMask:function(Et){dt!==Et&&!G&&(i.colorMask(Et,Et,Et,Et),dt=Et)},setLocked:function(Et){G=Et},setClear:function(Et,yt,Yt,ft,ce){ce===!0&&(Et*=ft,yt*=ft,Yt*=ft),rt.set(Et,yt,Yt,ft),It.equals(rt)===!1&&(i.clearColor(Et,yt,Yt,ft),It.copy(rt))},reset:function(){G=!1,dt=null,It.set(-1,0,0,0)}}}function n(){let G=!1,rt=!1,dt=null,It=null,Et=null;return{setReversed:function(yt){if(rt!==yt){let Yt=t.get("EXT_clip_control");yt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),rt=yt;let ft=Et;Et=null,this.setClear(ft)}},getReversed:function(){return rt},setTest:function(yt){yt?z(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(yt){dt!==yt&&!G&&(i.depthMask(yt),dt=yt)},setFunc:function(yt){if(rt&&(yt=gd[yt]),It!==yt){switch(yt){case Ec:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=yt}},setLocked:function(yt){G=yt},setClear:function(yt){Et!==yt&&(Et=yt,rt&&(yt=1-yt),i.clearDepth(yt))},reset:function(){G=!1,dt=null,It=null,Et=null,rt=!1}}}function s(){let G=!1,rt=null,dt=null,It=null,Et=null,yt=null,Yt=null,ft=null,ce=null;return{setTest:function(Ot){G||(Ot?z(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Ot){rt!==Ot&&!G&&(i.stencilMask(Ot),rt=Ot)},setFunc:function(Ot,Bt,Ae){(dt!==Ot||It!==Bt||Et!==Ae)&&(i.stencilFunc(Ot,Bt,Ae),dt=Ot,It=Bt,Et=Ae)},setOp:function(Ot,Bt,Ae){(yt!==Ot||Yt!==Bt||ft!==Ae)&&(i.stencilOp(Ot,Bt,Ae),yt=Ot,Yt=Bt,ft=Ae)},setLocked:function(Ot){G=Ot},setClear:function(Ot){ce!==Ot&&(i.clearStencil(Ot),ce=Ot)},reset:function(){G=!1,rt=null,dt=null,It=null,Et=null,yt=null,Yt=null,ft=null,ce=null}}}let r=new e,o=new n,a=new s,l={},A=new WeakMap,c={},u={},f={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,_=null,x=null,y=null,E=null,I=null,M=new Ct(0,0,0),v=0,B=!1,b=null,S=null,T=null,Q=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,W=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=W>=2);let k=null,J={},Z=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),H=new Fe().fromArray(Z),N=new Fe().fromArray(tt);function K(G,rt,dt,It){let Et=new Uint8Array(4),yt=i.createTexture();i.bindTexture(G,yt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<dt;Yt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(rt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return yt}let X={};X[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Nr),zt(!1),ue(qA),z(i.CULL_FACE),Kt(js);function z(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function st(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function ht(G,rt){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===rt&&f[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),f[i.DRAW_FRAMEBUFFER]=rt,f[i.READ_FRAMEBUFFER]=rt,!0):f[G]===rt?!1:(i.bindFramebuffer(G,rt),f[G]=rt,!0)}function at(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function mt(G,rt){let dt=d,It=!1;if(G){dt=h.get(rt),dt===void 0&&(dt=[],h.set(rt,dt));let Et=G.textures;if(dt.length!==Et.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Yt=Et.length;yt<Yt;yt++)dt[yt]=i.COLOR_ATTACHMENT0+yt;dt.length=Et.length,It=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,It=!0);It&&i.drawBuffers(dt)}function St(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let wt={[$s]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};wt[Hf]=i.MIN,wt[el]=i.MAX;let xt={[Vf]:i.ZERO,[fa]:i.ONE,[Kf]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[$f]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(G,rt,dt,It,Et,yt,Yt,ft,ce,Ot){if(G===js){p===!0&&(st(i.BLEND),p=!1);return}if(p===!1&&(z(i.BLEND),p=!0),G!==to){if(G!==g||Ot!==B){if((C!==$s||y!==$s)&&(i.blendEquation(i.FUNC_ADD),C=$s,y=$s),Ot)switch(G){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case JA:i.blendFunc(i.ONE,i.ONE);break;case XA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ZA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",G);break}else switch(G){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case JA:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case XA:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ZA:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",G);break}_=null,x=null,E=null,I=null,M.set(0,0,0),v=0,g=G,B=Ot}return}Et=Et||rt,yt=yt||dt,Yt=Yt||It,(rt!==C||Et!==y)&&(i.blendEquationSeparate(wt[rt],wt[Et]),C=rt,y=Et),(dt!==_||It!==x||yt!==E||Yt!==I)&&(i.blendFuncSeparate(xt[dt],xt[It],xt[yt],xt[Yt]),_=dt,x=It,E=yt,I=Yt),(ft.equals(M)===!1||ce!==v)&&(i.blendColor(ft.r,ft.g,ft.b,ce),M.copy(ft),v=ce),g=G,B=!1}function vt(G,rt){G.side===re?st(i.CULL_FACE):z(i.CULL_FACE);let dt=G.side===tn;rt&&(dt=!dt),zt(dt),G.blending===$r&&G.transparent===!1?Kt(js):Kt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let It=G.stencilWrite;a.setTest(It),It&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ve(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function ue(G){G!==Pf?(z(i.CULL_FACE),G!==S&&(G===qA?i.cullFace(i.BACK):G===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),S=G}function ae(G){G!==T&&(P&&i.lineWidth(G),T=G)}function ve(G,rt,dt){G?(z(i.POLYGON_OFFSET_FILL),(Q!==rt||L!==dt)&&(Q=rt,L=dt,o.getReversed()&&(rt=-rt,dt=-dt),i.polygonOffset(rt,dt))):st(i.POLYGON_OFFSET_FILL)}function _e(G){G?z(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function pe(G){G===void 0&&(G=i.TEXTURE0+O-1),k!==G&&(i.activeTexture(G),k=G)}function Y(G,rt,dt){dt===void 0&&(k===null?dt=i.TEXTURE0+O-1:dt=k);let It=J[dt];It===void 0&&(It={type:void 0,texture:void 0},J[dt]=It),(It.type!==G||It.texture!==rt)&&(k!==dt&&(i.activeTexture(dt),k=dt),i.bindTexture(G,rt||X[G]),It.type=G,It.texture=rt)}function Ce(){let G=J[k];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function ut(){try{i.texSubImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function D(){try{i.texStorage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function w(){try{i.texStorage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function q(){try{i.texImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function At(){try{i.texImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function ot(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function ct(G,rt){u[G]!==rt&&(i.pixelStorei(G,rt),u[G]=rt)}function lt(G){H.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function it(G){N.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),N.copy(G))}function et(G,rt){let dt=A.get(rt);dt===void 0&&(dt=new WeakMap,A.set(rt,dt));let It=dt.get(G);It===void 0&&(It=i.getUniformBlockIndex(rt,G.name),i.uniformBlockBinding(rt,It,It),dt.set(G,It))}function gt(G,rt,dt){let Et=A.get(rt).get(G);l[Et]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,dt),l[Et]=dt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},k=null,J={},f={},l={},h=new WeakMap,d=[],m=null,p=!1,g=null,C=null,_=null,x=null,y=null,E=null,I=null,M=new Ct(0,0,0),v=0,B=!1,b=null,S=null,T=null,Q=null,L=null,H.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:st,bindFramebuffer:ht,getBoundFramebuffer:at,drawBuffers:mt,useProgram:St,setBlending:Kt,setMaterial:vt,setFlipSided:zt,setCullFace:ue,setLineWidth:ae,setPolygonOffset:ve,setScissorTest:_e,activeTexture:pe,bindTexture:Y,unbindTexture:Ce,compressedTexImage2D:Xt,compressedTexImage3D:Gt,texImage2D:q,texImage3D:At,pixelStorei:ct,getParameter:ot,updateUBOMapping:et,uniformBlockBinding:gt,texStorage2D:D,texStorage3D:w,texSubImage2D:ut,texSubImage3D:Vt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Nt,scissor:lt,viewport:it,reset:Rt}}function dy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new bt,c=new WeakMap,u=new Set,f,h=new WeakMap,d=new Set,m=new FinalizationRegistry(D=>d.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return p?new OffscreenCanvas(D,w):Or("canvas")}function C(D,w,q){let At=1,ot=Nt(D);if((ot.width>q||ot.height>q)&&(At=q/Math.max(ot.width,ot.height)),At<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ct=Math.floor(At*ot.width),lt=Math.floor(At*ot.height);f===void 0&&(f=g(ct,lt));let it=w?g(ct,lt):f;return it.width=ct,it.height=lt,it.getContext("2d").drawImage(D,0,0,ct,lt),Zt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+ct+"x"+lt+")."),it}else return"data"in D&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function _(D){return D.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,w,q,At,ot,ct=!1){if(D!==null){if(i[D]!==void 0)return i[D];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let lt;At&&(lt=t.get("EXT_texture_norm16"),lt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=w;if(w===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8),q===i.UNSIGNED_SHORT&&lt&&(it=lt.R16_EXT),q===i.SHORT&&lt&&(it=lt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),w===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8),q===i.UNSIGNED_SHORT&&lt&&(it=lt.RG16_EXT),q===i.SHORT&&lt&&(it=lt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&lt&&(it=lt.RGB16_EXT),q===i.SHORT&&lt&&(it=lt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),w===i.RGBA){let et=ct?Ur:Ie.getTransfer(ot);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=et===Se?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&lt&&(it=lt.RGBA16_EXT),q===i.SHORT&&lt&&(it=lt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function I(D,w){let q;return D?w===null||w===Ai||w===tr?q=i.DEPTH24_STENCIL8:w===Je?q=i.DEPTH32F_STENCIL8:w===Yi&&(q=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ai||w===tr?q=i.DEPTH_COMPONENT24:w===Je?q=i.DEPTH_COMPONENT32F:w===Yi&&(q=i.DEPTH_COMPONENT16),q}function M(D,w){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Re&&D.minFilter!==he?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function v(D){let w=new WeakRef(D);n.get(D).__ref=w,d.add(w),m.register(D,w,w)}function B(D){let w=n.get(D).__ref;w!==void 0&&(d.delete(w),m.unregister(w))}function b(D){T(D.target)}function S(D){Q(D.target)}function T(D){D.removeEventListener("dispose",b),B(D),O(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function Q(D){D.removeEventListener("dispose",S),B(D),W(D)}function L(){for(let D of d){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?Q(w):T(w))}d.clear(),u.clear()}function O(D){let w=n.get(D);if(w.__webglInit===void 0)return;let q=D.source,At=h.get(q);if(At){let ot=At[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&P(D),Object.keys(At).length===0&&h.delete(q)}n.remove(D)}function P(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let q=D.source,At=h.get(q);delete At[w.__cacheKey],o.memory.textures--}function W(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&T(q),D.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let ct=0;ct<w.__webglFramebuffer[ot].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[ot][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[ot]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let At=D.textures;for(let ot=0,ct=At.length;ot<ct;ot++){let lt=n.get(At[ot]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(At[ot])}n.remove(D)}let U=0;function k(){U=0}function J(){return U}function Z(D){U=D}function tt(){let D=U;return D>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,D}function H(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function N(D,w){let q=n.get(D);if(D.isVideoTexture&&Vt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let At=D.image;if(At===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(q,D,w);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function K(D,w){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Kt(q,D,w);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function X(D,w){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Kt(q,D,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function z(D,w){let q=n.get(D);if(D.version>0&&q.__version!==D.version){vt(q,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let st={[Ve]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},ht={[Re]:i.NEAREST,[eo]:i.NEAREST_MIPMAP_NEAREST,[oh]:i.NEAREST_MIPMAP_LINEAR,[he]:i.LINEAR,[sd]:i.LINEAR_MIPMAP_NEAREST,[Pe]:i.LINEAR_MIPMAP_LINEAR},at={[cd]:i.NEVER,[fh]:i.ALWAYS,[ld]:i.LESS,[hh]:i.LEQUAL,[Ad]:i.EQUAL,[uh]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function mt(D,w){let q=w.magFilter,At=w.minFilter;if(w.type===Je&&w.format!==mi&&w.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((q!==Re||At!==Re&&At!==eo)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Re,At=At!==Re&&At!==he&&w.mipmaps.length>0?eo:Re),i.texParameteri(D,i.TEXTURE_WRAP_S,st[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ht[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ht[At]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Re||w.minFilter!==oh&&w.minFilter!==Pe||w.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function St(D,w){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",b),v(w));let At=w.source,ot=h.get(At);ot===void 0&&(ot={},h.set(At,ot));let ct=H(w);if(ct!==D.__cacheKey){ot[ct]===void 0&&(ot[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[ct].usedTimes++;let lt=ot[D.__cacheKey];lt!==void 0&&(ot[D.__cacheKey].usedTimes--,lt.usedTimes===0&&P(w)),D.__cacheKey=ct,D.__webglTexture=ot[ct].texture}return q}function wt(D,w,q){return Math.floor(Math.floor(D/q)/w)}function xt(D,w,q,At){let ct=D.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,At,w.data);else{ct.sort((Rt,G)=>Rt.start-G.start);let lt=0;for(let Rt=1;Rt<ct.length;Rt++){let G=ct[lt],rt=ct[Rt],dt=G.start+G.count,It=wt(rt.start,w.width,4),Et=wt(G.start,w.width,4);rt.start<=dt+1&&It===Et&&wt(rt.start+rt.count-1,w.width,4)===It?G.count=Math.max(G.count,rt.start+rt.count-G.start):(++lt,ct[lt]=rt)}ct.length=lt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Rt=0,G=ct.length;Rt<G;Rt++){let rt=ct[Rt],dt=Math.floor(rt.start/4),It=Math.ceil(rt.count/4),Et=dt%w.width,yt=Math.floor(dt/w.width),Yt=It,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,Et,yt,Yt,ft,q,At,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Kt(D,w,q){let At=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(At=i.TEXTURE_3D);let ot=St(D,w),ct=w.source;e.bindTexture(At,D.__webglTexture,i.TEXTURE0+q);let lt=n.get(ct);if(ct.version!==lt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=Ie.getPrimaries(Ie.workingColorSpace),ce=w.colorSpace===Jn?null:Ie.getPrimaries(w.colorSpace),Ot=w.colorSpace===Jn||ft===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let et=C(w.image,!1,s.maxTextureSize);et=Lt(w,et);let gt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),G=E(w.internalFormat,gt,Rt,w.normalized,w.colorSpace,w.isVideoTexture);mt(At,w);let rt,dt=w.mipmaps,It=w.isVideoTexture!==!0,Et=lt.__version===void 0||ot===!0,yt=ct.dataReady,Yt=M(w,et);if(w.isDepthTexture)G=I(w.format===Mi,w.type),Et&&(It?e.texStorage2D(i.TEXTURE_2D,1,G,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,G,et.width,et.height,0,gt,Rt,null));else if(w.isDataTexture)if(dt.length>0){It&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,G,dt[0].width,dt[0].height);for(let ft=0,ce=dt.length;ft<ce;ft++)rt=dt[ft],It?yt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,gt,Rt,rt.data):e.texImage2D(i.TEXTURE_2D,ft,G,rt.width,rt.height,0,gt,Rt,rt.data);w.generateMipmaps=!1}else It?(Et&&e.texStorage2D(i.TEXTURE_2D,Yt,G,et.width,et.height),yt&&xt(w,et,gt,Rt)):e.texImage2D(i.TEXTURE_2D,0,G,et.width,et.height,0,gt,Rt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){It&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,G,dt[0].width,dt[0].height,et.depth);for(let ft=0,ce=dt.length;ft<ce;ft++)if(rt=dt[ft],w.format!==nn)if(gt!==null)if(It){if(yt)if(w.layerUpdates.size>0){let Ot=yh(rt.width,rt.height,w.format,w.type);for(let Bt of w.layerUpdates){let Ae=rt.data.subarray(Bt*Ot/rt.data.BYTES_PER_ELEMENT,(Bt+1)*Ot/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Bt,rt.width,rt.height,1,gt,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,rt.width,rt.height,et.depth,gt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,G,rt.width,rt.height,et.depth,0,rt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,rt.width,rt.height,et.depth,gt,Rt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,G,rt.width,rt.height,et.depth,0,gt,Rt,rt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{It&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,G,dt[0].width,dt[0].height);for(let ft=0,ce=dt.length;ft<ce;ft++)rt=dt[ft],w.format!==nn?gt!==null?It?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,gt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,G,rt.width,rt.height,0,rt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?yt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,gt,Rt,rt.data):e.texImage2D(i.TEXTURE_2D,ft,G,rt.width,rt.height,0,gt,Rt,rt.data)}else if(w.isDataArrayTexture)if(It){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,G,et.width,et.height,et.depth),yt)if(w.layerUpdates.size>0){let ft=yh(et.width,et.height,w.format,w.type);for(let ce of w.layerUpdates){let Ot=et.data.subarray(ce*ft/et.data.BYTES_PER_ELEMENT,(ce+1)*ft/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,et.width,et.height,1,gt,Rt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Rt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,et.width,et.height,et.depth,0,gt,Rt,et.data);else if(w.isData3DTexture)It?(Et&&e.texStorage3D(i.TEXTURE_3D,Yt,G,et.width,et.height,et.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Rt,et.data)):e.texImage3D(i.TEXTURE_3D,0,G,et.width,et.height,et.depth,0,gt,Rt,et.data);else if(w.isFramebufferTexture){if(Et)if(It)e.texStorage2D(i.TEXTURE_2D,Yt,G,et.width,et.height);else{let ft=et.width,ce=et.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,G,ft,ce,0,gt,Rt,null),ft>>=1,ce>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ft){ft.appendChild(et),u.add(w),ft.onpaint=Ae=>{let Ye=Ae.changedElements;for(let hn of u)Ye.includes(hn.image)&&(hn.needsUpdate=!0)},ft.requestPaint();return}let ce;try{ce=ft.getElementImageDefaultSize(et)}catch(Ae){if(Ae.name!=="InvalidStateError")throw Ae;ft.requestPaint();return}let Ot=Math.ceil(ce.width),Bt=Math.ceil(ce.height);if(Ot===0||Bt===0)return;(Et||D.__width!==Ot||D.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ot,D.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ot,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(It&&Et){let ft=Nt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,G,ft.width,ft.height)}for(let ft=0,ce=dt.length;ft<ce;ft++)rt=dt[ft],It?yt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,gt,Rt,rt):e.texImage2D(i.TEXTURE_2D,ft,G,gt,Rt,rt);w.generateMipmaps=!1}else if(It){if(Et){let ft=Nt(et);e.texStorage2D(i.TEXTURE_2D,Yt,G,ft.width,ft.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Rt,et)}else e.texImage2D(i.TEXTURE_2D,0,G,gt,Rt,et);_(w)&&w.mipmapsAutoUpdate===!0&&x(At),lt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function vt(D,w,q){if(w.image.length!==6)return;let At=St(D,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let ct=n.get(ot);if(ot.version!==ct.__version||At===!0){e.activeTexture(i.TEXTURE0+q);let lt=Ie.getPrimaries(Ie.workingColorSpace),it=w.colorSpace===Jn?null:Ie.getPrimaries(w.colorSpace),et=w.colorSpace===Jn||lt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Rt=w.image[0]&&w.image[0].isDataTexture,G=[];for(let Bt=0;Bt<6;Bt++)!gt&&!Rt?G[Bt]=C(w.image[Bt],!0,s.maxCubemapSize):G[Bt]=Rt?w.image[Bt].image:w.image[Bt],G[Bt]=Lt(w,G[Bt]);let rt=G[0],dt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),Et=E(w.internalFormat,dt,It,w.normalized,w.colorSpace),yt=w.isVideoTexture!==!0,Yt=ct.__version===void 0||At===!0,ft=ot.dataReady,ce=M(w,rt);mt(i.TEXTURE_CUBE_MAP,w);let Ot;if(w.isDepthTexture){if(Et=I(w.format===Mi,w.type),Yt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,rt.width,rt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Et,rt.width,rt.height,0,dt,It,null)}else if(gt){yt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Et,rt.width,rt.height);for(let Bt=0;Bt<6;Bt++){Ot=G[Bt].mipmaps;for(let Ae=0;Ae<Ot.length;Ae++){let Ye=Ot[Ae];w.format!==nn?dt!==null?yt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae,0,0,Ye.width,Ye.height,dt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae,Et,Ye.width,Ye.height,0,Ye.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae,0,0,Ye.width,Ye.height,dt,It,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae,Et,Ye.width,Ye.height,0,dt,It,Ye.data)}}}else{if(Ot=w.mipmaps,yt&&Yt){Ot.length>0&&ce++;let Bt=Nt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Et,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Rt){yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,G[Bt].width,G[Bt].height,dt,It,G[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Et,G[Bt].width,G[Bt].height,0,dt,It,G[Bt].data);for(let Ae=0;Ae<Ot.length;Ae++){let hn=Ot[Ae].image[Bt].image;yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae+1,0,0,hn.width,hn.height,dt,It,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae+1,Et,hn.width,hn.height,0,dt,It,hn.data)}}else{yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,dt,It,G[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Et,dt,It,G[Bt]);for(let Ae=0;Ae<Ot.length;Ae++){let Ye=Ot[Ae];yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae+1,0,0,dt,It,Ye.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ae+1,Et,dt,It,Ye.image[Bt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ct.__version=ot.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function zt(D,w,q,At,ot,ct){let lt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),et=E(q.internalFormat,lt,it,q.normalized,q.colorSpace),gt=n.get(w),Rt=n.get(q);if(Rt.__renderTarget=w,!gt.__hasExternalTextures){let G=Math.max(1,w.width>>ct),rt=Math.max(1,w.height>>ct);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,ct,et,G,rt,w.depth,0,lt,it,null):e.texImage2D(ot,ct,et,G,rt,0,lt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Rt.__webglTexture,0,Gt(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Rt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(D,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let At=w.depthTexture,ot=At&&At.isDepthTexture?At.type:null,ct=I(w.stencilBuffer,ot),lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(w),ct,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,D)}else{let At=w.textures;for(let ot=0;ot<At.length;ot++){let ct=At[ot],lt=r.convert(ct.format,ct.colorSpace),it=r.convert(ct.type),et=E(ct.internalFormat,lt,it,ct.normalized,ct.colorSpace);ut(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(w),et,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(w),et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(D,w,q){let At=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(w.depthTexture);ot.__renderTarget=w;let ct=At?w.depthTexture.image[0]:w.depthTexture.image;(!ot.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),At?z(w.depthTexture,0):N(w.depthTexture,0);let lt=ot.__webglTexture,it=Gt(w),et=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,gt=w.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===mi)ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,lt,0);else if(w.depthTexture.format===Mi)ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(D){let w=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let At=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),At){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,At.removeEventListener("dispose",ot)};At.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=At}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let At=0;At<6;At++)ae(w.__webglFramebuffer[At],D,At);else D.texture.mipmaps.length>0?ae(w.__webglFramebuffer[0],D,0):ae(w.__webglFramebuffer,D,0);else if(q){w.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[At]),w.__webglDepthbuffer[At]===void 0)w.__webglDepthbuffer[At]=i.createRenderbuffer(),ue(w.__webglDepthbuffer[At],D,!1);else{let ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ct)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ue(w.__webglDepthbuffer,D,!1);else{let ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(D,w,q){let At=n.get(D);w!==void 0&&zt(At.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ve(D)}function pe(D){let w=D.texture,q=n.get(D),At=n.get(w);D.addEventListener("dispose",S),v(D);let ot=D.textures,ct=D.isWebGLCubeRenderTarget===!0,lt=ot.length>1;if(lt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=w.version,o.memory.textures++),ct){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let et=0;et<w.mipmaps.length;et++)q.__webglFramebuffer[it][et]=i.createFramebuffer()}else q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)q.__webglFramebuffer[it]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(lt)for(let it=0,et=ot.length;it<et;it++){let gt=n.get(ot[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ut(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let et=ot[it];q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let gt=r.convert(et.format,et.colorSpace),Rt=r.convert(et.type),G=E(et.internalFormat,gt,Rt,et.normalized,et.colorSpace,D.isXRRenderTarget===!0),rt=Gt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,G,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),mt(i.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)zt(q.__webglFramebuffer[it][et],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,et);else zt(q.__webglFramebuffer[it],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let it=0,et=ot.length;it<et;it++){let gt=ot[it],Rt=n.get(gt),G=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Rt.__webglTexture),mt(G,gt),zt(q.__webglFramebuffer,D,gt,i.COLOR_ATTACHMENT0+it,G,0),_(gt)&&x(G)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,At.__webglTexture),mt(it,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)zt(q.__webglFramebuffer[et],D,w,i.COLOR_ATTACHMENT0,it,et);else zt(q.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,it,0);_(w)?x(it):w.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ve(D)}function Y(D){let w=D.textures;for(let q=0,At=w.length;q<At;q++){let ot=w[q];if(_(ot)&&ot.mipmapsAutoUpdate===!0){let ct=y(D),lt=n.get(ot).__webglTexture;e.bindTexture(ct,lt),x(ct),e.unbindTexture()}}}let Ce=[];function Xt(D){if(D.samples>0){if(ut(D)===!1){let w=D.textures,q=D.width,At=D.height,ot=i.COLOR_BUFFER_BIT,ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(D),it=w.length>1;if(it)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[gt]);let Rt=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,q,At,0,0,q,At,ot,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ce.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[gt]);let Rt=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Gt(D){return Math.min(s.maxSamples,D.samples)}function ut(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(D){let w=o.render.frame;c.get(D)!==w&&(c.set(D,w),D.update())}function Lt(D,w){let q=D.colorSpace,At=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Vs&&q!==Jn&&(Ie.getTransfer(q)===Se?(At!==nn||ot!==ne)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),w}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(A.width=D.naturalWidth||D.width,A.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(A.width=D.displayWidth,A.height=D.displayHeight):(A.width=D.width,A.height=D.height),A}this.allocateTextureUnit=tt,this.resetTextureUnits=k,this.getTextureUnits=J,this.setTextureUnits=Z,this.setTexture2D=N,this.setTexture2DArray=K,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=_e,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=ut,this.dispose=L}function py(i,t){function e(n,s=Jn){let r,o=Ie.getTransfer(s);if(n===ne)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===no)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===io)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===ch)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===er)return i.RGB;if(n===nn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===qe)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===An)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===xs||n===Wi||n===Ca||n===qi)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===cl||n===_s||n===nr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_s)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ir||n===sr||n===oo||n===ao||n===rr||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ir)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sr)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rr)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ji||n===ll||n===Al||n===hl||n===Es||n===ul||n===fl||n===dl||n===pl||n===gl||n===ml||n===Il||n===Cl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ji)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Es)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ys||n===_l||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ys)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===ho||n===or||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:gy,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,A=null,c=null,u=null,f=null,h=null,d=null,m=typeof XRWebGLBinding<"u",p=new Qh,g={},C=e.getContextAttributes(),_=null,x=null,y=[],E=[],I=new bt,M=null,v=null,B=new vn;B.viewport=new Fe;let b=new vn;b.viewport=new Fe;let S=[B,b],T=new tl,Q=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let N=y[H];return N===void 0&&(N=new Vr,y[H]=N),N.getTargetRaySpace()},this.getControllerGrip=function(H){let N=y[H];return N===void 0&&(N=new Vr,y[H]=N),N.getGripSpace()},this.getHand=function(H){let N=y[H];return N===void 0&&(N=new Vr,y[H]=N),N.getHandSpace()};function O(H){let N=E.indexOf(H.inputSource);if(N===-1)return;let K=y[N];K!==void 0&&(K.update(H.inputSource,H.frame,A||o),K.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",W);for(let H=0;H<y.length;H++){let N=E[H];N!==null&&(E[H]=null,y[H].disconnect(N))}Q=null,L=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(_),h=null,f=null,u=null,s=null,x=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(I.width,I.height,!1),v!==null){let H=v.camera;H.fov=v.fov,H.zoom=v.zoom,H.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(H){A=H},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",W),C.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,X=null,z=null;C.depth&&(z=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=C.stencil?Mi:mi,X=C.stencil?tr:Ai);let st={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new un(f.textureWidth,f.textureHeight,{format:nn,type:ne,depthTexture:new ki(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new un(h.framebufferWidth,h.framebufferHeight,{format:nn,type:ne,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),A=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(H){for(let N=0;N<H.removed.length;N++){let K=H.removed[N],X=E.indexOf(K);X>=0&&(E[X]=null,y[X].disconnect(K))}for(let N=0;N<H.added.length;N++){let K=H.added[N],X=E.indexOf(K);if(X===-1){for(let st=0;st<y.length;st++)if(st>=E.length){E.push(K),X=st;break}else if(E[st]===null){E[st]=K,X=st;break}if(X===-1)break}let z=y[X];z&&z.connect(K)}}function U(H,N){N===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(N.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let N=H.near,K=H.far;p.texture!==null&&(p.depthNear>0&&(N=p.depthNear),p.depthFar>0&&(K=p.depthFar)),T.near=b.near=B.near=N,T.far=b.far=B.far=K,(Q!==T.near||L!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),Q=T.near,L=T.far),T.layers.mask=H.layers.mask|6,B.layers.mask=T.layers.mask&-5,b.layers.mask=T.layers.mask&-3;let X=H.parent,z=T.cameras;U(T,X);for(let st=0;st<z.length;st++)U(z[st],X);T.projectionMatrix.copy(B.projectionMatrix),T.projectionMatrixInverse.copy(B.projectionMatrixInverse),v===null&&H.isPerspectiveCamera&&(v={camera:H,fov:H.fov,zoom:H.zoom}),k(H,T,X)};function k(H,N,K){K===null?H.matrix.copy(N.matrixWorld):(H.matrix.copy(K.matrixWorld),H.matrix.invert(),H.matrix.multiply(N.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(N.projectionMatrix),H.projectionMatrixInverse.copy(N.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=kr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(H){return g[H]};let J=null;function Z(H,N){if(c=N.getViewerPose(A||o),d=N,c!==null){let K=c.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let X=!1;K.length!==T.cameras.length&&(T.cameras.length=0,X=!0);for(let at=0;at<K.length;at++){let mt=K[at],St=null;if(h!==null)St=h.getViewport(mt);else{let xt=u.getViewSubImage(f,mt);St=xt.viewport,at===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let wt=S[at];wt===void 0&&(wt=new vn,wt.layers.enable(at),wt.viewport=new Fe,S[at]=wt),wt.matrix.fromArray(mt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(mt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(St.x,St.y,St.width,St.height),at===0&&(T.matrix.copy(wt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),X===!0&&T.cameras.push(wt)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let at=u.getDepthInformation(K[0]);at&&at.isValid&&at.texture&&p.init(at,s.renderState)}if(z&&z.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<K.length;at++){let mt=K[at].camera;if(mt){let St=g[mt];St||(St=new na,g[mt]=St);let wt=u.getCameraImage(mt);St.sourceTexture=wt}}}}for(let K=0;K<y.length;K++){let X=E[K],z=y[K];X!==null&&z!==void 0&&z.update(X,N,A||o)}J&&J(H,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),d=null}let tt=new zd;tt.setAnimationLoop(Z),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},Iy=new se,jd=new ie;jd.set(-1,0,0,0,1,0,0,0,1);function Cy(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,xh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,C,_,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,C,_):g.isSpriteMaterial?A(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let C=t.get(g),_=C.envMap,x=C.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,C,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*C,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,C){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let C=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,t,e,n){let s={},r={};function o(C,_){let x=_.program;n.uniformBlockBinding(C,x,s[C.id])}function a(C,_){let x=s[C.id];x===void 0&&(d(C),x=l(C),s[C.id]=x,C.addEventListener("dispose",p));let y=_.program;n.updateUBOMapping(C,y);let E=t.render.frame;r[C.id]!==E&&(A(C),r[C.id]=E)}function l(C){let _=i.createBuffer(),x=C.__size,y=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function A(C){let _=s[C.id],x=C.uniforms,y=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,I=x.length;E<I;E++){let M=x[E];if(Array.isArray(M))for(let v=0,B=M.length;v<B;v++)c(M[v],E,v,y);else c(M,E,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(C,_,x,y){if(f(C,_,x,y)===!0){let E=C.__offset,I=C.value;if(Array.isArray(I)){let M=0;for(let v=0;v<I.length;v++){let B=I[v],b=m(B,!0);u(B,C.__data,M),M+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else u(I,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,C.__data)}}function u(C,_,x){typeof C=="number"||typeof C=="boolean"?_[x]=C:C.isMatrix3?(_[x]=C.elements[0],_[x+1]=C.elements[1],_[x+2]=C.elements[2],_[x+3]=0,_[x+4]=C.elements[3],_[x+5]=C.elements[4],_[x+6]=C.elements[5],_[x+7]=0,_[x+8]=C.elements[6],_[x+9]=C.elements[7],_[x+10]=C.elements[8],_[x+11]=0):ArrayBuffer.isView(C)?_.set(C.subarray(0,_.length-x),x):C.toArray(_,x)}function f(C,_,x,y){let E=C.value,I=_+"_"+x;if(Array.isArray(E)){y[I]===void 0&&(y[I]=[]);let M=y[I],v=!1;for(let B=0;B<E.length;B++)h(E[B],M,B)===!0&&(v=!0);return v}return h(E,y,I)}function h(C,_,x){if(_[x]===void 0)return typeof C=="number"||typeof C=="boolean"?_[x]=C:ArrayBuffer.isView(C)?_[x]=C.slice():_[x]=C.clone(),!0;{let y=_[x];if(typeof C=="number"||typeof C=="boolean"){if(y!==C)return _[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(y.equals(C)===!1)return y.copy(C),!0}}return!1}function d(C){let _=C.uniforms,x=0,y=16;for(let I=0,M=_.length;I<M;I++){let v=Array.isArray(_[I])?_[I]:[_[I]];for(let B=0,b=v.length;B<b;B++){let S=v[B],T=Array.isArray(S.value)?S.value:[S.value],Q=Array.isArray(_[I])||Array.isArray(S.value),L=x;for(let P=0,W=T.length;P<W;P++){let U=T[P],k=m(U,Q),J=x%y,Z=J%k.boundary,tt=J+Z;x+=Z,tt!==0&&y-tt<k.storage&&(x+=y-tt),P===0&&(L=x),x+=k.storage}let O=S.type==="int"?Int32Array:S.type==="uint"?Uint32Array:Float32Array;S.__data=new O((x-L)/Float32Array.BYTES_PER_ELEMENT),S.__offset=L}}let E=x%y;return E>0&&(x+=y-E),C.__size=x,C.__cache={},this}function m(C,_){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",C),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(C){let _=C.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Ey(){return vi===null&&(vi=new Ue(_y,16,16,An,en),vi.name="DFG_LUT",vi.minFilter=he,vi.magFilter=he,vi.wrapS=oi,vi.wrapT=oi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var wl=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:A=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=ne}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=h,p=new Set([al,ol,rl]),g=new Set([ne,Ai,Yi,tr,il,sl]),C=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,E=null,I=[],M=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1,S=null,T=null,Q=null,L=null;this._outputColorSpace=de;let O=0,P=0,W=null,U=-1,k=null,J=new Fe,Z=new Fe,tt=null,H=new Ct(0),N=0,K=e.width,X=e.height,z=1,st=null,ht=null,at=new Fe(0,0,K,X),mt=new Fe(0,0,K,X),St=!1,wt=new xi,xt=new Qc,Kt=!1,vt=!1,zt=new se,ue=new F,ae=new Fe,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function pe(){return W===null?z:1}let Y=n;function Ce(R,V){return e.getContext(R,V)}let Xt,Gt,ut,Vt,Lt,Nt,D,w,q,At,ot,ct,lt,it,et,gt,Rt,G,rt,dt,It,Et,yt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:A,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),Y===null){let V="webgl2";if(Y=Ce(V,R),Y===null)throw Ce(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(R){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),$t("WebGLRenderer: "+R.message),R}function Yt(){Xt=new Q_(Y),Xt.init(),It=new py(Y,Xt),Gt=new E_(Y,Xt,t,It),ut=new fy(Y,Xt),Gt.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),T=Y.createFramebuffer(),Q=Y.createFramebuffer(),L=Y.createFramebuffer(),Vt=new N_(Y),Lt=new $E,Nt=new dy(Y,Xt,ut,Lt,Gt,It,Vt),D=new D_(B),w=new L1(Y),Et=new x_(Y,w),q=new F_(Y,w,Vt,Et),At=new P_(Y,q,w,Et,Vt),G=new U_(Y,Gt,Nt),et=new y_(Lt),ot=new jE(B,D,Xt,Gt,Et,et),ct=new Cy(B,Lt),lt=new ey,it=new ay(Xt),Rt=new C_(B,D,ut,At,d,l),gt=new uy(B,At,Gt),yt=new xy(Y,Vt,Gt,ut),rt=new __(Y,Xt,Vt),dt=new L_(Y,Xt,Vt),Vt.programs=ot.programs,B.capabilities=Gt,B.extensions=Xt,B.properties=Lt,B.renderLists=lt,B.shadowMap=gt,B.state=ut,B.info=Vt}m!==ne&&(v=new G_(m,e.width,e.height,a,s,r));let ft=new Fh(B,Y);this.xr=ft,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=Xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R===void 0||R===z||(z=R,this.setSize(K,X,!1))},this.getSize=function(R){return R.set(K,X)},this.setSize=function(R,V,nt=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,X=V,e.width=Math.floor(R*z),e.height=Math.floor(V*z),nt===!0&&(e.style.width=R+"px",e.style.height=V+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(K*z,X*z).floor()},this.setDrawingBufferSize=function(R,V,nt){K=R,X=V,z=nt,e.width=Math.floor(R*nt),e.height=Math.floor(V*nt),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(m===ne){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,V,nt,j){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,V,nt,j),ut.viewport(J.copy(at).multiplyScalar(pe()).round())},this.getScissor=function(R){return R.copy(mt)},this.setScissor=function(R,V,nt,j){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,V,nt,j),ut.scissor(Z.copy(mt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){ut.setScissorTest(St=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,nt=!0){let j=0;if(R){let $=!1;if(W!==null){let _t=W.texture.format;$=p.has(_t)}if($){let _t=W.texture.type,Pt=g.has(_t),Mt=Rt.getClearColor(),Dt=Rt.getClearAlpha(),Wt=Mt.r,ee=Mt.g,xe=Mt.b;Pt?(C[0]=Wt,C[1]=ee,C[2]=xe,C[3]=Dt,Y.clearBufferuiv(Y.COLOR,0,C)):(_[0]=Wt,_[1]=ee,_[2]=xe,_[3]=Dt,Y.clearBufferiv(Y.COLOR,0,_))}else j|=Y.COLOR_BUFFER_BIT}V&&(j|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Y.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),S=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),v!==null&&v.dispose(),Rt.dispose(),lt.dispose(),it.dispose(),Nt.dispose(),Lt.dispose(),D.dispose(),At.dispose(),q.dispose(),Et.dispose(),yt.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",kn),ft.removeEventListener("sessionend",os),ui.stop()};function ce(R){R.preventDefault(),Wo("WebGLRenderer: Context Lost."),b=!0}function Ot(){Wo("WebGLRenderer: Context Restored."),b=!1;let R=Vt.autoReset,V=gt.enabled,nt=gt.autoUpdate,j=gt.needsUpdate,$=gt.type;Yt(),Vt.autoReset=R,gt.enabled=V,gt.autoUpdate=nt,gt.needsUpdate=j,gt.type=$}function Bt(R){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ae(R){let V=R.target;V.removeEventListener("dispose",Ae),Ye(V)}function Ye(R){hn(R),Lt.remove(R)}function hn(R){let V=Lt.get(R).programs;V!==void 0&&(V.forEach(function(nt){ot.releaseProgram(nt)}),(R.isShaderMaterial||R.isNodeMaterial)&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,nt,j,$,_t){V===null&&(V=ve);let Pt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Mt=uA(R,V,nt,j,$);ut.setMaterial(j,Pt);let Dt=nt.index,Wt=1;if(j.wireframe===!0){if(Dt=q.getWireframeAttribute(nt),Dt===void 0)return;Wt=2}let ee=nt.drawRange,xe=nt.attributes.position,Ht=ee.start*Wt,me=(ee.start+ee.count)*Wt;_t!==null&&(Ht=Math.max(Ht,_t.start*Wt),me=Math.min(me,(_t.start+_t.count)*Wt)),Dt!==null?(Ht=Math.max(Ht,0),me=Math.min(me,Dt.count)):xe!=null&&(Ht=Math.max(Ht,0),me=Math.min(me,xe.count));let We=me-Ht;if(We<0||We===1/0)return;Et.setup($,j,Mt,nt,Dt);let Ne,Qe=rt;if(Dt!==null&&(Ne=w.get(Dt),Qe=dt,Qe.setIndex(Ne)),$.isMesh)j.wireframe===!0?(ut.setLineWidth(j.wireframeLinewidth*pe()),Qe.setMode(Y.LINES)):Qe.setMode(Y.TRIANGLES);else if($.isLine){let gn=j.linewidth;gn===void 0&&(gn=1),ut.setLineWidth(gn*pe()),$.isLineSegments?Qe.setMode(Y.LINES):$.isLineLoop?Qe.setMode(Y.LINE_LOOP):Qe.setMode(Y.LINE_STRIP)}else $.isPoints?Qe.setMode(Y.POINTS):$.isSprite&&Qe.setMode(Y.TRIANGLES);if($.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Qe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let gn=$._multiDrawStarts,kt=$._multiDrawCounts,yn=$._multiDrawCount,Be=Dt?w.get(Dt).bytesPerElement:1,Us=Lt.get(j).currentProgram.getUniforms();for(let mn=0;mn<yn;mn++)Us.setValue(Y,"_gl_DrawID",mn),Qe.render(gn[mn]/Be,kt[mn])}else if($.isInstancedMesh)Qe.renderInstances(Ht,We,$.count);else if(nt.isInstancedBufferGeometry){let gn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,kt=Math.min(nt.instanceCount,gn);Qe.renderInstances(Ht,We,kt)}else Qe.render(Ht,We)};function Qo(R,V,nt,j){S!==null&&R.isNodeMaterial&&S.setObject(j,R),Kt===!0&&et.setState(R,nt,!1),R.transparent===!0&&R.side===re&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,Ln(R,V,j),R.side=Dn,R.needsUpdate=!0,Ln(R,V,j),R.side=re):Ln(R,V,j)}this.compile=function(R,V,nt=null){nt===null&&(nt=R),S!==null&&S.renderStart(R,V,nt),E=it.get(nt),E.init(V),M.push(E),nt.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),R!==nt&&R.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),S!==null&&S.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,Kt=et.init(this.clippingPlanes,vt),Kt===!0&&et.setGlobalState(this.clippingPlanes,V),S!==null&&gt.render(E.state.shadowsArray,nt,V);let j=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _t=$.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){let Mt=_t[Pt];Qo(Mt,nt,V,$),j.add(Mt)}else Qo(_t,nt,V,$),j.add(_t)}),E=M.pop(),S!==null&&S.renderEnd(),j},this.compileAsync=function(R,V,nt=null){let j=this.compile(R,V,nt);return new Promise($=>{function _t(){if(j.forEach(function(Pt){let Dt=Lt.get(Pt).currentProgram;(Dt===void 0||Dt.isReady())&&j.delete(Pt)}),j.size===0){$(R);return}setTimeout(_t,10)}Xt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let rs=null;function gr(R){rs&&rs(R)}function kn(){ui.stop()}function os(){ui.start()}let ui=new zd;ui.setAnimationLoop(gr),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(R){rs=R,ft.setAnimationLoop(R),R===null?ui.stop():ui.start()},ft.addEventListener("sessionstart",kn),ft.addEventListener("sessionend",os),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S!==null&&S.renderStart(R,V);let nt=ft.enabled===!0&&ft.isPresenting===!0,j=v!==null&&(W===null||nt)&&v.begin(B,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(V),V=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,V,W),E=it.get(R,M.length),E.init(V),E.state.textureUnits=Nt.getTextureUnits(),M.push(E),zt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?xt.setFromArrayCamera(V):wt.setFromProjectionMatrix(zt,Hn,V.reversedDepth),vt=this.localClippingEnabled,Kt=et.init(this.clippingPlanes,vt),y=lt.get(R,I.length),y.init(),I.push(y),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Pt=B.xr.getDepthSensingMesh();Pt!==null&&Ls(Pt,V,-1/0,B.sortObjects)}Ls(R,V,0,B.sortObjects),y.finish(),S!==null&&S.updateLights(E.state.lightsArray),B.sortObjects===!0&&y.sort(st,ht),_e=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,_e&&Rt.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&et.beginShadows();let $=E.state.shadowsArray;if(gt.render($,R,V),Kt===!0&&et.endShadows(),(j&&v.hasRenderPass())===!1){let Pt=y.opaque,Mt=y.transmissive;if(E.setupLights(),V.isArrayCamera){let Dt=V.cameras;if(Mt.length>0)for(let Wt=0,ee=Dt.length;Wt<ee;Wt++){let xe=Dt[Wt];za(Pt,Mt,R,xe)}_e&&Rt.render(R);for(let Wt=0,ee=Dt.length;Wt<ee;Wt++){let xe=Dt[Wt];ka(y,R,xe,xe.viewport)}}else Mt.length>0&&za(Pt,Mt,R,V),_e&&Rt.render(R),ka(y,R,V)}W!==null&&P===0&&(Nt.updateMultisampleRenderTarget(W),Nt.updateRenderTargetMipmap(W)),j&&v.end(B),R.isScene===!0&&R.onAfterRender(B,R,V),Et.resetDefaultState(),U=-1,k=null,M.pop(),M.length>0?(E=M[M.length-1],Nt.setTextureUnits(E.state.textureUnits),Kt===!0&&et.setGlobalState(B.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?y=I[I.length-1]:y=null,S!==null&&S.renderEnd()};function Ls(R,V,nt,j){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)nt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Pt=V.isArrayCamera?xt:wt;if(!R.frustumCulled||R.intersectsFrustum(Pt)){j&&ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(zt);let Mt=At.update(R),Dt=R.material;Dt.visible&&y.push(R,Mt,Dt,nt,ae.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Pt=V.isArrayCamera?xt:wt;if(!R.frustumCulled||R.intersectsFrustum(Pt)){let Mt=At.update(R),Dt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ae.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ae.copy(Mt.boundingSphere.center)),ae.applyMatrix4(R.matrixWorld).applyMatrix4(zt)),Array.isArray(Dt)){let Wt=Mt.groups;for(let ee=0,xe=Wt.length;ee<xe;ee++){let Ht=Wt[ee],me=Dt[Ht.materialIndex];me&&me.visible&&y.push(R,Mt,me,nt,ae.z,Ht,V)}}else Dt.visible&&y.push(R,Mt,Dt,nt,ae.z,null,V)}}}let _t=R.children;for(let Pt=0,Mt=_t.length;Pt<Mt;Pt++)Ls(_t[Pt],V,nt,j)}function ka(R,V,nt,j){let{opaque:$,transmissive:_t,transparent:Pt}=R;E.setupLightsView(nt),Kt===!0&&et.setGlobalState(B.clippingPlanes,nt),j&&ut.viewport(J.copy(j)),$.length>0&&$n($,V,nt),_t.length>0&&$n(_t,V,nt),Pt.length>0&&$n(Pt,V,nt),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function za(R,V,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Ht=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new un(1,1,{generateMipmaps:!0,type:Ht?en:ne,minFilter:Pe,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let _t=E.state.transmissionRenderTarget[j.id],Pt=j.viewport||J;_t.setSize(Pt.z*B.transmissionResolutionScale,Pt.w*B.transmissionResolutionScale);let Mt=B.getRenderTarget(),Dt=B.getActiveCubeFace(),Wt=B.getActiveMipmapLevel();B.setRenderTarget(_t),B.getClearColor(H),N=B.getClearAlpha(),N<1&&B.setClearColor(16777215,.5),B.clear(),_e&&Rt.render(nt);let ee=B.toneMapping;B.toneMapping=Ei;let xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),Kt===!0&&et.setGlobalState(B.clippingPlanes,j),$n(R,nt,j),Nt.updateMultisampleRenderTarget(_t),Nt.updateRenderTargetMipmap(_t),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let me=0,We=V.length;me<We;me++){let Ne=V[me],{object:Qe,geometry:gn,material:kt,group:yn}=Ne;if(kt.side===re&&Qe.layers.test(j.layers)){let Be=kt.side;kt.side=tn,kt.needsUpdate=!0,Ns(Qe,nt,j,gn,kt,yn),kt.side=Be,kt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Nt.updateMultisampleRenderTarget(_t),Nt.updateRenderTargetMipmap(_t))}B.setRenderTarget(Mt,Dt,Wt),B.setClearColor(H,N),xe!==void 0&&(j.viewport=xe),B.toneMapping=ee}function $n(R,V,nt){let j=V.isScene===!0?V.overrideMaterial:null;for(let $=0,_t=R.length;$<_t;$++){let Pt=R[$],{object:Mt,geometry:Dt,group:Wt}=Pt,ee=Pt.material;ee.allowOverride===!0&&j!==null&&(ee=j),Mt.layers.test(nt.layers)&&Ns(Mt,V,nt,Dt,ee,Wt)}}function Ns(R,V,nt,j,$,_t){S!==null&&$.isNodeMaterial&&S.setObject(R,$),R.onBeforeRender(B,V,nt,j,$,_t),R.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(B,V,nt,j,R,_t),$.transparent===!0&&$.side===re&&$.forceSinglePass===!1?($.side=tn,$.needsUpdate=!0,B.renderBufferDirect(nt,V,j,$,R,_t),$.side=Dn,$.needsUpdate=!0,B.renderBufferDirect(nt,V,j,$,R,_t),$.side=re):B.renderBufferDirect(nt,V,j,$,R,_t),R.onAfterRender(B,V,nt,j,$,_t)}function Di(R){let V=0;for(let nt of R)nt.texture!==null&&V++;return V}function Ln(R,V,nt){V.isScene!==!0&&(V=ve);let j=Lt.get(R),$=E.state.lights,_t=E.state.shadowsArray,Pt=$.state.version,Mt=ot.getParameters(R,$.state,_t,V,nt,E.state.lightProbeGridArray),Dt=ot.getProgramCacheKey(Mt),Wt=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let ee=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=D.get(R.envMap||j.environment,ee),j.envMapRotation=j.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",Ae),Wt=new Map,j.programs=Wt,j.programVariants=new Map);let xe=Wt.get(Dt);if(xe!==void 0){if(j.currentProgram===xe&&j.lightsStateVersion===Pt)return Tn(R,Mt),xe}else Mt.uniforms=ot.getUniforms(R),S!==null&&R.isNodeMaterial&&S.build(R,nt,Mt),R.onBeforeCompile(Mt,B),xe=ot.acquireProgram(Mt,Dt),Wt.set(Dt,xe),j.uniforms=Mt.uniforms;let Ht=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=et.uniform),Tn(R,Mt),j.needsLights=qt(R),j.lightsStateVersion=Pt,j.needsLights&&(Ht.ambientLightColor.value=$.state.ambient,Ht.sunLights.value=$.state.sun,Ht.sunLightShadows.value=$.state.sunShadow,Ht.directionalLights.value=$.state.directional,Ht.directionalLightShadows.value=$.state.directionalShadow,Ht.spotLights.value=$.state.spot,Ht.spotLightShadows.value=$.state.spotShadow,Ht.rectAreaLights.value=$.state.rectArea,Ht.ltc_1.value=$.state.rectAreaLTC1,Ht.ltc_2.value=$.state.rectAreaLTC2,Ht.pointLights.value=$.state.point,Ht.pointLightShadows.value=$.state.pointShadow,Ht.hemisphereLights.value=$.state.hemi,Ht.sunShadowMatrix.value=$.state.sunShadowMatrix,Ht.sunShadowCascade.value=$.state.sunShadowCascade,Ht.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ht.spotLightMatrix.value=$.state.spotLightMatrix,Ht.spotLightMap.value=$.state.spotLightMap,Ht.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=Di(E.state.lightProbeGridArray),j.currentProgram=xe,j.uniformsList=null,xe}function Ha(R,V,nt,j,$){let _t=Lt.get(R),Pt=_t.currentProgram.id+","+j+","+$,Mt=_t.programVariants.get(Pt);return Mt===void 0?(Mt=Ln(R,V,nt),_t.programVariants.set(Pt,Mt)):(_t.currentProgram=Mt,_t.uniformsList=null,_t.outputColorSpace=j,_t.toneMapping=$),Mt}function Fo(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=po.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Tn(R,V){let nt=Lt.get(R);nt.outputColorSpace=V.outputColorSpace,nt.batching=V.batching,nt.batchingColor=V.batchingColor,nt.instancing=V.instancing,nt.instancingColor=V.instancingColor,nt.instancingMorph=V.instancingMorph,nt.skinning=V.skinning,nt.morphTargets=V.morphTargets,nt.morphNormals=V.morphNormals,nt.morphColors=V.morphColors,nt.morphTargetsCount=V.morphTargetsCount,nt.numClippingPlanes=V.numClippingPlanes,nt.numIntersection=V.numClipIntersection,nt.vertexAlphas=V.vertexAlphas,nt.vertexTangents=V.vertexTangents,nt.toneMapping=V.toneMapping}function uA(R,V,nt,j,$){V.isScene!==!0&&(V=ve),Nt.resetTextureUnits();let _t=V.fog,Pt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Mt=W===null?B.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ie.workingColorSpace,Dt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Wt=D.get(j.envMap||Pt,Dt),ee=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,xe=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!nt.morphAttributes.position,me=!!nt.morphAttributes.normal,We=!!nt.morphAttributes.color,Ne=Ei;j.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ne=B.toneMapping);let Qe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,gn=Qe!==void 0?Qe.length:0,kt=Lt.get(j),yn=E.state.lights;if(Kt===!0&&(vt===!0||R!==k)){let Ge=R===k&&j.id===U;et.setState(j,R,Ge)}let Be=!1,Us=!1;j.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==yn.state.version||$.isBatchedMesh&&kt.batching===!1||!$.isBatchedMesh&&kt.batching===!0||$.isBatchedMesh&&kt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&kt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&kt.instancing===!1||!$.isInstancedMesh&&kt.instancing===!0||$.isSkinnedMesh&&kt.skinning===!1||!$.isSkinnedMesh&&kt.skinning===!0||$.isInstancedMesh&&kt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&kt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&kt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&kt.instancingMorph===!1&&$.morphTexture!==null||kt.envMap!==Wt||j.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==et.numPlanes||kt.numIntersection!==et.numIntersection)||kt.vertexAlphas!==ee||kt.vertexTangents!==xe||kt.morphTargets!==Ht||kt.morphNormals!==me||kt.morphColors!==We||kt.morphTargetsCount!==gn||kt.numLightProbeGrids!==Di(E.state.lightProbeGridArray)?Be=!0:(kt.outputColorSpace!==Mt||kt.toneMapping!==Ne)&&(Us=!0):(Be=!0,kt.__version=j.version);let mn=kt.currentProgram;(Be===!0||Us===!0)&&(mn=Us===!0?Ha(j,V,$,Mt,Ne):Ln(j,V,$),S&&j.isNodeMaterial&&S.onUpdateProgram(j,mn,kt));let Ka=!1,as=!1,Ps=!1,ye=mn.getUniforms(),an=kt.uniforms;if(ut.useProgram(mn.program)&&(Ka=!0,as=!0,Ps=!0),j.id!==U&&(U=j.id,as=!0),Ka||k!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(Y,"projectionMatrix",R.projectionMatrix),ye.setValue(Y,"viewMatrix",R.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(Y,ue.setFromMatrixPosition(R.matrixWorld)),Gt.logarithmicDepthBuffer&&ye.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,as=!0,Ps=!0)}if(kt.needsLights&&(yn.state.sunShadowMap.length>0&&ye.setValue(Y,"sunShadowMap",yn.state.sunShadowMap,Nt),yn.state.directionalShadowMap.length>0&&ye.setValue(Y,"directionalShadowMap",yn.state.directionalShadowMap,Nt),yn.state.spotShadowMap.length>0&&ye.setValue(Y,"spotShadowMap",yn.state.spotShadowMap,Nt),yn.state.pointShadowMap.length>0&&ye.setValue(Y,"pointShadowMap",yn.state.pointShadowMap,Nt)),$.isSkinnedMesh){ye.setOptional(Y,$,"bindMatrix"),ye.setOptional(Y,$,"bindMatrixInverse");let Ge=$.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(Y,"boneTexture",Ge.boneTexture,Nt))}$.isBatchedMesh&&(ye.setOptional(Y,$,"batchingTexture"),ye.setValue(Y,"batchingTexture",$._matricesTexture,Nt),ye.setOptional(Y,$,"batchingIdTexture"),ye.setValue(Y,"batchingIdTexture",$._indirectTexture,Nt),ye.setOptional(Y,$,"batchingColorTexture"),$._colorsTexture!==null&&ye.setValue(Y,"batchingColorTexture",$._colorsTexture,Nt));let ti=nt.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&G.update($,nt,mn),(as||kt.receiveShadow!==$.receiveShadow)&&(kt.receiveShadow=$.receiveShadow,ye.setValue(Y,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Ey()),as){if(ye.setValue(Y,"toneMappingExposure",B.toneMappingExposure),kt.needsLights&&Va(an,Ps),_t&&j.fog===!0&&ct.refreshFogUniforms(an,_t),ct.refreshMaterialUniforms(an,j,z,X,E.state.transmissionRenderTarget[R.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ge=x,je=0;for(let fi of E.state.lightProbeGridArray)fi.texture!==null&&(Ge.textures[je]=fi.texture,Ge.min[je]=fi.boundingBox.min,Ge.max[je]=fi.boundingBox.max,Ge.resolution[je]=fi.resolution,Ge.intensity[je]=fi.intensity,je++);for(let fi in Ge)Ge[fi].length=je;an.probesSH.value=Ge.textures,an.probesMin.value=Ge.min,an.probesMax.value=Ge.max,an.probesResolution.value=Ge.resolution,an.probesIntensity.value=Ge.intensity}po.upload(Y,Fo(kt),an,Nt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(po.upload(Y,Fo(kt),an,Nt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(Y,"center",$.center),ye.setValue(Y,"modelViewMatrix",$.modelViewMatrix),ye.setValue(Y,"normalMatrix",$.normalMatrix),ye.setValue(Y,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){let Ge=j.uniformsGroups;for(let je=0,fi=Ge.length;je<fi;je++){let Wu=Ge[je];yt.update(Wu,mn),yt.bind(Wu,mn)}}return mn}function Va(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function qt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,V,nt){let j=Lt.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Lt.get(R.texture).__webglTexture=V,Lt.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let nt=Lt.get(R);nt.__webglFramebuffer=V,nt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,nt=0){W=R,O=V,P=nt;let j=null,$=!1,_t=!1;if(R){let Mt=Lt.get(R);if(Mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(Y.FRAMEBUFFER,Mt.__webglFramebuffer),J.copy(R.viewport),Z.copy(R.scissor),tt=R.scissorTest,ut.viewport(J),ut.scissor(Z),ut.setScissorTest(tt),U=-1;return}else if(Mt.__webglFramebuffer===void 0)Nt.setupRenderTarget(R);else if(Mt.__hasExternalTextures)Nt.rebindTextures(R,Lt.get(R.texture).__webglTexture,Lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ee=R.depthTexture;if(Mt.__boundDepthTexture!==ee){if(ee!==null&&Lt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(R)}}let Dt=R.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(_t=!0);let Wt=Lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?j=Wt[V][nt]:j=Wt[V],$=!0):R.samples>0&&Nt.useMultisampledRTT(R)===!1?j=Lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?j=Wt[nt]:j=Wt,J.copy(R.viewport),Z.copy(R.scissor),tt=R.scissorTest}else J.copy(at).multiplyScalar(z).round(),Z.copy(mt).multiplyScalar(z).round(),tt=St;if(nt!==0&&(j=T),ut.bindFramebuffer(Y.FRAMEBUFFER,j)&&ut.drawBuffers(R,j),ut.viewport(J),ut.scissor(Z),ut.setScissorTest(tt),$){let Mt=Lt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,Mt.__webglTexture,nt)}else if(_t){let Mt=V;for(let Dt=0;Dt<R.textures.length;Dt++){let Wt=Lt.get(R.textures[Dt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Dt,Wt.__webglTexture,nt,Mt)}}else if(R!==null&&nt!==0){let Mt=Lt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mt.__webglTexture,nt)}U=-1};function te(R){let V=Lt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Gt.textureFormatReadable(R.format),V.__typeReadable=Gt.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,nt,j,$,_t,Pt,Mt=0){if(!(R&&R.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Wt=ut.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ut.bindFramebuffer(Y.READ_FRAMEBUFFER,Dt);try{let ee=R.textures[Mt],xe=ee.format,Ht=ee.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Mt);let me=te(ee);if(me.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-j&&nt>=0&&nt<=R.height-$&&Y.readPixels(V,nt,j,$,It.convert(xe),It.convert(Ht),_t)}finally{ut.bindFramebuffer(Y.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,V,nt,j,$,_t,Pt,Mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(V>=0&&V<=R.width-j&&nt>=0&&nt<=R.height-$){let Wt=ut.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ut.bindFramebuffer(Y.READ_FRAMEBUFFER,Dt);let ee=R.textures[Mt],xe=ee.format,Ht=ee.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Mt);let me=te(ee);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,We),Y.bufferData(Y.PIXEL_PACK_BUFFER,_t.byteLength,Y.STREAM_READ),Y.readPixels(V,nt,j,$,It.convert(xe),It.convert(Ht),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(Y.READ_FRAMEBUFFER,Wt);let Ne=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await pd(Y,Ne,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,We),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,_t),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(We),Y.deleteSync(Ne),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,nt=0){let j=Math.pow(2,-nt),$=Math.floor(R.image.width*j),_t=Math.floor(R.image.height*j),Pt=V!==null?V.x:0,Mt=V!==null?V.y:0;Nt.setTexture2D(R,0),ut.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,nt,0,0,Pt,Mt,$,_t),ut.unbindTexture()},this.copyTextureToTexture=function(R,V,nt=null,j=null,$=0,_t=0){let Pt,Mt,Dt,Wt,ee,xe,Ht,me,We,Ne=R.isCompressedTexture?R.mipmaps[_t]:R.image;if(nt!==null)Pt=nt.max.x-nt.min.x,Mt=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Wt=nt.min.x,ee=nt.min.y,xe=nt.isBox3?nt.min.z:0;else{let ye=Math.pow(2,-$);Pt=Math.floor(R.width*ye),Mt=Math.floor(R.height*ye),R.isDataArrayTexture?Dt=Ne.depth:R.isData3DTexture?Dt=Math.floor(Ne.depth*ye):Dt=1,Wt=0,ee=0,xe=0}j!==null?(Ht=j.x,me=j.y,We=j.z):(Ht=0,me=0,We=0);let Qe=It.convert(V.format),gn=It.convert(V.type),kt;V.isData3DTexture?(Nt.setTexture3D(V,0),kt=Y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Nt.setTexture2DArray(V,0),kt=Y.TEXTURE_2D_ARRAY):(Nt.setTexture2D(V,0),kt=Y.TEXTURE_2D),ut.activeTexture(Y.TEXTURE0),ut.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,V.flipY),ut.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ut.pixelStorei(Y.UNPACK_ALIGNMENT,V.unpackAlignment);let yn=ut.getParameter(Y.UNPACK_ROW_LENGTH),Be=ut.getParameter(Y.UNPACK_IMAGE_HEIGHT),Us=ut.getParameter(Y.UNPACK_SKIP_PIXELS),mn=ut.getParameter(Y.UNPACK_SKIP_ROWS),Ka=ut.getParameter(Y.UNPACK_SKIP_IMAGES);ut.pixelStorei(Y.UNPACK_ROW_LENGTH,Ne.width),ut.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ne.height),ut.pixelStorei(Y.UNPACK_SKIP_PIXELS,Wt),ut.pixelStorei(Y.UNPACK_SKIP_ROWS,ee),ut.pixelStorei(Y.UNPACK_SKIP_IMAGES,xe);let as=R.isDataArrayTexture||R.isData3DTexture,Ps=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let ye=Lt.get(R),an=Lt.get(V),ti=Lt.get(ye.__renderTarget),Ge=Lt.get(an.__renderTarget);ut.bindFramebuffer(Y.READ_FRAMEBUFFER,ti.__webglFramebuffer),ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let je=0;je<Dt;je++)as&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Lt.get(R).__webglTexture,$,xe+je),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Lt.get(V).__webglTexture,_t,We+je)),Y.blitFramebuffer(Wt,ee,Wt+Pt,ee+Mt,Ht,me,Ht+Pt,me+Mt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ut.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Lt.has(R)){let ye=Lt.get(R),an=Lt.get(V);ut.bindFramebuffer(Y.READ_FRAMEBUFFER,Q),ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,L);for(let ti=0;ti<Dt;ti++)as?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ye.__webglTexture,$,xe+ti):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ye.__webglTexture,$),Ps?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,an.__webglTexture,_t,We+ti):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,an.__webglTexture,_t),$!==0?Y.blitFramebuffer(Wt,ee,Wt+Pt,ee+Mt,Ht,me,Ht+Pt,me+Mt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ps?Y.copyTexSubImage3D(kt,_t,Ht,me,We+ti,Wt,ee,Pt,Mt):Y.copyTexSubImage2D(kt,_t,Ht,me,Wt,ee,Pt,Mt);ut.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ps?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(kt,_t,Ht,me,We,Pt,Mt,Dt,Qe,gn,Ne.data):V.isCompressedArrayTexture?Y.compressedTexSubImage3D(kt,_t,Ht,me,We,Ne.width,Ne.height,Dt,Qe,Ne.data):Y.texSubImage3D(kt,_t,Ht,me,We,Pt,Mt,Dt,Qe,gn,Ne):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,_t,Ht,me,Pt,Mt,Qe,gn,Ne.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,_t,Ht,me,Ne.width,Ne.height,Qe,Ne.data):Y.texSubImage2D(Y.TEXTURE_2D,_t,Ht,me,Pt,Mt,Qe,gn,Ne);ut.pixelStorei(Y.UNPACK_ROW_LENGTH,yn),ut.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Be),ut.pixelStorei(Y.UNPACK_SKIP_PIXELS,Us),ut.pixelStorei(Y.UNPACK_SKIP_ROWS,mn),ut.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ka),_t===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Y.generateMipmap(kt),ut.unbindTexture()},this.initRenderTarget=function(R){Lt.get(R).__webglFramebuffer===void 0&&Nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Nt.setTextureCube(R,0):R.isData3DTexture?Nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Nt.setTexture2DArray(R,0):Nt.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){O=0,P=0,W=null,ut.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Lh=new F(0,.344,-.51),$d=new F(0,.868,-.395).sub(Lh).normalize();function Rl(){let i=new Me,t=new F,e=new Me;function n(o){i.setFromAxisAngle($d,Math.atan2(Math.sin(o),$d.y*Math.cos(o))),t.copy(Lh).applyQuaternion(i).negate().add(Lh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function yy(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new pn(i);return n.anisotropy=2,n}function tp(i,t,e){let n=yy();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,l){r.call(this,a,l),a.uniforms.bikeSky={value:t},a.uniforms.bikeInk={value:n},a.uniforms.bikeWeather=e;let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)}}}async function Io(i,t){let e=new Xs;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Nh(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),l=i.index.array,A=(n.length-1)*(e/s)*6,c=new l.constructor(l.length+a*A);c.set(l);let u=l.length;for(let f=0;f<a;f++)for(let h=1;h<n.length;h++){let d=(f*t+n[h-1])*o,m=(f*t+n[h])*o;for(let p=0;p<e;p+=s){let g=r?p+s:(p+s)%e;c.set(r?[d+p,d+g,m+p,m+p,d+g,m+g]:[d+p,m+p,m+g,m+g,d+g,d+p],u),u+=6}}i.setIndex(new Jt(c,1)),i.setDrawRange(0,l.length),i.userData.shadowStart=l.length,i.userData.shadowIndices=A}function ep(i){Nh(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Nh(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function Dl(i,t,e,n){let s=i.geometry;Nh(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,l;i.onBeforeShadow=()=>{l=s.drawRange.count,s.setDrawRange(o,Math.round(l/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,l)}var My=[[0,460,0],[14480,15520,15e3],[36480,37520,37e3],[64480,65032,65e3]];function Sn(i){return My.some(([t,e])=>i>=t&&i<e)}function np(i,t,e){let n=[],s=[],r=[],o=[],a=new Ct(11252149),l=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(_=>_.map(x=>new Ct(x))),A=new F;function c(_,x){return new F(x*(t(_)-.24),0,0).applyMatrix4(i(_))}function u(_,x,y,E,I,M,v){A.lerpVectors(_,x,y);let B=E/Math.hypot(x.z-_.z,x.x-_.x);n.push(A.x+(_.z-x.z)*B,A.y+I,A.z+(x.x-_.x)*B),s.push(M.r*v,M.g*v,M.b*v)}function f(_){let x=n.length/3-1;r.push(x-_-1,x-_,x,x-_-1,x,x-1)}let h=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(_,x,y){for(let E=0;E<=1;E++)for(let I=0;I<h.length;I++){let[M,v,B]=h[I];u(_,x,E,y*M,v,a,B),E&&I&&f(h.length)}}function m(_,x,y,E,I,M){let v=.65+.12*Math.sin(I);for(let B=0;B<3;B++)for(let b=0;b<=6;b++){let S=(B+b/6)/3,T=.19+S*1.62,Q=Math.sin(S*27+I)+.45*Math.cos(S*48+I),L=.047*Math.sin(I*5)*(S-.5),O=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*Q,.86+L,.88],[-.042+.013*Q,1-v+.018*Q+L,.81],[-.044+.013*Q,.986-v+.018*Q+L,.59]];for(let P=0;P<O.length;P++){let[W,U,k]=O[P];u(T<=1?_:x,T<=1?x:y,T<=1?T:T-1,E*W,U,M[E<0?B:2-B],k*(1-.09*Q)),P&&b&&f(O.length)}}}for(let _=-16;_<e;_+=4){if(_>=0&&!Sn(_))continue;let x=r.length;for(let y of[-1,1]){let E=Array.from({length:5},(v,B)=>c(_+B,y));for(let v=0;v<4;v++)d(E[v],E[v+1],y);let I=Math.sin(_*39.71+y*7.6)*43831,M=I-Math.floor(I);M<.135&&m(E[1],E[2],E[3],y,_,l[M<.085?0:M<.115?1:2])}o.push({s:_,first:x,end:r.length})}let p=new Ft;p.setAttribute("position",new pt(n,3)),p.setAttribute("color",new pt(s,3)),p.setIndex(r),p.computeVertexNormals();let g=new jt(p,new we({side:re,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let C;return g.updateRange=_=>{let x=Math.floor(_/4)*4;if(x===C)return;C=x;let y=p.index.count,E=0;for(let I of o)Math.abs(I.s-x)<=48&&(y=Math.min(y,I.first),E=I.end);g.visible=E>y,p.setDrawRange(y,Math.max(0,E-y))},g}function ip(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[l,A,c,u]of e){let f=new Ct(u);for(let[h,[d,m]]of o.entries()){let p=n.length/3,g=h===7?p-7:p+1;n.push(A*d,l,c*m+85e-5*Math.sin(135*l+d*3)),s.push(f.r,f.g,f.b),p>=8&&r.push(p-8,p,g-8,g-8,p,g)}}let a=i.gelPacket=new Ft;a.setAttribute("position",new pt(n,3)),a.setAttribute("color",new pt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new we({vertexColors:!0,shininess:47,specular:5460057})}var cr=new fn,Uh=new Me,Ph=new Me,sp=new Me,Co=new F,vy=[.55,.854,1.157],Oh=[.036,.044,.039];function rp(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)Gh(n,r,0,e)}function Gh(i,t,e,n){let s=vy[t];Uh.setFromEuler(cr.set(i.pitch,i.twist,i.roll,"ZXY"));let r=Oh[t]+e*(.108-Oh[t]);return Co.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Uh),Co.x+=i.sway,Co.y+=1.063+i.lift,Co.z+=.166-i.shift,Ph.copy(Uh).multiply(sp.setFromEuler(cr.set(.08,s,-.06*(t-1),"XYZ"))),n&&kh(n,Co,0,0,r/.108),Co}function kh(i,t,e,n,s){Ph.slerp(sp.setFromEuler(cr.set(1.42,0,0,"XYZ")),e),cr.setFromQuaternion(Ph,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,cr.x,cr.y,cr.z)}function op(i,t){return t+(1-t)*Oh[i]/.108}function ap(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),l=t(o,a);if(l==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let c=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,u=e.getUint8(s+6)/10,f=Math.min(.92,.13*u);n.get(A).push({s:r,x:o,z:a,y:l-f,height:u+f,width:e.getUint8(s+7)/10,turn:c*Math.PI,flip:c<.5?-1:1,kind:2+Math.floor(c*157)%2,light:.78+.28*(c*33%1)})}return n}async function cp(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function lp(i,t,e){let n=[],s=[];for(let[A,c]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,c.length*12]),n.push(...c));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,l=a.array.slice();return r.frustumCulled=!1,(A,c)=>{let u=0;for(let[f,h,d,m]of s)Math.abs(f-A)>2||Math.abs(h-c)>2||(a.array.set(l.subarray(d,d+m),u),u+=m);r.visible=u>0,o.setDrawRange(0,u),u&&(a.clearUpdateRanges(),a.addUpdateRange(0,u),a.needsUpdate=!0)}}function By(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function Ap(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return By(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function hp(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,l=Object.entries(a).map(([m,p])=>{let g=new p.array.constructor((r+s.length)*p.itemSize);return g.set(p.array),i.setAttribute(m,new Jt(g,p.itemSize)),[g,p.itemSize]});for(let m=0;m<s.length;m++){let p=s[m],g=p&127,C=p>>>12&127,_=g&1,x=(C&1)*((g>>1)+(C>>1)&1?-1:1),y=(g-_+(C-x)*65)/2,E=(g+_+(C+x)*65)/2,I=r+m;o[g+129*C]=I;for(let[v,B]of l)for(let b=0;b<B;b++){let S=(v[B*y+b]+v[B*E+b])*.5;v[B*I+b]=v instanceof Int16Array?Math.round(S):S}let M=(p>>24)*.25;a.position.array[I*3+1]+=M,a.ridgeDelta.array[I*2]-=M*16}let A=i.index.array,c=new Uint16Array(A.length+6*s.length),u=0;function f(m,p,g){c[u++]=m,c[u++]=p,c[u++]=g}function h(m,p){return o[m+p+64*(Math.floor(m/65)+Math.floor(p/65))]}function d(m,p,g,C,_,x){if(!C&&!_&&!x)return f(m,p,g);if(!C||x&&!_)return d(p,g,m,_,x,C);f(m,C,x||g),x?(f(C,p,_),f(_,g,x),f(C,_,x)):_?(f(C,p,_),f(C,_,g)):f(C,p,g)}for(let m=0;m<A.length;m+=3){let p=A[m],g=A[m+1],C=A[m+2];d(p,g,C,h(p,g),h(g,C),h(C,p))}if(u!==c.length)throw Error("Inconsistent crest edges");i.setIndex(new Jt(c,1))}var xo=[30,26,23,21,19,17,15,14,13,12,11],vs=[...xo.slice(0,7).map(i=>[34,i]),...xo.slice(3).map(i=>[50,i])].map(([i,t])=>({front:i,rear:t,ratio:i/t})),Ql=.344,l2=vs.at(-1).ratio*Ql*Math.PI/30;function Sy(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*Ql)))}function up(i){let t=new _i(.05,1,i?16:32).rotateY(Math.PI/2),e=new Rn(new Float32Array(384),3).setUsage(ze);t.setAttribute("spokeParams",e);let n=new Le({transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0,vertexShader:`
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
      }`}),s=new Ws(t,n,128);s.instanceMatrix.setUsage(ze),s.frustumCulled=!1,s.count=0;let r,o=1/60;function a(c){s.count=0,r==null||c<r?o=1/60:c>r&&(o=c-r),r=c}function l(c,u,f){let h=f?24:20;e.setXYZ(s.count,f?.289:i?.317:.282,h,Sy(u,o,h)),s.setMatrixAt(s.count++,c)}function A(){if(s.visible=s.count>0,!!s.visible)for(let c of[s.instanceMatrix,e])c.clearUpdateRanges(),c.addUpdateRange(0,s.count*c.itemSize),c.needsUpdate=!0}return{mesh:s,reset:a,add:l,finish:A}}import{at as _o,direction as Fl,shoulder as fp,clamp as Ma,angle as dp}from"./race.js";function pp(i,t,e){return i===null?t:t+Ma(dp(i-t)*Math.exp(-e*16),-.024,.024)}function gp(i,t,e){let n=Ma(i,-.48,.48)+(t||0);return Ma(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var Bs=i=>{let t=Ma(i,0,1);return t*t*(3-2*t)};function zh(i,t,e){let n=0;for(let s of t){if(s===i||s.finish)continue;let r=s.s-i.s;if(r<-6||r>3)continue;let o=(s.x-i.x)*e;if(o<-.65||o>4)continue;let a=Bs((r+4.5)/2.5)*Bs((3-r)/2)*Bs((o+.18)/.7)*Bs((4-o)/1.35);n=Math.max(n,a)}return n}function mp(){let i=new F,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:l}=r,A=a.s,c=!t;if(c){let S=zh(a,l,-1),T=zh(a,l,1);t=S-T>=a.x*.38?1:-1}let u=Math.max(0,fp(A)-.68-t*a.x),f=Math.abs(dp(Fl(A+5)-Fl(A-5))),h=Math.max(zh(a,l,t),Bs((2.6-u)/2.2),Bs((f-.21)/.72)),d=c?1:1-Math.exp(-o*(h>e?10:2.4));if(e+=(h-e)*d,r.rear)return 0;let m=Bs((1.05-s.aspect)/.65),p=2.75+m*1.28+.82*e,g=t*Math.min(u,2.68)*(1-.89*e),C=Math.sqrt(p*p-g*g),_=Math.max(0,A-C),x=Fl(_),y=fp(_)-.61,E=Ma(a.x+g,-y,y),I=C-(A-_);s.position.set(_o(_,0)+E*Math.cos(x)+I*Math.sin(x),_o(_)+1.23+1.64*e,_o(_,1)-E*Math.sin(x)+I*Math.cos(x));let M=Fl(A),v=.32*(1-m)*(1-e);i.set(_o(A,0)+a.x*Math.cos(M)-v*Math.sin(M),_o(A)+.91+.31*e,_o(A,1)-a.x*Math.sin(M)-v*Math.cos(M));let B=Math.hypot(s.position.x-i.x,s.position.z-i.z),b=Bs((2.85-B)/1.9);return s.position.y+=2.65*b,i.y-=.36*b,s.lookAt(i),t}}import{at as Hh,direction as wy,roadSlope as by}from"./race.js";function va(i,t,e,n,s=Hh(e,0),r=Hh(e,1)){let o=wy(e);i[t]=s+n*Math.cos(o),i[t+1]=Hh(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function Ba(i,t,e,n,s=0,r=by(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function Ip(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(c){let u=(c-s)/2;return Number.isInteger(u)&&u>=0&&u<r?u*17:-1}function l(c){let u=a(c);if(u<0)return e(c);if(o[u+15])return t.fromArray(o,u);let f=e(c);return f.toArray(o,u),f}function A(c){let u=a(c);return u<0?n(c):o[u+16]||=n(c)}return{frame:l,edge:A}}import{at as Vh,direction as Ty,roadSlope as Ry}from"./race.js";var Ss=65040,Ll=Ty(65e3),Nl=24,Cp=(Math.PI+Ll)*Nl,xp=Ry(65e3);function _p(i,t,e=0,n=0,s=0){let r=Ll-Math.min(t,Cp)/Nl,o=Math.max(0,t-Cp),a=Math.max(0,t-22),l=xp*(t-t*t/48)-.0014*a*a,A=xp*(1-t/24)-.0028*a;i.position.set(Vh(65e3,0)+Nl*(Math.cos(Ll)-Math.cos(r))+e*Math.cos(r),Vh(65e3)+l,Vh(65e3,1)+Nl*(Math.sin(r)-Math.sin(Ll))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function Ep(i,t,e){let n=Math.min(1,Math.max(0,(t-(Ss-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}function yp(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,l=-1;for(let A of t){if(A===e||!r[A.id])continue;let c=(A.s-e.s)*n;if(c>3.3+(i===A.id?.4:0))continue;let u=A.x-e.x-s*.68,f=c+(o?o.bike[A.id]:.27*u*u)-(i===A.id?.62:0);f<a&&(a=f,l=A.id)}return i=l,l}}function Mp(i,t,e,n,s){let r=i.carbonFrame,o=new Ft,a=vs.map((p,g)=>i.driveChain.userData.select(g));a.push(i.driveChain);let l=r.attributes.position.count,A=l+Math.max(...a.map(p=>p.attributes.position.count)),c=["position","normal"];for(let p of[...c,"color"]){let g=new Float32Array(A*3);g.set(r.attributes[p].array),o.setAttribute(p,new Jt(g,3))}let u=o.attributes.color,f=new Uint8Array(A);f.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Jt(f,1));for(let p=l;p<A;p++)u.setXYZ(p,.37,.4,.45);let h=r.index.count,d=new Uint16Array(h+Math.max(...a.map(p=>p.index.count)));d.set(r.index.array),o.setIndex(new Jt(d,1)),o.userData.shadowIndices=h;let m=-1;o.userData.setGear=p=>{let g=vs[p]?p:vs.length;if(m===g)return;m=g;let C=a[g],_=n[g]??s;for(let x=0;x<c.length;x++){let y=c[x],E=o.attributes[y];E.array.set(_[x],e*3),E.array.set(C.attributes[y].array,l*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(A-e)*3),E.needsUpdate=!0}for(let x=0;x<C.index.count;x++)d[h+x]=l+C.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(h,C.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,h+C.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=Sa(t.carbonFrame)}function Sa(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var Dy=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],vp=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let l=-2;l<=2;l++)vp.set(i-n+2*l,{row:r,offset:o,width:a,j:l})});function Bp(i,t,e){let n=vp.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var Qy={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Eo={value:null};function Sp(){if(Eo.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",Dy.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],l=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,c)=>{t.save(),t.translate((c-(r.length-1)/2)*l,(n()-.5)*7),t.rotate((n()-.5)*.12);let u=Qy[A==="\xC9"?"E":A].split(" ");for(let f=0;f<5;f++){t.lineWidth=f===0?12:3+n()*6,t.globalAlpha=f===0?.68:.39,t.strokeStyle=a;for(let h of u){t.beginPath();for(let d=0;d<h.length;d+=2){let m=(+h[d]-1)*l*.315+(n()-.5)*6,p=(+h[d+1]-1.5)*22+(n()-.5)*5;t.lineTo(m,p)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new pn(i);s.colorSpace=de,s.anisotropy=2,Eo.value=s}var wp=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as Kh,direction as Fy,section as Ly,verge as bp}from"./race.js";var Tp=[0,.208,.472,.697,1],yo=[-20,15,14],ws=96,bs=1024,Yh=407,Xi=12;function Rp(i,t,e){let n=Ly(i),s=bp[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(bp[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,l=Fy(a),A=t*(6.65+o()*7.5),c=Kh(a,0)+A*Math.cos(l),u=Kh(a,1)-A*Math.sin(l);if(!Zu(a,c,u))return;let f=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),h=7.6+o()*10.5,d=h*((f<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:c,z:u,y:(e(c,u)??Kh(a))-.9,kind:f,height:h,width:d,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function Dp(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,l=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(l),a%=1,l%=1,((1-l)*((1-a)*i[o]+a*i[o+1])+l*((1-a)*i[o+49]+a*i[o+50]))/20}}var Wh=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
`,qh=`
vChalk=chalkPlace;
canopyUV=roadPlace*vec2(1./${Xi}.,1./640.)+vec2(.5,0.);
`,Jh=wp+`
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
`;async function Qp(){try{let i=await fetch("canopy.bin");if(!i.ok)throw Error("Missing shade data");let t=i.body.pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer()),n=ws*bs*Yh/8;if(e.length<=n||(e.length-n)%2403!==0)throw Error("Incomplete shade data");return{bits:e.subarray(0,n),ground:e.subarray(n)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function Fp(i,t){let e=t>=4*bs?1:2,n=ws*bs/e,s=new Uint8Array(n*4),r=new Ue(s,ws,bs*4/e,qe);r.wrapT=Ve,r.generateMipmaps=!0,r.magFilter=he,r.minFilter=Pe,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(l,A){if(!i||Math.abs(A)>=Xi/2||l<1||l>=65e3)return 0;let c=Math.floor((A/Xi+.5)*ws),u=Math.floor(l*bs/160),f=0;for(let h=-4;h<=4;h+=2){let d=(u+h)*ws+c;f+=i[d>>3]>>(d&7)&1}return f*.2*Math.min(1,Xi/2-Math.abs(A))},update(l){if(!(!i||l===a)){a=l;for(let A=l-1;A<=l+2;A++){let c=A&3;if(o[c]===A)continue;o[c]=A;let u=c*n;if(A<0||A>=Yh)s.fill(0,u,u+n);else for(let f=0;f<bs;f+=e){let h=(A*bs+f)*ws/8;for(let d=0;d<ws/8;d++){let m=i[h++];for(let p=0;p<8;p++)s[u++]=(m>>p&1)*255}}r.needsUpdate=!0}}}}}var Xh=le.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function Lp(i,t){i.uniforms.chalkMap=Eo,i.uniforms.forestShade={value:t},i.vertexShader=Wh+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+qh),i.fragmentShader=Jh+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+Xh)}import{at as Mo,direction as Ny,roadSlope as Uy}from"./race.js";function Py(i,t=new se){let e=Ny(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=yo;return t.set(n,-s,r,Mo(i,0),0,Uy(i),o,Mo(i),-s,-n,a,Mo(i,1),0,0,0,1).invert()}function Np(i,t){let e=new se,n=new F,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,c){if(Py(A,e),r.leafCentre.value=A,r.leafStrength.value=c?.31:.89,!t)for(let u=0;u<9;u++){let f=(u-4)*4,h=A+f;if(h<0||h>65e3){s[u*2]=s[u*2+1]=0;continue}n.set(Mo(h,0),Mo(h),Mo(h,1)).applyMatrix4(e),s[u*2]=n.x,s[u*2+1]=n.y-f}}let a=new WeakSet;function l(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let c=A.onBeforeCompile,u=A.customProgramCacheKey();A.customProgramCacheKey=()=>u+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(f,h){c.call(this,f,h),Object.assign(f.uniforms,r),f.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${Xi}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),f.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+f.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${Xh}
      `)}}return{attach:l,update:o}}var Up=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],wa={value:null},vo={value:0},Bo={value:1};function Pp(){if(wa.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;Up.forEach(([s,r,o,a,l],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let c=0;c<256;c+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(c,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[c,u]of[s,r].entries()){let f=Math.min(63,210/u.length);t.textAlign="center",t.fillStyle=c===0?a:l,t.font="italic 900 "+(c?83:74)+"px Arial";for(let[h,d]of[...u].entries())t.save(),t.translate(128+f*(h-(u.length-1)/2),78+c*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(d,0,0,f*.98),t.restore()}t.restore()}),wa.value=new pn(i),wa.value.colorSpace=de}function Op(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:l,indices:A}=i,c=new F;for(let u=t;u<e;u+=4){let f=Math.floor(u/32),h=f%2?-1:1;if(u%32!==20||!Sn(u)||u<14480||f%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(u-x)));if(d<8||[100,200,300,500].some(x=>Math.abs(x-d)<6))continue;let m=n(u),p=(f*5+Math.floor(f/5))%Up.length,g=2.31+.14*Math.sin(f*37),C=.15*Math.sin(f*11),_=h*(s(u)+.81);for(let x of[!1,!0]){let y=r.length/3;for(let E=0;E<4;E++){let I=E%2,M=Math.floor(E/2),v=(I-.5)*(x?1.08:.043),B=x?(M-.5)*.65:-1.19+M*.93,b=v*Math.cos(C)-B*Math.sin(C);c.set(_+.84*b,g+B*Math.cos(C)+v*Math.sin(C),h*.54*b+(x?.025:0)).applyMatrix4(m),r.push(...c.toArray()),l.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,u,0,0),o.push((p%2+.017+.966*I)/2,(2-Math.floor(p/2)+.018+.964*M)/3)}A.push(y,y+1,y+2,y+2,y+1,y+3)}}}var Xn={value:0},Zi={value:0},kp=new $e({side:re,vertexColors:!0});kp.onBeforeCompile=i=>{Pp(),i.uniforms.signMap=wa,i.uniforms.passing=vo,i.uniforms.motion=Bo,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=Xn,i.uniforms.courseWind=Zi,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var Oy=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],Gp=[0,1,0,2,0,3,0,0,4,2,0,5,0];function Gy(i){return Oy[Gp[i%Gp.length]]}function zp(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=new F;for(let f=t;f<e;f+=4){let h=Math.floor(f/32);if(!Sn(f)||f%32!==4*((h*7+3)%5))continue;let d=h%2?1:-1,m=n(f),p=d*(s(f)+.48),g=new F(p,0,0).applyMatrix4(m),C=3.61+.43*Math.sin(h*43),_=Gy(h),x=_[0],y=x?2:4,E=x?12:6,I=_[4]||[0,1/3,2/3,1];i.shape("bar",12764871,p,C/2,0,.021,C,.021);for(let M=0;M<3;M++){let v=new Ct(_[1+M]);for(let B=0;B<=E;B++)for(let b=0;b<=y;b++){let S=x?B/E:(M+B/E)/3,T=x?I[M]+(I[M+1]-I[M])*b/y:b/y,Q=r.length/3;c.set(p+d*S*1.47,C-.04-.96*T-.25*S*S,.36*S+.09*Math.sin(9*S)*S).applyMatrix4(m),r.push(c.x,c.y,c.z),o.push(S,T),a.push(d,h%19,g.x,g.z),l.push(v.r,v.g,v.b),B&&b&&A.push(Q-y-2,Q-1,Q,Q-y-2,Q,Q-y-1)}}}if(Op({pos:r,uv:o,wind:a,colors:l,indices:A},t,e,n,s),!r.length)return;let u=new Ft;for(let[f,h,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",l,3]])u.setAttribute(f,new pt(h,d));u.setIndex(A),i.add(new jt(u,kp))}var Hp=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function Vp(i){Object.assign(i.uniforms,{raceStation:vo,cheersEnabled:Bo,cheerTime:Xn}),i.vertexShader=`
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
  `)}function Yp(i){i.vertexColors=!0,i.onBeforeCompile=Vp,i.map.anisotropy=4;let t=new Xr({depthPacking:Ah,map:i.map,alphaTest:i.alphaTest,side:re});return t.onBeforeCompile=Vp,t}var On=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function Wp(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=[],u=new F;function f(d,m,p,g,C,_){let x=r.length/3,y=Hp[i],E=new Ct(16774893),I=y.length;for(let M=0;M<=2*I;M++){let v=M>>1,B=!(M%2),b=B?v===0?0:v===I?1:(y[v-1]+y[v])/2:y[v],S=d+8*(g?1-b:b),T=_*31+v,Q=B?T-1:T,L=(On(T)+On(Q))*.5,O=C?.022:.057,P=C?-.095:.28+p*.66,W=(p?.24:0)+.1*L,U=n(S),k=s(S)+P,J=6.28*On(T+152);for(let Z of[0,.37,1]){let tt=O*(B?.38:-(.52+L*.48)),H=m*tt*(Z===0?.45:1);A.push(U.elements[0]*H,U.elements[2]*H),u.set(m*k,0,0).applyMatrix4(U),r.push(u.x,u.y+.68+W+2.12*Z,u.z),a.push(b,Z);let N=(p?.63:.96)*(B?.91:1)*(Z===0?.43:1)*(.88+.16*On(T+89));o.push(E.r*N,E.g*N,E.b*N),l.push(S,J,Z===0?0:Z===1?1.27:.75,6.28*On(Q+152))}}c.push({first:x,s:d,columns:2*I})}function h(){if(!c.length)return;let d=new Ft;for(let[C,_,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",l,4],["relief",A,2]])d.setAttribute(C,new pt(_,x));let m=new Jt(new Uint16Array(c.length*2*Hp[i].length*12),1).setUsage(ze);d.setIndex(m);let p=new jt(d,t);p.customDepthMaterial=e,p.frustumCulled=!0;let g;return p.updateCrowd=C=>{let _=Math.floor(C/8);if(g===_)return;if(g!==void 0&&!c.some(({s:E})=>Math.abs(E/8-g)<=5!=Math.abs(E/8-_)<=5)){g=_;return}g=_;let x=0,y=m.array;for(let{first:E,s:I,columns:M}of c){let v=Math.abs(I/8-_)<=5,B=v?M:8;for(let b=0;b<B;b++){let S=E+3*Math.round(b*M/B),T=E+3*Math.round((b+1)*M/B),Q=v?1:2;for(let L=0;L<2;L+=Q)y[x++]=S+L,y[x++]=T+L,y[x++]=T+L+Q,y[x++]=S+L,y[x++]=T+L+Q,y[x++]=S+L+Q}}d.setDrawRange(0,x),m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0},p}return{add:f,finish:h}}var Kp=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function qp(i,t,e){let n=[],s=[],r=[],o=[],a=[],l=[],A=[],c=new F;function u(h,d){let m=h/8+d*113,p=l.length,g=3+Math.floor(On(m)*3),C=Kp.map((x,y)=>y);for(let x=C.length-1;x>0;x--){let y=Math.floor(On(h*3+x)*(x+1));[C[x],C[y]]=[C[y],C[x]]}let _=.65+On(m+159)*1.3;for(let x=0;x<g;x++){let y=C[(d<0?0:6)+x],[E,I,M,v]=Kp[y],B=m*29+x,b=h+_+x*.78+(x>=2?1.32:0)+.11*On(B),S=t(b),T=e(b),Q=.89+.17*On(B+99),L=Q*(I-E)/(v-M),O=.42+.21*On(B+9),P=6.28*On(B+88),W=d<0,U=n.length/3;for(let k=0;k<3;k++){let J=k*.5,Z=(J-.5)*L;for(let tt=0;tt<3;tt++){let H=tt*.5,N=.07+d*Z*O+(k===1?-.046:.042)-.037*H;c.set(d*(T+N),0,d*Z*Math.sqrt(1-O*O)).applyMatrix4(S),n.push(c.x,c.y+.84+Q*H,c.z),s.push((E+(I-E)*(W?1-J:J))/1254,1-(v-(v-M)*H)/1254);let K=[.35,.92,1.03][tt]*(k===1?1:.85)*(.86+.14*On(B+75));r.push(K,K*.96,K*.91),o.push(0,0);let X=[1,7,8].includes(y);if(a.push(b,P,H*(X?.23:1.05),P+.4),k&&tt){let z=U+3*k+tt;l.push(z-4,z-1,z,z-4,z,z-3)}}}}A.push({s:h,first:p,end:l.length})}function f(){if(!A.length)return;let h=new Ft;for(let[p,g,C]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])h.setAttribute(p,new pt(g,C));h.setIndex(l);let d=new jt(h,i);d.customDepthMaterial=i.userData.cheerDepth;let m;return d.updateCrowd=p=>{let g=Math.floor(p/8)*8;if(m===g)return;m=g;let C=h.index.count,_=0;for(let x of A)Math.abs(x.s-g)<=64&&(C=Math.min(C,x.first),_=x.end);d.visible=_>C,h.setDrawRange(C,Math.max(0,_-C))},d}return{add:u,finish:f}}var ky=[1,2,3,4,5,5],Jp=ky.flatMap((i,t)=>Array.from({length:i},(e,n)=>{let s=t===3&&n===3?1:t===3&&n===1?3:n;return{s:(3-t)*2.8+.27-n*.09,x:(s-(i-1)/2)*(i<4?1.65:1.14)}}));function Xp(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],l=[],A=[],c=(x,y,E)=>new F(x,y,E),u=(x,y,E)=>c(Math.cos(x)*y,E,Math.sin(x)*y);function f(x,y,E,I,M=1){o.push(x.x,x.y,x.z),l.push(y,1-E),a.push(I,I*M,I*(M===1?1.04:.85))}let h=n?.75:.5;function d(x,y,E,I,M){let v=y.clone().sub(x).normalize(),B=v.clone().cross(c(0,0,1)).normalize(),b=v.clone().cross(B);for(let S=0;S<=M;S++){let T=S/M*2*Math.PI,Q=B.clone().multiplyScalar(Math.cos(T)).addScaledVector(b,Math.sin(T)),L=(n?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),O=h+.011+.228*S/M,P=o.length/3;f(x.clone().addScaledVector(Q,E),O,.99,L*.71),f(y.clone().addScaledVector(Q,I),O,.52,L),S&&A.push(P-2,P,P-1,P,P+1,P-1)}}let m=c(0,-.015,0),p=c(e?.012:.048,e?.975:.83,e?0:.014);d(m,p,n?.017:.024,.004,t?5:8);function g(x,y,E,I,M,v,B){let b=y.clone().sub(x).normalize(),S=u(I+Math.PI*.5,E,0).applyAxisAngle(b,M),T=v%2*.5+.008,Q=T+.484,L=v===2?.508:.008,O=L+.484,P=o.length/3,W=r()>.5;for(let[U,k,J,Z]of[[x,-1,O,.56],[x,1,O,.64],[y,-1,L,1],[y,1,L,1.14]])f(U.clone().addScaledVector(S,k),W===(k===1)?T:Q,J,B*Z,e?1.04:.98);A.push(P,P+1,P+2,P+2,P+1,P+3)}let C=e?t?36:55:t?30:46;for(let x=0;x<C;x++){let y=(x+r()*.77)/C,E=x*2.39996+r()*.52,I=e?(i===0?.135:.265)+y*(i===0?.82:.69):.23+y*.55,M=m.clone().lerp(p,I/p.y),v=(.8+.29*r())*(e?.5*(1-.91*y):.54*Math.sqrt(1-(y-.34)**2*1.7)),B=e?.015+.08*r()+.07*y:.055+.2*r()+.064*y,b=M.clone().add(u(E,v,Math.min(1.014-I,B))),S=M.distanceTo(b),T=1+.23*Math.sin(x*7.82+i),Q=(e?.43:.39)*S*(t?1.18:1)*T,L=e?0:n?1:2,O=(e?1.52:1.12)*(.58+.6*y)*(.84+r()*.4);x%(t?5:3)===0&&d(M,M.clone().lerp(b,.67),e?.006:.011,.002,t?3:4);let P=(r()-.5)*1.45;g(M,b,Q,E,P,L,O),(!t||x%3!==0)&&g(M,b,Q*.9,E,P+1.44,L,O*.9)}let _=new Ft;for(let[x,y,E]of[["position",o,3],["uv",l,2],["color",a,3]])_.setAttribute(x,new pt(y,E));return _.setIndex(A),_.computeVertexNormals(),_.computeBoundingSphere(),_}function Zp(i,t){let e=new $e({map:i,vertexColors:!0,side:re,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=Xn,n.uniforms.crosswind=Zi,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function jp(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function $p(){let e=new Float32Array(131072);function n(o,a,l,A,c,u,f){let h=Math.abs(l);for(let d=0;d<=h;d++){let m=d/h,p=o+Math.sign(l)*d,g=a+A*m+c*4*m*(1-m),C=u*(1-.53*m),_=f*Math.sin(Math.PI*m)**.7;for(let x=Math.max(0,Math.floor(g-C*3));x<=Math.min(255,g+C*3);x++){let y=(x-g)/C;e[x*512+p]+=_*(1-1.65*y*y)*Math.exp(-y*y)}}}for(let o of[-1,1]){let a=256+o*111;for(let[l,A,c,u,f,h]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,l+o*3,-o*A,c+o*6,u,f,h)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),l=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,l);s[o*4]=128+a*A,s[o*4+1]=128+l*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Ue(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Pe,r.magFilter=he,r.needsUpdate=!0,r}function t0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let c=0;c<256;c+=4)e.fillRect(c,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let l=e.createLinearGradient(0,0,0,128);l.addColorStop(0,"#080d2544"),l.addColorStop(.17,"#00000000"),l.addColorStop(.48,"#ffffff14"),l.addColorStop(.8,"#11132516"),l.addColorStop(1,"#11132565"),e.fillStyle=l,e.fillRect(0,0,256,128),e.restore()}),t}var zy=new F(0,-1,0),Hy=new Me(1,0,0,0);function e0(i,t){return i.setFromUnitVectors(zy,t).multiply(Hy)}function i0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let l=0;l<256;l++)for(let A=0;A<512;A++){let c=(l*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let u=((o>>>24)-128)/128,f=(r[c+1]-128)*.88+(r[c]-128)*.25-(255-r[c+2])*.55,d=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(l>>1&1))%3===0&&l%2===0,m=f+u*10+((A+l)%3===0?5:-2)-(d?35:0);s[c]=m>0?255:10,s[c+1]=m>0?253:16,s[c+2]=m>0?242:34,s[c+3]=Math.min(88,Math.abs(m))}e.putImageData(n,0,0);function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let l of[-1,1])e.beginPath(),e.moveTo(256+l*34,0),e.quadraticCurveTo(256+l*52,50,256+l*106,72),e.lineTo(256+l*106,255),a();for(let l of[151,221,291])e.beginPath(),e.moveTo(l,169),e.quadraticCurveTo(l+35,176,l+70,169),a();for(let l of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(l,185,64,46);e.shadowBlur=0;for(let l of[12,237,251])e.beginPath(),e.moveTo(0,l),e.lineTo(512,l),a();return t}var n0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function s0(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(n0[t%n0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function r0(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function Zh(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}var o0=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function a0(i,t){let e=i?7:12,n=i?o0.filter((B,b)=>![2,4,6,9,12].includes(b)):o0,s=n.length*e,r=new Ft,[o,a,l]=["position","normal","color"].map(B=>{let b=new Jt(new Float32Array(s*t*3),3).setUsage(ze);return r.setAttribute(B,b),b}),A=new jt(r,new we({vertexColors:!0,shininess:22,specular:1446673}));A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,A.renderOrder=-4;let c=[];for(let B=0;B<t;B++)for(let b=1;b<n.length;b++)for(let S=0;S<e;S++){let T=B*s+b*e+S,Q=T+1-(S===e-1?e:0);c.push(T-e,T,Q,Q,Q-e,T-e)}r.setIndex(c),i||Dl(A,n.length,e,[0,1,3,5,7,8,11,13,14]);let u=Array.from({length:e},(B,b)=>{let S=b*Math.PI*2/e;return[Math.sin(S),Math.cos(S)]}),f=new F,h=new F,d=new F,m=new F,p=new F,g=new F,C=new F,_=new F,x=new F,y=new F,E=new F,I=new Ct,M=0;function v(B,b,S,T,Q,L){if(M===t)throw new RangeError("Arm capacity exceeded");M||A.position.setFromMatrixPosition(B);let O=M++*s;I.set(Q),f.subVectors(S,b).normalize(),h.subVectors(T,S);let P=h.length();h.normalize(),d.crossVectors(f,h);let W=Math.atan2(d.length(),f.dot(h));d.lengthSq()<1e-10&&(d.set(1,0,0),Math.abs(f.x)>.88&&d.set(0,1,0),d.addScaledVector(f,-d.dot(f))),d.normalize(),m.crossVectors(f,d);let U=Math.tan(W*.5),k=sn.clamp(.052*U,.018,.091),J=k/Math.max(U,1e-6);C.copy(S).addScaledVector(f,-k);for(let Z=0;Z<n.length;Z++){let[tt,H,N,K]=n[Z],X=W*Math.max(0,Math.min(tt-1,1));p.copy(m).multiplyScalar(Math.cos(X)).addScaledVector(f,Math.sin(X)),tt<=1?g.copy(C).addScaledVector(f,(tt-1)*(.143-k)):tt<2&&U<1e-6?g.copy(S).addScaledVector(f,2*(tt-1.5)*k):tt<2?g.copy(C).addScaledVector(p,J).addScaledVector(m,-J):g.copy(S).addScaledVector(h,k+(P-.013-k)*(tt-2));for(let z=0;z<e;z++){let[st,ht]=u[z],at=Math.max(0,-ht)*Math.max(0,1-Math.abs(tt-1.5)*1.6),mt=ht<0&&tt>=1&&tt<=2?Math.min(J*.85,N*.001*L):N*.001*L,St=Math.max(0,ht)*Math.max(0,1-2*Math.abs(tt-1.5));_.copy(g).addScaledVector(d,st*H*.001*L).addScaledVector(p,ht*mt+.004*St*St).applyMatrix4(B).sub(A.position);let wt=O+Z*e+z;o.setXYZ(wt,_.x,_.y,_.z);let xt=K*(1-.38*at-.12*Math.max(0,-ht));l.setXYZ(wt,I.r*xt,I.g*xt*(1-.08*St),I.b*xt*(1-.1*St))}}for(let Z=0;Z<n.length;Z++)for(let tt=0;tt<e;tt++){let H=O+Z*e+tt;y.fromBufferAttribute(o,Z===n.length-1?H:H+e).sub(_.fromBufferAttribute(o,Z===0?H:H-e)),E.fromBufferAttribute(o,tt===e-1?H+1-e:H+1).sub(_.fromBufferAttribute(o,tt===0?H+e-1:H-1)),x.crossVectors(y,E).normalize(),a.setXYZ(H,x.x,x.y,x.z)}}return{mesh:A,add:v,reset(){M=0},finish(){r.setDrawRange(0,M*(n.length-1)*e*6);for(let B of[o,a,l])B.clearUpdateRanges(),M&&(B.addUpdateRange(0,M*s*3),B.needsUpdate=!0)}}}import{at as jh,direction as Vy,roadSlope as c0}from"./race.js";var Xe={value:0},l0={value:null};function $h(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=Xe,r.uniforms.environmentSky=l0,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function A0(i,t,e,n,s,r=!1,o){if(l0.value=s,$h(i,`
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
   float lane=(canopyUV.x-.5)*${Xi}.;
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
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let l of a)$h(l,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let l of[n.leaf0,n.grove,n.crown0].filter(Boolean))$h(l,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function h0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new $e({map:new pn(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function u0(i){let t=new Jt(new Float32Array(1920),3).setUsage(ze),e=new Ft;e.setAttribute("position",t);let n=new Wr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new Zo(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(o,a)=>Math.abs(Math.sin(29.351*a)*2187.113)%1);return(o,a)=>{if(s.visible=o.weather>0,!s.visible)return;let l=o.weather===2;n.size=l?.038:.021,n.opacity=l?.72:.44;let A=0;for(let c of o.group){if(c.s<o.p.s-.6||c.s>o.p.s+18||c.v<1.5||c.finish)continue;let u=c.id*6;if(a&&!Number.isFinite(a[u]))continue;let f=Vy(c.s),h=Math.cos(f),d=Math.sin(f),m=a?a[u]:jh(c.s,0)+c.x*h+.51*d,p=a?a[u+1]:jh(c.s)-.51*c0(c.s),g=a?a[u+2]:jh(c.s,1)-c.x*d+.51*h,C=a?a[u+3]:d,_=a?a[u+4]:-c0(c.s),x=a?a[u+5]:h,y=Math.min(c.id?25:100,Math.floor(c.v*(c.id?2.6:10)),640-A);for(let E=0;E<y;E++){let I=(E*7+c.id*29)%1020,M=(o.time*3+r[I])%1/3,v=.04+M*(1.35+Math.min(c.v,18)*.34)*r[I+1],B=M*(r[I+2]-.5)*1.95,b=M*(1.7+r[I+3]*1.9-4.905*M);t.setXYZ(A++,m+h*B+C*v,p+b+_*v,g-d*B+x*v)}}e.setDrawRange(0,A),t.needsUpdate=!0}}function Ky(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}function f0(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new bt},speed:{value:0},flow:{value:new F},weather:Xe},s=new Le({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 }`}),r=new jt(new _n(2,2),s),o=new Hi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(l,A,c,u,f)=>{Ky(n.flow.value,A,c,u,f);let{width:h,height:d}=i.domElement;(!e||e.image.width!==h||e.image.height!==d)&&(e?.dispose(),e=n.frame.value=new jo(h,d),e.magFilter=e.minFilter=he,n.texel.value.set(1/h,1/d)),n.speed.value=a.matches?0:l,i.copyFramebufferToTexture(e),i.render(r,o)}}var d0=i=>i?14:32,Yy=i=>i?12:20;function p0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function g0(i,t){let e=new Uint8Array(160),n=d0(t),s,r;function o(l,A){e[l-i+(A>0?1:0)]=1}function a(l,A,c,u,f){let h=l>0?1:0;for(let d=i;d<i+160;d+=2){let m=d-i+h;if(!e[m])continue;let p=(d-A)/2*c;if((p+c+3)*3>=u.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let g=1/0,C=1/0,_=1/0,x=-1/0,y=-1/0,E=-1/0,I=p0(Math.imul(d+h+43,1655298541)),M=.5+.5*Math.sin(d*.52+l*1.8);for(let B=0;B<n;B++){let b=I()<.48?0:I()<.7?1:2,S=b?I():.43+.57*I(),T=I(),Q=p+b,L=Q+(S>T?1:c),O=Q+c+1,P=1-Math.max(S,T),W=Math.abs(S-T),U=Math.min(S,T),k=(m*n+B)*8;for(let H=0;H<3;H++)s[k+H]=u[3*Q+H]*P+u[3*L+H]*W+u[3*O+H]*U;let J=(b===0?.085+.065*S:.16+.12*M)*(.56+I()*.96),Z=I()*Math.PI*2,tt=1.34*J;g=Math.min(g,s[k]-tt),x=Math.max(x,s[k]+tt),C=Math.min(C,s[k+1]-.095*J),y=Math.max(y,s[k+1]+1.09*J),_=Math.min(_,s[k+2]-1.03*J),E=Math.max(E,s[k+2]+1.03*J),s[k+3]=J,s[k+4]=Math.cos(Z),s[k+5]=Math.sin(Z),s[k+6]=(f[Q*3+1]*P+f[L*3+1]*W+f[O*3+1]*U)*(.76+.48*I()),s[k+7]=I()*.55+.26*M}let v=6*m;r[v]=g,r[v+1]=C,r[v+2]=_,r[v+3]=x,r[v+4]=y,r[v+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function m0(i){let t=new Vi,e=p0(20975),n=[],s=[],r=[],o=i?7:13;for(let C=0;C<o;C++){let S=function(T,Q){let L=E+(.1*T+.9*T*T)*M;for(let O of[-1,1])n.push(x*L-y*O*Q,I*T,y*L+x*O*Q),s.push(T,b*(O<0?.92:1.08))},_=C*2.39996,x=Math.cos(_),y=Math.sin(_),E=.49*Math.sqrt(e()),I=.54+.64*e(),M=.14+.39*e(),v=(i?.047:.035)*(.72+.55*e()),B=n.length/3,b=.69+.48*e();S(0,v),S(.55,v*.65),n.push(x*(E+M),I,y*(E+M)),s.push(1,b),r.push(B,B+1,B+2,B+2,B+1,B+3,B+2,B+3,B+4)}t.setIndex(r),t.setAttribute("position",new pt(n,3)),t.setAttribute("leaf",new pt(s,2));let a=Yy(i),l=2*d0(i)*8,A=new Ki(new Float32Array(l*(a/2+6)),8);A.setUsage(ze),t.setAttribute("root",new xn(A,4,0)),t.setAttribute("aspect",new xn(A,4,4));let c=new Le({uniforms:{weather:Xe,clock:Xn,wind:Zi},side:re,vertexShader:`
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
     }`}),u=new jt(t,c);u.frustumCulled=!1;let f=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),h=l/2,d=-1,m,p=0;function g(C,_,x,y){let E=Math.floor(_/2),I=E!==d||m!==x;if(I){d=E,m=x;let v=E-(x?a/2:5),B=E+(x?5:a/2),b=p;p=0;for(let S=Math.max(0,v);S<=B;S++){let T=C.get(Math.floor(S/80)),Q=T?.grassRows;if(Q)for(let L=0;L<2;L++){let O=S%80*2+L,P=O*h;if(!Q[P+3])continue;let W=f[p++];W.source=Q,W.bounds=T.grassBounds,W.offset=P,W.box=O*6}}for(let S=p;S<b;S++)f[S].source=f[S].bounds=null}for(let v=0;v<p;v++){let B=f[v],b=!y||!B.bounds||!Lo(B.bounds,B.box,y.planes);B.visible!==b&&(B.visible=b,I=!0)}if(!I)return;let M=0;for(let v=0;v<p;v++){let{visible:B,source:b,offset:S}=f[v];if(B)for(let T=S;T<S+h;T++)A.array[M++]=b[T]}u.visible=M>0,t.instanceCount=M/8,M&&(A.clearUpdateRanges(),A.addUpdateRange(0,M),A.needsUpdate=!0)}return{mesh:u,update:g}}function I0(i,t,e,n,s){return i.get(t)?.roadY(e,n,s)??i.get(t-1)?.roadY(e,n,s)??i.get(t+1)?.roadY(e,n,s)??i.get(t)?.roadY(e-8,n,s)??i.get(t)?.roadY(e+8,n,s)}function C0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=2*Math.floor(t/2),{x:r,z:o}=i.position,a=Math.sin(i.rotation.y),l=Math.cos(i.rotation.y),A=i.rotation.x;for(let c=0;c<5;c++){let u=.51*Math.cos(A),f=u*a,h=u*l,d=I0(e,n,s,r-f,o-h),m=I0(e,n,s,r+f,o+h);if(d==null||m==null)return;let p=Math.atan2(d-m,2*u);if(i.position.y=.5*(d+m),i.rotation.x=p,Math.abs(p-A)<5e-4)return;A=p}}function tu(i,t,e){let n=t*3;function s(r,o,a,l,A){let c=l-i[r],u=A-i[r+2],f=i[o]-i[r],h=i[o+2]-i[r+2],d=i[a]-i[r],m=i[a+2]-i[r+2],p=f*m-h*d;if(Math.abs(p)<1e-8)return;let g=(c*m-u*d)/p,C=(f*u-h*c)/p;if(g>=-1e-6&&C>=-1e-6&&g+C<=1.000001)return i[r+1]+g*(i[o+1]-i[r+1])+C*(i[a+1]-i[r+1])}return(r,o,a)=>{let l=(r-e)/2;for(let A=Math.max(0,l-2);A<=l+1&&(A+1)*n<i.length;A++)for(let c=0;c<t-1;c++){let u=A*n+3*c,f=u+n,h=s(u,f,f+3,o,a)??s(u,f+3,u+3,o,a);if(h!==void 0)return h}}}import{road as UM}from"./race.js";function x0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let l=0;l<o.length;l+=3){let A=o[l],c=o[l+1],u=o[l+2],f=A%t,h=Math.floor(A/t),d=c%t,m=Math.floor(c/t),p=u%t,g=Math.floor(u/t),C=(m-h)*(p-f)-(d-f)*(g-h);if(C===1)continue;let _=Math.min(f,d,p),x=Math.max(f,d,p),y=Math.min(h,m,g),E=Math.max(h,m,g);for(let I=y;I<=E;I++)for(let M=_;M<=x;M++){let v=(I-h)*(p-f)-(M-f)*(g-h),B=(m-h)*(M-f)-(d-f)*(I-h);if(v<0||B<0||v+B>C)continue;let b=I*t+M,S=i[A]+(v*(i[c]-i[A])+B*(i[u]-i[A]))/C;s[2*b+a]=Math.round((S-i[b])*16)}}}return e&&(r(e,0),r(n,1)),s}var eu=2310,nu=5500,iu=3850;function su(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?iu:eu}.,d);
  float farWeight=smoothstep(4640.,${nu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var _0=su(!1);function E0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let l=o-1;l<=o+1;l++)e.add(n(a,l))}return(s,r)=>e.has(n(s,r))}function y0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let l=t[a],A=t[a+1],c=t[a+2],u=Math.min(l%e,A%e,c%e),f=Math.floor(Math.min(l,A,c)/e);if(Math.max(l%e,A%e,c%e)-u!==1||Math.floor(Math.max(l,A,c)/e)-f!==1||!(u+f&1)||!r(u+n,f+s))continue;let h=u+f*e,d=o[h];d===-1?o[h]=a:(t[d]=h,t[d+1]=h+e,t[d+2]=h+e+1,t[a]=h,t[a+1]=h+e+1,t[a+2]=h+1)}for(let a=0;a<e-1;a++)for(let l=0;l<e-1;l++){if(!(l+a&1)||r(n+l,s+a))continue;let A=6*(a*(e-1)+l),c=a*e+l;i[A+2]=c+1,i[A+3]=c+e}}var lr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,l=0,A=0,c=0;for(s&1?a=l=A=e:r=o=c=e;(s>>=1)>1;){let f=r+a>>1,h=o+l>>1;s&1?(a=r,l=o,r=A,o=c):(r=a,o=l,a=A,l=c),A=f,c=h}let u=n*4;this.coords[u+0]=r,this.coords[u+1]=o,this.coords[u+2]=a,this.coords[u+3]=l}}createTile(t){return new ru(t,this)}},ru=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let l=a*4,A=n[l+0],c=n[l+1],u=n[l+2],f=n[l+3],h=A+u>>1,d=c+f>>1,m=h+d-c,p=d+A-h,g=(r[c*s+A]+r[f*s+u])/2,C=d*s+h,_=Math.abs(g-r[C]);if(o[C]=Math.max(o[C],_),a<e){let x=(c+p>>1)*s+(A+m>>1),y=(f+p>>1)*s+(u+m>>1);o[C]=Math.max(o[C],o[x],o[y])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function l(h,d,m,p,g,C){let _=h+m>>1,x=d+p>>1;Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+_]>t?(l(g,C,h,d,_,x),l(m,p,g,C,_,x)):(n[d*e+h]=n[d*e+h]||++r,n[p*e+m]=n[p*e+m]||++r,n[C*e+g]=n[C*e+g]||++r,o++)}l(0,0,a,a,a,0),l(a,a,0,0,0,a);let A=new Uint16Array(r*2),c=new Uint32Array(o*3),u=0;function f(h,d,m,p,g,C){let _=h+m>>1,x=d+p>>1;if(Math.abs(h-g)+Math.abs(d-C)>1&&s[x*e+_]>t)f(g,C,h,d,_,x),f(m,p,g,C,_,x);else{let y=n[d*e+h]-1,E=n[p*e+m]-1,I=n[C*e+g]-1;A[2*y]=h,A[2*y+1]=d,A[2*E]=m,A[2*E+1]=p,A[2*I]=g,A[2*I+1]=C,c[u++]=y,c[u++]=E,c[u++]=I}}return f(0,0,a,a,a,0),f(a,a,0,0,0,a),{vertices:A,triangles:c}}};var ou=new Map;function M0(i,t,e=t===65?55:90){ou.has(t)||ou.set(t,new lr(t));let n=ou.get(t).createTile(i);au(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=c=>s[c*2]+t*s[c*2+1];function l(c,u){return c<t&&u<t||c>=t*(t-1)&&u>=t*(t-1)?Math.abs(c-u):c%t===u%t&&(c%t===0||c%t===t-1)?Math.abs(c-u)/t:0}function A(c,u,f){if(l(c,u)>1){let h=(c+u)/2;A(c,h,f),A(h,u,f)}else l(u,f)>1?A(u,f,c):l(f,c)>1?A(f,c,u):o.push(c,u,f)}for(let c=0;c<r.length;c+=3)A(a(r[c]),a(r[c+1]),a(r[c+2]));return new Uint16Array(o)}function au(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let l=1;l<e.length;l++)e[l]>e[s]&&(s=l);let r=-1,o=t*.6,a=n===65?4:2;for(let l=a;l<n-a;l++)for(let A=a;A<n-a;A++){let c=l*n+A,u=e[c];if(u<1500||u<e[c+1]||u<=e[c-1]||u<e[c+n]||u<=e[c-n])continue;let f=u-Math.max(e[c-a],e[c+a],e[c-n*a],e[c+n*a]);f>o&&(o=f,r=c)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}var So={value:null};async function v0(){if(So.value)return;let i;try{let n=(await fetch("pavement.pack")).body.pipeThrough(new DecompressionStream("gzip"));if(i=new Uint8Array(await new Response(n).arrayBuffer()),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Ue(i,i.length===2?1:256,i.length===2?1:2048,An);t.wrapS=t.wrapT=Ve,t.magFilter=he,t.minFilter=Pe,t.generateMipmaps=!0,t.needsUpdate=!0,So.value=t}var B0=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function Ul(i,t,e){return`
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
  `}import{places as Wy,at as Ts,direction as qy,section as Jy,verge as cu,shoulder as S0}from"./race.js";var Pl=new Map;for(let i of Object.values(Wy.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),l={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,c=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let u=Math.floor((t-A)/32);u<=Math.floor((t+A)/32);u++)for(let f=Math.floor((e-c)/32);f<=Math.floor((e+c)/32);f++){let h=u*65536+f;Pl.has(h)||Pl.set(h,[]),Pl.get(h).push(l)}}function w0(i,t,e){let n=Pl.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),l=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+l*l<(e+.8)**2)return!1}return!0}var ba=new Map;for(let i=0;i<=65e3;i+=4){let t=Ts(i,0),e=Ts(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);ba.has(n)||ba.set(n,[]),ba.get(n).push(t,e,i)}function lu(i,t,e){if(!w0(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=ba.get(r*65536+o);if(a)for(let l=0;l<a.length;l+=3){let A=i-a[l],c=t-a[l+1];if(A*A+c*c<(7+e)**2)return!1}}return!0}function b0(i){let t=i.elements,e=t[12],n=t[14];if(!w0(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let l=ba.get(o*65536+a);if(l)for(let A=0;A<l.length;A+=3){let c=e-l[A],u=n-l[A+1];if(!(c*c+u*u>225))for(let f=l[A+2];f<l[A+2]+4&&f<65e3;f+=2){let h=e-Ts(f+2,0),d=n-Ts(f+2,1),m=c-h,p=u-d,g=Math.min(1,Math.max(0,(c*m+u*p)/Math.max(1e-9,m*m+p*p))),C=c-g*m,_=u-g*p,x=Math.hypot(C,_),y=Math.abs(C*t[0]+_*t[2])+Math.abs(C*t[4]+_*t[6])+Math.abs(C*t[8]+_*t[10]);if(x*x<=y+x*(Math.max(S0(f),S0(f+2))+.05))return!1;c=h,u=d}}}return!0}function T0(i,t,e,n){if(!(Ts(i)<1280))for(let s=i;s<Math.min(65e3,i+160);s+=8){let r=Jy(s);if(cu[r+5]!==1)for(let o of[-1,1]){let a=r+(o>0?2:0);if(cu[a]>=2||cu[a+1]<15)continue;let l=Math.imul(s+o,2654435761)>>>0,A=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;if(A()>.61+.24*Math.sin(s*.073))continue;let c=qy(s),u=Math.cos(c),f=Math.sin(c),h=12+A()*22,d=.56+A()**2*1.7,m=c+.25+A()*.42;for(let p=0;p<(e?4:7);p++){let g=p===0?d:d*(.12+.66*A()**2),C=o*(h-(p===0?0:A()*6)),_=p===0?0:(A()-.5)*11,x=Ts(s,0)+u*C+f*_,y=Ts(s,1)-f*C+u*_,E=t(x,y);if(E==null||E<Ts(s)-.5||!lu(x,y,2.3*g))continue;let I=g*(.47+.55*A());n(x,E-I*.24,y,g*.81,I,g*(1.06+.49*A()),(A()-.5)*.52,m+A()*.41,o*(.1+.44*A()),A()>.5?14806001:12962754)}}}}var Ol=`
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
`;function R0(i,t,e,n,s){let r=192/(n-1);function o(a,l){let A=t*192+a*r,c=e*192+l*r,u=s(A-r,c),f=s(A+r,c),h=s(A,c-r),d=s(A,c+r),m=u==null||f==null?0:u-f,p=h==null||d==null?0:h-d,g=1/Math.hypot(m,2*r,p);i.setXYZ(l*n+a,m*g,2*r*g,p*g)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Gl=`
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
}`;function Au(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}function D0(i,t,e,n){let s=n?1:0;for(let r=s+1;r<i.length;r++){let o=i[r],a=o===t?-1/0:e*(o.s-t.s),l=r;for(;l>s&&i[l-1]!==t&&e*(i[l-1].s-t.s)>a;)i[l]=i[l-1],l--;i[l]=o}i.length>64&&(i.length=64)}function Q0(i){let t=i.count,e=i.instanceMatrix.array.slice(0,t*16),n=i.instanceColor.array.slice(0,t*3),s=i.geometry;s.boundingSphere||s.computeBoundingSphere();let r=new se,o=Array.from({length:t},(A,c)=>s.boundingSphere.clone().applyMatrix4(r.fromArray(e,c*16))),a=Int16Array.from({length:t},(A,c)=>c),l=new Int16Array(t);return Au(i),i.instanceMatrix.setUsage(ze),i.instanceColor.setUsage(ze),(A,c)=>{let u=0,f=t;for(let d=0;d<t;d++)c&&c.intersectsSphere(o[d])?l[u++]=d:A.intersectsSphere(o[d])&&(l[--f]=d);i.sunCount=u,i.castShadow=u>0;let h=!1;for(let d=0;d<u+t-f;d++){let m=d<u?l[d]:l[t-1-(d-u)];a[d]!==m&&(a[d]=m,h=!0,i.instanceMatrix.array.set(e.subarray(m*16,m*16+16),d*16),i.instanceColor.array.set(n.subarray(m*3,m*3+3),d*3))}if(i.count=u+t-f,h)for(let d of[i.instanceMatrix,i.instanceColor])d.clearUpdateRanges(),d.addUpdateRange(0,i.count*d.itemSize),d.needsUpdate=!0}}var fu=512,du=16,Xy=65,kl=5,hu=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]);function Zy(i){let t=new F(...i).normalize(),e=new F(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new se().makeBasis(e,n,t).transpose(),r=new Ki(new Float32Array(Xy*64*kl),kl);r.setUsage(ze);let o=new se,a=o.elements,l=0;function A(h,d,m){l=0;let p=du/fu,g=C=>-p*Math.round((C.x*h+C.y*d+C.z*m)/p);s.setPosition(g(e),g(n),0)}function c(h,d,m,p,g,C,_){let x=r.array,y=l++*kl;x[y++]=a[0]*h+a[4]*d+a[8]*m+a[12],x[y++]=a[1]*h+a[5]*d+a[9]*m+a[13],x[y++]=a[0]*p+a[4]*g+a[8]*C+a[12],x[y++]=a[1]*p+a[5]*g+a[9]*C+a[13],x[y]=_}function u(h,d,m){c(h.x,h.y,h.z,d.x,d.y,d.z,m)}function f(h,d,m){o.multiplyMatrices(s,h),gu(c,d,m)}return{field:s,reset:A,data:r,bike:f,limb:u,get count(){return l}}}function F0(i){let t=Zy(i),e=new un(fu,fu,{format:qe,depthBuffer:!1}),n=new Gi,s=new Hi;n.background=new Ct(0);let r=new Vi;r.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("ends",new xn(t.data,4,0)),r.setAttribute("radius",new xn(t.data,1,4));let o=new Le({depthWrite:!1,depthTest:!1,blending:to,blendEquation:el,blendSrc:fa,blendDst:fa,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/du},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new jt(r,o);a.frustumCulled=!1,n.add(a);function l(c){r.instanceCount=t.count,t.data.clearUpdateRanges(),t.count&&t.data.addUpdateRange(0,t.count*kl),t.data.needsUpdate=!0,c.setRenderTarget(e),c.render(n,s),c.setRenderTarget(null)}function A(c){let u=c.onBeforeCompile,f=c.customProgramCacheKey();c.customProgramCacheKey=()=>f+"-peloton",c.onBeforeCompile=function(h,d){u.call(this,h,d),h.uniforms.riderMap={value:e.texture},h.uniforms.sunField={value:t.field},h.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+h.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+du+".+vec2(.5);"),h.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+h.fragmentShader}}return{batch:t,render:l,receive:A}}var pu=Rl(),jy=new F,$y=new F;function uu(i,t,e,n,s,r,o,a){let l=pu.point(jy.set(t,e,n)),A=pu.point($y.set(s,r,o));i(l.x,l.y,l.z,A.x,A.y,A.z,a)}function gu(i,t,e){pu.turn(t);for(let n of[-.51,.51])for(let s=1;s<hu.length;s++){let[r,o]=hu[s-1],[a,l]=hu[s];n<0?uu(i,0,.344+r,n+o,0,.344+a,n+l,.024):i(0,.344+r,n+o,0,.344+a,n+l,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),uu(i,0,.94,-.37,0,.95,-.51,.019),uu(i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var zl=10,L0=3510,tM=new F(1,-1,1),eM=new Ct(1646634);function nM(){let i=new Ki(new Float32Array(L0*zl),zl);i.setUsage(ze);let t=new se,e=new se,n=new se,s=new Ct,r=new Ct,o=0,a=0,l=null,A=1;function c(m){o=0,t.copy(m.matrixWorldInverse)}function u(m,p,g,C,_){a=m,A=1-sn.smoothstep(C,9,15),s.set(p),r.set(g),l=_}function f(m,p,g,C,_,x,y,E){let I=e.elements,M=i.array,v=I[2]*m+I[6]*p+I[10]*g+I[14],B=I[2]*C+I[6]*_+I[10]*x+I[14];if(v>-.25||B>-.25||o>=L0)return;let b=o++*zl;M[b++]=I[0]*m+I[4]*p+I[8]*g+I[12],M[b++]=I[1]*m+I[5]*p+I[9]*g+I[13],M[b++]=v,M[b++]=I[0]*C+I[4]*_+I[8]*x+I[12],M[b++]=I[1]*C+I[5]*_+I[9]*x+I[13],M[b++]=B;let S=E===!0?s:E===r?r:eM;M[b++]=y*A,M[b++]=S.r,M[b++]=S.g,M[b]=S.b}function h(m,p,g){l?.bike(m,p,g),n.makeRotationZ(-2*a).scale(tM),e.multiplyMatrices(t,m).multiply(n),gu(f,p,g)}function d(m,p,g,C=!1){l?.limb(m,p,g),f(m.x,m.y,m.z,p.x,p.y,p.z,g,C?r:!1)}return{reset:c,select:u,bike:h,limb:d,data:i,get count(){return o}}}function N0(i){let t=nM(),e=new Gi,n=new un(i?320:512,i?192:320),s=new Vi;s.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);for(let[A,c,u]of[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]])s.setAttribute(A,new xn(t.data,c,u));let r=new Le({vertexShader:`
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
   }`}),o=new jt(s,r);o.frustumCulled=!1,e.add(o);function a(A,c){c.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),s.instanceCount=t.count,t.data.clearUpdateRanges(),t.count&&t.data.addUpdateRange(0,t.count*zl),t.data.needsUpdate=!0;let u=A.getRenderTarget(),f=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,c),A.setRenderTarget(u),A.setClearAlpha(f)}function l(A){let c=A.onBeforeCompile;A.onBeforeCompile=function(u,f){c.call(this,u,f),u.uniforms.wetRiders={value:n.texture},u.vertexShader=`varying vec4 reflectionClip;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),u.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+u.fragmentShader}}return{batch:t,render:a,receive:l}}var U0="vec3(188.,203.,216.)/255.";function Ta(i,t,e=null,n=null){return new Le({side:re,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:So,chalkMap:Eo,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:Xe},vertexShader:(t?Wh:"")+`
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
      ${t?qh:""}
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
    }`,fragmentShader:(t?Jh:"")+`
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
        ${t?Ul("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${U0}:vec3(.92,.91,.9),haze),1.);
    }`})}function P0(i){return new Le({uniforms:{clouds:{value:i},weather:Xe},side:tn,depthWrite:!1,vertexShader:`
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
       overcast=mix(${U0},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var Hl={x:43313.4,z:16197.5,y:1607.4,r:9.8},O0;function G0(i,t,e,n,s){let{x:r,y:o,z:a,r:l}=Hl,A=s?48:80;function c(f,h){let d=[],m=[],p=[],g=[];for(let x=0;x<A;x++){let y=2*Math.PI*x/A;for(let E=0;E<f.length;E++){let[I,M,v]=f[E],B=I*Math.cos(y),b=I*Math.sin(y);if(d.push(r+B,o+M-b*.003,a+b),m.push(B/5,b/5),p.push(v,v,v),E){let S=x*f.length+E,T=(x+1)%A*f.length+E;g.push(S-1,T-1,S,T-1,T,S)}}}let C=new Ft;for(let[x,y,E]of[["position",d,3],["uv",m,2],["color",p,3]])C.setAttribute(x,new pt(y,E));C.setIndex(g),C.computeVertexNormals();let _=new jt(C,h);_.receiveShadow=!0,i.add(_)}O0??=Ta(e.map,!1),c([[l-.45,.14,2.9],[l,.11,3.4],[l+.04,-.072,1.48],[l+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],O0),c([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[l-.4,.08,.69]],n),c([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let u=(...f)=>i.shape(...f);for(let f=0;f<13;f++){let h=f*2.4,d=1+Math.sqrt(f)*1.47,m=.9+.36*Math.cos(f*13.23);for(let p=0;p<2;p++)u("leaf"+(2+f%2),9998182,d*Math.cos(h),.86+m*.22,d*Math.sin(h),2.7,m,1,0,h+p*Math.PI*.5)}for(let f of[0,1.52,2.96,4.48])for(let h=0;h<2;h++)u("leaf3",9539432,2*Math.cos(f),2.98,2*Math.sin(f),3.8,5.7,1,0,f+h*Math.PI*.5);for(let[f,h,d,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(h,m,d),t.rotation.set(0,f,0),t.updateMatrix();for(let p of[-.88,.88])u("bar",7765119,p,.65,0,.045,1.28,.045);u("box",15066846,0,1.42,0,3.34,.87,.09),u("box",1133977,0,1.42,.053,3.26,.78,.036);for(let p=-2;p<=2;p++)for(let g of[-1,1])u("box",16184553,p*.63,1.42+g*.151,.083,.434,.137,.026,0,0,-g*.84)}}function iM(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,l=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,c=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(c)<1e-8&&Math.abs(l)>o.d)continue;let u=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,f=Math.abs(c)<1e-8?-1/0:(l-Math.sign(c)*o.d)/c,h=Math.max(0,u,f);if(h>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(c)<1e-8?1/0:(l+Math.sign(c)*o.d)/c)>h&&(r=h)}return r}function k0({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(f,h,d){let m=f;for(let p=0;p<2;p++){let g=t(m);m-=(h-i(m,0))*Math.sin(g)+(d-i(m,1))*Math.cos(g)}return m}function l(f,h,d,m,p){let g=a(f,h,d);if(!n(g))return m;let C=i(g);return p-C<2.54||Math.abs(C-m)>2.35?m:Math.hypot(h-i(g,0),d-i(g,1))-e(g)<7.3?C+.075:m}function A(f,h,d,m,p,g){let C=a(f,m,p);if(!n(C)||g-i(C)<2.2||g-i(C)>4.8)return!1;let _=i(C,0)-m,x=i(C,1)-p,y=Math.hypot(_,x),E=y-e(C);return E<.45||E>7.4?!1:_*(m-h)+x*(p-d)>.64*y*Math.hypot(m-h,p-d)}let c=new Map;function u(f,h){let d=[];for(let C=f/160-1;C<=f/160+1;C++)for(let[_,x,y,,E,I,M]of s[C]??[])_<f-44||_>f+204||d.push({x,z:y,radius:Math.hypot(E,I)*.5+17,w:E/2,d:I/2,c:Math.cos(M),t:Math.sin(M)});if(!d.length)return;let m=[3,.014,.09,.235,.262],p=[3,.198,.569,.811,.597],g=14536634;for(let C of[-1,1]){let I=function(v){h([v.pt(1.68,-.43),v.pt(2.06,-.43),v.pt(2.06,v.top+.09),v.pt(1.68,v.top+.09)],g,m,[.22,.22,.74,.74])},M=function(){x&&I(x),x=null},_,x;for(let v=f;v<=f+160;v+=2){if(!n(v)){M(),_=null;continue}let B=i(v,0),b=i(v,1),S=i(v),T=e(v),Q=C*Math.cos(t(v)),L=-C*Math.sin(t(v)),O=(N,K)=>[B+Q*(T+N),S+K,b+L*(T+N)],P=iM(B,b,Q,L,d)-T,W=N=>r(B+Q*(T+N),b+L*(T+N))??S,U=P<7.4&&W(P)<S+1.4,k=U?Math.max(1.48,P+.52):1.76,J=1-.46*o(v,C*(T+1.24)),Z=W(12)-S,tt=Math.min(1.96,.78+.34*Math.max(0,Z));c.set(C*v,k);let H={pt:O,dist:P,approach:U,light:J,top:tt,bank:Z};if(_){let N=_,K=H;if(!(N.approach||K.approach)&&d.some(z=>(z.x-B)*Q+(z.z-b)*L>0&&(z.x-B)**2+(z.z-b)**2<z.radius*z.radius)&&Math.min(N.dist,K.dist)>2.5&&(Math.max(N.bank,K.bank)>.12||Math.floor((v+C*4)/2)%12<9)){x||I(N),x=K;let z=(at,mt,St,wt,xt,Kt,vt)=>h([N.pt(at,mt(N)),K.pt(at,mt(K)),K.pt(St,wt(K)),N.pt(St,wt(N))],Kt,xt,vt),st=at=>at.top,ht=at=>at.top+.092;z(1.68,()=>-.43,1.68,st,m,g,[.16,.16,K.light*.84,N.light*.84]),z(1.68-.042,st,1.68-.042,ht,p,11839642,[.53,.53,.8,.8]),z(1.68-.042,ht,2.06,ht,p,15655633,[N.light,K.light,K.light,N.light]),z(2.06,ht,2.06,()=>-1.4,m,9076334,[.85,.85,.28,.28])}else M()}_=H}M()}}return{threshold:l,shopClear:A,build:u,width:(f,h)=>c.get(h*f)??(n(f)&&f>960?1.76:void 0)}}function z0(i,t,e,n){if(i?.signal===void 0||i.line[0]!==t||e!==-i.side)return 0;let s=n-i.signal;return s>=0&&s<.96?Math.sin(s*Math.PI/.48)**2:0}var H0={near:{Type:Uint16Array,stride:49,size:1564353},terrain:{Type:Int16Array,stride:1280,size:819200},relief:{Type:Uint8Array,stride:2048,size:2097152}};function sM(i,t){let{Type:e,stride:n,size:s}=H0[i],r=new e(t);if(r.length!==s)throw Error("Incomplete survey "+i);for(let o=1;o<n;o++)r[o]+=r[o-1];r[n]+=r[n-1]+r[0];for(let o=n+1;o<r.length;o++)r[o]+=r[o-1]+r[o-n]-r[o-n-1];return t}async function Vl(i){if(typeof DecompressionStream=="function")try{let r=await fetch(i+".pack");if(!r.ok)throw Error("Survey download "+r.status);let o=r.body.pipeThrough(new DecompressionStream("gzip"));return sM(i,await new Response(o).arrayBuffer())}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=H0[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function V0(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,l,A,c,u=1,f){e.fill(1/0),n.fill(-1);for(let h=0;h<o.length;h++){let d=o[h];if(d===a)continue;let m=s[d.id],p=u*(d.s-a.s);if(d!==l&&p>=t+m*.65)continue;let g=d.x-a.x-A*.45,C=d===l?-1/0:p+(f?f.body[d.id]:g*g*(c<1?1.3:.56))-m*.85,_=i-1;if(!(C>=e[_])){for(;_>0&&C<e[_-1];)e[_]=e[_-1],n[_]=n[_-1],_--;e[_]=C,n[_]=d.id}}s.fill(0),s[a.id]=1;for(let h=0;h<i&&n[h]>=0;h++)s[n[h]]=1;return s}}function K0(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,l){if(o<=0)return 1/0;let A=Math.abs(s),c=Math.abs(r);if(A>=o+a||c>=o+l)return 1/0;let u=Math.max(0,(A+a-o)/(2*a)),f=Math.max(0,(c+l-o)/(2*l));return 1.35*(A/o)**2+6*(u+f)}function n(s,r,o,a){let l=o.elements,A=a.elements,c=l[0]*r.x+l[4]*r.y+l[8]*r.z+l[12],u=l[1]*r.x+l[5]*r.y+l[9]*r.z+l[13],f=l[3]*r.x+l[7]*r.y+l[11]*r.z+l[15];i[s]=e(c+.34*l[4],u+.34*l[5],f+.34*l[7],.32*A[0],.54*A[5]),t[s]=e(c-.32*l[4],u-.32*l[5],f-.32*l[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function Y0(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),l=t.get(o*1e3+a);if(l===void 0)return null;let A=(s-192*o)/(4*n),c=(r-192*a)/(4*n),u=l+n*(Math.floor(A)+49*Math.floor(c)),f=A%1,h=c%1;return((1-Math.max(f,h))*i[u]+Math.min(f,h)*i[u+50*n]+Math.max(0,f-h)*i[u+n]+Math.max(0,h-f)*i[u+49*n])/20}}function W0(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(l,A,c,u){let f=i.length/3,h=Math.min(l.y-.18,c-1.5);r=Math.max(r,l.y-c),i.push(l.x,l.y,l.z,l.x,h,l.z);let d=l.x/9,m=l.z/9;t.push(d,m,d,m),e.push(u[0],0,u[2],u[0],0,u[2]),s.push(1,1,1,.57,.57,.57),A||n.push(f-2,f-1,f,f,f-1,f+1)}function a(l,A){if(r<.03)return;let c=new Ft;for(let[f,h,d]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])c.setAttribute(f,new pt(h,d));c.setIndex(n);let u=new jt(c,A);u.receiveShadow=!0,l.add(u)}return{add:o,finish:a}}async function wo(i,t,e,n,s){async function r(o,a={}){let l=await fetch(o,{signal:e});if(!l.ok)throw Error("Photo "+o+" returned "+l.status);let A=await l.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}var q0=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var rM=new Set(q0),Rs=768;function J0(i,t){let e={},n=Array.from({length:4},(r,o)=>({id:-1,map:e["valleyMap"+o]={value:i},rect:e["valleyRect"+o]={value:new F}}));async function s(r,o,a,l){r.controller?.abort();let A=r.map.value;if(A!==i&&(A.dispose(),A.image.close()),r.map.value=i,r.rect.value.set(0,0,0),r.id=l,l<0)return;let c=r.controller=new AbortController;try{let u=await wo("valley/"+o+"-"+a+".jpg",t,c.signal,768,768);if(c.signal.aborted){u.close();return}let f=new Ke(u);f.flipY=!1,f.colorSpace=de,f.anisotropy=t?1:4,f.needsUpdate=!0,r.map.value=f,r.rect.value.set(o*Rs,a*Rs,0)}catch(u){c.signal.aborted||console.warn("Using regional photo for block",l,u)}}return{uniforms:e,update(r,o,a){let l=Math.floor(r/Rs-.5),A=Math.floor(o/Rs-.5);for(let c=l;c<l+2;c++)for(let u=A;u<A+2;u++){let f=n[(c&1)+2*(u&1)],h=c*1e3+u,d=Math.max(0,Math.abs(r-(c+.5)*Rs)-Rs/2),m=Math.max(0,Math.abs(o-(u+.5)*Rs)-Rs/2),g=d*d+m*m<=365*365&&rM.has(h)?h:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-c)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;g!==f.id&&s(f,c,u,g);let C=f.rect.value;f.map.value!==i&&C.z<1&&(C.z=Math.min(1,C.z+a*2.5))}}}}var Kl=`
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
}`;function X0(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let l=[],A=[],c=[],u=[],f=new F,h=r?6:12;for(let p=o;p<=a;p+=r?2:1){let g=e(p),C=n(p),x=1.1+sn.smoothstep(p,512,578)*(1-sn.smoothstep(p,757,816))*(9+1.5*Math.sin(p*.142)+.6*Math.cos(p*.61));for(let y=0;y<=h;y++){let E=y/h,I=-.76+x*E,M=p+.55*I,v=.38*Math.sin(M*1.18)+.6*Math.sin(M*.42)+.13*Math.cos(p*6.72+I*3),B=C+1.82+E*E*3.6+v*(.6+E*.3)+.21*Math.sin(p*.07);f.set(B,I,0).applyMatrix4(g);let b=l.length/3;l.push(f.x,f.y,f.z),c.push((p+.26*I)/6.7,I/6);let S=(.84+.24*Math.sin(M*1.18))*(.44+.56*sn.smoothstep(I,-.45,1.1));if(u.push(S*.37,S*(.64+E*.22),S*(1.19-.34*E)),p>o&&y){let T=b-h-1;A.push(T-1,T,b,b,b-1,T-1)}}}let d=new Ft;for(let[p,g,C]of[["position",l,3],["uv",c,2],["color",u,3]])d.setAttribute(p,new pt(g,C));d.setIndex(A),d.computeVertexNormals(),s.cutting??=new De({map:s.stone.map,side:re,vertexColors:!0,flatShading:!0});let m=new jt(d,s.cutting);m.receiveShadow=!0,m.castShadow=!r,i.add(m)}var oM=Math.PI,Z0=oM*2,Ds=i=>Math.min(1,Math.max(0,i));function aM(i,t,e){let n=.04+.22*e,s=t>1e-6?Math.sin(t)/t:1;return-Math.cos(2*(i-n)+t)*s}function cM(i){let t=(i.watts??310)/(Math.max(50,i.rpm??80)*(Z0/60));return Ds((t-30)/50)}function j0(i,t,e,n,s,r=0,o=0){let a=i.gridOrigin==null?2:Math.max(0,i.s-i.gridOrigin),l=Ds((a-.075)/(.78+i.id%6*.048)),A=1-l*l*(3-2*l),c=i.support??(i.id%3===1?-1:1),u=A*A,f=i.phase,h=(i.stand||0)*(1-e),d=h*h*(3-2*h),m=4*d*(1-d),p=d-.085*m,g=(i.drive??1)*(1-.72*e),C=g*Ds((i.watts??310)/430),_=i.barLoad??cM(i),x=.62+.38*_,y=Math.sin(f-.14),E=d?Math.sin(f-.14-.12*d*y*y):y,I=E*(1+.18*d*_*(1-E*E)),M=-aM(f,0,d),v=Ds((10-i.v)*.2),B=i.id?(i.id*37%23-11)/11:0,b=d*g,S=b*(i.posture||0)*(1-A),T=-.092*c*u-(.012*C+((.083+.012*B)*b+.018*S)*x)*I,Q=.075*c*u+(.54+.3*d)*T-.004*g*Math.sin(f+.21),L=-.52*T-(.013*C+.042*b)*Math.cos(f-.17),O=-(.018*C+.065*b)*Math.sin(f+.18),P=-.06,W=-Math.sin(O)*Math.cos(L),U=Math.sin(L),k=.088*Math.cos(O)*Math.cos(L),J=.088*(U*Math.cos(P)-W*Math.sin(P)),Z=.088*(U*Math.sin(P)+W*Math.cos(P)),tt=Ds((Math.abs(t-.4)-.1)/.3),H=tt*tt*(3-2*tt)*(i.brakeLoad||0)*(1-d)*(1-A)*(1-e)*(1-Math.abs(r))*(1-(i.tops||0))*(1-.65*Math.abs(o)),N=H*(.052+.12*t*t),K=.046*(1-u)+d*(.05-.011*M)+.006*m-.066*u+.037*4*A*(1-A),X=p*(.121+.012*v)+.158*A-.013*H,z=Math.sin(s*(2.8+.01*(i.id%17))+i.id)*.006,st=-.976+N+.114*(i.tops||0)*(1-e)+.23*u-.33*t+d*(.045*v-.055)+g*(.007+.017*d)*M+z,ht=o*(1-e)*(1-Math.abs(r))*(1-d),at=-T*1.27-ht*(.22+i.id%5*.018),mt=-T*.8-ht*(.64+i.id%7*.024),St=ht*(1-g)*(.48+i.id%6*.04),wt=.21*r+g*(.017+(.055*d+.021*S)*x)*Math.sin(f+.38),xt=1.063+K,Kt=.166-X,vt=n*1.06,zt=Math.cos(at),ue=Math.sin(at),ae=Math.cos(st),ve=Math.sin(st),_e=.47*vt,pe=Q-ue*ae*_e,Y=xt+zt*ae*_e,Ce=Kt+ve*_e,Xt=Math.cos(wt),Gt=-Math.sin(wt),ut=pe+(.24-.19*d)*T+.062*ht;return{rock:T,rise:N,ankleDrive:d+(1-d)*g,tension:g*(1-A)*Ds((i.watts??0)/(Math.max(50,i.rpm??80)*(55*Z0/60))),heelRise:.125+.16*d+.025*B+.02*S,free:A,support:c,travel:a,hipX:k,hipY:J,hipZ:Z,hipRoll:L,hipYaw:O,hipPitch:P,sway:Q,lift:K,shift:X,pitch:st,roll:at,twist:wt,y:xt,z:Kt,torso:vt,sx:pe,sy:Y,sz:Ce,headX:ut,headRoll:mt,kneeOpen:St,rightX:zt*Xt+ue*ve*Gt,rightY:ue*Xt-zt*ve*Gt,rightZ:ae*Gt}}function mu(i,t){let e=Ds(2*t-(i>0?1:0));return e*e*(3-2*e)}function $0(i,t,e){if(e<0){let s=mu(t,-e);return i.x=t*(.208-.091*s),i.y=.958-.011*s+.043*Math.sin(Math.PI*s),i.z=-.579+.051*s,i}let n=Ds(e*2-(t>0?1:0));return n=n*n*(3-2*n),i.x=t*(.208+.034*Math.sin(Math.PI*n)),i.y=.958-.117*n,i.z=-.579-.033*n-.014*Math.sin(Math.PI*n),i}var Yl=[2,.024,.512,.091,.571];function tg(i,t,e,n,s,r,o,a,l){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let c=(e+n)/2,u=Math.min(1.45,A*.22),f=s+r*1.075,h=f-u*.31,d=h-.17;for(let C of[-.5,0,.5]){let _=c+C*A;if(!l(t(_,d),t(_,d,u)))return!1}let m=2*Math.round(A/.88)+1,p=[2314059,9318443,3231344][a],g=16775390;for(let C=0;C<m;C++){let _=c+A*(C/m-.5),x=c+A*((C+1)/m-.5),y=C%2?g:p,E=t(_,h,u),I=t(x,h,u);i([E,I,t(x,f,.025),t(_,f,.025)],Yl,[.92,1,.67,.61],y);let M=t(_,d+.032,u),v=t(x,d+.032,u);i([M,v,I,E],Yl,[.77,.74,.62,.64],y),o||i([v,M,t((_+x)/2,d,u)],Yl,[.74,.77,.82],y)}for(let C of[c-A/2,c+A/2])i([t(C,h,.02),t(C,h,u),t(C,f,.02)],Yl,[.34,.58,.68],p);return!0}var bo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],Ar=2226.6;function eg(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=Ar-6.3,a=Ar-13.7;for(let l=0;l<bo.length;l++){let p=function(g,C,_,x,y,E=0,I=r,M=null){i([m(C,_,E),m(g,_,E),m(g,x,E),m(C,x,E)],I,M,y)},[A,c]=bo[l],[u,f]=bo[(l+1)%bo.length],h=Math.hypot(u-A,f-c),d=Math.ceil(h/2.5),m=(g,C,_)=>[A+(u-A)*g+(f-c)*_/h,C,c+(f-c)*g-(u-A)*_/h];for(let g=0;g<d;g++){let C=g/d,_=(g+1)/d;p(C,_,e,o,11577242,0,s,[.29,.29,.75,.75]),p(C,_,o,Ar,7830913,0,r,[.82,.82,.55,.55]),p(C,_,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),p(C,C+.135/h,o,Ar,3553603,.12),n||(p(C,_,o+2.8,o+2.92,2436409,.1),p(C,_,o+4.16,o+4.34,2698806,.1),p(C,_,o+.2,o+.48,10367537,.1))}if(p(0,1,Ar-.42,Ar,2369077,.19),l===0||l===6)for(let g of[.12,.57])p(g,g+.28,a-.8,o-.46,3487283,.08),p(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[l,A,c,u]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([l,A,c].map(f=>[bo[f][0],Ar,bo[f][1]]),u,[0,0,4,3])}function cg(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,l=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),A=Math.round((217+l)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([A,A,A,255],4*(256*n+s))}let e=new Ue(t,256,256);return e.wrapS=e.wrapT=Ve,e.generateMipmaps=!0,e.minFilter=Pe,e.magFilter=he,e.needsUpdate=!0,new De({map:e,vertexColors:!0,side:re})}var Iu=[3,.012,.03,.165,.94],Cu=[3,.012,.21,.158,.42],ng=[3,.38,.63,.62,.91],ig=[0,1,2,4,5,6,7,8],sg=[16182754,14273977,14738394,16179659,13818590],rg=[4671825,3422530,5461603,4212304,6642773,9916473];function og(){let i=[],t=[],e=[],n=[],s=new Ct,r,o,a,l;function A(f,h,d){r=f,o=h,a=Math.cos(d),l=Math.sin(d)}function c(f,h,d,m){let p=i.length/3;s.set(h);let[g,C,_,x]=d;for(let y=0;y<f.length;y++){let[E,I,M]=f[y];i.push(r+a*E+l*M,I,o+a*M-l*E);let v=m?.[y]??1;t.push(s.r*v,s.g*v,s.b*v),e.push(f.length===3&&y===2?(g+_)*.5:y===1||y===2?_:g,y<2?C:x)}n.push(p,p+1,p+2),f.length===4&&n.push(p,p+2,p+3)}function u(f,h){if(!n.length)return;let d=new Ft;for(let[p,g,C]of[["position",i,3],["uv",e,2],["color",t,3]])d.setAttribute(p,new pt(g,C));d.setIndex(n),d.computeVertexNormals();let m=new jt(d,h);m.castShadow=m.receiveShadow=!0,f.add(m)}return{origin:A,face:c,add:u}}function ag([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*lg(i,t,e,n,s,r,o,a,l){if(!t?.length&&!a)return;let A=og(),c=og(),u=0;for(let[f,h,d,m,p,g,C,_]of t??[]){let Z=function(tt,H,N,K,X,z){for(let st=0;st<4;st++){let ht=(at,mt)=>[tt+N*[1,1,-1,-1][at%4],mt,H+N*[1,-1,-1,1][at%4]];if(k([ht(st,K),ht(st+1,K),ht(st+1,X),ht(st,X)],Iu,null,z?E:11373429),z){let at=ht(st,X),mt=ht(st+1,X);c.face([at,mt,[tt,X+N*2.75,H]],4212308,[0,0,1,2])}}z||c.face([[tt-N,X,H+N],[tt+N,X,H+N],[tt+N,X,H-N],[tt-N,X,H-N]],3157289,[0,0,.25,.25])};++u%3===0&&(yield i);let x=e(),y=e(),E=sg[Math.floor(x*sg.length)],I=rg[Math.floor(y*rg.length)],M=Math.cos(C),v=Math.sin(C),B=(tt,H)=>n(h+tt*M+H*v,d-tt*v+H*M)??s(f),b=p/2,S=g/2,T=[B(-b,-S),B(b,-S),B(b,S),B(-b,S)],Q=B(0,0)-.14,L=Math.min(Q-10,...T)-2.8,O=Q+m,P=_?.86:Math.min(.53+.34*x,5.5/S),W=O+S*P,U=_?3:m<4.7?x<.6?3:7:ig[Math.floor(y*73+x*51)%ig.length];A.origin(h,d,C),c.origin(h,d,C);let k=(tt,H,N,K=E)=>A.face(tt,K,ag(H),N);if(f===64860&&Math.abs(h-26526.97)<.1){eg(k,c,L,o);continue}for(let tt=0;tt<4;tt++){let H=tt%2?g:p,N=(st,ht,at=0)=>{switch(tt){case 0:return[st,ht,S+at];case 1:return[b+at,ht,-st];case 2:return[-st,ht,-S-at];default:return[-b-at,ht,st]}},K=(st,ht,at,mt,St,wt,xt,Kt)=>k([N(st,at,Kt),N(ht,at,Kt),N(ht,mt,Kt),N(st,mt,Kt)],St,wt,xt),X=Math.max(1,Math.round(H/9.5)),z=H/X;for(let st=0;st<X;st++){let ht=-H/2+st*z,at=ht+z,[mt,,St]=N((ht+at)*.5,0),wt=Math.min(Q,Math.max(Q-8,B(mt,St)-.18)),xt=a&&!_?a.threshold(f,h+mt*M+St*v,d-mt*v+St*M,wt,O):wt,Kt=O-xt,vt=Math.max(1,Math.min(7,Math.round(Kt/3.05))),zt=_?3:st===0||U===5?U:(U+st*2)%9,ae=(tt+st)%2?.987:.013,ve=1-ae,_e=ut=>{let[Vt,,Lt]=N(ut,0);return B(Vt,Lt)},pe=_e(ht),Y=_e(at),Ce=B(mt,St),Xt=xt-Math.min(pe,Ce,Y),Gt=Xt>.38?Math.max(L,xt-Xt-.65):xt;if(Gt>L+.001&&K(ht,at,L,Gt,Iu,[.19,.19,.48,.48],11246477),Xt>.38){let ut=Math.ceil((xt-Gt)/(o?2.6:1.6)),Vt=Math.ceil(z/(o?3.8:2.6)),Lt=(Nt,D)=>.38+.49*sn.smoothstep(Nt-D,-.05,.84);for(let Nt=0;Nt<Vt;Nt++){let D=ht+z*Nt/Vt,w=ht+z*(Nt+1)/Vt,q=_e(D),At=_e(w);for(let ot=0;ot<ut;ot++){let ct=Gt+(xt-Gt)*ot/ut,lt=Gt+(xt-Gt)*(ot+1)/ut,it=.05+.105*((ot+Nt)%3);K(D,w,ct,lt,[3,.012,it,.232,it+.16],[Lt(ct,q),Lt(ct,At),Lt(lt,At),Lt(lt,q)],14602947)}}!o&&Xt>.83&&K(ht,at,xt-.14,xt,[3,.204,.57,.82,.6],null,12104358,.034)}if(_){K(ht,at,xt,O,Iu,[.57,.57,.83,.83]);let ut=(ht+at)/2;K(ut-.72,ut+.72,xt+Kt*.28,O-1.12,ng,null,7563106,.045)}else{let ut=vt===1?O:xt+Kt*2/vt,Vt=Kt/vt,Lt=Math.max(pe,Ce,Y)-xt,Nt=Lt>.78?Math.min(vt,Math.ceil((Lt-.65)/Vt)):0;if(Nt){let D=xt+Nt*Vt,w=Math.ceil(z/(o?4.6:3.8));for(let q=0;q<w;q++){let At=ht+q*z/w,ot=ht+(q+1)*z/w,ct=_e(At),lt=_e(ot),it=(et,gt)=>.32+.56*sn.smoothstep(et-gt,-.08,.95);for(let et=0;et<Nt;et++){let gt=xt+et*Vt,Rt=gt+Vt,G=.02+.052*((q+et)%3);K(At,ot,gt,Rt,[3,.012,G,.235,G+.335],[it(gt,ct),it(gt,lt),it(Rt,lt),it(Rt,ct)],14602947)}}Nt<vt&&!o&&K(ht,at,D-.115,D,[3,.2,.57,.82,.6],null,12104358,.032)}else{let D=!1;zt===8&&vt>=2&&a?.shopClear&&(D=tg(k,N,ht,at,xt,Vt,o,Math.floor(x*3),([q,At,ot],[ct,,lt])=>a.shopClear(f,h+q*M+ot*v,d-q*v+ot*M,h+ct*M+lt*v,d-ct*v+lt*M,At)));let w=vt>2?1:.76;if(D){let q=xt+1.075*Vt,At=.012+.976*1.075/2;K(ht,at,xt,q,[zt,ae,.012,ve,At],[.62,.62,.38,.38]),K(ht,at,q,ut,[zt,ae,At,ve,.988],[.89,.89,w,w])}else K(ht,at,xt,ut,[zt,ae,.012,ve,vt===1?.485:.988],[.63,.63,w,w])}for(let D=Nt||2;D<vt;D++)K(ht,at,xt+Kt*D/vt,xt+Kt*(D+1)/vt,[zt,ae,.52,ve,.987],[1,1,.78,.78])}}tt%2&&(k([N(-S,O),N(S,O),N(0,W)],[0,.17,.51,.74,.596],[.71,.71,.52],U===4?14661797:U===1||U===3?11643553:E),W-O>1.65&&!o&&(K(-.51,.51,O+.12,O+1.24,Cu,null,4602164,.035),K(-.43,.43,O+.18,O+1.17,ng,null,11840163,.05))),!o&&!(tt%2)&&K(-b,b,O-.16,O,Cu,null,4864304,.045)}let J=.31;for(let tt of[-1,1]){let H=-tt*(b+J),N=-H,K=tt*(S+J),X=O-P*J,z=(p+J*2)/3.2,st=Math.hypot(S+J,W-X)/3.2;c.face([[H,X,K],[N,X,K],[N,W,0],[H,W,0]],I,[0,0,z,st]),k([[H,X-.16,K],[N,X-.16,K],[N,X,K],[H,X,K]],Cu,null,4667698)}_&&t.some(([,tt,H,,N,K,,X])=>X&&N*K>p*g&&Math.hypot(tt-h,H-d)<26)||(_?Z(b*.54,0,Math.min(.4*b,.65*S,2.4),Q,W+3.2,!0):m>4.3&&Z(p*(x-.5)*.74,.15*S,.32,O-.15,W+.45+y,!1))}a&&(yield i,A.origin(0,0,0),a.build(l,(f,h,d,m)=>A.face(f,h,ag(d),m))),yield i,A.add(i,r.wall),c.add(i,r.slate)}function Ag(i,t,e,n,s,r,o,a){let l=[],A=[],c=[],u=[],f=new F,h=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let p of[-1,1]){let g=!1;for(let C=t;C<=t+160;C+=2){let _=s(C);if(!g&&!_)continue;let x=e(C),y=n(C),E=1-.57*o(C,p*(y+.7)),I=a?.width(C,p)??1.35;h[6][0]=I,h[6][2]=I>1.76?.43:.52,h[7][0]=I+.01;for(let M=0;M<h.length;M++){let[v,B,b]=h[M],S=l.length/3;if(f.set(p*(y+v),B,0).applyMatrix4(x),l.push(f.x,f.y,f.z),A.push(b*.72*E,b*.69*E,b*.63*E),c.push(v,C/2),g&&M){let T=S-h.length;u.push(T-1,S-1,S,T-1,S,T)}}g=_}}if(!u.length)return;let d=new Ft;d.setAttribute("position",new pt(l,3)),d.setAttribute("color",new pt(A,3)),d.setAttribute("uv",new pt(c,2)),d.setIndex(u),d.computeVertexNormals();let m=new jt(d,r);m.receiveShadow=!0,i.add(m)}function hg(i){let t=new De({side:re,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var xu=new Map;function ug(i,t){xu.has(t)||xu.set(t,new lr(t));let e=xu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return au(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let l=r[a]*2;o[a]=s[l]+s[l+1]*t}return o}}var Wl=`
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
}`,_u=new Map;function fg(i,t){let e=i*100+t;if(_u.has(e))return _u.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,l=a+t/2*(i+1),A=[];for(let c=0;c<t;c+=o===0?1:t)A.push(a+c*i);for(let c=0;c<t;c+=r+t===i-1?1:t)A.push(a+t*i+c);for(let c=t;c>0;c-=o+t===i-1?1:t)A.push(a+c*i+t);for(let c=t;c>0;c-=r===0?1:t)A.push(a+c);for(let c=0;c<A.length;c++)n.push(l,A[c],A[(c+1)%A.length])}let s=new fs(n,1);return _u.set(e,s),s}var dg=()=>Eu("woodlight",1,qe),pg=()=>Eu("crags",1,qe),gg=()=>Eu("pasture",2,An);async function Eu(i,t,e){let n=[];try{let l=await fetch(i+".mip"),A=new Uint8Array(await l.arrayBuffer());if(!l.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let c=0;for(let u=512;u>=1;u/=2){let f=c+u*u*t;n.push({data:A.subarray(c,f),width:u,height:u}),c=f}}catch(l){console.warn("Using neutral lighting for "+i,l),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Ue(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=Ve,a.magFilter=he,a.minFilter=Pe,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function mg(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let l=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let c=A*o/128,u=Math.floor(c),f=n(c-u),h=u*o,d=(u+1)%o*o;for(let m=0;m<128;m++){let p=m*o/128,g=Math.floor(p),C=(g+1)%o,_=n(p-g),x=l[h+g]*(1-_)+l[h+C]*_,y=l[d+g]*(1-_)+l[d+C]*_;t[A*128+m]+=a*(x*(1-f)+y*f)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Ue(new Uint8Array(s.buffer),128,128,qe);return r.wrapS=r.wrapT=Ve,r.minFilter=r.magFilter=he,r.needsUpdate=!0,r}function Ig(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],l=[];for(let m of[0,1,5,8,11,13,14])for(let p=0;p<=r;p++){let g=m*s+p*(s-1)/r,C=o.length/3;o.push(...n.attributes.position.array.subarray(3*g,3*g+3)),a.push(...n.attributes.uv.array.subarray(2*g,2*g+2)),p&&m&&l.push(C-r-2,C-r-1,C-1,C-1,C-r-1,C)}let A=i.bunchJersey=new Ft;A.setAttribute("position",new pt(o,3)),A.setAttribute("uv",new pt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(l),A.computeVertexNormals();let c=t.bunchJersey=new De({map:t.jersey.map});c.onBeforeCompile=t.jersey.onBeforeCompile,c.customProgramCacheKey=t.jersey.customProgramCacheKey;let u=new De({vertexColors:!0});u.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let f=1645353,h=15527144;function d(m,p,g=e?5:6){let C=[],_=[],x=[];for(let[E,I,M]of p){let v=new Ct(M);for(let B=0;B<g;B++){let b=B*2*Math.PI/g,S=C.length/3,T=B===g-1?S-B:S+1;C.push(Math.sin(b)*I,E-.5,Math.cos(b)*I),_.push(v.r,v.g,v.b),S>=g&&x.push(S-g,T-g,S,S,T-g,T)}}let y=i[m]=new Ft;y.setAttribute("position",new pt(C,3)),y.setAttribute("color",new pt(_,3)),y.setIndex(x),y.computeVertexNormals(),t[m]=u}d("bunchThigh",[[-.14,.013,f],[-.04,.085,f],[.14,.1,f],[.64,.081,f],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),d("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,h],[.94,.033,h],[1.08,.036,h]]),d("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,f],[1.1,.044,f]],4),i.bunchSleeve=new cn(.052,.075,1,6,1,!0)}var Cg=[7300,7900,9e3,9700,9800,10500,10400,10600];function xg(i,t){let e={},n=[0,1].map(o=>{let a=e["ridgeMap"+o]={value:i},l=e["ridgeRect"+o]={value:new F};return{map:a,rect:l,id:-1}});function s(o){o.request?.abort();let a=o.map.value;a!==i&&(a.dispose(),a.image.close()),o.map.value=i,o.rect.value.set(0,0,0)}async function r(o,a){if(s(o),o.id=a,a<0||a>=Cg.length)return;let l=o.request=new AbortController;try{let A=await wo("ridges/"+a+".jpg",t,l.signal,1024,1280);if(l.signal.aborted){A.close();return}let c=new Ke(A);c.flipY=!1,c.colorSpace=de,c.anisotropy=t?1:4,c.needsUpdate=!0,o.map.value=c,o.rect.value.set(22400+4e3*a,Cg[a],0)}catch(A){l.signal.aborted||console.warn("Using regional imagery",a,A)}}return{uniforms:e,update(o,a){let l=Math.floor((o+14.03-26400)/4e3);for(let A=l;A<=l+1;A++){let c=n[A&1];c.id!==A&&r(c,A),c.map.value!==i&&(c.rect.value.z=Math.min(1,c.rect.value.z+a*2))}}}}var ql=`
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
}`;function _g(i,t){let e,n,s,r=0,o=0,a=0,l=0,A=0;function c(f,h,d){let m=Math.min(d,1.45),p=i&&t?Math.sqrt(62e4/(f*h)):m;n=Math.min(m,p),e=Math.min(i?.55:.7,n);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(f*h)));return s=Math.max(e,Math.min(n,i?g:m)),r=A=o=l=0,a=5,s}function u(f){if(!(f>0)||f>.25){l=0;return}if(l=f>=.125?l+1:0,l>=4&&s>e)return r=A=o=l=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,f),++r<15)return;let h=o/r;o=r=0,A=h<.0175?A+1:0;let d=h>.045?Math.sqrt(.03/h):h>.026?.91:A>=6?1.055:1,m=Math.min(n,Math.max(e,s*d));if(m!==s)return A=0,a=3,s=m,s}return{reset:c,sample:u}}var lM=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function Eg(i,t,e=lM,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function l(d){let m=i(d);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function A(d){let m=d.iterator.next();d.value=m.value,d.done=m.done}function c(){a||s<0||!e||r?.done||(a=!0,e(u,{timeout:65}))}function u(d){if(a=!1,s<0)return;let m=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(m>=.25||n()-o>=65){let p=n()+Math.min(2,m);for(r??=l(s);!r.done&&(A(r),!(n()>=p)););o=n()}c()}function f(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=n(),c())}function h(d){let m=d===s&&r?r:l(d);for(d===s&&(s=-1,r=null);!m.done;)A(m);return m.value}return{prepare:f,take:h}}async function yg(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),Io("granite",e)]);s.colorSpace=de,s.anisotropy=e?1:4,s.wrapS=s.wrapT=Ve,t.stone=new De({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=Xe,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let l=r[o++],A=r[o++];if(a>=3===e||a===4){let c=new Ft,u=new Ys(new Float32Array(n,o*4,l*8),8);c.setAttribute("position",new xn(u,3,0)),c.setAttribute("normal",new xn(u,3,3)),c.setAttribute("uv",new xn(u,2,6)),c.setIndex(new Jt(new Uint16Array(new Uint32Array(n,(o+l*8)*4,A)),1)),a===4&&!e?(i.scree=c,t.scree=t.stone):i["scan"+a%3]=c,t["scan"+a%3]=t.stone}o+=l*8+A}}function Mg(i,t=!1){i.anisotropy=1;let e=new $e({map:i,vertexColors:!0,side:re,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=Xe,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=Xn,n.uniforms.grassWind=Zi,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function vg(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],l=[],A=[],c=[],u=new F;function f(m,p,g,C,_,x,y,E){let I=t?5:10,M=.65+.25*Math.sin(.185*p+g)+.1*Math.sin(.047*p),v=y?Math.round(M*(t?5:11)):0,B=E&&x>.14?Math.round(M*(t?8:21)):0,b=9+5*(1+Math.sin(.17*p+g)),S;for(let T=0;T<I+v+B;T++){let Q=T>=I+v;T===I+v&&(S=n,n=Math.imul(p+g,7585053));let L=T>=I,O=s()*2-1,P=Q?b+s()*7:L?3.12+s()*s()*5.8:T===0?.12+.18*s():.42+s()*s()*2.3,W=P>.63&&(_>=2||L&&s()<.22),U=Q?s()<.75?0:1:T===0?0:s()<.36?1:s()<.13?s()<.6?4:5:W?[2,3,6,7][Math.floor(s()*4)]:0,k=.5+.5*Math.sin(.41*p+1.7*g+.93*P);(U===4||U===5)&&k<.57&&(U=0);let J=(L?1:(.66+.34*k)*Math.min(1,.56+.48*P))*(U===4?.74:1)*(.41+s()*.58)*(T===0?.48:W?1.65:1)*(.52+M)*(Q?.64:1),Z=Math.min(1.34*J,.2+1.78*P),tt=-.05-.055*Math.max(0,P-.36)**2-J*.1,H=s()*1.88-.94,N=Math.cos(H)*Z*.5,K=Math.sin(H)*Z*.5,X,z;if(L&&(u.set(g*(C+P)-N,0,O-K).applyMatrix4(m),Q&&!E(u.x,u.z,Z)||(X=y(u.x,u.z),u.set(g*(C+P)+N,0,O+K).applyMatrix4(m),z=y(u.x,u.z),X==null||z==null||Math.abs(X-z)>J*.85)))continue;let st=U%4*.25,ht=U<4?.5:0,at=(1.35+s()*.79)*(_>=2?.9:1.14)*(U===1?.53:U===4?.38:U===5?.76:1),mt=g*(C+P),St=e&&!L?e(p-O+K,mt-N):0,wt=e&&!L?e(p-O-K,mt+N):0,xt=r.length/3;L||c.push(xt*3,g,p);for(let Kt=0;Kt<4;Kt++){let vt=Kt%2?1:-1,zt=Kt>=2?1:0;u.set(g*(C+P)+vt*N,tt+zt*J,O+vt*K).applyMatrix4(m),L&&(u.y=(vt<0?X:z)+(zt-.19)*J),r.push(u.x,u.y,u.z);let ue=vt<0?St:wt,ae=at*(zt?1.24:.46)*(t?1.22:1);o.push(ae*(x>.2?1.1:1)*(1-.58*ue),ae*(1-.49*ue),ae*.96*(1-.32*ue)),a.push(st+(vt>0?.247:.003),ht+(zt?.493:.007))}l.push(xt,xt+1,xt+2,xt+2,xt+1,xt+3)}S!==void 0&&(n=S)}function h(m,p,g){let C=g&&new Float32Array(g.pos.length/3);for(let _=0;_<c.length;_+=3){if(c[_+1]!==m)continue;let x=c[_],y=c[_+2],E=r[x+7]-r[x+1];if(g){let{pos:I,columns:M,begin:v}=g,B=(r[x]+r[x+3])*.5,b=(r[x+2]+r[x+5])*.5,S=.62+Math.min(1.18,E)*.94,T=(y-v)/2,Q=Math.min(.56,.68*E);for(let L=T-1;L<=T+1;L++)if(!(L<=0||(L+1)*M>=C.length))for(let O=L*M;O<(L+1)*M;O++){let P=I[3*O]-B,W=I[3*O+2]-b,U=1-(P*P+W*W)/(S*S);U>0&&(C[O]=Math.max(C[O],Q*U*U))}}for(let I=x;I<=x+3;I+=3){let M=p(y,r[I],r[I+2]);M!=null&&(r[I+1]=M-.18*E,r[I+7]=M+.82*E)}}if(g)for(let _=0;_<C.length;_++)g.colors[_*3]*=1-C[_],g.colors[_*3+1]*=1-.89*C[_],g.colors[_*3+2]*=1-.77*C[_]}function d(m,p){if(!l.length)return;let g=new Ft;g.setAttribute("position",new pt(r,3)),g.setAttribute("color",new pt(o,3)),g.setAttribute("uv",new pt(a,2)),g.setIndex(l);let C=new jt(g,p);A.push(l.length),m.updatePlants=(_,x=!1)=>{let y=t?40:66,E=Math.max(0,Math.floor((_-i-(x?y:7))/2)),I=Math.min(A.length-1,Math.ceil((_-i+(x?7:y))/2));C.visible=I>E&&A[I]>A[E],C.visible&&g.setDrawRange(A[E],A[I]-A[E])},m.add(C)}return{add:f,finish:d,groundRoots:h,mark:()=>A.push(l.length)}}var Bg=new we({side:re,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});Bg.onBeforeCompile=i=>{i.uniforms.weather=Xe,i.vertexShader=`varying vec2 panel;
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
  `)};var yu=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function Sg(){let i=[],t=[],e=[],n=[],s=new F;function r(a,l,A,c,u){for(let f=0;f<yu.length;f++){let[h,d,m]=yu[f],p=i.length/3;if(s.set((c+h)*a,d,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(m,m,m),e.push(l,d),u&&f){let g=p-yu.length;n.push(g-1,g,p,p,p-1,g-1)}}}function o(a){if(!n.length)return;let l=new Ft;for(let[c,u,f]of[["position",i,3],["uv",e,2],["color",t,3]])l.setAttribute(c,new pt(u,f));l.setIndex(n),l.computeVertexNormals();let A=new jt(l,Bg);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var be=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function Dg(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*be(o,0,.32)*(1-be(o,.48,1))*(1-be(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function Qg(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(be(n,0,.18),1-be(n,.82,1)),r=Math.min(be(n,.3,.47),1-be(n,.53,.7)),o=Math.min(be(n,0,.16),1-be(n,.2,.37))+Math.min(be(n,.63,.8),1-be(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Ra=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function Fg(i,t,e,n,s,r,o=0,a=0,l,A=-.09){let c=(Z,tt,H,N)=>n("bidon",16777215,Z,tt,H,1,1,1,N);for(let Z=0;Z<2;Z++)Z<e&&c(...Ra[Z]);if(!t)return;let{u,drink:f,reach:h,sip:d,slot:m}=t,p=Math.min(be(u,.18,.44),1-be(u,.56,.82)),g=be(u,.54,.72),C=be(p,0,.32),_=!f&&l?Gh(l,m,C):null,[x,y,E,I]=f?Ra[m]:[.119,1.22,.17,0],M=I+(1.18-I)*p+.71*d,v=.065,B=v*(1-p),b=f?new F(x+.036,y+v*Math.cos(I),E+v*Math.sin(I)):_?new F(_.x+.012,_.y-.018,_.z):new F(x,y,E),S=A+.15*d,T=o+.075*Math.sin(a),Q=-.075*Math.cos(a),L=s+.081+Q*Math.cos(S)+.106*Math.sin(S),O=r-.122+Q*Math.sin(S)-.106*Math.cos(S),P=.012+.012*p,W=.018+.014*p,U=f?new F(T+.036,L-.105*Math.cos(M),O-.105*Math.sin(M)):new F(T+P,L-W-.054*Math.cos(1.42),O-.054*Math.sin(1.42)),k=1-p,J=b.multiplyScalar(k*k*k).addScaledVector(new F(f?.33:.39,f?.86:1.01,f?-.17:.08),3*k*k*p).addScaledVector(new F(.32,1.04,r-.43),3*k*p*p).addScaledVector(U,p**3);if(i.lerp(J,h),i.x+=(f?.095:.14+(2-m)*.024)*4*h*(1-h),f||(i.y-=(2-m)*.021*4*h*(1-h)),f)u<.18||u>.82?c(x,y,E,I):c(i.x-.036,i.y-B*Math.cos(M),i.z-B*Math.sin(M),M);else if(_&&u<.82){let Z=u<.18?_:new F(i.x-P,i.y+W,i.z),tt=1-be(u,.757,.82);kh(n,Z,p,g,op(m,C)*tt)}}var AM=new F(0,0,1),wg=new F,bg=new Me,Tg=new Me,Rg=new fn;function Lg(i,t,e,n,s,r){return wg.subVectors(t,i).normalize(),bg.setFromUnitVectors(AM,wg),Tg.setFromEuler(Rg.set(n,s,r)).slerp(bg,e),Rg.setFromQuaternion(Tg)}var hM=new F,uM=new F;function Ng(i,t,e,n,s=0,r=0,o=0){let a=hM.subVectors(t,i),l=a.length();a.normalize();let A=be(o,0,.42)*(1-be(t.y,1.13,1.36)),c=uM.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*A,.86-1.35*s-.8*A);c.addScaledVector(a,-c.dot(a)).normalize();let u=.304,f=.315,h=(l*l+u*u-f*f)/(2*Math.max(.01,l));n.copy(i).addScaledVector(a,h).addScaledVector(c,Math.sqrt(Math.max(0,u*u-h*h)))}function Ug(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=be(s,-.3,.85)*(1-be(s,2.3,4.25)),a=be(r,0,.38)*(1-be(r,.98,1.72));e=Math.max(e,o*a)}return e}function Pg(i,t,e,n,s,r,o){let a=new F(n*.135,1.19,.185),l=r<2,A=s?-.046:.052,c=t.clone();c.y+=A;let u=l?Ra[r]:null,f=u?new F(n*.07,u[1]+A,u[2]-.03):a,h=new F(n*.36,1.01,.012),d=be(e,0,.19),m=be(e,.19,.45),p=be(e,.16,.45),g=be(e,.55,.7),C=be(e,.7,.87),_=be(e,.87,1);if(s){let E=i.clone();i.lerp(a,d).lerp(c,m).lerp(E,be(e,.55,.86))}else{let E=i.clone();i.lerp(c,p).lerp(h,g).lerp(f,C).lerp(E,_)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=A;let y=s?0:(u?.[3]??0)*C;if(!s&&e>=.87){if(!l)return;x.set(u[0],u[1],u[2])}l?o("bidon",16777215,x.x,x.y,x.z,1,1,1,y):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function Og(i){return be(i,.59,.78)*(1-be(i,.87,1))}function Jl(){return{pedal:new F,ankle:new F,knee:new F,hip:new F,shoe:null,quad:0,calf:0,pitch:0}}var fM=new F,dM=new F,pM=new F;function kg(i,t,e,n,s=0,r=0,o=null,a=Jl()){let l=i+(t>0?Math.PI:0),A=Math.cos(l),c=Math.sin(l),u=a.pedal.set(.095*t,.32+.169*A,.03-.169*c),h=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*c+.068*A+.062*c*A,d=-.055+(o?.ankleDrive??1)*(h+.055),m=u;if(o?.support===t&&o.free>0){let{free:Q,travel:L,rock:O}=o,P=4*Q*(1-Q),W=t*(.242+.012*(1-t)),U=(.038-W*Math.sin(O))/Math.cos(O);m=(a.shoe&&a.shoe!==u?a.shoe:new F).set(W,U,-.066+Math.min(L,.21)),m.lerp(u,1-Q),m.x+=t*.052*P,m.y+=.065*P,d+=(-.39-d)*Q}let p=a.ankle.set(m.x,m.y+.063*Math.cos(d)-.065*Math.sin(d),m.z+.063*Math.sin(d)+.065*Math.cos(d)),g=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),C=fM.subVectors(g,p),_=C.length();C.normalize();let x=Math.max(0,-t*r)*Math.max(0,A),y=dM.set(t*(.045+.045*A+x),C.z,-C.y);y.addScaledVector(C,-y.dot(C)).normalize();let E=.449,I=.439,M=(_*_+I*I-E*E)/(2*_),v=Math.sqrt(Math.max(0,I*I-M*M)),B=a.knee.copy(p).addScaledVector(C,M);if(t*(B.x+v*y.x)<.087&&v>1e-6){let Q=pM.set(t,0,0);Q.addScaledVector(C,-Q.dot(C)).normalize();let L=Math.min(1,(.087-t*B.x)/(v*Math.abs(Q.x)));y.addScaledVector(Q,-y.dot(Q)).normalize().multiplyScalar(Math.sqrt(1-L*L)).addScaledVector(Q,L)}B.addScaledVector(y,v);let b=o?.tension??0,S=Math.max(0,.866*c+.5*A),T=Math.max(0,.766*c-.643*A);return a.quad=b*S*S,a.calf=b*T*T,a.shoe=m,a.pitch=d,a}var Gg=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function zg(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(E=>Gg[E]):Gg.slice(),e=t.findIndex(([E])=>E===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,r=n*t.length*s,o=new Ft,a=[];for(let E=0;E<s;E++)for(let I=1;I<t.length;I++)for(let M=0;M<n;M++){let v=(E*t.length+I)*n+M,B=M+1===n?v-n+1:v+1;a.push(v-n,v,B,B,B-n,v-n)}o.setIndex(a),o.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(E=>E[4]===2),last:t.findLastIndex(E=>E[4]===2)};let l=["position","normal","color"].map(E=>{let I=new Jt(new Float32Array(r*3),3).setUsage(ze);return o.setAttribute(E,I),I}),[A,c,u]=l,f=new we({vertexColors:!0,shininess:15,specular:1513252}),h=new jt(o,f);i||Dl(h,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!0,h.renderOrder=-4;let d=[new Ct(2435128),new Ct,new Ct,new Ct(15658737)],m=Array.from({length:n},(E,I)=>[Math.sin(2*Math.PI*I/n),Math.cos(2*Math.PI*I/n)]),p=[-1,1].map(E=>{let I=new Float32Array(t.length*n);for(let[M,[v,,,,B]]of t.entries())for(let[b,[S,T]]of m.entries()){let Q=Math.max(0,-E*S),L=Math.max(0,T),O=Math.exp(-(((v-1)/.105)**2)),P=Math.exp(-(((v-1.32)/.21)**2)),W=Math.exp(-(((v-.655)/.052)**2)),U=Math.exp(-(((v-1.56)/.048)**2)),k=B===0&&E*S>.55?1.52:1,J=B===2?.88-.3*O*L-.24*W-.15*U+P*(.29*L-.17*Q)+.14*L*L:1;I[M*n+b]=k*J*(1-.36*Q)*(v<.15?.72:1)*(v>1.93?.76:1)}return I}),g=[-1,1].map(E=>{let I=S=>t.map(([T,Q,L,O])=>m.map(([P,W])=>{let U=E*P,k=Math.max(0,W),J=Math.max(0,-W),Z=(wt,xt)=>Math.exp(-(((T-wt)/xt)**2)),tt=Z(1.36,.166)*Math.max(0,-U),H=Z(1.275,.135)*Math.max(0,U),N=tt+H,K=Z(1.8,.123),X=Z(.69,.184)*Math.max(0,-U),z=P*(Q+.004*N+.003*X-.004*K*k+.003*Z(1.94-.033*U,.05)),st=O+W*L+k*(.018*N-.005*Z(1.32,.17)+.004*K*k)-J*(.005*X+.004*Z(.99,.064)*J),ht=T>1.06&&T<1.55?Z(1.31-.036*U,.129):0,at=T>.15&&T<.94?Z(.58-.07*U,.203):0,mt=P*(ht*(.0027*k-.0012*J)+at*(.0027*J-.001*k)),St=ht*k*(.002+.005*N)-at*J*(.003+.002*X);return new F(z+S*mt,-.444*T,st+S*St)})),M=I(0),v=I(1);function B(S,T,Q){let L=S[Math.min(T+1,S.length-1)][Q].clone().sub(S[Math.max(0,T-1)][Q]),O=S[T][(Q+1)%n].clone().sub(S[T][(Q+n-1)%n]);return L.cross(O).normalize()}let b=new Float32Array(M.length*n*12);for(let S=0;S<M.length;S++)for(let T=0;T<n;T++){let Q=M[S][T],L=B(M,S,T),O=B(v,S,T).sub(L),P=Math.max(0,.142-Math.abs(t[S][0]-1))**2/(4*.142)*(1-sn.smoothstep(Q.z,-.025,.047)),W=S*n+T;b.set([Q.x,Q.z,L.x,L.y,L.z,P,v[S][T].x-Q.x,v[S][T].z-Q.z,O.x,O.y,O.z,p[E>0?1:0][W]],12*W)}return b}),C=t.map(([E])=>sn.smoothstep(E,.56,1.44)),_=0;function x(E,I,M,v,B){let{hip:b,knee:S,ankle:T}=I,Q=Math.atan2(S.z-b.z,b.y-S.y),L=Math.atan2(T.z-S.z,S.y-T.y),O=b.x+T.x-2*S.x,P=b.y+T.y-2*S.y,W=b.z+T.z-2*S.z,U=E.elements,k=g[M>0?1:0],J=0;_||h.position.set(U[12],U[13],U[14]);let Z=U[12]-h.position.x,tt=U[13]-h.position.y,H=U[14]-h.position.z;d[1].set(B),d[2].set(v);for(let N=0;N<t.length;N++){let K=t[N][0],X=t[N][4],z=K<1?b:S,st=K<1?S:T,ht=K<1?K:K-1,at=z.x+(st.x-z.x)*ht,mt=z.y+(st.y-z.y)*ht,St=z.z+(st.z-z.z)*ht,wt=C[N],xt=Q+(L-Q)*wt,Kt=Math.sin(xt),vt=Math.cos(xt),zt=d[X],ue=K<1?I.quad:I.calf;for(let ae=0;ae<n;ae++,J+=12){let ve=k[J]+ue*k[J+6],_e=k[J+1]+ue*k[J+7],pe=k[J+2]+ue*k[J+8],Y=k[J+3]+ue*k[J+9],Ce=k[J+4]+ue*k[J+10],Xt=k[J+5],Gt=at+ve+Xt*O,ut=mt+Kt*_e+Xt*P,Vt=St+vt*_e+Xt*W,Lt=Ce*Kt+Y*vt,Nt=Ce*vt-Y*Kt;A.setXYZ(_,U[0]*Gt+U[4]*ut+U[8]*Vt+Z,U[1]*Gt+U[5]*ut+U[9]*Vt+tt,U[2]*Gt+U[6]*ut+U[10]*Vt+H),c.setXYZ(_,U[0]*pe+U[4]*Lt+U[8]*Nt,U[1]*pe+U[5]*Lt+U[9]*Nt,U[2]*pe+U[6]*Lt+U[10]*Nt);let D=k[J+11];u.setXYZ(_++,D*zt.r,D*zt.g,D*zt.b)}}}function y(){o.setDrawRange(0,_/n*(t.length-1)/t.length*n*6);for(let E of l)E.clearUpdateRanges(),E.addUpdateRange(0,_*3),E.needsUpdate=!0}return{mesh:h,add:x,finish:y,reset(){_=0},rivals:s/2-1}}function ji(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let A=0;for(let c=0;c<i.length;++c){let u=i[c],f=0,h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(A,d,c),A+=d}}if(e){let c=0,u=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let d=0;d<h.count;++d)u.push(h.getX(d)+c);c+=i[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Hg(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let h=[];for(let m=0;m<o[c].length;++m)h.push(o[c][m][f]);let d=Hg(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(d)}}}return l}function Hg(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let c=i[A];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Je:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Jt(o,e,n),l=0;for(let A=0;A<i.length;++A){let c=i[A];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,h=c.count;f<h;f++)for(let d=0;d<e;d++){let m=c.getComponent(f,d);a.setComponent(f+u,d,m)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var gM=new Float64Array(1),ob=new Int32Array(gM.buffer);var Mu=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Da=1514277,Xl=3290435,mM=16119023,vu=10924734;function Bu(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(d=>Mu[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>Mu[d]):Mu,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,m])=>[-d,m])),o=[],a=[],l=[],A=r.length;for(let[d,m,p,g]of n)for(let[C,[_,x]]of r.entries()){let y=o.length/3;o.push(_*m,p+(g-p)*x,d);let E=x<=.15?Da:x<.2||d>32&&d<117&&x>.85?Xl:d>=128?Da:d>=117?vu:mM;if(new Ct(E).multiplyScalar(x<.25?.68:1).toArray(a,y*3),y>=A){let I=C===A-1?y-A+1:y+1;l.push(y-A,y,I,I,I-A,y-A)}}for(let d=1;d<A-1;d++){let m=o.length/3-A;l.push(0,d,d+1,m,m+d+1,m+d)}let c=new Ft;c.setIndex(l),c.setAttribute("position",new pt(o,3)),c.setAttribute("color",new pt(a,3)),c.computeVertexNormals();let u=[c];function f(d,m,p,g,C){d.translate(p,g,C),d.deleteAttribute("uv");let _=[],x=new Ct(m);for(let y=0;y<d.attributes.position.count;y++)x.toArray(_,y*3);d.setAttribute("color",new pt(_,3)),u.push(d)}if(!t){f(new Bn(44,7,45),Xl,0,3,0),f(new Bn(37,6,28),Da,0,8,99);for(let[p,g,C]of[[-34,73,51],[1,91,48]]){let _=new Wn([-1,-.74,0,.74,1].map(x=>new F(x*C,g+2-21*x*x,p)));f(new li(_,i?4:8,3.4,5),vu,0,0,0);for(let x of[-1,1]){let y=new cn(10,11,7,i?7:12).rotateZ(Math.PI/2);f(y,Da,x*(C-1),g-20,p),i||f(new cn(6,6,1,10).rotateZ(Math.PI/2),vu,x*(C+2.5),g-20,p)}}let d=new jt(c,null),m=new ua;m.ray.direction.set(0,-1,0),d.material={side:Dn};for(let p of[-1,1])if(f(new Bn(6,8,41).rotateX(.41),Da,p*40,52,77),!i)for(let g=0;g<5;g++)for(let C=0;C<2;C++){let _=-92+g*7,x=p*(18+C*9);m.ray.origin.set(x,120,_);let y=m.intersectObject(d,!1)[0],E=new ia(1.6,6);E.applyQuaternion(new Me().setFromUnitVectors(new F(0,0,1),y.face.normal)),f(E,Xl,x,y.point.y+.45,_)}}let h=ji(u);for(let d of u)d.dispose();return h.scale(.001,.001,.001)}var Su=()=>new we({vertexColors:!0,shininess:34,specular:2369072});function wu(i,t){let e=[],n=[],s=[];function l(c,u){let f=e.length/3;for(let[d,[m,p,g,C,_,x]]of c.entries()){let y=x===null?new Ct(0):new Ct(x);for(let E=0;E<u;E++){let I=2*Math.PI*E/u;if(e.push(i*(m+C*Math.cos(I)),p+_*Math.sin(I),g),n.push(y.r,y.g,y.b),!d)continue;let M=f+d*u+E,v=f+d*u+(E+1)%u;s.push(M-u,v-u,M,M,v-u,v)}}let h=f+(c.length-1)*u;for(let d=1;d<u-1;d++)s.push(f,f+d+1,f+d,h,h+d,h+d+1)}l([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let c=0;c<4;c++){let u=.036-c*.017,f=-.062+.004*c;l([[u-.009,-.034,f-.004,.005,.006,null],[u-.003,-.021,f,.008,.014,null],[u,.001,f+.012,.009,.013,null],[u,.006,-.033,.009,.014,null]],t?4:5)}l([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Ft;return A.setAttribute("position",new pt(e,3)),A.setAttribute("color",new pt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function Vg(){let i=new De({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var Kg=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function Yg(i,t){let e=i?t?16:24:36,n=new _n(1,1,e,Kg.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);Kg.forEach(([a,l,A,c],u)=>{for(let f=0;f<=e;f++){let h=2*f/e-1,d=Math.PI*h*(.41+.59*h*h),m=-Math.sin(d)*l,p=Math.cos(d),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),C=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),_=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),x=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(u*(e+1)+f,m,a,c-A*p-Math.max(0,p)*(g+C+_+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function Wg(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Jt(e,1)),i.setAttribute("bib",new Rn(new Float32Array(160),1));let s=new we({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var jl=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],Zl=[0,.008,.077,.113,.124,.143,.158,.106,.035];function qg(i,t,e){let n=new Ft;return n.setAttribute("position",new pt(i,3)),n.setAttribute("color",new pt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function Jg(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let l=0;l<jl.length;l++){let[A,c,u,f]=jl[l],h=Zl[l],d=a===0?0:h,m=a===6?0:h;for(let p=-1;p<=r+1;p++){let g=p<0||p>r,C=Math.min(1,Math.max(0,p/r)),_=(a+d+C*(1-d-m))/7,x=(_-.5)*Math.PI,y=g?.013:p===0||p===r?.002:0,E=t.length/3;t.push(Math.sin(x)*(c-y),u+Math.cos(x)*(f-y),A-(g&&l>=5?.009:0));let I=g?.024:l===8?.18:p===0||p===r?.76:1;if(e.push(I,I,I),s.push(_,l/8),l&&p>=0){let M=E-r-3;n.push(M-1,E-1,E,M-1,E,M)}}}let o=qg(t,e,n);return o.setAttribute("uv",new pt(s,2)),o}function Xg(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let c of e){let[u,f,h,d]=jl[c];for(let m=0;m<=t;m++){let p=m/t,g=Math.PI*(p-.5),C=n.length/3;n.push(f*Math.sin(g),h+d*Math.cos(g),u),o.push(p,c/8);let _=m===0||m===t?.38:1;s.push(_,_,_),c&&m&&r.push(C-t-2,C-1,C,C-t-2,C,C-t-1)}}let a=n.length/3;for(let c=0;c<e.length;c++){let[u,f,h]=jl[e[c]];for(let m of[-1,1])n.push(m*f,h,u),o.push(0,0),s.push(.025,.025,.025);let d=a+2*c;c&&r.push(d-2,d-1,d,d,d-1,d+1)}let l=(e.length-1)*(t+1);for(let c=1;c<t;c++)r.push(0,c,c+1,l,l+c+1,l+c);let A=qg(n,s,r);return A.setAttribute("uv",new pt(o,2)),A}function Zg(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,l=Math.abs(a-3.5),A=o*8,c=Math.floor(A),u=Zl[c]+(A-c)*(Zl[c+1]-Zl[c]),f=Math.abs(a-Math.round(a)),h=a>.5&&a<6.5&&f<u,d=1,m=0,p=0;(l>2.55&&o>.22+.17*(l-2.55)||l<.44&&o>.47+l*.32||l>1.6&&o>.68&&o<.76)&&(d=0,m=1),(l>2.55&&l<2.72&&o>.33&&o<.71||l<.41&&o>.73&&o<.76)&&(d=0,m=0,p=1);let g=h?.017:f<u+.048&&l<3?.54:1,C=4*(n*256+s);t[C]=Math.round(d*g*255),t[C+1]=Math.round(m*g*255),t[C+2]=Math.round(p*g*255),t[C+3]=255}let e=new Ue(t,256,256);return e.generateMipmaps=!0,e.minFilter=Pe,e.magFilter=he,e.needsUpdate=!0,e}function bu(i,t,e,n){i.setAttribute("trim",new Rn(new Float32Array(480),3).setUsage(ze));let s={vertexColors:!0,map:t,side:e?re:Dn},r=e&&!n?new qs({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new we({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function jg(i,t,e){i.leftGlove=wu(-1,e),i.rightGlove=wu(1,e),t.leftGlove=t.rightGlove=Vg();let n=e?8:16,s=1579814,r=790297,o=4408404,a=12813145,l=new we({vertexColors:!0,shininess:20,specular:2236970}),A=[];function c(p,g){let C=new Ct(g),_=new Float32Array(p.attributes.position.count*3);for(let x=0;x<_.length;x+=3)C.toArray(_,x);p.setAttribute("color",new Jt(_,3)),A.push(p)}function u(p,g=l){i[p]=ji(A),t[p]=p==="head"||p==="packHead"?Wg(i[p],A):g;for(let C of A)C.dispose();A.length=0}function f(p,g,C,_,x,y,E,I=0){c(new ln(1,n,Math.max(5,n/2)).scale(x,y,E).rotateX(I).translate(g,C,_),p)}function h(p,g,C){c(new li(new Wn(g.map(_=>new F(..._))),e?4:9,C,e?3:5),p)}function d(p,g){c(Yg(p,e),g);let C=p?10:22,_=[.033,.026,.014,.005,-.017,-.024],x=new _n(1,1,C,_.length-1),y=[];for(let[E,I]of _.entries())for(let M=0;M<=C;M++){let v=2.82*(M/C-.5),B=Math.abs(Math.sin(v)),b=E>2?.016*Math.pow(B,4)+.014*Math.max(0,1-B*5):0;x.attributes.position.setXYZ(E*(C+1)+M,-.096*Math.sin(v),I+b,-.007-.116*Math.cos(v)+.05*I+4.8*I*I),y.push(0,E===0||E===_.length-1?0:1,0)}x.computeVertexNormals(),x.setAttribute("color",new pt(y,3)),x.userData.region=2,A.push(x)}d(!1,a),f(4139299,0,.015,.035,.092,.091,.085);for(let p of[-1,1]){let g=p*.087;f(a,g,-.021,.018,.016,.03,.019,-.2),h(s,[[g,.07,-.039],[g,-.022,-.009],[g*.77,-.071,.016],[g*.9,.069,.068]],.005),h(r,[[g*.77,-.071,.016],[g*.61,-.095,-.012],[g*.15,-.113,-.021]],.005),h(s,[[g,.019,-.065],[g*1.09,.019,-.026],[g*1.03,.005,.038]],.005)}f(r,0,.064,.012,.105,.086,.137,.18),f(s,0,.004,.115,.035,.015,.012),f(o,0,.004,.126,.015,.012,.005),u("head");{let p=(g,C,_,x,y,E,I)=>c(new ln(1,e?6:8,e?4:5).scale(x,y,E).translate(g,C,_),I);d(!0,16777215),p(0,.006,.043,.09,.088,.077,4730935),p(0,.065,.015,.104,.083,.135,2368821),p(0,.005,.123,.03,.014,.009,6711420);for(let g of[-1,1]){let C=.087*g;p(C,-.024,.013,.013,.027,.018,15128008),A.at(-1).userData.region=3;for(let[_,x]of[[new F(C,.05,-.05),new F(C*.88,-.081,.005)],[new F(C*.88,-.081,.005),new F(C,.05,.075)]]){let y=new cn(.005,.005,_.distanceTo(x),4,1,!0);y.applyQuaternion(new Me().setFromUnitVectors(new F(0,1,0),x.clone().sub(_).normalize())),c(y.translate(..._.lerp(x,.5).toArray()),2434097)}}u("packHead")}i.helmet=Xg(e),i.shell=Jg(e);let m=Zg();t.helmet=bu(i.helmet,m,!1,e),t.shell=bu(i.shell,m,!0,e),i.shoe=Bu(e),t.shoe=Su()}function $g(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],l=[],A=e?14:28;for(let d=0;d<r.length;d++){let[m,p,g,C]=r[d];for(let _=0;_<=A;_++){let x=_/A,y=(x-.5)*Math.PI*2,E=Math.sin(y),I=Math.cos(y),M=.014*Math.exp(-E*E*35)*Math.max(0,I),v=o.length/3;o.push(E*p,m,C+g*I-M),a.push(x,(m+.108)/.232),d&&_&&l.push(v-A-2,v-A-1,v-1,v-1,v-A-1,v)}}let c=new Ft;c.setAttribute("position",new pt(o,3)),c.setAttribute("uv",new pt(a,2)),c.setIndex(l),c.computeVertexNormals();let u=document.createElement("canvas"),f=e?256:512;u.width=4*f,u.height=6*f/4;let h=u.getContext("2d");n.forEach(([d,m,p],g)=>{h.save(),h.translate(g%4*f,Math.floor(g/4)*f/4),h.scale(f/1024,f/1024),h.beginPath(),h.rect(0,0,1024,256),h.clip(),h.fillStyle="#242739",h.fillRect(0,0,1024,256);for(let _ of[-1,1]){h.beginPath(),h.moveTo(512+_*62,256),h.bezierCurveTo(512+_*145,164,512+_*87,70,512+_*78,0),h.lineTo(512+_*222,0),h.lineTo(512+_*230,256),h.closePath(),h.fillStyle="#32374c",h.fill(),h.strokeStyle="#151928",h.lineWidth=6,h.stroke(),h.lineWidth=1,h.strokeStyle="#53576a",h.stroke();let x=512+_*124;h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(x-21,112,42,8),h.fillStyle="#dae2e7",h.fillRect(x-13,125,26,4),h.beginPath(),h.moveTo(512+_*165,0),h.quadraticCurveTo(512+_*213,98,512+_*178,250),h.lineWidth=9,h.strokeStyle="#"+p.toString(16).padStart(6,"0"),h.stroke();let y=h.createRadialGradient(512+_*59,130,4,512+_*59,130,103);y.addColorStop(0,"#c6d5ff18"),y.addColorStop(.6,"#a2acdc07"),y.addColorStop(1,"#0b102400"),h.fillStyle=y,h.fillRect(300,0,424,256)}h.strokeStyle="#121626",h.lineWidth=3,h.beginPath(),h.moveTo(512,136),h.lineTo(512,256),h.stroke(),h.textAlign="center",h.fillStyle="#efeff4",h.font="italic 900 36px Arial",h.fillText(d,512,109,158),h.fillStyle="#"+m.toString(16).padStart(6,"0"),h.fillRect(470,115,84,4);let C=h.createLinearGradient(0,0,0,256);C.addColorStop(0,"#0a0f27bd"),C.addColorStop(.32,"#00000000"),C.addColorStop(.63,"#00000000"),C.addColorStop(.93,"#070916bc"),h.fillStyle=C,h.fillRect(0,0,1024,256),h.restore()}),t.bibPanel=s(c,new we({shininess:13,specular:1513504}),u,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=c}function tm(i,t,e=!1){i.packShoe=Bu(e,!0),t.packShoe=Su()}var hr=Math.PI*2,To=.0127,Qa=.057,Tu=50,nm=23,im=Tu/nm,Ru=i=>.039+xo.indexOf(i)*.00348,Du=i=>i===50?Qa:.048;function sm({front:i,rear:t}){let e=Du(i),n=Ru(t),s=[{x:e,y:.32,z:.03,r:i*To/hr},{x:n,y:.344,z:.51,r:t*To/hr},{x:n,y:0,z:.504,r:-11*To/hr},{x:n,y:0,z:0,r:12*To/hr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let l=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(l),s[3].z=s[2].z+.095*Math.sin(l),rm(!0,s).at(-1).distance<120*To?r=l:o=l}return s}var $l=sm({front:Tu,rear:nm}),Qu=vs.map(sm);function rm(i,t=$l){let e=t.map(({y:r,z:o,r:a},l)=>{let A=t[(l+1)%t.length],c=A.y-r,u=A.z-o;return Math.atan2(u,c)-Math.acos((a-A.r)/Math.hypot(c,u))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:l}=t[r],A=e[(r+3)%4],c=Math.sign(l),u=c*((c*(e[r]-A)+hr)%hr),f=t[r].x??Qa,h=Math.ceil(Math.abs(u)*(i?4:8));for(let d=0;d<=h;d++){let m=A+u*d/h,p=Math.cos(m),g=Math.sin(m),C=o+p*l,_=a+g*l;d?s+=Math.abs(u*l)/h:r&&(s+=Math.hypot(C-n.at(-1).y,_-n.at(-1).z,f-n.at(-1).x)),n.push({x:f,y:C,z:_,ny:p,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function IM(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Ue(i,64,16);return t.colorSpace=de,t.wrapS=Ve,t.magFilter=he,t.minFilter=Pe,t.generateMipmaps=!0,t.needsUpdate=!0,t}function om(i,t,e){i.driveChain=em(e,$l);let n=Qu.map(s=>em(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new we({map:IM(),shininess:42,specular:3685698})}function em(i,t){let e=rm(i,t),n=e.at(-1).distance,s=Math.round(n/(To*2)),r=[],o=[],a=[],l=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:u,y:f,z:h,ny:d,nz:m,distance:p}of e)for(let g=0;g<4;g++){let C=A[g],_=A[(g+1)%4],x=(C[0]+_[0])*.5,y=(C[1]+_[1])*.5,E=r.length/3;for(let[I,M]of[C,_])r.push(u+I*.0031,f+d*M*.0042,h+m*M*.0042),o.push(x,y*d,y*m),a.push(p*s/n,M*.5+.5);E>=8&&l.push(E-8,E-7,E,E,E-7,E+1)}let c=new Ft;return c.setAttribute("position",new pt(r,3)),c.setAttribute("normal",new pt(o,3)),c.setAttribute("uv",new pt(a,2)),c.setIndex(l),c}function am(i){let t=i*Tu/(2*hr);return t-Math.floor(t)}function cm(i,t,e){let n=F,s=Math.PI,r=2*s,o=1382691,a=3290691,l=1053207,A=15987695,c=9804450,u=16763909,f=[],h=!1,d=[],m=e?6:12,p=e?24:48,g=e?new we({vertexColors:!0,shininess:50}):new qs({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new we({vertexColors:!0,shininess:21,specular:3684410});function _(N,K){let X=new Float32Array(3*N.attributes.position.count),z=new Ct(K);for(let st=0;st<X.length;st+=3)z.toArray(X,st);N.setAttribute("color",new Jt(X,3)),N.userData.teamPaint=K===u,(h?f:d).push(N)}function x(N,K=C,X=d){let z=X;if(i[N]=ji(z),N==="carbonFork"||N==="carbonFrame"||N==="carbonWheel"){let st=new Uint8Array(i[N].attributes.position.count),ht=0;for(let at of z){let mt=ht+at.attributes.position.count;at.userData.teamPaint&&st.fill(1,ht,mt),ht=mt}i[N].setAttribute("teamPaint",new Jt(st,1))}t[N]=K;for(let st of z)st.dispose();z.length=0}function y(N,K,X,z,st=X,ht=m,at=!1){let mt=new n(...N),St=new n(...K).sub(mt),wt=mt.clone().addScaledVector(St,.5),xt=new cn(st,X,St.length(),ht,1,!at);xt.applyQuaternion(new Me().setFromUnitVectors(new n(0,1,0),St.normalize())),_(xt.translate(...wt.toArray()),z)}function E(N,K,X,z,st=p){y([N-X/2,0,0],[N+X/2,0,0],K,z,K,st,!0)}function I(N,K,X,z=10){let st=new Wn(N.map(ht=>new n(...ht)));_(new li(st,e?Math.ceil(z*.65):z,K,m),X)}function M(N,K,X,z,st,ht,at,mt=0){_(new ln(1,m+2,e?5:8).scale(z,st,ht).rotateX(mt).translate(N,K,X),at)}let v=[0,.32,.03],B=[0,.795,.147],b=[0,.712,-.442],S=[0,.868,-.395];y(v,B,.035,u,.022),y(B,[0,.93+.046,.185],.017,o,.014),y(v,b,.039,u,.031),y(b,S,.03,o,.024),y(B,S,.019,o,.025),h=!0,y(S,[0,.91,-.382],.018,a),y([0,.91,-.382],[0,.93,-.528],.021,a,.016),y([-.185,.93,-.528],[.185,.93,-.528],.015,a),h=!1,y([-.065,.32,.03],[.065,.32,.03],.036,o,.036,m,!0);for(let N of[-1,1]){let K=[N*.074,.344,.51],X=[N*.045,.344,-.51],z=N*.207;y(K,[N*.019,.728,.132],.009,u,.014),y(K,[N*.039,.32,.03],.01,o,.019),h=!0,y(X,[N*.02,.712,-.442],.012,u,.021),h=!1,y([N*.019,.728,.132],B,.014,u,.017),y([N*.055,.344,.51],[N*.074,.344,.51],.015,c,.011,m,!0),h=!0,I([[N*.164,.93,-.528],[z,.93,-.557],[z,.914,-.607],[z,.84,-.612],[z,.789,-.535],[z,.785,-.438]],.015,l,15),y([z,.898,-.59],[z,.96,-.617],.021,a,.014),M(z,.952,-.613,.017,.016,.018,l),M(z,.917,-.602,.021,.023,.031,a,.3),y([z,.785,-.442],[z,.785,-.436],.015,a,.015,m,!0),y([z,.916,-.618],[z,.812,-.637],.009,c,.005),e||(I([[z,.923,-.56],[N*.149,.86,-.54],[N*.072,.829,-.34],[0,.755,-.415]],.002,l),h=!1,y([N*.023,.93+.046,.264],[N*.022,.944+.046,.106],.004,c)),h=!1}M(0,.95+.046,.208,.082,.021,.112,o,-.035),M(0,.945+.046,.113,.034,.017,.089,l),M(0,.949+.046,.278,.06,.008,.029,u);for(let[,N,K,X]of Ra){let z=Math.cos(X),st=Math.sin(X),ht=Math.sign(X),at=(St,wt,xt=0)=>[xt,N+St*z-ht*wt*st,K+St*st+ht*wt*z],mt=(St,wt,xt=.004,Kt=a)=>y(St,wt,xt,Kt,xt,e?4:6);mt(at(-.135,.044),at(.005,.044),.006),mt(at(-.136,.044),at(-.136,-.012));for(let St of[-.105,-.041])mt(at(St,.04),at(St,.068),.006,c);for(let St of[-1,1]){let wt=at(-.116,0,St*.041),xt=at(-.012,0,St*.041);mt(at(-.127,.044),wt),mt(wt,xt),mt(xt,at(.002,.044))}}let T=[.085,.302,.535];y([.078,.344,.51],T,.009,a,.013),y([.076,.344,.51],[.087,.344,.51],.011,c,.011,m,!0);for(let[N,K,X]of[[-.51,.18,-.04],[.51,-.79,-.066]]){h=N<0;let z=.344+.072*Math.cos(K),st=N+.072*Math.sin(K),ht=(X-.034)/2;_(new Bn(.028+Math.abs(X+.034),.026,.053).rotateX(K).translate(ht,z,st),o),e||_(new Bn(.004,.012,.032).rotateX(K).translate(X-.014,z,st),c)}h=!1;let Q=d.reduce((N,K)=>N+K.attributes.position.count,0);function L(N){let K=N[2].x??.057,X=[K+.016,N[2].y,N[2].z];for(let z of[-.011,.011])y([T[0],T[1],T[2]+z],[X[0],X[1],X[2]+z],.007,o);y([K+.008,N[2].y,N[2].z],X,.014,a,.017,m,!0);for(let z of[-1,1]){let st=K+z*.007;y([st,N[2].y,N[2].z],[st,N[3].y,N[3].z],.006,a,.005)}for(let{y:z,z:st,r:ht}of N.slice(2)){let at=Math.abs(ht)-.003;y([K-.002,z,st],[K+.002,z,st],at,l,at,e?10:18,!0),y([K-.009,z,st],[K+.009,z,st],.007,c,.007,m,!0),y([K+.009,z,st],[K+.011,z,st],.004,l,.004,6,!0)}}L($l),x("carbonFrame",g);let O=i.carbonFrame,P=["position","normal"],W=P.map(N=>O.attributes[N].array.slice(Q*3)),U=Qu.map(N=>{L(N);let K=ji(d);for(let z of d)z.dispose();d.length=0;let X=P.map(z=>K.attributes[z].array);return K.dispose(),X}),k;O.userData.setGear=N=>{if(k===N)return;k=N;let K=U[N]??W;for(let X=0;X<P.length;X++){let z=O.attributes[P[X]];z.array.set(K[X],Q*3),z.clearUpdateRanges(),z.addUpdateRange(Q*3,K[X].length),z.needsUpdate=!0}},om(i,t,e),Mp(i,t,Q,U,W),x("carbonFork",t.rivalFrame,f);let J=N=>[0,N,0];y(J(-.134),J(.035),.037,A,.038,m,!0),y(J(-.102),J(-.045),.039,o),y(J(.014),J(.036),.039,u),y(J(.035),J(.067),.038,A,.029),y(J(.067),J(.085),.029,o,.016,m,!0),y(J(.085),J(.105),.009,u,.01,m,!0),x("bidon"),_(new qn(.329,.015,e?5:8,p).rotateY(s/2),l);let Z=new ps([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([N,K])=>new bt(N,K)),p).rotateZ(s/2);_(Z,a),E(0,.015,.085,c,m);for(let N of[-1,1]){let z=function(st,ht){if(N>0){let at=st.index.array;for(let mt=0;mt<at.length;mt+=3)[at[mt],at[mt+1]]=[at[mt+1],at[mt]];st.computeVertexNormals()}_(st,ht)},K=-.034+N*9e-4,X=(st,ht,at,mt=0,St=r)=>new _i(st,ht,at,1,mt,St).rotateY(-s/2).translate(K,0,0);z(X(.063,.08,e?18:36),11383477),z(X(.013,.027,e?12:24),a);for(let st=0;st<6;st++){let ht=r*st/6;z(X(.026,.064,3,ht,.17),5856868)}}for(let N=0;N<3;N++)for(let K of[-1,1]){let X=r*N/3;_(new _i(.296,.307,e?4:8,1,X,.39).rotateY(K*s/2).translate(K*.012,0,0),A),_(new _i(.296,.307,3,1,X+.42,.105).rotateY(K*s/2).translate(K*.012,0,0),u)}let tt=d[0].index.count;x("carbonWheel",Sa(C)),i.carbonWheel.userData.shadowIndices=tt;for(let[N,K]of xo.entries())E(Ru(K),K*.0127/r-.0016,.0016,N%2?c:7830918,e?10:20);E(.056,.016,.038,o,m);for(let N=0;N<5;N++){let K=r*N/5;y([.074,.013*Math.cos(K),.013*Math.sin(K)],[.076,.013*Math.cos(K),.013*Math.sin(K)],.003,c,.003,5,!0)}x("cassette");function H(N,K,X,z){for(let st of[-1,1])_(new _i(N,K,p).rotateY(st*s/2).translate(X+st*.002,0,0),z);y([X-.002,0,0],[X+.002,0,0],K,z,K,p)}H(.073,.096,Qa,l),H(.096,.1,Qa,c),H(.056,.067,Du(34),a),E(.06,.037,.022,a,m);for(let N=0;N<5;N++){let K=r*N/5,X=(z,st)=>[z,st*Math.cos(K),st*Math.sin(K)];y(X(.063,.025),X(.06,.081),.014,a,.009),y(X(.051,.078),X(.07,.078),.004,c,.004,6,!0)}for(let N of[-1,1])y([N*.077,0,0],[N*.078,N*.169,0],.018,o,.012),y([N*.078,N*.169,0],[N*.114,N*.169,0],.007,c);x("crankset")}function lm(i,t,e){let n=new F(0,1,0),s=16777215,r=2106411,o=8949396,a=1315606,l=new we({vertexColors:!0,shininess:39,specular:5133148}),A=[],c=[],u=!1;function f(I,M){let v=new Float32Array(3*I.attributes.position.count),B=new Ct(M);for(let b=0;b<v.length;b+=3)B.toArray(v,b);I.setAttribute("color",new Jt(v,3)),I.userData.teamPaint=M===s,(u?c:A).push(I)}function h(I,M,v,B,b=v,S=e?4:6){let T=new F(...I),Q=new F(...M),L=new cn(b,v,T.distanceTo(Q),S,1,!0),O=T.clone().lerp(Q,.5);L.applyQuaternion(new Me().setFromUnitVectors(n,Q.sub(T).normalize())),L.translate(...O.toArray()),f(L,B)}function d(I,M,v=A){let B=v;if(i[I]=ji(B),t[I]=l,M){let b=new Uint8Array(i[I].attributes.position.count),S=0;for(let T of B){let Q=S+T.attributes.position.count;T.userData.teamPaint&&b.fill(1,S,Q),S=Q}i[I].setAttribute("teamPaint",new Jt(b,1)),t[I]=Sa(M)}for(let b of B)b.dispose();B.length=0}let m=[0,.32,.03],p=[0,.79,.15],g=[0,.86,-.39],C=[0,.945,-.533];for(let I of[-1,1]){let M=[I*.062,.344,.51],v=[I*.046,.344,-.51];if(h(M,p,.009,s,.015),h(M,m,.012,r,.023),u=!0,h(v,g,.011,s,.024),h(C,[I*.208,.945,-.533],.017,a),!e){let B=I*.208,b=new Wn([new F(B,.945,-.533),new F(B,.922,-.603),new F(B,.85,-.613),new F(B,.795,-.54),new F(B,.79,-.435)]);f(new li(b,7,.015,4),a),h([B,.911,-.599],[B,.962,-.62],.022,r,.014,5),h([B,.923,-.617],[B,.825,-.641],.008,o,.004,4)}u=!1}h(m,p,.033,s,.024),h(p,[0,.93+.046,.19],.018,r),h(p,g,.02,r,.026),u=!0,h(g,C,.018,r),u=!1,d("raceFork",l,c),f(new ln(1,8,4).scale(.085,.026,.14).translate(0,.947+.046,.16),a),e||(h([.053,.344,.51],[.075,.344,.51],.063,o,.029,14),h([.063,.32,.03],[.078,.32,.03],.097,r,.097,20),h([.072,.416,.03],[.064,.399,.51],.004,o),h([.072,.224,.03],[.064,.234,.5],.004,o),h([.064,.234,.5],[.064,.344,.51],.014,r)),h(m,g,.039,s,.029),h([0,.666,-.176],[0,.674,-.182],.018,s),d("frameset",l);let _=[0,.344,.51],x=[0,.344,-.51];for(let[I,M,v,B=r]of[[_,p,.014,s],[_,m,.014],[p,g,.023],[p,m,.025,s],[m,g,.031,s],[p,[0,.95+.046,.19],.02],[g,x,.019,s],[g,C,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])h(I,M,v,B,v,3);d("bunchFrame",new De({vertexColors:!0}));let y=e?16:28;f(new qn(.327,.017,e?4:6,y).rotateY(Math.PI/2),a);let E=A[0].index.count;if(!e)for(let I of[-1,1]){h([I*.008,0,0],[I*.013,0,0],.278,3356483,.316,y);let M=A.at(-1),v=M.index.array;for(let B=0;B<v.length;B+=3){let b=v[B];v[B]=v[B+1],v[B+1]=b}M.computeVertexNormals()}h([-.05,0,0],[.05,0,0],.017,o),d("raceWheel"),i.raceWheel.userData.shadowIndices=E,i.distantWheel=new qn(.316,.028,3,12).rotateY(Math.PI/2),i.distantBall=new ln(1,6,4)}function tA(i,t,e,n){return new Le({side:Dn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:Xe},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":_0)+`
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
  }`,fragmentShader:ql+(e?Kl:"")+Wl+(e?Ol+Gl:"")+`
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
  }`})}var ur=256,Qs=512,Am=4,CM=48;function hm(){let i={value:null},t={value:0},e,n,s,r,o,a;function l(){r=new Uint8Array(ur*Qs),o=new Float64Array(176),a=new Float32Array(176);let c=new Ue(r,ur,Qs,qe);c.wrapT=Ve,c.magFilter=c.minFilter=he,i.value=c}function A(c){if(c.weather!==2){e=null;return}r||l();let u=Math.floor((c.p.s-CM)*Am),f=e!==c||c.time<n||u<s||u>=s+Qs;if(!f&&c.time===n&&u===s)return;let h=f||s!==u;if(f)r.fill(0),o.fill(NaN);else for(let d=s;d<u;d++){let m=(d&Qs-1)*ur;r.fill(0,m,m+ur)}s=u,t.value=c.p.s,e=c,n=c.time;for(let d of c.group){let m=d.id;if(d.s<t.value-50||d.s>t.value+84){o[m]=NaN;continue}let p=Math.max(-.26,Math.min(.26,Math.atan2(d.crossSpeed||0,Math.max(3,d.v)))),g=(d.s-.51*Math.cos(p))*Am-.5,C=(d.x-.51*Math.sin(p))*32+ur/2-.5,_=o[m],x=a[m];if(o[m]=g,a[m]=C,!(g>_)||_>=u+Qs||g<u||g-_>Qs)continue;let y=Math.min(Math.floor(g),u+Qs-1);for(let E=Math.max(u,Math.floor(_)+1);E<=y;E++){let I=x+(C-x)*((E-_)/(g-_)),M=(E&Qs-1)*ur;for(let v=Math.max(0,Math.ceil(I-1.6));v<=Math.min(ur-1,I+1.6);v++){let B=(v-I)/1.6,b=M+v;r[b]=Math.min(255,r[b]+Math.round((1-B*B)*137))}h=!0}}h&&(i.value.needsUpdate=!0)}return{texture:i,focus:t,update:A}}import{direction as xM}from"./race.js";var $i=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],_M=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],um=$i.map((i,t)=>xM(i)+_M[t]*Math.PI/180);function fm(i){if(i<0||i>=900)return-1;let t=0;for(;$i[t+1]<=i;)t++;return t}function EM(i){let t=new Map,e=s=>{s?.dispose(),s?.image?.close?.()};function n(s){for(let[r,o]of t)s>=0&&r>=s&&r<s+3||(o.controller.abort(),e(o.texture),t.delete(r));if(!(s<0)){for(let r=s;r<Math.min(s+3,$i.length);r++){if(t.has(r))continue;let o={controller:new AbortController};t.set(r,o),o.ready=i($i[r],o.controller.signal).then(a=>{t.get(r)!==o?e(a):o.texture=a}).catch(()=>{})}return t.get(s)?.ready}}return{move:n,get:s=>t.get(s)?.texture,count:()=>t.size}}function dm(i,t,e){let n=EM(async(A,c)=>{let u=await wo("d618/"+A+".webp",t,c,1280,736),f=new Ke(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=he,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new bt},travel:{value:new bt}},r=new jt(new ln(450,32,18),new Le({side:tn,uniforms:s,depthWrite:!1,depthTest:!1,blending:to,blendSrc:da,blendDst:pa,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new Kn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let l=(A,c,u=!1)=>{let f=fm(A);n.move(f);let h=n.get(f),d=n.get(f+1);if(a.hidden=!(r.visible=!u&&f>=0&&!!(h||d)),s.first.value=h||d||null,s.second.value=d||h||null,!r.visible)return!1;r.position.copy(c.position);let m=h?f:f+1,p=d?f+1:f,g=(A-$i[f])/($i[f+1]-$i[f]);return s.blend.value=sn.smoothstep(g,.28,.72),s.axis.value.set(um[m],um[p]),s.travel.value.set(A-$i[m],A-$i[p]),s.alpha.value=1-sn.smoothstep(A,817,900),A<817};return l.ready=n.move(fm(e)),l}var eA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var fr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},Vb=new Uint8Array([0]),wn=[171,75,84,88,32,50,48,187,13,10,26,10];function pm(i){return new TextDecoder().decode(i)}function gm(i){let t=new Uint8Array(i.buffer,i.byteOffset,wn.length);if(t[0]!==wn[0]||t[1]!==wn[1]||t[2]!==wn[2]||t[3]!==wn[3]||t[4]!==wn[4]||t[5]!==wn[5]||t[6]!==wn[6]||t[7]!==wn[7]||t[8]!==wn[8]||t[9]!==wn[9]||t[10]!==wn[10]||t[11]!==wn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new fr(i,wn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),l=s._nextUint32(),A=s._nextUint64(),c=s._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new fr(i,wn.length+n,u,!0);for(let J=0,Z=Math.max(e.levelCount,1);J<Z;J++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let h=new fr(i,r,o,!0);h._skip(4);let d=h._nextUint16(),m=h._nextUint16(),p=h._nextUint16(),g=h._nextUint16(),C={vendorId:d,descriptorType:m,versionNumber:p,colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},_=(g/4-6)/4;for(let J=0;J<_;J++){let Z={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&Z.channelType?(Z.sampleLower=h._nextInt32(),Z.sampleUpper=h._nextInt32()):(Z.sampleLower=h._nextUint32(),Z.sampleUpper=h._nextUint32()),C.samples[J]=Z}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new fr(i,a,l,!0);for(;x._offset<l;){let J=x._nextUint32(),Z=x._scan(J),tt=pm(Z);if(e.keyValue[tt]=x._nextUint8Array(J-Z.byteLength-1),tt.match(/^ktx/i)){let H=pm(e.keyValue[tt]);e.keyValue[tt]=H.substring(0,H.lastIndexOf("\0"))}x._skip(J%4?4-J%4:0)}if(c<=0)return e;let y=new fr(i,A,c,!0),E=y._nextUint16(),I=y._nextUint16(),M=y._nextUint32(),v=y._nextUint32(),B=y._nextUint32(),b=y._nextUint32(),S=[];for(let J=0,Z=Math.max(e.levelCount,1);J<Z;J++)S.push({imageFlags:y._nextUint32(),rgbSliceByteOffset:y._nextUint32(),rgbSliceByteLength:y._nextUint32(),alphaSliceByteOffset:y._nextUint32(),alphaSliceByteLength:y._nextUint32()});let T=A+y._offset,Q=T+M,L=Q+v,O=L+B,P=new Uint8Array(i.buffer,i.byteOffset+T,M),W=new Uint8Array(i.buffer,i.byteOffset+Q,v),U=new Uint8Array(i.buffer,i.byteOffset+L,B),k=new Uint8Array(i.buffer,i.byteOffset+O,b);return e.globalData={endpointCount:E,selectorCount:I,imageDescs:S,endpointsData:P,selectorsData:W,tablesData:U,extendedData:k},e}var Fa,Oe,Ro,Si,Fu={env:{emscripten_notify_memory_growth:i=>{Ro=new Uint8Array(Oe.exports.memory.buffer),Si=new DataView(Ro.buffer)}}},Im=class{init(){return Fa||(typeof fetch<"u"?Fa=fetch(`data:application/wasm;base64,${mm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Fu)).then(this._init):Fa=WebAssembly.instantiate(Buffer.from(mm,"base64"),Fu).then(this._init),Fa)}_init(i){Oe=i.instance,Fu.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Oe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Oe.exports.malloc(e);if(Ro.set(i,n),t===0&&(t=Number(Oe.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Oe.exports.free(n);let a=[];for(let u of this.decodeStreaming([i]))a.push(u);if(a.length===1)return a[0];let l=a.reduce((u,f)=>u+f.byteLength,0),A=new Uint8Array(l),c=0;for(let u of a)A.set(u,c),c+=u.byteLength;return A}let s=Oe.exports.malloc(t),r=Oe.exports.ZSTD_decompress(s,t,n,e),o=Ro.slice(s,s+r);return Oe.exports.free(n),Oe.exports.free(s),o}*decodeStreaming(i){if(!Oe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Oe.exports.ZSTD_DStreamInSize(),e=Oe.exports.malloc(t),n=Oe.exports.ZSTD_DStreamOutSize(),s=Oe.exports.malloc(n),r=Oe.exports.ZSTD_createDCtx(),o=4,a=4,l=Oe.exports.malloc(12),A=Oe.exports.malloc(12),c=0;for(let u of i){let f=Oe.exports.malloc(u.byteLength);for(Ro.set(u,f),Si.setInt32(l,f,!0),Si.setInt32(l+o,u.byteLength,!0),Si.setInt32(l+o+a,0,!0);Si.getUint32(l+o+a,!0)<Si.getUint32(l+o,!0);){Si.setInt32(A,s,!0),Si.setInt32(A+o,n,!0),Si.setInt32(A+o+a,0,!0),c=Oe.exports.ZSTD_decompressStream(r,A,l);let h=Si.getUint32(A+o+a,!0);yield Ro.slice(s,s+h)}Oe.exports.free(f)}if(Oe.exports.ZSTD_freeDCtx(r),Oe.exports.free(e),Oe.exports.free(s),Oe.exports.free(l),Oe.exports.free(A),c!==0)throw new Error("Incomplete stream, more data expected.")}},mm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var Cm="display-p3",xm="display-p3-linear";var Jb={...Ie.spaces[de],outputColorSpaceConfig:{drawingBufferColorSpace:de,toneMappingMode:"extended"}};var bM=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),TM=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Lu=new WeakMap,Nu=0,Uu,ts=class i extends zi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new eA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Js(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Js(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(TM),s=e.loadAsync(bM)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),A})}),Nu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Nu++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Js(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Lu.has(t))return Lu.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:l,type:A,dfdFlags:c}}=t;if(n==="error")return Promise.reject(s);let u;if(e.faceCount===6)u=new qr(r,l,A);else{let f=r[0].mipmaps;u=e.layerCount>1?new $o(f,o,a,e.layerCount,l,A):new ds(f,o,a,l,A)}return u.minFilter=r[0].mipmaps.length===1?he:Pe,u.magFilter=he,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=AI(e),u.premultiplyAlpha=!!(c&1),u}async _createTexture(t,e={}){let n=gm(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return QM(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(l=>this._createTextureFrom(l.data,n));return Lu.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Nu--}};ts.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ts.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ts.EngineFormat={RGBAFormat:nn,RGBA_ASTC_4x4_Format:Ji,RGB_BPTC_UNSIGNED_Format:lo,RGBA_BPTC_Format:ys,RGBA_ETC2_EAC_Format:sr,RGBA_PVRTC_4BPPV1_Format:_s,RGBA_S3TC_DXT5_Format:qi,RGB_ETC1_Format:ro,RGB_ETC2_Format:ir,RGB_PVRTC_4BPPV1_Format:so,RGBA_S3TC_DXT1_Format:Wi};ts.EngineType={UnsignedByteType:ne,HalfFloatType:en,FloatType:Je};ts.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:C,height:_,hasAlpha:x,format:y,type:E,dfdFlags:I}=l(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:C,height:_,hasAlpha:x,format:y,type:E,dfdFlags:I}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function a(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=m.getWidth(),_=m.getHeight(),x=m.getLayers()||1,y=m.getLevels(),E=m.getFaces(),I=m.getHasAlpha(),M=m.getDFDFlags(),{transcoderFormat:v,engineFormat:B,engineType:b}=u(g,C,_,I);if(!C||!_||!y)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],T=[];for(let Q=0;Q<E;Q++){let L=[];for(let O=0;O<y;O++){let P=[],W,U;for(let J=0;J<x;J++){let Z=m.getImageLevelInfo(O,J,Q);Q===0&&O===0&&J===0&&(Z.origWidth%4!==0||Z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(W=Z.origWidth,U=Z.origHeight):(W=Z.width,U=Z.height);let tt=new Uint8Array(m.getImageTranscodedSizeInBytes(O,J,0,v)),H=m.transcodeImage(tt,O,J,Q,v,0,-1,-1);if(b===s.HalfFloatType&&(tt=new Uint16Array(tt.buffer,tt.byteOffset,tt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");P.push(tt)}let k=h(P);L.push({data:k,width:W,height:U}),T.push(k.buffer)}S.push({mipmaps:L,width:C,height:_,format:B,type:b})}return p(),{faces:S,buffers:T,width:C,height:_,hasAlpha:I,dfdFlags:M,format:B,type:b}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:A.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[o.UASTC]:A.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:A.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function u(d,m,p,g){let C=c[d];for(let _=0;_<C.length;_++){let x=C[_];if(x.if&&!i[x.if]||!x.basisFormat.includes(d)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(m)&&f(p)))continue;let y=x.transcoderFormat[g?1:0],E=x.engineFormat[g?1:0],I=x.engineType[0];return{transcoderFormat:y,engineFormat:E,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let m=0;for(let C=0;C<d.length;C++){let _=d[C];m+=_.byteLength}let p=new Uint8Array(m),g=0;for(let C=0;C<d.length;C++){let _=d[C];p.set(_,g),g+=_.byteLength}return p}};var RM=new Set([nn,er,An,qe]),DM=new Set([91]),Pu={109:nn,103:An,100:qe,97:nn,83:An,76:qe,91:nn,43:nn,37:nn,22:An,16:An,15:qe,9:qe,123:er,122:er,152:sr,148:ir,153:oo,154:ao,155:rr,156:co,1000066e3:Ji,158:Ji,157:Ji,1000066004:Es,166:Es,165:Es,134:Wi,133:Wi,132:xs,131:xs,138:qi,137:qi,140:ho,139:Ao,142:uo,141:or,146:ys,145:ys,1000054005:_s,1000054001:_s,1000054004:nr,1000054e3:nr},dr={109:Je,103:Je,100:Je,97:en,83:en,76:en,91:Yi,43:ne,37:ne,22:ne,16:ne,15:ne,9:ne,123:no,122:io,152:ne,148:ne,153:ne,154:ne,155:ne,156:ne,1000066e3:en,158:ne,157:ne,1000066004:en,166:ne,165:ne,134:ne,133:ne,132:ne,131:ne,138:ne,137:ne,140:ne,139:ne,142:ne,141:ne,146:ne,145:ne,1000054005:ne,1000054001:ne,1000054004:ne,1000054e3:ne};async function QM(i){let{vkFormat:t}=i;if(Pu[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);dr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(Uu||(Uu=new Promise((o,a)=>{let l=new Im;l.init().then(()=>o(l),a)})),e=await Uu);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),l=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,c=i.levels[o],u;if(i.supercompressionScheme===0)u=c.levelData;else if(i.supercompressionScheme===2)u=e.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;dr[t]===Je?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):dr[t]===en||dr[t]===Yi?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):dr[t]===no||dr[t]===io?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:l,depth:A})}let s=i.levelCount===0||n.length>1,r;if(RM.has(Pu[t]))r=i.pixelDepth===0?new Ue(n[0].data,i.pixelWidth,i.pixelHeight):new zr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?eo:Re,r.magFilter=Re,r.generateMipmaps=i.levelCount===0,r.normalized=DM.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let A of n){let c=A.data.length/6;l.push({data:A.data.subarray(a*c,(a+1)*c),width:A.width,height:A.height})}o.push({mipmaps:l,width:i.pixelWidth,height:i.pixelHeight})}r=new qr(o)}else r=new ds(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Pe:he,r.magFilter=he}return r.type=dr[t],r.format=Pu[t],r.colorSpace=AI(i),r.needsUpdate=!0,r}function AI(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?de:Vs:t.colorPrimaries===10?t.transferFunction===2?Cm:xm:t.colorPrimaries===0?Jn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Jn)}var es=[["VELOCE",16764672,1514022],["SERRA",1662919,6479866],["NORD",16466225,2629691],["OCTANE",16447726,1666214],["AZUR",1029791,1322569],["MAUVE",7681979,16762010],["ROSEL",16138630,5707576],["RIVAGE",2042952,14937589],["SAPIN",2524498,11597209],["MISTRAL",16742692,2764613],["CIME",12774433,1651011],["VAREN",3882883,16301384],["ORBE",6537976,2434390],["CARMIN",10820918,16107908],["LUMEN",16773090,15220274],["OC\xC9AN",32392,13235199],["ALTO",13016306,3613294],["BRUME",3755104,7468238],["VALL\xC9E",11128758,1201741],["HAUTE",16142881,16374903],["\xC9LAN",1187123,16327538],["SOLIS",16756036,9780260]];function hI(i){return i===0?17:i===16?1:i+1}var Ut={};function La(i,t,e,n=0,s=1){let r=new _n,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Ut[t]=e}function Na(i,t,e,n,s){return i.setAttribute("tile",new Rn(new Float32Array(160),1)),t.map=new pn(e),t.map.colorSpace=de,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function uI(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Na(i.sleeve,new De,t0(es),4,6);t&&(s.map.anisotropy=1),Ut.sleeve=s}function FM(i,t){let e=$p(),n=i0(e),s=t?24:40,r=[],o=[],a=[],l=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];l.forEach(([d,m,p],g)=>{for(let C=0;C<=s;C++){let _=(C/s-.5)*Math.PI*2,x=r.length/3,y=Math.max(0,Math.cos(_)),E=Math.abs(_)<1.32?Math.cos(_*Math.PI/.88)**2:0,I=g===5?1:g===4?.36:0,M=E*(g===5||g===6?.006:g===4?.002:0),v=E*(.007*I+.0025*Math.max(0,1-Math.abs(d-.098)/.065)),B=.002*Math.cos(_*7.14)*Math.max(0,1-d/.18),b=-.012*Math.exp(-_*_*7)*Math.exp(-((d-.39)**2)*90),S=.004*Math.sin(53*d+Math.abs(_)*5)*Math.sin(d*6);r.push(Math.sin(_)*(m+v),d-M,(p+v)*Math.cos(_)+.027*Math.sin(d*6)+y*(B+b+S)),a.push(C/s,d/.52),g&&C&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),i.jersey=new Ft,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new pt(r,3)),i.jersey.setAttribute("uv",new pt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let c=A.getContext("2d"),u=d=>"#"+d.toString(16).padStart(6,"0");es.forEach(([d,m,p],g)=>{c.save(),c.translate(g%4*512,Math.floor(g/4)*256),c.beginPath(),c.rect(0,0,512,256),c.clip(),c.fillStyle=u(m),c.fillRect(0,0,512,256),c.fillStyle=u(p),c.fillRect(0,0,512,11),c.save();for(let y of[-1,1])c.save(),c.translate(256,0),c.scale(y,1),c.beginPath(),c.moveTo(107,256),c.bezierCurveTo(81,173,155,95,37,0),c.lineTo(169,0),c.lineTo(214,256),c.closePath(),c.fill(),c.lineWidth=2,c.strokeStyle="rgba(250,252,255,.65)",c.stroke(),c.restore();if(g%4===1)for(let y=0;y<5;y++)c.beginPath(),c.moveTo(123+y*17,0),c.lineTo(218+y*9,74),c.lineTo(132+y*17,0),c.fill();else if(g%4===2)c.fillRect(0,24,512,26),c.fillRect(0,54,512,5);else if(g%4===3){c.globalAlpha=.17;for(let y=14;y<236;y+=17)for(let E=151;E<386;E+=15)c.beginPath(),c.arc(E+Math.sin(y)*5,y,2+y*.008,0,2*Math.PI),c.fill()}c.restore(),c.fillRect(0,236,512,20),c.save(),g%4===1&&c.transform(1,-.17,0,1,0,46),g%4===2&&c.transform(1,.12,0,1,0,-30),c.fillRect(0,148,512,9+g%3*6),c.fillRect(0,141,512,3),g%4===3&&(c.fillRect(0,8,512,51),c.fillRect(0,60,512,2)),c.restore();let C=c.createLinearGradient(161,0,351,0);C.addColorStop(0,"rgba(0,0,18,.28)"),C.addColorStop(.5,"rgba(3,3,3,0)"),C.addColorStop(1,"rgba(0,0,18,.28)"),c.fillStyle=C,c.fillRect(0,0,512,256);let _=y=>(y>>16)*.3+(y>>8&255)*.59+(y&255)*.11>143?"#111423":"#fffdf7";c.fillStyle=_(m),c.textAlign="center",c.font="italic 900 38px Arial",c.save(),c.translate(256,112),c.scale(153/c.measureText(d).width,1),c.fillText(d,0,0),c.restore(),c.font="bold 10px Arial",c.fillText("R A C I N G",256,125);for(let y of[6,506])c.save(),c.translate(y,0),c.font="italic 900 29px Arial",c.fillText(d,0,107,124),c.font="bold 10px Arial",c.fillText("C Y C L I S M E",0,121,80),c.fillRect(-58,70,25,4),c.fillRect(33,70,25,4),c.fillStyle="rgba(9,15,30,.43)",c.fillRect(-1.5,11,3,226),c.fillStyle="rgba(255,255,255,.36)",c.fillRect(1.5,11,1.5,226),c.fillRect(-3,22,6,11),c.restore();s0(c,g,c.fillStyle,u(p),_(p));let x=c.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),c.fillStyle=x,c.fillRect(147,163,218,78),c.fillStyle="rgba(0,0,0,.16)",c.fillRect(150,168,212,3);for(let y of[221,291])c.fillRect(y,168,2,70);c.fillStyle="rgba(255,255,255,.2)",c.fillRect(150,171,212,2),c.drawImage(n,0,0),c.restore()}),Ut.jersey=Na(i.jersey,new Jr({roughness:.8,side:re}),A,4,6),t||(Ut.jersey.normalMap=e,Ut.jersey.normalScale.set(.85,.85));let f=document.createElement("canvas");f.width=2048,f.height=968;let h=f.getContext("2d");h.textAlign="center",h.font="900 72px Arial";for(let d=0;d<176;d++){let m=d%16*128,p=Math.floor(d/16)*88;h.fillStyle="#faf8ee",h.fillRect(m,p,128,88),h.fillStyle="#cd301b",h.fillRect(m,p,128,13),h.save(),h.fillStyle="white",h.font="900 10px Arial",h.fillText("PYR\xC9N\xC9ES",m+64,p+11),h.restore(),h.fillStyle="#333746";for(let C of[7,121])for(let _ of[6,81])h.beginPath(),h.arc(m+C,p+_,3,0,2*Math.PI),h.fill(),h.save(),h.fillStyle="#ffffff",h.fillRect(m+C-1.5,p+_-1.5,3,1.5),h.restore();let g=h.createLinearGradient(m,p,m+65,p+32);g.addColorStop(0,"#20202938"),g.addColorStop(.39,"#00000000"),g.addColorStop(.47,"#21243a22"),g.addColorStop(.6,"#00000000"),h.fillStyle=g,h.fillRect(m,p,128,88),h.fillStyle="#101421",h.fillText(String(hI(d)),m+64,p+78,114)}for(let d of[1,-1]){let m=new _n(1,1,t?5:8,t?3:6),p=m.attributes.position;for(let C=0;C<p.count;C++){let _=.101+p.getY(C)*.095+d*p.getX(C)*.008,x=d*.475+p.getX(C)*.81,y=l.findIndex(([S])=>S>=_),E=l[y-1],I=l[y],M=(_-E[0])/(I[0]-E[0]),v=E[1]+M*(I[1]-E[1]),B=E[2]+M*(I[2]-E[2]),b=.0045*Math.cos(p.getX(C)*Math.PI)*(.6+.4*Math.sin(12*p.getX(C)+5*p.getY(C)));p.setXYZ(C,(v+.006+b)*Math.sin(x),_,(B+.007+b)*Math.cos(x)+.027*Math.sin(_*6))}m.computeVertexNormals();let g=d===1?"number":"numberLeft";i[g]=m,Ut[g]=Na(m,new De,f,16,11)}Ut.numberLeft.map=Ut.number.map}async function fI(i,t,e,n){let s=new ts().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(C){return console.warn(C),new Xs().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),v0()]);FM(t,n),LM(t),NM(t);let[a,l,A,c,u,f,h,d]=await o;s.dispose();for(let g of[a,l,A,c,u,f,h,d])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=de,g.anisotropy=4);f.wrapS=f.wrapT=Ve,e.map=f,Ut.meadow=Mg(h,n);let m=new $e({map:a,alphaTest:.33,side:re,vertexColors:!0});if(l){l.anisotropy=n?1:4;let g=Zp(l,n);for(let C=0;C<4;C++)t["crown"+C]=Xp(C,n),Ut["crown"+C]=g}let p=Tp;for(let g=0;g<4;g++)La(t,"leaf"+g,m,p[g]+.009,p[g+1]-.009),t["leaf"+g].setAttribute("color",new pt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));La(t,"fans",new $e({map:A,alphaTest:.35,side:re})),Ut.supporters=Ut.fans.clone(),Ut.supporters.map=c,Ut.railfans=d&&Ut.fans.clone(),d&&(Ut.railfans.map=d),Ut.wall=new De({map:u,side:re,vertexColors:!0}),Ut.slate=cg(),Ut.paving=hg(f)}function LM(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new pn(t);n.colorSpace=de,n.anisotropy=4,La(i,"banner",new De({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,l,A],c)=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=l,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let u=r.createLinearGradient(0,0,0,256);for(let[f,h]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])u.addColorStop(f,"rgba(10,13,27,"+h+")");r.fillStyle=u,r.fillRect(0,0,1024,256);for(let f of[17,256,512,768,1007])for(let h of[18,238]){r.save(),r.translate(f,h),r.scale(1,h===18?1:-1);for(let d of[-1,1]){let m=d*68,p=r.createLinearGradient(0,0,m,78);p.addColorStop(0,"#11152945"),p.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(m*.15,39,m,78),r.quadraticCurveTo(m*.32,33,0,0),r.fillStyle=p,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[d,m]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,d,0,2*Math.PI),r.fillStyle=m,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new pn(s);o.colorSpace=de,o.anisotropy=4,Ut.sponsor=new De({map:o,side:re,vertexColors:!0}),Ut.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function NM(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,l=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,l),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,l*.66,a,l*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,l-14);let c=new pn(r);c.colorSpace=de,c.anisotropy=4,La(i,t,new $e({map:c}))}}function dI(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let l=new pn(o);return l.colorSpace=de,l.anisotropy=4,La(i,r,new $e({map:l})),r}import{at as Ti,roundabout as nA,roadSlope as _I,rollBend as EI,direction as ns,angle as aA,clamp as Ri,places as pI,verge as jn,section as iA,shoulder as Pa}from"./race.js";var Fn=F,is=Math.PI,bn=1382439,He=16119278,PM=16764672,gI=es.map(i=>i[1]),ge=new dn,Do=new Fn,Oa=new Fn,wi=new Me,yI=new fn,cA=new se,lA=new se,Gn=new Ct,OM=new Fn(0,1,0),Ee=new Fn,mI=new Float64Array(4);function AA(i,t=0,e=0,n=0){if(i>65e3)return _p(ge,i-65e3,t,e,n);va(mI,0,i,t),Ba(ge,mI,0,i,n,_I(i),e),ge.updateMatrix()}function Hu(i){return AA(i),ge.matrix}var Te={ball:new ln(1,10,7),bar:new cn(1,1,1,7),box:new Bn,wheel:new qn(.317,.026,5,24).rotateY(is/2),pine:new sa(1,1,9),shadow:new _n(2,2).rotateX(-is/2)};for(let[i,t]of Object.entries({sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]}))Te[i]=new ps(t.map(([e,n])=>new bt(n,e-.5)),12);var Vu=new De,GM=h0(),Ga=class extends Kn{constructor(t){super(),this.n=t,this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){this.n!==1700&&(t.computeBoundingSphere(),(t.material===Ut.stone||t.material===Ut.crown0)&&(t.selectRocks=Q0(t)),t.frustumCulled=!0),t.geometry.attributes.trim&&(t.geometry.attributes.trim.needsUpdate=!0),t.geometry.attributes.bib&&(t.geometry.attributes.bib.needsUpdate=!0),t.geometry.attributes.tile&&(t.geometry.attributes.tile.needsUpdate=!0);for(let e of[t.instanceMatrix,t.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,t.count*e.itemSize),e.needsUpdate=!0}}addPart(t,e,n=!1){let s=this.parts[t];if(!s){let l=this.n===1700?["ball","bar","shadow","distantBall"].includes(t)?1700:160:t==="box"||t==="bar"||t==="scree"?this.n:160;s=this.parts[t]=new Ws(Te[t],Ut[t]||(t==="shadow"?GM:Vu),l),this.lighting&&t!=="shadow"&&(s.material===Vu&&(s.material=this.riderPaint),this.lighting.attach(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number"&&t!=="numberLeft";let A=s.geometry.userData.shadowIndices;!Qt&&this.n===1700&&s.castShadow?Au(s):A&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,A),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}n||cA.compose(Do,wi,Oa),s.setMatrixAt(s.count,lA.multiplyMatrices(ge.matrix,cA)),(t==="carbonWheel"||t==="raceWheel")&&this.spokes.add(lA,this.speed,t==="carbonWheel");let r=s.geometry.attributes.trim;r&&(Gn.set(this.helmetTrim),r.setXYZ(s.count,Gn.r,Gn.g,Gn.b));let o=s.geometry.attributes.bib;o&&o.setX(s.count,this.riderId);let a=s.geometry.attributes.tile;a&&a.setX(s.count,e),s.setColorAt(s.count++,Gn.set(a?He:e)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count)}shape(t,e,n,s,r,o,a,l,A=0,c=0,u=0,f=0){if(Oa.set(o,a,l),t==="carbonFork"||t==="raceFork")Do.copy(Fs.offset),wi.copy(Fs.rotation);else{Do.set(n,s,r);let h=t==="carbonWheel"||t==="raceWheel";if(A===0&&c===0&&u===0)wi.identity();else{let d=h?"YXZ":t==="jersey"||t==="bunchJersey"||t==="number"||t==="numberLeft"?"ZXY":"XYZ";wi.setFromEuler(yI.set(A,c,u,d))}h&&r<0?Fs.orient(wi):(t==="leftGlove"||t==="rightGlove")&&Fs.orient(wi,f)}this.addPart(t,e)}rod(t,e,n,s,r="bar"){Ee.subVectors(n,e);let o=Ee.length();Do.lerpVectors(e,n,.5),Oa.set(s,o,s),Ee.divideScalar(o||1),r==="sleeve"?e0(wi,Ee):wi.setFromUnitVectors(OM,Ee),this.addPart(r,t)}};function kM(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return AA(s,r),{point:new Fn(0,1.294,.018).applyMatrix4(ge.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var Fs=Rl(),zM=Jl(),HM=Jl(),II=new Fn(0,.32,.03),sA=new Fn,ku=new Fn,VM=new Fn,KM=new Fn,YM=new Fn,WM=new Fn;function qM(i,t,e,n,s,r,o,a,l,A){i.riderId=t.id,i.speed=t.v;let c=t.s,u=t.phase,f=gI[t.team%gI.length],h=[12813145,15838849,9721139,14259559][t.id%4],d=es[t.team][t.id%2?1:2],m=t===e.p?l:EI(c,t.x,t.v,t.id),p=Ri(-Math.atan2(t.crossSpeed||0,Math.max(3,t.v)),-.26,.26),g=t===r?.helper,C=r&&(g||!t.id)?r.side*(g?-1:1):0,_=C?Math.sin(Math.PI*r.u):0,x=Qg(t),y=x?.reach||0,E=t.id?.925+t.id*37%15*.01:1,I=t.id?.955+t.id*11%10*.01:1,M=C&&!g&&e.bottles<2?Og(r.u):0,v=(t.posture??(t.tuck?1:0))*(1-y)*(1-M)+1.32*M+(x?.lean??0),B=Ri(Math.atan(m*t.v*t.v/9.81),-.48,.48),b=t.id?C||x?0:Dg(t,e.time,B,v):oA*(1-y)*(1-_)*(1-.55*v),S=j0(t,v,Math.max(y,M,_),I,e.time,b,B),{sway:T,lift:Q,shift:L,pitch:O,roll:P,twist:W,torso:U,headX:k}=S,J=S.sy+.036,Z=S.sz,tt=t.bank||0,H=Math.atan((m+tt*9.81/Math.max(12,t.v*t.v))*1.02),N=Math.abs(c-rA)>(Qt?5:23),K=t.id*4;if(Ba(ge,A,K,c,p),C0(ge,c,i.roadSections),ge.updateMatrix(),e.weather){let vt=t.id*6,zt=ge.matrix.elements;for(let ue=0;ue<3;ue++)i.tracks[vt+ue]=zt[12+ue]+.51*zt[8+ue],i.tracks[vt+3+ue]=zt[8+ue]}if(i.shape("shadow",He,.14,.03,0,.49,1,1.1),!N){i.shape("shadow",He,.03,.016,0,.17,1,.89);for(let vt of[-.51,.51])i.shape("shadow",He,0,.005,vt,.084,1,.235)}if(S.free>0&&!N){let vt=.098*S.free*S.free;i.shape("shadow",He,.25*S.support,.036,-.14+Math.min(S.travel,.21),vt,1,1.55*vt)}ge.rotation.z=B+S.rock+tt+(t.windLean||0),ge.updateMatrix();let{shape:X,rod:z,ball:st}=i;t.id||rp(t,e.gels,X,S),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(ge.rotation.z,f,h,Math.abs(t.s-e.p.s),a),a=i.mirror),a&&a.bike(ge.matrix,H,S);let ht=t.id===i.closeBike;if(N||(Fs.turn(H),X(!t.id||ht?"carbonFork":"raceFork",t.id?d:16763909,0,0,0,1,1,1)),N){X("bunchFrame",d,0,0,0,1,1,1);for(let vt of[-.51,.51])X("distantWheel",bn,0,.344,vt,1,1,1)}else if(!t.id||ht){ht?(Te.rivalFrame.userData.setGear(t.gear),X("rivalFrame",d,0,0,0,1,1,1)):(Te.carbonFrame.userData.setGear(t.gear),X("carbonFrame",He,0,0,0,1,1,1),Ut.driveChain.map.offset.x=t.links==null?am(u):t.links/2,X("driveChain",He,0,0,0,1,1,1),i.parts.driveChain.geometry=Te.driveChain.userData.select(t.gear)),X("cassette",He,0,.344,.51,1,1,1,-(t.cassetteAngle??u*im)),X("crankset",He,0,.32,.03,1,1,1,is-u);for(let vt of[-.51,.51])X("carbonWheel",ht?d:16763909,0,.344,vt,1,1,1,-(t.wheelAngle??c/.344))}else{X("frameset",d,0,0,0,1,1,1);let vt=-(t.wheelAngle??c/.344);for(let zt of[-.51,.51])X("raceWheel",He,0,.344,zt,1,1,1,vt)}if(N?X("distantBall",bn,T,1.024+Q,.158-L,.176,.125,.14):X("bibPanel",t.team,T,1.034+Q,.158-L,1,1,1,S.hipPitch,S.hipYaw,S.hipRoll),X(N||Qt&&!o?"bunchJersey":"jersey",t.team,T,1.063+Q,.166-L,E,U,1,O,W,P),Math.abs(c-rA)<15)for(let vt of[-1,1])X(vt===1?"number":"numberLeft",t.id,T,1.063+Q,.166-L,E,U,1,O,W,P);for(let vt of[-1,1]){let zt=kg(u,vt,Q,L,T,S.kneeOpen,S,vt<0?zM:HM),{hip:ue,knee:ae,ankle:ve,pedal:_e,shoe:pe,pitch:Y}=zt;a&&(a.limb(ue,ae,.081),a.limb(ae,ve,.053,!0),a.limb(ve,pe,.052),a.limb(II,_e,.019)),o?n.add(ge.matrix,zt,vt,h,f):(z(h,ue,ae,1,"bunchThigh"),z(h,ae,ve,1,"bunchCalf"),N||z(f,sA.lerpVectors(ue,ae,.59),ku.lerpVectors(ue,ae,.65),1,"cuff")),N?X("distantBall",He,pe.x,pe.y+.025,pe.z+.021,.052,.049,.137,Y):X(t.id?"packShoe":"shoe",He,pe.x,pe.y,pe.z,1,1,1,Y),pe!==_e&&!N&&X("box",bn,_e.x,_e.y,_e.z,.067,.016,.083),t.id&&!ht&&!N&&z(bn,II,_e,.017);let Ce=vt*.175*E,Xt=VM.set(S.sx+S.rightX*Ce,S.sy+S.rightY*Ce,S.sz+S.rightZ*Ce),Gt=KM,ut=t.tops||0,Vt=$0(YM,vt,ut?-ut:(t.posture??(t.tuck?1:0))*(1-y)*(1-_));if(N||Fs.point(Vt),vt===1&&(!t.id||x)&&Fg(Vt,x,t.id?0:e.bottles,X,t.id?J-.018:J,Z,k,S.headRoll,S,t.id?-.11:-.09),vt===1&&t.id&&!N&&!x?.drink&&X("bidon",He,0,.558,-.128,1,1,1,-.85),C===vt){let D=WM.copy(r.point).applyMatrix4(lA.copy(ge.matrix).invert());Pg(Vt,D,r.u,vt,g,e.bottles,X)}let Lt=z0(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,vt,e.time);if(Ng(Xt,Vt,vt,Gt,C===vt?_:0,Lt,vt===1?y:0),a&&(a.limb(Xt,Gt,.052),a.limb(Gt,Vt,.041,!0)),N){z(f,Xt,Gt,E,"bunchSleeve"),z(h,Gt,Vt,1,"bunchArm");continue}let Nt=sA.lerpVectors(Xt,Gt,.74);if(z(t.team,Xt,Nt,E,"sleeve"),o?s.add(ge.matrix,Xt,Gt,Vt,h,E):(z(h,Xt,Gt,.048),st(h,Gt.x,Gt.y,Gt.z,.047,.047,.047),z(h,Gt,Vt,1,"arm")),o){let D=C===vt?_:vt===1?y:0,w=mu(vt,ut)*(1-D),q=ut?0:Ri((.958-Vt.y)/.117,0,1)*(1-D),At=-.32*q-.28*w,ot=vt*(.2*D+.24*w),ct=vt*(.18*q+1.14*D),lt=vt===1&&y&&!x?.drink?Lg(Vt,Gt,y,At,ot,ct):null;X(vt===1?"rightGlove":"leftGlove",h,Vt.x,Vt.y,Vt.z,1,1,1,lt?.x??At,lt?.y??ot,lt?.z??ct,D)}else st(bn,Vt.x,Vt.y,Vt.z,.05,.047,.065);t.id&&!ht&&Qt&&z(bn,Fs.point(sA.set(vt*.208,.958,-.579)),Fs.point(ku.set(vt*.208,.82,-.51)),.019)}let at=-.14*v+.42*S.rise+.15*(x?.sip||0),mt=J+.081,St=Z-.122,wt=t.team%5===2?He:t.team%5===4?d:f;if(i.helmetTrim=wt===es[t.team][2]?f:es[t.team][2],N){X("distantBall",h,k,mt-.05,St+.031,.094,.122,.121,-.53),e.rear&&X("distantBall",1717326,k,mt-.023,St-.063,.098,.034,.061,-.14),X("helmet",wt,k,mt-.018,St,1,1,1,-.11+at,0,S.headRoll);return}let Kt=(Ri(aA(ns(c+8)-A[K+3])*.62,-.39,.39)*(1-Math.abs(b))+1.3*b-.52*C*_+(t.id?.027*Math.sin(u*.47+t.id):Ku*1.8))*(1-y);z(h,sA.set(S.sx,J-.064,Z+.02),ku.set(k,mt-.03,St+.046),.067),t.id?o||x||e.rear&&Math.abs(c-rA)<10?X("packHead",h,k,mt-.018,St,1,1,1,-.11+at,Kt,S.headRoll):(st(h,k,mt-.035,St,.092,.103,.106,-.35),e.rear&&st(1717326,k,mt-.023,St-.063,.098,.034,.061,-.14)):X("head",He,k,mt,St,1,1,1,-.09+at,Kt,S.headRoll),X(o?"shell":"helmet",wt,k,mt-(t.id?.018:0),St,1,1,1,(t.id?-.11:-.09)+at,Kt,S.headRoll)}var rA=0,oA=0,Qt=!1,Ku=0,CI=async i=>{let t=await Io(i,Qt);return t.wrapS=t.wrapT=Ve,t.colorSpace=de,t.anisotropy=Qt?1:4,t},ss,Qn=new we({specular:3420206,shininess:11,color:11775917,side:re});Qn.onBeforeCompile=i=>{Lp(i,ss.map),i.uniforms.pavementField=So,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",B0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",Ul("map","vMapUv","diffuseColor.rgb"))};var hi=new De({vertexColors:!0,color:12241025,side:re}),bi=new De({vertexColors:!0,side:re});function hA(i,t,e,n,s){let r=new Ft;for(let[a,l,A]of[["position",i,3],["uv",e,2],["color",s,3]])l&&r.setAttribute(a,new pt(l,A));r.setIndex(t),r.computeVertexNormals();let o=new jt(r,n);return o.receiveShadow=n===Qn||n===hi||n===bi,o}var Ua,pr,MI,zu,Yu;function xI(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let l=0;l<i.length;l+=Qt?6:3){let A=t+i[l],c=e+i[l+1],u=((A*73856093^c*19349663)>>>0)%997/997,f=pr(A,c)-2.6,h=i[l+2],d=Math.floor(u*(h===0?4:2))+(h===2?2:0),m=u*73.63%1,p=11+m*10,g=p*((d<2?.235:.31)+.1*(u*149.73%1)),C=Te["leaf"+d].attributes.uv;for(let _ of[u*3,u*3+1.571]){let x=g*Math.cos(_),y=g*Math.sin(_),E=s.length/3;for(let I=0;I<4;I++){let M=I%2?1:-1;s.push(A+x*M,f+(I<2?p:0),c+y*M),o.push(C.getX(m<.5?I^1:I),C.getY(I));let v=(I<2?.84:.23)*(.73+u*.27);a.push(.85*v,v,.88*v)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let l of n){let A=Te["leaf"+l.kind].attributes.uv;for(let c of[l.turn,l.turn+Math.PI/2]){let u=Math.cos(c)*l.width*.5,f=-Math.sin(c)*l.width*.5,h=s.length/3;for(let d=0;d<4;d++){let m=d%2?1:-1;s.push(l.x+u*m,l.y+(d<2?l.height:0),l.z+f*m),o.push(A.getX(l.flip<0?d^1:d),A.getY(d));let p=l.light*(d<2?1:.27);a.push(.98*p,1.06*p,.84*p)}r.push(h,h+2,h+1,h+1,h+2,h+3)}}return hA(s,r,o,Ut.grove,a)}async function JM(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(E=>E.arrayBuffer()),Vl("near"),cp()]),o=new DataView(n),a=new Map;for(let E=0;E<o.byteLength;){let I=o.getUint16(E+4,!0);I&&a.set(o.getUint16(E,!0)*1e3+o.getUint16(E+2,!0),new Uint8Array(o.buffer,E+6,I*3)),E+=6+I*3}let l=new Uint16Array(s),A=new Map,c=new Map;pr=Dp(l,A);let u=ap(r,pr);Ua=Y0(l,A,Qt);let f=(await t)?.ground,h=Qt?2:1,d=48/h+1,m=fg(d,Qt?4:2),p=(d-1)**2*6,g=new Uint16Array(p+m.count),C=0;for(let E=1;E<d;E++)for(let I=1;I<d;I++){let M=E*d+I;g.set([M-d-1,M-1,M,M-d-1,M,M-d],C),C+=6}g.set(m.array,p);let _,x,y;return function(I,M){let v=Math.floor(I/192),B=Math.floor(M/192);if(!(_===v&&x===B)){_=v,x=B,y??=lp(u,a,b=>{let S=xI([],0,0,b);return S.geometry.index.setUsage(ze),i.add(S),S}),y(v,B);for(let[b,S]of c)if(Math.abs(Math.floor(b/1e3)-v)>2||Math.abs(b%1e3-B)>2){c.delete(b),i.remove(S),S.geometry.dispose();for(let T of S.children)T.geometry.dispose()}for(let b=v-2;b<=v+2;b++)for(let S=B-2;S<=B+2;S++){let T=b*1e3+S,Q=A.get(T);if(!Q||c.has(T))continue;let L=new Float32Array(d*d*3),O=new Float32Array(d*d*2),P=new Uint8Array(d*d*3),W=0;for(let tt=0;tt<49;tt+=h)for(let H=0;H<49;H+=h){let N=b*192+H*4,K=S*192+tt*4;L[W*3]=N,L[W*3+1]=l[Q+tt*49+H]/20,L[W*3+2]=K;let X=(f?.[Q+tt*49+H]||0)/255;P[W*3]=255-180*X,P[W*3+1]=255-160*X,P[W*3+2]=255-121*X,O[W*2]=N/9,O[W*2+1]=K/9,W++}let U=new Ft;U.setAttribute("position",new Jt(L,3)),U.setAttribute("uv",new Jt(O,2)),U.setAttribute("color",new Jt(P,3,!0)),U.setIndex(new Jt(g.subarray(0,p),1)),U.computeVertexNormals(),R0(U.attributes.normal,b,S,d,pr),U.setIndex(new Jt(g,1));let k=Ir(U,U.index,0,p),J=Ir(U,U.index,p,m.count),Z=new jt(U,MI??hi);Z.receiveShadow=!Qt,Z.onBeforeRender=(tt,H,N)=>{Math.max(Math.abs(N.position.x-(b+.5)*192),Math.abs(N.position.z-(S+.5)*192))>(Qt?212:272)?J(e):k(e)},Z.renderOrder=-3,a.has(T)&&Z.add(xI(a.get(T),b*192,S*192,u.get(T))),i.add(Z),c.set(T,Z)}}}}async function XM(i,t,e){let[n,s,r,o,a,l,A]=await Promise.all([Io("france",Qt),Vl("relief"),Vl("terrain"),pg(),gg(),dg(),Qt?null:Ap(),t]),c=new Ue(new Uint8Array(s),2048,1024,qe);c.magFilter=he,c.minFilter=Pe,c.generateMipmaps=!0,c.needsUpdate=!0,n.colorSpace=de,n.anisotropy=Qt?1:4;let u=xg(n,Qt),f=J0(n,Qt);Object.assign(u.uniforms,f.uniforms),u.valley=f,u.uniforms.cloudMap={value:mg()},u.uniforms.cloudTime=Xn,u.uniforms.woodMap={value:l},u.uniforms.pastureMap={value:a},u.uniforms.cragMap={value:o},u.uniforms.reliefMap={value:c};let h=Qt?tA(n,u,null,bi):null;Qt&&(MI=tA(n,u,hi,bi),Ut.bank=tA(n,u,hi,bi),Ut.bank.side=re);let d=ql+Wl+`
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
  `,m=le.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let _ of Qt?[]:[bi,hi])_.onBeforeCompile=x=>{Object.assign(x.uniforms,u.uniforms,{mountainWeather:Xe}),x.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),x.uniforms.outcrop={value:bi.map},x.uniforms.aerial={value:n},x.vertexShader=`varying vec2 photoUv; varying float altitude;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),x.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+x.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",d+Kl+Ol+Gl+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let p=new Int16Array(r),g=new $e({vertexColors:!0,map:n,side:re});g.onBeforeCompile=_=>{Object.assign(_.uniforms,u.uniforms,{mountainWeather:Xe}),_.vertexShader=su(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),_.uniforms.outcrop={value:bi.map},_.fragmentShader=_.fragmentShader.replace("void main() {",d+"void main() {").replace("#include <fog_fragment>",`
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
 `)};let C=E0(UM,Qt?112.24:56.12);for(let _=0;_<1279;_+=128)for(let x=0;x<2559;x+=128){if(x<350||x>2200||_<100||_>900)continue;let y=[],E=[],I=[],M=[],v=Qt?4:2,B=128/v+1;for(let Z=0;Z<=128;Z+=v)for(let tt=0;tt<=128;tt+=v){let H=p[(_+Z)*640+(x+tt)/2],N=y.length/3;M.push((x+tt-255.5)/2048,1-(_+Z+.5)/1024),y.push((x+tt)*28.06,H,(_+Z)*28.06),Gn.set(H>2520?11842474:H>2080?9078900:H>1660?7569482:3363633).multiplyScalar(.74+.4*Math.random()),I.push(Gn.r,Gn.g,Gn.b),Z&&tt&&E.push(N-B-1,N-1,N,N-B-1,N,N-B)}let b=hA(y,E,M,h??g,I),S=b.geometry.index,T=Float32Array.from({length:B*B},(Z,tt)=>y[tt*3+1]),Q=new Jt(M0(T,B),1),L,O=(x+64)*28.06,P=(_+64)*28.06;for(let Z=0;Z<=65e3;Z+=500)if(!(Math.max(Math.abs(O-Ti(Z,0)),Math.abs(P-Ti(Z,1)))>5900)){L=new Jt(ug(T,B)(Qt?28:12),1);break}y0(S.array,L?.array,B,x/v,_/v,C);let W=x0(T,B,L?.array,Q.array);b.geometry.setAttribute("ridgeDelta",new Jt(W,2)),A&&L&&hp(b.geometry,A,x,_);let U=Ir(b.geometry,b.geometry.index),k=L&&Ir(b.geometry,L),J=Ir(b.geometry,Q);b.onBeforeRender=(Z,tt,H)=>{let N=Math.max(Math.abs(O-H.position.x),Math.abs(P-H.position.z));N<(Qt?eu:iu)?U(e):N<nu&&k?k(e):J(e)},b.renderOrder=2,i.add(b)}return u}function*ZM(i,t,e,n){let s=Math.min(t+160,Ss);if(!(!Sn(t)&&!Sn(s))){zp(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],l=[],A=[],c=[],u=o?8:4,f=Ut[["sponsor","fans","supporters"][r]],h=o&&Wp(r-1,f,f.userData.cheerDepth,e,n);for(let m of[-1,1])for(let p=t||-16;p<s;p+=u)for(let g=0;g<=(o&&!Qt?1:0);g++){let C=p;if(C>=0&&!Sn(C))continue;let _=Math.floor(C/u)+m*17+g*213,x=.5+.5*Math.sin(_*107.14),y=(2+p/8+g+(m>0?1:0))%2;if(o&&r!==1+y)continue;let E=aA(ns(C+u)-ns(C)),I=m*aA(ns(C+u+10)-ns(C-10))<-.38;if(g&&I||o&&(E*m<-.61||g&&(x<.37||Math.abs(E)>.32)))continue;let M=o?x>.5:m>0;if(o){h.add(C,m,g,M,I,_);continue}let v=-.05,B=1.08,b=new Ct(He).multiplyScalar(.86+.14*x),S=(Math.floor(C/12)+3)%3;for(let T=0;T<=u;T++){let Q=C+T;e(Q);let L=a.length/3;Ee.set((n(Q)-.24)*m,0,0).applyMatrix4(ge.matrix);for(let O of[0,1]){a.push(Ee.x,Ee.y+v+O*B,Ee.z);let P=M?1-T/u:T/u;l.push(P,(2-S+.007+.986*O)/3),c.push(b.r,b.g,b.b)}if(T){let O=L-2,P=L,W=L+1,U=L-1;m>0?A.push(O,W,P,O,U,W):A.push(O,P,W,O,W,U)}}}if(!o&&!a.length)continue;f.vertexColors=!0;let d=o?h.finish():hA(a,A,l,f,c);d&&(d.castShadow=!Qt,d.receiveShadow=!o,i.add(d))}}}function*jM(i){let t=new Ga(650),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=m=>jn[iA(m+1)+5]===1&&!Sn(m)&&!nA(m)&&(m<512||m>=816),o=s<960?null:k0({at:Ti,direction:ns,shoulder:Pa,urban:r,homes:pI.homes,ground:pr,shade:ss.verge});yield*lg(t,pI.homes[i],n,pr,Ti,Ut,Qt,o,s),yield t;let{frame:a,edge:l}=Ip(s,ge.matrix,Hu,Pa);Ag(t,s,a,l,r,Ut.paving,ss.verge,o),X0(t,s,a,l,Ut,Qt),yield t,yield*ZM(t,s,a,l),yield t;let A=Sg();for(let m of[-1,1]){let p=!1;for(let g=s;g<Math.min(s+160,65e3);g+=4){let C=iA(g);if(Sn(g)||jn[C+5]===1&&!(g>=460&&g<904&&m===-1)||jn[C+(m>0?3:1)]>=-17){p=!1;continue}for(let _=p?2:0;_<=4;_+=2)A.add(m,g+_,a(g+_),l(g+_),_!==0);p=!0}}A.finish(t);let c=g0(s,Qt),u=vg(s,Qt,ss.verge);for(let m=s;m<Math.min(s+160,65e3);m+=2){(m-s)%16===0&&(yield t),u.mark();let p=iA(m);if(Sn(m)||nA(m))continue;let g=a(m),C=l(m),_=jn[p+5]===1&&(m<512||m>=816);for(let x of[-1,1]){let y=p+(x>0?2:0);if(o?.width(m,x)>1.76||_&&jn[y]<2&&(Math.cos(m*.146+x)<-.08||(m+x*4)%26<6))continue;let E=!_&&m>910&&jn[y]<2;E&&(Ee.set(x*(C+6),0,0).applyMatrix4(g),E=ju(m,Ee.x,Ee.z)),!_&&m>910&&c.allow(m,x),u.add(g,m,x,C+(_?1.83:0),_?Math.max(2,jn[y]):jn[y],jn[y+1]*.01,E?Ua:null,E&&g.elements[13]>1350?lu:null)}}let f=W0();for(let m of[0,-1,1]){yield t;let p=[],g=[],C=[],_=[],x=[],y=m?[]:null,E=m?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],I=s||-32;for(let v=I;v<=Math.min(s+160,Ss);v+=2){a(v);let B=l(v),b=m&&.47+.53*Ri((v-770)/120,0,1),S=m&&.065*Math.cos(v/41),T=m&&nA(v);for(let Q=0;Q<E.length;Q++){let L=m?(B+(E[Q]-3.7)*b)*m:B*Math.sign(E[Q]),O=p.length/3,P=Math.max(0,Math.abs(L)-B-.36),W=m?-.035+P*(S+.04*n())-P**2*.053:0;if(Ee.set(L,W,0).applyMatrix4(ge.matrix),v>Ss-8&&Ep(Ee,v,Ua(Ee.x,Ee.z)??Ee.y),m&&Q>=3){let U=Ua(Ee.x,Ee.z)??Ee.y-1,k=(Q-2)/3,J=Ri(U-.28-Ee.y,-1.25,.18);Ee.y+=J*k*k,Q===E.length-1&&f.add(Ee,v===I,U,ge.matrix.elements)}if(T&&Math.hypot(Ee.x-Hl.x,Ee.z-Hl.z)<20&&(Ee.y-=.36),p.push(Ee.x,Ee.y,Ee.z),m?g.push(Ee.x/9,Ee.z/9):g.push(E[Q]/5,v/5),!m)_.push(L,v),Bp(x,v,L);else{let U=ss.verge(v,L);y.push(1-.52*U,1-.46*U,1-.33*U)}if(Q&&v>I){let U=O-E.length;C.push(U-1,O-1,O,U-1,O,U)}}}yield t,m&&u.groundRoots(m,tu(p,E.length,I),{pos:p,columns:E.length,begin:I,colors:y}),m&&(yield t,c.scatter(m,I,E.length,p,y),t.grassRows=c.rows,t.grassBounds=c.bounds);let M=hA(p,C,g,m?Yu??hi:Qn,y);m||M.geometry.setAttribute("roadPlace",new pt(_,2)),m||M.geometry.setAttribute("chalkPlace",new pt(x,3)),m||(t.roadY=tu(M.geometry.attributes.position.array,2,I)),t.add(M)}yield t,u.finish(t,Ut.meadow),f.finish(t,Qt?Ut.bank:hi),yield t,ge.position.set(0,0,0),ge.rotation.set(0,0,0),ge.updateMatrix(),T0(s,Ua,Qt,(m,p,g,C,_,x,y,E,I,M)=>{Qt?t.shape("scan1",M,m,p,g,C,_,x,y,E,I):(t.scree??=[]).push([M,m,p,g,C,_,x,y,E,I])});let h=(...m)=>t.shape(...m);function d(m,p,g,C,_,x,y,E,I,M,v=0){Do.set(g,C,_),Oa.set(x,y,E),wi.setFromEuler(yI.set(I,M,v,"XYZ")),cA.compose(Do,wi,Oa),b0(lA.multiplyMatrices(ge.matrix,cA))&&t.addPart(m,p,!0)}for(let m=s;m<Math.min(s+160,Ss);m+=4){(m-s)%32===0&&(yield t),a(m);let p=l(m),g=iA(m),C=jn[g+5]===1&&(m<512||m>=816),_=Sn(m);for(let y of[-1,1]){let E=g+(y>0?2:0),I=jn[E],M=jn[E+1]*.01,v=y*(p-.24);if(_)h("box",bn,v,.51,0,.08,1.04,.065);else if(C&&!nA(m)&&y===1&&m%36===0&&m>=960){let b=p+.78;h("box",3422784,b,2.79,0,.103,5.52,.103),h("box",2567217,b,.38,0,.196,.7,.196),h("box",3422784,b-.46,5.56,0,.071,1.11,.071,0,0,1.41),h("box",2370866,b-1.07,5.67,0,.59,.112,.27),h("box",15656124,b-1.07,5.605,0,.46,.034,.216)}else(!C||y===-1&&m>=460&&m<904)&&M<-.17?(h("box",8817032,y*(p+.265),.3,-.065,.099,.93,.128),m%12===0&&(h("box",2633010,y*(p+.113),.731,-.05,.095,.19,.035),h("box",y===1?16774621:14848322,y*(p+.113),.739,-.027,.062,.125,.015))):!C&&m%40===0&&M<.08&&(h("bar",He,v+y*.81,.43,0,.095,.94,.095),h("bar",12723476,v+y*.81,.75,0,.098,.15,.098));if(y===-1&&m>=510&&m<810){let b=.5+.5*Math.sin(m*.073);for(let S=0;S<2;S++){let T=2.9+b*1.6+.45*Math.cos(m*3+S);h("leaf"+(2+(m/4+S)%2),S?8683368:9804658,-p-1.65-.54*S,-.63+b*.75,-S*1.95,T,2.25+b*1.25,1,0,1.34+.48*Math.sin(m+S))}}let B=Rp(m,y,pr);if(B){let{x:b,y:S,z:T,kind:Q,width:L,height:O,turn:P,flip:W,light:U,warmth:k}=B;if(ge.position.set(b,S,T),ge.rotation.set(0,0,0),ge.updateMatrix(),Te["crown"+Q])Gn.setRGB(U*(.78+.24*k),U,U*(.95-.23*k)),h("crown"+Q,Gn.getHex(),0,0,0,L,O,L,0,P+(W<0?Math.PI:0));else for(let J of[P,P+Math.PI/2])Gn.setRGB(U*(.78+.24*k),U,U*(.95-.23*k)),h("leaf"+Q,Gn.getHex(),0,O*.5,0,L*W,O,1,0,J);a(m)}if(!C&&m>=910){if(M>.19&&!_&&I<2&&n()>.15){let b=Math.min(3.8,.6+M*5.4),S=Math.sin(m*.097+y)+.65*Math.sin(m*.253),T=Ri(.48+.42*S+.32*(n()-.5),.1,1),Q=Math.floor(n()*3),L=3.54+n()*.93,O=.83+n()*.82,P=1.31+n()*1.54,W=.52*(n()-.5),U=n()*.84-.42+(m%8?is:0),k=-y*(.08+n()*.23);T>.21&&d("scan"+Q,T>.65?14278886:12371379,y*(p+L),-.36,W*3.8,O*(.58+.42*T),Math.min(b*(.18+.67*T),O*1.17),P*(.46+.54*T),W,U,k)}if(!_&&n()<.46){let b=.18+n()*.64;d("scan"+Math.floor(n()*3),15000792,y*(p+b+.35+n()*1.2),-.14,n()*2,b,b*.78,b*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(m)){let y=m===64e3,E=y?13769778:PM,I=2*p+.4;for(let M of[-1,1]){let v=M*I/2;h("box",bn,v,2.2,0,.56,4.5,.7),h("box",E,v,2.35,.36,.46,3,.04),h("banner",He,v,2.35,.395,2.86,.45,1,0,0,M*is/2);for(let B=0;B<3;B++)h("box",He,v,.24+B*.19,.37,.48,.09,.025)}if(h("box",bn,0,4.4,0,I+.58,1.42,.73),h("gate"+m,He,0,4.4,.38,I+.5,1.31,1),m===65e3){for(let M=0;M<36;M++){let v=(I+.5)/36;h("box",M%2?He:bn,(M-17.5)*v,3.66,.33,v,.15,.1)}for(let M of[-1,1]){let v=M*I*.5;h("box",bn,v,5.31,0,.42,.49,.39),h("ball",16468022,v,5.34,.2,.11,.11,.06)}}if(y)for(let M=0;M<10;M++)h("box",E,0,3.65-M*.088,0,1-.096*M,.093,.08);else h("box",He,0,.015,0,I-.55,.021,.48),h("box",bn,0,.029,0,I-.55,.012,.06)}if(m%1e3===0&&(m>=1e3&&m<15e3||m>=29e3&&m<37e3||m>=49e3&&m<64e3)){let y=m<15e3?15e3:m<37e3?37e3:65e3,E=Ti(m),I=dI(Te,m,y,E,Ti(m+1e3)-E),M=p+.18;h("bar",12435385,M,1.13,0,.048,2.38,.048),h("box",bn,M,2.31,0,.8,1.06,.085),h(I,He,M,2.31,.05,.765,1.02,1)}let x=(m<15e3?15e3:m<37e3?37e3:65e3)-m;if([5e3,3e3,1e3,500,300,200,100].includes(x)&&m!==64e3)for(let y of[-1,1]){if(y===1&&x>=1e3)continue;let E=y*(p-.12);h("bar",bn,E,1.23,0,.05,2.5,.05),h("box",bn,E,2.55,0,1.05,.79,.1),h("sign"+x,He,E,2.55,.062,1,.75,1)}}if(s===0){for(let[m,p]of Jp.entries()){AA(p.s+.93,p.x);let g=m===0?16763426:15197142;h("box",g,0,.012,0,.83,.006,.075);for(let C of[-1,1])h("box",g,.38*C,.012,.21,.07,.006,.42)}AA(10.8),h("box",He,0,.014,0,6.76,.006,.18)}return s===16e3&&G0(t,ge,Qn,Yu??hi,Qt),yield t,t.road=t.children.find(m=>m.material===Qn),t.renderOrder=-2,t.finish(),t}async function S3(i="auto",t=0,e){Sp();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Qt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Qt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Qt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let l=new wl({canvas:n,context:a});document.body.prepend(l.domElement);let A=new Gi,c=new vn(58,1,.09,13400),u=new Ga(1700);u.shape=u.shape.bind(u),u.rod=u.rod.bind(u),u.ball=u.shape.bind(null,"ball"),u.renderOrder=-4,A.fog=new Jo(15787735,18e-5);let f=Promise.all([CI("grass_path_2"),CI("rocky_terrain_02"),Io("sky",Qt)]).then(([D,w,q])=>(hi.map=D,bi.map=w,q)),h=dm(A,Qt,t),d=new Kn,m=new xi;d.renderOrder=0,A.add(d),A.add(new la(13361151,16767930,1.49),u);let p=new ha(16769981,3.52);p.position.set(...yo),A.add(p),Qt&&(Te.ball=new ln(1,6,3),Te.bar=new cn(1,1,1,5,1,!0),Te.wheel=new qn(.317,.027,4,15).rotateY(is/2)),Qt||(l.shadowMap.enabled=!0,l.shadowMap.type=Zs,p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.028,p.shadow.bias=-28e-5,A.add(p.target));let g=Qp(),C=[JM(d,g,m),yg(Te,Ut,Qt),XM(d,f,m),fI(l,Te,Qn,Qt),h.ready,g],_=0;e?.(_,C.length);let[x,,y,,,E]=await Promise.all(C.map(async D=>{let w=await D;return e?.(++_,C.length),w})),I=await f;I.wrapS=Ve;let M=new jt(new ln(11300,Qt?32:64,Qt?16:32),P0(I));if(M.renderOrder=5,d.add(M),ss=Fp(E?.bits,l.capabilities.maxTextureSize),Qt){for(let D of[Ut.leaf0,Ut.wall,Ut.jersey,Ut.number])D.map.anisotropy=1;Qn.map.anisotropy=o?1:2,zu=Ta(Qn.map,!0,!1,ss.map),Yu=Ta(hi.map,!1,bi.map);for(let D of["arm","cuff","sleeve"]){let w=Te[D];if(w?.parameters.points){let q=w.parameters.points,At=q.length>4?q.filter((ot,ct)=>ct%2===0||ct===q.length-1):q;Te[D]=new ps(At,D==="sleeve"?10:6)}}}let v=Te.arm.attributes.position,B=new Float32Array(v.count*3);for(let D=0;D<v.count;D++){let w=v.getY(D)+.5,q=.66+.4*Math.sin(Math.PI*(.12+.88*w));B.fill(q,D*3,D*3+3)}Te.arm.setAttribute("color",new Jt(B,3)),Ut.arm=new De({vertexColors:!0}),uI(Te,Qt),jg(Te,Ut,Qt),ip(Te,Ut),$g(Te,Ut,Qt,es,Na),tm(Te,Ut,Qt);let b=zg(Qt),S=[],T=new Uint8Array(176),Q=new Float64Array(4*T.length),L=new ai(new Fn,1.9),O=yp(),P=Qt?4.35:9,W=V0(b.rivals,P),U=K0(),k=new se,J=a0(Qt,2*(b.rivals+1));Zh(b.mesh,Xe),Zh(J.mesh,Xe),A.add(b.mesh,J.mesh),u.spokes=up(Qt),A.add(u.spokes.mesh),cm(Te,Ut,Qt),tp(Ut,I,Xe),lm(Te,Ut,Qt),Ig(Te,Ut,Qt),Qt||ep(Te);for(let D of[Ut.jersey,Ut.sleeve,Ut.bibPanel])r0(D,Xe);Qt&&(Te.distantBall=new ln(1,5,3),Te.distantWheel=new qn(.317,.028,3,9).rotateY(is/2));for(let D of[Ut.fans,Ut.supporters,Ut.railfans])D&&(D.userData.cheerDepth=Yp(D));Ut.grove=Ut.leaf0.clone(),Ut.grove.vertexColors=!0,jp(Ut.grove);let Z=hm();A0(Qn,hi,bi,Ut,I,!0,Z),E?.bits&&(u.lighting=Np(ss.map,Qt),u.riderPaint=Vu.clone(),u.lighting.attach(b.mesh.material),u.lighting.attach(J.mesh.material));let tt=Qt?F0(yo):null;tt&&(tt.receive(zu),tt.receive(Qn));let H=N0(Qt);H.receive(Qn);let N=u0(A),K=f0(l,Qt),X=-1,z=new Map,st=_g(Qt,o);function ht(D){for(let w of D.children)w.isInstancedMesh?w.dispose():w.geometry.dispose()}u.roadSections=z,u.tracks=new Float64Array(1056);let at=Eg(jM,ht),mt=m0(Qt);A.add(mt.mesh);let St=np(Hu,Pa,Ss);A.add(St);let wt;if(Ut.railfans){let D=qp(Ut.railfans,Hu,Pa);for(let w=-16;w<Ss;w+=8){if(w>=0&&!Sn(w))continue;let q=aA(ns(w+18)-ns(w-10));for(let At of[-1,1])At*q>=-.38&&D.add(w,At)}wt=D.finish(),wt&&(wt.castShadow=!Qt,A.add(wt))}let xt=Qt?null:new Ga(650);xt&&A.add(xt);let Kt=-1,vt=mp(),zt=new Fn,ue,ae,ve;function _e(){ue===innerWidth&&ae===innerHeight&&ve===devicePixelRatio||(ue=innerWidth,ae=innerHeight,ve=devicePixelRatio,c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),l.setDrawingBufferSize(innerWidth,innerHeight,st.reset(innerWidth,innerHeight,devicePixelRatio)))}let pe=null,Y=0,Ce=0,Xt=0,Gt=0,ut=1,Vt=c.fov,Lt=matchMedia("(prefers-reduced-motion: reduce)");return Nt.sampleSnow=Z.update,Nt;function Nt(D,w,q=!0,At=D.bridgeId,ot=D.support()){_e(),Z.update(D),vo.value=D.p.s,Bo.value=Lt.matches?0:1,Zi.value=D.wind??0,Lt.matches||(Xn.value+=Math.min(.1,w));let ct=D.p,lt=rA=ct.s,it=Math.floor(lt/160),et=!!D.rear,gt=et?-1:1;Math.abs(oA)<.01&&(ut=ct.x<0?-1:1),oA+=((et?ut:0)-oA)*(1-Math.exp(-w*11)),ss.update(it),u.lighting?.update(lt,D.weather);let Rt=Ti(lt,0),G=Ti(lt,1),rt=_I(lt);x(Rt,G),D.countdown>2.4&&lt<20&&!D.weather&&!et||(y.update(Rt,w),y.valley.update(Rt,G,w));for(let[qt,te]of z)(qt<it-1||qt>it+2)&&(A.remove(te),z.delete(qt),ht(te));for(let qt=Math.max(it-1,0);qt<=Math.min(it+2,406);qt++)if(!z.has(qt)){let te=at.take(qt);A.add(te),z.set(qt,te)}if(at.prepare(it+3<=406?it+3:-1),xt&&Kt!==it){Kt=it,xt.reset(),ge.position.set(0,0,0),ge.rotation.set(0,0,0),ge.updateMatrix();for(let qt of z.values())if(qt.scree)for(let te of qt.scree)xt.shape("scree",...te);xt.finish(),xt.visible=!!xt.parts.scree?.count}wt?.updateCrowd(lt),St.updateRange(lt);for(let qt of z.values())qt.updatePlants?.(lt,et);for(let[qt,te]of z)for(let R of te.children)R.isInstancedMesh?(R.visible=qt*160-lt<(Qt?95:210)&&lt-qt*160<(et?320:170),R.castShadow=qt*160-lt<29):R.updateCrowd?R.updateCrowd(lt):R.material===Ut.paving?R.visible=qt*160-lt<(Qt?88:155)&&lt-qt*160<(et?320:176):(R.material===Ut.wall||R.material===Ut.slate)&&(R.visible=qt*160-lt<(Qt?175:320),R.castShadow=qt*160-lt<52&&lt-qt*160<212);let dt=Ri(-(ct.crossSpeed||0)*.062,-.1,.1);Ku+=(dt-Ku)*(1-Math.exp(-w*8)),u.reset(),u.spokes.reset(D.time),D.weather&&u.tracks.fill(NaN),b.reset(),J.reset();let It=Math.tan(c.fov*is/360)*c.aspect,Et=ns(lt+1.4),yt=Math.sin(Et),Yt=Math.cos(Et),ft=Rt+ct.x*Yt,ce=G-ct.x*yt,Ot=ct.id*4;va(Q,Ot,lt,ct.x,Rt,G);let Bt=Q[Ot+3],Ae=EI(lt,ct.x,ct.v,ct.id),Ye=Math.atan(Ae*ct.v*ct.v/9.81),hn=Ri(ct.v/(10+ct.v)*1.4,0,1);Y+=(Ri(Ye*.04,-.02,.02)-Y)*(1-Math.exp(-w*6));let Qo=pe===null?1:1-Math.exp(-w*5);Ce+=((D.camera==="shoulder"?1:0)-Ce)*Qo,Gt+=((D.camera==="pack"?1:0)-Gt)*Qo,Vt+=((c.aspect<1?70:54)+hn*(c.aspect<1?7:12)+Gt*4-Vt)*(1-Math.exp(-w*4)),Math.abs(c.fov-Vt)>.04&&(c.fov=Vt,c.updateProjectionMatrix()),pe=pp(pe,Bt,w);let rs=Math.sin(pe),gr=Math.cos(pe);Ba(ge,Q,Ot,lt,0,rt);let kn=c.aspect<1,os=(kn?3.86:3.27)-Ce*(kn?.89:.82)+Gt*1.25-hn*(1-Ce-Gt)*(kn?.3:.52),ui=Ce>.01?Ug(ct,D.group):0;Xt+=(ui-Xt)*(1-Math.exp(-w*(ui>Xt?9:3)));let Ls=Ce*(1-.78*Xt)*Math.min(kn?.61:1.28,Math.max(0,Pa(lt)-ct.x-.55)),ka=Math.atan2(Ls,os)*(kn?.8:.55),za=1.93-Ce*(.49-.24*Xt)+Gt*.86;c.position.copy(ge.position).add(Ee.set(rs*os+gr*Ls,za-rt*os-(.32-.09*Ce+.22*(1-Ce-Gt))*hn+.004*(ct.drive??1)*Math.sin(ct.phase*2),gr*os-rs*Ls)),c.rotation.set(Math.atan(rt)-(c.aspect<1?.284:.156)+.069*hn-Gt*.089-Ce*(kn?-.023:.031)-Ce*Xt*.065,pe+ka+gp(Ye,ct.bank+(ct.windLean||0),os),Y,"YXZ");let $n=vt(c,D,w);if(et){let qt=kn?4.25:3.18,te=-ut*(kn?.81:1.43);c.position.copy(ge.position).add(Ee.set(-rs*qt+gr*te,1.69+rt*qt,-gr*qt-rs*te)),c.rotation.set(-Math.atan(rt)-(kn?.187:.132),pe+is-Math.atan2(te,qt)*.62,-Y,"YXZ")}Qt||(p.target.position.copy(ge.position),p.position.copy(ge.position).add(Ee.set(...yo))),c.updateMatrixWorld(),m.setFromProjectionMatrix(k.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),mt.update(z,lt,et,m);let Ns=null;Qt||(p.updateMatrixWorld(),p.target.updateMatrixWorld(),p.shadow.updateMatrices(p),Ns=p.shadow.getFrustum());for(let qt of z.values())for(let te of qt.children)te.visible&&te.selectRocks&&te.selectRocks(m,te.castShadow?Ns:null);xt?.visible&&xt.parts.scree.selectRocks(m,Ns);let Di=kM(D,ot),Ln=null;if(S.length=0,Di){let qt=Di.helper;va(Q,qt.id*4,qt.s,qt.x),S.push(qt),U.bike[qt.id]=0,T[qt.id]=1}for(let qt=D.group.length-1;qt>=0;qt--){let te=D.group[et?D.group.length-1-qt:qt],R=gt*(te.s-lt);if(te!==Di?.helper&&R>=(et?-.25:$n?-10:-1.35)&&R<(et?155:170)&&te.s>=(et?-29:0)&&(!te.finish||te===ct)){let V=te.id*4;if(te!==ct){let nt=Ti(te.s,0),j=Ti(te.s,1);if(!$n||R>12){let $=nt+te.x*Yt-ft,_t=j-te.x*yt-ce,Pt=4-gt*($*yt+_t*Yt);if(Pt<-1||Math.abs($*Yt-_t*yt)>2+Pt*(It+.16))continue}va(Q,V,te.s,te.x,nt,j)}if(L.center.fromArray(Q,V),L.center.y+=.8,T[te.id]=Ns?.intersectsSphere(L)?1:0,(R>16||$n&&R<-1.35)&&!T[te.id]&&!m.intersectsSphere(L))continue;te!==ct&&R<P+.65&&U.project(te.id,L.center,k,c.projectionMatrix),te.id===At&&(Ln=te),S.push(te)}}D0(S,ct,gt,Di?.helper),Ln&&!S.includes(Ln)&&(Ln=null);let Ha=et?-ut:$n||(D.camera==="shoulder"?1:0),Fo=W(S,ct,Di?.helper,Ha,c.aspect,gt,U);u.closeBike=O(S,ct,gt,Ha,Fo,U),u.mirror=D.weather===1?H.batch:null,u.mirror?.reset(c),tt&&tt.batch.reset(ft,Q[Ot+1],ce);for(let qt of S){u.inSun=T[qt.id];let te=tt&&Math.abs(qt.s-lt)<16?tt.batch:null;qM(u,qt,D,b,J,Di,Fo[qt.id],te,Ae,Q)}tt&&tt.render(l),u.mirror&&H.render(l,c),u.finish(),u.spokes.finish(),b.finish(),J.finish();let Tn=D.weather||0;if(Tn!==X&&(X=Xe.value=Tn,p.color.set(Tn?15267327:16769981),p.intensity=[3.52,1.48,1.96][Tn],A.fog.density=[18e-5,.0016,.0032][Tn],A.fog.color.set(Tn?12372952:15787735),Qn.specular.set(Tn?10001824:3420206),Qn.shininess=Tn?52:11),Qt)for(let qt of z.values()){let te=qt.road;te.material=Tn?Qn:zu}N(D,u.tracks);let uA=h(Tn?901:lt,c,et||!!$n);if(lt<960){for(let[qt,te]of z)if(qt<6)for(let R of te.children)(R.material===Ut.wall||R.material===Ut.slate)&&(R.visible=R.visible&&!uA)}d.renderOrder=!et&&!Tn&&lt<900?-7:0,M.position.copy(c.position);let Va=q&&st.sample(w);if(Va&&l.setDrawingBufferSize(innerWidth,innerHeight,Va),l.render(A,c),K(hn,$n?c:null,yt,Yt,rt),Ln&&(Ba(ge,Q,Ln.id*4,Ln.s),zt.copy(ge.position),zt.y+=1.86,zt.project(c),Math.abs(zt.z)<1&&Math.abs(zt.x)<.93&&Math.abs(zt.y)<.85))return zt}}export{S3 as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
