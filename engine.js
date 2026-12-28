import{at as zo,angle as Y1,direction as wf,shoulder as W1,stationAfter as q1}from"./race.js";import{at as P1,direction as O1,length as G1,roundabout as k1,section as z1,shoulder as H1,verge as V1}from"./race.js";import{spectatorZone as K1}from"./summit.js";var U1=[[-1,19822,19838],[-1,25660,25676],[-1,28424,28436],[-1,31694,31706],[1,35270,35286],[-1,41124,41136],[1,46974,46986],[-1,50324,50336],[-1,56924,56936],[1,57064,57078],[1,64444,64466]];function Sf(i,t,e,n,s){let r=new Map;for(let[h,u,f]of U1){let d=[];for(let m=u-2;m<=f+2;m+=2){let x=t(m),y=h*e(m);d.push(i(m,0)+y*Math.cos(x),i(m,1)-y*Math.sin(x))}let g=d.slice(),p=d.slice();for(let m=0;m<4;m++){for(let x=2;x<d.length-2;x++)p[x]=(g[x-2]+2*g[x]+g[x+2])*.25;[g,p]=[p,g]}for(let m=u;m<=f;m+=2){let x=m-u+2;r.set(h*m,{x:g[x]-d[x],z:g[x+1]-d[x+1]})}}let o=-1,a,l,A,c;for(let h=6;h<s-5;h+=2){if(!(h%5)||!n(h)||r.has(h)||r.has(-h))continue;let u=h-h%5;u!==o&&(a=u===o+5?A:ac(i,u,0),l=u===o+5?c:ac(i,u,1),A=ac(i,u+5,0),c=ac(i,u+5,1),o=u);let f=(h-u)/5,d=-.5*f*(1-f),g=d*(a+f*(A-a)),p=d*(l+f*(c-l)),m=g*g+p*p;if(m<1e-4)continue;let x=m>.04?.2/Math.sqrt(m):1,y={x:g*x,z:p*x,street:!0};r.set(h,y),r.set(-h,y)}return r}function ac(i,t,e){return i(t-5,e)-2*i(t,e)+i(t+5,e)}var Ir=i=>V1[z1(i+1)+5]===1&&!K1(i)&&!k1(i)&&(i<512||i>=816),ss=Sf(P1,O1,H1,Ir,G1);import{corners as J1}from"./turn-guide.js";var Ho=new Map;for(let{start:i,end:t,side:e,hairpin:n}of J1){if(!n)continue;let s=e==="right"?1:-1,r=wf(i),o=0;for(let a=i+2;a<t&&o<3;a+=2){let l=wf(a);if(-s*Y1(l-r)<.65+o*.74)continue;let A=-s*(W1(a)+(Ir(a)?1.28:.83)),c=ss.get(-s*a),h=zo(a,0)+A*Math.cos(l)+(c?.x??0),u=zo(a,1)-A*Math.sin(l)+(c?.z??0),f=q1(a,-18),d=Math.atan2(zo(f,0)-h,zo(f,1)-u),g=a-a%160;Ho.has(g)||Ho.set(g,[]),Ho.get(g).push({s:a,x:h,y:zo(a),z:u,yaw:d,arrow:s}),o++}}function cc(i,t,e=!1){let n=e?3.34:.74,s=e?1.42:1.49;for(let o of e?[-.88,.88]:[0])i("bar",7765119,o,.56,0,.045,1.65,.045);i("box",15066846,0,s,0,n,.87,.09),i("box",1133977,0,s,.053,n-.08,.78,.036);let r=e?2:0;for(let o=-r;o<=r;o++)for(let a of[-1,1])i("box",16184553,o*.63,s+a*.151,.083,.434,.137,.026,0,0,-t*a*.84)}function bf(i,t,e,n,s,r,o){i.push(e/5,s),t.push(n-Math.abs(e),r,o)}function Tf({bends:i,roadDistances:t}){let e=Math.floor(t.at(-1)/13)+1,n=new Uint8Array(e);for(let s=0;s<i.length;s++){let r=Math.abs(i[s]);if(r<1/75)continue;let o=Math.floor(t[s]/13),a=r>=1/42,l=a?4:1;for(let A=Math.max(0,o-l);A<=Math.min(e-1,o+l);A++)a&&Math.abs(A-o)<=1?n[A]=2:n[A]||(n[A]=1)}return n}function Rf(i,t){let e=Math.floor(t/13);return i[Math.max(0,Math.min(e,i.length-1))]}import{carbonTyre as TB,raceTyre as RB}from"./bike-fit.js";function Df(i,t){t?(i[266838]=945,i[266840]=898,i[269396]=970,i[269398]=878,i[269400]=883,i[271956]=862,i[271958]=868,i[274396]=2110,i[274432]=1896,i[274514]=951,i[276956]=2159,i[276958]=2133,i[276992]=1822,i[276994]=1847,i[277074]=839,i[277076]=835,i[279554]=1821,i[279556]=1805,i[279566]=1645,i[279568]=1621,i[282114]=1785,i[282116]=1778,i[282124]=1634,i[282126]=1598,i[282128]=1602,i[284684]=1572,i[284686]=1583,i[287244]=1546,i[287246]=1467,i[289804]=1466,i[289806]=1451,i[315472]=819,i[318032]=807,i[318034]=824,i[325756]=1096,i[325836]=974,i[325838]=946,i[328316]=1115,i[328318]=1119,i[328394]=976,i[328396]=959,i[328398]=978,i[328422]=1121,i[330952]=977,i[330954]=947,i[330956]=982,i[330982]=1132,i[330984]=1168,i[333514]=962,i[336070]=994,i[336072]=948,i[338632]=972,i[343750]=993,i[346310]=1057,i[346312]=1002,i[346410]=1492,i[346412]=1462,i[348872]=1014,i[348970]=1453,i[348972]=1446,i[351474]=1361,i[351516]=1552,i[351518]=1546,i[353974]=1409,i[353984]=1259,i[354034]=1368,i[354036]=1351,i[354078]=1561,i[356534]=1460,i[356536]=1418,i[356544]=1290,i[356546]=1254,i[361652]=1486,i[361654]=1421,i[364214]=1445):(i[266839]=948,i[266840]=898,i[268118]=952,i[268119]=886,i[268120]=894,i[269398]=876,i[269399]=879,i[283404]=1620,i[284684]=1572,i[284685]=1585,i[327035]=1089,i[327036]=1080,i[328316]=1116,i[347591]=1007,i[348871]=1046,i[348872]=1012)}var Vo=[-3.7,0,3.7],X1=[0,-1,1,-2],Z1=[-2,-1,0,1];function UA(i,t,e,n){let s=t*3;function r(a,l,A,c,h,u){let f=c-i[a],d=h-i[a+2],g=i[l]-i[a],p=i[l+2]-i[a+2],m=i[A]-i[a],x=i[A+2]-i[a+2],y=g*x-p*m;if(Math.abs(y)<1e-8)return;let C=(f*x-d*m)/y,_=(g*d-p*f)/y;if(C>=-1e-6&&_>=-1e-6&&C+_<=1.000001){if(u&&n){let E=i[l+1]-i[a+1],I=i[A+1]-i[a+1];u.slopeX=(E*x-I*p)/y,u.slopeZ=(I*g-E*m)/y;let M=a/3*2,B=l/3*2,v=A/3*2;u.x=5*((1-C-_)*n[M]+C*n[B]+_*n[v]),u.metres=5*((1-C-_)*n[M+1]+C*n[B+1]+_*n[v+1])}return i[a+1]+C*(i[l+1]-i[a+1])+_*(i[A+1]-i[a+1])}}let o=t===Vo.length?X1:Z1;return(a,l,A,c)=>{let h=(a-e)/2;for(let u=0;u<o.length;u++){let f=h+o[u];if(!(f<0||(f+1)*s>=i.length))for(let d=0;d<t-1;d++){let g=f*s+3*d,p=g+s,m=r(g,p,p+3,l,A,c)??r(g,p+3,g+3,l,A,c);if(m!==void 0)return m}}}}import{railProximity as j1}from"./summit.js";function Qf(i,t,e,n,s,r,o,a){let l=Vo.length*3,A=o>0?l-3:0,c=r>0?-2:2,h=2*Math.round(t/2)-c*2,u,f,d,g,p=1/0;for(let m=0;m<10;m++){let x=h+m*c,y=Math.max(0,Math.floor(x/160));d!==y&&(d=y,g=i.get(y)?.road.geometry.attributes.position.array);let C=(x-(y*160||-32))*(l/2)+A;if(!g||C<0||C>=g.length)continue;let _=g[C]-e.x,E=g[C+2]-e.z,I=(_*n+E*s)/r,M=o*(_*s-E*n)-.29-a*I;if(I>=1&&u<1){let B=f+(M-f)*(1-u)/(I-u);return Math.min(p,B)}I>0&&I<1&&(p=Math.min(p,M/I)),u=I,f=M}return p}function PA(i,t,e,n,s,r,o){let a=j1(t,r),l=.06+.3*a,A=Qf(i,t,e,n,s,r,1,l),c=Qf(i,t,e,n,s,r,-1,l),h=Math.abs(r)*(.22+.24*a),u=Math.max(-c,Math.min(A,o));return Math.max(Math.min(-h,o),Math.min(Math.max(h,o),u))}var xd=0,Ch=1,Cd=2;var Ys=1,yd=2,jr=3,Tn=0,$e=1,oe=2,Ws=0,$r=1,yh=2,_h=3,Eh=4,to=5;var qs=100,_d=101,Ed=102,Md=103,Il=104,vd=200,_a=201,Bd=202,Sd=203,Ea=204,Ma=205,wd=206,bd=207,Td=208,Rd=209,Dd=210,Qd=211,Fd=212,Ld=213,Nd=214,Oc=0,Gc=1,kc=2,Nr=3,zc=4,Hc=5,Vc=6,Kc=7,va=0,Ud=1,Pd=2,xi=0,Mh=1,vh=2,Bh=3,Sh=4,wh=5,bh=6,Th=7;var Rh=300,Ci=301,ps=302,Ba=303,Sa=304,ze=1e3,ti=1001,Yc=1002,Te=1003,eo=1004;var Dh=1005;var ue=1006,Od=1007;var Ne=1008;var ee=1009,Qh=1010,Fh=1011,Vi=1012,xl=1013,si=1014,Je=1015,tn=1016,Cl=1017,yl=1018,Js=1020,no=35902,io=35899,Lh=1021,Xs=1022,en=1023,di=1026,yi=1027,Ve=1028,_l=1029,cn=1030,El=1031;var Ml=1033,gs=33776,Ki=33777,wa=33778,Yi=33779,so=35840,vl=35841,ms=35842,Zs=35843,ro=36196,js=37492,$s=37496,oo=37488,ao=37489,tr=37490,co=37491,Wi=37808,Bl=37809,Sl=37810,wl=37811,Is=37812,bl=37813,Tl=37814,Rl=37815,Dl=37816,Ql=37817,Fl=37818,Ll=37819,Nl=37820,Ul=37821,xs=36492,Pl=36494,lo=36495,Ao=36283,ho=36284,er=36285,uo=36286;var ea=2300,Wc=2301,Uc=2302,Ah=2303,hh=2400,uh=2401,fh=2402;var Gd=3200,Nh=3201;var fo=0,kd=1,Hn="",Ie="srgb",Us="srgb-linear",Ur="linear",Me="srgb";var Pc=7680;var zd=519,Hd=512,Vd=513,Kd=514,Uh=515,Yd=516,Wd=517,Ph=518,Oh=519,Gh=35044,We=35048;var kh="300 es",Pn=2e3,Pr=2001;function $1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tx.Float16Array=Float16Array);function ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Or("canvas");return i.style.display="block",i}var Ff={},Gr=null;function na(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function Jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Jd(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Jd(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function On(...i){let t=i.join(" ");t in Ff||(Ff[t]=!0,jt(...i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zd={[Oc]:Oc,[kc]:Vc,[zc]:zc,[Nr]:Hc,[Gc]:Gc,[Vc]:kc,[Kc]:Kc,[Hc]:Nr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lf=1234567,Zo=Math.PI/180,kr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function zh(i,t){return(i%t+t)%t}function nx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ix(i,t,e){return i!==t?(e-i)/(t-i):0}function jo(i,t,e){return(1-e)*i+e*t}function sx(i,t,e,n){return jo(i,t,1-Math.exp(-e*n))}function rx(i,t=1){return t-Math.abs(zh(i,t*2)-t)}function ox(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ax(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lx(i,t){return i+Math.random()*(t-i)}function Ax(i){return i*(.5-Math.random())}function hx(i){i!==void 0&&(Lf=i);let t=Lf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ux(i){return i*Zo}function fx(i){return i*kr}function dx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function px(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ba(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),A=r((t+n)/2),c=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*h,l*u,a*A);break;case"YZY":i.set(l*u,a*c,l*h,a*A);break;case"ZXZ":i.set(l*h,l*u,a*c,a*A);break;case"XZX":i.set(a*c,l*d,l*f,a*A);break;case"YXY":i.set(l*f,a*c,l*d,a*A);break;case"ZYZ":i.set(l*d,l*f,a*c,a*A);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nn={DEG2RAD:Zo,RAD2DEG:kr,generateUUID:Cs,clamp:de,euclideanModulo:zh,mapLinear:nx,inverseLerp:ix,lerp:jo,damp:sx,pingpong:rx,smoothstep:ox,smootherstep:ax,randInt:cx,randFloat:lx,randFloatSpread:Ax,seededRandom:hx,degToRad:ux,radToDeg:fx,isPowerOfTwo:dx,ceilPowerOfTwo:px,floorPowerOfTwo:ba,setQuaternionFromProperEuler:gx,normalize:Vh,denormalize:Hh},Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],A=n[s+1],c=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],d=r[o+2],g=r[o+3];if(h!==g||l!==u||A!==f||c!==d){let p=l*u+A*f+c*d+h*g;p<0&&(u=-u,f=-f,d=-d,g=-g,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),y=Math.sin(x);m=Math.sin(m*x)/y,a=Math.sin(a*x)/y,l=l*m+u*a,A=A*m+f*a,c=c*m+d*a,h=h*m+g*a}else{l=l*m+u*a,A=A*m+f*a,c=c*m+d*a,h=h*m+g*a;let x=1/Math.sqrt(l*l+A*A+c*c+h*h);l*=x,A*=x,c*=x,h*=x}}t[e]=l,t[e+1]=A,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],A=n[s+2],c=n[s+3],h=r[o],u=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+c*h+l*f-A*u,t[e+1]=l*d+c*u+A*h-a*f,t[e+2]=A*d+c*f+a*u-l*h,t[e+3]=c*d-a*h-l*u-A*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,A=a(n/2),c=a(s/2),h=a(r/2),u=l(n/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*c*h+A*f*d,this._y=A*f*h-u*c*d,this._z=A*c*d+u*f*h,this._w=A*c*h-u*f*d;break;case"YXZ":this._x=u*c*h+A*f*d,this._y=A*f*h-u*c*d,this._z=A*c*d-u*f*h,this._w=A*c*h+u*f*d;break;case"ZXY":this._x=u*c*h-A*f*d,this._y=A*f*h+u*c*d,this._z=A*c*d+u*f*h,this._w=A*c*h-u*f*d;break;case"ZYX":this._x=u*c*h-A*f*d,this._y=A*f*h+u*c*d,this._z=A*c*d-u*f*h,this._w=A*c*h+u*f*d;break;case"YZX":this._x=u*c*h+A*f*d,this._y=A*f*h+u*c*d,this._z=A*c*d-u*f*h,this._w=A*c*h-u*f*d;break;case"XZY":this._x=u*c*h-A*f*d,this._y=A*f*h-u*c*d,this._z=A*c*d+u*f*h,this._w=A*c*h+u*f*d;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],A=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-A)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+A)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-A)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+A)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,A=e._z,c=e._w;return this._x=n*c+o*a+s*A-r*l,this._y=s*c+o*l+r*a-n*A,this._z=r*c+o*A+n*l-s*a,this._w=o*c-n*a-s*l-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let A=Math.acos(a),c=Math.sin(A);l=Math.sin(l*A)/c,e=Math.sin(e*A)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,A=2*(o*s-a*n),c=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*A+o*h-a*c,this.y=n+l*c+a*A-r*h,this.z=s+l*h+r*c-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return OA.copy(this).projectOnVector(t),this.sub(OA)}reflect(t){return this.sub(OA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},OA=new L,Nf=new ve,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A)}set(t,e,n,s,r,o,a,l,A){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],A=n[1],c=n[4],h=n[7],u=n[2],f=n[5],d=n[8],g=s[0],p=s[3],m=s[6],x=s[1],y=s[4],C=s[7],_=s[2],E=s[5],I=s[8];return r[0]=o*g+a*x+l*_,r[3]=o*p+a*y+l*E,r[6]=o*m+a*C+l*I,r[1]=A*g+c*x+h*_,r[4]=A*p+c*y+h*E,r[7]=A*m+c*C+h*I,r[2]=u*g+f*x+d*_,r[5]=u*p+f*y+d*E,r[8]=u*m+f*C+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8];return e*o*c-e*a*A-n*r*c+n*a*l+s*r*A-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=c*o-a*A,u=a*l-c*r,f=A*r-o*l,d=e*h+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=h*g,t[1]=(s*A-c*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(c*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*l-A*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),A=Math.sin(r);return this.set(n*l,n*A,-n*(l*o+A*a)+o+t,-s*A,s*l,-s*(-A*o+l*a)+a+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(GA.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(GA.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(GA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},GA=new se,Uf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mx(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:Uf,fromXYZ:Pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Uf,fromXYZ:Pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var me=mx();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=Or("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ix=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kA(s[o].image)):r.push(kA(s[o]))}else r=kA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var xx=0,zA=new L,Ye=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=ue,o=Ne,a=en,l=ee,A=i.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Cs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zA).x}get height(){return this.source.getSize(zA).y}get depth(){return this.source.getSize(zA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Rh;Ye.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,A=l[0],c=l[4],h=l[8],u=l[1],f=l[5],d=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(d+p)<.1&&Math.abs(A+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(A+1)/2,C=(f+1)/2,_=(m+1)/2,E=(c+u)/4,I=(h+g)/4,M=(d+p)/4;return y>C&&y>_?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=I/n):C>_?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=E/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=I/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-d)*(p-d)+(h-g)*(h-g)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(p-d)/x,this.y=(h-g)/x,this.z=(u-c)/x,this.w=Math.acos((A+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,A,c,h,u,f,d,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A,c,h,u,f,d,g,p)}set(t,e,n,s,r,o,a,l,A,c,h,u,f,d,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=A,m[6]=c,m[10]=h,m[14]=u,m[3]=f,m[7]=d,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),A=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*c,f=o*h,d=a*c,g=a*h;e[0]=l*c,e[4]=-l*h,e[8]=A,e[1]=f+d*A,e[5]=u-g*A,e[9]=-a*l,e[2]=g-u*A,e[6]=d+f*A,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,f=l*h,d=A*c,g=A*h;e[0]=u+g*a,e[4]=d*a-f,e[8]=o*A,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-d,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,f=l*h,d=A*c,g=A*h;e[0]=u-g*a,e[4]=-o*h,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*c,e[9]=g-u*a,e[2]=-o*A,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,f=o*h,d=a*c,g=a*h;e[0]=l*c,e[4]=d*A-f,e[8]=u*A+g,e[1]=l*h,e[5]=g*A+u,e[9]=f*A-d,e[2]=-A,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*A,d=a*l,g=a*A;e[0]=l*c,e[4]=g-u*h,e[8]=d*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-A*c,e[6]=f*h+d,e[10]=u-g*h}else if(t.order==="XZY"){let u=o*l,f=o*A,d=a*l,g=a*A;e[0]=l*c,e[4]=-h,e[8]=A*c,e[1]=u*h+g,e[5]=o*c,e[9]=f*h-d,e[2]=d*h-f,e[6]=a*c,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cx,t,yx)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),rs.crossVectors(n,Dn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),rs.crossVectors(n,Dn)),rs.normalize(),lc.crossVectors(Dn,rs),s[0]=rs.x,s[4]=lc.x,s[8]=Dn.x,s[1]=rs.y,s[5]=lc.y,s[9]=Dn.y,s[2]=rs.z,s[6]=lc.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],A=n[12],c=n[1],h=n[5],u=n[9],f=n[13],d=n[2],g=n[6],p=n[10],m=n[14],x=n[3],y=n[7],C=n[11],_=n[15],E=s[0],I=s[4],M=s[8],B=s[12],v=s[1],w=s[5],T=s[9],b=s[13],Q=s[2],N=s[6],U=s[10],D=s[14],O=s[3],G=s[7],z=s[11],q=s[15];return r[0]=o*E+a*v+l*Q+A*O,r[4]=o*I+a*w+l*N+A*G,r[8]=o*M+a*T+l*U+A*z,r[12]=o*B+a*b+l*D+A*q,r[1]=c*E+h*v+u*Q+f*O,r[5]=c*I+h*w+u*N+f*G,r[9]=c*M+h*T+u*U+f*z,r[13]=c*B+h*b+u*D+f*q,r[2]=d*E+g*v+p*Q+m*O,r[6]=d*I+g*w+p*N+m*G,r[10]=d*M+g*T+p*U+m*z,r[14]=d*B+g*b+p*D+m*q,r[3]=x*E+y*v+C*Q+_*O,r[7]=x*I+y*w+C*N+_*G,r[11]=x*M+y*T+C*U+_*z,r[15]=x*B+y*b+C*D+_*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],A=t[13],c=t[2],h=t[6],u=t[10],f=t[14],d=t[3],g=t[7],p=t[11],m=t[15],x=l*f-A*u,y=a*f-A*h,C=a*u-l*h,_=o*f-A*c,E=o*u-l*c,I=o*h-a*c;return e*(g*x-p*y+m*C)-n*(d*x-p*_+m*E)+s*(d*y-g*_+m*I)-r*(d*C-g*E+p*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],A=t[6],c=t[10];return e*(o*c-a*A)-n*(r*c-a*l)+s*(r*A-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=t[9],u=t[10],f=t[11],d=t[12],g=t[13],p=t[14],m=t[15],x=e*a-n*o,y=e*l-s*o,C=e*A-r*o,_=n*l-s*a,E=n*A-r*a,I=s*A-r*l,M=c*g-h*d,B=c*p-u*d,v=c*m-f*d,w=h*p-u*g,T=h*m-f*g,b=u*m-f*p,Q=x*b-y*T+C*w+_*v-E*B+I*M;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/Q;return t[0]=(a*b-l*T+A*w)*N,t[1]=(s*T-n*b-r*w)*N,t[2]=(g*I-p*E+m*_)*N,t[3]=(u*E-h*I-f*_)*N,t[4]=(l*v-o*b-A*B)*N,t[5]=(e*b-s*v+r*B)*N,t[6]=(p*C-d*I-m*y)*N,t[7]=(c*I-u*C+f*y)*N,t[8]=(o*T-a*v+A*M)*N,t[9]=(n*v-e*T-r*M)*N,t[10]=(d*E-g*C+m*x)*N,t[11]=(h*C-c*E-f*x)*N,t[12]=(a*B-o*w-l*M)*N,t[13]=(e*w-n*B+s*M)*N,t[14]=(g*y-d*_-p*x)*N,t[15]=(c*_-h*y+u*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,A=r*o,c=r*a;return this.set(A*o+n,A*a-s*l,A*l+s*a,0,A*a+s*l,c*a+n,c*l-s*o,0,A*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,A=r+r,c=o+o,h=a+a,u=r*A,f=r*c,d=r*h,g=o*c,p=o*h,m=a*h,x=l*A,y=l*c,C=l*h,_=n.x,E=n.y,I=n.z;return s[0]=(1-(g+m))*_,s[1]=(f+C)*_,s[2]=(d-y)*_,s[3]=0,s[4]=(f-C)*E,s[5]=(1-(u+m))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(d+y)*I,s[9]=(p-x)*I,s[10]=(1-(u+g))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let A=1/o,c=1/a,h=1/l;return Jn.elements[0]*=A,Jn.elements[1]*=A,Jn.elements[2]*=A,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Pn,l=!1){let A=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(l)d=r/(o-r),g=o*r/(o-r);else if(a===Pn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=h,A[9]=f,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=g,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn,l=!1){let A=this.elements,c=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,g;if(l)d=1/(o-r),g=o/(o-r);else if(a===Pn)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Pr)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=0,A[12]=u,A[1]=0,A[5]=h,A[9]=0,A[13]=f,A[2]=0,A[6]=0,A[10]=d,A[14]=g,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new L,Jn=new re,Cx=new L(0,0,0),yx=new L(1,1,1),rs=new L,lc=new L,Dn=new L,Of=new re,Gf=new ve,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],A=s[5],c=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,A),this._z=0);break;case"YXZ":this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_x=0,kf=new L,yr=new ve,Di=new re,Ac=new L,Ko=new L,Ex=new L,Mx=new ve,zf=new L(1,0,0),Hf=new L(0,1,0),Vf=new L(0,0,1),Kf={type:"added"},vx={type:"removed"},_r={type:"childadded",child:null},HA={type:"childremoved",child:null},VA=!0,KA=!0,hn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new An,n=new ve,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new se}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=VA,this.matrixWorldAutoUpdate=KA,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ac.copy(t):Ac.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ko,Ac,this.up):Di.lookAt(Ac,Ko,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Di),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),_r.child=t,this.dispatchEvent(_r),_r.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vx),HA.child=t,this.dispatchEvent(HA),HA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,Ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let A=0,c=l.length;A<c;A++){let h=l[A];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,A=this.material.length;l<A;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),A=o(t.textures),c=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),A.length>0&&(n.textures=A),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let A in a){let c=a[A];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),VA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),VA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),KA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),KA=t}};hn.DEFAULT_UP=new L(0,1,0);var Gn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(A,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,d=.005;A.inputState.pinching&&u>f+d?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&u<=f-d&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function YA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=zh(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=YA(o,r,t+1/3),this.g=YA(o,r,t),this.b=YA(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return me.workingToColorSpace(mn.copy(this),t),Math.round(de(mn.r*255,0,255))*65536+Math.round(de(mn.g*255,0,255))*256+Math.round(de(mn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,A,c=(a+o)/2;if(a===o)l=0,A=0;else{let h=o-a;switch(A=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=A,t.l=c,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Ie){me.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Ds),Xn.s===0&&(Xn.h=Ds.h),Ds.s===0&&(Ds.h=Xn.h);let n=jo(Xn.h,Ds.h,e),s=jo(Xn.s,Ds.s,e),r=jo(Xn.l,Ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new vt;vt.NAMES=jd;var sa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new L,Qi=new L,WA=new L,Fi=new L,Er=new L,Mr=new L,Yf=new L,qA=new L,JA=new L,XA=new L,ZA=new De,jA=new De,$A=new De,ra=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Qi.subVectors(n,e),WA.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(Qi),l=Zn.dot(WA),A=Qi.dot(Qi),c=Qi.dot(WA),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(A*l-a*c)*u,d=(o*c-a*l)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ZA.setScalar(0),jA.setScalar(0),$A.setScalar(0),ZA.fromBufferAttribute(t,e),jA.fromBufferAttribute(t,n),$A.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ZA,r.x),o.addScaledVector(jA,r.y),o.addScaledVector($A,r.z),o}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Qi.subVectors(t,e),Zn.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Zn.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Mr.subVectors(r,n),qA.subVectors(t,n);let l=Er.dot(qA),A=Mr.dot(qA);if(l<=0&&A<=0)return e.copy(n);JA.subVectors(t,s);let c=Er.dot(JA),h=Mr.dot(JA);if(c>=0&&h<=c)return e.copy(s);let u=l*h-c*A;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Er,o);XA.subVectors(t,r);let f=Er.dot(XA),d=Mr.dot(XA);if(d>=0&&f<=d)return e.copy(r);let g=f*A-l*d;if(g<=0&&A>=0&&d<=0)return a=A/(A-d),e.copy(n).addScaledVector(Mr,a);let p=c*d-f*h;if(p<=0&&h-c>=0&&f-d>=0)return Yf.subVectors(r,s),a=(h-c)/(h-c+(f-d)),e.copy(s).addScaledVector(Yf,a);let m=1/(p+g+u);return o=g*m,a=u*m,e.copy(n).addScaledVector(Er,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hc.copy(n.boundingBox)),hc.applyMatrix4(t.matrixWorld),this.union(hc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yo),uc.subVectors(this.max,Yo),vr.subVectors(t.a,Yo),Br.subVectors(t.b,Yo),Sr.subVectors(t.c,Yo),!th(Sx,vr,Br,Sr,uc)))return!1;os.subVectors(Br,vr),as.subVectors(Sr,Br),Qs.subVectors(vr,Sr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Qs.z,Qs.y,os.z,0,-os.x,as.z,0,-as.x,Qs.z,0,-Qs.x,-os.y,os.x,0,-as.y,as.x,0,-Qs.y,Qs.x,0];return th(e,vr,Br,Sr,uc)?(fc.crossVectors(os,as),e=[fc.x,fc.y,fc.z],th(e,vr,Br,Sr,uc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new L,new L,new L,new L,new L,new L,new L,new L],jn=new L,hc=new gi,vr=new L,Br=new L,Sr=new L,os=new L,as=new L,Qs=new L,Yo=new L,uc=new L,fc=new L,Fs=new L,Sx=[1,0,0,0,1,0,0,0,1];function th(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),A=e.dot(Fs),c=n.dot(Fs);if(Math.max(-Math.max(l,A,c),Math.min(l,A,c))>a)return!1}return!0}var Xe=new L,dc=new Tt,wx=0,Yt=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?Ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dc.fromBufferAttribute(this,e),dc.applyMatrix3(t),this.setXY(e,dc.x,dc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vh(t,this.array)}};var ls=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xt=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},bx=new gi,Wo=new L,eh=new L,ei=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(eh)),this.expandByPoint(Wo.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tx=0,Un=new re,nh=new hn,wr=new L,Qn=new gi,qo=new gi,ui=new L,pc=new L,gc=new L,Ft=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($1(t)?Kr:ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(pc.addVectors(this.boundingBox.min,Qn.min),gc.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pc),this.boundingBox.expandByPoint(gc)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(pc.addVectors(Qn.min,qo.min),gc.addVectors(Qn.max,qo.max),Qn.expandByPoint(pc),Qn.expandByPoint(gc)):(Qn.expandByPoint(qo.min),Qn.expandByPoint(qo.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let A=0,c=a.count;A<c;A++)ui.fromBufferAttribute(a,A),l&&(wr.fromBufferAttribute(t,A),ui.add(wr)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],A=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new L,l[B]=new L;let c=new L,h=new L,u=new L,f=new Tt,d=new Tt,g=new Tt,p=new L,m=new L;function x(B,v,w){A[B]=A[v]=A[w]=1,c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,B),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[B].add(p),a[v].add(p),a[w].add(p),l[B].add(m),l[v].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,v=y.length;B<v;++B){let w=y[B],T=w.start,b=w.count;for(let Q=T,N=Math.min(t.count,T+b);Q<N;Q+=3)x(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let C=new L,_=new L,E=new L,I=new L;function M(B){E.fromBufferAttribute(s,B),I.copy(E);let v=a[B];C.copy(v),C.sub(E.multiplyScalar(E.dot(v))).normalize(),C.lengthSq()===0&&(Math.abs(I.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(I,C).normalize()),_.crossVectors(I,v);let T=_.dot(l[B])<0?-1:1;o.setXYZW(B,C.x,C.y,C.z,T)}for(let B=0,v=n.count;B<v;++B)A[B]&&M(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,A=new L,c=new L,h=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),A.fromBufferAttribute(n,p),a.add(c),l.add(c),A.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,A.x,A.y,A.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,l){let A=a.array,c=a.itemSize,h=a.normalized,u=new A.constructor(l.length*c),f=0,d=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*c;for(let m=0;m<c;m++)u[d++]=A[f++]}return new Yt(u,c,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],A=t(l,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let l=[],A=r[a];for(let c=0,h=A.length;c<h;c++){let u=A[c],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let A in l)l[A]!==void 0&&(t[A]=l[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let A=n[l];t.data.attributes[l]=A.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let A=this.morphAttributes[l],c=[];for(let h=0,u=A.length;h<u;h++){let f=A[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let c=s[A];this.setAttribute(A,c.clone(e))}let r=t.morphAttributes;for(let A in r){let c=[],h=r[A];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,c=o.length;A<c;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new L,Fn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ol(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vh(t,this.data.array)}},ih=new L,Rx=new L,Dx=new se,$n=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ih.subVectors(n,e).cross(Rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dx.getNormalMatrix(t),s=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qx=0,ni=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=$r,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ma,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new L,sh=new L,mc=new L,Ic=new L,Yr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sh.copy(t).add(e).multiplyScalar(.5),mc.copy(e).sub(t).normalize(),Ic.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mc),a=Ic.dot(this.direction),l=-Ic.dot(mc),A=Ic.lengthSq(),c=Math.abs(1-o*o),h,u,f,d;if(c>0)if(h=o*l-a,u=o*a-l,d=r*c,h>=0)if(u>=-d)if(u<=d){let g=1/c;h*=g,u*=g,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+A}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+A;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+A;else u<=-d?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+A):u<=d?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+A):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+A);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sh).addScaledVector(mc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,A=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return A>=0?(n=(t.min.x-u.x)*A,s=(t.max.x-u.x)*A):(n=(t.max.x-u.x)*A,s=(t.min.x-u.x)*A),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,A=a.y,c=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,d=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,y=n.z-o.z,C=Math.abs(l),_=Math.abs(A),E=Math.abs(c),I,M,B,v,w,T,b,Q,N,U,D,O;if(C>=_&&C>=E?(B=l,T=h,N=d,O=m,l>=0?(I=A,M=c,v=u,w=f,b=g,Q=p,U=x,D=y):(I=c,M=A,v=f,w=u,b=p,Q=g,U=y,D=x)):_>=E?(B=A,T=u,N=g,O=x,A>=0?(I=c,M=l,v=f,w=h,b=p,Q=d,U=y,D=m):(I=l,M=c,v=h,w=f,b=d,Q=p,U=m,D=y)):(B=c,T=f,N=p,O=y,c>=0?(I=l,M=A,v=h,w=u,b=d,Q=g,U=m,D=x):(I=A,M=l,v=u,w=h,b=g,Q=d,U=x,D=m)),B===0)return null;let G=I/B,z=M/B,q=1/B,Z=v-G*T,ct=w-z*T,H=b-G*N,k=Q-z*N,X=U-G*O,j=D-z*O,K=X*k-j*H,nt=Z*j-ct*X,It=H*ct-k*Z;if(s){if(K<0||nt<0||It<0)return null}else if((K<0||nt<0||It<0)&&(K>0||nt>0||It>0))return null;let ot=K+nt+It;if(ot===0)return null;let Bt=q*(K*T+nt*N+It*O);return(ot>0?Bt<0:Bt>0)?null:this.at(Bt/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new re,Ls=new Yr,xc=new ei,Jf=new L,Cc=new L,yc=new L,_c=new L,Xf=new L,Zf=new L,jf=new L,Ec=new Tt,Mc=new Tt,vc=new Tt,rh=new De,Bc=new De,$f=new L,Sc=new L,Xt=class extends hn{constructor(t=new Ft,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Bc.setScalar(0);for(let A=0,c=o.length;A<c;A++){let h=l[A];h!==0&&(rh.fromBufferAttribute(o[A],e),a?Bc.addScaledVector(rh,h):Bc.addScaledVector(rh.sub(n),h))}n.add(Bc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(xc.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(xc,Jf)===null||Ls.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(qf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,A=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=u.length;d<g;d++){let p=u[d],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let C=x,_=y;C<_;C+=3){let E=a.getX(C),I=a.getX(C+1),M=a.getX(C+2);s=wc(this,m,t,n,A,c,h,E,I,M),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=d,m=g;p<m;p+=3){let x=a.getX(p),y=a.getX(p+1),C=a.getX(p+2);s=wc(this,o,t,n,A,c,h,x,y,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=u.length;d<g;d++){let p=u[d],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let C=x,_=y;C<_;C+=3){let E=C,I=C+1,M=C+2;s=wc(this,m,t,n,A,c,h,E,I,M),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=d,m=g;p<m;p+=3){let x=p,y=p+1,C=p+2;s=wc(this,o,t,n,A,c,h,x,y,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Fx(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Tn,a),l===null)return null;Sc.copy(a),Sc.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(Sc);return A<e.near||A>e.far?null:{distance:A,point:Sc.clone(),object:i}}function wc(i,t,e,n,s,r,o,a,l,A){i.getVertexAttribute("position",a,Cc),i.getVertexAttribute("position",l,yc),i.getVertexAttribute("position",A,_c);let c=Fx(i,t,e,n,Cc,yc,_c,$f);if(c){let h=new L;ra.getBarycoord($f,Cc,yc,_c,h),s&&(i.getVertexAttribute("uv",a,Ec),i.getVertexAttribute("uv",l,Mc),i.getVertexAttribute("uv",A,vc),c.uv=new Tt().addScaledVector(Ec,h.x).addScaledVector(Mc,h.y).addScaledVector(vc,h.z)),r&&(i.getVertexAttribute("uv1",a,Ec),i.getVertexAttribute("uv1",l,Mc),i.getVertexAttribute("uv1",A,vc),c.uv1=new Tt().addScaledVector(Ec,h.x).addScaledVector(Mc,h.y).addScaledVector(vc,h.z)),o&&(i.getVertexAttribute("normal",a,Xf),i.getVertexAttribute("normal",l,Zf),i.getVertexAttribute("normal",A,jf),c.normal=new L().addScaledVector(Xf,h.x).addScaledVector(Zf,h.y).addScaledVector(jf,h.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:A,normal:new L,materialIndex:0};ra.getNormal(Cc,yc,_c,u.normal),c.face=u,c.barycoord=h}return c}var Qe=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,A=Te,c=Te,h,u){super(null,o,a,l,A,c,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends Yt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new re,td=new re,bc=[],ed=new gi,Lx=new re,Jo=new Xt,Xo=new ei,Gi=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),ed.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Xo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),td.multiplyMatrices(n,br),Jo.matrixWorld=td,Jo.raycast(t,bc);for(let o=0,a=bc.length;o<a;o++){let l=bc[o];l.instanceId=r,l.object=this,e.push(l)}bc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(s*this.count),s,this.count,Ve,Je));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new ei,Nx=new Tt(.5,.5),Tc=new L,mi=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],A=r[3],c=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],p=r[10],m=r[11],x=r[12],y=r[13],C=r[14],_=r[15];if(s[0].setComponents(A-o,f-c,m-d,_-x).normalize(),s[1].setComponents(A+o,f+c,m+d,_+x).normalize(),s[2].setComponents(A+a,f+h,m+g,_+y).normalize(),s[3].setComponents(A-a,f-h,m-g,_-y).normalize(),n)s[4].setComponents(l,u,p,C).normalize(),s[5].setComponents(A-l,f-u,m-p,_-C).normalize();else if(s[4].setComponents(A-l,f-u,m-p,_-C).normalize(),e===Pn)s[5].setComponents(A+l,f+u,m+p,_+C).normalize();else if(e===Pr)s[5].setComponents(l,u,p,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Nx.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tc.x=s.normal.x>0?t.max.x:t.min.x,Tc.y=s.normal.y>0?t.max.y:t.min.y,Tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new re,Xc=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},id=new re,dh=new Yr,Rc=new ei,Dc=new L,oa=class extends hn{constructor(t=new Ft,e=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,t.ray.intersectsSphere(Rc)===!1)return;id.copy(s).invert(),dh.copy(t.ray).applyMatrix4(id);let a=r/s.getMaxScaleOnAxis(),l=a*a,A=n.index,h=n.attributes.position;if(A!==null){let u=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let d=u,g=f;d<g;d++){let p=A.getX(d);Dc.fromBufferAttribute(h,p),sd(Dc,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let d=u,g=f;d<g;d++)Dc.fromBufferAttribute(h,d),sd(Dc,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sd(i,t,e,n,s,r,o){let a=dh.distanceSqToPoint(i);if(a<e){let l=new L;dh.closestPointToPoint(i,l),l.applyMatrix4(n);let A=s.ray.origin.distanceTo(l);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Te,this.minFilter=Te,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this}},As=class extends Ye{constructor(t=[],e,n,s,r,o,a,l,A,c,h,u){super(null,o,a,l,A,c,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ca=class extends As{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ti,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qr=class extends As{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ci),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},la=class extends Ye{constructor(t=[],e=Ci,n,s,r,o,a,l,A,c){super(t,e,n,s,r,o,a,l,A,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},un=class extends Ye{constructor(t,e,n,s,r,o,a,l,A){super(t,e,n,s,r,o,a,l,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Ye{constructor(t,e,n=si,s,r,o,a=Te,l=Te,A,c=di,h=1){if(c!==di&&c!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,l,c,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Aa=class extends ki{constructor(t,e=si,n=Ci,s,r,o=Te,a=Te,l,A=di){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,A),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends Ft{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],A=[],c=[],h=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(A,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2));function d(g,p,m,x,y,C,_,E,I,M,B){let v=C/I,w=_/M,T=C/2,b=_/2,Q=E/2,N=I+1,U=M+1,D=0,O=0,G=new L;for(let z=0;z<U;z++){let q=z*w-b;for(let Z=0;Z<N;Z++){let ct=Z*v-T;G[g]=ct*x,G[p]=q*y,G[m]=Q,A.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[m]=E>0?1:-1,c.push(G.x,G.y,G.z),h.push(Z/I),h.push(1-z/M),D+=1}}for(let z=0;z<M;z++)for(let q=0;q<I;q++){let Z=u+q+N*z,ct=u+q+N*(z+1),H=u+(q+1)+N*(z+1),k=u+(q+1)+N*z;l.push(Z,ct,k),l.push(ct,H,k),O+=6}a.addGroup(f,O,B),f+=O,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class i extends Ft{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],A=new L,c=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=n+h/e*s;A.x=t*Math.cos(f),A.y=t*Math.sin(f),o.push(A.x,A.y,A.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends Ft{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let A=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],u=[],f=[],d=0,g=[],p=n/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function x(){let C=new L,_=new L,E=0,I=(e-t)/n;for(let M=0;M<=r;M++){let B=[],v=M/r,w=v*(e-t)+t;for(let T=0;T<=s;T++){let b=T/s,Q=b*l+a,N=Math.sin(Q),U=Math.cos(Q);_.x=w*N,_.y=-v*n+p,_.z=w*U,h.push(_.x,_.y,_.z),C.set(N,I,U).normalize(),u.push(C.x,C.y,C.z),f.push(b,1-v),B.push(d++)}g.push(B)}for(let M=0;M<s;M++)for(let B=0;B<r;B++){let v=g[B][M],w=g[B+1][M],T=g[B+1][M+1],b=g[B][M+1];(t>0||B!==0)&&(c.push(v,w,b),E+=3),(e>0||B!==r-1)&&(c.push(w,T,b),E+=3)}A.addGroup(m,E,0),m+=E}function y(C){let _=d,E=new Tt,I=new L,M=0,B=C===!0?t:e,v=C===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,p*v,0),u.push(0,v,0),f.push(.5,.5),d++;let w=d;for(let T=0;T<=s;T++){let Q=T/s*l+a,N=Math.cos(Q),U=Math.sin(Q);I.x=B*U,I.y=p*v,I.z=B*N,h.push(I.x,I.y,I.z),u.push(0,v,0),E.x=N*.5+.5,E.y=U*.5*v+.5,f.push(E.x,E.y),d++}for(let T=0;T<s;T++){let b=_+T,Q=w+T;C===!0?c.push(Q,Q+1,b):c.push(Q+1,Q,b),M+=3}A.addGroup(m,M,C===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,A;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],u=n[s+1]-c,f=(o-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new re;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new L)}r[0]=new L,o[0]=new L;let A=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=A&&(A=c,n.set(1,0,0)),h<=A&&(A=h,n.set(0,1,0)),u<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=A-this.aY;l=u*c-f*h+this.aX,A=u*h+f*c+this.aY}return n.set(l,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends fa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,A){s(o,a,A*(a-r),A*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,A,c,h){let u=(o-r)/A-(a-r)/(A+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;u*=c,f*=c,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rd=new L,od=new L,oh=new Kh,ah=new Kh,ch=new Kh,zn=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let A,c;this.closed||a>0?A=s[(a-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),A=od);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(A.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(c),f);g<1e-4&&(g=1),d<1e-4&&(d=g),p<1e-4&&(p=g),oh.initNonuniformCatmullRom(A.x,h.x,u.x,c.x,d,g,p),ah.initNonuniformCatmullRom(A.y,h.y,u.y,c.y,d,g,p),ch.initNonuniformCatmullRom(A.z,h.z,u.z,c.z,d,g,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(A.x,h.x,u.x,c.x,this.tension),ah.initCatmullRom(A.y,h.y,u.y,c.y,this.tension),ch.initCatmullRom(A.z,h.z,u.z,c.z,this.tension));return n.set(oh.calc(l),ah.calc(l),ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ad(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ux(i,t){let e=1-i;return e*e*t}function Px(i,t){return 2*(1-i)*i*t}function Ox(i,t){return i*i*t}function $o(i,t,e,n){return Ux(i,t)+Px(i,e)+Ox(i,n)}function Gx(i,t){let e=1-i;return e*e*e*t}function kx(i,t){let e=1-i;return 3*e*e*i*t}function zx(i,t){return 3*(1-i)*i*i*t}function Hx(i,t){return i*i*i*t}function ta(i,t,e,n,s){return Gx(i,t)+kx(i,e)+zx(i,n)+Hx(i,s)}var jc=class extends kn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends kn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends kn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends kn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y),$o(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],A=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ad(a,l.x,A.x,c.x,h.x),ad(a,l.y,A.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Vx=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:zn,CubicBezierCurve:jc,CubicBezierCurve3:$c,EllipseCurve:fa,LineCurve:tl,LineCurve3:el,QuadraticBezierCurve:nl,QuadraticBezierCurve3:da,SplineCurve:il});var Gs=class i extends Ft{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],A=[],c=1/e,h=new L,u=new Tt,f=new L,d=new L,g=new L,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,d.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(d)}for(let x=0;x<=e;x++){let y=n+x*c*s,C=Math.sin(y),_=Math.cos(y);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*C,h.y=t[E].y,h.z=t[E].x*_,o.push(h.x,h.y,h.z),u.x=x/e,u.y=E/(t.length-1),a.push(u.x,u.y);let I=l[3*E+0]*C,M=l[3*E+1],B=l[3*E+0]*_;A.push(I,M,B)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let C=y+x*t.length,_=C,E=C+t.length,I=C+t.length+1,M=C+1;r.push(_,E,M),r.push(I,M,E)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class i extends Ft{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),A=a+1,c=l+1,h=t/a,u=e/l,f=[],d=[],g=[],p=[];for(let m=0;m<c;m++){let x=m*u-o;for(let y=0;y<A;y++){let C=y*h-r;d.push(C,-x,0),g.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let y=x+A*m,C=x+A*(m+1),_=x+1+A*(m+1),E=x+1+A*m;f.push(y,C,E),f.push(C,_,E)}this.setIndex(f),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ii=class i extends Ft{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],A=[],c=[],h=t,u=(e-t)/s,f=new L,d=new Tt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),A.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,c.push(d.x,d.y)}h+=u}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let x=m+p,y=x,C=x+n+1,_=x+n+2,E=x+1;a.push(y,C,E),a.push(C,_,E)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(A,3)),this.setAttribute("uv",new xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class i extends Ft{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),A=0,c=[],h=new L,u=new L,f=[],d=[],g=[],p=[];for(let m=0;m<=n;m++){let x=[],y=m/n,C=o+y*a,_=t*Math.cos(C),E=Math.sqrt(t*t-_*_),I=0;m===0&&o===0?I=.5/e:m===n&&l===Math.PI&&(I=-.5/e);for(let M=0;M<=e;M++){let B=M/e,v=s+B*r;h.x=-E*Math.cos(v),h.y=_,h.z=E*Math.sin(v),d.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(B+I,1-y),x.push(A++)}c.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let y=c[m][x+1],C=c[m][x],_=c[m+1][x],E=c[m+1][x+1];(m!==0||o>0)&&f.push(y,C,E),(m!==n-1||l<Math.PI)&&f.push(C,_,E)}this.setIndex(f),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hs=class i extends Ft{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],A=[],c=[],h=[],u=new L,f=new L,d=new L;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),A.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),h.push(m/s),h.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let m=(s+1)*g+p-1,x=(s+1)*(g-1)+p-1,y=(s+1)*(g-1)+p,C=(s+1)*g+p;l.push(m,x,C),l.push(x,y,C)}this.setIndex(l),this.setAttribute("position",new xt(A,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ii=class i extends Ft{constructor(t=new da(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,A=new Tt,c=new L,h=[],u=[],f=[],d=[];g(),this.setIndex(d),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function g(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),m()}function p(y){c=t.getPointAt(y/e,c);let C=o.normals[y],_=o.binormals[y];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,M=Math.sin(I),B=-Math.cos(I);l.x=B*C.x+M*_.x,l.y=B*C.y+M*_.y,l.z=B*C.z+M*_.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let C=1;C<=s;C++){let _=(s+1)*(y-1)+(C-1),E=(s+1)*y+(C-1),I=(s+1)*y+C,M=(s+1)*(y-1)+C;d.push(_,E,M),d.push(E,I,M)}}function x(){for(let y=0;y<=e;y++)for(let C=0;C<=s;C++)A.x=y/e,A.y=C/s,f.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Vx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var $d={clone:nr,merge:Cn},Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=Wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ks=class extends Jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Be=class extends ni{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new vt(16777215),this.specular=new vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var we=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xr=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=t,a=2*e-n;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=t,l=2*n-e;break;case fh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let A=(n-e)*.5,c=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),g=d*d,p=g*d,m=-u*p+2*u*g-u*d,x=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*d+1,y=(-1-f)*p+(1.5+f)*g+.5*d,C=f*p-f*g;for(let _=0;_!==a;++_)r[_]=m*o[c+_]+x*o[A+_]+y*o[l+_]+C*o[h+_];return r}},al=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=(n-e)/(s-e),h=1-c;for(let u=0;u!==a;++u)r[u]=o[A+u]*h+o[l+u]*c;return r}},cl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let d=(n-e)/(s-e),g=1-d;for(let p=0;p!==a;++p)r[p]=o[A+p]*g+o[l+p]*d;return r}let u=a*2,f=t-1;for(let d=0;d!==a;++d){let g=o[A+d],p=o[l+d],m=f*u+d*2,x=h[m],y=h[m+1],C=t*u+d*2,_=c[C],E=c[C+1],I=Jx(n,e,x,_,s);r[d]=tp(I,g,y,E,p)}return r}};function tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=tp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qc(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case Uc:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Uc;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qc(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qc(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ex(s))for(let a=0,l=s.length;a!==l;++a){let A=s[a];if(isNaN(A)){te("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,A=t[a],c=t[a+1];if(A!==c&&(a!==1||A!==t[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let d=0;d!==n;++d){let g=e[h+d];if(g!==e[u+d]||g!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,A=0;A!==n;++A)e[l+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Wc;var fs=class extends Ln{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ea;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Al.prototype.ValueTypeName="color";var hl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),A=t*a;for(let c=A+a;A!==c;A+=4)ve.slerpFlat(r,0,o,A-a,o,A,l);return r}},pa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Ln{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ea;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="vector";var Lr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(hd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return A.push(c,h),this},this.removeHandler=function(c){let h=A.indexOf(c);return h!==-1&&A.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=A.length;h<u;h+=2){let f=A[h],d=A[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new dl,zi=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},ph=class extends Error{constructor(t,e){super(t),this.response=e}},zs=class extends zi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Lr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ui[t]!==void 0){Ui[t].push({onLoad:e,onProgress:n,onError:s});return}Ui[t]=[],Ui[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let c=Ui[t],h=A.body.getReader(),u=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),f=u?parseInt(u):0,d=f!==0,g=0,p=new ReadableStream({start(m){x();function x(){h.read().then(({done:y,value:C})=>{if(y)m.close();else{g+=C.byteLength;let _=new ProgressEvent("progress",{lengthComputable:d,loaded:g,total:f});for(let E=0,I=c.length;E<I;E++){let M=c[E];M.onProgress&&M.onProgress(_)}m.enqueue(C),x()}},y=>{m.error(y)})}}});return new Response(p)}else throw new ph(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(l){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return A.json();default:if(a==="")return A.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return A.arrayBuffer().then(d=>f.decode(d))}}}).then(A=>{Lr.add(`file:${t}`,A);let c=Ui[t];delete Ui[t];for(let h=0,u=c.length;h<u;h++){let f=c[h];f.onLoad&&f.onLoad(A)}}).catch(A=>{let c=Ui[t];if(c===void 0)throw this.manager.itemError(t),A;delete Ui[t];for(let h=0,u=c.length;h<u;h++){let f=c[h];f.onError&&f.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,pl=class extends zi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Lr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Rr.get(o);h===void 0&&(h=[],Rr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Or("img");function l(){c(),e&&e(this);let h=Rr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function A(h){c(),s&&s(h),Lr.remove(`image:${t}`);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onError&&d.onError(h)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Lr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Hs=class extends zi{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,o=new pl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ga=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ma=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lh=new re,ud=new L,fd=new L,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ee,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fc=new L,Lc=new ve,fi=new L,Hi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fc,Lc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Lc,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fc,Lc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Lc,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new L,dd=new Tt,pd=new Tt,En=class extends Hi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/A,s*=o.width/l,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ia=class extends Hi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends gl{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ks=class extends Os{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Dr=-90,Qr=1,Zr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Dr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new En(Dr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new En(Dr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new En(Dr,Qr,t,e);a.layers=this.layers,this.add(a);let l=new En(Dr,Qr,t,e);l.layers=this.layers,this.add(l);let A=new En(Dr,Qr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let A of e)this.remove(A);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,A,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ml=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",Xx=new RegExp("["+Wh+"]","g"),qh="[^"+Wh+"]",Zx="[^"+Wh.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",qh),$x=/(WCOD+)?/.source.replace("WCOD",Zx),tC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),eC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),nC=new RegExp("^"+jx+$x+tC+eC+"$"),iC=["material","materials","bones","map"],Nc=["__proto__","constructor","prototype"],mh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(t){let e=nC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);iC.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nc.includes(n)||Nc.includes(e.objectIndex)||Nc.includes(s)||Nc.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;te("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=mh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var gd=new re,Ca=class{constructor(t,e,n=0,s=1/0){this.ray=new Yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return Ih(t,this,n,e),n.sort(md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ih(t[s],this,n,e);return n.sort(md),n}};function md(i,t){return i.distance-t.distance}function Ih(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ih(r[o],t,e,!0)}}var xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Id=new Tt,ya=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Id.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Id).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Jh(i,t,e,n){let s=sC(n);switch(e){case Lh:return i*t;case Ve:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case cn:return i*t*2/s.components*s.byteLength;case El:return i*t*2/s.components*s.byteLength;case Xs:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case gs:case Ki:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Yi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case Zs:return Math.max(i,16)*Math.max(t,8)/4;case so:case ms:return Math.max(i,8)*Math.max(t,8)/2;case ro:case js:case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case tr:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Is:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xs:case Pl:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case er:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sC(i){switch(i){case ee:case Qh:return{byteLength:1,components:1};case Vi:case Fh:case tn:return{byteLength:2,components:1};case Cl:case yl:return{byteLength:2,components:4};case si:case xl:case Je:return{byteLength:4,components:1};case no:case io:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lC(i){let t=new WeakMap;function e(l,A){let c=l.array,h=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(A,f),i.bufferData(A,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,A,c){let h=A.array,u=A.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let g=u[f],p=u[d];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++f,u[f]=p)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let p=u[d];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(l,A){return l.start-A.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let A=t.get(l);A&&(i.deleteBuffer(A.buffer),t.delete(l))}function a(l,A){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,A));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,A),c.version=l.version}}return{get:r,remove:o,update:a}}var AC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hC=`#ifdef USE_ALPHAHASH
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
#endif`,uC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gC=`#ifdef USE_AOMAP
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
#endif`,mC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IC=`#ifdef USE_BATCHING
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
#endif`,xC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_C=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EC=`#ifdef USE_IRIDESCENCE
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
#endif`,MC=`#ifdef USE_BUMPMAP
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
#endif`,vC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,TC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,QC=`#define PI 3.141592653589793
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
} // validated`,FC=`vec3 transformedNormal = objectNormal;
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
#endif`,LC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OC="gl_FragColor = linearToOutputTexel( gl_FragColor );",GC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kC=`#ifdef USE_ENVMAP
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
#endif`,zC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,HC=`#ifdef USE_ENVMAP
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
#endif`,VC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KC=`#ifdef USE_ENVMAP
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
#endif`,YC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XC=`#ifdef USE_GRADIENTMAP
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
}`,ZC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$C=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ANISOTROPY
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
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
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
#endif`,ay=`uniform sampler2D dfgLUT;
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
}`,cy=`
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xy=`#if defined( USE_POINTS_UV )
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
#endif`,Cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,My=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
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
#endif`,Qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qy=`float getShadowMask() {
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
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,Zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,N_=`#define TOON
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
}`,U_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:AC,alphahash_pars_fragment:hC,alphamap_fragment:uC,alphamap_pars_fragment:fC,alphatest_fragment:dC,alphatest_pars_fragment:pC,aomap_fragment:gC,aomap_pars_fragment:mC,batching_pars_vertex:IC,batching_vertex:xC,begin_vertex:CC,beginnormal_vertex:yC,bsdfs:_C,iridescence_fragment:EC,bumpmap_pars_fragment:MC,clipping_planes_fragment:vC,clipping_planes_pars_fragment:BC,clipping_planes_pars_vertex:SC,clipping_planes_vertex:wC,color_fragment:bC,color_pars_fragment:TC,color_pars_vertex:RC,color_vertex:DC,common:QC,defaultnormal_vertex:FC,displacementmap_pars_vertex:LC,displacementmap_vertex:NC,emissivemap_fragment:UC,emissivemap_pars_fragment:PC,colorspace_fragment:OC,colorspace_pars_fragment:GC,envmap_fragment:kC,envmap_common_pars_fragment:zC,envmap_pars_fragment:HC,envmap_pars_vertex:VC,envmap_physical_pars_fragment:ey,envmap_vertex:KC,fog_vertex:YC,fog_pars_vertex:WC,fog_fragment:qC,fog_pars_fragment:JC,gradientmap_pars_fragment:XC,lightmap_pars_fragment:ZC,lights_lambert_fragment:jC,lights_lambert_pars_fragment:$C,lights_pars_begin:ty,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:oy,lights_physical_pars_fragment:ay,lights_fragment_begin:cy,lights_fragment_maps:ly,lights_fragment_end:Ay,lightprobes_pars_fragment:hy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:py,map_fragment:gy,map_pars_fragment:my,map_particle_fragment:Iy,map_particle_pars_fragment:xy,metalnessmap_fragment:Cy,metalnessmap_pars_fragment:yy,morphinstance_vertex:_y,morphcolor_vertex:Ey,morphnormal_vertex:My,morphtarget_pars_vertex:vy,morphtarget_vertex:By,normal_fragment_begin:Sy,normal_fragment_maps:wy,normal_pars_fragment:by,normal_pars_vertex:Ty,normal_vertex:Ry,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:Qy,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Ny,opaque_fragment:Uy,packing:Py,premultiplied_alpha_fragment:Oy,project_vertex:Gy,dithering_fragment:ky,dithering_pars_fragment:zy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Yy,shadowmap_vertex:Wy,shadowmask_pars_fragment:qy,skinbase_vertex:Jy,skinning_pars_vertex:Xy,skinning_vertex:Zy,skinnormal_vertex:jy,specularmap_fragment:$y,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:c_,background_vert:l_,background_frag:A_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:g_,distance_vert:m_,distance_frag:I_,equirect_vert:x_,equirect_frag:C_,linedashed_vert:y_,linedashed_frag:__,meshbasic_vert:E_,meshbasic_frag:M_,meshlambert_vert:v_,meshlambert_frag:B_,meshmatcap_vert:S_,meshmatcap_frag:w_,meshnormal_vert:b_,meshnormal_frag:T_,meshphong_vert:R_,meshphong_frag:D_,meshphysical_vert:Q_,meshphysical_frag:F_,meshtoon_vert:L_,meshtoon_frag:N_,points_vert:U_,points_frag:P_,shadow_vert:O_,shadow_frag:G_,sprite_vert:k_,sprite_frag:z_},Da=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ws});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Ne&&(e.minFilter=ue),new Zr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Xt(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,t,e){return new Da(i,{minFilter:Ne,generateMipmaps:t,type:tn,colorSpace:Us,depthBuffer:e})}function go(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:$e,blending:Ws,depthTest:!1,depthWrite:!1})}function np(i){return go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(i){return go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H_=256,sp=256,V_=512,jh=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ba(6/r),16),H_),a=Math.min(2*o,sp),l=2/a,A=2/o,c=Math.max(Math.sqrt(Math.max(r*r-A*A/3-l*l/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hl(o,!1,!1),n.texture.minFilter=ue);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=K_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ba(s),sp),V_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function K_(){return go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ei={basic:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Cn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Cn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Cn([Rt.points,Rt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Cn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Cn([Rt.common,Rt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Cn([Rt.sprite,Rt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Cn([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Cn([Rt.lights,Rt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Ei.physical={uniforms:Cn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Gl={r:0,b:0,g:0},Y_=new re,Mp=new se;Mp.set(-1,0,0,0,1,0,0,0,1);function W_(i,t,e,n,s,r){let o=new vt(0),a=s===!0?0:1,l,A,c=null,h=0,u=null,f=new WeakMap,d=null;function g(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let I=E.mapping;(I===Ci||I===ps||I===Ba||I===Sa)&&_.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(_):E=t.get(E)}return E}function p(_){let E=_.background,I=f.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},f.set(_,I));let M=_.backgroundBlurriness;if(I.texture!==E||I.version!==E.pmremVersion||I.blurriness!==M){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;d===null&&(d=new jh(i)),I.renderTarget=d.fromTexture(E,M,I.renderTarget),I.texture!==E&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),E.addEventListener("dispose",I.onTextureDispose),I.texture=E),I.version=E.pmremVersion,I.blurriness=M}return I.renderTarget.texture}function m(_){let E=!1,I=g(_);I===null?y(o,a):I&&I.isColor&&(y(I,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,E){let I=g(E);I&&I.isCubeTexture?(A===void 0&&(A=new Xt(new Mn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:nr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(M,B,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(E.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(Mp),A.material.toneMapped=me.getTransfer(I.colorSpace)!==Me,(c!==I||h!==I.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,c=I,h=I.version,u=i.toneMapping),A.layers.enableAll(),_.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Xt(new fn(2,2),new Fe({name:"BackgroundMaterial",uniforms:nr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=me.getTransfer(I.colorSpace)!==Me,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(c!==I||h!==I.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=I,h=I.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function y(_,E){_.getRGB(Gl,Yh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,E,r)}function C(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),a=E,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,y(o,a)},render:m,addToRenderList:x,dispose:C}}function q_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(w,T,b,Q,N){let U=!1,D=h(w,Q,b,T);r!==D&&(r=D,A(r.object)),U=f(w,Q,b,N),U&&d(w,Q,b,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,C(w,T,b,Q),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function A(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function h(w,T,b,Q){let N=Q.wireframe===!0,U=n[T.id];U===void 0&&(U={},n[T.id]=U);let D=w.isInstancedMesh===!0?w.id:0,O=U[D];O===void 0&&(O={},U[D]=O);let G=O[b.id];G===void 0&&(G={},O[b.id]=G);let z=G[N];return z===void 0&&(z=u(l()),G[N]=z),z}function u(w){let T=[],b=[],Q=[];for(let N=0;N<e;N++)T[N]=0,b[N]=0,Q[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:b,attributeDivisors:Q,object:w,attributes:{},index:null}}function f(w,T,b,Q){let N=r.attributes,U=T.attributes,D=0,O=b.getAttributes();for(let G in O)if(O[G].location>=0){let q=N[G],Z=U[G];if(Z===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==Q}function d(w,T,b,Q){let N={},U=T.attributes,D=0,O=b.getAttributes();for(let G in O)if(O[G].location>=0){let q=U[G];q===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(q=w.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),N[G]=Z,D++}r.attributes=N,r.attributesNum=D,r.index=Q}function g(){let w=r.newAttributes;for(let T=0,b=w.length;T<b;T++)w[T]=0}function p(w){m(w,0)}function m(w,T){let b=r.newAttributes,Q=r.enabledAttributes,N=r.attributeDivisors;b[w]=1,Q[w]===0&&(i.enableVertexAttribArray(w),Q[w]=1),N[w]!==T&&(i.vertexAttribDivisor(w,T),N[w]=T)}function x(){let w=r.newAttributes,T=r.enabledAttributes;for(let b=0,Q=T.length;b<Q;b++)T[b]!==w[b]&&(i.disableVertexAttribArray(b),T[b]=0)}function y(w,T,b,Q,N,U,D){D===!0?i.vertexAttribIPointer(w,T,b,N,U):i.vertexAttribPointer(w,T,b,Q,N,U)}function C(w,T,b,Q){g();let N=Q.attributes,U=b.getAttributes(),D=T.defaultAttributeValues;for(let O in U){let G=U[O];if(G.location>=0){let z=N[O];if(z===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let q=z.normalized,Z=z.itemSize,ct=t.get(z);if(ct===void 0)continue;let H=ct.buffer,k=ct.type,X=ct.bytesPerElement,j=k===i.INT||k===i.UNSIGNED_INT||z.gpuType===xl;if(z.isInterleavedBufferAttribute){let K=z.data,nt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,It=z.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot,K.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ot=0;ot<G.locationSize;ot++)y(G.location+ot,Z/G.locationSize,k,q,nt*X,(It+Z/G.locationSize*ot)*X,j)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)m(G.location+K,z.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<G.locationSize;K++)p(G.location+K);i.bindBuffer(i.ARRAY_BUFFER,H);for(let K=0;K<G.locationSize;K++)y(G.location+K,Z/G.locationSize,k,q,Z*X,Z/G.locationSize*K*X,j)}}else if(D!==void 0){let q=D[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(G.location,q);break;case 3:i.vertexAttrib3fv(G.location,q);break;case 4:i.vertexAttrib4fv(G.location,q);break;default:i.vertexAttrib1fv(G.location,q)}}}}x()}function _(){B();for(let w in n){let T=n[w];for(let b in T){let Q=T[b];for(let N in Q){let U=Q[N];for(let D in U)c(U[D].object),delete U[D];delete Q[N]}}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let T=n[w.id];for(let b in T){let Q=T[b];for(let N in Q){let U=Q[N];for(let D in U)c(U[D].object),delete U[D];delete Q[N]}}delete n[w.id]}function I(w){for(let T in n){let b=n[T];for(let Q in b){let N=b[Q];if(N[w.id]===void 0)continue;let U=N[w.id];for(let D in U)c(U[D].object),delete U[D];delete N[w.id]}}}function M(w){for(let T in n){let b=n[T],Q=w.isInstancedMesh===!0?w.id:0,N=b[Q];if(N!==void 0){for(let U in N){let D=N[U];for(let O in D)c(D[O].object),delete D[O];delete N[U]}delete b[Q],Object.keys(b).length===0&&delete n[T]}}}function B(){v(),o=!0,r!==s&&(r=s,A(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:v,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function J_(i,t,e){let n;function s(l){n=l}function r(l,A){i.drawArrays(n,l,A),e.update(A,n,1)}function o(l,A,c){c!==0&&(i.drawArraysInstanced(n,l,A,c),e.update(A,n,c))}function a(l,A,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,A,0,c);let u=0;for(let f=0;f<c;f++)u+=A[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function X_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==en&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let M=I===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ee&&I!==Je&&!M&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",c=l(A);c!==A&&(jt("WebGLRenderer:",A,"not supported, using",c,"instead."),A=c);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:C,maxSamples:_,samples:E}}function Z_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){let d=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||d===null||d.length===0||r&&!p)r?c(null):A();else{let x=r?0:n,y=x*4,C=m.clippingState||null;l.value=C,C=c(d,u,y,f);for(let _=0;_!==y;++_)C[_]=e[_];m.clippingState=C,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function A(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(h,u,f,d){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,d!==!0||p===null){let m=f+g*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,C=f;y!==g;++y,C+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(p,C),p[C+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var rp=256,j_=3,$_=20,vp=256,Bp=16,tE=3,eE=new L,nE=new vt,Vl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=eE}=r,l=this._renderer;this._setSize(o);let A=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(nE));let p=new Zr(n,s,c);return p.position.copy(a),p.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=g,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rp,ba(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===ps?this._setSize(t.image.length===0?rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),n=Math.log2(t)-j_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iE(),this._integrationMaterial=sE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-tE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function iE(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function sE(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function rE(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function oE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ba||f===Sa)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let g=new Da(d.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",A),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Ba||f===Sa,g=f===Ci||f===ps;if(d||g){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Vl(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return d&&x&&x.height>0||g&&x&&l(x)?(n===null&&(n=new Vl(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function a(u,f){return f===Ba?u.mapping=Ci:f===Sa&&(u.mapping=ps),u}function l(u){let f=0,d=6;for(let g=0;g<d;g++)u[g]!==void 0&&f++;return f===d}function A(u){let f=u.target;f.removeEventListener("dispose",A);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function aE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function cE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function A(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function c(d){let g=d.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function h(d){let g=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let x=g!==null?g.count:p.count-1,y=p.count>=65535?Kr:ls,C=new y(Math.ceil(x/3)*6,1),_=C.array;if(g!==null){let I=g.array;m=g.version;for(let M=0,B=0;M<x;M+=3){let v=I[M+0],w=I[M+1],T=I[M+2];_[B++]=v,_[B++]=w,_[B++]=w,_[B++]=T,_[B++]=T,_[B++]=v}}else{m=p.version;for(let I=0,M=0;I<x;I+=3){let B=I+0,v=I+1,w=I+2;_[M++]=B,_[M++]=v,_[M++]=v,_[M++]=w,_[M++]=w,_[M++]=B}}C.version=m;let E=r.get(d);E&&t.remove(E),r.set(d,C)}function u(d){let g=r.get(d);if(g){let p=d.index;p!==null&&g.version<p.version&&h(d)}else h(d);return r.get(d)}function f(){for(let d in s){let g=s[d].deref();g!==void 0&&l(g)}}return{get:A,update:c,getWireframeAttribute:u,dispose:f}}function lE(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function A(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*o,f),e.update(u,n,f))}function c(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let g=0;for(let p=0;p<f;p++)g+=u[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=A,this.renderMultiDraw=c}function AE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hE(i,t,e){let n=new WeakMap,s=new De;function r(o,a,l){let A=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let B=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),d===!0&&(y=2),g===!0&&(y=3);let C=a.attributes.position.count*y,_=1;C>t.maxTextureSize&&(_=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let E=new Float32Array(C*_*4*h),I=new ia(E,C,_,h);I.type=Je,I.needsUpdate=!0;let M=y*4;for(let v=0;v<h;v++){let w=p[v],T=m[v],b=x[v],Q=C*_*4*v;for(let N=0;N<w.count;N++){let U=N*M;f===!0&&(s.fromBufferAttribute(w,N),E[Q+U+0]=s.x,E[Q+U+1]=s.y,E[Q+U+2]=s.z,E[Q+U+3]=0),d===!0&&(s.fromBufferAttribute(T,N),E[Q+U+4]=s.x,E[Q+U+5]=s.y,E[Q+U+6]=s.z,E[Q+U+7]=0),g===!0&&(s.fromBufferAttribute(b,N),E[Q+U+8]=s.x,E[Q+U+9]=s.y,E[Q+U+10]=s.z,E[Q+U+11]=b.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Tt(C,_)},n.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<A.length;g++)f+=A[g];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",A)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function uE(i,t,e,n,s){let r=new WeakMap;function o(A){let c=s.render.frame,h=A.geometry,u=t.get(A,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",l)===!1&&A.addEventListener("dispose",l),r.get(A)!==c&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,c))),A.isSkinnedMesh){let f=A.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function l(A){let c=A.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var fE={[Mh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function dE(i,t,e,n,s,r){let o=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,A=null,c=new Ft;c.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(c,h),f=new Ia(-1,1,1,-1,0,1),d=null,g=null,p=!1,m,x=null,y=[],C=!1,_=performance.now();this.setSize=function(E,I){o.setSize(E,I),a!==null&&a.setSize(E,I),l!==null&&l.setSize(E,I);for(let M=0;M<y.length;M++){let B=y[M];B.setSize&&B.setSize(E,I)}},this.setEffects=function(E){y=E,C=y.length>0&&y[0].isRenderPass===!0;let I=o.width,M=o.height;y.length>0&&a===null&&(a=new ln(I,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(I,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&y.some(v=>v.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&A===null&&(A=new ki(I,M),r===!0&&(A.format=yi,A.type=Js)),o.dispose(),o.depthTexture=B?A:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let v=0;v<y.length;v++){let w=y[v];w.setSize&&w.setSize(I,M),B&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(A)}},this.begin=function(E,I){if(p||E.toneMapping===xi&&y.length===0)return!1;if(x=I,I!==null){let M=I.width,B=I.height;(o.width!==M||o.height!==B)&&this.setSize(M,B)}return C===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=xi,!0},this.hasRenderPass=function(){return C},this.end=function(E){E.toneMapping=m,p=!0;let I=performance.now(),M=(I-_)/1e3;_=I;let B=o,v=a;for(let w=0;w<y.length;w++){let T=y[w];T.enabled!==!1&&(T.render(E,v,B,M),T.needsSwap!==!1&&(B=v,v=v===a?l:a))}if(d!==E.outputColorSpace||g!==E.toneMapping){d=E.outputColorSpace,g=E.toneMapping,h.defines={},me.getTransfer(d)===Me&&(h.defines.SRGB_TRANSFER="");let w=fE[g];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(x),E.render(u,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A!==null&&A.dispose(),c.dispose(),h.dispose()}}var Sp=new Ye,wp=new ki(1,1),bp=new Aa(1),Tp=new ia,Rp=new zr,Dp=new la,op=[],ap=[],cp=new Float32Array(16),lp=new Float32Array(9),Ap=new Float32Array(4);function mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function mE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function IE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function xE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Ap.set(n),i.uniformMatrix2fv(this.addr,!1,Ap),rn(e,n)}}function CE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),rn(e,n)}}function yE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),rn(e,n)}}function _E(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function EE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function ME(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function vE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function BE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function SE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function wE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function bE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=Oh,i.needsUpdate=!0),i}function TE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(wp):r=Sp,e.setTexture2D(t||r,s)}function RE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rp,s)}function DE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(bp):r=Dp,e.setTextureCube(t||r,s)}function QE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tp,s)}function FE(i){switch(i){case 5126:return pE;case 35664:return gE;case 35665:return mE;case 35666:return IE;case 35674:return xE;case 35675:return CE;case 35676:return yE;case 5124:case 35670:return _E;case 35667:case 35671:return EE;case 35668:case 35672:return ME;case 35669:case 35673:return vE;case 5125:return BE;case 36294:return SE;case 36295:return wE;case 36296:return bE;case 35678:case 36198:case 36298:case 36306:case 35682:return TE;case 35679:case 36299:case 36307:return RE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return QE}}function LE(i,t){i.uniform1fv(this.addr,t)}function NE(i,t){let e=mo(t,this.size,2);i.uniform2fv(this.addr,e)}function UE(i,t){let e=mo(t,this.size,3);i.uniform3fv(this.addr,e)}function PE(i,t){let e=mo(t,this.size,4);i.uniform4fv(this.addr,e)}function OE(i,t){let e=mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function GE(i,t){let e=mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kE(i,t){let e=mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zE(i,t){i.uniform1iv(this.addr,t)}function HE(i,t){i.uniform2iv(this.addr,t)}function VE(i,t){i.uniform3iv(this.addr,t)}function KE(i,t){i.uniform4iv(this.addr,t)}function YE(i,t){i.uniform1uiv(this.addr,t)}function WE(i,t){i.uniform2uiv(this.addr,t)}function qE(i,t){i.uniform3uiv(this.addr,t)}function JE(i,t){i.uniform4uiv(this.addr,t)}function XE(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wl(wp):o=Sp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ZE(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rp,r[o])}function jE(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wl(bp):o=Dp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $E(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tp,r[o])}function tM(i){switch(i){case 5126:return LE;case 35664:return NE;case 35665:return UE;case 35666:return PE;case 35674:return OE;case 35675:return GE;case 35676:return kE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return VE;case 35669:case 35673:return KE;case 5125:return YE;case 36294:return WE;case 36295:return qE;case 36296:return JE;case 35678:case 36198:case 36298:case 36306:case 35682:return XE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return jE;case 36289:case 36303:case 36311:case 36292:return $E}}var $h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=FE(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tM(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function hp(i,t){i.seq.push(t),i.map[t.id]=t}function eM(i,t,e){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),o=Xh.lastIndex,a=r[1],l=r[2]==="]",A=r[3];if(l&&(a=a|0),A===void 0||A==="["&&o+2===s){hp(e,A===void 0?new $h(a,i,t):new tu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new eu(a),hp(e,h)),e=h}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);eM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nM=37297,iM=0;function sM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fp=new se;function rM(i){me._getMatrix(fp,me.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sM(i.getShaderSource(t),a)}else return r}function oM(i,t){let e=rM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aM={[Mh]:"Linear",[vh]:"Reinhard",[Bh]:"Cineon",[Sh]:"ACESFilmic",[bh]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function cM(i,t){let e=aM[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new L;function lM(){me.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function hM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ra(i){return i!==""}function pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fM=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(fM,dM)}function dM(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(i){return i.replace(pM,gM)}function gM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mM={[Ys]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function IM(i){return mM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xM={[ps]:"ENVMAP_MODE_REFRACTION"};function CM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yM={[va]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function _M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yM[i.combine]||"ENVMAP_BLENDING_NONE"}function EM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=IM(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=CM(e),h=_M(e),u=AM(e),f=hM(r),d=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(g=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==xi?cM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,oM("linearToOutputTexel",e.outputColorSpace),lM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=nu(o),o=pp(o,e),o=gp(o,e),a=nu(a),a=pp(a,e),a=gp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+g+o,y=m+p+a,C=up(s,s.VERTEX_SHADER,x),_=up(s,s.FRAGMENT_SHADER,y);s.attachShader(d,C),s.attachShader(d,_),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(v){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(d)||"",T=s.getShaderInfoLog(C)||"",b=s.getShaderInfoLog(_)||"",Q=w.trim(),N=T.trim(),U=b.trim(),D=!0,O=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,C,_);else{let G=dp(s,C,"vertex"),z=dp(s,_,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+Q+`
`+G+`
`+z)}else Q!==""?jt("WebGLProgram: Program Info Log:",Q):(N===""||U==="")&&(O=!1);O&&(v.diagnostics={runnable:D,programLog:Q,vertexShader:{log:N,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(C),s.deleteShader(_),I=new po(s,d),M=uM(s,d)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,nM)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iM++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=_,this}var MM=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=MM++,this.code=t,this.usedTimes=0}};function vM(i){return i===cn||i===tr||i===er}function BM(i,t,e,n,s,r){let o=new Hr,a=new iu,l=new Set,A=[],c=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(I){return l.add(I),I===0?"uv":`uv${I}`}function d(I,M,B,v,w,T){let b=v.fog,Q=w.geometry,N=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?v.environment:null,U=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,D=t.get(I.envMap||N,U),O=u[I.type],G=n.precision;I.precision!==null&&(G=n.getMaxPrecision(I.precision),G!==I.precision&&jt("WebGLProgram.getParameters:",I.precision,"not supported, using",G,"instead."));let z=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,q=z!==void 0?z.length:0,Z=0;Q.morphAttributes.position!==void 0&&(Z=1),Q.morphAttributes.normal!==void 0&&(Z=2),Q.morphAttributes.color!==void 0&&(Z=3);let ct,H,k,X;if(O){let wt=Ei[O];ct=wt.vertexShader,H=wt.fragmentShader}else{ct=I.vertexShader,H=I.fragmentShader;let wt=a.getVertexShaderStage(I),ce=a.getFragmentShaderStage(I);a.update(I,wt,ce),k=wt.id,X=ce.id}let j=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),nt=w.isInstancedMesh===!0,It=w.isBatchedMesh===!0,ot=!!I.map,Bt=!!I.matcap,St=!!D,_t=St&&D.isPMREMTexture===!0,Dt=!!I.aoMap,Ut=!!I.lightMap,qt=!!I.bumpMap&&I.wireframe===!1,Gt=!!I.normalMap,ge=!!I.displacementMap,he=!!I.emissiveMap,ye=!!I.metalnessMap,$t=!!I.roughnessMap,ae=I.anisotropy>0,V=I.clearcoat>0,xe=I.diffuseRoughness>0,Lt=I.dispersion>0,Kt=I.retroreflectivity>0,pt=I.iridescence>0,le=I.sheen>0,kt=I.transmission>0,Ht=ae&&!!I.anisotropyMap,F=V&&!!I.clearcoatMap,S=V&&!!I.clearcoatNormalMap,Y=V&&!!I.clearcoatRoughnessMap,at=xe&&!!I.diffuseRoughnessMap,it=pt&&!!I.iridescenceMap,mt=pt&&!!I.iridescenceThicknessMap,ht=le&&!!I.sheenColorMap,J=le&&!!I.sheenRoughnessMap,tt=!!I.specularMap,ut=!!I.specularColorMap,Ct=!!I.specularIntensityMap,P=kt&&!!I.transmissionMap,st=kt&&!!I.thicknessMap,lt=!!I.gradientMap,ft=!!I.alphaMap,yt=I.alphaTest>0,Et=!!I.alphaHash,Jt=!!I.extensions,dt=xi;I.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=i.toneMapping);let ie=_t?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,zt={shaderID:O,shaderType:I.type,shaderName:I.name,vertexShader:ct,fragmentShader:H,defines:I.defines,customVertexShaderID:k,customFragmentShaderID:X,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:G,batching:It,batchingColor:It&&w._colorsTexture!==null,instancing:nt,instancingColor:nt&&w.instanceColor!==null,instancingMorph:nt&&w.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ot,matcap:Bt,envMap:St,envMapMode:St&&D.mapping,envMapPMREM:_t,envMapMaxLod:_t?ie.length-1:null,envMapSize:_t?ie[0].width:null,aoMap:Dt,lightMap:Ut,bumpMap:qt,normalMap:Gt,displacementMap:ge,emissiveMap:he,normalMapObjectSpace:Gt&&I.normalMapType===kd,normalMapTangentSpace:Gt&&I.normalMapType===fo,packedNormalMap:Gt&&I.normalMapType===fo&&vM(I.normalMap.format),metalnessMap:ye,roughnessMap:$t,anisotropy:ae,anisotropyMap:Ht,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:xe,diffuseRoughnessMap:at,dispersion:Lt,retroreflection:Kt,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:mt,sheen:le,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:tt,specularColorMap:ut,specularIntensityMap:Ct,transmission:kt,transmissionMap:P,thicknessMap:st,gradientMap:lt,opaque:I.transparent===!1&&I.blending===$r&&I.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:Et,combine:I.combine,mapUv:ot&&f(I.map.channel),aoMapUv:Dt&&f(I.aoMap.channel),lightMapUv:Ut&&f(I.lightMap.channel),bumpMapUv:qt&&f(I.bumpMap.channel),normalMapUv:Gt&&f(I.normalMap.channel),displacementMapUv:ge&&f(I.displacementMap.channel),emissiveMapUv:he&&f(I.emissiveMap.channel),metalnessMapUv:ye&&f(I.metalnessMap.channel),roughnessMapUv:$t&&f(I.roughnessMap.channel),anisotropyMapUv:Ht&&f(I.anisotropyMap.channel),clearcoatMapUv:F&&f(I.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(I.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(I.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(I.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(I.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(I.sheenRoughnessMap.channel),specularMapUv:tt&&f(I.specularMap.channel),specularColorMapUv:ut&&f(I.specularColorMap.channel),specularIntensityMapUv:Ct&&f(I.specularIntensityMap.channel),transmissionMapUv:P&&f(I.transmissionMap.channel),thicknessMapUv:st&&f(I.thicknessMap.channel),alphaMapUv:ft&&f(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Gt||ae),vertexNormals:!!Q.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!Q.attributes.uv&&(ot||ft),fog:!!b,useFog:I.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||Q.attributes.normal===void 0&&Gt===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:ot&&I.map.isVideoTexture===!0&&me.getTransfer(I.map.colorSpace)===Me,decodeVideoTextureEmissive:he&&I.emissiveMap.isVideoTexture===!0&&me.getTransfer(I.emissiveMap.colorSpace)===Me,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===oe,flipSided:I.side===$e,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Jt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&I.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(I){let M=[];if(I.shaderID?M.push(I.shaderID):(M.push(I.customVertexShaderID),M.push(I.customFragmentShaderID)),I.defines!==void 0)for(let B in I.defines)M.push(B),M.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(p(M,I),m(M,I)),M.push(I.customProgramCacheKey),M.join()}function p(I,M){I.push(M.precision),I.push(M.outputColorSpace),I.push(M.envMapMode),I.push(M.envMapPMREM),I.push(M.envMapMaxLod),I.push(M.envMapSize),I.push(M.mapUv),I.push(M.alphaMapUv),I.push(M.lightMapUv),I.push(M.aoMapUv),I.push(M.bumpMapUv),I.push(M.normalMapUv),I.push(M.displacementMapUv),I.push(M.emissiveMapUv),I.push(M.metalnessMapUv),I.push(M.roughnessMapUv),I.push(M.anisotropyMapUv),I.push(M.clearcoatMapUv),I.push(M.clearcoatNormalMapUv),I.push(M.clearcoatRoughnessMapUv),I.push(M.diffuseRoughnessMapUv),I.push(M.iridescenceMapUv),I.push(M.iridescenceThicknessMapUv),I.push(M.sheenColorMapUv),I.push(M.sheenRoughnessMapUv),I.push(M.specularMapUv),I.push(M.specularColorMapUv),I.push(M.specularIntensityMapUv),I.push(M.transmissionMapUv),I.push(M.thicknessMapUv),I.push(M.combine),I.push(M.fogExp2),I.push(M.sizeAttenuation),I.push(M.morphTargetsCount),I.push(M.numSunLights),I.push(M.numDirLights),I.push(M.numPointLights),I.push(M.numSpotLights),I.push(M.numSpotLightMaps),I.push(M.numHemiLights),I.push(M.numRectAreaLights),I.push(M.numSunLightShadows),I.push(M.numDirLightShadows),I.push(M.numPointLightShadows),I.push(M.numSpotLightShadows),I.push(M.numSpotLightShadowsWithMaps),I.push(M.numLightProbeGrids),I.push(M.shadowMapType),I.push(M.toneMapping),I.push(M.numClippingPlanes),I.push(M.numClipIntersection),I.push(M.depthPacking)}function m(I,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function x(I){let M=u[I.type],B;if(M){let v=Ei[M];B=$d.clone(v.uniforms)}else B=I.uniforms;return B}function y(I,M){let B=c.get(M);return B!==void 0?++B.usedTimes:(B=new EM(i,M,I,s),A.push(B),c.set(M,B)),B}function C(I){if(--I.usedTimes===0){let M=A.indexOf(I);A[M]=A[A.length-1],A.pop(),c.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:C,releaseShaderCache:_,programs:A,dispose:E}}function SM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,d,g,p,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:p,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.materialVariant=o(u),x.groupOrder=g,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function l(u,f,d,g,p,m,x){x.reversedDepth===!0&&(p=-p);let y=a(u,f,d,g,p,m);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):e.push(y)}function A(u,f,d,g,p,m){let x=a(u,f,d,g,p,m);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function c(u,f){e.length>1&&e.sort(u||wM),n.length>1&&n.sort(f||xp),s.length>1&&s.sort(f||xp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:A,finish:h,sort:c}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cp,i.set(n,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new vt};break;case"SpotLight":e={position:new L,direction:new L,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function RM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var DM=0;function QM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function FM(i){let t=new TM,e=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new re,o=new re;function a(A){let c=0,h=0,u=0,f=0,d=0,g=0,p=0,m=0,x=0,y=0,C=0,_=0,E=0,I=0,M=0,B=0;A.sort(QM);for(let w=0,T=A.length;w<T;w++){let b=A[w],Q=b.color,N=b.intensity,U=b.distance,D=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===cn?D=b.shadow.map.texture:D=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)c+=Q.r*N,h+=Q.g*N,u+=Q.b*N;else if(b.isSunLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,z=e.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[d]=z,n.sunShadowMap[d]=D;let q=G.getViewportCount();for(let Z=0;Z<q;Z++)n.sunShadowMatrix[g+Z]=G.getMatrix(Z),n.sunShadowCascade[g+Z]=G._cascadeData[Z];g+=q,d++}n.sun[f]=O,f++}else if(b.isDirectionalLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,z=e.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=b.shadow.matrix,_++}n.directional[p]=O,p++}else if(b.isSpotLight){let O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(Q).multiplyScalar(N),O.distance=U,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,n.spot[x]=O;let G=b.shadow;if(b.map&&(n.spotLightMap[M]=b.map,M++,G.updateMatrices(b),b.castShadow&&B++),n.spotLightMatrix[x]=G.matrix,b.castShadow){let z=e.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=D,I++}x++}else if(b.isRectAreaLight){let O=t.get(b);O.color.copy(Q).multiplyScalar(N),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),n.rectArea[y]=O,y++}else if(b.isPointLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){let G=b.shadow,z=e.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=b.shadow.matrix,E++}n.point[m]=O,m++}else if(b.isHemisphereLight){let O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(N),O.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[C]=O,C++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;let v=n.hash;(v.sunLength!==f||v.directionalLength!==p||v.pointLength!==m||v.spotLength!==x||v.rectAreaLength!==y||v.hemiLength!==C||v.numSunShadows!==d||v.numDirectionalShadows!==_||v.numPointShadows!==E||v.numSpotShadows!==I||v.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=m,n.hemi.length=C,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+M-B,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=B,v.sunLength=f,v.directionalLength=p,v.pointLength=m,v.spotLength=x,v.rectAreaLength=y,v.hemiLength=C,v.numSunShadows=d,v.numDirectionalShadows=_,v.numPointShadows=E,v.numSpotShadows=I,v.numSpotMaps=M,n.version=DM++)}function l(A,c){let h=0,u=0,f=0,d=0,g=0,p=0,m=c.matrixWorldInverse;for(let x=0,y=A.length;x<y;x++){let C=A[x];if(C.isSunLight){let _=n.sun[h];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(m),h++}else if(C.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(C.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(C.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(C.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(C.width*.5,0,0),_.halfHeight.set(0,C.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(C.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(m),f++}else if(C.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function yp(i){let t=new FM(i),e=[],n=[],s=[];function r(h){c.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function A(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:A,pushLight:o,pushShadow:a}}function LM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yp(i),t.set(s,[a])):r>=o.length?(a=new yp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var NM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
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
}`,PM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],OM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],_p=new re,Ta=new L,Zh=new L;function GM(i,t,e){let n=new mi,s=new Tt,r=new Tt,o=new De,a=new Xr,l=new rl,A={},c=e.maxTextureSize,h={[Tn]:$e,[$e]:Tn,[oe]:oe},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:NM,fragmentShader:UM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new Ft;d.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xt(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let m=this.type;this.render=function(E,I,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===yd&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let B=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Ws),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let b=m!==this.type;b&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(N=>N.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,N=E.length;Q<N;Q++){let U=E[Q],D=U.shadow;if(D===void 0){jt("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let O=D.getFrameExtents();s.multiply(O),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/O.x),s.x=r.x*O.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/O.y),s.y=r.y*O.y,D.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||b===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===jr){if(U.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ln(s.x,s.y,{format:cn,type:tn,minFilter:ue,magFilter:ue,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new ki(s.x,s.y,Je),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=di,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Te,D.map.depthTexture.magFilter=Te}else U.isPointLight?(D.map=new Da(s.x),D.map.depthTexture=new Aa(s.x,si)):(D.map=new ln(s.x,s.y),D.map.depthTexture=new ki(s.x,s.y,si)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=di,this.type===Ys?(D.map.depthTexture.compareFunction=G?Ph:Uh,D.map.depthTexture.minFilter=ue,D.map.depthTexture.magFilter=ue):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Te,D.map.depthTexture.magFilter=Te);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,M);let q=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let Z=0;Z<z;Z++){let ct=D.getCamera(Z);if(U.isPointLight){let H=D.camera,k=D.matrix,X=U.distance||H.far;X!==H.far&&(H.far=X,H.updateProjectionMatrix()),Ta.setFromMatrixPosition(U.matrixWorld),H.position.copy(Ta),Zh.copy(H.position),Zh.add(PM[Z]),H.up.copy(OM[Z]),H.lookAt(Zh),H.updateMatrixWorld(),k.makeTranslation(-Ta.x,-Ta.y,-Ta.z),_p.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D._frustum.setFromProjectionMatrix(_p,H.coordinateSystem,H.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(D.map),i.clear());let H=D.getViewport(Z);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),T.viewport(o)}n=D.getFrustum(Z),C(I,M,ct,U,q,this.type)}D.isPointLightShadow!==!0&&this.type===jr&&x(D,M),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(B,v,w)};function x(E,I){let M=t.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ln(s.x,s.y,{format:cn,type:tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,M,u,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,M,f,g,null)}function y(E,I,M,B){let v=null,w=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)v=w;else if(v=M.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let T=v.uuid,b=I.uuid,Q=A[T];Q===void 0&&(Q={},A[T]=Q);let N=Q[b];N===void 0&&(N=v.clone(),Q[b]=N,I.addEventListener("dispose",_)),v=N}if(v.visible=I.visible,v.wireframe=I.wireframe,B===jr?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:h[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let T=i.properties.get(v);T.light=M}return v}function C(E,I,M,B,v,w){if(E.visible===!1)return;if(E.layers.test(v)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===jr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let Q=t.update(E),N=E.material;if(Array.isArray(N)){let U=Q.groups;for(let D=0,O=U.length;D<O;D++){let G=U[D],z=N[G.materialIndex];if(z&&z.visible){let q=y(E,z,B,w);E.onBeforeShadow(i,E,I,M,Q,q,G),i.renderBufferDirect(M,null,Q,q,E,G),E.onAfterShadow(i,E,I,M,Q,q,G)}}}else if(N.visible){let U=y(E,N,B,w);E.onBeforeShadow(i,E,I,M,Q,U,null),i.renderBufferDirect(M,null,Q,U,E,null),E.onAfterShadow(i,E,I,M,Q,U,null)}}let b=E.children;for(let Q=0,N=b.length;Q<N;Q++)C(b[Q],I,M,B,v,w)}function _(E){E.target.removeEventListener("dispose",_);for(let M in A){let B=A[M],v=E.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}function kM(i,t){function e(){let P=!1,st=new De,lt=null,ft=new De(0,0,0,0);return{setMask:function(yt){lt!==yt&&!P&&(i.colorMask(yt,yt,yt,yt),lt=yt)},setLocked:function(yt){P=yt},setClear:function(yt,Et,Jt,dt,ie){ie===!0&&(yt*=dt,Et*=dt,Jt*=dt),st.set(yt,Et,Jt,dt),ft.equals(st)===!1&&(i.clearColor(yt,Et,Jt,dt),ft.copy(st))},reset:function(){P=!1,lt=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,st=!1,lt=null,ft=null,yt=null;return{setReversed:function(Et){if(st!==Et){let Jt=t.get("EXT_clip_control");Et?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),st=Et;let dt=yt;yt=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(Et){Et?K(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!P&&(i.depthMask(Et),lt=Et)},setFunc:function(Et){if(st&&(Et=Zd[Et]),ft!==Et){switch(Et){case Oc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case kc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case zc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Et}},setLocked:function(Et){P=Et},setClear:function(Et){yt!==Et&&(yt=Et,st&&(Et=1-Et),i.clearDepth(Et))},reset:function(){P=!1,lt=null,ft=null,yt=null,st=!1}}}function s(){let P=!1,st=null,lt=null,ft=null,yt=null,Et=null,Jt=null,dt=null,ie=null;return{setTest:function(zt){P||(zt?K(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(zt){st!==zt&&!P&&(i.stencilMask(zt),st=zt)},setFunc:function(zt,wt,ce){(lt!==zt||ft!==wt||yt!==ce)&&(i.stencilFunc(zt,wt,ce),lt=zt,ft=wt,yt=ce)},setOp:function(zt,wt,ce){(Et!==zt||Jt!==wt||dt!==ce)&&(i.stencilOp(zt,wt,ce),Et=zt,Jt=wt,dt=ce)},setLocked:function(zt){P=zt},setClear:function(zt){ie!==zt&&(i.clearStencil(zt),ie=zt)},reset:function(){P=!1,st=null,lt=null,ft=null,yt=null,Et=null,Jt=null,dt=null,ie=null}}}let r=new e,o=new n,a=new s,l={},A=new WeakMap,c={},h={},u={},f=new WeakMap,d=[],g=null,p=!1,m=null,x=null,y=null,C=null,_=null,E=null,I=null,M=new vt(0,0,0),B=0,v=!1,w=null,T=null,b=null,Q=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=O>=2);let z=null,q={},Z=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),H=new De().fromArray(Z),k=new De().fromArray(ct);function X(P,st,lt,ft){let yt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(P,Et),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<lt;Jt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(st+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Et}let j={};j[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Nr),Gt(!1),ge(Ch),K(i.CULL_FACE),Ut(Ws);function K(P){c[P]!==!0&&(i.enable(P),c[P]=!0)}function nt(P){c[P]!==!1&&(i.disable(P),c[P]=!1)}function It(P,st){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===st&&u[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),u[i.DRAW_FRAMEBUFFER]=st,u[i.READ_FRAMEBUFFER]=st,!0):u[P]===st?!1:(i.bindFramebuffer(P,st),u[P]=st,!0)}function ot(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Bt(P,st){let lt=d,ft=!1;if(P){lt=f.get(st),lt===void 0&&(lt=[],f.set(st,lt));let yt=P.textures;if(lt.length!==yt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Jt=yt.length;Et<Jt;Et++)lt[Et]=i.COLOR_ATTACHMENT0+Et;lt.length=yt.length,ft=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(lt)}function St(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let _t={[qs]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};_t[Md]=i.MIN,_t[Il]=i.MAX;let Dt={[vd]:i.ZERO,[_a]:i.ONE,[Bd]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(P,st,lt,ft,yt,Et,Jt,dt,ie,zt){if(P===Ws){p===!0&&(nt(i.BLEND),p=!1);return}if(p===!1&&(K(i.BLEND),p=!0),P!==to){if(P!==m||zt!==v){if((x!==qs||_!==qs)&&(i.blendEquation(i.FUNC_ADD),x=qs,_=qs),zt)switch(P){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",P);break}else switch(P){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",P);break}y=null,C=null,E=null,I=null,M.set(0,0,0),B=0,m=P,v=zt}return}yt=yt||st,Et=Et||lt,Jt=Jt||ft,(st!==x||yt!==_)&&(i.blendEquationSeparate(_t[st],_t[yt]),x=st,_=yt),(lt!==y||ft!==C||Et!==E||Jt!==I)&&(i.blendFuncSeparate(Dt[lt],Dt[ft],Dt[Et],Dt[Jt]),y=lt,C=ft,E=Et,I=Jt),(dt.equals(M)===!1||ie!==B)&&(i.blendColor(dt.r,dt.g,dt.b,ie),M.copy(dt),B=ie),m=P,v=!1}function qt(P,st){P.side===oe?nt(i.CULL_FACE):K(i.CULL_FACE);let lt=P.side===$e;st&&(lt=!lt),Gt(lt),P.blending===$r&&P.transparent===!1?Ut(Ws):Ut(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;a.setTest(ft),ft&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ye(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(P){w!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),w=P)}function ge(P){P!==xd?(K(i.CULL_FACE),P!==T&&(P===Ch?i.cullFace(i.BACK):P===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),T=P}function he(P){P!==b&&(D&&i.lineWidth(P),b=P)}function ye(P,st,lt){P?(K(i.POLYGON_OFFSET_FILL),(Q!==st||N!==lt)&&(Q=st,N=lt,o.getReversed()&&(st=-st,lt=-lt),i.polygonOffset(st,lt))):nt(i.POLYGON_OFFSET_FILL)}function $t(P){P?K(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function ae(P){P===void 0&&(P=i.TEXTURE0+U-1),z!==P&&(i.activeTexture(P),z=P)}function V(P,st,lt){lt===void 0&&(z===null?lt=i.TEXTURE0+U-1:lt=z);let ft=q[lt];ft===void 0&&(ft={type:void 0,texture:void 0},q[lt]=ft),(ft.type!==P||ft.texture!==st)&&(z!==lt&&(i.activeTexture(lt),z=lt),i.bindTexture(P,st||j[P]),ft.type=P,ft.texture=st)}function xe(){let P=q[z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function pt(){try{i.texSubImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function le(){try{i.texSubImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function F(){try{i.texStorage2D(...arguments)}catch(P){te("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){te("WebGLState:",P)}}function Y(){try{i.texImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function at(){try{i.texImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function it(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function mt(P,st){h[P]!==st&&(i.pixelStorei(P,st),h[P]=st)}function ht(P){H.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),H.copy(P))}function J(P){k.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),k.copy(P))}function tt(P,st){let lt=A.get(st);lt===void 0&&(lt=new WeakMap,A.set(st,lt));let ft=lt.get(P);ft===void 0&&(ft=i.getUniformBlockIndex(st,P.name),i.uniformBlockBinding(st,ft,ft),lt.set(P,ft))}function ut(P,st,lt){let yt=A.get(st).get(P);l[yt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,lt),l[yt]=lt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},z=null,q={},u={},l={},f=new WeakMap,d=[],g=null,p=!1,m=null,x=null,y=null,C=null,_=null,E=null,I=null,M=new vt(0,0,0),B=0,v=!1,w=null,T=null,b=null,Q=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:nt,bindFramebuffer:It,getBoundFramebuffer:ot,drawBuffers:Bt,useProgram:St,setBlending:Ut,setMaterial:qt,setFlipSided:Gt,setCullFace:ge,setLineWidth:he,setPolygonOffset:ye,setScissorTest:$t,activeTexture:ae,bindTexture:V,unbindTexture:xe,compressedTexImage2D:Lt,compressedTexImage3D:Kt,texImage2D:Y,texImage3D:at,pixelStorei:mt,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:ut,texStorage2D:F,texStorage3D:S,texSubImage2D:pt,texSubImage3D:le,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ht,scissor:ht,viewport:J,reset:Ct}}function zM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Tt,c=new WeakMap,h=new Set,u,f=new WeakMap,d=new Set,g=new FinalizationRegistry(F=>d.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,S){return p?new OffscreenCanvas(F,S):Or("canvas")}function x(F,S,Y){let at=1,it=Ht(F);if((it.width>Y||it.height>Y)&&(at=Y/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let mt=Math.floor(at*it.width),ht=Math.floor(at*it.height);u===void 0&&(u=m(mt,ht));let J=S?m(mt,ht):u;return J.width=mt,J.height=ht,J.getContext("2d").drawImage(F,0,0,mt,ht),jt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+mt+"x"+ht+")."),J}else return"data"in F&&jt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),F;return F}function y(F){return F.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function C(F){i.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,S,Y,at,it,mt=!1){if(F!==null){if(i[F]!==void 0)return i[F];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ht;at&&(ht=t.get("EXT_texture_norm16"),ht||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(Y===i.FLOAT&&(J=i.R32F),Y===i.HALF_FLOAT&&(J=i.R16F),Y===i.UNSIGNED_BYTE&&(J=i.R8),Y===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),Y===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.R8UI),Y===i.UNSIGNED_SHORT&&(J=i.R16UI),Y===i.UNSIGNED_INT&&(J=i.R32UI),Y===i.BYTE&&(J=i.R8I),Y===i.SHORT&&(J=i.R16I),Y===i.INT&&(J=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(J=i.RG32F),Y===i.HALF_FLOAT&&(J=i.RG16F),Y===i.UNSIGNED_BYTE&&(J=i.RG8),Y===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),Y===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.RG8UI),Y===i.UNSIGNED_SHORT&&(J=i.RG16UI),Y===i.UNSIGNED_INT&&(J=i.RG32UI),Y===i.BYTE&&(J=i.RG8I),Y===i.SHORT&&(J=i.RG16I),Y===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(J=i.RGB16UI),Y===i.UNSIGNED_INT&&(J=i.RGB32UI),Y===i.BYTE&&(J=i.RGB8I),Y===i.SHORT&&(J=i.RGB16I),Y===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),Y===i.UNSIGNED_INT&&(J=i.RGBA32UI),Y===i.BYTE&&(J=i.RGBA8I),Y===i.SHORT&&(J=i.RGBA16I),Y===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),Y===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let tt=mt?Ur:me.getTransfer(it);Y===i.FLOAT&&(J=i.RGBA32F),Y===i.HALF_FLOAT&&(J=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(J=tt===Me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),Y===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function I(F,S){let Y;return F?S===null||S===si||S===Js?Y=i.DEPTH24_STENCIL8:S===Je?Y=i.DEPTH32F_STENCIL8:S===Vi&&(Y=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===si||S===Js?Y=i.DEPTH_COMPONENT24:S===Je?Y=i.DEPTH_COMPONENT32F:S===Vi&&(Y=i.DEPTH_COMPONENT16),Y}function M(F,S){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==Te&&F.minFilter!==ue?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function B(F){let S=new WeakRef(F);n.get(F).__ref=S,d.add(S),g.register(F,S,S)}function v(F){let S=n.get(F).__ref;S!==void 0&&(d.delete(S),g.unregister(S))}function w(F){b(F.target)}function T(F){Q(F.target)}function b(F){F.removeEventListener("dispose",w),v(F),U(F),F.isVideoTexture&&c.delete(F),F.isHTMLTexture&&h.delete(F)}function Q(F){F.removeEventListener("dispose",T),v(F),O(F)}function N(){for(let F of d){let S=F.deref();S!==void 0&&(S.isRenderTarget===!0?Q(S):b(S))}d.clear(),h.clear()}function U(F){let S=n.get(F);if(S.__webglInit===void 0)return;let Y=F.source,at=f.get(Y);if(at){let it=at[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&D(F),Object.keys(at).length===0&&f.delete(Y)}n.remove(F)}function D(F){let S=n.get(F);i.deleteTexture(S.__webglTexture);let Y=F.source,at=f.get(Y);delete at[S.__cacheKey],o.memory.textures--}function O(F){let S=n.get(F);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=F.depthTexture;if(Y&&Y.renderTarget===F&&b(Y),F.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let mt=0;mt<S.__webglFramebuffer[it].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[it][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)i.deleteFramebuffer(S.__webglFramebuffer[it]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=F.textures;for(let it=0,mt=at.length;it<mt;it++){let ht=n.get(at[it]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(at[it])}n.remove(F)}let G=0;function z(){G=0}function q(){return G}function Z(F){G=F}function ct(){let F=G;return F>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,F}function H(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.mipmapsAutoUpdate),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function k(F,S){let Y=n.get(F);if(F.isVideoTexture&&le(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Y.__version!==F.version){let at=F.image;if(at===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(Y,F,S);return}}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function X(F,S){let Y=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){Ut(Y,F,S);return}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function j(F,S){let Y=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){Ut(Y,F,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function K(F,S){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){qt(Y,F,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let nt={[ze]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Yc]:i.MIRRORED_REPEAT},It={[Te]:i.NEAREST,[eo]:i.NEAREST_MIPMAP_NEAREST,[Dh]:i.NEAREST_MIPMAP_LINEAR,[ue]:i.LINEAR,[Od]:i.LINEAR_MIPMAP_NEAREST,[Ne]:i.LINEAR_MIPMAP_LINEAR},ot={[Hd]:i.NEVER,[Oh]:i.ALWAYS,[Vd]:i.LESS,[Uh]:i.LEQUAL,[Kd]:i.EQUAL,[Ph]:i.GEQUAL,[Yd]:i.GREATER,[Wd]:i.NOTEQUAL};function Bt(F,S){let Y=S.magFilter,at=S.minFilter;if(S.type===Je&&S.format!==di&&S.format!==yi&&t.has("OES_texture_float_linear")===!1&&((Y!==Te||at!==Te&&at!==eo)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Te,at=at!==Te&&at!==ue&&S.mipmaps.length>0?eo:Te),i.texParameteri(F,i.TEXTURE_WRAP_S,nt[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,nt[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,nt[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,It[Y]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,It[at]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==Dh&&S.minFilter!==Ne||S.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function St(F,S){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",w),B(S));let at=S.source,it=f.get(at);it===void 0&&(it={},f.set(at,it));let mt=H(S);if(mt!==F.__cacheKey){it[mt]===void 0&&(it[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),it[mt].usedTimes++;let ht=it[F.__cacheKey];ht!==void 0&&(it[F.__cacheKey].usedTimes--,ht.usedTimes===0&&D(S)),F.__cacheKey=mt,F.__webglTexture=it[mt].texture}return Y}function _t(F,S,Y){return Math.floor(Math.floor(F/Y)/S)}function Dt(F,S,Y,at){let mt=F.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,at,S.data);else{mt.sort((Ct,P)=>Ct.start-P.start);let ht=0;for(let Ct=1;Ct<mt.length;Ct++){let P=mt[ht],st=mt[Ct],lt=P.start+P.count,ft=_t(st.start,S.width,4),yt=_t(P.start,S.width,4);st.start<=lt+1&&ft===yt&&_t(st.start+st.count-1,S.width,4)===ft?P.count=Math.max(P.count,st.start+st.count-P.start):(++ht,mt[ht]=st)}mt.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ct=0,P=mt.length;Ct<P;Ct++){let st=mt[Ct],lt=Math.floor(st.start/4),ft=Math.ceil(st.count/4),yt=lt%S.width,Et=Math.floor(lt/S.width),Jt=ft,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,yt,Et,Jt,dt,Y,at,S.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Ut(F,S,Y){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let it=St(F,S),mt=S.source;e.bindTexture(at,F.__webglTexture,i.TEXTURE0+Y);let ht=n.get(mt);if(mt.version!==ht.__version||it===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=me.getPrimaries(me.workingColorSpace),ie=S.colorSpace===Hn?null:me.getPrimaries(S.colorSpace),zt=S.colorSpace===Hn||dt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=x(S.image,!1,s.maxTextureSize);tt=kt(S,tt);let ut=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),P=E(S.internalFormat,ut,Ct,S.normalized,S.colorSpace,S.isVideoTexture);Bt(at,S);let st,lt=S.mipmaps,ft=S.isVideoTexture!==!0,yt=ht.__version===void 0||it===!0,Et=mt.dataReady,Jt=M(S,tt);if(S.isDepthTexture)P=I(S.format===yi,S.type),yt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,P,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,P,tt.width,tt.height,0,ut,Ct,null));else if(S.isDataTexture)if(lt.length>0){ft&&yt&&e.texStorage2D(i.TEXTURE_2D,Jt,P,lt[0].width,lt[0].height);for(let dt=0,ie=lt.length;dt<ie;dt++)st=lt[dt],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,ut,Ct,st.data):e.texImage2D(i.TEXTURE_2D,dt,P,st.width,st.height,0,ut,Ct,st.data);S.generateMipmaps=!1}else ft?(yt&&e.texStorage2D(i.TEXTURE_2D,Jt,P,tt.width,tt.height),Et&&Dt(S,tt,ut,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,tt.width,tt.height,0,ut,Ct,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,P,lt[0].width,lt[0].height,tt.depth);for(let dt=0,ie=lt.length;dt<ie;dt++)if(st=lt[dt],S.format!==en)if(ut!==null)if(ft){if(Et)if(S.layerUpdates.size>0){let zt=Jh(st.width,st.height,S.format,S.type);for(let wt of S.layerUpdates){let ce=st.data.subarray(wt*zt/st.data.BYTES_PER_ELEMENT,(wt+1)*zt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,wt,st.width,st.height,1,ut,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,tt.depth,ut,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,P,st.width,st.height,tt.depth,0,st.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,tt.depth,ut,Ct,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,P,st.width,st.height,tt.depth,0,ut,Ct,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&yt&&e.texStorage2D(i.TEXTURE_2D,Jt,P,lt[0].width,lt[0].height);for(let dt=0,ie=lt.length;dt<ie;dt++)st=lt[dt],S.format!==en?ut!==null?ft?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,ut,st.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,P,st.width,st.height,0,st.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,ut,Ct,st.data):e.texImage2D(i.TEXTURE_2D,dt,P,st.width,st.height,0,ut,Ct,st.data)}else if(S.isDataArrayTexture)if(ft){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,P,tt.width,tt.height,tt.depth),Et)if(S.layerUpdates.size>0){let dt=Jh(tt.width,tt.height,S.format,S.type);for(let ie of S.layerUpdates){let zt=tt.data.subarray(ie*dt/tt.data.BYTES_PER_ELEMENT,(ie+1)*dt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,tt.width,tt.height,1,ut,Ct,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ct,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,tt.width,tt.height,tt.depth,0,ut,Ct,tt.data);else if(S.isData3DTexture)ft?(yt&&e.texStorage3D(i.TEXTURE_3D,Jt,P,tt.width,tt.height,tt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ct,tt.data)):e.texImage3D(i.TEXTURE_3D,0,P,tt.width,tt.height,tt.depth,0,ut,Ct,tt.data);else if(S.isFramebufferTexture){if(yt)if(ft)e.texStorage2D(i.TEXTURE_2D,Jt,P,tt.width,tt.height);else{let dt=tt.width,ie=tt.height;for(let zt=0;zt<Jt;zt++)e.texImage2D(i.TEXTURE_2D,zt,P,dt,ie,0,ut,Ct,null),dt>>=1,ie>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==dt){dt.appendChild(tt),h.add(S),dt.onpaint=ce=>{let Pe=ce.changedElements;for(let wn of h)Pe.includes(wn.image)&&(wn.needsUpdate=!0)},dt.requestPaint();return}let ie;try{ie=dt.getElementImageDefaultSize(tt)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;dt.requestPaint();return}let zt=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(zt===0||wt===0)return;(yt||F.__width!==zt||F.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=zt,F.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:zt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&yt){let dt=Ht(lt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,P,dt.width,dt.height)}for(let dt=0,ie=lt.length;dt<ie;dt++)st=lt[dt],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ut,Ct,st):e.texImage2D(i.TEXTURE_2D,dt,P,ut,Ct,st);S.generateMipmaps=!1}else if(ft){if(yt){let dt=Ht(tt);e.texStorage2D(i.TEXTURE_2D,Jt,P,dt.width,dt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ct,tt)}else e.texImage2D(i.TEXTURE_2D,0,P,ut,Ct,tt);y(S)&&S.mipmapsAutoUpdate===!0&&C(at),ht.__version=mt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function qt(F,S,Y){if(S.image.length!==6)return;let at=St(F,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let mt=n.get(it);if(it.version!==mt.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let ht=me.getPrimaries(me.workingColorSpace),J=S.colorSpace===Hn?null:me.getPrimaries(S.colorSpace),tt=S.colorSpace===Hn||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ut=S.isCompressedTexture||S.image[0].isCompressedTexture,Ct=S.image[0]&&S.image[0].isDataTexture,P=[];for(let wt=0;wt<6;wt++)!ut&&!Ct?P[wt]=x(S.image[wt],!0,s.maxCubemapSize):P[wt]=Ct?S.image[wt].image:S.image[wt],P[wt]=kt(S,P[wt]);let st=P[0],lt=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),yt=E(S.internalFormat,lt,ft,S.normalized,S.colorSpace),Et=S.isVideoTexture!==!0,Jt=mt.__version===void 0||at===!0,dt=it.dataReady,ie=M(S,st);Bt(i.TEXTURE_CUBE_MAP,S);let zt;if(S.isDepthTexture){if(yt=I(S.format===yi,S.type),Jt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,st.width,st.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,yt,st.width,st.height,0,lt,ft,null)}else if(ut){Et&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,yt,st.width,st.height);for(let wt=0;wt<6;wt++){zt=P[wt].mipmaps;for(let ce=0;ce<zt.length;ce++){let Pe=zt[ce];S.format!==en?lt!==null?Et?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,0,0,Pe.width,Pe.height,lt,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,yt,Pe.width,Pe.height,0,Pe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,0,0,Pe.width,Pe.height,lt,ft,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,yt,Pe.width,Pe.height,0,lt,ft,Pe.data)}}}else{if(zt=S.mipmaps,Et&&Jt){zt.length>0&&ie++;let wt=Ht(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,yt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ct){Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,P[wt].width,P[wt].height,lt,ft,P[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,yt,P[wt].width,P[wt].height,0,lt,ft,P[wt].data);for(let ce=0;ce<zt.length;ce++){let wn=zt[ce].image[wt].image;Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,0,0,wn.width,wn.height,lt,ft,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,yt,wn.width,wn.height,0,lt,ft,wn.data)}}else{Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt,ft,P[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,yt,lt,ft,P[wt]);for(let ce=0;ce<zt.length;ce++){let Pe=zt[ce];Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,0,0,lt,ft,Pe.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,yt,lt,ft,Pe.image[wt])}}}y(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),mt.__version=it.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function Gt(F,S,Y,at,it,mt){let ht=r.convert(Y.format,Y.colorSpace),J=r.convert(Y.type),tt=E(Y.internalFormat,ht,J,Y.normalized,Y.colorSpace),ut=n.get(S),Ct=n.get(Y);if(Ct.__renderTarget=S,!ut.__hasExternalTextures){let P=Math.max(1,S.width>>mt),st=Math.max(1,S.height>>mt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,mt,tt,P,st,S.depth,0,ht,J,null):e.texImage2D(it,mt,tt,P,st,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,Ct.__webglTexture,0,Kt(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,it,Ct.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(F,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){let at=S.depthTexture,it=at&&at.isDepthTexture?at.type:null,mt=I(S.stencilBuffer,it),ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(S),mt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,F)}else{let at=S.textures;for(let it=0;it<at.length;it++){let mt=at[it],ht=r.convert(mt.format,mt.colorSpace),J=r.convert(mt.type),tt=E(mt.internalFormat,ht,J,mt.normalized,mt.colorSpace);pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(S),tt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(S),tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(F,S,Y){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(S.depthTexture);it.__renderTarget=S;let mt=at?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),at?K(S.depthTexture,0):k(S.depthTexture,0);let ht=it.__webglTexture,J=Kt(S),tt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ut=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===di)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,tt,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,tt,ht,0);else if(S.depthTexture.format===yi)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,tt,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,tt,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(F){let S=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let at=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=at}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let at=0;at<6;at++)he(S.__webglFramebuffer[at],F,at);else F.texture.mipmaps.length>0?he(S.__webglFramebuffer[0],F,0):he(S.__webglFramebuffer,F,0);else if(Y){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),ge(S.__webglDepthbuffer[at],F,!1);else{let it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ge(S.__webglDepthbuffer,F,!1);else{let it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(F,S,Y){let at=n.get(F);S!==void 0&&Gt(at.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ye(F)}function ae(F){let S=F.texture,Y=n.get(F),at=n.get(S);F.addEventListener("dispose",T),B(F);let it=F.textures,mt=F.isWebGLCubeRenderTarget===!0,ht=it.length>1;if(ht||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,o.memory.textures++),mt){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let tt=0;tt<S.mipmaps.length;tt++)Y.__webglFramebuffer[J][tt]=i.createFramebuffer()}else Y.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)Y.__webglFramebuffer[J]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,tt=it.length;J<tt;J++){let ut=n.get(it[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&pt(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<it.length;J++){let tt=it[J];Y.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let ut=r.convert(tt.format,tt.colorSpace),Ct=r.convert(tt.type),P=E(tt.internalFormat,ut,Ct,tt.normalized,tt.colorSpace,F.isXRRenderTarget===!0),st=Kt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,P,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Gt(Y.__webglFramebuffer[J][tt],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else Gt(Y.__webglFramebuffer[J],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,tt=it.length;J<tt;J++){let ut=it[J],Ct=n.get(ut),P=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(P=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),Bt(P,ut),Gt(Y.__webglFramebuffer,F,ut,i.COLOR_ATTACHMENT0+J,P,0),y(ut)&&C(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(J=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,at.__webglTexture),Bt(J,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Gt(Y.__webglFramebuffer[tt],F,S,i.COLOR_ATTACHMENT0,J,tt);else Gt(Y.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,J,0);y(S)?C(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ye(F)}function V(F){let S=F.textures;for(let Y=0,at=S.length;Y<at;Y++){let it=S[Y];if(y(it)&&it.mipmapsAutoUpdate===!0){let mt=_(F),ht=n.get(it).__webglTexture;e.bindTexture(mt,ht),C(mt),e.unbindTexture()}}}let xe=[];function Lt(F){if(F.samples>0){if(pt(F)===!1){let S=F.textures,Y=F.width,at=F.height,it=i.COLOR_BUFFER_BIT,mt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(F),J=S.length>1;if(J)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ut]);let Ct=n.get(S[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,Y,at,0,0,Y,at,it,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+ut),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&xe.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ut]);let Ct=n.get(S[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Kt(F){return Math.min(s.maxSamples,F.samples)}function pt(F){let S=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(F){let S=o.render.frame;c.get(F)!==S&&(c.set(F,S),F.update())}function kt(F,S){let Y=F.colorSpace,at=F.format,it=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==Us&&Y!==Hn&&(me.getTransfer(Y)===Me?(at!==en||it!==ee)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Y)),S}function Ht(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(A.width=F.naturalWidth||F.width,A.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(A.width=F.displayWidth,A.height=F.displayHeight):(A.width=F.width,A.height=F.height),A}this.allocateTextureUnit=ct,this.resetTextureUnits=z,this.getTextureUnits=q,this.setTextureUnits=Z,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=K,this.rebindTextures=$t,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=pt,this.dispose=N}function HM(i,t){function e(n,s=Hn){let r,o=me.getTransfer(s);if(n===ee)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===no)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===io)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===Vi)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Xs)return i.RGB;if(n===en)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Ve)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===cn)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===gs||n===Ki||n===wa||n===Yi)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ki)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ki)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===vl||n===ms||n===Zs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ms)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===js||n===$s||n===oo||n===ao||n===tr||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===js)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$s)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wi||n===Bl||n===Sl||n===wl||n===Is||n===bl||n===Tl||n===Rl||n===Dl||n===Ql||n===Fl||n===Ll||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wi)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Is)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xs||n===Pl||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xs)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===ho||n===er||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var VM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KM=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:VM,fragmentShader:KM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,A=null,c=null,h=null,u=null,f=null,d=null,g=typeof XRWebGLBinding<"u",p=new ru,m={},x=e.getContextAttributes(),y=null,C=null,_=[],E=[],I=new Tt,M=null,B=null,v=new En;v.viewport=new De;let w=new En;w.viewport=new De;let T=[v,w],b=new ml,Q=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let k=_[H];return k===void 0&&(k=new Vr,_[H]=k),k.getTargetRaySpace()},this.getControllerGrip=function(H){let k=_[H];return k===void 0&&(k=new Vr,_[H]=k),k.getGripSpace()},this.getHand=function(H){let k=_[H];return k===void 0&&(k=new Vr,_[H]=k),k.getHandSpace()};function U(H){let k=E.indexOf(H.inputSource);if(k===-1)return;let X=_[k];X!==void 0&&(X.update(H.inputSource,H.frame,A||o),X.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let H=0;H<_.length;H++){let k=E[H];k!==null&&(E[H]=null,_[H].disconnect(k))}Q=null,N=null,p.reset();for(let H in m)delete m[H];if(t.setRenderTarget(y),f=null,u=null,h=null,s=null,C=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(I.width,I.height,!1),B!==null){let H=B.camera;H.fov=B.fov,H.zoom=B.zoom,H.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(H){A=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,j=null,K=null;x.depth&&(K=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=x.stencil?yi:di,j=x.stencil?Js:si);let nt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new ln(u.textureWidth,u.textureHeight,{format:en,type:ee,depthTexture:new ki(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let X={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new ln(f.framebufferWidth,f.framebufferHeight,{format:en,type:ee,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),A=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(H){for(let k=0;k<H.removed.length;k++){let X=H.removed[k],j=E.indexOf(X);j>=0&&(E[j]=null,_[j].disconnect(X))}for(let k=0;k<H.added.length;k++){let X=H.added[k],j=E.indexOf(X);if(j===-1){for(let nt=0;nt<_.length;nt++)if(nt>=E.length){E.push(X),j=nt;break}else if(E[nt]===null){E[nt]=X,j=nt;break}if(j===-1)break}let K=_[j];K&&K.connect(X)}}function G(H,k){k===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(k.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let k=H.near,X=H.far;p.texture!==null&&(p.depthNear>0&&(k=p.depthNear),p.depthFar>0&&(X=p.depthFar)),b.near=w.near=v.near=k,b.far=w.far=v.far=X,(Q!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),Q=b.near,N=b.far),b.layers.mask=H.layers.mask|6,v.layers.mask=b.layers.mask&-5,w.layers.mask=b.layers.mask&-3;let j=H.parent,K=b.cameras;G(b,j);for(let nt=0;nt<K.length;nt++)G(K[nt],j);b.projectionMatrix.copy(v.projectionMatrix),b.projectionMatrixInverse.copy(v.projectionMatrixInverse),B===null&&H.isPerspectiveCamera&&(B={camera:H,fov:H.fov,zoom:H.zoom}),z(H,b,j)};function z(H,k,X){X===null?H.matrix.copy(k.matrixWorld):(H.matrix.copy(X.matrixWorld),H.matrix.invert(),H.matrix.multiply(k.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(k.projectionMatrix),H.projectionMatrixInverse.copy(k.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=kr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(b)},this.getCameraTexture=function(H){return m[H]};let q=null;function Z(H,k){if(c=k.getViewerPose(A||o),d=k,c!==null){let X=c.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let j=!1;X.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let ot=0;ot<X.length;ot++){let Bt=X[ot],St=null;if(f!==null)St=f.getViewport(Bt);else{let Dt=h.getViewSubImage(u,Bt);St=Dt.viewport,ot===0&&(t.setRenderTargetTextures(C,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(C))}let _t=T[ot];_t===void 0&&(_t=new En,_t.layers.enable(ot),_t.viewport=new De,T[ot]=_t),_t.matrix.fromArray(Bt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Bt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(St.x,St.y,St.width,St.height),ot===0&&(b.matrix.copy(_t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(_t)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let ot=h.getDepthInformation(X[0]);ot&&ot.isValid&&ot.texture&&p.init(ot,s.renderState)}if(K&&K.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let ot=0;ot<X.length;ot++){let Bt=X[ot].camera;if(Bt){let St=m[Bt];St||(St=new ha,m[Bt]=St);let _t=h.getCameraImage(Bt);St.sourceTexture=_t}}}}for(let X=0;X<_.length;X++){let j=E[X],K=_[X];j!==null&&K!==void 0&&K.update(j,k,A||o)}q&&q(H,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),d=null}let ct=new Ep;ct.setAnimationLoop(Z),this.setAnimationLoop=function(H){q=H},this.dispose=function(){}}},YM=new re,Qp=new se;Qp.set(-1,0,0,0,1,0,0,0,1);function WM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,C){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,C)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,y):m.isSpriteMaterial?A(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,C=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(C)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function A(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,t,e,n){let s={},r={};function o(x,y){let C=y.program;n.uniformBlockBinding(x,C,s[x.id])}function a(x,y){let C=s[x.id];C===void 0&&(d(x),C=l(x),s[x.id]=C,x.addEventListener("dispose",p));let _=y.program;n.updateUBOMapping(x,_);let E=t.render.frame;r[x.id]!==E&&(A(x),r[x.id]=E)}function l(x){let y=i.createBuffer(),C=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,_),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function A(x){let y=s[x.id],C=x.uniforms,_=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,I=C.length;E<I;E++){let M=C[E];if(Array.isArray(M))for(let B=0,v=M.length;B<v;B++)c(M[B],E,B,_);else c(M,E,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,y,C,_){if(u(x,y,C,_)===!0){let E=x.__offset,I=x.value;if(Array.isArray(I)){let M=0;for(let B=0;B<I.length;B++){let v=I[B],w=g(v,!0);h(v,x.__data,M),M+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else h(I,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function h(x,y,C){typeof x=="number"||typeof x=="boolean"?y[C]=x:x.isMatrix3?(y[C]=x.elements[0],y[C+1]=x.elements[1],y[C+2]=x.elements[2],y[C+3]=0,y[C+4]=x.elements[3],y[C+5]=x.elements[4],y[C+6]=x.elements[5],y[C+7]=0,y[C+8]=x.elements[6],y[C+9]=x.elements[7],y[C+10]=x.elements[8],y[C+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-C),C):x.toArray(y,C)}function u(x,y,C,_){let E=x.value,I=y+"_"+C;if(Array.isArray(E)){_[I]===void 0&&(_[I]=[]);let M=_[I],B=!1;for(let v=0;v<E.length;v++)f(E[v],M,v)===!0&&(B=!0);return B}return f(E,_,I)}function f(x,y,C){if(y[C]===void 0)return typeof x=="number"||typeof x=="boolean"?y[C]=x:ArrayBuffer.isView(x)?y[C]=x.slice():y[C]=x.clone(),!0;{let _=y[C];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return y[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function d(x){let y=x.uniforms,C=0,_=16;for(let I=0,M=y.length;I<M;I++){let B=Array.isArray(y[I])?y[I]:[y[I]];for(let v=0,w=B.length;v<w;v++){let T=B[v],b=Array.isArray(T.value)?T.value:[T.value],Q=Array.isArray(y[I])||Array.isArray(T.value),N=C;for(let D=0,O=b.length;D<O;D++){let G=b[D],z=g(G,Q),q=C%_,Z=q%z.boundary,ct=q+Z;C+=Z,ct!==0&&_-ct<z.storage&&(C+=_-ct),D===0&&(N=C),C+=z.storage}let U=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new U((C-N)/Float32Array.BYTES_PER_ELEMENT),T.__offset=N}}let E=C%_;return E>0&&(C+=_-E),x.__size=C,x.__cache={},this}function g(x,y){let C={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(C.boundary=4,C.storage=4):x.isVector2?(C.boundary=8,C.storage=8):x.isVector3||x.isColor?(C.boundary=16,C.storage=12):x.isVector4?(C.boundary=16,C.storage=16):x.isMatrix3?(C.boundary=16,C.storage=48):x.isMatrix4?(C.boundary=16,C.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(C.boundary=16,C.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function p(x){let y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var JM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function XM(){return _i===null&&(_i=new Qe(JM,16,16,cn,tn),_i.name="DFG_LUT",_i.minFilter=ue,_i.magFilter=ue,_i.wrapS=ti,_i.wrapT=ti,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Kl=class{constructor(t={}){let{canvas:e=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:A=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ee}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=f,p=new Set([Ml,El,_l]),m=new Set([ee,si,Vi,Js,Cl,yl]),x=new Uint32Array(4),y=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,I=[],M=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1,T=null,b=null,Q=null,N=null;this._outputColorSpace=Ie;let U=0,D=0,O=null,G=-1,z=null,q=new De,Z=new De,ct=null,H=new vt(0),k=0,X=e.width,j=e.height,K=1,nt=null,It=null,ot=new De(0,0,X,j),Bt=new De(0,0,X,j),St=!1,_t=new mi,Dt=new Xc,Ut=!1,qt=!1,Gt=new re,ge=new L,he=new De,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function ae(){return O===null?K:1}let V=n;function xe(R,W){return e.getContext(R,W)}let Lt,Kt,pt,le,kt,Ht,F,S,Y,at,it,mt,ht,J,tt,ut,Ct,P,st,lt,ft,yt,Et;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:A,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){let W="webgl2";if(V=xe(W,R),V===null)throw xe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(R){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),te("WebGLRenderer: "+R.message),R}function Jt(){Lt=new aE(V),Lt.init(),ft=new HM(V,Lt),Kt=new X_(V,Lt,t,ft),pt=new kM(V,Lt),Kt.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),b=V.createFramebuffer(),Q=V.createFramebuffer(),N=V.createFramebuffer(),le=new AE(V),kt=new SM,Ht=new zM(V,Lt,pt,kt,Kt,ft,le),F=new oE(v),S=new lC(V),yt=new q_(V,S),Y=new cE(V,S,le,yt),at=new uE(V,Y,S,yt,le),P=new hE(V,Kt,Ht),tt=new Z_(kt),it=new BM(v,F,Lt,Kt,yt,tt),mt=new WM(v,kt),ht=new bM,J=new LM(Lt),Ct=new W_(v,F,pt,at,d,l),ut=new GM(v,at,Kt),Et=new qM(V,le,Kt,pt),st=new J_(V,Lt,le),lt=new lE(V,Lt,le),le.programs=it.programs,v.capabilities=Kt,v.extensions=Lt,v.properties=kt,v.renderLists=ht,v.shadowMap=ut,v.state=pt,v.info=le}g!==ee&&(B=new dE(g,e.width,e.height,a,s,r));let dt=new ou(v,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R===void 0||R===K||(K=R,this.setSize(X,j,!1))},this.getSize=function(R){return R.set(X,j)},this.setSize=function(R,W,rt=!0){if(dt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,j=W,e.width=Math.floor(R*K),e.height=Math.floor(W*K),rt===!0&&(e.style.width=R+"px",e.style.height=W+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(X*K,j*K).floor()},this.setDrawingBufferSize=function(R,W,rt){X=R,j=W,K=rt,e.width=Math.floor(R*rt),e.height=Math.floor(W*rt),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(g===ee){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(ot)},this.setViewport=function(R,W,rt,$){R.isVector4?ot.set(R.x,R.y,R.z,R.w):ot.set(R,W,rt,$),pt.viewport(q.copy(ot).multiplyScalar(ae()).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,W,rt,$){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,W,rt,$),pt.scissor(Z.copy(Bt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){pt.setScissorTest(St=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){It=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,rt=!0){let $=0;if(R){let et=!1;if(O!==null){let Mt=O.texture.format;et=p.has(Mt)}if(et){let Mt=O.texture.type,Nt=m.has(Mt),At=Ct.getClearColor(),gt=Ct.getClearAlpha(),Vt=At.r,Zt=At.g,pe=At.b;Nt?(x[0]=Vt,x[1]=Zt,x[2]=pe,x[3]=gt,V.clearBufferuiv(V.COLOR,0,x)):(y[0]=Vt,y[1]=Zt,y[2]=pe,y[3]=gt,V.clearBufferiv(V.COLOR,0,y))}else $|=V.COLOR_BUFFER_BIT}W&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),T=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),B!==null&&B.dispose(),Ct.dispose(),ht.dispose(),J.dispose(),Ht.dispose(),kt.dispose(),F.dispose(),at.dispose(),Y.dispose(),yt.dispose(),Et.dispose(),it.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",es),dt.removeEventListener("sessionend",Po),He.stop()};function ie(R){R.preventDefault(),na("WebGLRenderer: Context Lost."),w=!0}function zt(){na("WebGLRenderer: Context Restored."),w=!1;let R=le.autoReset,W=ut.enabled,rt=ut.autoUpdate,$=ut.needsUpdate,et=ut.type;Jt(),le.autoReset=R,ut.enabled=W,ut.autoUpdate=rt,ut.needsUpdate=$,ut.type=et}function wt(R){te("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let W=R.target;W.removeEventListener("dispose",ce),Pe(W)}function Pe(R){wn(R),kt.remove(R)}function wn(R){let W=kt.get(R).programs;W!==void 0&&(W.forEach(function(rt){it.releaseProgram(rt)}),(R.isShaderMaterial||R.isNodeMaterial)&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,rt,$,et,Mt){W===null&&(W=ye);let Nt=et.isMesh&&et.matrixWorld.determinantAffine()<0,At=ko(R,W,rt,$,et);pt.setMaterial($,Nt);let gt=rt.index,Vt=1;if($.wireframe===!0){if(gt=Y.getWireframeAttribute(rt),gt===void 0)return;Vt=2}let Zt=rt.drawRange,pe=rt.attributes.position,Pt=Zt.start*Vt,fe=(Zt.start+Zt.count)*Vt;Mt!==null&&(Pt=Math.max(Pt,Mt.start*Vt),fe=Math.min(fe,(Mt.start+Mt.count)*Vt)),gt!==null?(Pt=Math.max(Pt,0),fe=Math.min(fe,gt.count)):pe!=null&&(Pt=Math.max(Pt,0),fe=Math.min(fe,pe.count));let Oe=fe-Pt;if(Oe<0||Oe===1/0)return;yt.setup(et,$,At,rt,gt);let be,Re=st;if(gt!==null&&(be=S.get(gt),Re=lt,Re.setIndex(be)),et.isMesh)$.wireframe===!0?(pt.setLineWidth($.wireframeLinewidth*ae()),Re.setMode(V.LINES)):Re.setMode(V.TRIANGLES);else if(et.isLine){let dn=$.linewidth;dn===void 0&&(dn=1),pt.setLineWidth(dn*ae()),et.isLineSegments?Re.setMode(V.LINES):et.isLineLoop?Re.setMode(V.LINE_LOOP):Re.setMode(V.LINE_STRIP)}else et.isPoints?Re.setMode(V.POINTS):et.isSprite&&Re.setMode(V.TRIANGLES);if(et.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Re.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let dn=et._multiDrawStarts,Ot=et._multiDrawCounts,yn=et._multiDrawCount,Ee=gt?S.get(gt).bytesPerElement:1,Ts=kt.get($).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)Ts.setValue(V,"_gl_DrawID",pn),Re.render(dn[pn]/Ee,Ot[pn])}else if(et.isInstancedMesh)Re.renderInstances(Pt,Oe,et.count);else if(rt.isInstancedBufferGeometry){let dn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ot=Math.min(rt.instanceCount,dn);Re.renderInstances(Pt,Oe,Ot)}else Re.render(Pt,Oe)};function ic(R,W,rt,$){T!==null&&R.isNodeMaterial&&T.setObject($,R),Ut===!0&&tt.setState(R,rt,!1),R.transparent===!0&&R.side===oe&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,Ri(R,W,$),R.side=Tn,R.needsUpdate=!0,Ri(R,W,$),R.side=oe):Ri(R,W,$)}this.compile=function(R,W,rt=null){rt===null&&(rt=R),T!==null&&T.renderStart(R,W,rt),E=J.get(rt),E.init(W),M.push(E),rt.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),R!==rt&&R.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),E.setupLights(),T!==null&&T.updateLights(E.state.lightsArray),qt=this.localClippingEnabled,Ut=tt.init(this.clippingPlanes,qt),Ut===!0&&tt.setGlobalState(this.clippingPlanes,W),T!==null&&ut.render(E.state.shadowsArray,rt,W);let $=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Mt=et.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let At=Mt[Nt];ic(At,rt,W,et),$.add(At)}else ic(Mt,rt,W,et),$.add(Mt)}),E=M.pop(),T!==null&&T.renderEnd(),$},this.compileAsync=function(R,W,rt=null){let $=this.compile(R,W,rt);return new Promise(et=>{function Mt(){if($.forEach(function(Nt){let gt=kt.get(Nt).currentProgram;(gt===void 0||gt.isReady())&&$.delete(Nt)}),$.size===0){et(R);return}setTimeout(Mt,10)}Lt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let pr=null;function sc(R){pr&&pr(R)}function es(){He.stop()}function Po(){He.start()}let He=new Ep;He.setAnimationLoop(sc),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(R){pr=R,dt.setAnimationLoop(R),R===null?He.stop():He.start()},dt.addEventListener("sessionstart",es),dt.addEventListener("sessionend",Po),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;T!==null&&T.renderStart(R,W);let rt=dt.enabled===!0&&dt.isPresenting===!0,$=B!==null&&(O===null||rt)&&B.begin(v,O);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,O),E=J.get(R,M.length),E.init(W),E.state.textureUnits=Ht.getTextureUnits(),M.push(E),Gt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Dt.setFromArrayCamera(W):_t.setFromProjectionMatrix(Gt,Pn,W.reversedDepth),qt=this.localClippingEnabled,Ut=tt.init(this.clippingPlanes,qt),_=ht.get(R,I.length),_.init(),I.push(_),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Nt=v.xr.getDepthSensingMesh();Nt!==null&&gr(Nt,W,-1/0,v.sortObjects)}gr(R,W,0,v.sortObjects),_.finish(),T!==null&&T.updateLights(E.state.lightsArray),v.sortObjects===!0&&_.sort(nt,It),$t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,$t&&Ct.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&tt.beginShadows();let et=E.state.shadowsArray;if(ut.render(et,R,W),Ut===!0&&tt.endShadows(),($&&B.hasRenderPass())===!1){let Nt=_.opaque,At=_.transmissive;if(E.setupLights(),W.isArrayCamera){let gt=W.cameras;if(At.length>0)for(let Vt=0,Zt=gt.length;Vt<Zt;Vt++){let pe=gt[Vt];Ti(Nt,At,R,pe)}$t&&Ct.render(R);for(let Vt=0,Zt=gt.length;Vt<Zt;Vt++){let pe=gt[Vt];ws(_,R,pe,pe.viewport)}}else At.length>0&&Ti(Nt,At,R,W),$t&&Ct.render(R),ws(_,R,W)}O!==null&&D===0&&(Ht.updateMultisampleRenderTarget(O),Ht.updateRenderTargetMipmap(O)),$&&B.end(v),R.isScene===!0&&R.onAfterRender(v,R,W),yt.resetDefaultState(),G=-1,z=null,M.pop(),M.length>0?(E=M[M.length-1],Ht.setTextureUnits(E.state.textureUnits),Ut===!0&&tt.setGlobalState(v.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,T!==null&&T.renderEnd()};function gr(R,W,rt,$){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Nt=W.isArrayCamera?Dt:_t;if(!R.frustumCulled||R.intersectsFrustum(Nt)){$&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Gt);let At=at.update(R),gt=R.material;gt.visible&&_.push(R,At,gt,rt,he.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=W.isArrayCamera?Dt:_t;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let At=at.update(R),gt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),he.copy(At.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(Gt)),Array.isArray(gt)){let Vt=At.groups;for(let Zt=0,pe=Vt.length;Zt<pe;Zt++){let Pt=Vt[Zt],fe=gt[Pt.materialIndex];fe&&fe.visible&&_.push(R,At,fe,rt,he.z,Pt,W)}}else gt.visible&&_.push(R,At,gt,rt,he.z,null,W)}}}let Mt=R.children;for(let Nt=0,At=Mt.length;Nt<At;Nt++)gr(Mt[Nt],W,rt,$)}function ws(R,W,rt,$){let{opaque:et,transmissive:Mt,transparent:Nt}=R;E.setupLightsView(rt),Ut===!0&&tt.setGlobalState(v.clippingPlanes,rt),$&&pt.viewport(q.copy($)),et.length>0&&Wn(et,W,rt),Mt.length>0&&Wn(Mt,W,rt),Nt.length>0&&Wn(Nt,W,rt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ti(R,W,rt,$){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Pt=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new ln(1,1,{generateMipmaps:!0,type:Pt?tn:ee,minFilter:Ne,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[$.id],Nt=$.viewport||q;Mt.setSize(Nt.z*v.transmissionResolutionScale,Nt.w*v.transmissionResolutionScale);let At=v.getRenderTarget(),gt=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(Mt),v.getClearColor(H),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),$t&&Ct.render(rt);let Zt=v.toneMapping;v.toneMapping=xi;let pe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),Ut===!0&&tt.setGlobalState(v.clippingPlanes,$),Wn(R,rt,$),Ht.updateMultisampleRenderTarget(Mt),Ht.updateRenderTargetMipmap(Mt),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let fe=0,Oe=W.length;fe<Oe;fe++){let be=W[fe],{object:Re,geometry:dn,material:Ot,group:yn}=be;if(Ot.side===oe&&Re.layers.test($.layers)){let Ee=Ot.side;Ot.side=$e,Ot.needsUpdate=!0,Ai(Re,rt,$,dn,Ot,yn),Ot.side=Ee,Ot.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ht.updateMultisampleRenderTarget(Mt),Ht.updateRenderTargetMipmap(Mt))}v.setRenderTarget(At,gt,Vt),v.setClearColor(H,k),pe!==void 0&&($.viewport=pe),v.toneMapping=Zt}function Wn(R,W,rt){let $=W.isScene===!0?W.overrideMaterial:null;for(let et=0,Mt=R.length;et<Mt;et++){let Nt=R[et],{object:At,geometry:gt,group:Vt}=Nt,Zt=Nt.material;Zt.allowOverride===!0&&$!==null&&(Zt=$),At.layers.test(rt.layers)&&Ai(At,W,rt,gt,Zt,Vt)}}function Ai(R,W,rt,$,et,Mt){T!==null&&et.isNodeMaterial&&T.setObject(R,et),R.onBeforeRender(v,W,rt,$,et,Mt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(v,W,rt,$,R,Mt),et.transparent===!0&&et.side===oe&&et.forceSinglePass===!1?(et.side=$e,et.needsUpdate=!0,v.renderBufferDirect(rt,W,$,et,R,Mt),et.side=Tn,et.needsUpdate=!0,v.renderBufferDirect(rt,W,$,et,R,Mt),et.side=oe):v.renderBufferDirect(rt,W,$,et,R,Mt),R.onAfterRender(v,W,rt,$,et,Mt)}function Oo(R){let W=0;for(let rt of R)rt.texture!==null&&W++;return W}function Ri(R,W,rt){W.isScene!==!0&&(W=ye);let $=kt.get(R),et=E.state.lights,Mt=E.state.shadowsArray,Nt=et.state.version,At=it.getParameters(R,et.state,Mt,W,rt,E.state.lightProbeGridArray),gt=it.getProgramCacheKey(At),Vt=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,$.fog=W.fog;let Zt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=F.get(R.envMap||$.environment,Zt),$.envMapRotation=$.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",ce),Vt=new Map,$.programs=Vt,$.programVariants=new Map);let pe=Vt.get(gt);if(pe!==void 0){if($.currentProgram===pe&&$.lightsStateVersion===Nt)return Go(R,At),pe}else At.uniforms=it.getUniforms(R),T!==null&&R.isNodeMaterial&&T.build(R,rt,At),R.onBeforeCompile(At,v),pe=it.acquireProgram(At,gt),Vt.set(gt,pe),$.uniforms=At.uniforms;let Pt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=tt.uniform),Go(R,At),$.needsLights=ns(R),$.lightsStateVersion=Nt,$.needsLights&&(Pt.ambientLightColor.value=et.state.ambient,Pt.sunLights.value=et.state.sun,Pt.sunLightShadows.value=et.state.sunShadow,Pt.directionalLights.value=et.state.directional,Pt.directionalLightShadows.value=et.state.directionalShadow,Pt.spotLights.value=et.state.spot,Pt.spotLightShadows.value=et.state.spotShadow,Pt.rectAreaLights.value=et.state.rectArea,Pt.ltc_1.value=et.state.rectAreaLTC1,Pt.ltc_2.value=et.state.rectAreaLTC2,Pt.pointLights.value=et.state.point,Pt.pointLightShadows.value=et.state.pointShadow,Pt.hemisphereLights.value=et.state.hemi,Pt.sunShadowMatrix.value=et.state.sunShadowMatrix,Pt.sunShadowCascade.value=et.state.sunShadowCascade,Pt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Pt.spotLightMatrix.value=et.state.spotLightMatrix,Pt.spotLightMap.value=et.state.spotLightMap,Pt.pointShadowMatrix.value=et.state.pointShadowMatrix),$.numLightProbeGrids=Oo(E.state.lightProbeGridArray),$.currentProgram=pe,$.uniformsList=null,pe}function mr(R,W,rt,$,et){let Mt=kt.get(R),Nt=Mt.currentProgram.id+","+$+","+et,At=Mt.programVariants.get(Nt);return At===void 0?(At=Ri(R,W,rt),Mt.programVariants.set(Nt,At)):(Mt.currentProgram=At,Mt.uniformsList=null,Mt.outputColorSpace=$,Mt.toneMapping=et),At}function rc(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=po.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Go(R,W){let rt=kt.get(R);rt.outputColorSpace=W.outputColorSpace,rt.batching=W.batching,rt.batchingColor=W.batchingColor,rt.instancing=W.instancing,rt.instancingColor=W.instancingColor,rt.instancingMorph=W.instancingMorph,rt.skinning=W.skinning,rt.morphTargets=W.morphTargets,rt.morphNormals=W.morphNormals,rt.morphColors=W.morphColors,rt.morphTargetsCount=W.morphTargetsCount,rt.numClippingPlanes=W.numClippingPlanes,rt.numIntersection=W.numClipIntersection,rt.vertexAlphas=W.vertexAlphas,rt.vertexTangents=W.vertexTangents,rt.toneMapping=W.toneMapping}function ko(R,W,rt,$,et){W.isScene!==!0&&(W=ye),Ht.resetTextureUnits();let Mt=W.fog,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?W.environment:null,At=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:me.workingColorSpace,gt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Vt=F.get($.envMap||Nt,gt),Zt=$.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pe=!!rt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pt=!!rt.morphAttributes.position,fe=!!rt.morphAttributes.normal,Oe=!!rt.morphAttributes.color,be=xi;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(be=v.toneMapping);let Re=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,dn=Re!==void 0?Re.length:0,Ot=kt.get($),yn=E.state.lights;if(Ut===!0&&(qt===!0||R!==z)){let Ge=R===z&&$.id===G;tt.setState($,R,Ge)}let Ee=!1,Ts=!1;$.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==yn.state.version||et.isBatchedMesh&&Ot.batching===!1||!et.isBatchedMesh&&Ot.batching===!0||et.isBatchedMesh&&Ot.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ot.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ot.instancing===!1||!et.isInstancedMesh&&Ot.instancing===!0||et.isSkinnedMesh&&Ot.skinning===!1||!et.isSkinnedMesh&&Ot.skinning===!0||et.isInstancedMesh&&Ot.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ot.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ot.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ot.instancingMorph===!1&&et.morphTexture!==null||Ot.envMap!==Vt||$.fog===!0&&Ot.fog!==Mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==Zt||Ot.vertexTangents!==pe||Ot.morphTargets!==Pt||Ot.morphNormals!==fe||Ot.morphColors!==Oe||Ot.morphTargetsCount!==dn||Ot.numLightProbeGrids!==Oo(E.state.lightProbeGridArray)?Ee=!0:(Ot.outputColorSpace!==At||Ot.toneMapping!==be)&&(Ts=!0):(Ee=!0,Ot.__version=$.version);let pn=Ot.currentProgram;(Ee===!0||Ts===!0)&&(pn=Ts===!0?mr($,W,et,At,be):Ri($,W,et),T&&$.isNodeMaterial&&T.onUpdateProgram($,pn,Ot));let oc=!1,is=!1,Rs=!1,_e=pn.getUniforms(),an=Ot.uniforms;if(pt.useProgram(pn.program)&&(oc=!0,is=!0,Rs=!0),$.id!==G&&(G=$.id,is=!0),oc||z!==R){pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(V,"projectionMatrix",R.projectionMatrix),_e.setValue(V,"viewMatrix",R.matrixWorldInverse);let Ze=_e.map.cameraPosition;Ze!==void 0&&Ze.setValue(V,ge.setFromMatrixPosition(R.matrixWorld)),Kt.logarithmicDepthBuffer&&_e.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,is=!0,Rs=!0)}if(Ot.needsLights&&(yn.state.sunShadowMap.length>0&&_e.setValue(V,"sunShadowMap",yn.state.sunShadowMap,Ht),yn.state.directionalShadowMap.length>0&&_e.setValue(V,"directionalShadowMap",yn.state.directionalShadowMap,Ht),yn.state.spotShadowMap.length>0&&_e.setValue(V,"spotShadowMap",yn.state.spotShadowMap,Ht),yn.state.pointShadowMap.length>0&&_e.setValue(V,"pointShadowMap",yn.state.pointShadowMap,Ht)),et.isSkinnedMesh){_e.setOptional(V,et,"bindMatrix"),_e.setOptional(V,et,"bindMatrixInverse");let Ge=et.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),_e.setValue(V,"boneTexture",Ge.boneTexture,Ht))}et.isBatchedMesh&&(_e.setOptional(V,et,"batchingTexture"),_e.setValue(V,"batchingTexture",et._matricesTexture,Ht),_e.setOptional(V,et,"batchingIdTexture"),_e.setValue(V,"batchingIdTexture",et._indirectTexture,Ht),_e.setOptional(V,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(V,"batchingColorTexture",et._colorsTexture,Ht));let qn=rt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&P.update(et,rt,pn),(is||Ot.receiveShadow!==et.receiveShadow)&&(Ot.receiveShadow=et.receiveShadow,_e.setValue(V,"receiveShadow",et.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=XM()),is){if(_e.setValue(V,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&NA(an,Rs),Mt&&$.fog===!0&&mt.refreshFogUniforms(an,Mt),mt.refreshMaterialUniforms(an,$,K,j,E.state.transmissionRenderTarget[R.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ge=C,Ze=0;for(let hi of E.state.lightProbeGridArray)hi.texture!==null&&(Ge.textures[Ze]=hi.texture,Ge.min[Ze]=hi.boundingBox.min,Ge.max[Ze]=hi.boundingBox.max,Ge.resolution[Ze]=hi.resolution,Ge.intensity[Ze]=hi.intensity,Ze++);for(let hi in Ge)Ge[hi].length=Ze;an.probesSH.value=Ge.textures,an.probesMin.value=Ge.min,an.probesMax.value=Ge.max,an.probesResolution.value=Ge.resolution,an.probesIntensity.value=Ge.intensity}po.upload(V,rc(Ot),an,Ht)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(po.upload(V,rc(Ot),an,Ht),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(V,"center",et.center),_e.setValue(V,"modelViewMatrix",et.modelViewMatrix),_e.setValue(V,"normalMatrix",et.normalMatrix),_e.setValue(V,"modelMatrix",et.matrixWorld),$.uniformsGroups!==void 0){let Ge=$.uniformsGroups;for(let Ze=0,hi=Ge.length;Ze<hi;Ze++){let Bf=Ge[Ze];Et.update(Bf,pn),Et.bind(Bf,pn)}}return pn}function NA(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function ns(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,W,rt){let $=kt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),kt.get(R.texture).__webglTexture=W,kt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:rt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let rt=kt.get(R);rt.__webglFramebuffer=W,rt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,rt=0){O=R,U=W,D=rt;let $=null,et=!1,Mt=!1;if(R){let At=kt.get(R);if(At.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(V.FRAMEBUFFER,At.__webglFramebuffer),q.copy(R.viewport),Z.copy(R.scissor),ct=R.scissorTest,pt.viewport(q),pt.scissor(Z),pt.setScissorTest(ct),G=-1;return}else if(At.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(At.__hasExternalTextures)Ht.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(At.__boundDepthTexture!==Zt){if(Zt!==null&&kt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let gt=R.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Mt=!0);let Vt=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[W])?$=Vt[W][rt]:$=Vt[W],et=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?$=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?$=Vt[rt]:$=Vt,q.copy(R.viewport),Z.copy(R.scissor),ct=R.scissorTest}else q.copy(ot).multiplyScalar(K).round(),Z.copy(Bt).multiplyScalar(K).round(),ct=St;if(rt!==0&&($=b),pt.bindFramebuffer(V.FRAMEBUFFER,$)&&pt.drawBuffers(R,$),pt.viewport(q),pt.scissor(Z),pt.setScissorTest(ct),et){let At=kt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,rt)}else if(Mt){let At=W;for(let gt=0;gt<R.textures.length;gt++){let Vt=kt.get(R.textures[gt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+gt,Vt.__webglTexture,rt,At)}}else if(R!==null&&rt!==0){let At=kt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,At.__webglTexture,rt)}G=-1};function bs(R){let W=kt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=Kt.textureFormatReadable(R.format),W.__typeReadable=Kt.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,rt,$,et,Mt,Nt,At=0){if(!(R&&R.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(gt=gt[Nt]),Array.isArray(gt)&&(gt=gt[0]),gt){let Vt=pt.getBoundFramebuffer(V.READ_FRAMEBUFFER);pt.bindFramebuffer(V.READ_FRAMEBUFFER,gt);try{let Zt=R.textures[At],pe=Zt.format,Pt=Zt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+At);let fe=bs(Zt);if(fe.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-$&&rt>=0&&rt<=R.height-et&&V.readPixels(W,rt,$,et,ft.convert(pe),ft.convert(Pt),Mt)}finally{pt.bindFramebuffer(V.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,W,rt,$,et,Mt,Nt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(gt=gt[Nt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(W>=0&&W<=R.width-$&&rt>=0&&rt<=R.height-et){let Vt=pt.getBoundFramebuffer(V.READ_FRAMEBUFFER);pt.bindFramebuffer(V.READ_FRAMEBUFFER,gt);let Zt=R.textures[At],pe=Zt.format,Pt=Zt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+At);let fe=bs(Zt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(W,rt,$,et,ft.convert(pe),ft.convert(Pt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(V.READ_FRAMEBUFFER,Vt);let be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Xd(V,be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Oe),V.deleteSync(be),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,rt=0){let $=Math.pow(2,-rt),et=Math.floor(R.image.width*$),Mt=Math.floor(R.image.height*$),Nt=W!==null?W.x:0,At=W!==null?W.y:0;Ht.setTexture2D(R,0),pt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,Nt,At,et,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(R,W,rt=null,$=null,et=0,Mt=0){let Nt,At,gt,Vt,Zt,pe,Pt,fe,Oe,be=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(rt!==null)Nt=rt.max.x-rt.min.x,At=rt.max.y-rt.min.y,gt=rt.isBox3?rt.max.z-rt.min.z:1,Vt=rt.min.x,Zt=rt.min.y,pe=rt.isBox3?rt.min.z:0;else{let _e=Math.pow(2,-et);Nt=Math.floor(R.width*_e),At=Math.floor(R.height*_e),R.isDataArrayTexture?gt=be.depth:R.isData3DTexture?gt=Math.floor(be.depth*_e):gt=1,Vt=0,Zt=0,pe=0}$!==null?(Pt=$.x,fe=$.y,Oe=$.z):(Pt=0,fe=0,Oe=0);let Re=ft.convert(W.format),dn=ft.convert(W.type),Ot;W.isData3DTexture?(Ht.setTexture3D(W,0),Ot=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ht.setTexture2DArray(W,0),Ot=V.TEXTURE_2D_ARRAY):(Ht.setTexture2D(W,0),Ot=V.TEXTURE_2D),pt.activeTexture(V.TEXTURE0),pt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),pt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),pt.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let yn=pt.getParameter(V.UNPACK_ROW_LENGTH),Ee=pt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ts=pt.getParameter(V.UNPACK_SKIP_PIXELS),pn=pt.getParameter(V.UNPACK_SKIP_ROWS),oc=pt.getParameter(V.UNPACK_SKIP_IMAGES);pt.pixelStorei(V.UNPACK_ROW_LENGTH,be.width),pt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be.height),pt.pixelStorei(V.UNPACK_SKIP_PIXELS,Vt),pt.pixelStorei(V.UNPACK_SKIP_ROWS,Zt),pt.pixelStorei(V.UNPACK_SKIP_IMAGES,pe);let is=R.isDataArrayTexture||R.isData3DTexture,Rs=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let _e=kt.get(R),an=kt.get(W),qn=kt.get(_e.__renderTarget),Ge=kt.get(an.__renderTarget);pt.bindFramebuffer(V.READ_FRAMEBUFFER,qn.__webglFramebuffer),pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ze=0;Ze<gt;Ze++)is&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(R).__webglTexture,et,pe+Ze),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(W).__webglTexture,Mt,Oe+Ze)),V.blitFramebuffer(Vt,Zt,Vt+Nt,Zt+At,Pt,fe,Pt+Nt,fe+At,V.DEPTH_BUFFER_BIT,V.NEAREST);pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||kt.has(R)){let _e=kt.get(R),an=kt.get(W);pt.bindFramebuffer(V.READ_FRAMEBUFFER,Q),pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let qn=0;qn<gt;qn++)is?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_e.__webglTexture,et,pe+qn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_e.__webglTexture,et),Rs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,an.__webglTexture,Mt,Oe+qn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,an.__webglTexture,Mt),et!==0?V.blitFramebuffer(Vt,Zt,Vt+Nt,Zt+At,Pt,fe,Pt+Nt,fe+At,V.COLOR_BUFFER_BIT,V.NEAREST):Rs?V.copyTexSubImage3D(Ot,Mt,Pt,fe,Oe+qn,Vt,Zt,Nt,At):V.copyTexSubImage2D(Ot,Mt,Pt,fe,Vt,Zt,Nt,At);pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Rs?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ot,Mt,Pt,fe,Oe,Nt,At,gt,Re,dn,be.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Ot,Mt,Pt,fe,Oe,be.width,be.height,gt,Re,be.data):V.texSubImage3D(Ot,Mt,Pt,fe,Oe,Nt,At,gt,Re,dn,be):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,Pt,fe,Nt,At,Re,dn,be.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,Pt,fe,be.width,be.height,Re,be.data):V.texSubImage2D(V.TEXTURE_2D,Mt,Pt,fe,Nt,At,Re,dn,be);pt.pixelStorei(V.UNPACK_ROW_LENGTH,yn),pt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee),pt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ts),pt.pixelStorei(V.UNPACK_SKIP_ROWS,pn),pt.pixelStorei(V.UNPACK_SKIP_IMAGES,oc),Mt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Ot),pt.unbindTexture()},this.initRenderTarget=function(R){kt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){U=0,D=0,O=null,pt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var ZM={sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]};function Fp(i,t,e){for(let[r,o]of Object.entries(ZM)){let a=e&&o.length>4?o.filter((A,c)=>c%2===0||c===o.length-1):o,l=e?r==="sleeve"?10:6:12;i[r]=new Gs(a.map(([A,c])=>new Tt(c,A-.5)),l)}let n=i.arm.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){let o=n.getY(r)+.5,a=.66+.4*Math.sin(Math.PI*(.12+.88*o));s.fill(a,r*3,r*3+3)}i.arm.setAttribute("color",new Yt(s,3)),t.arm=new we({vertexColors:!0})}import{at as Lp,road as Io,length as Np}from"./race.js";var ys=40,Mi=new Float32Array(Np/ys*4);for(let i=0;i<Mi.length;i+=4){let t=i/4*(ys/5)*3,e=Io[t],n=e,s=Io[t+1],r=s;for(let o=t+3;o<=t+ys/5*3;o+=3)e=Math.min(e,Io[o]),n=Math.max(n,Io[o]),s=Math.min(s,Io[o+1]),r=Math.max(r,Io[o+1]);Mi[i]=e,Mi[i+1]=s,Mi[i+2]=n,Mi[i+3]=r}function Up(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,l=Math.floor((a-320)/ys)*ys;for(let A=l;A<=a+320;A+=ys){let c=Math.max(0,Math.min(Mi.length-4,A/ys*4));if(t<Mi[c]-n||e<Mi[c+1]-n||t>Mi[c+2]+n||e>Mi[c+3]+n)continue;let h=Math.min(320,A-a+ys-s);for(let u=Math.max(-320,A-a);u<=h;u+=s){if(Math.abs(u)<r)continue;let f=i+u;if(o&&(f<0||f>Np))continue;let d=t-Lp(f,0),g=e-Lp(f,1);if(d*d+g*g<n*n)return!1}}return!0}function Pp(i,t,e){return Up(i,t,e,7,5,15,!1)}function Op(i,t,e){return Up(i,t,e,11,10,20,!0)}function au(i,t){let e=(i-1)**2*6,n=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<i;r++)for(let o=1;o<i;o++){let a=r*i+o;n[s++]=a-i-1,n[s++]=a-1,n[s++]=a,n[s++]=a-i-1,n[s++]=a,n[s++]=a-i}return t&&n.set(t,e),n}var ql=128*28.06,Jl=5900;function jM(i){let t=new Set;for(let e=0;e<=65e3;e+=500){let n=i(e,0),s=i(e,1),r=Math.ceil((n-Jl)/ql-.5),o=Math.floor((n+Jl)/ql-.5),a=Math.ceil((s-Jl)/ql-.5),l=Math.floor((s+Jl)/ql-.5);for(let A=a;A<=l;A++)for(let c=r;c<=o;c++)t.add(A*32+c)}return(e,n)=>t.has(n/128*32+e/128)}var $M=[3363633,7569482,9078900,11842474].map(i=>new vt(i));function Gp(i,t,e){let n=t?4:2,s=128/n+1,r=s*s,o=jM(e),a=new Yt(au(s),1),l=new Yt(new Int16Array(2*r),2),A=new Float32Array(r);function c(h,u){let f=new Ft,d=new Float32Array(r*3),g=t?null:new Float32Array(r*2),p=t?null:new Float32Array(r*3),m=0;for(let y=0;y<=128;y+=n)for(let C=0;C<=128;C+=n){let _=i[(u+y)*640+(h+C)/2];if(A[m]=_,d[3*m]=(h+C)*28.06,d[3*m+1]=_,d[3*m+2]=(u+y)*28.06,!t){g[2*m]=(h+C-255.5)/2048,g[2*m+1]=1-(u+y+.5)/1024;let E=$M[_>2520?3:_>2080?2:_>1660?1:0],I=.74+.4*Math.random();p[3*m]=E.r*I,p[3*m+1]=E.g*I,p[3*m+2]=E.b*I}m++}f.setAttribute("position",new Yt(d,3)),g&&f.setAttribute("uv",new Yt(g,2)),p&&f.setAttribute("color",new Yt(p,3));let x=o(h,u);return f.setIndex(x?a.clone():a),f.computeVertexNormals(),x||f.setAttribute("ridgeDelta",l),{geometry:f,detailed:x}}return{cols:s,step:n,elevation:A,tile:c}}function Qa(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function ir(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),l=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let c=e,h=0;c<A;c+=a,h+=6){let u=1/0,f=1/0,d=1/0,g=-1/0,p=-1/0,m=-1/0,x=Math.min(A,c+a);for(let y=c;y<x;y++){let C=o[y],_=C*3,E=s[_],I=s[_+1],M=s[_+2];u=Math.min(u,E),g=Math.max(g,E),d=Math.min(d,M),m=Math.max(m,M);let B=r?r[C*2]/16:0,v=r?r[C*2+1]/16:0;f=Math.min(f,I+Math.min(0,B,v)),p=Math.max(p,I+Math.max(0,B,v))}l[h]=u,l[h+1]=f,l[h+2]=d,l[h+3]=g,l[h+4]=p,l[h+5]=m}return function({planes:h}){let u=0,f=l.length;for(;u<f&&Qa(l,u,h);)u+=6;for(;f>u+6&&Qa(l,f-6,h);)f-=6;let d=Math.min(n,u/6*a);i.setIndex(t),i.setDrawRange(e+d,Math.min(n,f/6*a)-d)}}import{wheelRadius as Fa}from"./gearing.js";function zp(i,t){let e=i.steerLoad??i.bank*9.81,n=(i.steerLoad==null?t:0)+e/Math.max(12,i.v*i.v);return Math.max(-.36,Math.min(.36,Math.atan(n*1.02)))}var vi=new L(0,Fa,-.51),kp=new L(0,.868,-.395).sub(vi).normalize();function Hp(){let i=new ve,t=new L,e=new ve;function n(A){i.setFromAxisAngle(kp,Math.atan2(Math.sin(A),kp.y*Math.cos(A))),t.copy(vi).applyQuaternion(i).negate().add(vi)}function s(A){return A.applyQuaternion(i).add(t)}function r(A,c=0){return c>=1?A:A.premultiply(c>0?e.identity().slerp(i,1-c):i)}let o=new L,a={x:0,z:0,yaw:0,rearX:0,rearZ:0,pitch:0,lift:0};function l(A,c,h){if(i.y===0)return a.x=a.rearX=-h*A,a.z=vi.z,a.rearZ=-vi.z,a.pitch=a.yaw=0,a.lift=h*(1-c),a;o.set(1,0,0).applyQuaternion(i);let u=c*o.x-A*o.y,f=A*o.x+c*o.y,d=o.z,g=Fa-h,p=Fa*c,m=Math.sqrt(u*u+d*d),x=h*(c-1),y=p-g*m-h,C=vi.z+g*f*d/m,_=(y-x)/(C+vi.z),E=1/Math.sqrt(1+_*_),I=_*E,M=E*f-I*d,B=I*f+E*d,v=g*M/Math.sqrt(u*u+B*B);a.x=v*u-Fa*A,a.z=vi.z*E+p*I+v*B,a.yaw=Math.atan2(-B,u);let w=Math.sqrt(c*c+A*A*I*I),T=g*A*E/w;return a.rearX=T*c-Fa*A,a.rearZ=-vi.z*E+p*I+T*A*I,a.pitch=Math.atan(_),a.lift=h-p*E-vi.z*I+g*w,a}return{rotation:i,offset:t,turn:n,point:s,orient:r,contact:l}}function La(i,t,e,n){let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+n,i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)}}function tv(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new un(i);return n.anisotropy=2,n}function Vp(i,t,e){let n=tv();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,l){r.call(this,a,l),a.uniforms.bikeInk={value:n};let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)},La(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function xo(i,t){let e=new Hs;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function cu(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),l=i.index.array,A=(n.length-1)*(e/s)*6,c=new l.constructor(l.length+a*A);c.set(l);let h=l.length;for(let u=0;u<a;u++)for(let f=1;f<n.length;f++){let d=(u*t+n[f-1])*o,g=(u*t+n[f])*o;for(let p=0;p<e;p+=s){let m=r?p+s:(p+s)%e;c.set(r?[d+p,d+m,g+p,g+p,d+m,g+m]:[d+p,g+p,g+m,g+m,d+m,d+p],h),h+=6}}i.setIndex(new Yt(c,1)),i.setDrawRange(0,l.length),i.userData.shadowStart=l.length,i.userData.shadowIndices=A}function Kp(i){cu(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),cu(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function Xl(i,t,e,n){let s=i.geometry;cu(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,l;i.onBeforeShadow=()=>{l=s.drawRange.count,s.setDrawRange(o,Math.round(l/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,l)}import{spectatorZone as ev}from"./summit.js";function Yp(i,t,e){let n=[],s=[],r=[],o=[],a=new vt(11252149),l=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(y=>y.map(C=>new vt(C))),A=new L;function c(y,C){return new L(C*(t(y)-.24),0,0).applyMatrix4(i(y))}function h(y,C,_,E,I,M,B){A.lerpVectors(y,C,_);let v=E/Math.hypot(C.z-y.z,C.x-y.x);n.push(A.x+(y.z-C.z)*v,A.y+I,A.z+(C.x-y.x)*v),s.push(M.r*B,M.g*B,M.b*B)}function u(y){let C=n.length/3-1;r.push(C-y-1,C-y,C,C-y-1,C,C-1)}let f=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function d(y,C,_){for(let E=0;E<=1;E++)for(let I=0;I<f.length;I++){let[M,B,v]=f[I];h(y,C,E,_*M,B,a,v),E&&I&&u(f.length)}}function g(y,C,_,E,I,M){let B=.65+.12*Math.sin(I);for(let v=0;v<3;v++)for(let w=0;w<=6;w++){let T=(v+w/6)/3,b=.19+T*1.62,Q=Math.sin(T*27+I)+.45*Math.cos(T*48+I),N=.047*Math.sin(I*5)*(T-.5),U=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*Q,.86+N,.88],[-.042+.013*Q,1-B+.018*Q+N,.81],[-.044+.013*Q,.986-B+.018*Q+N,.59]];for(let D=0;D<U.length;D++){let[O,G,z]=U[D];h(b<=1?y:C,b<=1?C:_,b<=1?b:b-1,E*O,G,M[E<0?v:2-v],z*(1-.09*Q)),D&&w&&u(U.length)}}}for(let y=-16;y<e;y+=4){if(y>=0&&!ev(y))continue;let C=r.length;for(let _ of[-1,1]){let E=Array.from({length:5},(B,v)=>c(y+v,_));for(let B=0;B<4;B++)d(E[B],E[B+1],_);let I=Math.sin(y*39.71+_*7.6)*43831,M=I-Math.floor(I);M<.135&&g(E[1],E[2],E[3],_,y,l[M<.085?0:M<.115?1:2])}o.push({s:y,first:C,end:r.length})}let p=new Ft;p.setAttribute("position",new xt(n,3)),p.setAttribute("color",new xt(s,3)),p.setIndex(r),p.computeVertexNormals();let m=new Xt(p,new Be({side:oe,vertexColors:!0,shininess:36,specular:3422267}));m.receiveShadow=!0,m.frustumCulled=!1;let x;return m.updateRange=y=>{let C=Math.floor(y/4)*4;if(C===x)return;x=C;let _=p.index.count,E=0;for(let I of o)Math.abs(I.s-C)<=48&&(_=Math.min(_,I.first),E=I.end);m.visible=E>_,p.setDrawRange(_,Math.max(0,E-_))},m}function Wp(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[l,A,c,h]of e){let u=new vt(h);for(let[f,[d,g]]of o.entries()){let p=n.length/3,m=f===7?p-7:p+1;n.push(A*d,l,c*g+85e-5*Math.sin(135*l+d*3)),s.push(u.r,u.g,u.b),p>=8&&r.push(p-8,p,m-8,m-8,p,m)}}let a=i.gelPacket=new Ft;a.setAttribute("position",new xt(n,3)),a.setAttribute("color",new xt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Be({vertexColors:!0,shininess:47,specular:5460057})}var sr=new An,lu=new ve,Au=new ve,qp=new ve,Co=new L,nv=[.55,.854,1.157],hu=[.036,.044,.039];function Jp(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)uu(n,r,0,e)}function uu(i,t,e,n){let s=nv[t];lu.setFromEuler(sr.set(i.pitch,i.twist,i.roll,"ZXY"));let r=hu[t]+e*(.108-hu[t]);return Co.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(lu),Co.x+=i.sway,Co.y+=1.063+i.lift,Co.z+=.166-i.shift,Au.copy(lu).multiply(qp.setFromEuler(sr.set(.08,s,-.06*(t-1),"XYZ"))),n&&fu(n,Co,0,0,r/.108),Co}function fu(i,t,e,n,s){Au.slerp(qp.setFromEuler(sr.set(1.42,0,0,"XYZ")),e),sr.setFromQuaternion(Au,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,sr.x,sr.y,sr.z)}function Xp(i,t){return t+(1-t)*hu[i]/.108}function Zp(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),l=t(o,a);if(l==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let c=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,h=e.getUint8(s+6)/10,u=Math.min(.92,.13*h);n.get(A).push({s:r,x:o,z:a,y:l-u,height:h+u,width:e.getUint8(s+7)/10,turn:c*Math.PI,flip:c<.5?-1:1,kind:2+Math.floor(c*157)%2,light:.78+.28*(c*33%1)})}return n}async function jp(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function $p(i,t,e){let n=[],s=[];for(let[A,c]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,c.length*12]),n.push(...c));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,l=a.array.slice();return r.frustumCulled=!1,(A,c)=>{let h=0;for(let[u,f,d,g]of s)Math.abs(u-A)>2||Math.abs(f-c)>2||(a.array.set(l.subarray(d,d+g),h),h+=g);r.visible=h>0,o.setDrawRange(0,h),h&&(a.clearUpdateRanges(),a.addUpdateRange(0,h),a.needsUpdate=!0)}}function iv(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function t0(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return iv(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function e0(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,l=Object.entries(a).map(([g,p])=>{let m=new p.array.constructor((r+s.length)*p.itemSize);return m.set(p.array),i.setAttribute(g,new Yt(m,p.itemSize)),[m,p.itemSize]});for(let g=0;g<s.length;g++){let p=s[g],m=p&127,x=p>>>12&127,y=m&1,C=(x&1)*((m>>1)+(x>>1)&1?-1:1),_=(m-y+(x-C)*65)/2,E=(m+y+(x+C)*65)/2,I=r+g;o[m+129*x]=I;for(let[B,v]of l)for(let w=0;w<v;w++){let T=(B[v*_+w]+B[v*E+w])*.5;B[v*I+w]=B instanceof Int16Array?Math.round(T):T}let M=(p>>24)*.25;a.position.array[I*3+1]+=M,a.ridgeDelta.array[I*2]-=M*16}let A=i.index.array,c=new Uint16Array(A.length+6*s.length),h=0;function u(g,p,m){c[h++]=g,c[h++]=p,c[h++]=m}function f(g,p){return o[g+p+64*(Math.floor(g/65)+Math.floor(p/65))]}function d(g,p,m,x,y,C){if(!x&&!y&&!C)return u(g,p,m);if(!x||C&&!y)return d(p,m,g,y,C,x);u(g,x,C||m),C?(u(x,p,y),u(y,m,C),u(x,y,C)):y?(u(x,p,y),u(x,y,m)):u(x,p,m)}for(let g=0;g<A.length;g+=3){let p=A[g],m=A[g+1],x=A[g+2];d(p,m,x,f(p,m),f(m,x),f(x,p))}if(h!==c.length)throw Error("Inconsistent crest edges");i.setIndex(new Yt(c,1))}import{wheelRadius as DA}from"./gearing.js";function on(i,t,e){let n=t*i.itemSize,s=e*i.itemSize,r=i.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(n,r.start),r.count=o-r.start}else{let o=i.instanceSpan??={start:0,count:0};o.start=n,o.count=s-n,i.updateRanges.push(o)}i.needsUpdate=!0}function du(i,t){i.instanceMatrix.count!==t&&(n0(i.instanceMatrix,t),n0(i.instanceColor,t))}function n0(i,t){let e=t*i.itemSize,n=new Float32Array(e);n.set(i.array.subarray(0,e)),i.array=n,i.count=t}import{wheelRadius as sv}from"./gearing.js";function rv(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*sv)))}function i0(i,t=1){let n=new Ii(.05,1,i?16:32).rotateY(Math.PI/2),s=new In(new Float32Array(128/t*3),3,!1,t).setUsage(We);n.setAttribute("spokeParams",s);let r=new Fe({transparent:!0,depthWrite:!1,side:oe,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Gi(n,r,128);o.instanceMatrix.setUsage(We),o.frustumCulled=!1,o.count=0;let a,l=1/60;function A(u){o.count=0,a==null||u<a?l=1/60:u>a&&(l=u-a),a=u}function c(u,f,d){if(o.count%t===0){let g=o.count/t,p=d?24:20,m=Math.fround(rv(f,l,p));(s.getY(g)!==p||s.getZ(g)!==m)&&(s.setXYZ(g,d?.289:i?.317:.282,p,m),on(s,g,g+1))}o.setMatrixAt(o.count++,u)}function h(){o.visible=o.count>0,o.visible&&on(o.instanceMatrix,0,o.count)}return{mesh:o,reset:A,add:c,finish:h}}import{bikeHeading as ov}from"./handling.js";import{riderWindow as av}from"./field-order.js";import{at as yo,direction as Zl,shoulder as s0,clamp as Eo,angle as o0}from"./race.js";function pu(i){return ov(i.crossSpeed,i.v,!!i.id)}function a0(i,t,e){return i===null?t:t+Eo(o0(i-t)*Math.exp(-e*16),-.024,.024)}function c0(i,t,e){let n=Eo(i,-.48,.48)+(t||0);return Eo(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var ri=i=>{let t=Eo(i,0,1);return t*t*(3-2*t)},_o=1.35;function cv(i,t){let e=t>0?Math.min(4-_o,t*.4):0;return ri((i+_o+e)/(_o-1+.35*e))}function l0(){let i={},t,e=0;return function(s,r,o,a){if(a<.001)return t=void 0,e=0,0;let l=s.p;av(s,r,-4,7,i);let A=0;for(let d=i.first;d<r.length;d++){let g=r[d];if(g.previous<i.back)break;if(g===l||g.finish)continue;let p=g.s-l.s;if(p<=-4||p>=7)continue;let m=Math.abs(g.x-l.x);if(m>=1.45)continue;let x=p<0?cv(p,g.v-l.v):ri((7-p)/3.5);if(!x)continue;let y=ri((1.45-m)/.76);if(A=Math.max(A,x*y),A===1)break}if(t===void 0||Math.abs(t-A)<1e-4&&Math.abs(e)<.001)return e=0,t=A,t*a;let c=A>t?8:3,h=Math.exp(-c*o),u=t-A,f=e+c*u;return t=Eo(A+(u+o*f)*h,0,1),e=(e-c*o*f)*h,t*a}}function r0(i,t){return t<-.65||t>4?0:ri((i+4.5)/2.5)*ri((3-i)/2)*ri((t+.18)/.7)*ri((4-t)/1.35)}function A0(){let i=new L,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:l}=r,A=a.s,c=!t,h=0,u=0;for(let Q of l){if(Q===a||Q.finish)continue;let N=Q.s-A;if(N<-6||N>3)continue;let U=Q.x-a.x;t<=0&&(h=Math.max(h,r0(N,-U))),t>=0&&(u=Math.max(u,r0(N,U)))}c&&(t=h-u>=a.x*.38?1:-1);let f=Math.max(0,s0(A)-.68-t*a.x),d=Math.abs(o0(Zl(A+5)-Zl(A-5))),g=Math.max(t===1?u:h,ri((2.6-f)/2.2),ri((d-.21)/.72)),p=c?1:1-Math.exp(-o*(g>e?10:2.4));if(e+=(g-e)*p,r.rear)return 0;let m=ri((1.05-s.aspect)/.65),x=2.75+m*1.28+.82*e,y=t*Math.min(f,2.68)*(1-.89*e),C=Math.sqrt(x*x-y*y),_=Math.max(0,A-C),E=Zl(_),I=s0(_)-.61,M=Eo(a.x+y,-I,I),B=C-(A-_);s.position.set(yo(_,0)+M*Math.cos(E)+B*Math.sin(E),yo(_)+1.23+1.64*e,yo(_,1)-M*Math.sin(E)+B*Math.cos(E));let v=Zl(A),w=.32*(1-m)*(1-e);i.set(yo(A,0)+a.x*Math.cos(v)-w*Math.sin(v),yo(A)+.91+.31*e,yo(A,1)-a.x*Math.sin(v)-w*Math.cos(v));let T=Math.hypot(s.position.x-i.x,s.position.z-i.z),b=ri((2.85-T)/1.9);return s.position.y+=2.65*b,i.y-=.36*b,s.lookAt(i),t}}import{at as gu,direction as lv,roadSlope as Av}from"./race.js";function Na(i,t,e,n,s=gu(e,0),r=gu(e,1)){let o=lv(e);i[t]=s+n*Math.cos(o),i[t+1]=gu(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function Ua(i,t,e,n,s=0,r=Av(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function h0(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(c){let h=(c-s)/2;return Number.isInteger(h)&&h>=0&&h<r?h*17:-1}function l(c){let h=a(c);if(h<0)return e(c);if(o[h+15])return t.fromArray(o,h);let u=e(c);return u.toArray(o,h),u}function A(c){let h=a(c);return h<0?n(c):o[h+16]||=n(c)}return{frame:l,edge:A}}import{at as mu,direction as hv,roadSlope as uv}from"./race.js";var _s=65040,jl=hv(65e3),$l=24,u0=(Math.PI+jl)*$l,f0=uv(65e3);function d0(i,t,e=0,n=0,s=0){let r=jl-Math.min(t,u0)/$l,o=Math.max(0,t-u0),a=Math.max(0,t-22),l=f0*(t-t*t/48)-.0014*a*a,A=f0*(1-t/24)-.0028*a;i.position.set(mu(65e3,0)+$l*(Math.cos(jl)-Math.cos(r))+e*Math.cos(r),mu(65e3)+l,mu(65e3,1)+$l*(Math.sin(r)-Math.sin(jl))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function p0(i,t,e){let n=Math.min(1,Math.max(0,(t-(_s-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}import{gears as Iu}from"./gearing.js";function g0(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,l=-1;for(let A of t){if(A===e||!r[A.id])continue;let c=(A.s-e.s)*n;if(c>3.3+(i===A.id?.4:0))continue;let h=A.x-e.x-s*.68,u=c+(o?o.bike[A.id]:.27*h*h)-(i===A.id?.62:0);u<a&&(a=u,l=A.id)}return i=l,l}}function m0(i,t,e,n,s){let r=i.carbonFrame,o=new Ft,a=Iu.map((p,m)=>i.driveChain.userData.select(m));a.push(i.driveChain);let l=r.attributes.position.count,A=l+Math.max(...a.map(p=>p.attributes.position.count)),c=["position","normal"];for(let p of[...c,"color"]){let m=new Float32Array(A*3);m.set(r.attributes[p].array),o.setAttribute(p,new Yt(m,3))}let h=o.attributes.color,u=new Uint8Array(A);u.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Yt(u,1));for(let p=l;p<A;p++)h.setXYZ(p,.37,.4,.45);let f=r.index.count,d=new Uint16Array(f+Math.max(...a.map(p=>p.index.count)));d.set(r.index.array),o.setIndex(new Yt(d,1)),o.userData.shadowIndices=f;let g=-1;o.userData.setGear=p=>{let m=Iu[p]?p:Iu.length;if(g===m)return;g=m;let x=a[m],y=n[m]??s;for(let C=0;C<c.length;C++){let _=c[C],E=o.attributes[_];E.array.set(y[C],e*3),E.array.set(x.attributes[_].array,l*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(A-e)*3),E.needsUpdate=!0}for(let C=0;C<x.index.count;C++)d[f+C]=l+x.index.array[C];o.index.clearUpdateRanges(),o.index.addUpdateRange(f,x.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,f+x.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=Pa(t.carbonFrame)}function Pa(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var I0=new Map;function Bi(i){let t=I0.get(i);return t||(t=new vt(i),I0.set(i,t)),t}function x0(i,t,e){let n=t*3;return i[n]===Math.fround(e.r)&&i[n+1]===Math.fround(e.g)&&i[n+2]===Math.fround(e.b)}function C0(i,t,e){let n=Bi(e);i.instanceColor&&x0(i.instanceColor.array,t,n)||(i.setColorAt(t,n),on(i.instanceColor,t,t+1))}function y0(i,t,e){let n=Bi(e);x0(i.array,t,n)||(i.setXYZ(t,n.r,n.g,n.b),on(i,t,t+1))}function xu(i,t,e){i.array[t]!==e&&(i.setX(t,e),on(i,t,t+1))}import{unpack as mv}from"./packed.js";var fv=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],_0=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let l=-2;l<=2;l++)_0.set(i-n+2*l,{row:r,offset:o,width:a,j:l})});function E0(i,t,e){let n=_0.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var dv={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Mo={value:null};function M0(){if(Mo.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",fv.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],l=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,c)=>{t.save(),t.translate((c-(r.length-1)/2)*l,(n()-.5)*7),t.rotate((n()-.5)*.12);let h=dv[A==="\xC9"?"E":A].split(" ");for(let u=0;u<5;u++){t.lineWidth=u===0?12:3+n()*6,t.globalAlpha=u===0?.68:.39,t.strokeStyle=a;for(let f of h){t.beginPath();for(let d=0;d<f.length;d+=2){let g=(+f[d]-1)*l*.315+(n()-.5)*6,p=(+f[d+1]-1.5)*22+(n()-.5)*5;t.lineTo(g,p)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new un(i);s.colorSpace=Ie,s.anisotropy=2,Mo.value=s}var v0=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as Cu,direction as pv,section as gv,verge as B0}from"./race.js";var S0=[0,.208,.472,.697,1],vo=[-20,15,14],Es=96,Ms=1024,yu=407,vs=12;function w0(i,t,e){let n=gv(i),s=B0[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(B0[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,l=pv(a),A=t*(6.65+o()*7.5),c=Cu(a,0)+A*Math.cos(l),h=Cu(a,1)-A*Math.sin(l);if(!Pp(a,c,h))return;let u=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),f=7.6+o()*10.5,d=f*((u<2?.41:.54)+.24*o()),g=o()*Math.PI;return{s:a,x:c,z:h,y:(e(c,h)??Cu(a))-.9,kind:u,height:f,width:d,turn:g,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function b0(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,l=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(l),a%=1,l%=1,((1-l)*((1-a)*i[o]+a*i[o+1])+l*((1-a)*i[o+49]+a*i[o+50]))/20}}var _u=`
attribute vec3 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
varying float pavementMetres, markingStyle, edgeInset;
`,Eu=`
vChalk=chalkPlace;
pavementMetres=uv.y*5.;
markingStyle=roadPlace.z;
edgeInset=roadPlace.x;
canopyUV=vec2(uv.x*5.,roadPlace.y)*vec2(1./${vs}.,1./640.)+vec2(.5,0.);
`,Mu=v0+`
varying vec2 canopyUV;
varying float pavementMetres, markingStyle, edgeInset;
uniform sampler2D forestShade;
float roadLateral(){ return (canopyUV.x-.5)*${vs}.; }
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;async function T0(){try{let i=new Uint8Array(await mv("canopy.bin")),t=Es*Ms*yu/8;if(i.length<=t||(i.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:i.subarray(0,t),ground:i.subarray(t)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function R0(i,t){let e=t>=4*Ms?1:2,n=Es*Ms/e,s=new Uint8Array(n*4),r=new Qe(s,Es,Ms*4/e,Ve);r.wrapT=ze,r.generateMipmaps=!0,r.magFilter=ue,r.minFilter=Ne,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(l,A){if(!i||Math.abs(A)>=vs/2||l<1||l>=65e3)return 0;let c=Math.floor((A/vs+.5)*Es),h=Math.floor(l*Ms/160),u=0;for(let f=-4;f<=4;f+=2){let d=(h+f)*Es+c;u+=i[d>>3]>>(d&7)&1}return u*.2*Math.min(1,vs/2-Math.abs(A))},update(l){if(!(!i||l===a)){a=l;for(let A=l-1;A<=l+2;A++){let c=A&3;if(o[c]===A)continue;o[c]=A;let h=c*n;if(A<0||A>=yu)s.fill(0,h,h+n);else for(let u=0;u<Ms;u+=e){let f=(A*Ms+u)*Es/8;for(let d=0;d<Es/8;d++){let g=i[f++];for(let p=0;p<8;p++)s[h++]=(g>>p&1)*255}}r.needsUpdate=!0}}}}}var vu=Ae.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function D0(i,t){i.uniforms.chalkMap=Mo,i.uniforms.forestShade={value:t},i.vertexShader=_u+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Eu),i.fragmentShader=Mu+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+vu)}import{at as Bo,direction as Iv,roadSlope as xv}from"./race.js";function Cv(i,t=new re){let e=Iv(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=vo;return t.set(n,-s,r,Bo(i,0),0,xv(i),o,Bo(i),-s,-n,a,Bo(i,1),0,0,0,1).invert()}function Q0(i,t){let e=new re,n=new L,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,c){if(Cv(A,e),r.leafCentre.value=A,r.leafStrength.value=c?.31:.89,!t)for(let h=0;h<9;h++){let u=(h-4)*4,f=A+u;if(f<0||f>65e3){s[h*2]=s[h*2+1]=0;continue}n.set(Bo(f,0),Bo(f),Bo(f,1)).applyMatrix4(e),s[h*2]=n.x,s[h*2+1]=n.y-u}}let a=new WeakSet;function l(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let c=A.onBeforeCompile,h=A.customProgramCacheKey();A.customProgramCacheKey=()=>h+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(u,f){c.call(this,u,f),Object.assign(u.uniforms,r),u.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${vs}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),u.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+u.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${vu}
      `)}}return{attach:l,update:o}}import{spectatorZone as yv}from"./summit.js";var F0=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],Oa={value:null},So={value:0},rr={value:1};function L0(){if(Oa.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;F0.forEach(([s,r,o,a,l],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let c=0;c<256;c+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(c,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[c,h]of[s,r].entries()){let u=Math.min(63,210/h.length);t.textAlign="center",t.fillStyle=c===0?a:l,t.font="italic 900 "+(c?83:74)+"px Arial";for(let[f,d]of[...h].entries())t.save(),t.translate(128+u*(f-(h.length-1)/2),78+c*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(d,0,0,u*.98),t.restore()}t.restore()}),Oa.value=new un(i),Oa.value.colorSpace=Ie}function N0(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:l,indices:A}=i,c=new L;for(let h=t;h<e;h+=4){let u=Math.floor(h/32),f=u%2?-1:1;if(h%32!==20||!yv(h)||h<14480||u%4===0)continue;let d=Math.min(...[15e3,37e3,65e3].map(C=>Math.abs(h-C)));if(d<8||[100,200,300,500].some(C=>Math.abs(C-d)<6))continue;let g=n(h),p=(u*5+Math.floor(u/5))%F0.length,m=2.31+.14*Math.sin(u*37),x=.15*Math.sin(u*11),y=f*(s(h)+.81);for(let C of[!1,!0]){let _=r.length/3;for(let E=0;E<4;E++){let I=E%2,M=Math.floor(E/2),B=(I-.5)*(C?1.08:.043),v=C?(M-.5)*.65:-1.19+M*.93,w=B*Math.cos(x)-v*Math.sin(x);c.set(y+.84*w,m+v*Math.cos(x)+B*Math.sin(x),f*.54*w+(C?.025:0)).applyMatrix4(g),r.push(...c.toArray()),l.push(...C?[.93,.91,.86]:[.26,.15,.07]),a.push(C?2:3,h,0,0),o.push((p%2+.017+.966*I)/2,(2-Math.floor(p/2)+.018+.964*M)/3)}A.push(_,_+1,_+2,_+2,_+1,_+3)}}}import{spectatorZone as _v}from"./summit.js";var Vn={value:0},qi={value:0},P0=new je({side:oe,vertexColors:!0});P0.onBeforeCompile=i=>{L0(),i.uniforms.signMap=Oa,i.uniforms.passing=So,i.uniforms.motion=rr,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=Vn,i.uniforms.courseWind=qi,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var Ev=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],U0=[0,1,0,2,0,3,0,0,4,2,0,5,0];function Mv(i){return Ev[U0[i%U0.length]]}function O0(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=new L;for(let u=t;u<e;u+=4){let f=Math.floor(u/32);if(!_v(u)||u%32!==4*((f*7+3)%5))continue;let d=f%2?1:-1,g=n(u),p=d*(s(u)+.48),m=new L(p,0,0).applyMatrix4(g),x=3.61+.43*Math.sin(f*43),y=Mv(f),C=y[0],_=C?2:4,E=C?12:6,I=y[4]||[0,1/3,2/3,1];i.shape("bar",12764871,p,x/2,0,.021,x,.021);for(let M=0;M<3;M++){let B=new vt(y[1+M]);for(let v=0;v<=E;v++)for(let w=0;w<=_;w++){let T=C?v/E:(M+v/E)/3,b=C?I[M]+(I[M+1]-I[M])*w/_:w/_,Q=r.length/3;c.set(p+d*T*1.47,x-.04-.96*b-.25*T*T,.36*T+.09*Math.sin(9*T)*T).applyMatrix4(g),r.push(c.x,c.y,c.z),o.push(T,b),a.push(d,f%19,m.x,m.z),l.push(B.r,B.g,B.b),v&&w&&A.push(Q-_-2,Q-1,Q,Q-_-2,Q,Q-_-1)}}}if(N0({pos:r,uv:o,wind:a,colors:l,indices:A},t,e,n,s),!r.length)return;let h=new Ft;for(let[u,f,d]of[["position",r,3],["uv",o,2],["wind",a,4],["color",l,3]])h.setAttribute(u,new xt(f,d));h.setIndex(A),i.add(new Xt(h,P0))}var G0=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function k0(i){Object.assign(i.uniforms,{raceStation:So,cheersEnabled:rr,cheerTime:Vn}),i.vertexShader=`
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
  `)}function H0(i){i.vertexColors=!0,i.onBeforeCompile=k0,i.map.anisotropy=4;let t=new Xr({depthPacking:Nh,map:i.map,alphaTest:i.alphaTest,side:oe});return t.onBeforeCompile=k0,t}var Nn=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function V0(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=[],h=new L;function u(d,g,p,m,x,y){let C=r.length/3,_=G0[i],E=new vt(16774893),I=_.length;for(let M=0;M<=2*I;M++){let B=M>>1,v=!(M%2),w=v?B===0?0:B===I?1:(_[B-1]+_[B])/2:_[B],T=d+8*(m?1-w:w),b=y*31+B,Q=v?b-1:b,N=(Nn(b)+Nn(Q))*.5,U=x?.022:.057,D=x?-.095:.28+p*.66,O=(p?.24:0)+.1*N,G=n(T),z=s(T)+D,q=6.28*Nn(b+152);for(let Z of[0,.37,1]){let ct=U*(v?.38:-(.52+N*.48)),H=g*ct*(Z===0?.45:1);A.push(G.elements[0]*H,G.elements[2]*H),h.set(g*z,0,0).applyMatrix4(G),r.push(h.x,h.y+.68+O+2.12*Z,h.z),a.push(w,Z);let k=(p?.63:.96)*(v?.91:1)*(Z===0?.43:1)*(.88+.16*Nn(b+89));o.push(E.r*k,E.g*k,E.b*k),l.push(T,q,Z===0?0:Z===1?1.27:.75,6.28*Nn(Q+152))}}c.push({first:C,s:d,columns:2*I})}function f(){if(!c.length)return;let d=new Ft;for(let[x,y,C]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",l,4],["relief",A,2]])d.setAttribute(x,new xt(y,C));let g=new Yt(new Uint16Array(c.length*2*G0[i].length*12),1).setUsage(We);d.setIndex(g);let p=new Xt(d,t);p.customDepthMaterial=e,p.frustumCulled=!0;let m;return p.updateCrowd=x=>{let y=Math.floor(x/8);if(m===y)return;if(m!==void 0&&!c.some(({s:E})=>Math.abs(E/8-m)<=5!=Math.abs(E/8-y)<=5)){m=y;return}m=y;let C=0,_=g.array;for(let{first:E,s:I,columns:M}of c){let B=Math.abs(I/8-y)<=5,v=B?M:8;for(let w=0;w<v;w++){let T=E+3*Math.round(w*M/v),b=E+3*Math.round((w+1)*M/v),Q=B?1:2;for(let N=0;N<2;N+=Q)_[C++]=T+N,_[C++]=b+N,_[C++]=b+N+Q,_[C++]=T+N,_[C++]=b+N+Q,_[C++]=T+N+Q}}d.setDrawRange(0,C),g.clearUpdateRanges(),g.addUpdateRange(0,C),g.needsUpdate=!0},p}return{add:u,finish:f}}var z0=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function K0(i,t,e){let n=[],s=[],r=[],o=[],a=[],l=[],A=[],c=new L;function h(f,d){let g=f/8+d*113,p=l.length,m=3+Math.floor(Nn(g)*3),x=z0.map((C,_)=>_);for(let C=x.length-1;C>0;C--){let _=Math.floor(Nn(f*3+C)*(C+1));[x[C],x[_]]=[x[_],x[C]]}let y=.65+Nn(g+159)*1.3;for(let C=0;C<m;C++){let _=x[(d<0?0:6)+C],[E,I,M,B]=z0[_],v=g*29+C,w=f+y+C*.78+(C>=2?1.32:0)+.11*Nn(v),T=t(w),b=e(w),Q=.89+.17*Nn(v+99),N=Q*(I-E)/(B-M),U=.42+.21*Nn(v+9),D=6.28*Nn(v+88),O=d<0,G=n.length/3;for(let z=0;z<3;z++){let q=z*.5,Z=(q-.5)*N;for(let ct=0;ct<3;ct++){let H=ct*.5,k=.07+d*Z*U+(z===1?-.046:.042)-.037*H;c.set(d*(b+k),0,d*Z*Math.sqrt(1-U*U)).applyMatrix4(T),n.push(c.x,c.y+.84+Q*H,c.z),s.push((E+(I-E)*(O?1-q:q))/1254,1-(B-(B-M)*H)/1254);let X=[.35,.92,1.03][ct]*(z===1?1:.85)*(.86+.14*Nn(v+75));r.push(X,X*.96,X*.91),o.push(0,0);let j=[1,7,8].includes(_);if(a.push(w,D,H*(j?.23:1.05),D+.4),z&&ct){let K=G+3*z+ct;l.push(K-4,K-1,K,K-4,K,K-3)}}}}A.push({s:f,first:p,end:l.length})}function u(){if(!A.length)return;let f=new Ft;for(let[p,m,x]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])f.setAttribute(p,new xt(m,x));f.setIndex(l);let d=new Xt(f,i);d.customDepthMaterial=i.userData.cheerDepth;let g;return d.updateCrowd=p=>{let m=Math.floor(p/8)*8;if(g===m)return;g=m;let x=f.index.count,y=0;for(let C of A)Math.abs(C.s-m)<=64&&(x=Math.min(x,C.first),y=C.end);d.visible=y>x,f.setDrawRange(x,Math.max(0,y-x))},d}return{add:h,finish:u}}import{frontGrid as DB}from"./start-grid.js";function Y0(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],l=[],A=[],c=(C,_,E)=>new L(C,_,E),h=(C,_,E)=>c(Math.cos(C)*_,E,Math.sin(C)*_);function u(C,_,E,I,M=1){o.push(C.x,C.y,C.z),l.push(_,1-E),a.push(I,I*M,I*(M===1?1.04:.85))}let f=n?.75:.5;function d(C,_,E,I,M){let B=_.clone().sub(C).normalize(),v=B.clone().cross(c(0,0,1)).normalize(),w=B.clone().cross(v);for(let T=0;T<=M;T++){let b=T/M*2*Math.PI,Q=v.clone().multiplyScalar(Math.cos(b)).addScaledVector(w,Math.sin(b)),N=(n?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),U=f+.011+.228*T/M,D=o.length/3;u(C.clone().addScaledVector(Q,E),U,.99,N*.71),u(_.clone().addScaledVector(Q,I),U,.52,N),T&&A.push(D-2,D,D-1,D,D+1,D-1)}}let g=c(0,-.015,0),p=c(e?.012:.048,e?.975:.83,e?0:.014);d(g,p,n?.017:.024,.004,t?5:8);function m(C,_,E,I,M,B,v){let w=_.clone().sub(C).normalize(),T=h(I+Math.PI*.5,E,0).applyAxisAngle(w,M),b=B%2*.5+.008,Q=b+.484,N=B===2?.508:.008,U=N+.484,D=o.length/3,O=r()>.5;for(let[G,z,q,Z]of[[C,-1,U,.56],[C,1,U,.64],[_,-1,N,1],[_,1,N,1.14]])u(G.clone().addScaledVector(T,z),O===(z===1)?b:Q,q,v*Z,e?1.04:.98);A.push(D,D+1,D+2,D+2,D+1,D+3)}let x=e?t?36:55:t?30:46;for(let C=0;C<x;C++){let _=(C+r()*.77)/x,E=C*2.39996+r()*.52,I=e?(i===0?.135:.265)+_*(i===0?.82:.69):.23+_*.55,M=g.clone().lerp(p,I/p.y),B=(.8+.29*r())*(e?.5*(1-.91*_):.54*Math.sqrt(1-(_-.34)**2*1.7)),v=e?.015+.08*r()+.07*_:.055+.2*r()+.064*_,w=M.clone().add(h(E,B,Math.min(1.014-I,v))),T=M.distanceTo(w),b=1+.23*Math.sin(C*7.82+i),Q=(e?.43:.39)*T*(t?1.18:1)*b,N=e?0:n?1:2,U=(e?1.52:1.12)*(.58+.6*_)*(.84+r()*.4);C%(t?5:3)===0&&d(M,M.clone().lerp(w,.67),e?.006:.011,.002,t?3:4);let D=(r()-.5)*1.45;m(M,w,Q,E,D,N,U),(!t||C%3!==0)&&m(M,w,Q*.9,E,D+1.44,N,U*.9)}let y=new Ft;for(let[C,_,E]of[["position",o,3],["uv",l,2],["color",a,3]])y.setAttribute(C,new xt(_,E));return y.setIndex(A),y.computeVertexNormals(),y.computeBoundingSphere(),y}function W0(i,t){let e=new je({map:i,vertexColors:!0,side:oe,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=Vn,n.uniforms.crosswind=qi,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function q0(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function J0(){let e=new Float32Array(131072);function n(o,a,l,A,c,h,u){let f=Math.abs(l);for(let d=0;d<=f;d++){let g=d/f,p=o+Math.sign(l)*d,m=a+A*g+c*4*g*(1-g),x=h*(1-.53*g),y=u*Math.sin(Math.PI*g)**.7;for(let C=Math.max(0,Math.floor(m-x*3));C<=Math.min(255,m+x*3);C++){let _=(C-m)/x;e[C*512+p]+=y*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[l,A,c,h,u,f]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,l+o*3,-o*A,c+o*6,h,u,f)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),l=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,l);s[o*4]=128+a*A,s[o*4+1]=128+l*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Qe(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Ne,r.magFilter=ue,r.needsUpdate=!0,r}function X0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let c=0;c<256;c+=4)e.fillRect(c,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let l=e.createLinearGradient(0,0,0,128);l.addColorStop(0,"#080d2544"),l.addColorStop(.17,"#00000000"),l.addColorStop(.48,"#ffffff14"),l.addColorStop(.8,"#11132516"),l.addColorStop(1,"#11132565"),e.fillStyle=l,e.fillRect(0,0,256,128),e.restore()}),t}var vv=new L(0,-1,0),Bv=new ve(1,0,0,0);function Z0(i,t){return i.setFromUnitVectors(vv,t).multiply(Bv)}function $0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let l=0;l<256;l++)for(let A=0;A<512;A++){let c=(l*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let h=((o>>>24)-128)/128,u=(r[c+1]-128)*.88+(r[c]-128)*.25-(255-r[c+2])*.55,d=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(l>>1&1))%3===0&&l%2===0,g=u+h*10+((A+l)%3===0?5:-2)-(d?35:0);s[c]=g>0?255:10,s[c+1]=g>0?253:16,s[c+2]=g>0?242:34,s[c+3]=Math.min(88,Math.abs(g))}e.putImageData(n,0,0);for(let l of[-1,1])for(let[A,c,h]of[[63,.42,45],[132,-.29,39],[153,-.19,56]]){e.save(),e.translate(256+l*99,A),e.rotate(l*c),e.scale(h,6);let u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,"#08132969"),u.addColorStop(.52,"#08132926"),u.addColorStop(1,"#08132900"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let l of[-1,1])e.beginPath(),e.moveTo(256+l*34,0),e.quadraticCurveTo(256+l*52,50,256+l*106,72),e.lineTo(256+l*106,255),a();for(let l of[151,221,291])e.beginPath(),e.moveTo(l,169),e.quadraticCurveTo(l+35,176,l+70,169),a();for(let l of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(l,185,64,46);e.shadowBlur=0;for(let l of[12,237,251])e.beginPath(),e.moveTo(0,l),e.lineTo(512,l),a();return t}var j0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function tg(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(j0[t%j0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function eg(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function Bu(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}function tA(i,t,e,n){let s=new Ft,r=i*t,o=e*r,a=(i-1)*t*6,l=o>65535?Uint32Array:Uint16Array,A=new l(e*a),c=0;for(let y=0;y<e;y++)for(let C=1;C<i;C++){let _=y*r+C*t;for(let E=0;E<t;E++){let I=_+E,M=_+(E+1)%t;A[c++]=I-t,A[c++]=I,A[c++]=M,A[c++]=M,A[c++]=M-t,A[c++]=I-t}}s.setIndex(new Yt(A,1));for(let y of["position","normal","color"]){let C=new Yt(new Float32Array(o*3),3);s.setAttribute(y,C.setUsage(We))}let{position:h,normal:u,color:f}=s.attributes,d=Array.from({length:e},()=>({})),g=0;function p(y,C,_){if(g===e)throw new RangeError("Limb capacity exceeded");let E=d[g],I=g++*r;return(E.skin!==y||E.kit!==C||E.side!==_)&&(n(f,I,y,C,_),E.skin=y,E.kit=C,E.side=_,on(f,I,I+r)),I}function m(){g=0}function x(){s.setDrawRange(0,g*a),g&&(on(h,0,g*r),on(u,0,g*r))}return{geometry:s,position:h,normal:u,next:p,reset:m,finish:x}}var ng=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function ig(i,t){let e=i?7:12,n=i?ng.filter((v,w)=>![2,4,6,9,12].includes(w)):ng,{geometry:s,position:r,normal:o,next:a,reset:l,finish:A}=tA(n.length,e,t,M),c=new Xt(s,new Be({vertexColors:!0,shininess:22,specular:1446673}));c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0,c.renderOrder=-4,i||Xl(c,n.length,e,[0,1,3,5,7,8,11,13,14]);let h=Array.from({length:e},(v,w)=>{let T=w*Math.PI*2/e;return[Math.sin(T),Math.cos(T)]}),u=new Float64Array(n.length*e);for(let v=0;v<n.length;v++){let w=Math.max(0,1-2*Math.abs(n[v][0]-1.5));for(let T=0;T<e;T++)u[v*e+T]=Math.max(0,h[T][1])*w}let f=new L,d=new L,g=new L,p=new L,m=new L,x=new L,y=new L,C=new L,_=new L,E=new L,I=new L;function M(v,w,T){let b=Bi(T),Q=0;for(let[N,,,U]of n){let D=Math.max(0,1-Math.abs(N-1.5)*1.6);for(let[,O]of h){let G=Math.max(0,-O)*D,z=u[Q++],q=U*(1-.38*G-.12*Math.max(0,-O));v.setXYZ(w++,b.r*q,b.g*q*(1-.08*z),b.b*q*(1-.1*z))}}}function B(v,w,T,b,Q,N){let U=a(Q);U||c.position.setFromMatrixPosition(v),f.subVectors(T,w).normalize(),d.subVectors(b,T);let D=d.length();d.normalize(),g.crossVectors(f,d);let O=Math.atan2(g.length(),f.dot(d));g.lengthSq()<1e-10&&(g.set(1,0,0),Math.abs(f.x)>.88&&g.set(0,1,0),g.addScaledVector(f,-g.dot(f))),g.normalize(),p.crossVectors(f,g);let G=Math.tan(O*.5),z=nn.clamp(.052*G,.018,.091),q=z/Math.max(G,1e-6);y.copy(T).addScaledVector(f,-z);for(let Z=0;Z<n.length;Z++){let[ct,H,k]=n[Z],X=O*Math.max(0,Math.min(ct-1,1));m.copy(p).multiplyScalar(Math.cos(X)).addScaledVector(f,Math.sin(X)),ct<=1?x.copy(y).addScaledVector(f,(ct-1)*(.143-z)):ct<2&&G<1e-6?x.copy(T).addScaledVector(f,2*(ct-1.5)*z):ct<2?x.copy(y).addScaledVector(m,q).addScaledVector(p,-q):x.copy(T).addScaledVector(d,z+(D-.013-z)*(ct-2));let j=k*.001*N,K=ct>=1&&ct<=2?Math.min(q*.85,j):j;for(let nt=0;nt<e;nt++){let[It,ot]=h[nt],Bt=ot<0?K:j,St=u[Z*e+nt];C.copy(x).addScaledVector(g,It*H*.001*N).addScaledVector(m,ot*Bt+.004*St*St).applyMatrix4(v).sub(c.position);let _t=U+Z*e+nt;r.setXYZ(_t,C.x,C.y,C.z)}}for(let Z=0;Z<n.length;Z++)for(let ct=0;ct<e;ct++){let H=U+Z*e+ct;E.fromBufferAttribute(r,Z===n.length-1?H:H+e).sub(C.fromBufferAttribute(r,Z===0?H:H-e)),I.fromBufferAttribute(r,ct===e-1?H+1-e:H+1).sub(C.fromBufferAttribute(r,ct===0?H+e-1:H-1)),_.crossVectors(E,I).normalize(),o.setXYZ(H,_.x,_.y,_.z)}}return{mesh:c,add:B,reset:l,finish:A}}var qe={value:0},rg={value:null};function Su(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=qe,r.uniforms.environmentSky=rg,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function og(i,t,e,n,s,r=!1,o){if(rg.value=s,Su(i,`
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
 }`,"#include <envmap_fragment>"),o){let l=i.onBeforeCompile;i.onBeforeCompile=function(A,c){l.call(this,A,c),A.uniforms.tyreMarks=o.texture,A.uniforms.trackFocus=o.focus,A.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let l of a)Su(l,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let l of[n.leaf0,n.grove,n.crown0].filter(Boolean))Su(l,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function ag(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new je({map:new un(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function cg(i){let t=new Yt(new Float32Array(1920),3).setUsage(We),e=new Ft;e.setAttribute("position",t);let n=new Yt(new Uint8Array(t.count),1,!0).setUsage(We);e.setAttribute("sprayStrength",n);let s=new Wr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});s.onBeforeCompile=m=>{m.vertexShader=`attribute float sprayStrength; varying float mist;
`+m.vertexShader.replace("gl_PointSize = size;",`
        mist = sprayStrength;
        gl_PointSize = size * (.6 + .4 * mist);`),m.fragmentShader=`varying float mist;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=mist*(1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5)));
 #include <opaque_fragment>`)};let r=new oa(e,s);r.frustumCulled=!1,i.add(r);let o=Float32Array.from({length:1024},(m,x)=>Math.abs(Math.sin(29.351*x)*2187.113)%1),a=new WeakMap,l=0,A=0,c=0,h=1,u=0,f=0;function d(m){if(l=0,f++,u=m.weather,!u)return;let x=u===2;s.size=x?.038:.021,s.opacity=x?.72:.44,A=m.time*3,c=m.p.s,h=m.rear?-1:1}function g(m,x,y){if(!u||l===t.count||m.v<1.5||m.finish)return;let C=h*(m.s-c);if(C<-.6||C>18)return;let _=x.elements,E=y?.rearX??0,I=(y?.rearZ??.51)+.04,M=_[12]+E*_[0]+I*_[8],B=_[13]+E*_[1]+I*_[9],v=_[14]+E*_[2]+I*_[10],w=m.id?25:100,T=Math.min(w,Math.floor(m.v*(m.id?2.6:10)),t.count-l),b=a.get(m);b||(b={data:new Float32Array(w*7),frame:-1},a.set(m,b));let Q=b.frame===f-1&&b.weather===u&&A>=b.phase&&A-b.phase<1&&Math.abs(m.s-b.station)<14,N=b.data,U=Math.min(m.v,18),D=Math.min(1.95,U*.19),O=Math.min(1,U/10),G=m.id*29;for(let z=0;z<T;z++){let q=(z*7+G)%1020,Z=A+o[q],ct=Math.floor(Z),H=(Z-ct)/3,k=z*7;if(!Q||z>=b.count||N[k]!==ct){let j=m.v-U*(.08+.38*o[q+1]),K=D*(o[q+2]-.5),nt=O*(1.7+o[q+3]*1.9),It=H*m.v;N[k]=ct,N[k+1]=M+It*_[8],N[k+2]=B+It*_[9],N[k+3]=v+It*_[10],N[k+4]=K*_[0]-j*_[8],N[k+5]=nt-j*_[9],N[k+6]=K*_[2]-j*_[10]}t.setXYZ(l,N[k+1]+H*N[k+4],N[k+2]+H*(N[k+5]-4.905*H),N[k+3]+H*N[k+6]);let X=1-3*H;n.array[l++]=255*X*(2-X)*(.5+.5*o[q+4])}b.frame=f,b.weather=u,b.phase=A,b.station=m.s,b.count=T}function p(){r.visible=l>0,e.setDrawRange(0,l),l&&(on(t,0,l),on(n,0,l))}return{reset:d,add:g,finish:p}}function Sv(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}var sg=new WeakSet;function lg(i){Ag(i,"rider","0.")}function wu(i){Ag(i,"scenery",".8+.2*clamp((9.*gl_FragCoord.w-.075)/.925,0.,1.)")}function Ag(i,t,e){if(i.transparent||sg.has(i))return;sg.add(i);let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-"+t+"-mask",i.onBeforeCompile=function(r,o){n.call(this,r,o),r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=${e};`)}}function hg(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new Tt},speed:{value:0},flow:{value:new L},weather:qe},s=new Fe({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 vec2 offset=outer*speed*motion*clamp(flow.xy+r*flow.z,vec2(-.55),vec2(.55))*.016;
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
 }`}),r=new Xt(new fn(2,2),s),o=new Hi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(l,A,c,h,u)=>{Sv(n.flow.value,A,c,h,u);let{width:f,height:d}=i.domElement;(!e||e.image.width!==f||e.image.height!==d)&&(e?.dispose(),e=n.frame.value=new aa(f,d),e.magFilter=e.minFilter=ue,n.texel.value.set(1/f,1/d)),n.speed.value=a.matches?0:l,i.copyFramebufferToTexture(e),i.render(r,o)}}var ug=i=>i?14:32,wv=i=>i?12:20;function fg(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function dg(i,t){let e=new Uint8Array(160),n=ug(t),s,r;function o(l,A){e[l-i+(A>0?1:0)]=1}function a(l,A,c,h,u){let f=l>0?1:0;for(let d=i;d<i+160;d+=2){let g=d-i+f;if(!e[g])continue;let p=(d-A)/2*c;if((p+c+3)*3>=h.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let m=1/0,x=1/0,y=1/0,C=-1/0,_=-1/0,E=-1/0,I=fg(Math.imul(d+f+43,1655298541)),M=.5+.5*Math.sin(d*.52+l*1.8);for(let v=0;v<n;v++){let w=I()<.48?0:I()<.7?1:2,T=w?I():.43+.57*I(),b=I(),Q=p+w,N=Q+(T>b?1:c),U=Q+c+1,D=1-Math.max(T,b),O=Math.abs(T-b),G=Math.min(T,b),z=(g*n+v)*8;for(let H=0;H<3;H++)s[z+H]=h[3*Q+H]*D+h[3*N+H]*O+h[3*U+H]*G;let q=(w===0?.085+.065*T:.16+.12*M)*(.56+I()*.96),Z=I()*Math.PI*2,ct=1.34*q;m=Math.min(m,s[z]-ct),C=Math.max(C,s[z]+ct),x=Math.min(x,s[z+1]-.095*q),_=Math.max(_,s[z+1]+1.09*q),y=Math.min(y,s[z+2]-1.03*q),E=Math.max(E,s[z+2]+1.03*q),s[z+3]=q,s[z+4]=Math.cos(Z),s[z+5]=Math.sin(Z),s[z+6]=(u[Q*3+1]*D+u[N*3+1]*O+u[U*3+1]*G)*(.76+.48*I()),s[z+7]=I()*.55+.26*M}let B=6*g;r[B]=m,r[B+1]=x,r[B+2]=y,r[B+3]=C,r[B+4]=_,r[B+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function pg(i){let t=new Vs,e=fg(20975),n=[],s=[],r=[],o=i?7:13;for(let x=0;x<o;x++){let T=function(b,Q){let N=E+(.1*b+.9*b*b)*M;for(let U of[-1,1])n.push(C*N-_*U*Q,I*b,_*N+C*U*Q),s.push(b,w*(U<0?.92:1.08))},y=x*2.39996,C=Math.cos(y),_=Math.sin(y),E=.49*Math.sqrt(e()),I=.54+.64*e(),M=.14+.39*e(),B=(i?.047:.035)*(.72+.55*e()),v=n.length/3,w=.69+.48*e();T(0,B),T(.55,B*.65),n.push(C*(E+M),I,_*(E+M)),s.push(1,w),r.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}t.setIndex(r),t.setAttribute("position",new xt(n,3)),t.setAttribute("leaf",new xt(s,2));let a=wv(i),l=2*ug(i)*8,A=new Ks(new Float32Array(l*(a/2+6)),8);A.setUsage(We),t.setAttribute("root",new Fn(A,4,0)),t.setAttribute("aspect",new Fn(A,4,4));let c=new Fe({uniforms:{weather:qe,clock:Vn,wind:qi},side:oe,vertexShader:`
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
     }`}),h=new Xt(t,c);h.frustumCulled=!1;let u=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),f=l/2,d=-1,g,p=0;function m(x,y,C,_){let E=Math.floor(y/2),I=E!==d||g!==C;if(I){d=E,g=C;let B=E-(C?a/2:5),v=E+(C?5:a/2),w=p;p=0;for(let T=Math.max(0,B);T<=v;T++){let b=x.get(Math.floor(T/80)),Q=b?.grassRows;if(Q)for(let N=0;N<2;N++){let U=T%80*2+N,D=U*f;if(!Q[D+3])continue;let O=u[p++];O.source=Q,O.bounds=b.grassBounds,O.offset=D,O.box=U*6}}for(let T=p;T<w;T++)u[T].source=u[T].bounds=null}for(let B=0;B<p;B++){let v=u[B],w=!_||!v.bounds||!Qa(v.bounds,v.box,_.planes);v.visible!==w&&(v.visible=w,I=!0)}if(!I)return;let M=0;for(let B=0;B<p;B++){let{visible:v,source:w,offset:T}=u[B];if(v)for(let b=T;b<T+f;b++)A.array[M++]=w[b]}h.visible=M>0,t.instanceCount=M/8,M&&(A.clearUpdateRanges(),A.addUpdateRange(0,M),A.needsUpdate=!0)}return{mesh:h,update:m}}function bv(i,t,e,n){let s=(t+.208*Math.sin(e*.127))*32+127.5,r=e*32-.5,o=Math.floor(s),a=Math.floor(r),l=(o&255)*2,A=(o+1&255)*2,c=(a&2047)*512,h=(a+1&2047)*512,u=s-o,f=r-a;return((1-u)*eA(i,c+l,n)+u*eA(i,c+A,n))*(1-f)+((1-u)*eA(i,h+l,n)+u*eA(i,h+A,n))*f}function eA(i,t,e){return(i[t]*e-.42*i[t+1])/255}function gg(){return{x:0,metres:0,slopeX:0,slopeZ:0,lastX:0,lastMetres:0,lastHeight:0}}function mg(i,t,e,n,s){let r=i.x-i.lastX,o=i.metres-i.lastMetres,a=n?1:Math.min(32,Math.max(1,Math.ceil(Math.max(Math.abs(o),Math.abs(r))*16-1e-7))),l=a>1?Math.exp(-16*s/a):1,A=0;for(let c=1;c<=a;c++){let h=c/a,u=bv(t,i.lastX+r*h,i.lastMetres+o*h,e);A=Math.max(A*l,Math.abs(u-i.lastHeight)-.045),i.lastHeight=u}return i.lastX=i.x,i.lastMetres=i.metres,n?0:A}function Ig(){let i=gg(),t=gg(),e,n=0;function s(){e=void 0,n=0}function r(o,a){let{s:l,v:A}=o.p,c=o.time-e;if(!a||a.length!==256*2048*2||!Number.isFinite(i.metres+t.metres))return s(),0;if(c===0)return n;let h=!(c>0&&c<=.3)||Math.abs(i.metres-i.lastMetres)>8;e=o.time;let u=Math.min(1,Math.max(0,(Math.abs(l-16010)-26)/8)),f=u*u*(3-2*u),d=mg(i,a,f,h,c),g=mg(t,a,f,h,c),m=Math.min(1,A/12)*(o.weather===2?.4:1)*Math.max(d,.72*g);return n=h||A<.5?0:Math.max(n*Math.exp(-16*c),Math.min(1,m)),n<.001&&(n=0),n}return{front:i,rear:t,update:r,reset:s}}function xg(i,t,e,n,s,r,o){return e?.roadY(n,s,r,o)??i.get(t-1)?.roadY(n,s,r,o)??i.get(t+1)?.roadY(n,s,r,o)??e?.roadY(n-8,s,r,o)??e?.roadY(n+8,s,r,o)}function Cg(i,t,e,n){n&&(n.front.metres=n.rear.metres=NaN);let s=Math.max(0,Math.floor(t/160)),r=e.get(s),o=2*Math.floor(t/2),{x:a,z:l}=i.position,A=Math.sin(i.rotation.y),c=Math.cos(i.rotation.y),h=i.rotation.x;for(let u=0;u<5;u++){let f=.51*Math.cos(h),d=f*A,g=f*c,p=xg(e,s,r,o,a-d,l-g,n?.front),m=xg(e,s,r,o,a+d,l+g,n?.rear);if(p==null||m==null)break;let x=Math.atan2(p-m,2*f);i.position.y=.5*(p+m);let y=Math.abs(x-h);if(h=x,y<5e-4)break}h!==i.rotation.x&&(i.rotation.x=h)}function bu(i,t,e,n,s,r,o){let a=t.elements,l=s?Math.cos(s):1,A=s?Math.sin(s):0;if(i.set(.084*l,0,.235*A,e,0,1,0,.005,-.084*A,0,.235*l,n,0,0,0,1),i.premultiply(t),o&&Number.isFinite(o.metres)){let c=i.elements,{slopeX:h,slopeZ:u}=o,f=c[12]-a[12]-r*a[8],d=c[14]-a[14]-r*a[10],g=c[8]*h+c[10]*u,p=Math.abs(g-c[9]);if(c[13]=a[13]+r*a[9]+.005+f*h+d*u,c[1]=c[0]*h+c[2]*u,c[9]=g,p>.005){let m=Math.max(.35,.005/p);c[8]*=m,c[9]*=m,c[10]*=m}}return i}import{road as QB}from"./race.js";function yg(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let l=0;l<o.length;l+=3){let A=o[l],c=o[l+1],h=o[l+2],u=A%t,f=Math.floor(A/t),d=c%t,g=Math.floor(c/t),p=h%t,m=Math.floor(h/t),x=(g-f)*(p-u)-(d-u)*(m-f);if(x===1)continue;let y=Math.min(u,d,p),C=Math.max(u,d,p),_=Math.min(f,g,m),E=Math.max(f,g,m);for(let I=_;I<=E;I++)for(let M=y;M<=C;M++){let B=(I-f)*(p-u)-(M-u)*(m-f),v=(g-f)*(M-u)-(d-u)*(I-f);if(B<0||v<0||B+v>x)continue;let w=I*t+M,T=i[A]+(B*(i[c]-i[A])+v*(i[h]-i[A]))/x;s[2*w+a]=Math.round((T-i[w])*16)}}}return e&&(r(e,0),r(n,1)),s}var Tu=2310,Ru=5500,Du=3850;function Qu(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?Du:Tu}.,d);
  float farWeight=smoothstep(4640.,${Ru}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var _g=Qu(!1);function Eg(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let l=o-1;l<=o+1;l++)e.add(n(a,l))}return(s,r)=>e.has(n(s,r))}function Mg(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let l=t[a],A=t[a+1],c=t[a+2],h=Math.min(l%e,A%e,c%e),u=Math.floor(Math.min(l,A,c)/e);if(Math.max(l%e,A%e,c%e)-h!==1||Math.floor(Math.max(l,A,c)/e)-u!==1||!(h+u&1)||!r(h+n,u+s))continue;let f=h+u*e,d=o[f];d===-1?o[f]=a:(t[d]=f,t[d+1]=f+e,t[d+2]=f+e+1,t[a]=f,t[a+1]=f+e+1,t[a+2]=f+1)}for(let a=0;a<e-1;a++)for(let l=0;l<e-1;l++){if(!(l+a&1)||r(n+l,s+a))continue;let A=6*(a*(e-1)+l),c=a*e+l;i[A+2]=c+1,i[A+3]=c+e}}var or=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,l=0,A=0,c=0;for(s&1?a=l=A=e:r=o=c=e;(s>>=1)>1;){let u=r+a>>1,f=o+l>>1;s&1?(a=r,l=o,r=A,o=c):(r=a,o=l,a=A,l=c),A=u,c=f}let h=n*4;this.coords[h+0]=r,this.coords[h+1]=o,this.coords[h+2]=a,this.coords[h+3]=l}}createTile(t){return new Fu(t,this)}},Fu=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let l=a*4,A=n[l+0],c=n[l+1],h=n[l+2],u=n[l+3],f=A+h>>1,d=c+u>>1,g=f+d-c,p=d+A-f,m=(r[c*s+A]+r[u*s+h])/2,x=d*s+f,y=Math.abs(m-r[x]);if(o[x]=Math.max(o[x],y),a<e){let C=(c+p>>1)*s+(A+g>>1),_=(u+p>>1)*s+(h+g>>1);o[x]=Math.max(o[x],o[C],o[_])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function l(f,d,g,p,m,x){let y=f+g>>1,C=d+p>>1;Math.abs(f-m)+Math.abs(d-x)>1&&s[C*e+y]>t?(l(m,x,f,d,y,C),l(g,p,m,x,y,C)):(n[d*e+f]=n[d*e+f]||++r,n[p*e+g]=n[p*e+g]||++r,n[x*e+m]=n[x*e+m]||++r,o++)}l(0,0,a,a,a,0),l(a,a,0,0,0,a);let A=new Uint16Array(r*2),c=new Uint32Array(o*3),h=0;function u(f,d,g,p,m,x){let y=f+g>>1,C=d+p>>1;if(Math.abs(f-m)+Math.abs(d-x)>1&&s[C*e+y]>t)u(m,x,f,d,y,C),u(g,p,m,x,y,C);else{let _=n[d*e+f]-1,E=n[p*e+g]-1,I=n[x*e+m]-1;A[2*_]=f,A[2*_+1]=d,A[2*E]=g,A[2*E+1]=p,A[2*I]=m,A[2*I+1]=x,c[h++]=_,c[h++]=E,c[h++]=I}}return u(0,0,a,a,a,0),u(a,a,0,0,0,a),{vertices:A,triangles:c}}};var Lu=new Map;function vg(i,t,e=t===65?55:90){Lu.has(t)||Lu.set(t,new or(t));let n=Lu.get(t).createTile(i);Nu(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=c=>s[c*2]+t*s[c*2+1];function l(c,h){return c<t&&h<t||c>=t*(t-1)&&h>=t*(t-1)?Math.abs(c-h):c%t===h%t&&(c%t===0||c%t===t-1)?Math.abs(c-h)/t:0}function A(c,h,u){if(l(c,h)>1){let f=(c+h)/2;A(c,f,u),A(f,h,u)}else l(h,u)>1?A(h,u,c):l(u,c)>1?A(u,c,h):o.push(c,h,u)}for(let c=0;c<r.length;c+=3)A(a(r[c]),a(r[c+1]),a(r[c+2]));return new Uint16Array(o)}function Nu(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let l=1;l<e.length;l++)e[l]>e[s]&&(s=l);let r=-1,o=t*.6,a=n===65?4:2;for(let l=a;l<n-a;l++)for(let A=a;A<n-a;A++){let c=l*n+A,h=e[c];if(h<1500||h<e[c+1]||h<=e[c-1]||h<e[c+n]||h<=e[c-n])continue;let u=h-Math.max(e[c-a],e[c+a],e[c-n*a],e[c+n*a]);u>o&&(o=u,r=c)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}import{unpack as Rv}from"./packed.js";var ar={value:null};async function Sg(){if(ar.value)return;let i;try{if(i=new Uint8Array(await Rv("pavement.pack")),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Qe(i,i.length===2?1:256,i.length===2?1:2048,cn);t.wrapS=t.wrapT=ze,t.magFilter=ue,t.minFilter=Ne,t.generateMipmaps=!0,t.needsUpdate=!0,ar.value=t}var wg=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function nA(i,t,e){return`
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
    // Follow each lane centre while keeping the tyre spacing fixed.
    float track=abs(abs(.5*(x-edgeInset)+.09+.09*sin(.19*pavementMetres))-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,vec2(.5+${t}.x*.625+.026*sin(pavementMetres*.127),pavementMetres/64.)).rg;
    float repair=wear.r*(1.-circular);
    float basin=wear.g+.091*polish-.16*repair+.10*grit;
    float waterFilm=step(.5,weather)*smoothstep(.56,.78,basin);
    vec3 pavementColor=scan*(.94+1.55*grain+grit*1.26-.19*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    // Exposed aggregate in the wheel tracks and loose fines at the verge.
    float fines=smoothstep(2.92,3.76,3.7-edgeInset+.42*(wear.g-.5)+.32*grit)*(1.-circular);
    pavementColor*=vec3(.97,.99,1.03)*(1.+.48*(wear.g-.5));
    pavementColor+=vec3(.011,.013,.016)*polish*(1.-repair);
    pavementColor=mix(pavementColor,vec3(.19,.166,.135)*(1.+grit),.48*fines);
    pavementColor=roadPaint(pavementColor,grain);

    // Integrate thin stripes over the projected pixel footprint so their
    // edges and the gaps between dashes don't flash as they recede.
    float laneMetres=roadLateral();
    float px=max(.006,fwidth(edgeInset));
    float py=max(.008,fwidth(pavementMetres));
    float edge=clamp((.055-abs(edgeInset-.24))/px+.5,0.,min(1.,.11/px));
    // Keep the centre stripe 12 cm wide even when the road narrows.
    float cx=max(.006,fwidth(laneMetres));
    float centre=clamp((.06-abs(laneMetres))/cx+.5,0.,min(1.,.12/cx));
    float strokes=1.+2.*step(.5,markingStyle);
    float period=${13}./strokes;
    float gap=abs(mod(pavementMetres+.5*period,period)-.5*period);
    float dash=clamp((${3/2}-gap)/py+.5,0.,1.);
    dash=mix(dash,${3}./period,smoothstep(.25*period,period,py));
    dash=max(dash,step(1.5,markingStyle));
    float ring=clamp((.275-abs(mod(station-.725,2.)-1.))/py+.5,0.,1.);
    ring=mix(ring,.275,smoothstep(.5,2.,py));
    float line=max(centre*dash*(1.-circular),edge*mix(1.,ring,circular));
    float chips=smoothstep(.52,.76,wear.g-grit*.72+repair*.24);
    // Tar repairs interrupt the paint. Filter the wear with the same
    // samples as the surrounding pavement to avoid crawling speckles.
    float pigment=clamp(.54+grain+grit*.92-.34*chips,.1,.9)*(1.-.78*repair);
    pavementColor=mix(pavementColor,vec3(.88,.875,.84),line*pigment);
    float shoulder=smoothstep(3.28,3.83,3.7-edgeInset+grain*.56+grit*.16)*(1.-circular);
    ${e}=mix(pavementColor,vec3(.30,.24,.165)*(1.+grit),shoulder);
  `}import{places as Dv,at as wo,roadXZ as Qv,direction as Fv,section as Lv,verge as Uu,shoulder as bg}from"./race.js";var iA=new Map;for(let i of Object.values(Dv.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),l={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,c=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let h=Math.floor((t-A)/32);h<=Math.floor((t+A)/32);h++)for(let u=Math.floor((e-c)/32);u<=Math.floor((e+c)/32);u++){let f=h*65536+u;iA.has(f)||iA.set(f,[]),iA.get(f).push(l)}}function Tg(i,t,e){let n=iA.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),l=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+l*l<(e+.8)**2)return!1}return!0}var Ga=new Map;for(let i=0;i<=65e3;i+=4){let t=wo(i,0),e=wo(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);Ga.has(n)||Ga.set(n,[]),Ga.get(n).push(t,e,i)}function Pu(i,t,e){if(!Tg(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=Ga.get(r*65536+o);if(a)for(let l=0;l<a.length;l+=3){let A=i-a[l],c=t-a[l+1];if(A*A+c*c<(7+e)**2)return!1}}return!0}function Rg(i){let t=i.elements,e=t[12],n=t[14];if(!Tg(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let l=Ga.get(o*65536+a);if(l)for(let A=0;A<l.length;A+=3){let c=e-l[A],h=n-l[A+1];if(!(c*c+h*h>225))for(let u=l[A+2];u<l[A+2]+4&&u<65e3;u+=2){let f=e-wo(u+2,0),d=n-wo(u+2,1),g=c-f,p=h-d,m=Math.min(1,Math.max(0,(c*g+h*p)/Math.max(1e-9,g*g+p*p))),x=c-m*g,y=h-m*p,C=Math.hypot(x,y),_=Math.abs(x*t[0]+y*t[2])+Math.abs(x*t[4]+y*t[6])+Math.abs(x*t[8]+y*t[10]);if(C*C<=_+C*(Math.max(bg(u),bg(u+2))+.05))return!1;c=f,h=d}}}return!0}function Dg(i,t,e,n){if(wo(i)<1280)return;let s={};for(let r=i;r<Math.min(65e3,i+160);r+=8){let o=Lv(r);if(Uu[o+5]!==1)for(let a of[-1,1]){let l=o+(a>0?2:0);if(Uu[l]>=2||Uu[l+1]<15)continue;let A=Math.imul(r+a,2654435761)>>>0,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;if(c()>.61+.24*Math.sin(r*.073))continue;Qv(r,s);let h=wo(r),u=Fv(r),f=Math.cos(u),d=Math.sin(u),g=12+c()*22,p=.56+c()**2*1.7,m=u+.25+c()*.42;for(let x=0;x<(e?4:7);x++){let y=x===0?p:p*(.12+.66*c()**2),C=a*(g-(x===0?0:c()*6)),_=x===0?0:(c()-.5)*11,E=s.x+f*C+d*_,I=s.z-d*C+f*_,M=t(E,I);if(M==null||M<h-.5||!Pu(E,I,2.3*y))continue;let B=y*(.47+.55*c());n(E,M-B*.24,I,y*.81,B,y*(1.06+.49*c()),(c()-.5)*.52,m+c()*.41,a*(.1+.44*c()),c()>.5?14806001:12962754)}}}}var sA=`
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
`;function Qg(i,t,e,n,s){let r=192/(n-1);function o(a,l){let A=t*192+a*r,c=e*192+l*r,h=s(A-r,c),u=s(A+r,c),f=s(A,c-r),d=s(A,c+r),g=h==null||u==null?0:h-u,p=f==null||d==null?0:f-d,m=1/Math.hypot(g,2*r,p);i.setXYZ(l*n+a,g*m,2*r*m,p*m)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var rA=`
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
}`;function Ou(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}var bo=64;function Fg(i,t,e,n){return i.length<bo||t===e||n*(t.s-e.s)<n*(i[bo-1].s-e.s)}function Lg(i,t,e,n,s){let r=s?1:0,o=t===e?-1/0:n*(t.s-e.s),a=i.length;for(;a>r&&i[a-1]!==e&&n*(i[a-1].s-e.s)>o;)a<bo&&(i[a]=i[a-1]),a--;a<bo&&(i[a]=t)}function Gu(i){let t=i.count,e=i.instanceMatrix.array,n=i.instanceColor.array,s=e.slice(0,t*16),r=n.slice(0,t*3),o=i.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new re;return Array.from({length:t},(l,A)=>({sphere:o.boundingSphere.clone().applyMatrix4(a.fromArray(s,A*16)),original:s,colours:r,index:A}))}function Ng(i,t,e){let n=new Gi(i,t,e);n.instanceColor=new In(new Float32Array(e*3),3),n.receiveShadow=!0,n.frustumCulled=!1;let s=[];return n.selectRocks=ku(n,s),n.setSections=r=>{s.length=0;for(let{scree:o}of r)o&&s.push(...o);n.visible=s.length>0,n.visible||n.selectRocks(null,null)},n}function ku(i,t){let e=t??Gu(i),n=i.instanceMatrix.array,s=i.instanceColor.array,r=t?new Array(i.instanceMatrix.count):e.slice(),o=new Int16Array(i.instanceMatrix.count);return Ou(i),i.instanceMatrix.setUsage(We),i.instanceColor.setUsage(We),(a,l)=>{let A=e.length,c=0,h=A;for(let g=0;g<A;g++)l&&l.intersectsSphere(e[g].sphere)?o[c++]=g:a.intersectsSphere(e[g].sphere)&&(o[--h]=g);i.sunCount=c,i.castShadow=c>0;let u=c+A-h,f=u,d=-1;for(let g=0;g<u;g++){let p=g<c?o[g]:o[A-1-(g-c)],m=e[p];if(r[g]===m)continue;r[g]=m;let{original:x,colours:y,index:C}=m;g<f&&(f=g),d=g;for(let _=0;_<16;_++)n[g*16+_]=x[C*16+_];for(let _=0;_<3;_++)s[g*3+_]=y[C*3+_]}t&&u<i.count&&r.fill(null,u,i.count),i.count=u,d>=f&&(on(i.instanceMatrix,f,d+1),on(i.instanceColor,f,d+1))}}function oA(i){return new Ks(new Float32Array(3510*i),i).setUsage(We)}function aA(i,t){let e=new Vs;e.setAttribute("position",new xt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s,r]of t)e.setAttribute(n,new Fn(i,s,r));return e}function cA(i,t){let{data:e,count:n}=t;i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,n*e.stride),e.needsUpdate=!0)}var cr=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),Pg=new L,Og=new L;function Ug(i,t,e,n,s,r,o,a,l){let A=i.point(Pg.set(e,n,s)),c=i.point(Og.set(r,o,a));t(A.x,A.y,A.z,c.x,c.y,c.z,l)}function lA(i,t,e){let n=t.point(Pg.set(0,.344+cr[0][0],-.51+cr[0][1]));for(let s=1;s<cr.length;s++){let[r,o]=cr[s],a=t.point(Og.set(0,.344+r,-.51+o));i(n.x,n.y,n.z,a.x,a.y,a.z,.024),n.copy(a)}for(let s=1;s<cr.length;s++){let[r,o]=cr[s-1],[a,l]=cr[s];i(0,.344+r,.51+o,0,.344+a,.51+l,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),Ug(t,i,0,.94,-.37,0,.95,-.51,.019),Ug(t,i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var Gg=10,Nv=new L(1,-1,1),Uv=new vt(1646634);function Pv(){let i=oA(Gg),t=new re,e=new re,n=new re,s,r,o=0,a=0,l=null,A=1;function c(g){o=0,t.copy(g.matrixWorldInverse)}function h(g,p,m,x,y){a=g,A=1-nn.smoothstep(x,9,15),s=Bi(p),r=Bi(m),l=y}function u(g,p,m,x,y,C,_,E){l?.segment(g,p,m,x,y,C,_);let I=e.elements,M=i.array,B=I[2]*g+I[6]*p+I[10]*m+I[14],v=I[2]*x+I[6]*y+I[10]*C+I[14];if(B>-.25||v>-.25||o>=i.count)return;let w=o++*Gg;M[w++]=I[0]*g+I[4]*p+I[8]*m+I[12],M[w++]=I[1]*g+I[5]*p+I[9]*m+I[13],M[w++]=B,M[w++]=I[0]*x+I[4]*y+I[8]*C+I[12],M[w++]=I[1]*x+I[5]*y+I[9]*C+I[13],M[w++]=v;let T=E===!0?s:E===r?r:Uv;M[w++]=_*A,M[w++]=T.r,M[w++]=T.g,M[w]=T.b}function f(g,p,m){l?.begin(g),n.makeRotationZ(-2*a).scale(Nv),e.multiplyMatrices(t,g).multiply(n),lA(u,p,m)}function d(g,p,m,x=!1){u(g.x,g.y,g.z,p.x,p.y,p.z,m,x?r:!1)}return{reset:c,select:h,bike:f,limb:d,data:i,get count(){return o}}}function kg(i){let t=Pv(),e=new Oi,n=new ln(i?320:512,i?192:320),s=aA(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new Fe({vertexShader:`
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
   }`}),o=new Xt(s,r);o.frustumCulled=!1,e.add(o);function a(A,c){c.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),cA(s,t);let h=A.getRenderTarget(),u=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,c),A.setRenderTarget(h),A.setClearAlpha(u)}function l(A){let c=A.onBeforeCompile;A.onBeforeCompile=function(h,u){c.call(this,h,u),h.uniforms.wetRiders={value:n.texture},h.vertexShader=`varying vec4 reflectionClip;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),h.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+h.fragmentShader}}return{batch:t,render:a,receive:l}}var zu=512,Hu=16,zg=5;function Ov(i){let t=new L(...i).normalize(),e=new L(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new re().makeBasis(e,n,t).transpose(),r=oA(zg),o=new re,a=o.elements,l=0;function A(d,g,p){l=0;let m=Hu/zu,x=y=>-m*Math.round((y.x*d+y.y*g+y.z*p)/m);s.setPosition(x(e),x(n),0)}function c(d,g,p,m,x,y,C){let _=r.array,E=l++*zg;_[E++]=a[0]*d+a[4]*g+a[8]*p+a[12],_[E++]=a[1]*d+a[5]*g+a[9]*p+a[13],_[E++]=a[0]*m+a[4]*x+a[8]*y+a[12],_[E++]=a[1]*m+a[5]*x+a[9]*y+a[13],_[E]=C}function h(d,g,p){c(d.x,d.y,d.z,g.x,g.y,g.z,p)}function u(d){o.multiplyMatrices(s,d)}function f(d,g,p){u(d),lA(c,g,p)}return{field:s,reset:A,data:r,begin:u,segment:c,bike:f,limb:h,get count(){return l}}}function Hg(i){let t=Ov(i),e=new ln(zu,zu,{format:Ve,depthBuffer:!1}),n=new Oi,s=new Hi;n.background=new vt(0);let r=aA(t.data,[["ends",4,0],["radius",1,4]]),o=new Fe({depthWrite:!1,depthTest:!1,blending:to,blendEquation:Il,blendSrc:_a,blendDst:_a,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/Hu},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Xt(r,o);a.frustumCulled=!1,n.add(a);function l(c){cA(r,t),c.setRenderTarget(e),c.render(n,s),c.setRenderTarget(null)}function A(c){let h=c.onBeforeCompile,u=c.customProgramCacheKey();c.customProgramCacheKey=()=>u+"-peloton",c.onBeforeCompile=function(f,d){h.call(this,f,d),f.uniforms.riderMap={value:e.texture},f.uniforms.sunField={value:t.field},f.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+f.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+Hu+".+vec2(.5);"),f.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+f.fragmentShader}}return{batch:t,render:l,receive:A}}var Vg="vec3(188.,203.,216.)/255.";function ka(i,t,e=null,n=null){return new Fe({side:oe,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:ar,chalkMap:Mo,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:qe},vertexShader:(t?_u:"")+`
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
      ${t?Eu:""}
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
    }`,fragmentShader:(t?Mu:"")+`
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
        ${t?nA("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${Vg}:vec3(.92,.91,.9),haze),1.);
    }`})}function Kg(i,t=!1){return new Fe({uniforms:{clouds:{value:i},weather:qe},side:$e,depthWrite:!1,vertexShader:`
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
       overcast=mix(${Vg},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),${t?".8":"1."});
     }`})}var AA={x:43313.4,z:16197.5,y:1607.4,r:9.8},Yg;function Wg(i,t,e,n,s){let{x:r,y:o,z:a,r:l}=AA,A=s?48:80;function c(u,f){let d=[],g=[],p=[],m=[];for(let C=0;C<A;C++){let _=2*Math.PI*C/A;for(let E=0;E<u.length;E++){let[I,M,B]=u[E],v=I*Math.cos(_),w=I*Math.sin(_);if(d.push(r+v,o+M-w*.003,a+w),g.push(v/5,w/5),p.push(B,B,B),E){let T=C*u.length+E,b=(C+1)%A*u.length+E;m.push(T-1,b-1,T,b-1,b,T)}}}let x=new Ft;for(let[C,_,E]of[["position",d,3],["uv",g,2],["color",p,3]])x.setAttribute(C,new xt(_,E));x.setIndex(m),x.computeVertexNormals();let y=new Xt(x,f);y.receiveShadow=!0,i.add(y)}Yg??=ka(e.map,!1),c([[l-.45,.14,2.9],[l,.11,3.4],[l+.04,-.072,1.48],[l+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],Yg),c([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[l-.4,.08,.69]],n),c([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let h=(...u)=>i.shape(...u);for(let u=0;u<13;u++){let f=u*2.4,d=1+Math.sqrt(u)*1.47,g=.9+.36*Math.cos(u*13.23);for(let p=0;p<2;p++)h("leaf"+(2+u%2),9998182,d*Math.cos(f),.86+g*.22,d*Math.sin(f),2.7,g,1,0,f+p*Math.PI*.5)}for(let u of[0,1.52,2.96,4.48])for(let f=0;f<2;f++)h("leaf3",9539432,2*Math.cos(u),2.98,2*Math.sin(u),3.8,5.7,1,0,u+f*Math.PI*.5);for(let[u,f,d,g]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]])t.position.set(f,g,d),t.rotation.set(0,u,0),t.updateMatrix(),cc(h,1,!0)}function Gv(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,l=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,c=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(c)<1e-8&&Math.abs(l)>o.d)continue;let h=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,u=Math.abs(c)<1e-8?-1/0:(l-Math.sign(c)*o.d)/c,f=Math.max(0,h,u);if(f>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(c)<1e-8?1/0:(l+Math.sign(c)*o.d)/c)>f&&(r=f)}return r}function qg({at:i,direction:t,shoulder:e,urban:n,edgeShift:s,homes:r,ground:o,shade:a}){function l(f,d,g){let p=f;for(let m=0;m<2;m++){let x=t(p);p-=(d-i(p,0))*Math.sin(x)+(g-i(p,1))*Math.cos(x)}return p}function A(f,d,g,p,m){let x=l(f,d,g);if(!n(x))return p;let y=i(x);return m-y<2.54||Math.abs(y-p)>2.35?p:Math.hypot(d-i(x,0),g-i(x,1))-e(x)<7.3?y+.075:p}function c(f,d,g,p,m,x){let y=l(f,p,m);if(!n(y)||x-i(y)<2.2||x-i(y)>4.8)return!1;let C=i(y,0)-p,_=i(y,1)-m,E=Math.hypot(C,_),I=E-e(y);return I<.45||I>7.4?!1:C*(p-d)+_*(m-g)>.64*E*Math.hypot(p-d,m-g)}let h=new Map;function u(f,d){let g=[];for(let y=f/160-1;y<=f/160+1;y++)for(let[C,_,E,,I,M,B]of r[y]??[])C<f-44||C>f+204||g.push({x:_,z:E,radius:Math.hypot(I,M)*.5+17,w:I/2,d:M/2,c:Math.cos(B),t:Math.sin(B)});if(!g.length)return;let p=[3,.014,.09,.235,.262],m=[3,.198,.569,.811,.597],x=14536634;for(let y of[-1,1]){let M=function(v){d([v.pt(1.68,-.43),v.pt(2.06,-.43),v.pt(2.06,v.top+.09),v.pt(1.68,v.top+.09)],x,p,[.22,.22,.74,.74])},B=function(){_&&M(_),_=null},C,_;for(let v=f;v<=f+160;v+=2){if(!n(v)){B(),C=null;continue}let w=s?.get(y*v),T=i(v,0)+(w?.x??0),b=i(v,1)+(w?.z??0),Q=i(v),N=e(v),U=t(v),D=y*Math.cos(U),O=-y*Math.sin(U),G=(K,nt)=>[T+D*(N+K),Q+nt,b+O*(N+K)],z=Gv(T,b,D,O,g)-N,q=K=>o(T+D*(N+K),b+O*(N+K))??Q,Z=z<7.4&&q(z)<Q+1.4,ct=Z?Math.max(1.48,z+.52):1.76,H=1-.46*a(v,y*(N+1.24)),k=q(12)-Q,X=Math.min(1.96,.78+.34*Math.max(0,k));h.set(y*v,ct);let j={pt:G,dist:z,approach:Z,light:H,top:X,bank:k};if(C){let K=C,nt=j;if(!(K.approach||nt.approach)&&g.some(ot=>(ot.x-T)*D+(ot.z-b)*O>0&&(ot.x-T)**2+(ot.z-b)**2<ot.radius*ot.radius)&&Math.min(K.dist,nt.dist)>2.5&&(Math.max(K.bank,nt.bank)>.12||Math.floor((v+y*4)/2)%12<9)){_||M(K),_=nt;let ot=(_t,Dt,Ut,qt,Gt,ge,he)=>d([K.pt(_t,Dt(K)),nt.pt(_t,Dt(nt)),nt.pt(Ut,qt(nt)),K.pt(Ut,qt(K))],ge,Gt,he),Bt=_t=>_t.top,St=_t=>_t.top+.092;ot(1.68,()=>-.43,1.68,Bt,p,x,[.16,.16,nt.light*.84,K.light*.84]),ot(1.68-.042,Bt,1.68-.042,St,m,11839642,[.53,.53,.8,.8]),ot(1.68-.042,St,2.06,St,m,15655633,[K.light,nt.light,nt.light,K.light]),ot(2.06,St,2.06,()=>-1.4,p,9076334,[.85,.85,.28,.28])}else B()}C=j}B()}}return{threshold:A,shopClear:c,build:u,width:(f,d)=>h.get(d*f)??(n(f)&&f>960?1.76:void 0)}}import{elbowCue as FB}from"./relay.js";import{unpack as kv}from"./packed.js";var Ku={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},Vu=8192;function zv(i,t){let e=new Uint16Array(i),n=0,s=new Uint8Array(i),r=new Uint8Array(Vu);for(let o=0;o<e.length;o+=Vu){let a=Math.min(Vu,e.length-o),l=2*o+a;r.set(s.subarray(2*o,l));for(let A=0;A<a;A++){n=n+r[A]+(s[l+A]<<8)-128&65535;let c=o+A;e[c]=n+(c<t?0:e[c-t])}}}function Hv(i,t){let{Type:e,stride:n,size:s}=Ku[i];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+i);if(e.BYTES_PER_ELEMENT===2)zv(t,n);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<n?0:r[a-n])}return t}async function hA(i){if(typeof DecompressionStream=="function")try{return Hv(i,await kv(Ku[i].pack))}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=Ku[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function Jg(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,l,A,c,h=1,u){e.fill(1/0),n.fill(-1);for(let f=0;f<o.length;f++){let d=o[f];if(d===a)continue;let g=s[d.id],p=h*(d.s-a.s);if(d!==l&&p>=t+g*.65)continue;let m=d.x-a.x-A*.45,x=d===l?-1/0:p+(u?u.body[d.id]:m*m*(c<1?1.3:.56))-g*.85,y=i-1;if(!(x>=e[y])){for(;y>0&&x<e[y-1];)e[y]=e[y-1],n[y]=n[y-1],y--;e[y]=x,n[y]=d.id}}s.fill(0),s[a.id]=1;for(let f=0;f<i&&n[f]>=0;f++)s[n[f]]=1;return s}}function Xg(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,l){if(o<=0)return 1/0;let A=Math.abs(s),c=Math.abs(r);if(A>=o+a||c>=o+l)return 1/0;let h=Math.max(0,(A+a-o)/(2*a)),u=Math.max(0,(c+l-o)/(2*l));return 1.35*(A/o)**2+6*(h+u)}function n(s,r,o,a){let l=o.elements,A=a.elements,c=l[0]*r.x+l[4]*r.y+l[8]*r.z+l[12],h=l[1]*r.x+l[5]*r.y+l[9]*r.z+l[13],u=l[3]*r.x+l[7]*r.y+l[11]*r.z+l[15];i[s]=e(c+.34*l[4],h+.34*l[5],u+.34*l[7],.32*A[0],.54*A[5]),t[s]=e(c-.32*l[4],h-.32*l[5],u-.32*l[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function Zg(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),l=t.get(o*1e3+a);if(l===void 0)return null;let A=(s-192*o)/(4*n),c=(r-192*a)/(4*n),h=l+n*(Math.floor(A)+49*Math.floor(c)),u=A%1,f=c%1;return((1-Math.max(u,f))*i[h]+Math.min(u,f)*i[h+50*n]+Math.max(0,u-f)*i[h+n]+Math.max(0,f-u)*i[h+49*n])/20}}function jg(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(l,A,c,h){let u=i.length/3,f=Math.min(l.y-.18,c-1.5);r=Math.max(r,l.y-c),i.push(l.x,l.y,l.z,l.x,f,l.z);let d=l.x/9,g=l.z/9;t.push(d,g,d,g),e.push(h[0],0,h[2],h[0],0,h[2]),s.push(1,1,1,.57,.57,.57),A||n.push(u-2,u-1,u,u,u-1,u+1)}function a(l,A){if(r<.03)return;let c=new Ft;for(let[u,f,d]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])c.setAttribute(u,new xt(f,d));c.setIndex(n);let h=new Xt(c,A);h.receiveShadow=!0,l.add(h)}return{add:o,finish:a}}async function uA(i,t,e,n,s){async function r(o,a={}){let l=await fetch(o,{signal:e});if(!l.ok)throw Error("Photo "+o+" returned "+l.status);let A=await l.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}function za(i){i.dispose(),i.image.close()}function fA(i,t,e,n,s,r){let o={},a=Array.from({length:n},(c,h)=>({id:-1,request:null,map:o[e+"Map"+h]={value:i},rect:o[e+"Rect"+h]={value:new L}}));async function l(c,h,u,f,d){if(c.request?.abort(),c.request=null,c.map.value!==i&&za(c.map.value),c.map.value=i,c.rect.value.set(0,0,0),c.id=h,h<0)return;let g=c.request=new AbortController;try{let p=await uA(u,t,g.signal,s,r);if(c.request!==g){p.close();return}let m=new Ye(p);m.flipY=!1,m.colorSpace=Ie,m.anisotropy=t?1:4,m.needsUpdate=!0,c.map.value=m,c.rect.value.set(f,d,0)}catch(p){g.signal.aborted||console.warn("Using regional imagery for "+u,p)}finally{c.request===g&&(c.request=null)}}function A(c,h){let u=c.rect.value;c.map.value!==i&&u.z<1&&(u.z=Math.min(1,u.z+h))}return{uniforms:o,slots:a,replace:l,fade:A}}var $g=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var Vv=new Set($g),Si=768;function tm(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=fA(i,t,"valley",4,Si,Si);return{uniforms:e,update(o,a,l){let A=Math.floor(o/Si-.5),c=Math.floor(a/Si-.5);for(let h=A;h<A+2;h++)for(let u=c;u<c+2;u++){let f=n[(h&1)+2*(u&1)],d=h*1e3+u;if(r(f,l*2.5),f.id===d)continue;let g=Math.max(0,Math.abs(o-(h+.5)*Si)-Si/2),p=Math.max(0,Math.abs(a-(u+.5)*Si)-Si/2),x=g*g+p*p<=365*365&&Vv.has(d)?d:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-h)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;x!==f.id&&s(f,x,"valley/"+h+"-"+u+".jpg",h*Si,u*Si)}}}}var dA=`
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
}`;function em(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let l=[],A=[],c=[],h=[],u=new L,f=r?6:12;for(let p=o;p<=a;p+=r?2:1){let m=e(p),x=n(p),C=1.1+nn.smoothstep(p,512,578)*(1-nn.smoothstep(p,757,816))*(9+1.5*Math.sin(p*.142)+.6*Math.cos(p*.61));for(let _=0;_<=f;_++){let E=_/f,I=-.76+C*E,M=p+.55*I,B=.38*Math.sin(M*1.18)+.6*Math.sin(M*.42)+.13*Math.cos(p*6.72+I*3),v=x+1.82+E*E*3.6+B*(.6+E*.3)+.21*Math.sin(p*.07);u.set(v,I,0).applyMatrix4(m);let w=l.length/3;l.push(u.x,u.y,u.z),c.push((p+.26*I)/6.7,I/6);let T=(.84+.24*Math.sin(M*1.18))*(.44+.56*nn.smoothstep(I,-.45,1.1));if(h.push(T*.37,T*(.64+E*.22),T*(1.19-.34*E)),p>o&&_){let b=w-f-1;A.push(b-1,b,w,w,w-1,b-1)}}}let d=new Ft;for(let[p,m,x]of[["position",l,3],["uv",c,2],["color",h,3]])d.setAttribute(p,new xt(m,x));d.setIndex(A),d.computeVertexNormals(),s.cutting??=new we({map:s.stone.map,side:oe,vertexColors:!0,flatShading:!0});let g=new Xt(d,s.cutting);g.receiveShadow=!0,g.castShadow=!r,i.add(g)}import{balance as LB,grip as NB,topGrip as UB}from"./cycling-motion.js";import{spectatorZone as fr}from"./summit.js";var Kv=[[[238,334,188,249,332,372],[40,148,58,104,192,250,332,371]],[[249,331,323,374],[42,139,54,106,-217,279,324,373]],[[247,345,182,233,331,378],[36,140,49,98,332,379]],[[193,406,109,326],[37,97,58,104,-181,264,339,377]],[[231,319,183,244,326,359],[37,112,51,101,208,265,344,375]],[[237,319,198,254,330,377]],[[236,341,200,253,331,368],[34,150,57,111,-187,261,330,371]],[[227,341,-311,373],[36,153,-48,108,-183,249,-328,380]],[[41,138,-19,51,59,109,-117,148,199,248,-292,321,329,373,-380,410]]];function nm(i,t,e,n,s,r,o,a){let[l,A,c,h,u]=o,f=A>h,d=y=>e+(n-e)*((y/418-A)/(h-A)),g=y=>s+(r-s)*((y-c)/(u-c)),p=y=>a[0]+(a[2]-a[0])*((y-c)/(u-c));function m(y,C,_,E,I=0){let M=d(y),B=d(C),v=g(_),w=g(E),T=p(_),b=p(E),Q=t(M,v,I),N=t(B,v,I),U=t(B,w,I),D=t(M,w,I),O=y/418,G=C/418;if(i([Q,N,U,D],[l,O,_,G,E],I<0?[T*.87,T*.87,b*.61,b*.61]:[T,T,b,b]),!I)return;let z=t(M,v),q=t(B,v),Z=t(B,w),ct=t(M,w),H=[.68,.68,.48,.48];i([z,Q,D,ct],[l,O,_,O,E],H),i([N,q,Z,U],[l,G,_,G,E],H),i([z,q,N,Q],[l,O,_,G,_],I<0?null:H),i([D,U,Z,ct],[l,O,E,G,E],I<0?H:null)}let x=c;for(let y of Kv[l]){let C=1-y[1]/418,_=1-y[0]/418;if(C<c||_>u)continue;m(A*418,h*418,x,C);let E=A*418;for(let I=2;I<y.length;I+=2){let M=f?y.length-I:I,B=Math.abs(y[M]),v=y[M+1],w=f?v:B,T=f?B:v;m(E,w,C,_),m(w,T,C,_,y[M]<0?.085:-.18),E=T}m(E,h*418,C,_),x=_}m(A*418,h*418,x,u)}var pA=[2,.024,.512,.091,.571];function im(i,t,e,n,s,r,o,a,l){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let c=(e+n)/2,h=Math.min(1.45,A*.22),u=s+r*1.075,f=u-h*.31,d=f-.17;for(let x of[-.5,0,.5]){let y=c+x*A;if(!l(t(y,d),t(y,d,h)))return!1}let g=2*Math.round(A/.88)+1,p=[2314059,9318443,3231344][a],m=16775390;for(let x=0;x<g;x++){let y=c+A*(x/g-.5),C=c+A*((x+1)/g-.5),_=x%2?m:p,E=t(y,f,h),I=t(C,f,h);i([E,I,t(C,u,.025),t(y,u,.025)],pA,[.92,1,.67,.61],_);let M=t(y,d+.032,h),B=t(C,d+.032,h);i([M,B,I,E],pA,[.77,.74,.62,.64],_),o||i([B,M,t((y+C)/2,d,h)],pA,[.74,.77,.82],_)}for(let x of[c-A/2,c+A/2])i([t(x,f,.02),t(x,f,h),t(x,u,.02)],pA,[.34,.58,.68],p);return!0}var To=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],lr=2226.6;function sm(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=lr-6.3,a=lr-13.7;for(let l=0;l<To.length;l++){let p=function(m,x,y,C,_,E=0,I=r,M=null){i([g(x,y,E),g(m,y,E),g(m,C,E),g(x,C,E)],I,M,_)},[A,c]=To[l],[h,u]=To[(l+1)%To.length],f=Math.hypot(h-A,u-c),d=Math.ceil(f/2.5),g=(m,x,y)=>[A+(h-A)*m+(u-c)*y/f,x,c+(u-c)*m-(h-A)*y/f];for(let m=0;m<d;m++){let x=m/d,y=(m+1)/d;p(x,y,e,o,11577242,0,s,[.29,.29,.75,.75]),p(x,y,o,lr,7830913,0,r,[.82,.82,.55,.55]),p(x,y,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),p(x,x+.135/f,o,lr,3553603,.12),n||(p(x,y,o+2.8,o+2.92,2436409,.1),p(x,y,o+4.16,o+4.34,2698806,.1),p(x,y,o+.2,o+.48,10367537,.1))}if(p(0,1,lr-.42,lr,2369077,.19),l===0||l===6)for(let m of[.12,.57])p(m,m+.28,a-.8,o-.46,3487283,.08),p(m+.015,m+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[l,A,c,h]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([l,A,c].map(u=>[To[u][0],lr,To[u][1]]),h,[0,0,4,3])}function hm(){let t=new Uint8Array(262144),e=1729,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(256);for(let o=0;o<256;o++)s[o]=13*Math.sin(o*Math.PI/32)+15*n();for(let o=0;o<16;o++)for(let a=0;a<8;a++){let l=146+92*n(),A=n()<.16;for(let c=0;c<32;c++){let h=a*32+c+o%2*16&255,u=s[h]+17*n();for(let f=0;f<16;f++){let d=4*((o*16+f)*256+h),g=f===0?1.27:f>=13?.36:1.12-f*.026,p=Math.min(255,(l+u+22*n())*g*(c<2?.52:1));t[d]=A?p:p*.91,t[d+1]=p*.96,t[d+2]=A?p*.82:p,t[d+3]=255}}}let r=new Qe(t,256,256);return r.wrapS=r.wrapT=ze,r.generateMipmaps=!0,r.minFilter=Ne,r.magFilter=ue,r.needsUpdate=!0,new we({map:r,vertexColors:!0,side:oe})}var Yu=[3,.012,.03,.165,.94],gA=[3,.012,.21,.158,.42],rm=[3,.38,.63,.62,.91],om=[0,1,2,4,5,6,7,8],am=[16182754,14273977,14738394,16179659,13818590],cm=[6449528,4673114,6580601,5463142,7760995,9916473];function lm(){let i=[],t=[],e=[],n=[],s=new vt,r,o,a,l;function A(u,f,d){r=u,o=f,a=Math.cos(d),l=Math.sin(d)}function c(u,f,d,g){let p=i.length/3;s.set(f);let[m,x,y,C]=d;for(let _=0;_<u.length;_++){let[E,I,M]=u[_];i.push(r+a*E+l*M,I,o+a*M-l*E);let B=g?.[_]??1;t.push(s.r*B,s.g*B,s.b*B),e.push(u.length===3&&_===2?(m+y)*.5:_===1||_===2?y:m,_<2?x:C)}n.push(p,p+1,p+2),u.length===4&&n.push(p,p+2,p+3)}function h(u,f){if(!n.length)return;let d=new Ft;for(let[p,m,x]of[["position",i,3],["uv",e,2],["color",t,3]])d.setAttribute(p,new xt(m,x));d.setIndex(n),d.computeVertexNormals();let g=new Xt(d,f);g.castShadow=g.receiveShadow=!0,u.add(g)}return{origin:A,face:c,add:h}}function Am([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function Yv(i,t,e,n,s,r){let o=e>=7.5?2:1,a=1/Math.hypot(1,s);for(let l=0;l<o;l++){let c=function(h,u,f,d,g){let p=(m,x)=>{let y=n*.63-x*a;return[A+t*m,r-y*s+f,t*y]};i([p(-h,-u),p(h,-u),p(h,u),p(-h,u)],gA,g,d)},A=o===1?0:(l?1:-1)*e*.42;c(.63,.81,.045,3157547,[1.8,1.8,.7,.7]),c(.51,.68,.075,12113133,[.28,.38,1.4,1.1])}}function*um(i,t,e,n,s,r,o,a,l){if(!t?.length&&!a)return;let A=lm(),c=lm(),h=0;for(let[u,f,d,g,p,m,x,y]of t??[]){let X=function(j,K,nt,It,ot,Bt){for(let St=0;St<4;St++){let _t=(Dt,Ut)=>[j+nt*[1,1,-1,-1][Dt%4],Ut,K+nt*[1,-1,-1,1][Dt%4]];if(z([_t(St,It),_t(St+1,It),_t(St+1,ot),_t(St,ot)],Yu,null,Bt?E:11373429),Bt){let Dt=_t(St,ot),Ut=_t(St+1,ot);c.face([Dt,Ut,[j,ot+nt*2.75,K]],4212308,[0,0,1,2])}}Bt||c.face([[j-nt,ot,K+nt],[j+nt,ot,K+nt],[j+nt,ot,K-nt],[j-nt,ot,K-nt]],3157289,[0,0,.25,.25])};++h%3===0&&(yield i);let C=e(),_=e(),E=am[Math.floor(C*am.length)],I=cm[Math.floor(_*cm.length)],M=Math.cos(x),B=Math.sin(x),v=(j,K)=>n(f+j*M+K*B,d-j*B+K*M)??s(u),w=p/2,T=m/2,b=[v(-w,-T),v(w,-T),v(w,T),v(-w,T)],Q=v(0,0)-.14,N=Math.min(Q-10,...b)-2.8,U=Q+g,D=y?.86:Math.min(.53+.34*C,5.5/T),O=U+T*D,G=y?3:g<4.7?C<.6?3:7:om[Math.floor(_*73+C*51)%om.length];A.origin(f,d,x),c.origin(f,d,x);let z=(j,K,nt,It=E)=>A.face(j,It,Am(K),nt);if(u===64860&&Math.abs(f-26526.97)<.1){sm(z,c,N,o);continue}let q=o?0:s(u,0)-f,Z=o?0:s(u,1)-d,ct=q*M-Z*B,H=q*B+Z*M;for(let j=0;j<4;j++){let K=j%2?m:p,nt=(Ut,qt,Gt=0)=>{switch(j){case 0:return[Ut,qt,T+Gt];case 1:return[w+Gt,qt,-Ut];case 2:return[-Ut,qt,-T-Gt];default:return[-w-Gt,qt,Ut]}},It=(Ut,qt,Gt,ge,he,ye,$t,ae)=>z([nt(Ut,Gt,ae),nt(qt,Gt,ae),nt(qt,ge,ae),nt(Ut,ge,ae)],he,ye,$t),ot=(j%2?ct:H)*(j<2?1:-1)-(j%2?w:T),St=!o&&ot>3.5&&ot<13&&q*q+Z*Z<676?(...Ut)=>nm(z,nt,...Ut):It,_t=Math.max(1,Math.round(K/9.5)),Dt=K/_t;for(let Ut=0;Ut<_t;Ut++){let qt=-K/2+Ut*Dt,Gt=qt+Dt,[ge,,he]=nt((qt+Gt)*.5,0),ye=Math.min(Q,Math.max(Q-8,v(ge,he)-.18)),$t=a&&!y?a.threshold(u,f+ge*M+he*B,d-ge*B+he*M,ye,U):ye,ae=U-$t,V=Math.max(1,Math.min(7,Math.round(ae/3.05))),xe=y?3:Ut===0||G===5?G:(G+Ut*2)%9,Kt=(j+Ut)%2?.987:.013,pt=1-Kt,le=at=>{let[it,,mt]=nt(at,0);return v(it,mt)},kt=le(qt),Ht=le(Gt),F=v(ge,he),S=$t-Math.min(kt,F,Ht),Y=S>.38?Math.max(N,$t-S-.65):$t;if(Y>N+.001&&It(qt,Gt,N,Y,Yu,[.19,.19,.48,.48],11246477),S>.38){let at=Math.ceil(($t-Y)/(o?2.6:1.6)),it=Math.ceil(Dt/(o?3.8:2.6)),mt=(ht,J)=>.38+.49*nn.smoothstep(ht-J,-.05,.84);for(let ht=0;ht<it;ht++){let J=qt+Dt*ht/it,tt=qt+Dt*(ht+1)/it,ut=le(J),Ct=le(tt);for(let P=0;P<at;P++){let st=Y+($t-Y)*P/at,lt=Y+($t-Y)*(P+1)/at,ft=.05+.105*((P+ht)%3);It(J,tt,st,lt,[3,.012,ft,.232,ft+.16],[mt(st,ut),mt(st,Ct),mt(lt,Ct),mt(lt,ut)],14602947)}}!o&&S>.83&&It(qt,Gt,$t-.14,$t,[3,.204,.57,.82,.6],null,12104358,.034)}if(y){It(qt,Gt,$t,U,Yu,[.57,.57,.83,.83]);let at=(qt+Gt)/2;It(at-.72,at+.72,$t+ae*.28,U-1.12,rm,null,7563106,.045)}else{let at=V===1?U:$t+ae*2/V,it=ae/V,mt=Math.max(kt,F,Ht)-$t,ht=mt>.78?Math.min(V,Math.ceil((mt-.65)/it)):0;if(ht){let J=$t+ht*it,tt=Math.ceil(Dt/(o?4.6:3.8));for(let ut=0;ut<tt;ut++){let Ct=qt+ut*Dt/tt,P=qt+(ut+1)*Dt/tt,st=le(Ct),lt=le(P),ft=(yt,Et)=>.32+.56*nn.smoothstep(yt-Et,-.08,.95);for(let yt=0;yt<ht;yt++){let Et=$t+yt*it,Jt=Et+it,dt=.02+.052*((ut+yt)%3);It(Ct,P,Et,Jt,[3,.012,dt,.235,dt+.335],[ft(Et,st),ft(Et,lt),ft(Jt,lt),ft(Jt,st)],14602947)}}ht<V&&!o&&It(qt,Gt,J-.115,J,[3,.2,.57,.82,.6],null,12104358,.032)}else{let J=!1;xe===8&&V>=2&&a?.shopClear&&(J=im(z,nt,qt,Gt,$t,it,o,Math.floor(C*3),([ut,Ct,P],[st,,lt])=>a.shopClear(u,f+ut*M+P*B,d-ut*B+P*M,f+st*M+lt*B,d-st*B+lt*M,Ct)));let tt=V>2?1:.76;if(J){let ut=$t+1.075*it,Ct=.012+.976*1.075/2;It(qt,Gt,$t,ut,[xe,Kt,.012,pt,Ct],[.62,.62,.38,.38]),St(qt,Gt,ut,at,[xe,Kt,Ct,pt,.988],[.89,.89,tt,tt])}else St(qt,Gt,$t,at,[xe,Kt,.012,pt,V===1?.485:.988],[.63,.63,tt,tt])}for(let J=ht||2;J<V;J++)It(qt,Gt,$t+ae*J/V,$t+ae*(J+1)/V,[xe,Kt,.52,pt,.987],[1,1,.78,.78])}}j%2&&(z([nt(-T,U),nt(T,U),nt(0,O)],[0,.17,.51,.74,.596],[.71,.71,.52],G===4?14661797:G===1||G===3?11643553:E),O-U>1.65&&!o&&(It(-.51,.51,U+.12,U+1.24,gA,null,4602164,.035),It(-.43,.43,U+.18,U+1.17,rm,null,11840163,.05))),!o&&!(j%2)&&It(-w,w,U-.16,U,gA,null,4864304,.045)}let k=.31;for(let j of[-1,1]){let K=-j*(w+k),nt=-K,It=j*(T+k),ot=U-D*k,Bt=(p+k*2)/3.2,St=Math.hypot(T+k,O-ot)/3.2;c.face([[K,ot,It],[nt,ot,It],[nt,O,0],[K,O,0]],I,[0,0,Bt,St],[.69,.69,1.22,1.22]),z([[K,ot-.16,It],[nt,ot-.16,It],[nt,ot,It],[K,ot,It]],gA,null,4667698)}if(!y&&p>=9&&m>=6&&g>=4&&_<.83){let j=Math.max(0,u-24),K=s(j,0)-f,nt=s(j,1)-d,It=K*B+nt*M;K*K+nt*nt<2116&&Math.abs(It)>T+5&&Yv(z,Math.sign(It),w,T,D,O)}y&&t.some(([,j,K,,nt,It,,ot])=>ot&&nt*It>p*m&&Math.hypot(j-f,K-d)<26)||(y?X(w*.54,0,Math.min(.4*w,.65*T,2.4),Q,O+3.2,!0):g>4.3&&X(p*(C-.5)*.74,.15*T,.32,U-.15,O+.45+_,!1))}a&&(yield i,A.origin(0,0,0),a.build(l,(u,f,d,g)=>A.face(u,f,Am(d),g))),yield i,A.add(i,r.wall),c.add(i,r.slate)}function fm(i,t,e,n,s,r,o,a,l){let A=[],c=[],h=[],u=[],f=new L,d=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let m of[-1,1]){let x=!1;for(let y=t;y<=t+160;y+=2){let C=s(y);if(!x&&!C)continue;let _=e(y),E=n(y),I=1-.57*o(y,m*(E+.7)),M=a?.width(y,m)??1.35,B=l?.get(m*y);d[6][0]=M,d[6][2]=M>1.76?.43:.52,d[7][0]=M+.01;for(let v=0;v<d.length;v++){let[w,T,b]=d[v],Q=A.length/3;if(f.set(m*(E+w),T,0).applyMatrix4(_),B&&(f.x+=B.x,f.z+=B.z),A.push(f.x,f.y,f.z),c.push(b*.72*I,b*.69*I,b*.63*I),h.push(w,y/2),x&&v){let N=Q-d.length;u.push(N-1,Q-1,Q,N-1,Q,N)}}x=C}}if(!u.length)return;let g=new Ft;g.setAttribute("position",new xt(A,3)),g.setAttribute("color",new xt(c,3)),g.setAttribute("uv",new xt(h,2)),g.setIndex(u),g.computeVertexNormals();let p=new Xt(g,r);p.receiveShadow=!0,i.add(p)}function dm(i){let t=new we({side:oe,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var Wu=new Map;function pm(i,t){Wu.has(t)||Wu.set(t,new or(t));let e=Wu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return Nu(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let l=r[a]*2;o[a]=s[l]+s[l+1]*t}return o}}var mA=`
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
}`,qu=new Map;function gm(i,t){let e=i*100+t;if(qu.has(e))return qu.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,l=a+t/2*(i+1),A=[];for(let c=0;c<t;c+=o===0?1:t)A.push(a+c*i);for(let c=0;c<t;c+=r+t===i-1?1:t)A.push(a+t*i+c);for(let c=t;c>0;c-=o+t===i-1?1:t)A.push(a+c*i+t);for(let c=t;c>0;c-=r===0?1:t)A.push(a+c);for(let c=0;c<A.length;c++)n.push(l,A[c],A[(c+1)%A.length])}let s=new ls(n,1);return qu.set(e,s),s}var mm=()=>Ju("woodlight",1,Ve),Im=()=>Ju("crags",1,Ve),xm=()=>Ju("pasture",2,cn);async function Ju(i,t,e){let n=[];try{let l=await fetch(i+".mip"),A=new Uint8Array(await l.arrayBuffer());if(!l.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let c=0;for(let h=512;h>=1;h/=2){let u=c+h*h*t;n.push({data:A.subarray(c,u),width:h,height:h}),c=u}}catch(l){console.warn("Using neutral lighting for "+i,l),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Qe(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ze,a.magFilter=ue,a.minFilter=Ne,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Cm(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let l=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let c=A*o/128,h=Math.floor(c),u=n(c-h),f=h*o,d=(h+1)%o*o;for(let g=0;g<128;g++){let p=g*o/128,m=Math.floor(p),x=(m+1)%o,y=n(p-m),C=l[f+m]*(1-y)+l[f+x]*y,_=l[d+m]*(1-y)+l[d+x]*y;t[A*128+g]+=a*(C*(1-u)+_*u)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Qe(new Uint8Array(s.buffer),128,128,Ve);return r.wrapS=r.wrapT=ze,r.minFilter=r.magFilter=ue,r.needsUpdate=!0,r}function ym(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],l=[];for(let g of[0,1,5,8,11,13,14])for(let p=0;p<=r;p++){let m=g*s+p*(s-1)/r,x=o.length/3;o.push(...n.attributes.position.array.subarray(3*m,3*m+3)),a.push(...n.attributes.uv.array.subarray(2*m,2*m+2)),p&&g&&l.push(x-r-2,x-r-1,x-1,x-1,x-r-1,x)}let A=i.bunchJersey=new Ft;A.setAttribute("position",new xt(o,3)),A.setAttribute("uv",new xt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(l),A.computeVertexNormals();let c=t.bunchJersey=new we({map:t.jersey.map});c.onBeforeCompile=t.jersey.onBeforeCompile,c.customProgramCacheKey=t.jersey.customProgramCacheKey;let h=new we({vertexColors:!0});h.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let u=1645353,f=15527144;function d(g,p,m=e?5:6){let x=[],y=[],C=[];for(let[E,I,M]of p){let B=new vt(M);for(let v=0;v<m;v++){let w=v*2*Math.PI/m,T=x.length/3,b=v===m-1?T-v:T+1;x.push(Math.sin(w)*I,E-.5,Math.cos(w)*I),y.push(B.r,B.g,B.b),T>=m&&C.push(T-m,b-m,T,T,b-m,b)}}let _=i[g]=new Ft;_.setAttribute("position",new xt(x,3)),_.setAttribute("color",new xt(y,3)),_.setIndex(C),_.computeVertexNormals(),t[g]=h}d("bunchThigh",[[-.14,.013,u],[-.04,.085,u],[.14,.1,u],[.64,.081,u],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),d("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,f],[.94,.033,f],[1.08,.036,f]]),d("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,u],[1.1,.044,u]],4),i.bunchSleeve=new bn(.052,.075,1,6,1,!0)}var _m=[7300,7900,9e3,9700,9800,10500,10400,10600];function Em(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=fA(i,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let l=Math.floor((o+14.03-26400)/4e3);for(let A=l;A<=l+1;A++){let c=n[A&1],h=A>=0&&A<_m.length?A:-1;c.id!==h&&s(c,h,"ridges/"+h+".jpg",22400+4e3*h,_m[h]),r(c,a*2)}}}}var IA=`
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
}`;function Xu(){let i=[],t,e;function n(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of i)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:i,update:n}}function Mm(i,t,e,n){let s=Xu(),r=Xu(),o=Xu(),a=[],l=[];for(let A of i.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?l.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,c,h,u,f)=>{let d=t-A,g=d<(n?95:210)&&-d<(c?320:170),p=d<29;s.update(g,p),r.update(d<(n?88:155)&&-d<(c?320:176)),o.update(d<(n?175:320)&&!(h&&t<960&&A<960),d<52&&-d<212),i.updatePlants?.(A,c);for(let m of l)m.updateCrowd(A);for(let m of a)m.visible=g,g&&m.selectRocks(u,p?f:null)}}function vm(i,t){let e,n,s,r=0,o=0,a=0,l=0,A=0;function c(u,f,d){let g=Math.min(d,1.45),p=i&&t?Math.sqrt(62e4/(u*f)):g;n=Math.min(g,p),e=Math.min(i?.55:.7,n);let m=Math.max(.68,Math.sqrt(1280*800*.68**2/(u*f)));return s=Math.max(e,Math.min(n,i?m:g)),r=A=o=l=0,a=5,s}function h(u){if(!(u>0)||u>.25){l=0;return}if(l=u>=.125?l+1:0,l>=4&&s>e)return r=A=o=l=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,u),++r<15)return;let f=o/r;o=r=0,A=f<.0175?A+1:0;let d=f>.045?Math.sqrt(.03/f):f>.026?.91:A>=6?1.055:1,g=Math.min(n,Math.max(e,s*d));if(g!==s)return A=0,a=3,s=g,s}return{reset:c,sample:h}}var Wv=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function Bm(i,t,e=Wv,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function l(d){let g=i(d);return g?.next?{iterator:g,done:!1}:{value:g,done:!0}}function A(d){let g=d.iterator.next();d.value=g.value,d.done=g.done}function c(){a||s<0||!e||r?.done||(a=!0,e(h,{timeout:65}))}function h(d){if(a=!1,s<0)return;let g=d&&!d.didTimeout?d.timeRemaining()-.5:2;if(g>=.25||n()-o>=65){let p=n()+Math.min(2,g);for(r??=l(s);!r.done&&(A(r),!(n()>=p)););o=n()}c()}function u(d){d!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=d,o=n(),c())}function f(d){let g=d===s&&r?r:l(d);for(d===s&&(s=-1,r=null);!g.done;)A(g);return g.value}return{prepare:u,take:f}}async function Sm(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),xo("granite",e)]);s.colorSpace=Ie,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ze,t.stone=new we({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=qe,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let l=r[o++],A=r[o++];if(a>=3===e||a===4){let c=new Ft,h=new Os(new Float32Array(n,o*4,l*8),8);c.setAttribute("position",new Fn(h,3,0)),c.setAttribute("normal",new Fn(h,3,3)),c.setAttribute("uv",new Fn(h,2,6)),c.setIndex(new Yt(new Uint16Array(new Uint32Array(n,(o+l*8)*4,A)),1)),a===4&&!e?(i.scree=c,t.scree=t.stone):i["scan"+a%3]=c,t["scan"+a%3]=t.stone}o+=l*8+A}}function wm(i,t=!1){i.anisotropy=1;let e=new je({map:i,vertexColors:!0,side:oe,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=qe,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=Vn,n.uniforms.grassWind=qi,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function bm(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],l=[],A=[],c=[],h=new L;function u(g,p,m,x,y,C,_,E){let I=t?5:10,M=.65+.25*Math.sin(.185*p+m)+.1*Math.sin(.047*p),B=_?Math.round(M*(t?5:11)):0,v=E&&C>.14?Math.round(M*(t?8:21)):0,w=9+5*(1+Math.sin(.17*p+m)),T;for(let b=0;b<I+B+v;b++){let Q=b>=I+B;b===I+B&&(T=n,n=Math.imul(p+m,7585053));let N=b>=I,U=s()*2-1,D=Q?w+s()*7:N?3.12+s()*s()*5.8:b===0?.12+.18*s():.42+s()*s()*2.3,O=D>.63&&(y>=2||N&&s()<.22),G=Q?s()<.75?0:1:b===0?0:s()<.36?1:s()<.13?s()<.6?4:5:O?[2,3,6,7][Math.floor(s()*4)]:0,z=.5+.5*Math.sin(.41*p+1.7*m+.93*D);(G===4||G===5)&&z<.57&&(G=0);let q=(N?1:(.66+.34*z)*Math.min(1,.56+.48*D))*(G===4?.74:1)*(.41+s()*.58)*(b===0?.48:O?1.65:1)*(.52+M)*(Q?.64:1),Z=Math.min(1.34*q,.2+1.78*D),ct=-.05-.055*Math.max(0,D-.36)**2-q*.1,H=s()*1.88-.94,k=Math.cos(H)*Z*.5,X=Math.sin(H)*Z*.5,j,K;if(N&&(h.set(m*(x+D)-k,0,U-X).applyMatrix4(g),Q&&!E(h.x,h.z,Z)||(j=_(h.x,h.z),h.set(m*(x+D)+k,0,U+X).applyMatrix4(g),K=_(h.x,h.z),j==null||K==null||Math.abs(j-K)>q*.85)))continue;let nt=G%4*.25,It=G<4?.5:0,ot=(1.35+s()*.79)*(y>=2?.9:1.14)*(G===1?.53:G===4?.38:G===5?.76:1),Bt=m*(x+D),St=e&&!N?e(p-U+X,Bt-k):0,_t=e&&!N?e(p-U-X,Bt+k):0,Dt=r.length/3;N||c.push(Dt*3,m,p);for(let Ut=0;Ut<4;Ut++){let qt=Ut%2?1:-1,Gt=Ut>=2?1:0;h.set(m*(x+D)+qt*k,ct+Gt*q,U+qt*X).applyMatrix4(g),N&&(h.y=(qt<0?j:K)+(Gt-.19)*q),r.push(h.x,h.y,h.z);let ge=qt<0?St:_t,he=ot*(Gt?1.24:.46)*(t?1.22:1);o.push(he*(C>.2?1.1:1)*(1-.58*ge),he*(1-.49*ge),he*.96*(1-.32*ge)),a.push(nt+(qt>0?.247:.003),It+(Gt?.493:.007))}l.push(Dt,Dt+1,Dt+2,Dt+2,Dt+1,Dt+3)}T!==void 0&&(n=T)}function f(g,p,m){let x=m&&new Float32Array(m.pos.length/3);for(let y=0;y<c.length;y+=3){if(c[y+1]!==g)continue;let C=c[y],_=c[y+2],E=r[C+7]-r[C+1];if(m){let{pos:I,columns:M,begin:B}=m,v=(r[C]+r[C+3])*.5,w=(r[C+2]+r[C+5])*.5,T=.62+Math.min(1.18,E)*.94,b=(_-B)/2,Q=Math.min(.56,.68*E);for(let N=b-1;N<=b+1;N++)if(!(N<=0||(N+1)*M>=x.length))for(let U=N*M;U<(N+1)*M;U++){let D=I[3*U]-v,O=I[3*U+2]-w,G=1-(D*D+O*O)/(T*T);G>0&&(x[U]=Math.max(x[U],Q*G*G))}}for(let I=C;I<=C+3;I+=3){let M=p(_,r[I],r[I+2]);M!=null&&(r[I+1]=M-.18*E,r[I+7]=M+.82*E)}}if(m)for(let y=0;y<x.length;y++)m.colors[y*3]*=1-x[y],m.colors[y*3+1]*=1-.89*x[y],m.colors[y*3+2]*=1-.77*x[y]}function d(g,p){if(!l.length)return;let m=new Ft;m.setAttribute("position",new xt(r,3)),m.setAttribute("color",new xt(o,3)),m.setAttribute("uv",new xt(a,2)),m.setIndex(l);let x=new Xt(m,p);A.push(l.length),g.updatePlants=(y,C=!1)=>{let _=t?40:66,E=Math.max(0,Math.floor((y-i-(C?_:7))/2)),I=Math.min(A.length-1,Math.ceil((y-i+(C?7:_))/2));x.visible=I>E&&A[I]>A[E],x.visible&&m.setDrawRange(A[E],A[I]-A[E])},g.add(x)}return{add:u,finish:d,groundRoots:f,mark:()=>A.push(l.length)}}var Tm=new Be({side:oe,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});Tm.onBeforeCompile=i=>{i.uniforms.weather=qe,i.vertexShader=`varying vec2 panel;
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
  `)};var Zu=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function Rm(){let i=[],t=[],e=[],n=[],s=new L;function r(a,l,A,c,h){for(let u=0;u<Zu.length;u++){let[f,d,g]=Zu[u],p=i.length/3;if(s.set((c+f)*a,d,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(g,g,g),e.push(l,d),h&&u){let m=p-Zu.length;n.push(m-1,m,p,p,p-1,m-1)}}}function o(a){if(!n.length)return;let l=new Ft;for(let[c,h,u]of[["position",i,3],["uv",e,2],["color",t,3]])l.setAttribute(c,new xt(h,u));l.setIndex(n),l.computeVertexNormals();let A=new Xt(l,Tm);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var Se=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function Nm(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*Se(o,0,.32)*(1-Se(o,.48,1))*(1-Se(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function Um(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(Se(n,0,.18),1-Se(n,.82,1)),r=Math.min(Se(n,.3,.47),1-Se(n,.53,.7)),o=Math.min(Se(n,0,.16),1-Se(n,.2,.37))+Math.min(Se(n,.63,.8),1-Se(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Ha=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function Pm(i,t,e,n,s,r,o=0,a=0,l,A=-.09){let c=(Z,ct,H,k)=>n("bidon",16777215,Z,ct,H,1,1,1,k);for(let Z=0;Z<2;Z++)Z<e&&c(...Ha[Z]);if(!t)return;let{u:h,drink:u,reach:f,sip:d,slot:g}=t,p=Math.min(Se(h,.18,.44),1-Se(h,.56,.82)),m=Se(h,.54,.72),x=Se(p,0,.32),y=!u&&l?uu(l,g,x):null,[C,_,E,I]=u?Ha[g]:[.119,1.22,.17,0],M=I+(1.18-I)*p+.71*d,B=.065,v=B*(1-p),w=u?new L(C+.036,_+B*Math.cos(I),E+B*Math.sin(I)):y?new L(y.x+.012,y.y-.018,y.z):new L(C,_,E),T=A+.15*d,b=o+.075*Math.sin(a),Q=-.075*Math.cos(a),N=s+.081+Q*Math.cos(T)+.106*Math.sin(T),U=r-.122+Q*Math.sin(T)-.106*Math.cos(T),D=.012+.012*p,O=.018+.014*p,G=u?new L(b+.036,N-.105*Math.cos(M),U-.105*Math.sin(M)):new L(b+D,N-O-.054*Math.cos(1.42),U-.054*Math.sin(1.42)),z=1-p,q=w.multiplyScalar(z*z*z).addScaledVector(new L(u?.33:.39,u?.86:1.01,u?-.17:.08),3*z*z*p).addScaledVector(new L(.32,1.04,r-.43),3*z*p*p).addScaledVector(G,p**3);if(i.lerp(q,f),i.x+=(u?.095:.14+(2-g)*.024)*4*f*(1-f),u||(i.y-=(2-g)*.021*4*f*(1-f)),u)h<.18||h>.82?c(C,_,E,I):c(i.x-.036,i.y-v*Math.cos(M),i.z-v*Math.sin(M),M);else if(y&&h<.82){let Z=h<.18?y:new L(i.x-D,i.y+O,i.z),ct=1-Se(h,.757,.82);fu(n,Z,p,m,Xp(g,x)*ct)}}var qv=new L(0,0,1),Dm=new L,Qm=new ve,Fm=new ve,Lm=new An;function Om(i,t,e,n,s,r){return Dm.subVectors(t,i).normalize(),Qm.setFromUnitVectors(qv,Dm),Fm.setFromEuler(Lm.set(n,s,r)).slerp(Qm,e),Lm.setFromQuaternion(Fm)}var Jv=new L,Xv=new L;function Gm(i,t,e,n,s=0,r=0,o=0,a=0){let l=Jv.subVectors(t,i),A=l.length();l.divideScalar(A||1);let c=Se(o,0,.42)*(1-Se(t.y,1.13,1.36)),h=-e*a,u=h*(h>0?.68:.32)*(1-r),f=Xv.set(e*(.52-.42*s+1.25*r+.58*o+u),-1+.86*c,.86-1.35*s-.8*c);f.addScaledVector(l,-f.dot(l)).normalize();let d=.304,g=.315,p=(A*A+d*d-g*g)/(2*Math.max(.01,A));n.copy(i).addScaledVector(l,p).addScaledVector(f,Math.sqrt(Math.max(0,d*d-p*p)))}function km(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=Se(s,-.3,.85)*(1-Se(s,2.3,4.25)),a=Se(r,0,.38)*(1-Se(r,.98,1.72));e=Math.max(e,o*a)}return e}function zm(i,t,e,n,s,r,o){let a=new L(n*.135,1.19,.185),l=r<2,A=s?-.046:.052,c=t.clone();c.y+=A;let h=l?Ha[r]:null,u=h?new L(n*.07,h[1]+A,h[2]-.03):a,f=new L(n*.36,1.01,.012),d=Se(e,0,.19),g=Se(e,.19,.45),p=Se(e,.16,.45),m=Se(e,.55,.7),x=Se(e,.7,.87),y=Se(e,.87,1);if(s){let E=i.clone();i.lerp(a,d).lerp(c,g).lerp(E,Se(e,.55,.86))}else{let E=i.clone();i.lerp(c,p).lerp(f,m).lerp(u,x).lerp(E,y)}if(s?e<.19||e>=.5:e<.5)return;let C=i.clone();C.y-=A;let _=s?0:(h?.[3]??0)*x;if(!s&&e>=.87){if(!l)return;C.set(h[0],h[1],h[2])}l?o("bidon",16777215,C.x,C.y,C.z,1,1,1,_):o("box",16734525,C.x,C.y,C.z,.072,.158,.032)}function Hm(i){return Se(i,.59,.78)*(1-Se(i,.87,1))}var Km=.449,Ym=.439;function xA(){return{pedal:new L,ankle:new L,knee:new L,hip:new L,shoe:null,detached:new L,quad:0,calf:0,pitch:0}}var Zv=new L,jv=new L,$v=new L;function Wm(i,t,e,n,s=0,r=0,o=null,a=xA()){let l=i+(t>0?Math.PI:0),A=Math.cos(l),c=Math.sin(l),h=a.pedal.set(.095*t,.32+.169*A,.03-.169*c),f=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*c+.068*A+.062*c*A,d=-.055+(o?.ankleDrive??1)*(f+.055),g=t*(o?.footLoad||0);d+=.16*g*Math.max(0,g>0?-A:A);let p=o?.brakeBrace?o.brakeBrace*c*c*(.8+.2*c):0;d+=.17*p;let m=h;if(o?.support===t&&o.free>0){let{free:U,travel:D,rock:O}=o,G=4*U*(1-U),z=t*(.242+.012*(1-t)),q=(.038-z*Math.sin(O))/Math.cos(O);m=a.detached.set(z,q,-.066+Math.min(D,.21)),m.lerp(h,1-U),m.x+=t*.052*G,m.y+=.065*G,d+=(-.39-d)*U}let x=a.ankle.set(m.x,m.y+.063*Math.cos(d)-.065*Math.sin(d),m.z+.063*Math.sin(d)+.065*Math.cos(d)),y=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),C=Zv.subVectors(y,x),_=C.length();C.normalize();let E=Math.max(0,-t*r)*Math.max(0,A),I=jv.set(t*(.045+.045*A+E),C.z,-C.y);I.addScaledVector(C,-I.dot(C)).normalize();let M=Km,B=Ym,v=(_*_+B*B-M*M)/(2*_),w=Math.sqrt(Math.max(0,B*B-v*v)),T=a.knee.copy(x).addScaledVector(C,v);if(t*(T.x+w*I.x)<.087&&w>1e-6){let U=$v.set(t,0,0);U.addScaledVector(C,-U.dot(C)).normalize();let D=Math.min(1,(.087-t*T.x)/(w*Math.abs(U.x)));I.addScaledVector(U,-I.dot(U)).normalize().multiplyScalar(Math.sqrt(1-D*D)).addScaledVector(U,D)}T.addScaledVector(I,w);let b=o?.tension??0,Q=Math.max(0,.866*c+.5*A),N=Math.max(0,.766*c-.643*A);return a.quad=b*Q*Q+.52*p,a.calf=b*N*N+.36*p,a.shoe=m,a.pitch=d,a}var Vm=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function qm(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(C=>Vm[C]):Vm.slice(),e=t.findIndex(([C])=>C===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,{geometry:r,position:o,normal:a,next:l,reset:A,finish:c}=tA(t.length,n,s,x);r.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(C=>C[4]===2),last:t.findLastIndex(C=>C[4]===2)};let h=new Be({vertexColors:!0,shininess:15,specular:1513252}),u=new Xt(r,h);i||Xl(u,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.renderOrder=-4;let f=[new vt(2435128),null,null,new vt(15658737)],d=Array.from({length:n},(C,_)=>[Math.sin(2*Math.PI*_/n),Math.cos(2*Math.PI*_/n)]),g=[-1,1].map(C=>{let _=new Float32Array(t.length*n);for(let[E,[I,,,,M]]of t.entries())for(let[B,[v,w]]of d.entries()){let T=Math.max(0,-C*v),b=Math.max(0,w),Q=Math.exp(-(((I-1)/.105)**2)),N=Math.exp(-(((I-1.32)/.21)**2)),U=Math.exp(-(((I-.655)/.052)**2)),D=Math.exp(-(((I-1.56)/.048)**2)),O=M===0&&C*v>.55?1.52:1,G=M===2?.88-.3*Q*b-.24*U-.15*D+N*(.29*b-.17*T)+.14*b*b:1;_[E*n+B]=O*G*(1-.36*T)*(I<.15?.72:1)*(I>1.93?.76:1)}return _}),p=[-1,1].map(C=>{let _=v=>t.map(([w,T,b,Q])=>d.map(([N,U])=>{let D=C*N,O=Math.max(0,U),G=Math.max(0,-U),z=(Bt,St)=>Math.exp(-(((w-Bt)/St)**2)),q=z(1.36,.166)*Math.max(0,-D),Z=z(1.275,.135)*Math.max(0,D),ct=q+Z,H=z(1.8,.123),k=z(.69,.184)*Math.max(0,-D),X=N*(T+.004*ct+.003*k-.004*H*O+.003*z(1.94-.033*D,.05)),j=Q+U*b+O*(.018*ct-.005*z(1.32,.17)+.004*H*O)-G*(.005*k+.004*z(.99,.064)*G),K=w>1.06&&w<1.55?z(1.31-.036*D,.129):0,nt=w>.15&&w<.94?z(.58-.07*D,.203):0,It=N*(K*(.0027*O-.0012*G)+nt*(.0027*G-.001*O)),ot=K*O*(.002+.005*ct)-nt*G*(.003+.002*k);return new L(X+v*It,-.444*w,j+v*ot)})),E=_(0),I=_(1);function M(v,w,T){let b=v[Math.min(w+1,v.length-1)][T].clone().sub(v[Math.max(0,w-1)][T]),Q=v[w][(T+1)%n].clone().sub(v[w][(T+n-1)%n]);return b.cross(Q).normalize()}let B=new Float32Array(E.length*n*12);for(let v=0;v<E.length;v++)for(let w=0;w<n;w++){let T=E[v][w],b=M(E,v,w),Q=M(I,v,w).sub(b),N=Math.max(0,.142-Math.abs(t[v][0]-1))**2/(4*.142)*(1-nn.smoothstep(T.z,-.025,.047)),U=v*n+w;B.set([T.x,T.z,b.x,b.y,b.z,N,I[v][w].x-T.x,I[v][w].z-T.z,Q.x,Q.y,Q.z,g[C>0?1:0][U]],12*U)}return B}),m=t.map(([C])=>nn.smoothstep(C,.56,1.44));function x(C,_,E,I,M){let B=p[M>0?1:0];f[1]=Bi(I),f[2]=Bi(E);let v=11;for(let w of t){let T=f[w[4]];for(let b=0;b<n;b++,v+=12){let Q=B[v];C.setXYZ(_++,Q*T.r,Q*T.g,Q*T.b)}}}function y(C,_,E,I,M){let{hip:B,knee:v,ankle:w}=_,T=Math.atan2(v.z-B.z,B.y-v.y),b=Math.atan2(w.z-v.z,v.y-w.y),Q=B.x+w.x-2*v.x,N=B.y+w.y-2*v.y,U=B.z+w.z-2*v.z,D=C.elements,O=p[E>0?1:0],G=(v.x-B.x)/Km,z=(w.x-v.x)/Ym,q=D[0]*Q+D[4]*N+D[8]*U,Z=D[1]*Q+D[5]*N+D[9]*U,ct=D[2]*Q+D[6]*N+D[10]*U,H=0,k=3*l(I,M,E),X=o.array,j=a.array;k||u.position.set(D[12],D[13],D[14]);let K=D[12]-u.position.x,nt=D[13]-u.position.y,It=D[14]-u.position.z;for(let ot=0;ot<t.length;ot++){let Bt=t[ot][0],St=Bt<1?B:v,_t=Bt<1?v:w,Dt=Bt<1?Bt:Bt-1,Ut=St.x+(_t.x-St.x)*Dt,qt=St.y+(_t.y-St.y)*Dt,Gt=St.z+(_t.z-St.z)*Dt,ge=m[ot],he=T+(b-T)*ge,ye=Math.sin(he),$t=Math.cos(he),ae=G+(z-G)*ge,V=Math.sqrt(Math.max(0,1-ae*ae)),xe=D[4]*$t-D[8]*ye,Lt=D[5]*$t-D[9]*ye,Kt=D[6]*$t-D[10]*ye,pt=D[0]*V+xe*ae,le=D[1]*V+Lt*ae,kt=D[2]*V+Kt*ae,Ht=xe*V-D[0]*ae,F=Lt*V-D[1]*ae,S=Kt*V-D[2]*ae,Y=D[4]*ye+D[8]*$t,at=D[5]*ye+D[9]*$t,it=D[6]*ye+D[10]*$t,mt=D[0]*Ut+D[4]*qt+D[8]*Gt+K,ht=D[1]*Ut+D[5]*qt+D[9]*Gt+nt,J=D[2]*Ut+D[6]*qt+D[10]*Gt+It,tt=Bt<1?_.quad:_.calf;for(let ut=0;ut<n;ut++,H+=12){let Ct=O[H]+tt*O[H+6],P=O[H+1]+tt*O[H+7],st=O[H+2]+tt*O[H+8],lt=O[H+3]+tt*O[H+9],ft=O[H+4]+tt*O[H+10],yt=O[H+5];X[k]=mt+pt*Ct+Y*P+q*yt,X[k+1]=ht+le*Ct+at*P+Z*yt,X[k+2]=J+kt*Ct+it*P+ct*yt,j[k]=pt*st+Ht*lt+Y*ft,j[k+1]=le*st+F*lt+at*ft,j[k+2]=kt*st+S*lt+it*ft,k+=3}}}return{mesh:u,add:y,finish:c,reset:A,rivals:s/2-1}}function Bs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let A=0;for(let c=0;c<i.length;++c){let h=i[c],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(A,d,c),A+=d}}if(e){let c=0,h=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let d=0;d<f.count;++d)h.push(f.getX(d)+c);c+=i[u].attributes.position.count}l.setIndex(h)}for(let c in r){let h=CA(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<h;++u){let f=[];for(let g=0;g<o[c].length;++g)f.push(o[c][g][u]);let d=CA(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(d)}}}return l}function CA(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let c=i[A];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=c.isInterleavedBufferAttribute?Je:c.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Yt(o,e,n),l=0;for(let A=0;A<i.length;++A){let c=i[A];if(c.isInterleavedBufferAttribute){let h=l/e;for(let u=0,f=c.count;u<f;u++)for(let d=0;d<e;d++){let g=c.getComponent(u,d);a.setComponent(u+h,d,g)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var tB=new Float64Array(1),Y3=new Int32Array(tB.buffer);var ju=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Va=1514277,yA=3290435,eB=16119023,$u=10924734;function tf(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(d=>ju[d]):e?[0,2,4,6,8,10,12,14,16,17].map(d=>ju[d]):ju,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([d,g])=>[-d,g])),o=[],a=[],l=[],A=r.length;for(let[d,g,p,m]of n)for(let[x,[y,C]]of r.entries()){let _=o.length/3;o.push(y*g,p+(m-p)*C,d);let E=C<=.15?Va:C<.2||d>32&&d<117&&C>.85?yA:d>=128?Va:d>=117?$u:eB;if(new vt(E).multiplyScalar(C<.25?.68:1).toArray(a,_*3),_>=A){let I=x===A-1?_-A+1:_+1;l.push(_-A,_,I,I,I-A,_-A)}}for(let d=1;d<A-1;d++){let g=o.length/3-A;l.push(0,d,d+1,g,g+d+1,g+d)}let c=new Ft;c.setIndex(l),c.setAttribute("position",new xt(o,3)),c.setAttribute("color",new xt(a,3)),c.computeVertexNormals();let h=[c];function u(d,g,p,m,x){d.translate(p,m,x),d.deleteAttribute("uv");let y=[],C=new vt(g);for(let _=0;_<d.attributes.position.count;_++)C.toArray(y,_*3);d.setAttribute("color",new xt(y,3)),h.push(d)}if(!t){u(new Mn(44,7,45),yA,0,3,0),u(new Mn(37,6,28),Va,0,8,99);for(let[p,m,x]of[[-34,73,51],[1,91,48]]){let y=new zn([-1,-.74,0,.74,1].map(C=>new L(C*x,m+2-21*C*C,p)));u(new ii(y,i?4:8,3.4,5),$u,0,0,0);for(let C of[-1,1]){let _=new bn(10,11,7,i?7:12).rotateZ(Math.PI/2);u(_,Va,C*(x-1),m-20,p),i||u(new bn(6,6,1,10).rotateZ(Math.PI/2),$u,C*(x+2.5),m-20,p)}}let d=new Xt(c,null),g=new Ca;g.ray.direction.set(0,-1,0),d.material={side:Tn};for(let p of[-1,1])if(u(new Mn(6,8,41).rotateX(.41),Va,p*40,52,77),!i)for(let m=0;m<5;m++)for(let x=0;x<2;x++){let y=-92+m*7,C=p*(18+x*9);g.ray.origin.set(C,120,y);let _=g.intersectObject(d,!1)[0],E=new ua(1.6,6);E.applyQuaternion(new ve().setFromUnitVectors(new L(0,0,1),_.face.normal)),u(E,yA,C,_.point.y+.45,y)}}let f=Bs(h);for(let d of h)d.dispose();return f.scale(.001,.001,.001)}var ef=()=>new Be({vertexColors:!0,shininess:34,specular:2369072});function nf(i,t){let e=[],n=[],s=[];function l(c,h){let u=e.length/3;for(let[d,[g,p,m,x,y,C]]of c.entries()){let _=C===null?new vt(0):new vt(C);for(let E=0;E<h;E++){let I=2*Math.PI*E/h;if(e.push(i*(g+x*Math.cos(I)),p+y*Math.sin(I),m),n.push(_.r,_.g,_.b),!d)continue;let M=u+d*h+E,B=u+d*h+(E+1)%h;s.push(M-h,B-h,M,M,B-h,B)}}let f=u+(c.length-1)*h;for(let d=1;d<h-1;d++)s.push(u,u+d+1,u+d,f,f+d,f+d+1)}l([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let c=0;c<4;c++){let h=.036-c*.017,u=-.062+.004*c;l([[h-.009,-.034,u-.004,.005,.006,null],[h-.003,-.021,u,.008,.014,null],[h,.001,u+.012,.009,.013,null],[h,.006,-.033,.009,.014,null]],t?4:5)}l([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Ft;return A.setAttribute("position",new xt(e,3)),A.setAttribute("color",new xt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function Jm(){let i=new we({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var Xm=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function Zm(i,t){let e=i?t?16:24:36,n=new fn(1,1,e,Xm.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);Xm.forEach(([a,l,A,c],h)=>{for(let u=0;u<=e;u++){let f=2*u/e-1,d=Math.PI*f*(.41+.59*f*f),g=-Math.sin(d)*l,p=Math.cos(d),m=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(g/.012),x=.01*r((a+.048)/.006)*r((Math.abs(g)-.011)/.007),y=.009*r((a+.037)/.022)*r((Math.abs(g)-.043)/.022),C=.003*r((a+.075)/.012)*r(g/.022);s.setXYZ(h*(e+1)+u,g,a,c-A*p-Math.max(0,p)*(m+x+y+C))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function jm(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Yt(e,1)),i.setAttribute("bib",new In(new Float32Array(160),1));let s=new Be({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var $m=`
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
`;var EA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],_A=[0,.008,.077,.113,.124,.143,.158,.106,.035];function tI(i,t,e){let n=new Ft;return n.setAttribute("position",new xt(i,3)),n.setAttribute("color",new xt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function eI(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let l=0;l<EA.length;l++){let[A,c,h,u]=EA[l],f=_A[l],d=a===0?0:f,g=a===6?0:f;for(let p=-1;p<=r+1;p++){let m=p<0||p>r,x=Math.min(1,Math.max(0,p/r)),y=(a+d+x*(1-d-g))/7,C=(y-.5)*Math.PI,_=m?.013:p===0||p===r?.002:0,E=t.length/3;t.push(Math.sin(C)*(c-_),h+Math.cos(C)*(u-_),A-(m&&l>=5?.009:0));let I=m?.024:l===8?.18:p===0||p===r?.76:1;if(e.push(I,I,I),s.push(y,l/8),l&&p>=0){let M=E-r-3;n.push(M-1,E-1,E,M-1,E,M)}}}let o=tI(t,e,n);return o.setAttribute("uv",new xt(s,2)),o}function nI(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let c of e){let[h,u,f,d]=EA[c];for(let g=0;g<=t;g++){let p=g/t,m=Math.PI*(p-.5),x=n.length/3;n.push(u*Math.sin(m),f+d*Math.cos(m),h),o.push(p,c/8);let y=g===0||g===t?.38:1;s.push(y,y,y),c&&g&&r.push(x-t-2,x-1,x,x-t-2,x,x-t-1)}}let a=n.length/3;for(let c=0;c<e.length;c++){let[h,u,f]=EA[e[c]];for(let g of[-1,1])n.push(g*u,f,h),o.push(0,0),s.push(.025,.025,.025);let d=a+2*c;c&&r.push(d-2,d-1,d,d,d-1,d+1)}let l=(e.length-1)*(t+1);for(let c=1;c<t;c++)r.push(0,c,c+1,l,l+c+1,l+c);let A=tI(n,s,r);return A.setAttribute("uv",new xt(o,2)),A}function iI(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,l=Math.abs(a-3.5),A=o*8,c=Math.floor(A),h=_A[c]+(A-c)*(_A[c+1]-_A[c]),u=Math.abs(a-Math.round(a)),f=a>.5&&a<6.5&&u<h,d=1,g=0,p=0;(l>2.55&&o>.22+.17*(l-2.55)||l<.44&&o>.47+l*.32||l>1.6&&o>.68&&o<.76)&&(d=0,g=1),(l>2.55&&l<2.72&&o>.33&&o<.71||l<.41&&o>.73&&o<.76)&&(d=0,g=0,p=1);let m=f?.017:u<h+.048&&l<3?.54:1,x=4*(n*256+s);t[x]=Math.round(d*m*255),t[x+1]=Math.round(g*m*255),t[x+2]=Math.round(p*m*255),t[x+3]=255}let e=new Qe(t,256,256);return e.generateMipmaps=!0,e.minFilter=Ne,e.magFilter=ue,e.needsUpdate=!0,e}function sf(i,t,e,n){i.setAttribute("trim",new In(new Float32Array(480),3).setUsage(We));let s={vertexColors:!0,map:t,side:e?oe:Tn},r=e&&!n?new ks({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Be({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function sI(i,t,e,n,s){i.leftGlove=nf(-1,e),i.rightGlove=nf(1,e),t.leftGlove=t.rightGlove=Jm();let r=e?8:16,o=1579814,a=790297,l=4408404,A=12813145,c=new Be({vertexColors:!0,shininess:20,specular:2236970}),h=[];function u(x,y){let C=new vt(y),_=new Float32Array(x.attributes.position.count*3);for(let E=0;E<_.length;E+=3)C.toArray(_,E);x.setAttribute("color",new Yt(_,3)),h.push(x)}function f(x,y=c){i[x]=Bs(h),t[x]=x==="head"||x==="packHead"?jm(i[x],h):y;for(let C of h)C.dispose();h.length=0}function d(x,y,C,_,E,I,M,B=0){u(new xn(1,r,Math.max(5,r/2)).scale(E,I,M).rotateX(B).translate(y,C,_),x)}function g(x,y,C){u(new ii(new zn(y.map(_=>new L(..._))),e?4:9,C,e?3:5),x)}function p(x,y){u(Zm(x,e),y);let C=x?10:22,_=[.033,.026,.014,.005,-.017,-.024],E=new fn(1,1,C,_.length-1),I=[];for(let[M,B]of _.entries())for(let v=0;v<=C;v++){let w=2.82*(v/C-.5),T=Math.abs(Math.sin(w)),b=M>2?.016*Math.pow(T,4)+.014*Math.max(0,1-T*5):0;E.attributes.position.setXYZ(M*(C+1)+v,-.096*Math.sin(w),B+b,-.007-.116*Math.cos(w)+.05*B+4.8*B*B),I.push(0,M===0||M===_.length-1?0:1,0)}E.computeVertexNormals(),E.setAttribute("color",new xt(I,3)),E.userData.region=2,h.push(E)}p(!1,A),d(4139299,0,.015,.035,.092,.091,.085);for(let x of[-1,1]){let y=x*.087;d(A,y,-.021,.018,.016,.03,.019,-.2),g(o,[[y,.07,-.039],[y,-.022,-.009],[y*.77,-.071,.016],[y*.9,.069,.068]],.005),g(a,[[y*.77,-.071,.016],[y*.61,-.095,-.012],[y*.15,-.113,-.021]],.005),g(o,[[y,.019,-.065],[y*1.09,.019,-.026],[y*1.03,.005,.038]],.005)}d(a,0,.064,.012,.105,.086,.137,.18),d(o,0,.004,.115,.035,.015,.012),d(l,0,.004,.126,.015,.012,.005),f("head");{let x=(y,C,_,E,I,M,B)=>u(new xn(1,e?6:8,e?4:5).scale(E,I,M).translate(y,C,_),B);p(!0,16777215),x(0,.006,.043,.09,.088,.077,4730935),x(0,.065,.015,.104,.083,.135,2368821),x(0,.005,.123,.03,.014,.009,6711420);for(let y of[-1,1]){let C=.087*y;x(C,-.024,.013,.013,.027,.018,15128008),h.at(-1).userData.region=3;for(let[_,E]of[[new L(C,.05,-.05),new L(C*.88,-.081,.005)],[new L(C*.88,-.081,.005),new L(C,.05,.075)]]){let I=new bn(.005,.005,_.distanceTo(E),4,1,!0);I.applyQuaternion(new ve().setFromUnitVectors(new L(0,1,0),E.clone().sub(_).normalize())),u(I.translate(..._.lerp(E,.5).toArray()),2434097)}}f("packHead")}i.helmet=nI(e),i.shell=eI(e);let m=iI();if(t.helmet=sf(i.helmet,m,!1,e),t.shell=sf(i.shell,m,!0,e),n){for(let x of[t.head,t.packHead])La(x,n,s,$m);e||La(t.shell,n,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}i.shoe=tf(e),t.shoe=ef()}function rI(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],l=[],A=e?14:28;for(let d=0;d<r.length;d++){let[g,p,m,x]=r[d];for(let y=0;y<=A;y++){let C=y/A,_=(C-.5)*Math.PI*2,E=Math.sin(_),I=Math.cos(_),M=.014*Math.exp(-E*E*35)*Math.max(0,I),B=o.length/3;o.push(E*p,g,x+m*I-M),a.push(C,(g+.108)/.232),d&&y&&l.push(B-A-2,B-A-1,B-1,B-1,B-A-1,B)}}let c=new Ft;c.setAttribute("position",new xt(o,3)),c.setAttribute("uv",new xt(a,2)),c.setIndex(l),c.computeVertexNormals();let h=document.createElement("canvas"),u=e?256:512;h.width=4*u,h.height=6*u/4;let f=h.getContext("2d");n.forEach(([d,g,p],m)=>{f.save(),f.translate(m%4*u,Math.floor(m/4)*u/4),f.scale(u/1024,u/1024),f.beginPath(),f.rect(0,0,1024,256),f.clip(),f.fillStyle="#242739",f.fillRect(0,0,1024,256);for(let y of[-1,1]){f.beginPath(),f.moveTo(512+y*62,256),f.bezierCurveTo(512+y*145,164,512+y*87,70,512+y*78,0),f.lineTo(512+y*222,0),f.lineTo(512+y*230,256),f.closePath(),f.fillStyle="#32374c",f.fill(),f.strokeStyle="#151928",f.lineWidth=6,f.stroke(),f.lineWidth=1,f.strokeStyle="#53576a",f.stroke();let C=512+y*124;f.fillStyle="#"+g.toString(16).padStart(6,"0"),f.fillRect(C-21,112,42,8),f.fillStyle="#dae2e7",f.fillRect(C-13,125,26,4),f.beginPath(),f.moveTo(512+y*165,0),f.quadraticCurveTo(512+y*213,98,512+y*178,250),f.lineWidth=9,f.strokeStyle="#"+p.toString(16).padStart(6,"0"),f.stroke();let _=f.createRadialGradient(512+y*59,130,4,512+y*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),f.fillStyle=_,f.fillRect(300,0,424,256)}f.strokeStyle="#121626",f.lineWidth=3,f.beginPath(),f.moveTo(512,136),f.lineTo(512,256),f.stroke(),f.textAlign="center",f.fillStyle="#efeff4",f.font="italic 900 36px Arial",f.fillText(d,512,109,158),f.fillStyle="#"+g.toString(16).padStart(6,"0"),f.fillRect(470,115,84,4);let x=f.createLinearGradient(0,0,0,256);x.addColorStop(0,"#0a0f27bd"),x.addColorStop(.32,"#00000000"),x.addColorStop(.63,"#00000000"),x.addColorStop(.93,"#070916bc"),f.fillStyle=x,f.fillRect(0,0,1024,256),f.restore()}),t.bibPanel=s(c,new Be({shininess:13,specular:1513504}),h,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=c}function oI(i,t,e=!1){i.packShoe=tf(e,!0),t.packShoe=ef()}import{gears as nB,sprockets as iB}from"./gearing.js";var Ar=Math.PI*2,Ro=.0127,Ka=.057,rf=50,cI=23,lI=rf/cI,of=i=>.039+iB.indexOf(i)*.00348,af=i=>i===50?Ka:.048;function AI({front:i,rear:t}){let e=af(i),n=of(t),s=[{x:e,y:.32,z:.03,r:i*Ro/Ar},{x:n,y:.344,z:.51,r:t*Ro/Ar},{x:n,y:0,z:.504,r:-11*Ro/Ar},{x:n,y:0,z:0,r:12*Ro/Ar}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let l=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(l),s[3].z=s[2].z+.095*Math.sin(l),hI(!0,s).at(-1).distance<120*Ro?r=l:o=l}return s}var MA=AI({front:rf,rear:cI}),cf=nB.map(AI);function hI(i,t=MA){let e=t.map(({y:r,z:o,r:a},l)=>{let A=t[(l+1)%t.length],c=A.y-r,h=A.z-o;return Math.atan2(h,c)-Math.acos((a-A.r)/Math.hypot(c,h))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:l}=t[r],A=e[(r+3)%4],c=Math.sign(l),h=c*((c*(e[r]-A)+Ar)%Ar),u=t[r].x??Ka,f=Math.ceil(Math.abs(h)*(i?4:8));for(let d=0;d<=f;d++){let g=A+h*d/f,p=Math.cos(g),m=Math.sin(g),x=o+p*l,y=a+m*l;d?s+=Math.abs(h*l)/f:r&&(s+=Math.hypot(x-n.at(-1).y,y-n.at(-1).z,u-n.at(-1).x)),n.push({x:u,y:x,z:y,ny:p,nz:m,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function sB(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Qe(i,64,16);return t.colorSpace=Ie,t.wrapS=ze,t.magFilter=ue,t.minFilter=Ne,t.generateMipmaps=!0,t.needsUpdate=!0,t}function uI(i,t,e){i.driveChain=aI(e,MA);let n=cf.map(s=>aI(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new Be({map:sB(),shininess:42,specular:3685698})}function aI(i,t){let e=hI(i,t),n=e.at(-1).distance,s=Math.round(n/(Ro*2)),r=[],o=[],a=[],l=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:h,y:u,z:f,ny:d,nz:g,distance:p}of e)for(let m=0;m<4;m++){let x=A[m],y=A[(m+1)%4],C=(x[0]+y[0])*.5,_=(x[1]+y[1])*.5,E=r.length/3;for(let[I,M]of[x,y])r.push(h+I*.0031,u+d*M*.0042,f+g*M*.0042),o.push(C,_*d,_*g),a.push(p*s/n,M*.5+.5);E>=8&&l.push(E-8,E-7,E,E,E-7,E+1)}let c=new Ft;return c.setAttribute("position",new xt(r,3)),c.setAttribute("normal",new xt(o,3)),c.setAttribute("uv",new xt(a,2)),c.setIndex(l),c}function fI(i){let t=i*rf/(2*Ar);return t-Math.floor(t)}import{saddleRise as Do,carbonTyre as dI}from"./bike-fit.js";import{sprockets as rB,wheelRadius as oB}from"./gearing.js";function vA(i){let t=new L(0,1,0),e=new L,n=new L,s=new ve,r={parts:[],frontParts:[],rotating:!1,paint:o,tube:a};function o(l,A){l.userData.tint=A,(r.rotating?r.frontParts:r.parts).push(l)}function a(l,A,c,h,u=c,f=i,d=!1){e.fromArray(A).sub(n.fromArray(l)),n.addScaledVector(e,.5);let g=new bn(u,c,e.length(),f,1,!d);g.applyQuaternion(s.setFromUnitVectors(t,e.normalize())),o(g.translate(n.x,n.y,n.z),h)}return r}function BA(i,t){let e=Bs(i),n=e.attributes.position.count,s=new Float32Array(n*3),r=t==null?null:new Uint8Array(n),o=new vt,a=0;for(let l of i){let A=a+l.attributes.position.count,c=l.userData.tint;r&&c===t&&r.fill(1,a,A),o.set(c);for(let h=a;h<A;h++)o.toArray(s,h*3);a=A,l.dispose()}return i.length=0,e.setAttribute("color",new Yt(s,3)),r&&e.setAttribute("teamPaint",new Yt(r,1)),e}function pI(i,t,e){let n=L,s=Math.PI,r=2*s,o=1382691,a=3290691,l=1053207,A=15987695,c=9804450,h=16763909,u=e?6:12,f=e?24:48,d=vA(u),{parts:g,frontParts:p,paint:m,tube:x}=d,y=e?new Be({vertexColors:!0,shininess:50}):new ks({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Be({vertexColors:!0,shininess:21,specular:3684410});function _(k,X=C,j=g){let K=k==="carbonFork"||k==="carbonFrame"||k==="carbonWheel";i[k]=BA(j,K?h:null),t[k]=X}function E(k,X,j,K,nt=f){x([k-j/2,0,0],[k+j/2,0,0],X,K,X,nt,!0)}function I(k,X,j,K=10){let nt=new zn(k.map(It=>new n(...It)));m(new ii(nt,e?Math.ceil(K*.65):K,X,u),j)}function M(k,X,j,K,nt,It,ot,Bt=0){m(new xn(1,u+2,e?5:8).scale(K,nt,It).rotateX(Bt).translate(k,X,j),ot)}let B=[0,.32,.03],v=[0,.795,.147],w=[0,.712,-.442],T=[0,.868,-.395];x(B,v,.035,h,.022),x(v,[0,.93+Do,.185],.017,o,.014),x(B,w,.039,h,.031),x(w,T,.03,o,.024),x(v,T,.019,o,.025),d.rotating=!0,x(T,[0,.91,-.382],.018,a),x([0,.91,-.382],[0,.93,-.528],.021,a,.016),x([-.185,.93,-.528],[.185,.93,-.528],.015,a),d.rotating=!1,x([-.065,.32,.03],[.065,.32,.03],.036,o,.036,u,!0);for(let k of[-1,1]){let X=[k*.074,.344,.51],j=[k*.045,.344,-.51],K=k*.207;x(X,[k*.019,.728,.132],.009,h,.014),x(X,[k*.039,.32,.03],.01,o,.019),d.rotating=!0,x(j,[k*.02,.712,-.442],.012,h,.021),d.rotating=!1,x([k*.019,.728,.132],v,.014,h,.017),x([k*.055,.344,.51],[k*.074,.344,.51],.015,c,.011,u,!0),d.rotating=!0,I([[k*.164,.93,-.528],[K,.93,-.557],[K,.914,-.607],[K,.84,-.612],[K,.789,-.535],[K,.785,-.438]],.015,l,15),x([K,.898,-.59],[K,.96,-.617],.021,a,.014),M(K,.952,-.613,.017,.016,.018,l),M(K,.917,-.602,.021,.023,.031,a,.3),x([K,.785,-.442],[K,.785,-.436],.015,a,.015,u,!0),x([K,.916,-.618],[K,.812,-.637],.009,c,.005),e||(I([[K,.923,-.56],[k*.149,.86,-.54],[k*.072,.829,-.34],[0,.755,-.415]],.002,l),d.rotating=!1,x([k*.023,.93+Do,.264],[k*.022,.944+Do,.106],.004,c)),d.rotating=!1}M(0,.95+Do,.208,.082,.021,.112,o,-.035),M(0,.945+Do,.113,.034,.017,.089,l),M(0,.949+Do,.278,.06,.008,.029,h);for(let[,k,X,j]of Ha){let K=Math.cos(j),nt=Math.sin(j),It=Math.sign(j),ot=(St,_t,Dt=0)=>[Dt,k+St*K-It*_t*nt,X+St*nt+It*_t*K],Bt=(St,_t,Dt=.004,Ut=a)=>x(St,_t,Dt,Ut,Dt,e?4:6);Bt(ot(-.135,.044),ot(.005,.044),.006),Bt(ot(-.136,.044),ot(-.136,-.012));for(let St of[-.105,-.041])Bt(ot(St,.04),ot(St,.068),.006,c);for(let St of[-1,1]){let _t=ot(-.116,0,St*.041),Dt=ot(-.012,0,St*.041);Bt(ot(-.127,.044),_t),Bt(_t,Dt),Bt(Dt,ot(.002,.044))}}let b=[.085,.302,.535];x([.078,.344,.51],b,.009,a,.013),x([.076,.344,.51],[.087,.344,.51],.011,c,.011,u,!0);for(let[k,X,j]of[[-.51,.18,-.04],[.51,-.79,-.066]]){d.rotating=k<0;let K=.344+.072*Math.cos(X),nt=k+.072*Math.sin(X),It=(j-.034)/2;m(new Mn(.028+Math.abs(j+.034),.026,.053).rotateX(X).translate(It,K,nt),o),e||m(new Mn(.004,.012,.032).rotateX(X).translate(j-.014,K,nt),c)}d.rotating=!1;let Q=g.reduce((k,X)=>k+X.attributes.position.count,0);function N(k){let X=k[2].x??.057,j=[X+.016,k[2].y,k[2].z];for(let K of[-.011,.011])x([b[0],b[1],b[2]+K],[j[0],j[1],j[2]+K],.007,o);x([X+.008,k[2].y,k[2].z],j,.014,a,.017,u,!0);for(let K of[-1,1]){let nt=X+K*.007;x([nt,k[2].y,k[2].z],[nt,k[3].y,k[3].z],.006,a,.005)}for(let{y:K,z:nt,r:It}of k.slice(2)){let ot=Math.abs(It)-.003;x([X-.002,K,nt],[X+.002,K,nt],ot,l,ot,e?10:18,!0),x([X-.009,K,nt],[X+.009,K,nt],.007,c,.007,u,!0),x([X+.009,K,nt],[X+.011,K,nt],.004,l,.004,6,!0)}}N(MA),_("carbonFrame",y);let U=i.carbonFrame,D=["position","normal"],O=D.map(k=>U.attributes[k].array.slice(Q*3)),G=cf.map(k=>{N(k);let X=D.map(j=>CA(g.map(K=>K.attributes[j])).array);for(let j of g)j.dispose();return g.length=0,X}),z;U.userData.setGear=k=>{if(z===k)return;z=k;let X=G[k]??O;for(let j=0;j<D.length;j++){let K=U.attributes[D[j]];K.array.set(X[j],Q*3),K.clearUpdateRanges(),K.addUpdateRange(Q*3,X[j].length),K.needsUpdate=!0}},uI(i,t,e),m0(i,t,Q,G,O),_("carbonFork",t.rivalFrame,p);let q=k=>[0,k,0];x(q(-.134),q(.035),.037,A,.038,u,!0),x(q(-.102),q(-.045),.039,o),x(q(.014),q(.036),.039,h),x(q(.035),q(.067),.038,A,.029),x(q(.067),q(.085),.029,o,.016,u,!0),x(q(.085),q(.105),.009,h,.01,u,!0),_("bidon"),m(new hs(oB-dI,dI,e?5:8,f).rotateY(s/2),l);let Z=new Gs([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([k,X])=>new Tt(k,X)),f).rotateZ(s/2);m(Z,a),E(0,.015,.085,c,u);for(let k of[-1,1]){let K=function(nt,It){if(k>0){let ot=nt.index.array;for(let Bt=0;Bt<ot.length;Bt+=3)[ot[Bt],ot[Bt+1]]=[ot[Bt+1],ot[Bt]];nt.computeVertexNormals()}m(nt,It)},X=-.034+k*9e-4,j=(nt,It,ot,Bt=0,St=r)=>new Ii(nt,It,ot,1,Bt,St).rotateY(-s/2).translate(X,0,0);K(j(.063,.08,e?18:36),11383477),K(j(.013,.027,e?12:24),a);for(let nt=0;nt<6;nt++){let It=r*nt/6;K(j(.026,.064,3,It,.17),5856868)}}for(let k=0;k<3;k++)for(let X of[-1,1]){let j=r*k/3;m(new Ii(.296,.307,e?4:8,1,j,.39).rotateY(X*s/2).translate(X*.012,0,0),A),m(new Ii(.296,.307,3,1,j+.42,.105).rotateY(X*s/2).translate(X*.012,0,0),h)}let ct=g[0].index.count;_("carbonWheel",Pa(C)),i.carbonWheel.userData.shadowIndices=ct;for(let[k,X]of rB.entries())E(of(X),X*.0127/r-.0016,.0016,k%2?c:7830918,e?10:20);E(.056,.016,.038,o,u);for(let k=0;k<5;k++){let X=r*k/5;x([.074,.013*Math.cos(X),.013*Math.sin(X)],[.076,.013*Math.cos(X),.013*Math.sin(X)],.003,c,.003,5,!0)}_("cassette");function H(k,X,j,K){for(let nt of[-1,1])m(new Ii(k,X,f).rotateY(nt*s/2).translate(j+nt*.002,0,0),K);x([j-.002,0,0],[j+.002,0,0],X,K,X,f)}H(.073,.096,Ka,l),H(.096,.1,Ka,c),H(.056,.067,af(34),a),E(.06,.037,.022,a,u);for(let k=0;k<5;k++){let X=r*k/5,j=(K,nt)=>[K,nt*Math.cos(X),nt*Math.sin(X)];x(j(.063,.025),j(.06,.081),.014,a,.009),x(j(.051,.078),j(.07,.078),.004,c,.004,6,!0)}for(let k of[-1,1])x([k*.077,0,0],[k*.078,k*.169,0],.018,o,.012),x([k*.078,k*.169,0],[k*.114,k*.169,0],.007,c);_("crankset")}import{wheelRadius as aB}from"./gearing.js";import{saddleRise as lf,raceTyre as gI}from"./bike-fit.js";function mI(i,t,e){let a=new Be({vertexColors:!0,shininess:39,specular:5133148}),l=vA(e?4:6),{parts:A,frontParts:c,paint:h,tube:u}=l;function f(E,I,M=A){i[E]=BA(M,I?16777215:null),t[E]=I?Pa(I):a}let d=[0,.32,.03],g=[0,.79,.15],p=[0,.86,-.39],m=[0,.945,-.533];for(let E of[-1,1]){let I=[E*.062,.344,.51],M=[E*.046,.344,-.51];if(u(I,g,.009,16777215,.015),u(I,d,.012,2106411,.023),l.rotating=!0,u(M,p,.011,16777215,.024),u(m,[E*.208,.945,-.533],.017,1315606),!e){let B=E*.208,v=new zn([new L(B,.945,-.533),new L(B,.922,-.603),new L(B,.85,-.613),new L(B,.795,-.54),new L(B,.79,-.435)]);h(new ii(v,7,.015,4),1315606),u([B,.911,-.599],[B,.962,-.62],.022,2106411,.014,5),u([B,.923,-.617],[B,.825,-.641],.008,8949396,.004,4)}l.rotating=!1}u(d,g,.033,16777215,.024),u(g,[0,.93+lf,.19],.018,2106411),u(g,p,.02,2106411,.026),l.rotating=!0,u(p,m,.018,2106411),l.rotating=!1,f("raceFork",a,c),h(new xn(1,8,4).scale(.085,.026,.14).translate(0,.947+lf,.16),1315606),e||(u([.053,.344,.51],[.075,.344,.51],.063,8949396,.029,14),u([.063,.32,.03],[.078,.32,.03],.097,2106411,.097,20),u([.072,.416,.03],[.064,.399,.51],.004,8949396),u([.072,.224,.03],[.064,.234,.5],.004,8949396),u([.064,.234,.5],[.064,.344,.51],.014,2106411)),u(d,p,.039,16777215,.029),u([0,.666,-.176],[0,.674,-.182],.018,16777215),f("frameset",a);let x=[0,.344,.51],y=[0,.344,-.51];for(let[E,I,M,B=2106411]of[[x,g,.014,16777215],[x,d,.014],[g,p,.023],[g,d,.025,16777215],[d,p,.031,16777215],[g,[0,.95+lf,.19],.02],[p,y,.019,16777215],[p,m,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])u(E,I,M,B,M,3);f("bunchFrame",new we({vertexColors:!0}));let C=e?16:28;h(new hs(aB-gI,gI,e?4:6,C).rotateY(Math.PI/2),1315606);let _=A[0].index.count;if(!e)for(let E of[-1,1]){u([E*.008,0,0],[E*.013,0,0],.278,3356483,.316,C);let I=A.at(-1),M=I.index.array;for(let B=0;B<M.length;B+=3){let v=M[B];M[B]=M[B+1],M[B+1]=v}I.computeVertexNormals()}u([-.05,0,0],[.05,0,0],.017,8949396),f("raceWheel"),i.raceWheel.userData.shadowIndices=_,i.distantWheel=new hs(e?.317:.316,.028,3,e?9:12).rotateY(Math.PI/2),i.distantBall=new xn(1,e?5:6,e?3:4)}function SA(i,t,e,n){return new Fe({side:Tn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:qe},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":_g)+`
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
  }`,fragmentShader:IA+(e?dA:"")+mA+(e?sA+rA:"")+`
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
  }`})}import{firstAtOrBehind as cB}from"./field-order.js";var Ji=256,oi=512,II=4,lB=48;function xI(){let i={value:null},t={value:0},e,n,s,r,o,a,l,A=0,c,h,u,f,d=!1;function g(y,C,_){h.min.x=Math.min(h.min.x,C),h.max.x=Math.max(h.max.x,_),h.min.y=Math.min(h.min.y,y),h.max.y=Math.max(h.max.y,y+1)}function p(y){if(!e)return;let C=i.value;if(d)C.needsUpdate=!0,y.initTexture(C),d=!1;else if(!h.isEmpty())y.copyTextureToTexture(c,C,h,h.min);else return;h.makeEmpty()}function m(){r=new Uint8Array(Ji*oi),o=new Float64Array(176),a=new Float32Array(176),l=new Uint32Array(176),u=new Uint16Array(oi),f=new Uint16Array(oi),h=new ya,c=new Qe(r,Ji,oi,Ve);let y=new Qe(r,Ji,oi,Ve);y.wrapT=ze,y.magFilter=y.minFilter=ue,i.value=y}function x(y,C=y.group){if(y.weather!==2){e=null;return}r||m();let _=Math.floor((y.p.s-lB)*II),E=e!==y||y.time<n||_<s||_>=s+oi;if(!E&&y.time===n&&_===s)return;if(E)d=!0,r.fill(0),u.fill(Ji),f.fill(0),l.fill(0),A=1;else for(let T=s;T<_;T++){let b=T&oi-1,Q=u[b],N=f[b];if(Q>=N)continue;let U=b*Ji;r.fill(0,U+Q,U+N),g(b,Q,N),u[b]=Ji,f[b]=0}s=_,t.value=y.p.s,e=y,n=y.time,A++;let I=t.value-50,M=t.value+84,B=!E&&y.maxAdvance!=null,v=B?cB(C,M):0,w=B?I-y.maxAdvance-.001:-1/0;for(let T=v;T<C.length;T++){let b=C[T];if(b.previous<w)break;if(b.s<I||b.s>M)continue;let Q=b.id,N=Math.max(-.26,Math.min(.26,Math.atan2(b.crossSpeed||0,Math.max(3,b.v)))),U=(b.s-.51*Math.cos(N))*II-.5,D=(b.x-.51*Math.sin(N))*32+Ji/2-.5,O=l[Q]===A-1?o[Q]:NaN,G=a[Q];if(l[Q]=A,o[Q]=U,a[Q]=D,!(U>O)||O>=_+oi||U<_||U-O>oi)continue;let z=Math.min(Math.floor(U),_+oi-1);for(let q=Math.max(_,Math.floor(O)+1);q<=z;q++){let Z=G+(D-G)*((q-O)/(U-O)),ct=q&oi-1,H=ct*Ji,k=Math.max(0,Math.ceil(Z-1.6)),X=Math.min(Ji,Math.floor(Z+1.6)+1);if(!(k>=X)){for(let j=k;j<X;j++){let K=(j-Z)/1.6,nt=H+j;r[nt]=Math.min(255,r[nt]+Math.round((1-K*K)*137))}u[ct]=Math.min(u[ct],k),f[ct]=Math.max(f[ct],X),g(ct,k,X)}}}}return{texture:i,focus:t,update:x,flush:p}}import{direction as AB}from"./race.js";var Kn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],hB=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],CI=Kn.map((i,t)=>AB(i)+hB[t]*Math.PI/180),_I=Kn.at(-1);function EI(i){return i<0||i>=_I}function yI(i){if(EI(i))return-1;let t=0;for(;Kn[t+1]<=i;)t++;return t}function uB(i){let t=new Map;function e(n){for(let[s,r]of t)n>=0&&s>=n&&s<n+3||(r.controller.abort(),r.texture&&za(r.texture),t.delete(s));if(!(n<0)){for(let s=n;s<Math.min(n+3,Kn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=i(Kn[s],r.controller.signal).then(o=>{t.get(s)!==r?za(o):r.texture=o}).catch(()=>{})}return t.get(n)?.ready}}return{move:e,get:n=>t.get(n)?.texture,count:()=>t.size}}function MI(i,t,e){let n=uB(async(c,h)=>{let u=await uA("d618/"+c+".webp",t,h,1280,736),f=new Ye(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=ue,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new Tt},travel:{value:new Tt}},r=new Xt(new xn(450,32,18),new Fe({side:$e,uniforms:s,depthWrite:!1,depthTest:!1,blending:to,blendSrc:Ea,blendDst:Ma,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new Gn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let l=yI(e);a.hidden=!0,r.visible=!1;let A=(c,h,u=!1)=>{if(l<0&&EI(c))return!1;(l<0||c<Kn[l]||c>=Kn[l+1])&&(l=yI(c),n.move(l));let f=n.get(l),d=n.get(l+1),g=!u&&l>=0&&!!(f||d);if(g!==r.visible&&(r.visible=g,a.hidden=!g),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(h.position),r.updateMatrixWorld();let p=(c-Kn[l])/(Kn[l+1]-Kn[l]),m=f&&d?nn.smoothstep(p,.28,.72):0,x=!f||m===1,y=x?l+1:l;return s.first.value=x?d:f,s.second.value=d||null,s.blend.value=x?0:m,s.axis.value.set(CI[y],CI[l+1]),s.travel.value.set(c-Kn[y],c-Kn[l+1]),s.alpha.value=1-nn.smoothstep(c,817,_I),c<817};return A.ready=n.move(l),A}var wA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var hr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},UR=new Uint8Array([0]),vn=[171,75,84,88,32,50,48,187,13,10,26,10];function vI(i){return new TextDecoder().decode(i)}function BI(i){let t=new Uint8Array(i.buffer,i.byteOffset,vn.length);if(t[0]!==vn[0]||t[1]!==vn[1]||t[2]!==vn[2]||t[3]!==vn[3]||t[4]!==vn[4]||t[5]!==vn[5]||t[6]!==vn[6]||t[7]!==vn[7]||t[8]!==vn[8]||t[9]!==vn[9]||t[10]!==vn[10]||t[11]!==vn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new hr(i,vn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),l=s._nextUint32(),A=s._nextUint64(),c=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new hr(i,vn.length+n,h,!0);for(let q=0,Z=Math.max(e.levelCount,1);q<Z;q++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new hr(i,r,o,!0);f._skip(4);let d=f._nextUint16(),g=f._nextUint16(),p=f._nextUint16(),m=f._nextUint16(),x={vendorId:d,descriptorType:g,versionNumber:p,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},y=(m/4-6)/4;for(let q=0;q<y;q++){let Z={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&Z.channelType?(Z.sampleLower=f._nextInt32(),Z.sampleUpper=f._nextInt32()):(Z.sampleLower=f._nextUint32(),Z.sampleUpper=f._nextUint32()),x.samples[q]=Z}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(x);let C=new hr(i,a,l,!0);for(;C._offset<l;){let q=C._nextUint32(),Z=C._scan(q),ct=vI(Z);if(e.keyValue[ct]=C._nextUint8Array(q-Z.byteLength-1),ct.match(/^ktx/i)){let H=vI(e.keyValue[ct]);e.keyValue[ct]=H.substring(0,H.lastIndexOf("\0"))}C._skip(q%4?4-q%4:0)}if(c<=0)return e;let _=new hr(i,A,c,!0),E=_._nextUint16(),I=_._nextUint16(),M=_._nextUint32(),B=_._nextUint32(),v=_._nextUint32(),w=_._nextUint32(),T=[];for(let q=0,Z=Math.max(e.levelCount,1);q<Z;q++)T.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let b=A+_._offset,Q=b+M,N=Q+B,U=N+v,D=new Uint8Array(i.buffer,i.byteOffset+b,M),O=new Uint8Array(i.buffer,i.byteOffset+Q,B),G=new Uint8Array(i.buffer,i.byteOffset+N,v),z=new Uint8Array(i.buffer,i.byteOffset+U,w);return e.globalData={endpointCount:E,selectorCount:I,imageDescs:T,endpointsData:D,selectorsData:O,tablesData:G,extendedData:z},e}var Ya,Ue,Qo,wi,Af={env:{emscripten_notify_memory_growth:i=>{Qo=new Uint8Array(Ue.exports.memory.buffer),wi=new DataView(Qo.buffer)}}},wI=class{init(){return Ya||(typeof fetch<"u"?Ya=fetch(`data:application/wasm;base64,${SI}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Af)).then(this._init):Ya=WebAssembly.instantiate(Buffer.from(SI,"base64"),Af).then(this._init),Ya)}_init(i){Ue=i.instance,Af.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Ue)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Ue.exports.malloc(e);if(Qo.set(i,n),t===0&&(t=Number(Ue.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Ue.exports.free(n);let a=[];for(let h of this.decodeStreaming([i]))a.push(h);if(a.length===1)return a[0];let l=a.reduce((h,u)=>h+u.byteLength,0),A=new Uint8Array(l),c=0;for(let h of a)A.set(h,c),c+=h.byteLength;return A}let s=Ue.exports.malloc(t),r=Ue.exports.ZSTD_decompress(s,t,n,e),o=Qo.slice(s,s+r);return Ue.exports.free(n),Ue.exports.free(s),o}*decodeStreaming(i){if(!Ue)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Ue.exports.ZSTD_DStreamInSize(),e=Ue.exports.malloc(t),n=Ue.exports.ZSTD_DStreamOutSize(),s=Ue.exports.malloc(n),r=Ue.exports.ZSTD_createDCtx(),o=4,a=4,l=Ue.exports.malloc(12),A=Ue.exports.malloc(12),c=0;for(let h of i){let u=Ue.exports.malloc(h.byteLength);for(Qo.set(h,u),wi.setInt32(l,u,!0),wi.setInt32(l+o,h.byteLength,!0),wi.setInt32(l+o+a,0,!0);wi.getUint32(l+o+a,!0)<wi.getUint32(l+o,!0);){wi.setInt32(A,s,!0),wi.setInt32(A+o,n,!0),wi.setInt32(A+o+a,0,!0),c=Ue.exports.ZSTD_decompressStream(r,A,l);let f=wi.getUint32(A+o+a,!0);yield Qo.slice(s,s+f)}Ue.exports.free(u)}if(Ue.exports.ZSTD_freeDCtx(r),Ue.exports.free(e),Ue.exports.free(s),Ue.exports.free(l),Ue.exports.free(A),c!==0)throw new Error("Incomplete stream, more data expected.")}},SI="AGFzbQEAAAABpgEVYAF/AGADf39/AX9gA39/fwBgAX8Bf2AFf39/f38Bf2ACf38AYAABf2ACf38Bf2AEf39/fwF/YAd/f39/f39/AGAGf39/f39/AX9gB39/f39/f38Bf2AEf39/fwF+YAJ/fwF+YAF/AX5gDn9/f39/f39/f39/f39/AX9gCH9/f39/f39/AX9gCX9/f39/f39/fwF/YAN+f38BfmAFf39/f38AYAAAAicBA2Vudh9lbXNjcmlwdGVuX25vdGlmeV9tZW1vcnlfZ3Jvd3RoAAADPTwDAAMABgQLAQIHBwAICAkMBAQDBAIGAwEDAAgBDQEBAgMKBQAJAQoCDgAJDwICAhAREhMIBAcGBgEEABQEBQFwAQICBQcBAYICgIACBggBfwFBoJ8ECwepAg4GbWVtb3J5AgAPWlNURF9jcmVhdGVEQ3R4ABYNWlNURF9mcmVlREN0eAAZGVpTVERfZmluZERlY29tcHJlc3NlZFNpemUAHQ9aU1REX2RlY29tcHJlc3MANBJaU1REX0RTdHJlYW1JblNpemUANxNaU1REX0RTdHJlYW1PdXRTaXplADgVWlNURF9kZWNvbXByZXNzU3RyZWFtADkGbWFsbG9jAAEEZnJlZQACGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBABlfZW1zY3JpcHRlbl9zdGFja19yZXN0b3JlAAQcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudAAFIl9fY3hhX2luY3JlbWVudF9leGNlcHRpb25fcmVmY291bnQAOwkHAQBBAQsBPAwBCgrxtwM81ScBC38jAEEQayIKJAACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQagbKAIAIgRBECAAQQtqQfgDcSAAQQtJGyIGQQN2IgB2IgFBA3EEQAJAIAFBf3NBAXEgAGoiAkEDdCIBQdAbaiIAIAFB2BtqKAIAIgEoAggiBUYEQEGoGyAEQX4gAndxNgIADAELIAUgADYCDCAAIAU2AggLIAFBCGohACABIAJBA3QiAkEDcjYCBCABIAJqIgEgASgCBEEBcjYCBAwLCyAGQbAbKAIAIghNDQEgAQRAAkBBAiAAdCICQQAgAmtyIAEgAHRxaCIBQQN0IgBB0BtqIgIgAEHYG2ooAgAiACgCCCIFRgRAQagbIARBfiABd3EiBDYCAAwBCyAFIAI2AgwgAiAFNgIICyAAIAZBA3I2AgQgACAGaiIHIAFBA3QiASAGayIFQQFyNgIEIAAgAWogBTYCACAIBEAgCEF4cUHQG2ohAUG8GygCACECAn8gBEEBIAhBA3Z0IgNxRQRAQagbIAMgBHI2AgAgAQwBCyABKAIICyEDIAEgAjYCCCADIAI2AgwgAiABNgIMIAIgAzYCCAsgAEEIaiEAQbwbIAc2AgBBsBsgBTYCAAwLC0GsGygCACILRQ0BIAtoQQJ0QdgdaigCACICKAIEQXhxIAZrIQMgAiEBA0ACQCABKAIQIgBFBEAgASgCFCIARQ0BCyAAKAIEQXhxIAZrIgEgAyABIANJIgEbIQMgACACIAEbIQIgACEBDAELCyACKAIYIQkgAiACKAIMIgBHBEAgAigCCCIBIAA2AgwgACABNgIIDAoLIAIoAhQiAQR/IAJBFGoFIAIoAhAiAUUNAyACQRBqCyEFA0AgBSEHIAEiAEEUaiEFIAAoAhQiAQ0AIABBEGohBSAAKAIQIgENAAsgB0EANgIADAkLQX8hBiAAQb9/Sw0AIABBC2oiAUF4cSEGQawbKAIAIgdFDQBBHyEIQQAgBmshAyAAQfT//wdNBEAgBkEmIAFBCHZnIgBrdkEBcSAAQQF0a0E+aiEICwJAAkACQCAIQQJ0QdgdaigCACIBRQRAQQAhAAwBC0EAIQAgBkEZIAhBAXZrQQAgCEEfRxt0IQIDQAJAIAEoAgRBeHEgBmsiBCADTw0AIAEhBSAEIgMNAEEAIQMgASEADAMLIAAgASgCFCIEIAQgASACQR12QQRxaigCECIBRhsgACAEGyEAIAJBAXQhAiABDQALCyAAIAVyRQRAQQAhBUECIAh0IgBBACAAa3IgB3EiAEUNAyAAaEECdEHYHWooAgAhAAsgAEUNAQsDQCAAKAIEQXhxIAZrIgIgA0khASACIAMgARshAyAAIAUgARshBSAAKAIQIgEEfyABBSAAKAIUCyIADQALCyAFRQ0AIANBsBsoAgAgBmtPDQAgBSgCGCEIIAUgBSgCDCIARwRAIAUoAggiASAANgIMIAAgATYCCAwICyAFKAIUIgEEfyAFQRRqBSAFKAIQIgFFDQMgBUEQagshAgNAIAIhBCABIgBBFGohAiAAKAIUIgENACAAQRBqIQIgACgCECIBDQALIARBADYCAAwHCyAGQbAbKAIAIgVNBEBBvBsoAgAhAAJAIAUgBmsiAUEQTwRAIAAgBmoiAiABQQFyNgIEIAAgBWogATYCACAAIAZBA3I2AgQMAQsgACAFQQNyNgIEIAAgBWoiASABKAIEQQFyNgIEQQAhAkEAIQELQbAbIAE2AgBBvBsgAjYCACAAQQhqIQAMCQsgBkG0GygCACICSQRAQbQbIAIgBmsiATYCAEHAG0HAGygCACIAIAZqIgI2AgAgAiABQQFyNgIEIAAgBkEDcjYCBCAAQQhqIQAMCQtBACEAIAZBL2oiAwJ/QYAfKAIABEBBiB8oAgAMAQtBjB9CfzcCAEGEH0KAoICAgIAENwIAQYAfIApBDGpBcHFB2KrVqgVzNgIAQZQfQQA2AgBB5B5BADYCAEGAIAsiAWoiBEEAIAFrIgdxIgEgBk0NCEHgHigCACIFBEBB2B4oAgAiCCABaiIJIAhNIAUgCUlyDQkLAkBB5B4tAABBBHFFBEACQAJAAkACQEHAGygCACIFBEBB6B4hAANAIAAoAgAiCCAFTQRAIAUgCCAAKAIEakkNAwsgACgCCCIADQALC0EAEAMiAkF/Rg0DIAEhBEGEHygCACIAQQFrIgUgAnEEQCABIAJrIAIgBWpBACAAa3FqIQQLIAQgBk0NA0HgHigCACIABEBB2B4oAgAiBSAEaiIHIAVNIAAgB0lyDQQLIAQQAyIAIAJHDQEMBQsgBCACayAHcSIEEAMiAiAAKAIAIAAoAgRqRg0BIAIhAAsgAEF/Rg0BIAZBMGogBE0EQCAAIQIMBAtBiB8oAgAiAiADIARrakEAIAJrcSICEANBf0YNASACIARqIQQgACECDAMLIAJBf0cNAgtB5B5B5B4oAgBBBHI2AgALIAEQAyICQX9GQQAQAyIAQX9GciAAIAJNcg0FIAAgAmsiBCAGQShqTQ0FC0HYHkHYHigCACAEaiIANgIAQdweKAIAIABJBEBB3B4gADYCAAsCQEHAGygCACIDBEBB6B4hAANAIAIgACgCACIBIAAoAgQiBWpGDQIgACgCCCIADQALDAQLQbgbKAIAIgBBACAAIAJNG0UEQEG4GyACNgIAC0EAIQBB7B4gBDYCAEHoHiACNgIAQcgbQX82AgBBzBtBgB8oAgA2AgBB9B5BADYCAANAIABBA3QiAUHYG2ogAUHQG2oiBTYCACABQdwbaiAFNgIAIABBAWoiAEEgRw0AC0G0GyAEQShrIgBBeCACa0EHcSIBayIFNgIAQcAbIAEgAmoiATYCACABIAVBAXI2AgQgACACakEoNgIEQcQbQZAfKAIANgIADAQLIAIgA00gASADS3INAiAAKAIMQQhxDQIgACAEIAVqNgIEQcAbIANBeCADa0EHcSIAaiIBNgIAQbQbQbQbKAIAIARqIgIgAGsiADYCACABIABBAXI2AgQgAiADakEoNgIEQcQbQZAfKAIANgIADAMLQQAhAAwGC0EAIQAMBAtBuBsoAgAgAksEQEG4GyACNgIACyACIARqIQVB6B4hAAJAA0AgBSAAKAIAIgFHBEAgACgCCCIADQEMAgsLIAAtAAxBCHFFDQMLQegeIQADQAJAIAAoAgAiASADTQRAIAMgASAAKAIEaiIFSQ0BCyAAKAIIIQAMAQsLQbQbIARBKGsiAEF4IAJrQQdxIgFrIgc2AgBBwBsgASACaiIBNgIAIAEgB0EBcjYCBCAAIAJqQSg2AgRBxBtBkB8oAgA2AgAgAyAFQScgBWtBB3FqQS9rIgAgACADQRBqSRsiAUEbNgIEIAFB8B4pAgA3AhAgAUHoHikCADcCCEHwHiABQQhqNgIAQeweIAQ2AgBB6B4gAjYCAEH0HkEANgIAIAFBGGohAANAIABBBzYCBCAAQQhqIQIgAEEEaiEAIAIgBUkNAAsgASADRg0AIAEgASgCBEF+cTYCBCADIAEgA2siAkEBcjYCBCABIAI2AgACfyACQf8BTQRAIAJBeHFB0BtqIQACf0GoGygCACIBQQEgAkEDdnQiAnFFBEBBqBsgASACcjYCACAADAELIAAoAggLIQEgACADNgIIIAEgAzYCDEEMIQJBCAwBC0EfIQAgAkH///8HTQRAIAJBJiACQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgAyAANgIcIANCADcCECAAQQJ0QdgdaiEBAkACQEGsGygCACIFQQEgAHQiBHFFBEBBrBsgBCAFcjYCACABIAM2AgAMAQsgAkEZIABBAXZrQQAgAEEfRxt0IQAgASgCACEFA0AgBSIBKAIEQXhxIAJGDQIgAEEddiEFIABBAXQhACABIAVBBHFqIgQoAhAiBQ0ACyAEIAM2AhALIAMgATYCGEEIIQIgAyIBIQBBDAwBCyABKAIIIgAgAzYCDCABIAM2AgggAyAANgIIQQAhAEEYIQJBDAsgA2ogATYCACACIANqIAA2AgALQbQbKAIAIgAgBk0NAEG0GyAAIAZrIgE2AgBBwBtBwBsoAgAiACAGaiICNgIAIAIgAUEBcjYCBCAAIAZBA3I2AgQgAEEIaiEADAQLQaQbQTA2AgBBACEADAMLIAAgAjYCACAAIAAoAgQgBGo2AgQgAkF4IAJrQQdxaiIIIAZBA3I2AgQgAUF4IAFrQQdxaiIEIAYgCGoiA2shBwJAQcAbKAIAIARGBEBBwBsgAzYCAEG0G0G0GygCACAHaiIANgIAIAMgAEEBcjYCBAwBC0G8GygCACAERgRAQbwbIAM2AgBBsBtBsBsoAgAgB2oiADYCACADIABBAXI2AgQgACADaiAANgIADAELIAQoAgQiAEEDcUEBRgRAIABBeHEhCSAEKAIMIQICQCAAQf8BTQRAIAQoAggiASACRgRAQagbQagbKAIAQX4gAEEDdndxNgIADAILIAEgAjYCDCACIAE2AggMAQsgBCgCGCEGAkAgAiAERwRAIAQoAggiACACNgIMIAIgADYCCAwBCwJAIAQoAhQiAAR/IARBFGoFIAQoAhAiAEUNASAEQRBqCyEBA0AgASEFIAAiAkEUaiEBIAAoAhQiAA0AIAJBEGohASACKAIQIgANAAsgBUEANgIADAELQQAhAgsgBkUNAAJAIAQoAhwiAEECdEHYHWoiASgCACAERgRAIAEgAjYCACACDQFBrBtBrBsoAgBBfiAAd3E2AgAMAgsCQCAEIAYoAhBGBEAgBiACNgIQDAELIAYgAjYCFAsgAkUNAQsgAiAGNgIYIAQoAhAiAARAIAIgADYCECAAIAI2AhgLIAQoAhQiAEUNACACIAA2AhQgACACNgIYCyAHIAlqIQcgBCAJaiIEKAIEIQALIAQgAEF+cTYCBCADIAdBAXI2AgQgAyAHaiAHNgIAIAdB/wFNBEAgB0F4cUHQG2ohAAJ/QagbKAIAIgFBASAHQQN2dCICcUUEQEGoGyABIAJyNgIAIAAMAQsgACgCCAshASAAIAM2AgggASADNgIMIAMgADYCDCADIAE2AggMAQtBHyECIAdB////B00EQCAHQSYgB0EIdmciAGt2QQFxIABBAXRrQT5qIQILIAMgAjYCHCADQgA3AhAgAkECdEHYHWohAAJAAkBBrBsoAgAiAUEBIAJ0IgVxRQRAQawbIAEgBXI2AgAgACADNgIADAELIAdBGSACQQF2a0EAIAJBH0cbdCECIAAoAgAhAQNAIAEiACgCBEF4cSAHRg0CIAJBHXYhASACQQF0IQIgACABQQRxaiIFKAIQIgENAAsgBSADNgIQCyADIAA2AhggAyADNgIMIAMgAzYCCAwBCyAAKAIIIgEgAzYCDCAAIAM2AgggA0EANgIYIAMgADYCDCADIAE2AggLIAhBCGohAAwCCwJAIAhFDQACQCAFKAIcIgFBAnRB2B1qIgIoAgAgBUYEQCACIAA2AgAgAA0BQawbIAdBfiABd3EiBzYCAAwCCwJAIAUgCCgCEEYEQCAIIAA2AhAMAQsgCCAANgIUCyAARQ0BCyAAIAg2AhggBSgCECIBBEAgACABNgIQIAEgADYCGAsgBSgCFCIBRQ0AIAAgATYCFCABIAA2AhgLAkAgA0EPTQRAIAUgAyAGaiIAQQNyNgIEIAAgBWoiACAAKAIEQQFyNgIEDAELIAUgBkEDcjYCBCAFIAZqIgQgA0EBcjYCBCADIARqIAM2AgAgA0H/AU0EQCADQXhxQdAbaiEAAn9BqBsoAgAiAUEBIANBA3Z0IgJxRQRAQagbIAEgAnI2AgAgAAwBCyAAKAIICyEBIAAgBDYCCCABIAQ2AgwgBCAANgIMIAQgATYCCAwBC0EfIQAgA0H///8HTQRAIANBJiADQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgBCAANgIcIARCADcCECAAQQJ0QdgdaiEBAkACQCAHQQEgAHQiAnFFBEBBrBsgAiAHcjYCACABIAQ2AgAgBCABNgIYDAELIANBGSAAQQF2a0EAIABBH0cbdCEAIAEoAgAhAQNAIAEiAigCBEF4cSADRg0CIABBHXYhASAAQQF0IQAgAiABQQRxaiIHKAIQIgENAAsgByAENgIQIAQgAjYCGAsgBCAENgIMIAQgBDYCCAwBCyACKAIIIgAgBDYCDCACIAQ2AgggBEEANgIYIAQgAjYCDCAEIAA2AggLIAVBCGohAAwBCwJAIAlFDQACQCACKAIcIgFBAnRB2B1qIgUoAgAgAkYEQCAFIAA2AgAgAA0BQawbIAtBfiABd3E2AgAMAgsCQCACIAkoAhBGBEAgCSAANgIQDAELIAkgADYCFAsgAEUNAQsgACAJNgIYIAIoAhAiAQRAIAAgATYCECABIAA2AhgLIAIoAhQiAUUNACAAIAE2AhQgASAANgIYCwJAIANBD00EQCACIAMgBmoiAEEDcjYCBCAAIAJqIgAgACgCBEEBcjYCBAwBCyACIAZBA3I2AgQgAiAGaiIFIANBAXI2AgQgAyAFaiADNgIAIAgEQCAIQXhxQdAbaiEAQbwbKAIAIQECf0EBIAhBA3Z0IgcgBHFFBEBBqBsgBCAHcjYCACAADAELIAAoAggLIQQgACABNgIIIAQgATYCDCABIAA2AgwgASAENgIIC0G8GyAFNgIAQbAbIAM2AgALIAJBCGohAAsgCkEQaiQAIAAL3AsBCH8CQCAARQ0AIABBCGsiAyAAQQRrKAIAIgJBeHEiAGohBQJAIAJBAXENACACQQJxRQ0BIAMgAygCACIEayIDQbgbKAIASQ0BIAAgBGohAAJAAkACQEG8GygCACADRwRAIAMoAgwhASAEQf8BTQRAIAEgAygCCCICRw0CQagbQagbKAIAQX4gBEEDdndxNgIADAULIAMoAhghByABIANHBEAgAygCCCICIAE2AgwgASACNgIIDAQLIAMoAhQiAgR/IANBFGoFIAMoAhAiAkUNAyADQRBqCyEEA0AgBCEGIAIiAUEUaiEEIAEoAhQiAg0AIAFBEGohBCABKAIQIgINAAsgBkEANgIADAMLIAUoAgQiAkEDcUEDRw0DQbAbIAA2AgAgBSACQX5xNgIEIAMgAEEBcjYCBCAFIAA2AgAPCyACIAE2AgwgASACNgIIDAILQQAhAQsgB0UNAAJAIAMoAhwiBEECdEHYHWoiAigCACADRgRAIAIgATYCACABDQFBrBtBrBsoAgBBfiAEd3E2AgAMAgsCQCADIAcoAhBGBEAgByABNgIQDAELIAcgATYCFAsgAUUNAQsgASAHNgIYIAMoAhAiAgRAIAEgAjYCECACIAE2AhgLIAMoAhQiAkUNACABIAI2AhQgAiABNgIYCyADIAVPDQAgBSgCBCIEQQFxRQ0AAkACQAJAAkAgBEECcUUEQEHAGygCACAFRgRAQcAbIAM2AgBBtBtBtBsoAgAgAGoiADYCACADIABBAXI2AgQgA0G8GygCAEcNBkGwG0EANgIAQbwbQQA2AgAPC0G8GygCACIHIAVGBEBBvBsgAzYCAEGwG0GwGygCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyAEQXhxIABqIQAgBSgCDCEBIARB/wFNBEAgBSgCCCICIAFGBEBBqBtBqBsoAgBBfiAEQQN2d3E2AgAMBQsgAiABNgIMIAEgAjYCCAwECyAFKAIYIQggASAFRwRAIAUoAggiAiABNgIMIAEgAjYCCAwDCyAFKAIUIgIEfyAFQRRqBSAFKAIQIgJFDQIgBUEQagshBANAIAQhBiACIgFBFGohBCABKAIUIgINACABQRBqIQQgASgCECICDQALIAZBADYCAAwCCyAFIARBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAwDC0EAIQELIAhFDQACQCAFKAIcIgRBAnRB2B1qIgIoAgAgBUYEQCACIAE2AgAgAQ0BQawbQawbKAIAQX4gBHdxNgIADAILAkAgBSAIKAIQRgRAIAggATYCEAwBCyAIIAE2AhQLIAFFDQELIAEgCDYCGCAFKAIQIgIEQCABIAI2AhAgAiABNgIYCyAFKAIUIgJFDQAgASACNgIUIAIgATYCGAsgAyAAQQFyNgIEIAAgA2ogADYCACADIAdHDQBBsBsgADYCAA8LIABB/wFNBEAgAEF4cUHQG2ohAgJ/QagbKAIAIgRBASAAQQN2dCIAcUUEQEGoGyAAIARyNgIAIAIMAQsgAigCCAshACACIAM2AgggACADNgIMIAMgAjYCDCADIAA2AggPC0EfIQEgAEH///8HTQRAIABBJiAAQQh2ZyICa3ZBAXEgAkEBdGtBPmohAQsgAyABNgIcIANCADcCECABQQJ0QdgdaiEEAn8CQAJ/QawbKAIAIgZBASABdCICcUUEQEGsGyACIAZyNgIAIAQgAzYCAEEYIQFBCAwBCyAAQRkgAUEBdmtBACABQR9HG3QhASAEKAIAIQQDQCAEIgIoAgRBeHEgAEYNAiABQR12IQQgAUEBdCEBIAIgBEEEcWoiBigCECIEDQALIAYgAzYCEEEYIQEgAiEEQQgLIQAgAyICDAELIAIoAggiBCADNgIMIAIgAzYCCEEYIQBBCCEBQQALIQYgASADaiAENgIAIAMgAjYCDCAAIANqIAY2AgBByBtByBsoAgBBAWsiAEF/IAAbNgIACwtsAQJ/QaAbKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAPwBBEHRrQf//A2pBEHZAAEF/RgR/QQAFQQAQAEEBCw0BC0GkG0EwNgIAQX8PC0GgGyAANgIAIAELBgAgACQACwQAIwALuQUBDH8jAEEQayIMJAACQCAEQQdNBEAgDEIANwMIIAQEQCAMQQhqIAMgBPwKAAALQWwgACABIAIgDEEIakEIEAYiACAAIARLGyAAIABBiX9JGyEFDAELIAEoAgBBAWoiDkEBdCIIBEAgAEEAIAj8CwALIAMoAAAiBUEPcSIHQQpLBEBBVCEFDAELIAIgB0EFajYCACADIARqIgJBBGshCCACQQdrIQ0gB0EGaiEPQQQhBiAFQQR2IQVBICAHdCIJQQFyIQpBACECQQEhByADIQQDQAJAIAdBAXFFBEADQCAFQX9zQYCAgIB4cmgiB0EYSUUEQCACQSRqIQIgBCANTQR/IARBA2oFIAQgDWtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLIAYgB0EecSILakECaiEGIAdBAXZBA2wgAmogBSALdkEDcWoiAiAOTw0BAn8gBCANSyAGQQN2IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAQgCGtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQULIAUgCUEBa3EiByAJQQF0QQFrIgsgCmsiEEkEfyAPQQFrBSAFIAtxIgUgEEEAIAUgCU4bayEHIA8LIQUgACACQQF0aiAHQQFrIgs7AQAgAkEBaiECIAUgBmohBiAJQQEgB2sgCyAHQQBKGyAKaiIKSgRAIApBAkgNAUEgIApnIgVrIQ9BASAFQR9zdCEJCyACIA5PDQAgC0EARyEHAn8gBCANSyAGQQN1IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAYgBCAIa0EDdGpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLQWwhBSAKQQFHDQAgAiAOSwRAQVAhBQwBCyAGQSBKDQAgASACQQFrNgIAIAQgBkEHakEDdWogA2shBQsgDEEQaiQAIAULrRkCEX8BfiMAQTBrIgckAEG4fyEIAkAgBUUNACAELAAAIglB/wFxIQ0CQAJAIAlBAEgEQCANQf4Aa0EBdiIGIAVPDQMgDUH/AGsiCEH/AUsNAiAEQQFqIQRBACEFA0AgBSAITwRAIAYhDQwDBSAAIAVqIg0gBCAFQQF2aiIJLQAAQQR2OgAAIA0gCS0AAEEPcToAASAFQQJqIQUMAQsACwALIAUgDU0NAiAHQf8BNgIEIAYgB0EEaiAHQQhqIARBAWoiCiANEAYiBEGIf0sEQCAEIQgMAwtBVCEIIAcoAggiC0EGSw0CIAcoAgQiBUEBdCIMQQJqrUIBIAuthiIYQQQgC3QiCUEIaq18fEILfEL8//////////8Ag0LoAlYNAkFSIQggBUH/AUsNAkHoAiAJa60gBUEBaiIQQQF0rSAYfEIIfFQNAiANIARrIRQgBCAKaiEVIAwgBkGABGoiDCAJakEEaiIWakECaiERIAZBhARqIRcgBkGGBGohE0GAgAIgC3RBEHYhCEEAIQVBASEOQQEgC3QiCkEBayISIQQDQCAFIBBGRQRAAkAgBiAFQQF0Ig9qLwEAIglB//8DRgRAIBMgBEECdGogBToAACAEQQFrIQRBASEJDAELIA5BACAIIAnBShshDgsgDyAWaiAJOwEAIAVBAWohBQwBCwsgBiAOOwGCBCAGIAs7AYAEAkAgBCASRgRAQgAhGEEAIQlBACEIA0AgCSAQRgRAIApBA3YgCkEBdmpBA2oiBkEBdCEJQQAhBEEAIQgDQCAIIApPDQQgCCARaiEQQQAhBQNAIAVBAkZFBEAgEyAFIAZsIARqIBJxQQJ0aiAFIBBqLQAAOgAAIAVBAWohBQwBCwsgCEECaiEIIAQgCWogEnEhBAwACwAFIAYgCUEBdGouAQAhBCAIIBFqIg8gGDcAAEEIIQUDQCAEIAVMRQRAIAUgD2ogGDcAACAFQQhqIQUMAQsLIBhCgYKEiJCgwIABfCEYIAlBAWohCSAEIAhqIQgMAQsACwALIApBA3YgCkEBdmpBA2ohEUEAIQhBACEFA0AgCCAQRkUEQEEAIQkgBiAIQQF0ai4BACIPQQAgD0EAShshDwNAIAkgD0ZFBEAgEyAFQQJ0aiAIOgAAA0AgBSARaiAScSIFIARLDQALIAlBAWohCQwBCwsgCEEBaiEIDAELC0F/IQggBQ0DCyALQR9rIQhBACEFA0AgBSAKRkUEQCAWIBcgBUECdGoiBC0AAkEBdGoiBiAGLwEAIgZBAWo7AQAgBCAIIAZnaiIJOgADIAQgBiAJdCAKazsBACAFQQFqIQUMAQsLAkACQCAOQf//A3EEQCAHQRxqIgQgFSAUEAgiCEGIf0sNAiAHQRRqIAQgDBAJIAdBDGogBCAMEAkgBygCICIIQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAhBA3ZrIgU2AiQgCEEHcQwBCyAEIAcoAigiBUYNASAHIAQgBCAFayAIQQN2IgYgBCAGayAFSRsiBGsiBTYCJCAIIARBA3RrCyIINgIgIAcgBSgAADYCHAtBACEFA0ACQAJAIAhBIU8EQCAHQbAaNgIkDAELIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBDYCJEEBIQkgCEEHcQwBCyAEIAcoAigiBkYNASAHIAQgCEEDdiIJIAQgBmsgBCAJayAGTyIJGyIGayIENgIkIAggBkEDdGsLNgIgIAcgBCgAADYCHCAJRSAFQfsBS3INACAAIAVqIgggB0EUaiAHQRxqIgQQCjoAACAIIAdBDGogBBAKOgABAkAgBygCICIGQSFPBEAgB0GwGjYCJAwBCyAHKAIkIgQgBygCLE8EQCAHIAZBB3E2AiAgByAEIAZBA3ZrIgQ2AiQgByAEKAAANgIcDAMLIAQgBygCKCIJRg0AIAcgBiAEIAlrIAZBA3YiBiAEIAZrIgYgCUkbIgpBA3RrNgIgIAcgBCAKayIENgIkIAcgBCgAADYCHCAGIAlPDQILIAVBAnIhBQsgAEEBaiEMAn8CQANAQbp/IQggBUH9AUsNByAAIAVqIgogB0EUaiAHQRxqEAo6AAAgBSAMaiELIAcoAiAiBkEgSw0BAkAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIENgIkIAZBB3EMAQsgBCAHKAIoIglGDQEgByAEIAQgCWsgBkEDdiIOIAQgDmsgCUkbIglrIgQ2AiQgBiAJQQN0aws2AiAgByAEKAAANgIcCyAFQf0BRg0HIAsgB0EMaiAHQRxqEAo6AAAgBUECaiEFIAcoAiAiBkEgTQRAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgBkEDdmsiCDYCJCAGQQdxDAELIAQgBygCKCIIRg0CIAcgBCAEIAhrIAZBA3YiCSAEIAlrIAhJGyIEayIINgIkIAYgBEEDdGsLNgIgIAcgCCgAADYCHAwBCwsgB0GwGjYCJCAAIAVqIAdBFGogB0EcahAKOgAAIApBA2oMAQsgB0GwGjYCJCALIAdBDGogB0EcahAKOgAAIApBAmoLIABrIQgMBAsgCCAHQRRqIAdBHGoiBBAKOgACIAggB0EMaiAEEAo6AAMgBUEEaiEFIAcoAiAhCAwACwALIAdBHGoiBCAVIBQQCCIIQYh/Sw0BIAdBFGogBCAMEAkgB0EMaiAEIAwQCSAHKAIgIghBIEsNAAJAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBTYCJCAIQQdxDAELIAQgBygCKCIFRg0BIAcgBCAEIAVrIAhBA3YiBiAEIAZrIAVJGyIEayIFNgIkIAggBEEDdGsLIgg2AiAgByAFKAAANgIcC0EAIQUDQAJAAkAgCEEhTwRAIAdBsBo2AiQMAQsgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAIQQN2ayIENgIkQQEhCSAIQQdxDAELIAQgBygCKCIGRg0BIAcgBCAIQQN2IgkgBCAGayAEIAlrIAZPIgkbIgZrIgQ2AiQgCCAGQQN0aws2AiAgByAEKAAANgIcIAlFIAVB+wFLcg0AIAAgBWoiCCAHQRRqIAdBHGoiBBALOgAAIAggB0EMaiAEEAs6AAECQCAHKAIgIgZBIU8EQCAHQbAaNgIkDAELIAcoAiQiBCAHKAIsTwRAIAcgBkEHcTYCICAHIAQgBkEDdmsiBDYCJCAHIAQoAAA2AhwMAwsgBCAHKAIoIglGDQAgByAGIAQgCWsgBkEDdiIGIAQgBmsiBiAJSRsiCkEDdGs2AiAgByAEIAprIgQ2AiQgByAEKAAANgIcIAYgCU8NAgsgBUECciEFCyAAQQFqIQwCfwJAA0BBun8hCCAFQf0BSw0GIAAgBWoiCiAHQRRqIAdBHGoQCzoAACAFIAxqIQsgBygCICIGQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAZBA3ZrIgQ2AiQgBkEHcQwBCyAEIAcoAigiCUYNASAHIAQgBCAJayAGQQN2Ig4gBCAOayAJSRsiCWsiBDYCJCAGIAlBA3RrCzYCICAHIAQoAAA2AhwLIAVB/QFGDQYgCyAHQQxqIAdBHGoQCzoAACAFQQJqIQUgBygCICIGQSBNBEAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIINgIkIAZBB3EMAQsgBCAHKAIoIghGDQIgByAEIAQgCGsgBkEDdiIJIAQgCWsgCEkbIgRrIgg2AiQgBiAEQQN0aws2AiAgByAIKAAANgIcDAELCyAHQbAaNgIkIAAgBWogB0EUaiAHQRxqEAs6AAAgCkEDagwBCyAHQbAaNgIkIAsgB0EMaiAHQRxqEAs6AAAgCkECagsgAGshCAwDCyAIIAdBFGogB0EcaiIEEAs6AAIgCCAHQQxqIAQQCzoAAyAFQQRqIQUgBygCICEIDAALAAtBbCEICyAIQYh/Sw0CC0EAIQUgAUEAQTT8CwAgCCEGQQAhBANAIAUgBkcEQCAAIAVqIggtAAAiCUEMSw0CIAEgCUECdGoiCSAJKAIAQQFqNgIAIAVBAWohBUEBIAgtAAB0QQF1IARqIQQMAQsLQWwhCCAERQ0BIARnIgVBHHNBC0sNASADQSAgBWsiAzYCAEGAgICAeEEBIAN0IARrIgNnIgR2IANHDQEgACAGakEgIARrIgA6AAAgASAAQQJ0aiIAIAAoAgBBAWo2AgAgASgCBCIAQQJJIABBAXFyDQEgAiAGQQFqNgIAIA1BAWohCAwBC0FsIQgLIAdBMGokACAIC/UBAQF/IAJFBEAgAEIANwIAIABBADYCECAAQgA3AghBuH8PCyAAIAE2AgwgACABQQRqNgIQIAJBBE8EQCAAIAEgAmoiAUEEayIDNgIIIAAgAygAADYCACABQQFrLQAAIgEEQCAAQQggAWdBH3NrNgIEIAIPCyAAQQA2AgRBfw8LIAAgATYCCCAAIAEtAAAiAzYCAAJAAkACQCACQQJrDgIBAAILIAAgAS0AAkEQdCADciIDNgIACyAAIAEtAAFBCHQgA2o2AgALIAEgAmpBAWstAAAiAUUEQCAAQQA2AgRBbA8LIAAgAWcgAkEDdGtBCWo2AgQgAguuAQEEfyABIAIvAQAiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQRqNgIEC0wBBH8gACgCBCAAKAIAQQJ0aiICLQACIQMgAi8BACEEIAEgASgCBCIFIAItAAMiAmo2AgQgACAEIAEoAgAgBXRBACACa3ZqNgIAIAMLVgEEfyAAKAIEIAAoAgBBAnRqIgItAAIhAyACLwEAIQQgASACLQADIgIgASgCBGoiBTYCBCAAIAQgAkECdEGwGWooAgAgASgCAEEAIAVrdnFqNgIAIAMLLwEBfyAAIAAoAgQiAUEHcTYCBCAAIAAoAgggAUEDdmsiATYCCCAAIAEoAAA2AgALxQkCDX8CfiMAQRBrIgskACALQQA2AgwgC0EANgIIAn8CQCADQdQJaiIFIAMgC0EIaiALQQxqIAEgAiADQegAahAHIhBBiH9LDQAgCygCCCEIQQogACgCACIJQf8BcSIHIAdBCk8bQQFqIgQgCygCDCIBTwRAAkAgASAETw0AIAQgAWshAkEAIQEDQCABIAhGBEAgBCEBA0AgASACTQRAA0AgAkUNBSADIAJBAnRqQQA2AgAgAkEBayECDAALAAUgAyABQQJ0aiADIAEgAmtBAnRqKAIANgIAIAFBAWshAQwBCwALAAUgASAFaiIKIAJBACAKLQAAIgobIApqOgAAIAFBAWohAQwBCwALAAsgBCEBC0FUIAEgB0EBaksNARogAEEEaiEKIAAgCUH/gYB4cSABQRB0QYCA/AdxcjYCACABQQFqIQ4gA0E0aiEEQQAhAUEAIQIDQCACIA5GRQRAIAMgAkECdCIAaigCACEHIAAgBGogATYCACACQQFqIQIgASAHaiEBDAELCyADQdQHaiEHIAhBA2shAUEAIQADQAJAQQAhAiAAIAFOBEADQCAAIAhODQIgBCAAIAVqLQAAQQJ0aiIBIAEoAgAiAUEBajYCACABIAdqIAA6AAAgAEEBaiEADAALAAUDQCACQQRGRQRAIAQgBSAAIAJyIglqLQAAQQJ0aiIMIAwoAgAiDEEBajYCACAHIAxqIAk6AAAgAkEBaiECDAELCyAAQQRqIQAMAgsACwsgAygCACEIQQAhAEEBIQkDQCAJIA5GDQEgDiAJayEEIAMgCUECdGooAgAhBQJAAkACQAJAAkACQEEBIAl0QQF1IgxBAWsOCAABBAIEBAQDBAtBACECIAVBACAFQQBKGyEGIAAhAQNAIAIgBkYNBSAKIAFBAXRqIg0gByACIAhqai0AADoAASANIAQ6AAAgAkEBaiECIAFBAWohAQwACwALQQAhAiAFQQAgBUEAShshDSAAIQEDQCACIA1GDQQgCiABQQF0aiIGIAcgAiAIamotAAAiDzoAAyAGIAQ6AAIgBiAPOgABIAYgBDoAACACQQFqIQIgAUECaiEBDAALAAtBACECIAVBACAFQQBKGyEGIARB/wFxrSERIAAhAQNAIAIgBkYNAyAKIAFBAXRqIAcgAiAIamoxAABCCIYgEYRCgYCEgJCAwAB+NwAAIAJBAWohAiABQQRqIQEMAAsAC0EAIQIgBUEAIAVBAEobIQYgBEH/AXGtIREgACEBA0AgAiAGRg0CIAogAUEBdGoiBCAHIAIgCGpqMQAAQgiGIBGEQoGAhICQgMAAfiISNwAIIAQgEjcAACACQQFqIQIgAUEIaiEBDAALAAtBACEBIAVBACAFQQBKGyENIARB/wFxrSESIAAhBANAIAEgDUYNASAKIARBAXRqIQ8gByABIAhqajEAAEIIhiAShEKBgISAkIDAAH4hEUEAIQIDQCACIAxORQRAIA8gAkEBdGoiBiARNwAYIAYgETcAECAGIBE3AAggBiARNwAAIAJBEGohAgwBCwsgAUEBaiEBIAQgDGohBAwACwALIAlBAWohCSAFIAhqIQggBSAMbCAAaiEADAALAAsgEAshAiALQRBqJAAgAgu1CAIdfwF+IwBBEGsiDCQAIAAoAgAhBSADQfAEaiIHQQBB8AD8CwBBVCEEAkAgBUH/AXEiDUEMSw0AIANB4AdqIg4gByAMQQhqIAxBDGogASACIANB4AlqEAciFUGIf00EQCAMKAIMIgYgDUsNASADQagFaiEIIANBpAVqIQ8gAEEEaiESIAVBgICAeHEhFiAGQQFqIhAhBCAGIQIDQCAEIgFBAWshBCACIglBAWshAiAHIAlBAnRqKAIARQ0AC0EBIAEgAUEBTRshCkEAIQJBASEEA0AgBCAKRkUEQCAHIARBAnQiAWooAgAhCyABIAhqIAI2AgAgBEEBaiEEIAIgC2ohAgwBCwsgAyACNgKoBSAIIAlBAWoiE0ECdGogAjYCACADQeAFaiELQQAhBCAMKAIIIQEDQCABIARGRQRAIAggBCAOai0AAEECdGoiAiACKAIAIgJBAWo2AgAgAiALaiAEOgAAIARBAWohBAwBCwtBACEBIAhBADYCAEELIA0gBUH/AXFBDEYbIA0gBkEMSRsiCCAGQX9zaiECQQEhBANAIAQgCkZFBEAgByAEQQJ0IgZqKAIAIQUgAyAGaiABNgIAIAUgAiAEanQgAWohASAEQQFqIQQMAQsLIAggECAJayICa0EBaiEGIAIhAQNAIAEgBk9FBEAgAyABQTRsaiEHQQEhBANAIAQgCkZFBEAgByAEQQJ0IgVqIAMgBWooAgAgAXY2AgAgBEEBaiEEDAELCyABQQFqIQEMAQsLIBAgCGshFyAJQQAgCUEAShtBAWohGEEBIQkDQCAJIBhHBEAgECAJayEEIAMgCUECdCIBaigCACEHIAEgD2ooAgAhBiAPIAlBAWoiCUECdGooAgAhDiACIAggBGsiBU0EQCATIAQgF2oiAUEBIAFBAUoiGRsiASABIBNIGyEaIAMgBEE0bGoiGyABQQJ0aiEcIAQgEGohHSAEQRB0QYCAgAhqIR5BASAFdCIfQQJrISADQCAGIA5GDQMgEiAHQQJ0aiEFIAYgC2otAAAhFCABIQQgGQRAIBQgHnKtQoGAgIAQfiEhIBwoAgAhEUEAIQQCQAJAAkACQCAgDgMBAgACCyAFICE3AQgLIAUgITcBAAwBCwNAIAQgEU4NASAFIARBAnRqIgogITcBGCAKICE3ARAgCiAhNwEIIAogITcBACAEQQhqIQQMAAsACyABIQQLA0AgBCAaRkUEQCAdIARrIQogBSAbIARBAnQiEWooAgBBAnRqIAsgDyARaigCAGogCyAPIARBAWoiBEECdGooAgBqIAogCCAUQQIQDwwBCwsgBkEBaiEGIAcgH2ohBwwACwAFIBIgB0ECdGogBiALaiALIA5qIAQgCEEAQQEQDwwCCwALCyAAIAhBEHQgFnIgDXJBgAJyNgIACyAVIQQLIAxBEGokACAEC58DAgF+AX8CQAJAAkACQAJAAkBBASAEIANrdCIIQQFrDggAAQQCBAQEAwQLIAZBGHQgA0EQdGohAwNAIAEgAkYNBSAAIAEtAAAiBCAEQQh0IAVyIAZBAUYbIANyNgEAIAFBAWohASAAQQRqIQAMAAsACyAGQRh0IANBEHRqIQMDQCABIAJGDQQgACABLQAAIgQgBEEIdCAFciAGQQFGGyADciIENgEEIAAgBDYBACABQQFqIQEgAEEIaiEADAALAAsDQCABIAJGDQMgACABLQAAIAMgBSAGEBAiBzcBCCAAIAc3AQAgAUEBaiEBIABBEGohAAwACwALA0AgASACRg0CIAAgAS0AACADIAUgBhAQIgc3ARggACAHNwEQIAAgBzcBCCAAIAc3AQAgAUEBaiEBIABBIGohAAwACwALA0AgASACRg0BIAAgCEECdGohBCABLQAAIAMgBSAGEBAhBwNAIAAgBEZFBEAgACAHNwEYIAAgBzcBECAAIAc3AQggACAHNwEAIABBIGohAAwBCwsgAUEBaiEBIAQhAAwACwALCyYAIANBGHQgAUEQdGogACAAQQh0IAJyIANBAUYbcq1CgYCAgBB+C7sGAQp/IwBBIGsiBSQAIAQvAQIhCyAFQQxqIAIgAxAIIgNBiH9NBEAgBEEEaiEIIAAgAWohCQJAAkACQCABQQRPBEAgCUEDayENQQAgC2tBH3EhDCAFKAIUIQMgBSgCGCEHIAUoAhwhDiAFKAIMIQYgBSgCECEEA0AgBEEgSwRAQbAaIQMMBAsCQCADIA5PBEAgBEEHcSECIARBA3YhBkEBIQQMAQsgAyAHRg0EIAQgBEEDdiICIAMgB2sgAyACayAHTyIEGyIGQQN0ayECCyADIAZrIgMoAAAhBiAERSAAIA1Pcg0CIAggBiACdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAACAIIAYgAiAKaiICdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAASACIApqIQQgAEECaiEADAALAAsgBSgCECIEQSFPBEAgBUGwGjYCFAwDCyAFKAIUIgMgBSgCHE8EQCAFIARBB3EiAjYCECAFIAMgBEEDdmsiAzYCFCAFIAMoAAA2AgwgAiEEDAMLIAMgBSgCGCICRg0CIAUgBCADIAJrIARBA3YiBCADIARrIAJJGyICQQN0ayIENgIQIAUgAyACayICNgIUIAUgAigAADYCDAwCCyACIQQLIAUgBDYCECAFIAM2AhQgBSAGNgIMC0EAIAtrQR9xIQcDQAJAIARBIU8EQCAFQbAaNgIUDAELIAUCfyAFKAIUIgIgBSgCHE8EQCAFIAIgBEEDdmsiAzYCFEEBIQYgBEEHcQwBCyACIAUoAhgiA0YNASAFIAIgBEEDdiIGIAIgA2sgAiAGayADTyIGGyICayIDNgIUIAQgAkEDdGsLIgQ2AhAgBSADKAAAIgI2AgwgBkUgACAJT3INACAIIAIgBHQgB3ZBAXRqIgItAAEhAyAFIAQgAi0AAGo2AhAgACADOgAAIABBAWohACAFKAIQIQQMAQsLA0AgACAJT0UEQCAIIAUoAgwgBSgCECICdCAHdkEBdGoiAy0AASEEIAUgAiADLQAAajYCECAAIAQ6AAAgAEEBaiEADAELC0FsQWwgASAFKAIQQSBHGyAFKAIUIAUoAhhHGyEDCyAFQSBqJAAgAwv9IQEZfyMAQdAAayIFJABBbCEGAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgcgAi8AACIKIAIvAAIiCWpqQQZqIgtJDQAgACABQQNqQQJ2IgxqIgggDGoiDSAMaiIMIAAgAWoiEUsNACAELwECIQ4gBUE8aiACQQZqIgIgChAIIgZBiH9LDQEgBUEoaiACIApqIgIgCRAIIgZBiH9LDQEgBUEUaiACIAlqIgIgBxAIIgZBiH9LDQEgBSACIAdqIAMgC2sQCCIGQYh/Sw0BIARBBGohCiARQQNrIRICQCARIAxrQQRJBEAgDCEDIA0hAiAIIQQMAQtBACAOa0EfcSEGQQAhCSAMIQMgDSECIAghBANAIAlBAXEgAyAST3INASAAIAogBSgCPCIJIAUoAkAiC3QgBnZBAnRqIgcvAQA7AAAgBy0AAiEQIActAAMhDyAEIAogBSgCKCITIAUoAiwiFHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEVIActAAMhFiACIAogBSgCFCIXIAUoAhgiGHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEZIActAAMhGiADIAogBSgCACIbIAUoAgQiHHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEdIActAAMhByAAIA9qIg8gCiAJIAsgEGoiCXQgBnZBAnRqIgAvAQA7AAAgBSAJIAAtAAJqNgJAIAAtAAMhCSAEIBZqIgQgCiATIBQgFWoiC3QgBnZBAnRqIgAvAQA7AAAgBSALIAAtAAJqNgIsIAAtAAMhCyACIBpqIgIgCiAXIBggGWoiEHQgBnZBAnRqIgAvAQA7AAAgBSAQIAAtAAJqNgIYIAAtAAMhECADIAdqIgcgCiAbIBwgHWoiAHQgBnZBAnRqIgMvAQA7AAAgBSAAIAMtAAJqNgIEIAkgD2ohACAEIAtqIQQgAiAQaiECIAcgAy0AA2ohAyAFQTxqEBMgBUEoahATciAFQRRqEBNyIAUQE3JBAEchCQwACwALIAAgCEsgBCANS3INAEFsIQYgAiAMSw0BAkACQCAIIABrIglBBE8EQCAIQQNrIRBBACAOa0EfcSELIAUoAkAhBgNAIAZBIU8EQCAFQbAaNgJEDAMLIAUCfyAFKAJEIgcgBSgCTE8EQCAFIAcgBkEDdmsiCTYCREEBIQcgBkEHcQwBCyAHIAUoAkgiCUYNAyAFIAcgBkEDdiIPIAcgCWsgByAPayAJTyIHGyIPayIJNgJEIAYgD0EDdGsLIgY2AkAgBSAJKAAAIgk2AjwgB0UgACAQT3INAiAAIAogCSAGdCALdkECdGoiBi8BADsAACAFIAUoAkAgBi0AAmoiBzYCQCAAIAYtAANqIgkgCiAFKAI8IAd0IAt2QQJ0aiIALwEAOwAAIAUgBSgCQCAALQACaiIGNgJAIAkgAC0AA2ohAAwACwALIAUoAkAiBkEhTwRAIAVBsBo2AkQMAgsgBSgCRCILIAUoAkxPBEAgBSAGQQdxIgc2AkAgBSALIAZBA3ZrIgY2AkQgBSAGKAAANgI8IAchBgwCCyALIAUoAkgiB0YNASAFIAYgCyAHayAGQQN2IgYgCyAGayAHSRsiB0EDdGsiBjYCQCAFIAsgB2siBzYCRCAFIAcoAAA2AjwMAQsgCCAAayEJCwJAIAlBAkkNACAIQQJrIQtBACAOa0EfcSEQA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIHIAUoAkxPBEAgBSAHIAZBA3ZrIgk2AkRBASEHIAZBB3EMAQsgByAFKAJIIglGDQEgBSAHIAZBA3YiDyAHIAlrIAcgD2sgCU8iBxsiD2siCTYCRCAGIA9BA3RrCyIGNgJAIAUgCSgAACIJNgI8IAdFIAAgC0tyDQAgACAKIAkgBnQgEHZBAnRqIgcvAQA7AAAgBSAFKAJAIActAAJqIgY2AkAgACAHLQADaiEADAELCwNAIAAgC0sNASAAIAogBSgCPCAGdCAQdkECdGoiBy8BADsAACAFIAUoAkAgBy0AAmoiBjYCQCAAIActAANqIQAMAAsACwJAIAAgCE8NACAAIAogBSgCPCAGdEEAIA5rdkECdGoiAC0AADoAACAFAn8gAC0AA0EBRgRAIAUoAkAgAC0AAmoMAQsgBSgCQCIIQR9LDQFBICAIIAAtAAJqIgAgAEEgTxsLNgJACwJAAkAgDSAEayIGQQRPBEAgDUEDayEJQQAgDmtBH3EhByAFKAIsIQADQCAAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIIIAUoAjhPBEAgBSAIIABBA3ZrIgY2AjBBASEIIABBB3EMAQsgCCAFKAI0IgZGDQMgBSAIIABBA3YiCyAIIAZrIAggC2sgBk8iCBsiC2siBjYCMCAAIAtBA3RrCyIANgIsIAUgBigAACIGNgIoIAhFIAQgCU9yDQIgBCAKIAYgAHQgB3ZBAnRqIgAvAQA7AAAgBSAFKAIsIAAtAAJqIgg2AiwgBCAALQADaiIGIAogBSgCKCAIdCAHdkECdGoiBC8BADsAACAFIAUoAiwgBC0AAmoiADYCLCAGIAQtAANqIQQMAAsACyAFKAIsIgBBIU8EQCAFQbAaNgIwDAILIAUoAjAiByAFKAI4TwRAIAUgAEEHcSIINgIsIAUgByAAQQN2ayIANgIwIAUgACgAADYCKCAIIQAMAgsgByAFKAI0IghGDQEgBSAAIAcgCGsgAEEDdiIAIAcgAGsgCEkbIghBA3RrIgA2AiwgBSAHIAhrIgg2AjAgBSAIKAAANgIoDAELIA0gBGshBgsCQCAGQQJJDQAgDUECayEJQQAgDmtBH3EhCwNAAkAgAEEhTwRAIAVBsBo2AjAMAQsgBQJ/IAUoAjAiCCAFKAI4TwRAIAUgCCAAQQN2ayIGNgIwQQEhByAAQQdxDAELIAggBSgCNCIGRg0BIAUgCCAAQQN2IgcgCCAGayAIIAdrIAZPIgcbIghrIgY2AjAgACAIQQN0awsiADYCLCAFIAYoAAAiCDYCKCAHRSAEIAlLcg0AIAQgCiAIIAB0IAt2QQJ0aiIILwEAOwAAIAUgBSgCLCAILQACaiIANgIsIAQgCC0AA2ohBAwBCwsDQCAEIAlLDQEgBCAKIAUoAiggAHQgC3ZBAnRqIggvAQA7AAAgBSAFKAIsIAgtAAJqIgA2AiwgBCAILQADaiEEDAALAAsCQCAEIA1PDQAgBCAKIAUoAiggAHRBACAOa3ZBAnRqIgAtAAA6AAAgBQJ/IAAtAANBAUYEQCAFKAIsIAAtAAJqDAELIAUoAiwiBEEfSw0BQSAgBCAALQACaiIAIABBIE8bCzYCLAsCQAJAIAwgAmsiBkEETwRAIAxBA2shB0EAIA5rQR9xIQggBSgCGCEAA0AgAEEhTwRAIAVBsBo2AhwMAwsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIGNgIcQQEhCSAAQQdxDAELIAQgBSgCICINRg0DIAUgBCAAQQN2IgYgBCANayAEIAZrIA1PIgkbIgRrIgY2AhwgACAEQQN0awsiADYCGCAFIAYoAAAiBDYCFCAJRSACIAdPcg0CIAIgCiAEIAB0IAh2QQJ0aiIALwEAOwAAIAUgBSgCGCAALQACaiIENgIYIAIgAC0AA2oiDSAKIAUoAhQgBHQgCHZBAnRqIgIvAQA7AAAgBSAFKAIYIAItAAJqIgA2AhggDSACLQADaiECDAALAAsgBSgCGCIAQSFPBEAgBUGwGjYCHAwCCyAFKAIcIgggBSgCJE8EQCAFIABBB3EiBDYCGCAFIAggAEEDdmsiADYCHCAFIAAoAAA2AhQgBCEADAILIAggBSgCICIERg0BIAUgACAIIARrIABBA3YiACAIIABrIARJGyIEQQN0ayIANgIYIAUgCCAEayIENgIcIAUgBCgAADYCFAwBCyAMIAJrIQYLAkAgBkECSQ0AIAxBAmshDUEAIA5rQR9xIQcDQAJAIABBIU8EQCAFQbAaNgIcDAELIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBjYCHEEBIQggAEEHcQwBCyAEIAUoAiAiCEYNASAFIAQgAEEDdiIGIAQgCGsgBCAGayAITyIIGyIEayIGNgIcIAAgBEEDdGsLIgA2AhggBSAGKAAAIgQ2AhQgCEUgAiANS3INACACIAogBCAAdCAHdkECdGoiBC8BADsAACAFIAUoAhggBC0AAmoiADYCGCACIAQtAANqIQIMAQsLA0AgAiANSw0BIAIgCiAFKAIUIAB0IAd2QQJ0aiIELwEAOwAAIAUgBSgCGCAELQACaiIANgIYIAIgBC0AA2ohAgwACwALAkAgAiAMTw0AIAIgCiAFKAIUIAB0QQAgDmt2QQJ0aiIALQAAOgAAIAUCfyAALQADQQFGBEAgBSgCGCAALQACagwBCyAFKAIYIgJBH0sNAUEgIAIgAC0AAmoiACAAQSBPGws2AhgLAkAgESADa0EETwRAQQAgDmtBH3EhBCAFKAIEIQADQCAAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASECIABBB3EMAQsgAiAFKAIMIgxGDQMgBSACIABBA3YiCCACIAxrIAIgCGsgDE8iAhsiDGsiBjYCCCAAIAxBA3RrCyIANgIEIAUgBigAACIMNgIAIAJFIAMgEk9yDQIgAyAKIAwgAHQgBHZBAnRqIgAvAQA7AAAgBSAFKAIEIAAtAAJqIgI2AgQgAyAALQADaiIDIAogBSgCACACdCAEdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACyAFKAIEIgBBIU8EQCAFQbAaNgIIDAELIAUoAggiBCAFKAIQTwRAIAUgAEEHcSICNgIEIAUgBCAAQQN2ayIANgIIIAUgACgAADYCACACIQAMAQsgBCAFKAIMIgJGDQAgBSAAIAQgAmsgAEEDdiIAIAQgAGsgAkkbIgJBA3RrIgA2AgQgBSAEIAJrIgI2AgggBSACKAAANgIACwJAIBEgA2tBAkkNACARQQJrIQRBACAOa0EfcSEMA0ACQCAAQSFPBEAgBUGwGjYCCAwBCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASEJIABBB3EMAQsgAiAFKAIMIghGDQEgBSACIABBA3YiDSACIAhrIAIgDWsgCE8iCRsiAmsiBjYCCCAAIAJBA3RrCyIANgIEIAUgBigAACICNgIAIAlFIAMgBEtyDQAgAyAKIAIgAHQgDHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAELCwNAIAMgBEsNASADIAogBSgCACAAdCAMdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACwJAIAMgEU8NACADIAogBSgCACAAdEEAIA5rdkECdGoiAi0AADoAACACLQADQQFGBEAgBSgCBCACLQACaiEADAELIAUoAgQiAEEfSw0AQSAgACACLQACaiIAIABBIE8bIQALQWxBbEFsQWxBbEFsQWxBbCABIABBIEcbIAUoAgggBSgCDEcbIAUoAhhBIEcbIAUoAhwgBSgCIEcbIAUoAixBIEcbIAUoAjAgBSgCNEcbIAUoAkBBIEcbIAUoAkQgBSgCSEcbIQYMAQtBbCEGCyAFQdAAaiQAIAYLGQAgACgCCCAAKAIQSQRAQQMPCyAAEAxBAAvzHAEWfyMAQdAAayIFJABBbCEIAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgYgAi8AACIKIAIvAAIiCWpqQQZqIhJJDQAgACABQQNqQQJ2IgtqIgcgC2oiDiALaiILIAAgAWoiD0sNACAELwECIQwgBUE8aiACQQZqIgIgChAIIghBiH9LDQEgBUEoaiACIApqIgIgCRAIIghBiH9LDQEgBUEUaiACIAlqIgIgBhAIIghBiH9LDQEgBSACIAZqIAMgEmsQCCIIQYh/Sw0BIARBBGohCiAPQQNrIRICQCAPIAtrQQRJBEAgCyEDIA4hAiAHIQQMAQtBACAMa0EfcSEIQQAhBiALIQMgDiECIAchBANAIAZBAXEgAyAST3INASAKIAUoAjwiBiAFKAJAIgl0IAh2QQF0aiINLQAAIRAgACANLQABOgAAIAogBSgCKCINIAUoAiwiEXQgCHZBAXRqIhMtAAAhFSAEIBMtAAE6AAAgCiAFKAIUIhMgBSgCGCIWdCAIdkEBdGoiFC0AACEXIAIgFC0AAToAACAKIAUoAgAiFCAFKAIEIhh0IAh2QQF0aiIZLQAAIRogAyAZLQABOgAAIAogBiAJIBBqIgZ0IAh2QQF0aiIJLQABIRAgBSAGIAktAABqNgJAIAAgEDoAASAKIA0gESAVaiIGdCAIdkEBdGoiCS0AASENIAUgBiAJLQAAajYCLCAEIA06AAEgCiATIBYgF2oiBnQgCHZBAXRqIgktAAEhDSAFIAYgCS0AAGo2AhggAiANOgABIAogFCAYIBpqIgZ0IAh2QQF0aiIJLQABIQ0gBSAGIAktAABqNgIEIAMgDToAASADQQJqIQMgAkECaiECIARBAmohBCAAQQJqIQAgBUE8ahATIAVBKGoQE3IgBUEUahATciAFEBNyQQBHIQYMAAsACyAAIAdLIAQgDktyDQBBbCEIIAIgC0sNAQJAIAcgAGtBBE4EQCAHQQNrIRBBACAMa0EfcSENA0AgBSgCQCIGQSFPBEAgBUGwGjYCRAwDCyAFAn8gBSgCRCIIIAUoAkxPBEAgBSAIIAZBA3ZrIgg2AkRBASEJIAZBB3EMAQsgCCAFKAJIIglGDQMgBSAIIAZBA3YiESAIIAlrIAggEWsgCU8iCRsiEWsiCDYCRCAGIBFBA3RrCyIGNgJAIAUgCCgAACIINgI8IAlFIAAgEE9yDQIgCiAIIAZ0IA12QQF0aiIILQABIQkgBSAGIAgtAABqNgJAIAAgCToAACAKIAUoAjwgBSgCQCIGdCANdkEBdGoiCC0AASEJIAUgBiAILQAAajYCQCAAIAk6AAEgAEECaiEADAALAAsgBSgCQCIGQSFPBEAgBUGwGjYCRAwBCyAFKAJEIgkgBSgCTE8EQCAFIAZBB3EiCDYCQCAFIAkgBkEDdmsiBjYCRCAFIAYoAAA2AjwgCCEGDAELIAkgBSgCSCIIRg0AIAUgBiAJIAhrIAZBA3YiBiAJIAZrIAhJGyIIQQN0ayIGNgJAIAUgCSAIayIINgJEIAUgCCgAADYCPAtBACAMa0EfcSEIA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIJIAUoAkxPBEAgBSAJIAZBA3ZrIgw2AkRBASEJIAZBB3EMAQsgCSAFKAJIIgxGDQEgBSAJIAZBA3YiDSAJIAxrIAkgDWsgDE8iCRsiDWsiDDYCRCAGIA1BA3RrCyIGNgJAIAUgDCgAACIMNgI8IAlFIAAgB09yDQAgCiAMIAZ0IAh2QQF0aiIJLQABIQwgBSAGIAktAABqNgJAIAAgDDoAACAAQQFqIQAgBSgCQCEGDAELCwNAIAAgB09FBEAgCiAFKAI8IAUoAkAiBnQgCHZBAXRqIgktAAEhDCAFIAYgCS0AAGo2AkAgACAMOgAAIABBAWohAAwBCwsCQCAOIARrQQROBEAgDkEDayEJA0AgBSgCLCIAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIHIAUoAjhPBEAgBSAHIABBA3ZrIgY2AjBBASEHIABBB3EMAQsgByAFKAI0IgZGDQMgBSAHIABBA3YiDCAHIAZrIAcgDGsgBk8iBxsiDGsiBjYCMCAAIAxBA3RrCyIANgIsIAUgBigAACIGNgIoIAdFIAQgCU9yDQIgCiAGIAB0IAh2QQF0aiIHLQABIQYgBSAAIActAABqNgIsIAQgBjoAACAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAEgBEECaiEEDAALAAsgBSgCLCIAQSFPBEAgBUGwGjYCMAwBCyAFKAIwIgYgBSgCOE8EQCAFIABBB3EiBzYCLCAFIAYgAEEDdmsiADYCMCAFIAAoAAA2AiggByEADAELIAYgBSgCNCIHRg0AIAUgACAGIAdrIABBA3YiACAGIABrIAdJGyIHQQN0ayIANgIsIAUgBiAHayIHNgIwIAUgBygAADYCKAsDQAJAIABBIU8EQCAFQbAaNgIwDAELIAUCfyAFKAIwIgcgBSgCOE8EQCAFIAcgAEEDdmsiBjYCMEEBIQcgAEEHcQwBCyAHIAUoAjQiBkYNASAFIAcgAEEDdiIJIAcgBmsgByAJayAGTyIHGyIJayIGNgIwIAAgCUEDdGsLIgA2AiwgBSAGKAAAIgY2AiggB0UgBCAOT3INACAKIAYgAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgAAIARBAWohBCAFKAIsIQAMAQsLA0AgBCAOT0UEQCAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAAgBEEBaiEEDAELCwJAIAsgAmtBBE4EQCALQQNrIQ4DQCAFKAIYIgBBIU8EQCAFQbAaNgIcDAMLIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBDYCHEEBIQYgAEEHcQwBCyAEIAUoAiAiB0YNAyAFIAQgAEEDdiIGIAQgB2sgBCAGayAHTyIGGyIHayIENgIcIAAgB0EDdGsLIgA2AhggBSAEKAAAIgQ2AhQgBkUgAiAOT3INAiAKIAQgAHQgCHZBAXRqIgQtAAEhByAFIAAgBC0AAGo2AhggAiAHOgAAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAASACQQJqIQIMAAsACyAFKAIYIgBBIU8EQCAFQbAaNgIcDAELIAUoAhwiByAFKAIkTwRAIAUgAEEHcSIENgIYIAUgByAAQQN2ayIANgIcIAUgACgAADYCFCAEIQAMAQsgByAFKAIgIgRGDQAgBSAAIAcgBGsgAEEDdiIAIAcgAGsgBEkbIgRBA3RrIgA2AhggBSAHIARrIgQ2AhwgBSAEKAAANgIUCwNAAkAgAEEhTwRAIAVBsBo2AhwMAQsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIENgIcQQEhBiAAQQdxDAELIAQgBSgCICIHRg0BIAUgBCAAQQN2Ig4gBCAHayAEIA5rIAdPIgYbIgdrIgQ2AhwgACAHQQN0awsiADYCGCAFIAQoAAAiBDYCFCAGRSACIAtPcg0AIAogBCAAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAAgAkEBaiECIAUoAhghAAwBCwsDQCACIAtPRQRAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAACACQQFqIQIMAQsLAkAgDyADa0EETgRAA0AgBSgCBCIAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgQ2AghBASECIABBB3EMAQsgAiAFKAIMIgRGDQMgBSACIABBA3YiCyACIARrIAIgC2sgBE8iAhsiC2siBDYCCCAAIAtBA3RrCyIANgIEIAUgBCgAACIENgIAIAJFIAMgEk9yDQIgCiAEIAB0IAh2QQF0aiICLQABIQQgBSAAIAItAABqNgIEIAMgBDoAACAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAEgA0ECaiEDDAALAAsgBSgCBCIAQSFPBEAgBUGwGjYCCAwBCyAFKAIIIgQgBSgCEE8EQCAFIABBB3EiAjYCBCAFIAQgAEEDdmsiADYCCCAFIAAoAAA2AgAgAiEADAELIAQgBSgCDCICRg0AIAUgACAEIAJrIABBA3YiACAEIABrIAJJGyICQQN0ayIANgIEIAUgBCACayICNgIIIAUgAigAADYCAAsDQAJAIABBIU8EQCAFQbAaNgIIDAELIAUCfyAFKAIIIgIgBSgCEE8EQCAFIAIgAEEDdmsiBDYCCEEBIQIgAEEHcQwBCyACIAUoAgwiBEYNASAFIAIgAEEDdiILIAIgBGsgAiALayAETyICGyILayIENgIIIAAgC0EDdGsLIgA2AgQgBSAEKAAAIgQ2AgAgAkUgAyAPT3INACAKIAQgAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgAAIANBAWohAyAFKAIEIQAMAQsLA0AgAyAPT0UEQCAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAAgA0EBaiEDDAELC0FsQWxBbEFsQWxBbEFsQWwgASAFKAIEQSBHGyAFKAIIIAUoAgxHGyAFKAIYQSBHGyAFKAIcIAUoAiBHGyAFKAIsQSBHGyAFKAIwIAUoAjRHGyAFKAJAQSBHGyAFKAJEIAUoAkhHGyEIDAELQWwhCAsgBUHQAGokACAICxoAIAAEQCABBEAgAiAAIAERBQAPCyAAEAILCyoBAn8jAEEQayIAJAAgAEEANgIIIABCADcDACAAEBchASAAQRBqJAAgAQvWAQECfwJAIAAoAgAiAUUgACgCBEVzDQBBwOwFIAEgACgCCBAYIgFFDQAgASAAKQIANwL86gEgAUGE6wFqIAAoAgg2AgAgAUEANgKc6wEgAUEANgKQ6wEgAUEANgLU6wEgAUEANgLE6wEgAUIANwKk6wEgAUEANgK46QEgAUEANgK87AUgAUIANwK86wEgAUEANgKs6wEgAUIBNwKU6wEgAUIANwPo6wEgAUGBgIDAADYCzOsBIAFCADcC7OoBIAFBADYCuOsBIAFCADcDsOsBIAEhAgsgAgsVACABBEAgAiAAIAERBwAPCyAAEAELrgEBBH8CQCAARQ0AIAAoApDrAQRAQUAPCyAAKAKE6wEhAiAAKAKA6wEhASAAEBogACgCwOsBIAEgAhAVIABBADYCwOsBIAAoAqzrASIDBEACQAJAAkACQCADKAIAIgQEQCABRQ0CIAIgBCABEQUADAELIAFFDQILIAIgAyABEQUADAILIAQQAgsgAxACCyAAQQA2AqzrAQsgAQRAIAIgACABEQUADAELIAAQAgtBAAtSAQN/AkAgACgCmOsBIgFFDQAgASgCACABKAK01QEiAiABKAK41QEiAxAVIAIEQCADIAEgAhEFAAwBCyABEAILIABBADYCqOsBIABCADcDmOsBC5QFAgR/An4jAEEQayIGJAACQCABIAJFckUEQEF/IQQMAQsCQEEBQQUgAxsiBCACSwRAIAJFIANBAUZyDQIgBkGo6r5pNgIMIAJFIgBFBEAgBkEMaiABIAL8CgAACyAGKAIMQajqvmlGDQIgBkHQ1LTCATYCDCAARQRAIAZBDGogASAC/AoAAAsgBigCDEFwcUHQ1LTCAUYNAgwBCyAAQQBBMPwLAEEBIQUCQCADQQFGDQAgAyEFIAEoAAAiA0Go6r5pRg0AIANBcHFB0NS0wgFHDQFBCCEEIAJBCEkNAiAAQQE2AhQgASgAACECIABBCDYCGCAAIAJB0NS0wgFrNgIcIAAgATUABDcDAEEAIQQMAgsgAiABIAIgBRAcIgJJBEAgAiEEDAILIAAgAjYCGCABIARqIgVBAWstAAAiAkEIcQRAQXIhBAwCCyACQSBxIgNFBEAgBS0AACIFQacBSwRAQXAhBAwDCyAFQQdxrUIBIAVBA3ZBCmqthiIIQgOIfiAIfCEJIARBAWohBAsgAkEGdiEFIAJBAnYhBwJAAkACQAJAIAJBA3EiAkEBaw4DAAECAwsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAdBAXEhBwJ+AkACQAJAAkAgBUEBaw4DAQIDAAtCfyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshCCAAIAc2AiAgACACNgIcIAAgCDcDAEEAIQQgAEEANgIUIAAgCCAJIAMbIgg3AwggAEKAgAggCCAIQoCACFobPgIQDAELQXYhBAsgBkEQaiQAIAQLXwEBf0G4fyEDIAFBAUEFIAIbIgFPBH8gACABakEBay0AACIAQQNxQQJ0QcAaaigCACABaiAAQQR2QQxxQdAaaigCAGogAEEgcSIBRWogAUEFdiAAQcAASXFqBUG4fwsLzQECA38CfiMAQTBrIgMkAAJAA0AgAUEFTwRAAkAgACgAAEFwcUHQ1LTCAUYEQEJ+IQUgAUEISQ0EIAAoAAQiBEF3Sw0EIARBCGoiAiABSw0EIARBgX9JDQEMBAsgAyAAIAFBABAbIQJCfiADKQMAQgAgAygCFEEBRxsgAhsiBUJ9Vg0DIAUgBnwiBiAFVCECQn4hBSACDQMgACABQQAQHiICQYh/Sw0DCyABIAJrIQEgACACaiEADAELC0J+IAYgARshBQsgA0EwaiQAIAUL4gEBAn8jAEFAaiIDJAACQAJAIAFBCEkgAnINACAAKAAAQXBxQdDUtMIBRw0AQXJBuH8gACgABCIAQQhqIgIgASACSRsgAEF3SxshAgwBCyADQRBqIAAgASACEBsiAkGIf0sNAAJAIAINACABIAMoAigiAmshASAAIAJqIQQDQCAEIAEgA0EEahAfIgJBiH9LDQIgASACQQNqIgJJDQEgASACayEBIAIgBGohBCADKAIIRQ0ACyADKAIwBH8gAUEESQ0BIARBBGoFIAQLIABrIQIMAQtBuH8hAgsgA0FAayQAIAILZAEBf0G4fyEDAkAgAUEDSQ0AIAAtAAIhASACIAAvAAAiAEEBcTYCBCACIABBAXZBA3EiAzYCACACIAAgAUEQdHJBA3YiADYCCAJAAkAgA0EBaw4DAgEAAQtBbA8LIAAhAwsgAwtNAQF/AkAgAkUNACABIAAoAqzpASICRg0AIAAgAjYCuOkBIAAgATYCrOkBIAAoArDpASEDIAAgATYCsOkBIAAgASADIAJrajYCtOkBCwsyAAJAAkACQCAAKAKo6wFBAWoOAwIAAQALIAAQGkEADwsgAEEANgKo6wELIAAoApzrAQv4CgIXfwF+IwBBgAFrIgkkAAJ/IAVFBEBBAAwBCyAFKAIIIQ0gBSgCBAsiD0EARyANQQBHcSEXIABBrNABaiEYIABBoDBqIRkgAEG40AFqIRAgAEGYIGohGiANQQhrIRsgAEGo0ABqIRwgD0EIaiERIA0gD2ohDiAAQRBqIRIgAEGQ6gFqIRMgASEMAkACQAJAA0BBAUEFIAAoAuzqASIKGyELAkADQCAEIAtJDQECQCAEQQRJIApyDQAgAygAAEFwcUHQ1LTCAUcNAEG4fyEIIARBCEkNBiADKAAEIgdBd0sEQEFyIQgMBwsgBCAHQQhqIgZJDQYgB0GAf0sEQCAGIQgMBwsgBCAGayEEIAMgBmohAwwBCwsCQCAFBEAgACAFECMMAQsgABAkIBdFDQAgDyEHAkAgDUEISQ0AIAcoAABBt8jC4X5HDQAgACAHKAAENgKg6wFBYiEIIA1BCEYNBiAcIBEgGyASEA4iBkGIf0sNBiAJQR82AnwgCSAJQfwAaiIVIAlB+ABqIhYgBiARaiIGIA4gBmsQBiIHQYh/Sw0GIAkoAnwiCkEfSw0GIAkoAngiC0EJTw0GIBogCSAKQYAKQYALIAsgEBAlIAlBNDYCfCAJIBUgFiAGIAdqIgYgDiAGaxAGIgdBiH9LDQYgCSgCfCIKQTRLDQYgCSgCeCILQQpPDQYgGSAJIApBoAtBgA0gCyAQECUgCUEjNgJ8IAkgFSAWIAYgB2oiBiAOIAZrEAYiB0GIf0sNBiAJKAJ8IgpBI0sNBiAJKAJ4IgtBCk8NBiASIAkgCkHADUHQDiALIBAQJSAGIAdqIgZBDGoiByAOSw0GIA4gB2shCkEAIQcDQCAHQQNHBEAgBigAACILQQFrIApPDQggGCAHQQJ0aiALNgIAIAdBAWohByAGQQRqIQYMAQsLIAYgD2siBkGIf0sNBiAAQoGAgIAQNwOI6gEgBiAPaiEHCyAAIAAoAqzpASIGNgK46QEgACgCsOkBIQggACAHNgKw6QEgACAONgKs6QEgACAHIAggBmtqNgK06QELIAAgDCACECBBuH8hCCAEQQVBCSAAKALs6gEiBhtJDQQgA0EBQQUgBhsgBhAcIgdBiH9LBEAgByEGDAQLIAQgB0EDakkNBCAAIAMgBxAmIgZBiH9LDQMgACgCuOsBIgYEQCAAIAAoAtDpASIIIAYgBiAISxs2AtDpAQsgAiAMaiEKIAQgB2shBCADIAdqIQMgDCEHA0AgAyAEIAkQHyIIQYh/SwRAIAghBgwFCyAIIARBA2siC0sEQEG4fyEGDAULIANBA2oiAyAKIAMgCkkbIAogAyAHTxshBEFsIQYCQAJAAkACQAJAAkACQAJAIAkoAgAOAwECAAwLIAAgByAEIAdrIAMgCEEAECchBgwECyAIIAogB2tLDQkgB0UEQCAIDQIMBQsgCCIGRQ0FIAcgAyAG/AoAAAwFCyAJKAIIIgYgBCAHa0sNCCAHDQEgBkUNAwtBtn8hBgwICyAGRQ0AIAcgAy0AACAG/AsACyAGQYh/Sw0GDAELQQAhBgsgACgC9OoBBEAgEyAHIAYQKAsgCyAIayEEIAMgCGohAyAGIAdqIQcgCSgCBEUNAAsgACkDwOkBIh1Cf1EgHSAHIAxrrFFyRQRAQWwhCAwFCyAAKALg6QEEQEFqIQggBEEESQ0FIAAoAvDqAUUEQCADKAAAIBMQKadHDQYLIARBBGshBCADQQRqIQMLIAcgDGsiBkGJf08NAyACIAZrIQIgBiAMaiEMQQEhFAwBCwsgBARAQbh/IQgMAwsgDCABayEIDAILQbp/IQYLQbh/IAYgBkF2RhsgBiAUGyEICyAJQYABaiQAIAgL4gEBAX8gAQRAIAAgACgCuOkBIAEoAgQgASgCCGpHNgKk6wEgABAkIAAgASgCqNUBNgKg6wEgACABKAIEIgI2ArTpASAAIAI2ArDpASAAIAIgASgCCGoiAjYCrOkBIAAgAjYCuOkBIAEoAqzVAQRAIABCgYCAgBA3A4jqASAAIAFBpNAAajYCDCAAIAFBlCBqNgIIIAAgAUGcMGo2AgQgACABQQxqNgIAIAAgASgCqNABNgKs0AEgACABKAKs0AE2ArDQASAAIAEoArDQATYCtNABDwsgAEIANwOI6gEPCyAAECQLuAEAIABCADcCrOkBIABCADcD8OkBIABBjICA4AA2AqhQIABBADYCoOsBIABCADcDiOoBIABBATYClOsBIABCAzcDgOoBIABBtOkBakIANwIAIABB+OkBakIANwMAIABB9A4pAgA3AqzQASAAQbTQAWpB/A4oAgA2AgAgACAAQRBqNgIAIAAgAEGgMGo2AgQgACAAQZggajYCCCAAIABBqNAAajYCDCAAQQFBBSAAKALs6gEbNgK86QELnAUCCX8BfiAAQQxqIQ8gAkEBaiENQYCAAiAFdEEQdiEMQQAhAkEBIQdBASAFdCIKQQFrIg4hCQNAIAIgDUZFBEACQCABIAJBAXQiC2ovAQAiCEH//wNGBEAgDyAJQQN0aiACNgIAIAlBAWshCUEBIQgMAQsgB0EAIAwgCMFKGyEHCyAGIAtqIAg7AQAgAkEBaiECDAELCyAAIAU2AgQgACAHNgIAAkAgCSAORgRAIAZB6gBqIQxBACEJQQAhBwNAIAkgDUYEQCAKQQN2IApBAXZqQQNqIgFBAXQhCUEAIQhBACEHA0AgByAKTw0EIAcgDGohDUEAIQIDQCACQQJGRQRAIA8gASACbCAIaiAOcUEDdGogAiANai0AADYCACACQQFqIQIMAQsLIAdBAmohByAIIAlqIA5xIQgMAAsABSABIAlBAXRqLgEAIQggByAMaiILIBA3AABBCCECA0AgAiAITkUEQCACIAtqIBA3AAAgAkEIaiECDAELCyAQQoGChIiQoMCAAXwhECAJQQFqIQkgByAIaiEHDAELAAsACyAKQQN2IApBAXZqQQNqIQxBACEHQQAhCANAIAcgDUYNAUEAIQIgASAHQQF0ai4BACILQQAgC0EAShshCwNAIAIgC0ZFBEAgDyAIQQN0aiAHNgIAA0AgCCAMaiAOcSIIIAlLDQALIAJBAWohAgwBCwsgB0EBaiEHDAALAAsgAEEIaiEHIAVBH2shBUEAIQgDQCAIIApGRQRAIAYgByAIQQN0aiIAKAIEIgFBAXRqIgIgAi8BACICQQFqOwEAIAAgBSACZ2oiCToAAyAAIAIgCXQgCms7AQAgACABIARqLQAAOgACIAAgAyABQQJ0aigCADYCBCAIQQFqIQgMAQsLC+sBACAAQcDpAWogASACIAAoAuzqARAbIgFBiH9NBH8gAQRAQbh/DwsCQCAAKAKw6wFBAUcNACAAKAKs6wFFDQAgABAqCwJAIAAoAtzpASIBRQ0AIAAoAqDrASABRg0AQWAPCwJAIAAoAuDpAQRAIAAgACgC8OoBIgFFNgL06gEgAQ0BIABBkOoBakEAQdgA/AsAIABC+erQ0OfJoeThADcDsOoBIABCz9bTvtLHq9lCNwOg6gEgAELW64Lu6v2J9eAANwOY6gEMAQsgAEEANgL06gELIAAgACkD8OkBIAKtfDcD8OkBQQAFIAELC8WoAQIofwF+IwBB0AJrIgYkAAJAAkAgACgClOsBIgcEfyAAKALQ6QEFQYCACAsgBEkNAAJAIARBAkkNACADLQAAIg5BA3EhESAHBH8gACgC0OkBBUGAgAgLIQwCQAJAAkACQAJAAkACQAJAAkACQCARQQFrDgMDAQACCyAAKAKI6gENAEFiIQgMCwsgBEEFSQ0IQQMhByADKAAAIQgCfwJ/AkACQAJAIA5BAnZBA3EiDkECaw4CAQIACyAIQQ52Qf8HcSEKIAhBBHZB/wdxIQkgDkEARwwDCyAIQRJ2IQogCEEEdkH//wBxIQlBBAwBCyADLQAEQQp0IAhBFnZyIQogCEEEdkH//w9xIQlBBQshB0EBCyELQbp/IQggAUEBIAkbRQ0KIAkgDEsNCCAJQQZJIAtxBEBBaCEIDAsLIAcgCmoiDyAESw0IIAwgAiACIAxLGyIOIAlJDQogACABIAIgCSAFIA5BABArAkAgACgCpOsBRSAJQYEGSXINAEEAIQgDQCAIQYOAAUsNASAIQUBrIQgMAAsACyARQQNGBEAgAyAHaiEOIAAoAgwiBS0AAUEIdCEHIAAoAvzrASEIIAtFBEAgBwRAIAZB4AFqIA4gChAIIgxBiH9LDQkgBUEEaiEOIAggCWohDSAFLwECIRIgCUEETwRAIA1BA2shFkEAIBJrQR9xIRMgBigC6AEhBSAGKALsASEHIAYoAvABIRAgBigC4AEhCyAGKALkASEMA0AgDEEgSwRAQbAaIQUMCgsCQCAFIBBPBEAgDEEHcSEKIAxBA3YhC0EBIQwMAQsgBSAHRg0KIAwgDEEDdiIKIAUgB2sgBSAKayAHTyIMGyILQQN0ayEKCyAFIAtrIgUoAAAhCyAMRSAIIBZPcg0IIAggDiALIAp0IBN2QQJ0aiIMLwEAOwAAIAggDC0AA2oiCCAOIAsgCiAMLQACaiIMdCATdkECdGoiCi8BADsAACAIIAotAANqIQggDCAKLQACaiEMDAALAAsgBigC5AEiDEEhTwRAIAZBsBo2AugBDAkLIAYoAugBIgcgBigC8AFPBEAgBiAMQQdxIgU2AuQBIAYgByAMQQN2ayIHNgLoASAGIAcoAAA2AuABIAUhDAwJCyAHIAYoAuwBIgVGDQggBiAMIAcgBWsgDEEDdiIKIAcgCmsgBUkbIgVBA3RrIgw2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABDAgLIAggCSAOIAogBRARIQwMCAsgBwRAIAggCSAOIAogBRASIQwMCAsgCCAJIA4gCiAFEBQhDAwHCyAAQazVAWohDiADIAdqIQUgAEGo0ABqIQggACgC/OsBIQcgC0UEQCAIIAUgCiAOEA0iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBEhDAwHCyAJRQRAQbp/IQwMBwsgCkUEQEFsIQwMBwtBDyELIAlBCHYiDCAJIApLBH8gCkEEdCAJbgVBDwtBBHQiDUGMCGooAgBsIA1BiAhqKAIAaiILQQV2IAtqIA1BgAhqKAIAIA1BhAhqKAIAIAxsakkEQCAIIAUgCiAOEA4iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBIhDAwHCyAIIAUgCiAOEA0iDEGIf0sNBiAKIAxNDQIgByAJIAUgDGogCiAMayAIEBQhDAwGC0ECIQkCfwJAAkACQCAOQQJ2QQNxQQFrDgMBAAIAC0EBIQkgDkEDdgwCCyADLwAAQQR2DAELIARBAkYNCEEDIQkgAy8AACADLQACQRB0ckEEdgshEEG6fyEIIAFBASAQG0UNCSAMIBBJDQcgAiAQSQ0JIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAQgCSAQaiIPQSBqSQRAIAQgD0kNCCADIAlqIQUgACgC/OsBIQgCQCAAKAKE7AFBAkYEQCAQQYCABGsiDgRAIAggBSAO/AoAAAsgAEGI7AFqIAUgDmpBgIAE/AoAAAwBCyAQRQ0AIAggBSAQ/AoAAAsgACAQNgKI6wEgACAAKAL86wE2AvjqAQwHCyAAQQA2AoTsASAAIBA2AojrASAAIAMgCWoiBTYC+OoBIAAgBSAQajYCgOwBDAYLAn8CQAJAAkAgDkECdkEDcUEBaw4DAQACAAsgDkEDdiEQQQEMAgsgBEECRg0IIAMvAABBBHYhEEECDAELIARBBEkNByADLwAAIAMtAAJBEHRyQQR2IRBBAwshCUG6fyEIIAFBASAQG0UNCCAMIBBJDQYgAiAQSQ0IIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAMgCWoiDi0AACEFIAAoAvzrASEIAkAgACgChOwBQQJGBEAgEEGAgARrIgcEQCAIIAUgB/wLAAsgAEGI7AFqIA4tAABBgIAE/AsADAELIBBFDQAgCCAFIBD8CwALIAAgEDYCiOsBIAAgACgC/OsBNgL46gEgCUEBaiEPDAULQbh/IQwMAwsgCiEMCyAGIAw2AuQBIAYgBTYC6AEgBiALNgLgAQsCQCANIAhrQQJJDQAgDUECayEHQQAgEmtBH3EhCgNAAkAgDEEhTwRAIAZBsBo2AugBDAELIAYCfyAGKALoASIFIAYoAvABTwRAIAYgBSAMQQN2ayIFNgLoAUEBIRkgDEEHcQwBCyAFIAYoAuwBIgtGDQEgBiAFIAxBA3YiEyAFIAtrIAUgE2sgC08iGRsiC2siBTYC6AEgDCALQQN0awsiDDYC5AEgBiAFKAAAIgU2AuABIBlFIAcgCElyDQAgCCAOIAUgDHQgCnZBAnRqIgUvAQA7AAAgBiAGKALkASAFLQACaiIMNgLkASAIIAUtAANqIQgMAQsLA0AgByAISQ0BIAggDiAGKALgASAMdCAKdkECdGoiBS8BADsAACAGIAYoAuQBIAUtAAJqIgw2AuQBIAggBS0AA2ohCAwACwALAkAgCCANTw0AIAggDiAGKALgASAMdEEAIBJrdkECdGoiBS0AADoAACAFLQADQQFGBEAgBigC5AEgBS0AAmohDAwBCyAGKALkASIMQR9LDQBBICAMIAUtAAJqIgUgBUEgTxshDAtBbEFsIAkgDEEgRxsgBigC6AEgBigC7AFHGyEMCyAAKAKE7AFBAkYEQCAAQYjsAWogACgCgOwBQYCABGtBgIAE/AoAACAJQYCABGsiBQRAIAAoAvzrASIIQeD/A2ogCCAF/AoAAAsgACAAKAL86wFB4P8DajYC/OsBIAAgACgCgOwBQSBrNgKA7AELIAxBiH9LDQEgACAJNgKI6wEgAEEBNgKI6gEgACAAKAL86wE2AvjqASARQQJGBEAgACAAQajQAGo2AgwLIA8iCEGIf0sNAwsgACgClOsBBH8gACgC0OkBBUGAgAgLIQUgBCAPRg0BIAQgD2shDiAAKAK06QEhCyADIARqIQkgACgCpOsBIQcCfwJAAn8gAyAPaiIELQAAIgzAIgNBAE4EQCAEQQFqDAELIANBf0YEQCAOQQNJDQUgBEEDaiEDIAQvAAFBgP4BaiEMDAILIA5BAUYNBCAELQABIAxBCHRyQYCAAmshDCAEQQJqCyEDIAwNAEFsIQggAyAJRw0EQQAhDCAODAELQbh/IQggA0EBaiIKIAlLDQMgAy0AACIDQQNxDQEgAEEQaiAAIANBBnZBI0EJIAogCSAKa0HADUHQDkGADyAAKAKM6gEgByAMIABBrNUBaiINECwiCEGIf0sNASAAQZggaiAAQQhqIANBBHZBA3FBH0EIIAggCmoiCiAJIAprQYAKQYALQZATIAAoAozqASAAKAKk6wEgDCANECwiEUGIf0sNAUFsIQggAEGgMGogAEEEaiADQQJ2QQNxQTRBCSAKIBFqIgMgCSADa0GgC0GADUGgFSAAKAKM6gEgACgCpOsBIAwgDRAsIglBiH9LDQMgAyAJaiAEawsiCEGIf0sNAgJAIAFBAEcgAkEAR3FFIAxBAEpxDQACQAJAIAEgAiAFIAIgBUkbIgNBACADQQBKG2ogC2siA0H8//8fTQRAIAcgA0GBgIAISXIgDEEJSHINAiAGQeABaiAAKAIIIAwQLQwBCyAGQeABaiAAKAIIIAwQLSAGKALkAUEZSyEbIAcNAQsgBigC4AFBE0shBwsgDiAIayEDIAQgCGohBSAAQQA2AqTrASAAKAKE7AEhBAJAIAcEQAJ/IARBAUYEQCAAKAL86wEMAQsgASACQQAgAkEAShtqCyEVIAYgACgC+OoBIgg2AswCIAAoAoDsASESIAxFBEAgASECDAILIAAoArjpASEUIAAoArTpASEXIAAoArDpASEOIABBATYCjOoBIABBrNABaiEkIAZB1AFqIRxBACEEA0AgBEEDRkUEQCAcIARBAnQiAmogAiAkaigCADYCACAEQQFqIQQMAQsLQWwhCCAGQagBaiICIAUgAxAIQYh/Sw0FIAZBvAFqIAIgACgCABAuIAZBxAFqIAIgACgCCBAuIAZBzAFqIAIgACgCBBAuQQggDCAMQQhOGyIlQQAgJUEAShshGSAMQQFrISYgASAOayEdIAYoArABIQQgBigC2AEhByAGKALUASEPIAYoAqwBIQMgBigCtAEhCyAGKAK4ASEYIAYoAsgBIScgBigC0AEhKCAGKALAASEpIAYoAqgBIQIgBigCxAEhEyAGKALMASEWIAYoArwBIR8gG0UhKkEAIRADQCAPIREgECAZRgRAIAYgFjYCzAEgBiAfNgK8ASAGIAQ2ArABIAYgEzYCxAEgBiACNgKoASAAQZjsAWohEyAAQYjsBWohFiAAQYjsAWohGCAVQSBrIRogG0UhHyABIQIDQCAMIBlHBEAgBigCwAEgBigCvAFBA3RqIgMtAAIhCiAGKALQASAGKALMAUEDdGoiBC0AAiERIAYoAsgBIAYoAsQBQQN0aiIFLQADIQ8gBC0AAyEbIAMtAAMhHiAFLwEAISEgBC8BACEiIAMvAQAhIyAFKAIEIQ0gAygCBCEQIAQoAgQhCQJAIAUtAAIiA0ECTwRAAkAgHyADQRlJckUEQCANIAYoAqgBIg0gBigCrAEiBHRBBSADa3ZBBXRqIQsCQCADIARqQQVrIgRBIU8EQCAGQbAaNgKwAQwBCyAGKAKwASIFIAYoArgBTwRAIAYgBEEHcSIDNgKsASAGIAUgBEEDdmsiBDYCsAEgBiAEKAAAIg02AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAAiDTYCqAELIAYgBEEFaiIHNgKsASALIA0gBHRBG3ZqIQsMAQsgBiAGKAKsASIEIANqIgc2AqwBIAYoAqgBIAR0QQAgA2t2IA1qIQsgB0EhTwRAIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiAHQQdxIgM2AqwBIAYgBCAHQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBwwBCyAEIAYoArQBIgNGDQAgBiAHIAQgA2sgB0EDdiIFIAQgBWsgA0kbIgNBA3RrIgc2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCyAGKQLUASEuIAYgCzYC1AEgBiAuNwLYAQwBCyAQRSEEIANFBEAgHCAQQQBHQQJ0aigCACEDIAYgHCAEQQJ0aigCACILNgLUASAGIAM2AtgBIAYoAqwBIQcMAQsgBiAGKAKsASIDQQFqIgc2AqwBAkACQCAEIA1qIAYoAqgBIAN0QR92aiIDQQNGBEAgBigC1AFBAWsiA0F/IAMbIQsMAQsgHCADQQJ0aigCACIEQX8gBBshCyADQQFGDQELIAYgBigC2AE2AtwBCyAGIAYoAtQBNgLYASAGIAs2AtQBCyAKIBFqIQMCQCARRQRAIAchBAwBCyAGIAcgEWoiBDYCrAEgBigCqAEgB3RBACARa3YgCWohCQsCQCADQRRJDQAgBEEhTwRAIAZBsBo2ArABDAELIAYoArABIgUgBigCuAFPBEAgBiAEQQdxIgM2AqwBIAYgBSAEQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAA2AqgBCwJAIApFBEAgBCEDDAELIAYgBCAKaiIDNgKsASAGKAKoASAEdEEAIAprdiAQaiEQCwJAIANBIU8EQEGwGiEEIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiADQQdxIgU2AqwBIAYgBCADQQN2ayIENgKwASAGIAQoAAA2AqgBIAUhAwwBCyAEIAYoArQBIgVGDQAgBiAEIAQgBWsgA0EDdiIHIAQgB2sgBUkbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAA2AqgBCwJAIBkgJkYNACAGIB5BAnRBsBlqKAIAIAYoAqgBIgVBACADIB5qIgNrdnEgI2o2ArwBIAYgG0ECdEGwGWooAgAgBUEAIAMgG2oiA2t2cSAiajYCzAECQCADQSFPBEBBsBohBCAGQbAaNgKwAQwBCyAGKAK4ASAETQRAIAYgA0EHcSIHNgKsASAGIAQgA0EDdmsiBDYCsAEgBiAEKAAAIgU2AqgBIAchAwwBCyAEIAYoArQBIgdGDQAgBiAEIAQgB2sgA0EDdiIFIAQgBWsgB0kbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAAiBTYCqAELIAYgAyAPaiIDNgKsASAGIA9BAnRBsBlqKAIAIAVBACADa3ZxICFqNgLEASADQSFPBEAgBkGwGjYCsAEMAQsgBigCuAEgBE0EQCAGIANBB3E2AqwBIAYgBCADQQN2ayIDNgKwASAGIAMoAAA2AqgBDAELIAQgBigCtAEiBUYNACAGIAMgBCAFayADQQN2IgMgBCADayAFSRsiA0EDdGs2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCwJAAkAgACgChOwBQQJGBEAgBigCzAIiBSAGQeABaiAZQQdxQQxsaiIKKAIAIgRqIg0gACgCgOwBIgNLBEAgAyAFRwRAIAMgBWsiAyAVIAJrSw0LIAIgBSADEC8gCiAEIANrIgQ2AgAgAiADaiECCyAGIBg2AswCIABBADYChOwBAkACQAJAIARBgIAESg0AIAIgCigCBCIPIARqIgdqIBpLDQAgB0EgaiAVIAJrTQ0BCyAGIAooAgg2AoABIAYgCikCADcDeCACIBUgBkH4AGogBkHMAmogFiAOIBcgFBAwIQcMAQsgBCAYaiERIAIgBGohAyAKKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCAEQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgBEEQa0ERSA0AIAJBIGohBCATIQ0DQCANKQAQIS4gBCANKQAYNwAIIAQgLjcAACANKQAgIS4gBCANKQAoNwAYIAQgLjcAECANQSBqIQ0gBEEgaiIEIANJDQALCyADIAVrIQQgBiARNgLMAiADIA5rIAVJBEAgBSADIBdrSw0PIBQgFCAEIA5rIgRqIg0gD2pPBEAgD0UNAiADIA0gD/wKAAAMAgtBACAEayIRBEAgAyANIBH8CgAACyAEIA9qIQ8gAyAEayEDIA4hBAsgBUEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BEUgNASADIA9qIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIAVBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIA9BCUkNACADIA9qIQ0gA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIA1JDQAMAgsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACAPQRlIDQAgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyANSQ0ACwsgB0GIf0sEQCAHIQgMDgsgCiALNgIIIAogCTYCBCAKIBA2AgAgECAdaiEEIBYhEgwDCyANQSBrIQMCQAJAIA0gEksNACACIAooAgQiESAEaiIHaiADSw0AIAdBIGogFSACa00NAQsgBiAKKAIINgKQASAGIAopAgA3A4gBIAIgFSADIAZBiAFqIAZBzAJqIBIgDiAXIBQQMSEHDAILIAIgBGohAyAKKAIIIQogBSkAACEuIAIgBSkACDcACCACIC43AAACQCAEQRFJDQAgBSkAECEuIAIgBSkAGDcAGCACIC43ABAgBEEQa0ERSA0AIAVBEGohBCACQSBqIQUDQCAEKQAQIS4gBSAEKQAYNwAIIAUgLjcAACAEKQAgIS4gBSAEKQAoNwAYIAUgLjcAECAEQSBqIQQgBUEgaiIFIANJDQALCyADIAprIQQgBiANNgLMAiADIA5rIApJBEAgCiADIBdrSw0NIBQgFCAEIA5rIgRqIgUgEWpPBEAgEUUNAyADIAUgEfwKAAAMAwtBACAEayINBEAgAyAFIA38CgAACyAEIBFqIREgAyAEayEDIA4hBAsgCkEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIBFBEUgNAiADIBFqIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwCCwJAIApBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIApBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIBFBCUkNASADIBFqIQogA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIApJDQAMAwsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACARQRlIDQEgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAKSQ0ACwwBCwJAAkAgBigCzAIiBCAGQeABaiAZQQdxQQxsaiIFKAIAIg1qIhEgEksNACACIAUoAgQiCiANaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAFKAIINgKgASAGIAUpAgA3A5gBIAIgFSAGQZgBaiAGQcwCaiASIA4gFyAUEDAhBwwBCyACIA1qIQMgBSgCCCEFIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAAkAgDUERSQ0AIAQpABAhLiACIAQpABg3ABggAiAuNwAQIA1BEGtBEUgNACAEQRBqIQQgAkEgaiEPA0AgBCkAECEuIA8gBCkAGDcACCAPIC43AAAgBCkAICEuIA8gBCkAKDcAGCAPIC43ABAgBEEgaiEEIA9BIGoiDyADSQ0ACwsgAyAFayEEIAYgETYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiINIApqTwRAIApFDQIgAyANIAr8CgAADAILQQAgBGsiEQRAIAMgDSAR/AoAAAsgBCAKaiEKIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAKQRFIDQEgAyAKaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyAKQQlJDQAgAyAKaiENIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSANSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgCkEZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgDUkNAAsLIAdBiH9LBEAgByEIDAsLIAZB4AFqIBlBB3FBDGxqIgMgCzYCCCADIAk2AgQgAyAQNgIAIBAgHWohBAsgAiAHaiECIBlBAWohGSAEIAlqIR0MAQsLIAYoArABIAYoArQBRw0HIAYoAqwBQSBHDQcgDCAlayEQA0ACQCAMIBBMBEBBACEEA0AgBEEDRg0CICQgBEECdCIDaiADIBxqKAIANgIAIARBAWohBAwACwALIAZB4AFqIBBBB3FBDGxqIQQCfwJAIAAoAoTsAUECRgRAIAYoAswCIgUgBCgCACIDaiINIAAoAoDsASIHSwRAIAUgB0cEQCAHIAVrIgcgFSACa0sNCyACIAUgBxAvIAQgAyAHayIDNgIAIAIgB2ohAgsgBiAYNgLMAiAAQQA2AoTsAQJAAkACQCADQYCABEoNACACIAQoAgQiCyADaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAEKAIINgJQIAYgBCkCADcDSCACIBUgBkHIAGogBkHMAmogFiAOIBcgFBAwIQcMAQsgAyAYaiEKIAIgA2ohCSAEKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCADQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgA0EQa0ERSA0AIAJBIGohBCATIQMDQCADKQAQIS4gBCADKQAYNwAIIAQgLjcAACADKQAgIS4gBCADKQAoNwAYIAQgLjcAECADQSBqIQMgBEEgaiIEIAlJDQALCyAJIAVrIQQgBiAKNgLMAiAJIA5rIAVJBEAgBSAJIBdrSw0PIBQgFCAEIA5rIgNqIgQgC2pPBEAgC0UNAiAJIAQgC/wKAAAMAgtBACADayIKBEAgCSAEIAr8CgAACyADIAtqIQsgCSADayEJIA4hBAsgBUEQTwRAIAQpAAAhLiAJIAQpAAg3AAggCSAuNwAAIAtBEUgNASAJIAtqIQUgCUEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCAJIAQtAAA6AAAgCSAELQABOgABIAkgBC0AAjoAAiAJIAQtAAM6AAMgCSAEIAVBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAJIAQpAAA3AAALIAtBCUkNACAJIAtqIQUgCUEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAVJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRlIDQAgCUEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwsgB0GJf08EQCAHIQgMDgsgFiESIAIgB2oMAwsgDUEgayEHAkACQCANIBJLDQAgAiAEKAIEIg8gA2oiCWogB0sNACAJQSBqIBUgAmtNDQELIAYgBCgCCDYCYCAGIAQpAgA3A1ggAiAVIAcgBkHYAGogBkHMAmogEiAOIBcgFBAxIQkMAgsgAiADaiEHIAQoAgghCiAFKQAAIS4gAiAFKQAINwAIIAIgLjcAAAJAIANBEUkNACAFKQAQIS4gAiAFKQAYNwAYIAIgLjcAECADQRBrQRFIDQAgBUEQaiEEIAJBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgCmshBCAGIA02AswCIAcgDmsgCkkEQCAKIAcgF2tLDQ0gFCAUIAQgDmsiA2oiBCAPak8EQCAPRQ0DIAcgBCAP/AoAAAwDC0EAIANrIgUEQCAHIAQgBfwKAAALIAMgD2ohDyAHIANrIQcgDiEECyAKQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgD0ERSA0CIAcgD2ohBSAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAILAkAgCkEHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgCkECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgD0EJSQ0BIAcgD2ohBSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgBUkNAAwDCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BGUgNASAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAELAkACQCAGKALMAiIHIAQoAgAiCmoiDSASSw0AIAIgBCgCBCILIApqIglqIBpLDQAgCUEgaiAVIAJrTQ0BCyAGIAQoAgg2AnAgBiAEKQIANwNoIAIgFSAGQegAaiAGQcwCaiASIA4gFyAUEDAhCQwBCyACIApqIQMgBCgCCCEFIAcpAAAhLiACIAcpAAg3AAggAiAuNwAAAkAgCkERSQ0AIAcpABAhLiACIAcpABg3ABggAiAuNwAQIApBEGtBEUgNACAHQRBqIQQgAkEgaiEHA0AgBCkAECEuIAcgBCkAGDcACCAHIC43AAAgBCkAICEuIAcgBCkAKDcAGCAHIC43ABAgBEEgaiEEIAdBIGoiByADSQ0ACwsgAyAFayEEIAYgDTYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiIHIAtqTwRAIAtFDQIgAyAHIAv8CgAADAILQQAgBGsiCgRAIAMgByAK/AoAAAsgBCALaiELIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRFIDQEgAyALaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyALQQlJDQAgAyALaiEHIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSAHSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgC0EZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAlBiH9LBEAgCSEIDAsLIAIgCWoLIQIgEEEBaiEQDAELCyAAKAKE7AEhBCAGKALMAiEIDAMFICkgH0EDdGoiBS0AAiEaICggFkEDdGoiCS0AAiEeICcgE0EDdGoiDS0AAyEhIAktAAMhIiAFLQADISMgDS8BACErIAkvAQAhLCAFLwEAIS0gDSgCBCEPIAUoAgQhBSAJKAIEIQoCQAJAIA0tAAIiCUECTwRAIAIgA3QhICAqIAlBGUlyRQRAICBBBSAJa3ZBBXQgD2ohDwJAIAMgCWpBBWsiA0EgSwRAQbAaIQQMAQsgBCAYTwRAIAYgA0EHcSIJNgKsASAEIANBA3ZrIgQoAAAhAiAJIQMMAQsgBCALRg0AIAYgAyAEIAtrIANBA3YiAiAEIAJrIAtJGyICQQN0ayIDNgKsASAEIAJrIgQoAAAhAgsgBiADQQVqIg02AqwBIA8gAiADdEEbdmohDwwCCyAGIAMgCWoiDTYCrAEgIEEAIAlrdiAPaiEPIA1BIEsEQEGwGiEEDAILIAQgGE8EQCAGIA1BB3EiAzYCrAEgBCANQQN2ayIEKAAAIQIgAyENDAILIAQgC0YNASAGIA0gBCALayANQQN2IgIgBCACayALSRsiAkEDdGsiDTYCrAEgBCACayIEKAAAIQIMAQsgBUUhICAJRQRAIBwgIEECdGooAgAhDyAcIAVBAEdBAnRqKAIAIREgAyENDAILIAYgA0EBaiINNgKsASAPIAIgA3RBH3ZqICBqIgNBA0YEQCARQQFrIgNBfyADGyEPDAELIBwgA0ECdGooAgAiCUF/IAkbIQ8gA0EBRg0BCyAGIAc2AtwBCyAaIB5qIQMgBiAPNgLUASAGIBE2AtgBAkAgHkUEQCANIQkMAQsgBiANIB5qIgk2AqwBIAIgDXRBACAea3YgCmohCgsCQCADQRRJDQAgCUEgSwRAQbAaIQQMAQsgBCAYTwRAIAYgCUEHcSIDNgKsASAEIAlBA3ZrIgQoAAAhAiADIQkMAQsgBCALRg0AIAYgCSAEIAtrIAlBA3YiAiAEIAJrIAtJGyICQQN0ayIJNgKsASAEIAJrIgQoAAAhAgsCQCAaRQRAIAkhAwwBCyAGIAkgGmoiAzYCrAEgAiAJdEEAIBprdiAFaiEFCwJAIANBIEsEQEGwGiEEDAELIAQgGE8EQCAGIANBB3EiBzYCrAEgBCADQQN2ayIEKAAAIQIgByEDDAELIAQgC0YNACAGIAMgBCALayADQQN2IgIgBCACayALSRsiAkEDdGsiAzYCrAEgBCACayIEKAAAIQILAkAgECAmRg0AICNBAnRBsBlqKAIAIAJBACADICNqIgNrdnEhByAiQQJ0QbAZaigCACACQQAgAyAiaiIDa3ZxIQ0CQAJ/AkACQCADQSBLBEBBsBohBAwBCyAEIBhPBEAgBiADQQdxIgk2AqwBIAQgA0EDdmsMAwsgBCALRw0BCyADIQkMAgsgBiADIAQgC2sgA0EDdiICIAQgAmsgC0kbIgJBA3RrIgk2AqwBIAQgAmsLIgQoAAAhAgsgByAtaiEfIA0gLGohFiAGIAkgIWoiBzYCrAEgIUECdEGwGWooAgAgAkEAIAdrdnEgK2ohEwJ/AkACQCAHQSBLBEBBsBohBAwBCyAEIBhPBEAgBiAHQQdxIgM2AqwBIAQgB0EDdmsMAwsgBCALRw0BCyAHIQMMAgsgBiAHIAQgC2sgB0EDdiICIAQgAmsgC0kbIgJBA3RrIgM2AqwBIAQgAmsLIgQoAAAhAgsgBkHgAWogEEEMbGoiByAPNgIIIAcgCjYCBCAHIAU2AgAgEEEBaiEQIAUgHWogCmohHSARIQcMAQsACwALAn8CQAJAAkAgBA4DAQIAAgsgBiAAKAL46gEiCDYCzAJBACEEIAEgAkEAIAJBAEobaiENIAAoAoDsASERAn8CQCAMRQRAIAEhBQwBCyAAKAK46QEhDyAAKAK06QEhECAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiESA0AgBEEDRkUEQCASIARBAnQiAmogAiAVaigCADYCACAEQQFqIQQMAQsLIAZB4AFqIgIgBSADEAhBiH9LDQcgBkH0AWogAiAAKAIAEC4gBkH8AWogAiAAKAIIEC4gBkGEAmogAiAAKAIEEC4gG0UhHCABIQUCQANAIAxFDQEgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiEWIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRggBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhAgJAIAgtAAIiBEECTwRAAkAgHCAEQRlJckUEQCAGKALgASITIAYoAuQBIgh0QQUgBGt2QQV0IAdqIQsCQCAEIAhqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgBEEHcSIINgLkASAGIAcgBEEDdmsiBDYC6AEgBiAEKAAAIhM2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAAiEzYC4AELIAYgBEEFaiIKNgLkASALIBMgBHRBG3ZqIQsMAQsgBiAGKALkASIIIARqIgo2AuQBIAYoAuABIAh0QQAgBGt2IAdqIQsgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAKQQdxIgQ2AuQBIAYgCCAKQQN2ayIINgLoASAGIAgoAAA2AuABIAQhCgwBCyAIIAYoAuwBIgRGDQAgBiAKIAggBGsgCkEDdiIHIAggB2sgBEkbIgRBA3RrIgo2AuQBIAYgCCAEayIENgLoASAGIAQoAAA2AuABCyAGKQKMAiEuIAYgCzYCjAIgBiAuNwKQAgwBCyADRSEIIARFBEAgEiADQQBHQQJ0aigCACEEIAYgEiAIQQJ0aigCACILNgKMAiAGIAQ2ApACIAYoAuQBIQoMAQsgBiAGKALkASIEQQFqIgo2AuQBAkACQCAHIAhqIAYoAuABIAR0QR92aiIEQQNGBEAgBigCjAJBAWsiBEF/IAQbIQsMAQsgEiAEQQJ0aigCACIIQX8gCBshCyAEQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAs2AowCCyAJIBZqIQgCQCAWRQRAIAohBAwBCyAGIAogFmoiBDYC5AEgBigC4AEgCnRBACAWa3YgAmohAgsCQCAIQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAEQQdxIgg2AuQBIAYgByAEQQN2ayIENgLoASAGIAQoAAA2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgc2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAchCAwBCyAEIAYoAuwBIgdGDQAgBiAEIAQgB2sgCEEDdiIJIAQgCWsgB0kbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgdBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgB0EAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgc2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiIHIAQgB2sgCUkbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAAiBzYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAdBACAIa3ZxIBhqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABDAELIAQgBigC7AEiB0YNACAGIAggBCAHayAIQQN2IgggBCAIayAHSRsiCEEDdGs2AuQBIAYgBCAIayIENgLoASAGIAQoAAA2AuABCyAGKALMAiIEIANqIgkgACgCgOwBIgdNBEAgCUEgayEHIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIAkgEUsNACAFIAIgA2oiCGogB0sNACAIQSBqIA0gBWtNDQELIAZBQGsgBigCsAE2AgAgBiAGKQOoATcDOCAFIA0gByAGQThqIAZBzAJqIBEgDiAQIA8QMSEIDAELIAMgBWohByAEKQAAIS4gBSAEKQAINwAIIAUgLjcAAAJAIANBEUkNACAEKQAQIS4gBSAEKQAYNwAYIAUgLjcAECADQRBrQRFIDQAgBEEQaiEEIAVBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgC2shBCAGIAk2AswCIAcgDmsgC0kEQCALIAcgEGtLDQwgDyAPIAQgDmsiA2oiBCACak8EQCACRQ0CIAcgBCAC/AoAAAwCC0EAIANrIgkEQCAHIAQgCfwKAAALIAYgAiADaiICNgKsASAHIANrIQcgDiEECyALQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgAkERSA0BIAIgB2ohAiAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALDAELAkAgC0EHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgC0ECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgAkEJSQ0AIAIgB2ohCSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgCUkNAAwCCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIAJBGUgNACAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAlJDQALCyAIQYh/Sw0MIAxBAWshDCAFIAhqIQUMAQsLIAxBAEwNCCAEIAdHBEBBun8hCCAHIARrIgcgDSAFa0sNCyAFIAQgBxAvIAUgB2ohBSADIAdrIQMLIAYgAEGI7AFqIgQ2AswCIABBADYChOwBIABBiOwFaiERIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIANBgIAESg0AIAUgAiADaiIIaiANQSBrSw0AIAhBIGogDSAFa00NAQsgBiAGKAKwATYCMCAGIAYpA6gBNwMoIAUgDSAGQShqIAZBzAJqIBEgDiAQIA8QMCEIDAELIAMgBGohCSADIAVqIQcgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgACkAmOwBIS4gBSAAQaDsAWopAAA3ABggBSAuNwAQIANBEGtBEUgNACAAQZjsAWohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAdJDQALCyAHIAtrIQQgBiAJNgLMAiAHIA5rIAtJBEAgCyAHIBBrSw0KIA8gDyAEIA5rIgNqIgQgAmpPBEAgAkUNAiAHIAQgAvwKAAAMAgtBACADayIJBEAgByAEIAn8CgAACyAGIAIgA2oiAjYCrAEgByADayEHIA4hBAsgC0EQTwRAIAQpAAAhLiAHIAQpAAg3AAggByAuNwAAIAJBEUgNASACIAdqIQIgB0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyACSQ0ACwwBCwJAIAtBB00EQCAHIAQtAAA6AAAgByAELQABOgABIAcgBC0AAjoAAiAHIAQtAAM6AAMgByAEIAtBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAHIAQpAAA3AAALIAJBCUkNACACIAdqIQkgB0EIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAlJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACACQRlIDQAgB0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAJSQ0ACwsgCEGIf0sNCiAFIAhqIQUgDEEBayIKRQ0AIA1BIGshHCAbRSEYA0AgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiETIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRsgBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhDAJAIAgtAAIiAkECTwRAAkAgGCACQRlJckUEQCAGKALgASIWIAYoAuQBIgR0QQUgAmt2QQV0IAdqIQcCQCACIARqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIIIAYoAvABTwRAIAYgBEEHcSICNgLkASAGIAggBEEDdmsiBDYC6AEgBiAEKAAAIhY2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAAiFjYC4AELIAYgBEEFaiILNgLkASAHIBYgBHRBG3ZqIQcMAQsgBiAGKALkASIEIAJqIgs2AuQBIAYoAuABIAR0QQAgAmt2IAdqIQcgC0EhTwRAIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiALQQdxIgI2AuQBIAYgBCALQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCwwBCyAEIAYoAuwBIgJGDQAgBiALIAQgAmsgC0EDdiIIIAQgCGsgAkkbIgJBA3RrIgs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGKQKMAiEuIAYgBzYCjAIgBiAuNwKQAgwBCyADRSEEIAJFBEAgEiADQQBHQQJ0aigCACECIAYgEiAEQQJ0aigCACIHNgKMAiAGIAI2ApACIAYoAuQBIQsMAQsgBiAGKALkASICQQFqIgs2AuQBAkACQCAEIAdqIAYoAuABIAJ0QR92aiICQQNGBEAgBigCjAJBAWsiAkF/IAIbIQcMAQsgEiACQQJ0aigCACIEQX8gBBshByACQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAc2AowCCyAJIBNqIQICQCATRQRAIAshBAwBCyAGIAsgE2oiBDYC5AEgBigC4AEgC3RBACATa3YgDGohDAsCQCACQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAEQQdxIgI2AuQBIAYgCCAEQQN2ayIENgLoASAGIAQoAAA2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgI2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCAwBCyAEIAYoAuwBIgJGDQAgBiAEIAQgAmsgCEEDdiIJIAQgCWsgAkkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIApBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgJBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgAkEAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgI2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiICIAQgAmsgCUkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAAiAjYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAJBACAIa3ZxIBtqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayICNgLoASAGIAIoAAA2AuABDAELIAQgBigC7AEiAkYNACAGIAggBCACayAIQQN2IgggBCAIayACSRsiAkEDdGs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGIAM2AqgBIAYgDDYCrAEgBiAHNgKwAQJAAkACQCAGKALMAiIEIANqIgkgEUsNACAFIAMgDGoiCGogHEsNACAIQSBqIA0gBWtNDQELIAYgBigCsAE2AiAgBiAGKQOoATcDGCAFIA0gBkEYaiAGQcwCaiARIA4gECAPEDAhCAwBCyADIAVqIQIgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgBCkAECEuIAUgBCkAGDcAGCAFIC43ABAgA0EQa0ERSA0AIARBEGohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALCyACIAdrIQQgBiAJNgLMAiACIA5rIAdJBEAgByACIBBrSw0LIA8gDyAEIA5rIgNqIgQgDGpPBEAgDEUNAiACIAQgDPwKAAAMAgtBACADayIJBEAgAiAEIAn8CgAACyAGIAMgDGoiDDYCrAEgDiEEIAIgA2shAgsgB0EQTwRAIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAIAxBEUgNASACIAxqIQcgAkEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwwBCwJAIAdBB00EQCACIAQtAAA6AAAgAiAELQABOgABIAIgBC0AAjoAAiACIAQtAAM6AAMgAiAEIAdBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyACIAQpAAA3AAALIAxBCUkNACACIAxqIQcgAkEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAdJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAMQRlIDQAgAkEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwsgCEGIf0sNCyAFIAhqIQUgCkEBayIKDQALCyAGKALoASAGKALsAUcNB0FsIQggBigC5AFBIEcNCUEAIQQDQCAEQQNGRQRAIBUgBEECdCICaiACIBJqKAIANgIAIARBAWohBAwBCwsgBigCzAIiCCAAKAKE7AFBAkcNARoLIBEgCGsiAiANIAVrSw0FQQAhAyAFBEAgAgRAIAUgCCAC/AoAAAsgAiAFaiEDCyAAQQA2AoTsASAAQYjsBWohESADIQUgAEGI7AFqCyEIIBEgCGsiACANIAVrSw0EIAUEfyAABEAgBSAIIAD8CgAACyAAIAVqBUEACyABayEIDAcLIAEgAkEAIAJBAEobagwBCyAAKAL86wELIQkgBiAAKAL46gEiBDYCzAIgBCAAKAKI6wFqIQ8CQCAMRQRAIAEhAgwBCyAAKAK46QEhEiAAKAK06QEhFiAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiENQQAhBANAIARBA0ZFBEAgDSAEQQJ0IgJqIAIgFWooAgA2AgAgBEEBaiEEDAELC0FsIQggBkHgAWoiAiAFIAMQCEGIf0sNBSAGQfQBaiACIAAoAgAQLiAGQfwBaiACIAAoAggQLiAGQYQCaiACIAAoAgQQLiAJQSBrIRwgG0UhGCABIQIDQCAMBEAgBigC+AEgBigC9AFBA3RqIgAtAAIhCyAGKAKIAiAGKAKEAkEDdGoiAy0AAiERIAYoAoACIAYoAvwBQQN0aiIFLQADIRQgAy0AAyEXIAAtAAMhGSAFLwEAIRsgAy8BACEdIAAvAQAhGiAFKAIEIQcgACgCBCEEIAMoAgQhAwJAIAUtAAIiAEECTwRAAkAgGCAAQRlJckUEQCAGKALgASITIAYoAuQBIgV0QQUgAGt2QQV0IAdqIRACQCAAIAVqQQVrIgBBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgAEEHcSIFNgLkASAGIAcgAEEDdmsiADYC6AEgBiAAKAAAIhM2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAAiEzYC4AELIAYgAEEFaiIKNgLkASAQIBMgAHRBG3ZqIRAMAQsgBiAGKALkASIFIABqIgo2AuQBIAYoAuABIAV0QQAgAGt2IAdqIRAgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgUgBigC8AFPBEAgBiAKQQdxIgA2AuQBIAYgBSAKQQN2ayIFNgLoASAGIAUoAAA2AuABIAAhCgwBCyAFIAYoAuwBIgBGDQAgBiAKIAUgAGsgCkEDdiIHIAUgB2sgAEkbIgBBA3RrIgo2AuQBIAYgBSAAayIANgLoASAGIAAoAAA2AuABCyAGKQKMAiEuIAYgEDYCjAIgBiAuNwKQAgwBCyAERSEFIABFBEAgDSAEQQBHQQJ0aigCACEAIAYgDSAFQQJ0aigCACIQNgKMAiAGIAA2ApACIAYoAuQBIQoMAQsgBiAGKALkASIAQQFqIgo2AuQBAkACQCAFIAdqIAYoAuABIAB0QR92aiIAQQNGBEAgBigCjAJBAWsiAEF/IAAbIRAMAQsgDSAAQQJ0aigCACIFQX8gBRshECAAQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIBA2AowCCyALIBFqIQUCQCARRQRAIAohAAwBCyAGIAogEWoiADYC5AEgBigC4AEgCnRBACARa3YgA2ohAwsCQCAFQRRJDQAgAEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAAQQdxIgU2AuQBIAYgByAAQQN2ayIANgLoASAGIAAoAAA2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABCwJAIAtFBEAgACEFDAELIAYgACALaiIFNgLkASAGKALgASAAdEEAIAtrdiAEaiEECwJAIAVBIU8EQEGwGiEAIAZBsBo2AugBDAELIAYoAugBIgAgBigC8AFPBEAgBiAFQQdxIgc2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgtBACAFIBlqIgVrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgC0EAIAUgF2oiBWt2cSAdajYChAICQCAFQSFPBEBBsBohACAGQbAaNgLoAQwBCyAGKALwASAATQRAIAYgBUEHcSIHNgLkASAGIAAgBUEDdmsiADYC6AEgBiAAKAAAIgs2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAAiCzYC4AELIAYgBSAUaiIFNgLkASAGIBRBAnRBsBlqKAIAIAtBACAFa3ZxIBtqNgL8ASAFQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgAE0EQCAGIAVBB3E2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABDAELIAAgBigC7AEiB0YNACAGIAUgACAHayAFQQN2IgUgACAFayAHSRsiBUEDdGs2AuQBIAYgACAFayIANgLoASAGIAAoAAA2AuABCyAGIAQ2AqgBIAYgAzYCrAEgBiAQNgKwAQJAAkACQCAGKALMAiIAIARqIgcgD0sNACACIAMgBGoiC2ogHEsNACALQSBqIAkgAmtNDQELIAYgBigCsAE2AhAgBiAGKQOoATcDCCACIAkgBkEIaiAGQcwCaiAPIA4gFiASEDAhCwwBCyACIARqIQUgACkAACEuIAIgACkACDcACCACIC43AAACQCAEQRFJDQAgACkAECEuIAIgACkAGDcAGCACIC43ABAgBEEQa0ERSA0AIABBEGohACACQSBqIQQDQCAAKQAQIS4gBCAAKQAYNwAIIAQgLjcAACAAKQAgIS4gBCAAKQAoNwAYIAQgLjcAECAAQSBqIQAgBEEgaiIEIAVJDQALCyAFIBBrIQAgBiAHNgLMAiAFIA5rIBBJBEAgECAFIBZrSw0JIBIgEiAAIA5rIgBqIgQgA2pPBEAgA0UNAiAFIAQgA/wKAAAMAgtBACAAayIHBEAgBSAEIAf8CgAACyAGIAAgA2oiAzYCrAEgBSAAayEFIA4hAAsgEEEQTwRAIAApAAAhLiAFIAApAAg3AAggBSAuNwAAIANBEUgNASADIAVqIQMgBUEQaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCADSQ0ACwwBCwJAIBBBB00EQCAFIAAtAAA6AAAgBSAALQABOgABIAUgAC0AAjoAAiAFIAAtAAM6AAMgBSAAIBBBAnQiBEHgGmooAgBqIgAoAAA2AAQgACAEQYAbaigCAGshAAwBCyAFIAApAAA3AAALIANBCUkNACADIAVqIQcgBUEIaiIEIABBCGoiAGtBD0wEQANAIAQgACkAADcAACAAQQhqIQAgBEEIaiIEIAdJDQAMAgsACyAAKQAAIS4gBCAAKQAINwAIIAQgLjcAACADQRlIDQAgBUEYaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCAHSQ0ACwsgC0GIf0sEQCALIQgMCAUgDEEBayEMIAIgC2ohAgwCCwALCyAGKALoASAGKALsAUcNBSAGKALkAUEgRw0FQQAhAANAIABBA0ZFBEAgFSAAQQJ0IgNqIAMgDWooAgA2AgAgAEEBaiEADAELCyAGKALMAiEEC0G6fyEIIA8gBGsiACAJIAJrSw0EIAIEfyAABEAgAiAEIAD8CgAACyAAIAJqBUEACyABayEIDAQLIARBAkYEQCASIAhrIgMgFSACa0sNASACBH8gAwRAIAIgCCAD/AoAAAsgAiADagVBAAshAiAAQYjsBWohEiAAQYjsAWohCAsgEiAIayIAIBUgAmtLDQAgAgR/IAAEQCACIAggAPwKAAALIAAgAmoFQQALIAFrIQgMAwtBun8hCAwCC0FsIQgMAQtBuH8hCAsgBkHQAmokACAIC7sEAgJ/BH4CQCABRQ0AIAAgACkDACACrXw3AwAgACgCSCIDIAJqQR9NBEAgAgRAIAAgA2pBKGogASAC/AoAAAsgACAAKAJIIAJqNgJIDwsgASACaiECIAMEQEEgIANrIgQEQCAAQShqIANqIAEgBPwKAAALIAAoAkghAyAAQQA2AkggACAAKQMIIAApAChCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AwggACAAKQMQIAApADBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxAgACAAKQMYIAApADhCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxggACAAKQMgIAApAEBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AyAgASADa0EgaiEBCyACIAFBIGpPBEAgAkEgayEDIAApAyAhBSAAKQMYIQYgACkDECEHIAApAwghCANAIAAgASkAAELP1tO+0ser2UJ+IAh8Qh+JQoeVr6+Ytt6bnn9+Igg3AwggACABKQAIQs/W077Sx6vZQn4gB3xCH4lCh5Wvr5i23puef34iBzcDECAAIAEpABBCz9bTvtLHq9lCfiAGfEIfiUKHla+vmLbem55/fiIGNwMYIAAgASkAGELP1tO+0ser2UJ+IAV8Qh+JQoeVr6+Ytt6bnn9+IgU3AyAgAUEgaiIBIANNDQALCyABIAJPDQAgAiABayICBEAgAEEoaiABIAL8CgAACyAAIAI2AkgLC7YCAQV+An4gACkDACICQiBaBEAgACkDECIBQgeJIAApAwgiA0IBiXwgACkDGCIEQgyJfCAAKQMgIgVCEol8IANCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0gAULP1tO+0ser2UJ+Qh+JQoeVr6+Ytt6bnn9+hUKHla+vmLbem55/fkKdo7Xqg7GNivoAfSAEQs/W077Sx6vZQn5CH4lCh5Wvr5i23puef36FQoeVr6+Ytt6bnn9+Qp2jteqDsY2K+gB9IAVCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0MAQsgACkDGELFz9my8eW66id8CyEBIAEgAnwgAEEoaiACpxAyC74BAQd/IwBBEGsiAyQAAkAgACgCnOsBRQ0AIAAoAqzrASIBKAIEIQIgAyAAKALc6QEiBDYCDCACQQFrIgVCyc/ZsvHluuonIANBDGpBBBAyp3EhAiABKAIAIQYDQCAEIAYgAkECdGooAgAiAQR/IAEoAqjVAQVBAAsiB0cEQCACIAVxQQFqIQIgBw0BCwsgAUUNACAAEBogAEF/NgKo6wEgACABNgKc6wEgACAAKALc6QE2AqDrAQsgA0EQaiQAC7IBAQF/IAACfyAEIAIgACgClOsBBH8gACgC0OkBBUGAgAgLIgcgA2pBQGtNckUEQCAAIAEgB2pBIGoiATYC/OsBIAEgA2ohA0EBDAELIANBgIAETQRAIAAgAEGI7AFqIgE2AvzrASABIANqIQNBAAwBCyAAIAEgBWoiASADayICQeD/A2oiBCACIAYbNgL86wEgAyAEakGAgARrIAEgBhshA0ECCzYChOwBIAAgAzYCgOwBC68CAQF/IwBBgAFrIg4kACAOIAM2AnwCQAJAAkACQAJAAkAgAkEBaw4DAAMCAQsgBkUEQEG4fyEKDAULIAMgBS0AACICSQ0DIAIgCGotAAAhAyAHIAJBAnRqKAIAIQIgAEEAOgALIABCADcCACAAIAI2AgwgACADOgAKIABBADsBCCABIAA2AgBBASEKDAQLIAEgCTYCAEEAIQoMAwsgCkUNAUEAIQogC0UgDEEZSXINAkEIIAR0QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var bI="display-p3",TI="display-p3-linear";var zR={...me.spaces[Ie],outputColorSpaceConfig:{drawingBufferColorSpace:Ie,toneMappingMode:"extended"}};var xB=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),CB=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),hf=new WeakMap,uf=0,ff,Xi=class i extends zi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new wA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new zs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new zs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(CB),s=e.loadAsync(xB)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),A})}),uf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),uf++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new zs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(hf.has(t))return hf.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:l,type:A,dfdFlags:c}}=t;if(n==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new qr(r,l,A);else{let u=r[0].mipmaps;h=e.layerCount>1?new ca(u,o,a,e.layerCount,l,A):new As(u,o,a,l,A)}return h.minFilter=r[0].mipmaps.length===1?ue:Ne,h.magFilter=ue,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=C1(e),h.premultiplyAlpha=!!(c&1),h}async _createTexture(t,e={}){let n=BI(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return EB(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(l=>this._createTextureFrom(l.data,n));return hf.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),uf--}};Xi.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Xi.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Xi.EngineFormat={RGBAFormat:en,RGBA_ASTC_4x4_Format:Wi,RGB_BPTC_UNSIGNED_Format:lo,RGBA_BPTC_Format:xs,RGBA_ETC2_EAC_Format:$s,RGBA_PVRTC_4BPPV1_Format:ms,RGBA_S3TC_DXT5_Format:Yi,RGB_ETC1_Format:ro,RGB_ETC2_Format:js,RGB_PVRTC_4BPPV1_Format:so,RGBA_S3TC_DXT1_Format:Ki};Xi.EngineType={UnsignedByteType:ee,HalfFloatType:tn,FloatType:Je};Xi.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":i=g.config,a(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:m,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:p,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}},m)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function a(d){t=new Promise(g=>{e={wasmBinary:d,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new e.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let x=g.getWidth(),y=g.getHeight(),C=g.getLayers()||1,_=g.getLevels(),E=g.getFaces(),I=g.getHasAlpha(),M=g.getDFDFlags(),{transcoderFormat:B,engineFormat:v,engineType:w}=h(m,x,y,I);if(!x||!y||!_)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let T=[],b=[];for(let Q=0;Q<E;Q++){let N=[];for(let U=0;U<_;U++){let D=[],O,G;for(let q=0;q<C;q++){let Z=g.getImageLevelInfo(U,q,Q);Q===0&&U===0&&q===0&&(Z.origWidth%4!==0||Z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(O=Z.origWidth,G=Z.origHeight):(O=Z.width,G=Z.height);let ct=new Uint8Array(g.getImageTranscodedSizeInBytes(U,q,0,B)),H=g.transcodeImage(ct,U,q,Q,B,0,-1,-1);if(w===s.HalfFloatType&&(ct=new Uint16Array(ct.buffer,ct.byteOffset,ct.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");D.push(ct)}let z=f(D);N.push({data:z,width:O,height:G}),b.push(z.buffer)}T.push({mipmaps:N,width:x,height:y,format:v,type:w})}return p(),{faces:T,buffers:b,width:x,height:y,hasAlpha:I,dfdFlags:M,format:v,type:w}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:A.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,g)=>d.priorityETC1S-g.priorityETC1S),[o.UASTC]:A.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,g)=>d.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:A.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,g)=>d.priorityHDR-g.priorityHDR)};function h(d,g,p,m){let x=c[d];for(let y=0;y<x.length;y++){let C=x[y];if(C.if&&!i[C.if]||!C.basisFormat.includes(d)||m&&C.transcoderFormat.length<2||C.needsPowerOfTwo&&!(u(g)&&u(p)))continue;let _=C.transcoderFormat[m?1:0],E=C.engineFormat[m?1:0],I=C.engineType[0];return{transcoderFormat:_,engineFormat:E,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(d){return d<=2?!0:(d&d-1)===0&&d!==0}function f(d){if(d.length===1)return d[0];let g=0;for(let x=0;x<d.length;x++){let y=d[x];g+=y.byteLength}let p=new Uint8Array(g),m=0;for(let x=0;x<d.length;x++){let y=d[x];p.set(y,m),m+=y.byteLength}return p}};var yB=new Set([en,Xs,cn,Ve]),_B=new Set([91]),df={109:en,103:cn,100:Ve,97:en,83:cn,76:Ve,91:en,43:en,37:en,22:cn,16:cn,15:Ve,9:Ve,123:Xs,122:Xs,152:$s,148:js,153:oo,154:ao,155:tr,156:co,1000066e3:Wi,158:Wi,157:Wi,1000066004:Is,166:Is,165:Is,134:Ki,133:Ki,132:gs,131:gs,138:Yi,137:Yi,140:ho,139:Ao,142:uo,141:er,146:xs,145:xs,1000054005:ms,1000054001:ms,1000054004:Zs,1000054e3:Zs},ur={109:Je,103:Je,100:Je,97:tn,83:tn,76:tn,91:Vi,43:ee,37:ee,22:ee,16:ee,15:ee,9:ee,123:no,122:io,152:ee,148:ee,153:ee,154:ee,155:ee,156:ee,1000066e3:tn,158:ee,157:ee,1000066004:tn,166:ee,165:ee,134:ee,133:ee,132:ee,131:ee,138:ee,137:ee,140:ee,139:ee,142:ee,141:ee,146:ee,145:ee,1000054005:ee,1000054001:ee,1000054004:ee,1000054e3:ee};async function EB(i){let{vkFormat:t}=i;if(df[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);ur[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(ff||(ff=new Promise((o,a)=>{let l=new wI;l.init().then(()=>o(l),a)})),e=await ff);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),l=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,c=i.levels[o],h;if(i.supercompressionScheme===0)h=c.levelData;else if(i.supercompressionScheme===2)h=e.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;ur[t]===Je?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):ur[t]===tn||ur[t]===Vi?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):ur[t]===no||ur[t]===io?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,n.push({data:u,width:a,height:l,depth:A})}let s=i.levelCount===0||n.length>1,r;if(yB.has(df[t]))r=i.pixelDepth===0?new Qe(n[0].data,i.pixelWidth,i.pixelHeight):new zr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?eo:Te,r.magFilter=Te,r.generateMipmaps=i.levelCount===0,r.normalized=_B.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let A of n){let c=A.data.length/6;l.push({data:A.data.subarray(a*c,(a+1)*c),width:A.width,height:A.height})}o.push({mipmaps:l,width:i.pixelWidth,height:i.pixelHeight})}r=new qr(o)}else r=new As(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Ne:ue,r.magFilter=ue}return r.type=ur[t],r.format=df[t],r.colorSpace=C1(i),r.needsUpdate=!0,r}function C1(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Ie:Us:t.colorPrimaries===10?t.transferFunction===2?bI:TI:t.colorPrimaries===0?Hn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Hn)}import{bib as MB}from"./teams.js";var Wa=16,mf=11,Fo=128,qa=88;function vB(){let i=document.createElement("canvas");i.width=Fo,i.height=qa;let t=i.getContext("2d");t.fillStyle="#faf8ee",t.fillRect(0,0,Fo,qa),t.fillStyle="#cd301b",t.fillRect(0,0,Fo,13),t.textAlign="center",t.fillStyle="white",t.font="900 10px Arial",t.fillText("PYR\xC9N\xC9ES",64,11);for(let n of[7,121])for(let s of[6,81])t.fillStyle="#333746",t.beginPath(),t.arc(n,s,3,0,2*Math.PI),t.fill(),t.fillStyle="#ffffff",t.fillRect(n-1.5,s-1.5,3,1.5);let e=t.createLinearGradient(0,0,65,32);return e.addColorStop(0,"#20202938"),e.addColorStop(.39,"#00000000"),e.addColorStop(.47,"#21243a22"),e.addColorStop(.6,"#00000000"),t.fillStyle=e,t.fillRect(0,0,Fo,qa),i}function BB(){let i=document.createElement("canvas");i.width=Wa*Fo,i.height=mf*qa;let t=i.getContext("2d");t.fillStyle=t.createPattern(vB(),"repeat"),t.fillRect(0,0,i.width,i.height),t.fillStyle="#101421",t.textAlign="center",t.font="900 72px Arial";for(let e=0;e<Wa*mf;e++){let n=e%Wa*Fo,s=Math.floor(e/Wa)*qa;t.fillText(String(MB(e)),n+64,s+78,114)}return i}function y1(i,t,e,n,s){let r=[-1,1].map(o=>{let a=new fn(1,1,e?5:8,e?3:6),l=a.attributes.position;for(let A=0;A<l.count;A++){let c=.101+l.getY(A)*.095+o*l.getX(A)*.008,h=o*.475+l.getX(A)*.81,u=n.findIndex(([y])=>y>=c),f=n[u-1],d=n[u],g=(c-f[0])/(d[0]-f[0]),p=f[1]+g*(d[1]-f[1]),m=f[2]+g*(d[2]-f[2]),x=.0045*Math.cos(l.getX(A)*Math.PI)*(.6+.4*Math.sin(12*l.getX(A)+5*l.getY(A)));l.setXYZ(A,(p+.006+x)*Math.sin(h),c,(m+.007+x)*Math.cos(h)+.027*Math.sin(c*6))}return a.computeVertexNormals(),a});i.number=Bs(r),t.number=s(i.number,new we,BB(),Wa,mf)}import{teams as Ss}from"./teams.js";var Qt={};function Ja(i,t,e,n=0,s=1){let r=new fn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Qt[t]=e}function Xa(i,t,e,n,s){return i.setAttribute("tile",new In(new Float32Array(160),1)),t.map=new un(e),t.map.colorSpace=Ie,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function _1(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Xa(i.sleeve,new we,X0(Ss),4,6);t&&(s.map.anisotropy=1),Qt.sleeve=s}function SB(i,t){let e=J0(),n=$0(e),s=t?24:40,r=[],o=[],a=[],l=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];l.forEach(([u,f,d],g)=>{for(let p=0;p<=s;p++){let m=(p/s-.5)*Math.PI*2,x=r.length/3,y=Math.max(0,Math.cos(m)),C=Math.abs(m)<1.32?Math.cos(m*Math.PI/.88)**2:0,_=g===5?1:g===4?.36:0,E=C*(g===5||g===6?.006:g===4?.002:0),I=C*(.007*_+.0025*Math.max(0,1-Math.abs(u-.098)/.065)),M=.002*Math.cos(m*7.14)*Math.max(0,1-u/.18),B=-.012*Math.exp(-m*m*7)*Math.exp(-((u-.39)**2)*90),v=.004*Math.sin(53*u+Math.abs(m)*5)*Math.sin(u*6);r.push(Math.sin(m)*(f+I),u-E,(d+I)*Math.cos(m)+.027*Math.sin(u*6)+y*(M+B+v)),a.push(p/s,u/.52),g&&p&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),i.jersey=new Ft,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new xt(r,3)),i.jersey.setAttribute("uv",new xt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let c=A.getContext("2d"),h=u=>"#"+u.toString(16).padStart(6,"0");Ss.forEach(([u,f,d],g)=>{c.save(),c.translate(g%4*512,Math.floor(g/4)*256),c.beginPath(),c.rect(0,0,512,256),c.clip(),c.fillStyle=h(f),c.fillRect(0,0,512,256),c.fillStyle=h(d),c.fillRect(0,0,512,11),c.save();for(let y of[-1,1])c.save(),c.translate(256,0),c.scale(y,1),c.beginPath(),c.moveTo(107,256),c.bezierCurveTo(81,173,155,95,37,0),c.lineTo(169,0),c.lineTo(214,256),c.closePath(),c.fill(),c.lineWidth=2,c.strokeStyle="rgba(250,252,255,.65)",c.stroke(),c.restore();if(g%4===1)for(let y=0;y<5;y++)c.beginPath(),c.moveTo(123+y*17,0),c.lineTo(218+y*9,74),c.lineTo(132+y*17,0),c.fill();else if(g%4===2)c.fillRect(0,24,512,26),c.fillRect(0,54,512,5);else if(g%4===3){c.globalAlpha=.17;for(let y=14;y<236;y+=17)for(let C=151;C<386;C+=15)c.beginPath(),c.arc(C+Math.sin(y)*5,y,2+y*.008,0,2*Math.PI),c.fill()}c.restore(),c.fillRect(0,236,512,20),c.save(),g%4===1&&c.transform(1,-.17,0,1,0,46),g%4===2&&c.transform(1,.12,0,1,0,-30),c.fillRect(0,148,512,9+g%3*6),c.fillRect(0,141,512,3),g%4===3&&(c.fillRect(0,8,512,51),c.fillRect(0,60,512,2)),c.restore();let p=c.createLinearGradient(161,0,351,0);p.addColorStop(0,"rgba(0,0,18,.28)"),p.addColorStop(.5,"rgba(3,3,3,0)"),p.addColorStop(1,"rgba(0,0,18,.28)"),c.fillStyle=p,c.fillRect(0,0,512,256);let m=y=>(y>>16)*.3+(y>>8&255)*.59+(y&255)*.11>143?"#111423":"#fffdf7";c.fillStyle=m(f),c.textAlign="center",c.font="italic 900 38px Arial",c.save(),c.translate(256,112),c.scale(153/c.measureText(u).width,1),c.fillText(u,0,0),c.restore(),c.font="bold 10px Arial",c.fillText("R A C I N G",256,125);for(let y of[6,506])c.save(),c.translate(y,0),c.font="italic 900 29px Arial",c.fillText(u,0,107,124),c.font="bold 10px Arial",c.fillText("C Y C L I S M E",0,121,80),c.fillRect(-58,70,25,4),c.fillRect(33,70,25,4),c.fillStyle="rgba(9,15,30,.43)",c.fillRect(-1.5,11,3,226),c.fillStyle="rgba(255,255,255,.36)",c.fillRect(1.5,11,1.5,226),c.fillRect(-3,22,6,11),c.restore();tg(c,g,c.fillStyle,h(d),m(d));let x=c.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),c.fillStyle=x,c.fillRect(147,163,218,78),c.fillStyle="rgba(0,0,0,.16)",c.fillRect(150,168,212,3);for(let y of[221,291])c.fillRect(y,168,2,70);c.fillStyle="rgba(255,255,255,.2)",c.fillRect(150,171,212,2),c.drawImage(n,0,0),c.restore()}),Qt.jersey=Xa(i.jersey,new Jr({roughness:.8,side:oe}),A,4,6),t||(Qt.jersey.normalMap=e,Qt.jersey.normalScale.set(.85,.85)),y1(i,Qt,t,l,Xa)}async function E1(i,t,e,n){let s=new Xi().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async m=>{try{return await s.loadAsync(m+".ktx2")}catch(x){return console.warn(x),new Hs().loadAsync(m+(m==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),Sg()]);SB(t,n),wB(t),bB(t);let[a,l,A,c,h,u,f,d]=await o;s.dispose();for(let m of[a,l,A,c,h,u,f,d])m&&(m.isCompressedTexture&&(m.repeat.y=-1,m.offset.y=1),m.colorSpace=Ie,m.anisotropy=4);u.wrapS=u.wrapT=ze,e.map=u,Qt.meadow=wm(f,n);let g=new je({map:a,alphaTest:.33,side:oe,vertexColors:!0});if(l){l.anisotropy=n?1:4;let m=W0(l,n);for(let x=0;x<4;x++)t["crown"+x]=Y0(x,n),Qt["crown"+x]=m}let p=S0;for(let m=0;m<4;m++)Ja(t,"leaf"+m,g,p[m]+.009,p[m+1]-.009),t["leaf"+m].setAttribute("color",new xt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));Ja(t,"fans",new je({map:A,alphaTest:.35,side:oe})),Qt.supporters=Qt.fans.clone(),Qt.supporters.map=c,Qt.railfans=d&&Qt.fans.clone(),d&&(Qt.railfans.map=d),Qt.wall=new we({map:h,side:oe,vertexColors:!0}),Qt.slate=hm(),Qt.paving=dm(u)}function wB(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new un(t);n.colorSpace=Ie,n.anisotropy=4,Ja(i,"banner",new we({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,l,A])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=l,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let c=r.createLinearGradient(0,0,0,256);for(let[h,u]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])c.addColorStop(h,"rgba(10,13,27,"+u+")");r.fillStyle=c,r.fillRect(0,0,1024,256);for(let h of[17,256,512,768,1007])for(let u of[18,238]){r.save(),r.translate(h,u),r.scale(1,u===18?1:-1);for(let f of[-1,1]){let d=f*68,g=r.createLinearGradient(0,0,d,78);g.addColorStop(0,"#11152945"),g.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(d*.15,39,d,78),r.quadraticCurveTo(d*.32,33,0,0),r.fillStyle=g,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[f,d]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,f,0,2*Math.PI),r.fillStyle=d,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new un(s);o.colorSpace=Ie,o.anisotropy=4,Qt.sponsor=new we({map:o,side:oe,vertexColors:!0}),Qt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function bB(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,l=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,l),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,l*.66,a,l*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,l-14);let c=new un(r);c.colorSpace=Ie,c.anisotropy=4,Ja(i,t,new je({map:c}))}}function M1(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let l=new un(o);return l.colorSpace=Ie,l.anisotropy=4,Ja(i,r,new je({map:l})),r}import{at as Za,roadXZ as v1,courseMetres as PB,finishStage as OB,roundabout as If,roadSlope as Q1,rollBend as F1,direction as $i,angle as QA,clamp as li,places as B1,verge as ai,section as xf,shoulder as nc}from"./race.js";var Rn=L,Uo=Math.PI,Sn=1382439,Le=16119278,GB=16764672,S1=Ss.map(i=>i[1]),Wt=new hn,Zi=new Rn,Lo=new Rn,ji=new ve,Cf=new ve,L1=new An,w1=new re,No=new re,ja=new vt,kB=new Rn(0,1,0),Ce=new Rn,b1=new Float64Array(4);function FA(i,t=0,e=0,n=0){if(i>65e3)return d0(Wt,i-65e3,t,e,n);Na(b1,0,i,t),Ua(Wt,b1,0,i,n,Q1(i),e),Wt.updateMatrix()}function Ef(i){return FA(i),Wt.matrix}var Ke={box:new Mn,shadow:new fn(2,2).rotateX(-Uo/2)},TA=new we,zB=ag(),HB={number:1,bar:7,ball:6,distantBall:5,shadow:5,box:3,bidon:4},LA=class extends Gn{constructor(t){super(),this.riders=t==="riders",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){if(!this.riders){du(t,t.count),t.computeBoundingSphere(),(t.material===Qt.stone||t.material===Qt.crown0)&&(t.selectRocks=ku(t)),t.frustumCulled=!0;continue}on(t.instanceMatrix,0,t.count)}}prepareRiderMaterial(t){this.lighting?.attach(t),bt||lg(t)}transform(){return w1.compose(Zi,ji,Lo),No.multiplyMatrices(Wt.matrix,w1)}addPart(t,e,n=this.transform()){let s=this.parts[t];if(s)!this.riders&&s.count===s.instanceMatrix.count&&du(s,s.count*2);else{let A=this.riders?bo*(HB[t]??2):16;s=this.parts[t]=new Gi(Ke[t],Qt[t]||(t==="shadow"?zB:TA),A),this.riders&&t!=="shadow"&&(s.material===TA&&(s.material=this.riderPaint??=TA.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number";let c=s.geometry.userData.shadowIndices;!bt&&this.riders&&s.castShadow?Ou(s):c&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,c),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,n);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&y0(r,s.count,this.helmetTrim),o&&xu(o,s.count,this.riderId),a&&xu(a,s.count,e);let l=a?Le:e;return this.riders?C0(s,s.count++,l):s.setColorAt(s.count++,ja.set(l)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),n}wheels(t,e,n){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/DA);Cf.set(Math.sin(r),0,0,Math.cos(r)),Lo.setScalar(1),Zi.set(0,DA,-.51),bi.orient(ji.copy(Cf)),this.spokes.add(this.addPart(s,n),t.v,e),Zi.z=.51,ji.copy(Cf),this.spokes.add(this.addPart(s,n),t.v,e)}shape(t,e,n,s,r,o,a,l,A=0,c=0,h=0,u=0){if(Lo.set(o,a,l),t==="carbonFork"||t==="raceFork")Zi.copy(bi.offset),ji.copy(bi.rotation);else{Zi.set(n,s,r);let f=t==="leftGlove"||t==="rightGlove";if(A===0&&c===0&&h===0&&!f)return Zi.applyMatrix4(Wt.matrix),No.copy(Wt.matrix).scale(Lo).setPosition(Zi),this.addPart(t,e,No);let d=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";ji.setFromEuler(L1.set(A,c,h,d)),f&&bi.orient(ji,u)}return this.addPart(t,e)}rod(t,e,n,s,r="bar"){Ce.subVectors(n,e);let o=Ce.length();Zi.lerpVectors(e,n,.5),Lo.set(s,o,s),Ce.divideScalar(o||1),r==="sleeve"?Z0(ji,Ce):ji.setFromUnitVectors(kB,Ce),this.addPart(r,t)}};function VB(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return FA(s,r),{point:new Rn(0,1.294,.018).applyMatrix4(Wt.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var bi=Hp(),KB=xA(),YB=xA(),T1=new Rn(0,.32,.03),bA=new Rn,yf=new Rn,WB=new Rn,qB=new Rn,JB=new Rn,XB=new Rn;function ZB(i,t,e,n,s,r,o,a,l,A,c,h){let u=h&&t===e.p;i.riderId=t.id;let f=t.finishStation??t.s,d=t.phase,g=S1[t.team%S1.length],p=[12813145,15838849,9721139,14259559][t.id%4],m=Ss[t.team][t.id%2?1:2],x=t===e.p?l:F1(f,t.x,t.v,t.id),y=t===e.p?A:pu(t),C=t===r?.helper,_=r&&(C||!t.id)?r.side*(C?-1:1):0,E=_?Math.sin(Math.PI*r.u):0,I=Um(t),M=I?.reach||0,B=t.id?.925+t.id*37%15*.01:1,v=t.id?.955+t.id*11%10*.01:1,w=_&&!C&&e.bottles<2?Hm(r.u):0,T=(t.posture??(t.tuck?1:0))*(1-M)*(1-w)+1.32*w+(I?.lean??0),b=li(Math.atan(x*t.v*t.v/9.81),-.48,.48),Q=t.id?_||I?0:Nm(t,e.time,b,T):$a*(1-M)*(1-E)*(1-.55*T),N=t.id*4;Ua(Wt,c,N,f,y);let U=t===e.p?i.surface:null;Cg(Wt,f,i.roadSections,U),U&&(i.impact=U.update(e,ar.value?.image.data));let D=LB(t,T,Math.max(M,w,E),v,e.time,Q,b,U&&rr.value?i.impact:0,u),{sway:O,lift:G,shift:z,pitch:q,roll:Z,twist:ct,torso:H,headX:k}=D,X=D.sy+.036,j=D.sz,K=b+D.rock+(t.bank||0)+(t.windLean||0),nt=Math.sin(K),It=Math.abs(f-RA)>(bt?5:23);Wt.updateMatrix();let ot=t.id===i.closeBike,Bt=i.mirror&&Math.abs(t.s-e.p.s)<15;(!It||a||Bt)&&bi.turn(zp(t,x));let St=(D.sx+O)*.5-1.08*nt;if(i.shape("shadow",Le,St,.03,(j+D.z)*.5,.49,1,1.1),!It){i.shape("shadow",Le,-.34*nt,.016,0,.17,1,.89);let Lt=!t.id||ot?TB:RB,Kt=bi.contact(nt,Math.cos(K),Lt);e.weather&&i.spray.add(t,Wt.matrix,Kt),i.addPart("shadow",Le,bu(No,Wt.matrix,Kt.x,Kt.z,Kt.yaw,-.51,U?.front)),i.addPart("shadow",Le,bu(No,Wt.matrix,Kt.rearX,Kt.rearZ,0,.51,U?.rear));let pt=Wt.matrix.elements;Wt.position.x+=pt[4]*Kt.lift,Wt.position.y+=pt[5]*Kt.lift,Wt.position.z+=pt[6]*Kt.lift,Wt.rotation.set(Wt.rotation.x+Kt.pitch,Wt.rotation.y,K)}if(D.free>0&&!It){let Lt=.098*D.free*D.free;i.shape("shadow",Le,.25*D.support,.036,-.14+Math.min(D.travel,.21),Lt,1,1.55*Lt)}It&&(e.weather&&i.spray.add(t,Wt.matrix),Wt.rotation.z=K),Wt.updateMatrix();let{shape:_t,rod:Dt,ball:Ut}=i;if(t.id||Jp(t,e.gels,_t,D),Bt&&(i.mirror.select(Wt.rotation.z,g,p,Math.abs(t.s-e.p.s),a),a=i.mirror),a&&a.bike(Wt.matrix,bi,D),It||_t(!t.id||ot?"carbonFork":"raceFork",t.id?m:16763909,0,0,0,1,1,1),It){i.addPart("bunchFrame",m,Wt.matrix);for(let Lt of[-.51,.51])_t("distantWheel",Sn,0,DA,Lt,1,1,1)}else!t.id||ot?(ot?(Ke.rivalFrame.userData.setGear(t.gear),i.addPart("rivalFrame",m,Wt.matrix)):(Ke.carbonFrame.userData.setGear(t.gear),i.addPart("carbonFrame",Le,Wt.matrix),Qt.driveChain.map.offset.x=t.links==null?fI(d):t.links/2,i.addPart("driveChain",Le,Wt.matrix),i.parts.driveChain.geometry=Ke.driveChain.userData.select(t.gear)),_t("cassette",Le,0,DA,.51,1,1,1,-(t.cassetteAngle??d*lI)),_t("crankset",Le,0,.32,.03,1,1,1,Uo-d),i.wheels(t,!0,ot?m:16763909)):(i.addPart("frameset",m,Wt.matrix),i.wheels(t,!1,Le));It?_t("distantBall",Sn,O,1.024+G,.158-z,.176,.125,.14):_t("bibPanel",t.team,O,1.034+G,.158-z,1,1,1,D.hipPitch,D.hipYaw,D.hipRoll);let qt=_t(It||bt&&!o?"bunchJersey":"jersey",t.team,O,1.063+G,.166-z,B,H,1,q,ct,Z);Math.abs(f-RA)<15&&i.addPart("number",t.id,qt);for(let Lt of[-1,1]){let Kt=Wm(d,Lt,G,z,O,D.kneeOpen,D,Lt<0?KB:YB),{hip:pt,knee:le,ankle:kt,pedal:Ht,shoe:F,pitch:S}=Kt;a&&(a.limb(pt,le,.081),a.limb(le,kt,.053,!0),a.limb(kt,F,.052),a.limb(T1,Ht,.019)),o?n.add(Wt.matrix,Kt,Lt,p,g):(Dt(p,pt,le,1,"bunchThigh"),Dt(p,le,kt,1,"bunchCalf"),It||Dt(g,bA.lerpVectors(pt,le,.59),yf.lerpVectors(pt,le,.65),1,"cuff")),It?_t("distantBall",Le,F.x,F.y+.025,F.z+.021,.052,.049,.137,S):_t(t.id?"packShoe":"shoe",Le,F.x,F.y,F.z,1,1,1,S),F!==Ht&&!It&&_t("box",Sn,Ht.x,Ht.y,Ht.z,.067,.016,.083),t.id&&!ot&&!It&&Dt(Sn,T1,Ht,.017);let Y=Lt*.175*B,at=WB.set(D.sx+D.rightX*Y,D.sy+D.rightY*Y,D.sz+D.rightZ*Y),it=qB,mt=t.tops||0,ht=NB(JB,Lt,mt?-mt:(t.posture??(t.tuck?1:0))*(1-M)*(1-E));if(It||bi.point(ht),Lt===1&&(!t.id||I)&&Pm(ht,I,t.id?0:e.bottles,_t,t.id?X-.018:X,j,k,D.headRoll,D,t.id?-.11:-.09),Lt===1&&t.id&&!It&&!I?.drink&&_t("bidon",Le,0,.558,-.128,1,1,1,-.85),_===Lt){let ut=XB.copy(r.point).applyMatrix4(No.copy(Wt.matrix).invert());zm(ht,ut,r.u,Lt,C,e.bottles,_t)}let J=FB(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Lt,e.time);if(Gm(at,ht,Lt,it,_===Lt?E:0,J,Lt===1?M:0,D.footLoad),a&&(a.limb(at,it,.052),a.limb(it,ht,.041,!0)),It){Dt(g,at,it,B,"bunchSleeve"),Dt(p,it,ht,1,"bunchArm");continue}let tt=bA.lerpVectors(at,it,.74);if(Dt(t.team,at,tt,B,"sleeve"),o?s.add(Wt.matrix,at,it,ht,p,B):(Dt(p,at,it,.048),Ut(p,it.x,it.y,it.z,.047,.047,.047),Dt(p,it,ht,1,"arm")),o){let ut=_===Lt?E:Lt===1?M:0,Ct=UB(Lt,mt)*(1-ut),P=mt?0:li((.958-ht.y)/.117,0,1)*(1-ut),st=-.32*P-.28*Ct,lt=Lt*(.2*ut+.24*Ct),ft=Lt*(.18*P+1.14*ut),yt=Lt===1&&M&&!I?.drink?Om(ht,it,M,st,lt,ft):null;_t(Lt===1?"rightGlove":"leftGlove",p,ht.x,ht.y,ht.z,1,1,1,yt?.x??st,yt?.y??lt,yt?.z??ft,ut)}else Ut(Sn,ht.x,ht.y,ht.z,.05,.047,.065);t.id&&!ot&&bt&&Dt(Sn,bi.point(bA.set(Lt*.208,.958,-.579)),bi.point(yf.set(Lt*.208,.82,-.51)),.019)}let Gt=-.14*T+.42*D.rise+.15*(I?.sip||0),ge=X+.081,he=j-.122,ye=t.team%5===2?Le:t.team%5===4?m:g;if(i.helmetTrim=ye===Ss[t.team][2]?g:Ss[t.team][2],It){_t("distantBall",p,k,ge-.05,he+.031,.094,.122,.121,-.53),e.rear&&_t("distantBall",1717326,k,ge-.023,he-.063,.098,.034,.061,-.14),_t("helmet",ye,k,ge-.018,he,1,1,1,-.11+Gt,0,D.headRoll);return}let $t=D.turnYaw;if(!u){let Lt=li(QA($i(f+8)-c[N+3])*.62,-.39,.39),Kt=t.id?.027*Math.sin(d*.47+t.id):tc*1.8;$t=(Lt*(1-Math.abs(Q))+Kt)*(1-M)}$t+=(1.3*Q-.52*_*E)*(1-M),Dt(p,bA.set(D.sx,X-.064,j+.02),yf.set(k,ge-.03,he+.046),.067);let ae=o?"shell":"helmet",V=t.id?o||I||e.rear&&Math.abs(f-RA)<10?"packHead":null:"head";V||(Ut(p,k,ge-.035,he,.092,.103,.106,-.35),e.rear&&Ut(1717326,k,ge-.023,he-.063,.098,.034,.061,-.14));let xe=_t(V??ae,V?t.id?p:Le:ye,k,ge-(t.id?.018:0),he,1,1,1,(t.id?-.11:-.09)+Gt,$t,D.headRoll);V&&i.addPart(ae,ye,xe)}var RA=0,$a=0,bt=!1,tc=0,R1=async i=>{let t=await xo(i,bt);return t.wrapS=t.wrapT=ze,t.colorSpace=Ie,t.anisotropy=bt?1:4,t},ts,jB=Tf(OB.profiles),Bn=new Be({specular:3420206,shininess:11,color:11775917,side:oe});Bn.onBeforeCompile=i=>{D0(i,ts.map),i.uniforms.pavementField=ar,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",wg),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",nA("map","vMapUv","diffuseColor.rgb"))};var Yn=new we({vertexColors:!0,color:12241025,side:oe}),ci=new we({vertexColors:!0,side:oe});function vf(i,t,e,n,s){let r=new Ft;for(let[a,l,A]of[["position",i,3],["uv",e,2],["color",s,3]])l&&r.setAttribute(a,new xt(l,A));r.setIndex(t),r.computeVertexNormals();let o=new Xt(r,n);return o.receiveShadow=n===Bn||n===Yn||n===ci,o}var ec,dr,N1,_f,Mf;function D1(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let l=0;l<i.length;l+=bt?6:3){let A=t+i[l],c=e+i[l+1],h=((A*73856093^c*19349663)>>>0)%997/997,u=dr(A,c)-2.6,f=i[l+2],d=Math.floor(h*(f===0?4:2))+(f===2?2:0),g=h*73.63%1,p=11+g*10,m=p*((d<2?.235:.31)+.1*(h*149.73%1)),x=Ke["leaf"+d].attributes.uv;for(let y of[h*3,h*3+1.571]){let C=m*Math.cos(y),_=m*Math.sin(y),E=s.length/3;for(let I=0;I<4;I++){let M=I%2?1:-1;s.push(A+C*M,u+(I<2?p:0),c+_*M),o.push(x.getX(g<.5?I^1:I),x.getY(I));let B=(I<2?.84:.23)*(.73+h*.27);a.push(.85*B,B,.88*B)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let l of n){let A=Ke["leaf"+l.kind].attributes.uv;for(let c of[l.turn,l.turn+Math.PI/2]){let h=Math.cos(c)*l.width*.5,u=-Math.sin(c)*l.width*.5,f=s.length/3;for(let d=0;d<4;d++){let g=d%2?1:-1;s.push(l.x+h*g,l.y+(d<2?l.height:0),l.z+u*g),o.push(A.getX(l.flip<0?d^1:d),A.getY(d));let p=l.light*(d<2?1:.27);a.push(.98*p,1.06*p,.84*p)}r.push(f,f+2,f+1,f+1,f+2,f+3)}}return vf(s,r,o,Qt.grove,a)}async function $B(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),hA("near"),jp()]),o=new DataView(n),a=new Map;for(let _=0;_<o.byteLength;){let E=o.getUint16(_+4,!0);E&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,E*3)),_+=6+E*3}let l=new Uint16Array(s),A=new Map,c=new Map;dr=b0(l,A);let h=Zp(r,dr);ec=Zg(l,A,bt);let u=(await t)?.ground,f=bt?2:1,d=48/f+1,g=gm(d,bt?4:2),p=(d-1)**2*6,m=au(d,g.array),x,y,C;return function(E,I){let M=Math.floor(E/192),B=Math.floor(I/192);if(!(x===M&&y===B)){x=M,y=B,C??=$p(h,a,v=>{let w=D1([],0,0,v);return w.geometry.index.setUsage(We),i.add(w),w}),C(M,B);for(let[v,w]of c)if(Math.abs(Math.floor(v/1e3)-M)>2||Math.abs(v%1e3-B)>2){c.delete(v),i.remove(w),w.geometry.dispose();for(let T of w.children)T.geometry.dispose()}for(let v=M-2;v<=M+2;v++)for(let w=B-2;w<=B+2;w++){let T=v*1e3+w,b=A.get(T);if(!b||c.has(T))continue;let Q=new Float32Array(d*d*3),N=new Float32Array(d*d*2),U=new Uint8Array(d*d*3),D=0;for(let Z=0;Z<49;Z+=f)for(let ct=0;ct<49;ct+=f){let H=v*192+ct*4,k=w*192+Z*4;Q[D*3]=H,Q[D*3+1]=l[b+Z*49+ct]/20,Q[D*3+2]=k;let X=(u?.[b+Z*49+ct]||0)/255;U[D*3]=255-180*X,U[D*3+1]=255-160*X,U[D*3+2]=255-121*X,N[D*2]=H/9,N[D*2+1]=k/9,D++}let O=new Ft;O.setAttribute("position",new Yt(Q,3)),O.setAttribute("uv",new Yt(N,2)),O.setAttribute("color",new Yt(U,3,!0)),O.setIndex(new Yt(m.subarray(0,p),1)),O.computeVertexNormals(),Qg(O.attributes.normal,v,w,d,dr),O.setIndex(new Yt(m,1));let G=ir(O,O.index,0,p),z=ir(O,O.index,p,g.count),q=new Xt(O,N1??Yn);q.receiveShadow=!bt,q.onBeforeRender=(Z,ct,H)=>{Math.max(Math.abs(H.position.x-(v+.5)*192),Math.abs(H.position.z-(w+.5)*192))>(bt?212:272)?z(e):G(e)},q.renderOrder=-3,a.has(T)&&q.add(D1(a.get(T),v*192,w*192,h.get(T))),i.add(q),c.set(T,q)}}}}async function tS(i,t,e){let[n,s,r,o,a,l,A]=await Promise.all([xo("france",bt),hA("relief"),hA("terrain"),Im(),xm(),mm(),bt?null:t0(),t]),c=new Qe(new Uint8Array(s),2048,1024,Ve);c.magFilter=ue,c.minFilter=Ne,c.generateMipmaps=!0,c.needsUpdate=!0,n.colorSpace=Ie,n.anisotropy=bt?1:4;let h=Em(n,bt),u=tm(n,bt);Object.assign(h.uniforms,u.uniforms),h.valley=u,h.uniforms.cloudMap={value:Cm()},h.uniforms.cloudTime=Vn,h.uniforms.woodMap={value:l},h.uniforms.pastureMap={value:a},h.uniforms.cragMap={value:o},h.uniforms.reliefMap={value:c};let f=bt?SA(n,h,null,ci):null;bt&&(N1=SA(n,h,Yn,ci),Qt.bank=SA(n,h,Yn,ci),Qt.bank.side=oe);let d=IA+mA+`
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
  `,g=Ae.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of bt?[]:[ci,Yn])I.onBeforeCompile=M=>{Object.assign(M.uniforms,h.uniforms,{mountainWeather:qe}),M.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),M.uniforms.outcrop={value:ci.map},M.uniforms.aerial={value:n},M.vertexShader=`varying vec2 photoUv; varying float altitude;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),M.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+M.fragmentShader.replace("#include <lights_fragment_begin>",g).replace("void main() {",d+dA+sA+rA+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let p=new Int16Array(r);Df(p,bt);let m=new je({vertexColors:!0,map:n,side:oe});m.onBeforeCompile=I=>{Object.assign(I.uniforms,h.uniforms,{mountainWeather:qe}),I.vertexShader=Qu(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:ci.map},I.fragmentShader=I.fragmentShader.replace("void main() {",d+"void main() {").replace("#include <fog_fragment>",`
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
 `)},bt||wu(m);let{cols:x,step:y,elevation:C,tile:_}=Gp(p,bt,Za),E=Eg(QB,y*28.06);for(let I=128;I<=896;I+=128)for(let M=384;M<=2176;M+=128){let{geometry:B,detailed:v}=_(M,I),w=new Xt(B,f??m),T=new Yt(vg(C,x),1);if(v){let b=new Yt(pm(C,x)(bt?28:12),1);Mg(B.index.array,b.array,x,M/y,I/y,E);let Q=yg(C,x,b.array,T.array);B.setAttribute("ridgeDelta",new Yt(Q,2)),A&&e0(B,A,M,I);let N=ir(B,B.index),U=ir(B,b),D=ir(B,T),O=(M+64)*28.06,G=(I+64)*28.06;w.onBeforeRender=(z,q,Z)=>{let ct=Math.max(Math.abs(O-Z.position.x),Math.abs(G-Z.position.z));ct<(bt?Tu:Du)?N(e):ct<Ru?U(e):D(e)}}else{B.setIndex(T);let b=ir(B,T);w.onBeforeRender=()=>b(e)}w.renderOrder=2,i.add(w)}return h}function*eS(i,t,e,n){let s=Math.min(t+160,_s);if(!(!fr(t)&&!fr(s))){O0(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],l=[],A=[],c=[],h=o?8:4,u=Qt[["sponsor","fans","supporters"][r]],f=o&&V0(r-1,u,u.userData.cheerDepth,e,n);for(let g of[-1,1])for(let p=t||-16;p<s;p+=h)for(let m=0;m<=(o&&!bt?1:0);m++){let x=p;if(x>=0&&!fr(x))continue;let y=Math.floor(x/h)+g*17+m*213,C=.5+.5*Math.sin(y*107.14),_=(2+p/8+m+(g>0?1:0))%2;if(o&&r!==1+_)continue;let E=QA($i(x+h)-$i(x)),I=g*QA($i(x+h+10)-$i(x-10))<-.38;if(m&&I||o&&(E*g<-.61||m&&(C<.37||Math.abs(E)>.32)))continue;let M=o?C>.5:g>0;if(o){f.add(x,g,m,M,I,y);continue}let B=-.05,v=1.08,w=new vt(Le).multiplyScalar(.86+.14*C),T=(Math.floor(x/12)+3)%3;for(let b=0;b<=h;b++){let Q=x+b;e(Q);let N=a.length/3;Ce.set((n(Q)-.24)*g,0,0).applyMatrix4(Wt.matrix);for(let U of[0,1]){a.push(Ce.x,Ce.y+B+U*v,Ce.z);let D=M?1-b/h:b/h;l.push(D,(2-T+.007+.986*U)/3),c.push(w.r,w.g,w.b)}if(b){let U=N-2,D=N,O=N+1,G=N-1;g>0?A.push(U,O,D,U,G,O):A.push(U,D,O,U,O,G)}}}if(!o&&!a.length)continue;u.vertexColors=!0;let d=o?f.finish():vf(a,A,l,u,c);d&&(d.castShadow=!bt,d.receiveShadow=!o,i.add(d))}}}function*nS(i){let t=new LA("section"),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=s<960?null:qg({at:Za,direction:$i,shoulder:nc,urban:Ir,edgeShift:ss,homes:B1.homes,ground:dr,shade:ts.verge});yield*um(t,B1.homes[i],n,dr,Za,Qt,bt,r,s),yield t;let{frame:o,edge:a}=h0(s,Wt.matrix,Ef,nc);fm(t,s,o,a,Ir,Qt.paving,ts.verge,r,ss),em(t,s,o,a,Qt,bt),yield t,yield*eS(t,s,o,a),yield t;let l=Rm();for(let g of[-1,1]){let p=!1;for(let m=s;m<Math.min(s+160,65e3);m+=4){let x=xf(m);if(fr(m)||ai[x+5]===1&&!(m>=460&&m<904&&g===-1)||ai[x+(g>0?3:1)]>=-17){p=!1;continue}for(let y=p?2:0;y<=4;y+=2)l.add(g,m+y,o(m+y),a(m+y),y!==0);p=!0}}l.finish(t);let A=dg(s,bt),c=bm(s,bt,ts.verge);for(let g=s;g<Math.min(s+160,65e3);g+=2){(g-s)%16===0&&(yield t),c.mark();let p=xf(g);if(fr(g)||If(g))continue;let m=o(g),x=a(g),y=ai[p+5]===1&&(g<512||g>=816);for(let C of[-1,1]){let _=p+(C>0?2:0),E=ss.get(C*g);if(E&&!E.street||r?.width(g,C)>1.76||y&&ai[_]<2&&(Math.cos(g*.146+C)<-.08||(g+C*4)%26<6))continue;let I=!y&&g>910&&ai[_]<2;I&&(Ce.set(C*(x+6),0,0).applyMatrix4(m),I=Op(g,Ce.x,Ce.z)),!y&&g>910&&A.allow(g,C),c.add(m,g,C,x+(y?1.83:0),y?Math.max(2,ai[_]):ai[_],ai[_+1]*.01,I?ec:null,I&&m.elements[13]>1350?Pu:null)}}let h=jg();for(let g of[0,-1,1]){yield t;let p=[],m=[],x=[],y=[],C=[],_=g?[]:null,E=g?[3.65,4.15,4.82,5.48,6.05,6.57]:Vo,I=s||-32;for(let B=I;B<=Math.min(s+160,_s);B+=2){o(B);let v=a(B),w=g?0:PB(B),T=w/5,b=g?0:Rf(jB,w),Q=g&&.47+.53*li((B-770)/120,0,1),N=g&&.065*Math.cos(B/41),U=g&&If(B),D=g&&ss.get(g*B);for(let O=0;O<E.length;O++){let G=g?(v+(E[O]-3.7)*Q)*g:v*Math.sign(E[O]),z=p.length/3,q=Math.max(0,Math.abs(G)-v-.36),Z=g?-.035+q*(N+.04*n())-q**2*.053:0;Ce.set(G,Z,0).applyMatrix4(Wt.matrix);let ct=g?D:ss.get(Math.sign(G)*B);if(ct){let H=g?Math.max(0,1-q*.5):1;Ce.x+=H*ct.x,Ce.z+=H*ct.z}if(B>_s-8&&p0(Ce,B,ec(Ce.x,Ce.z)??Ce.y),g&&O>=3){let H=ec(Ce.x,Ce.z)??Ce.y-1,k=(O-2)/3,X=li(H-.28-Ce.y,-1.25,.18);Ce.y+=X*k*k,O===E.length-1&&h.add(Ce,B===I,H,Wt.matrix.elements)}if(U&&Math.hypot(Ce.x-AA.x,Ce.z-AA.z)<20&&(Ce.y-=.36),p.push(Ce.x,Ce.y,Ce.z),!g)bf(m,y,G,v,T,B,b),E0(C,B,G);else{m.push(Ce.x/9,Ce.z/9);let H=ts.verge(B,G);_.push(1-.52*H,1-.46*H,1-.33*H)}if(O&&B>I){let H=z-E.length;x.push(H-1,z-1,z,H-1,z,H)}}}yield t,g&&c.groundRoots(g,UA(p,E.length,I),{pos:p,columns:E.length,begin:I,colors:_}),g&&(yield t,A.scatter(g,I,E.length,p,_),t.grassRows=A.rows,t.grassBounds=A.bounds);let M=vf(p,x,m,g?Mf??Yn:Bn,_);g||M.geometry.setAttribute("roadPlace",new xt(y,3)),g||M.geometry.setAttribute("chalkPlace",new xt(C,3)),g||(t.roadY=UA(M.geometry.attributes.position.array,E.length,I,M.geometry.attributes.uv.array)),t.add(M)}yield t,c.finish(t,Qt.meadow),h.finish(t,bt?Qt.bank:Yn),yield t,Wt.position.set(0,0,0),Wt.rotation.set(0,0,0),Wt.updateMatrix();let u=bt?"scan1":"scree";if(Dg(s,ec,bt,(g,p,m,x,y,C,_,E,I,M)=>t.shape(u,M,g,p,m,x,y,C,_,E,I)),t.parts.scree){let g=t.parts.scree;t.scree=Gu(g),t.remove(g),delete t.parts.scree}let f=(...g)=>t.shape(...g);function d(g,p,m,x,y,C,_,E,I,M,B=0){Zi.set(m,x,y),Lo.set(C,_,E),ji.setFromEuler(L1.set(I,M,B,"XYZ"));let v=t.transform();Rg(v)&&t.addPart(g,p,v)}for(let g=s;g<Math.min(s+160,_s);g+=4){(g-s)%32===0&&(yield t),o(g);let p=a(g),m=xf(g),x=ai[m+5]===1&&(g<512||g>=816),y=fr(g);for(let _ of[-1,1]){let E=m+(_>0?2:0),I=ai[E],M=ai[E+1]*.01,B=_*(p-.24);if(y)f("box",Sn,B,.51,0,.08,1.04,.065);else if(x&&!If(g)&&_===1&&g%36===0&&g>=960){let w=p+.78;f("box",3422784,w,2.79,0,.103,5.52,.103),f("box",2567217,w,.38,0,.196,.7,.196),f("box",3422784,w-.46,5.56,0,.071,1.11,.071,0,0,1.41),f("box",2370866,w-1.07,5.67,0,.59,.112,.27),f("box",15656124,w-1.07,5.605,0,.46,.034,.216)}else(!x||_===-1&&g>=460&&g<904)&&M<-.17?(f("box",8817032,_*(p+.265),.3,-.065,.099,.93,.128),g%12===0&&(f("box",2633010,_*(p+.113),.731,-.05,.095,.19,.035),f("box",_===1?16774621:14848322,_*(p+.113),.739,-.027,.062,.125,.015))):!x&&g%40===0&&M<.08&&(f("bar",Le,B+_*.81,.43,0,.095,.94,.095),f("bar",12723476,B+_*.81,.75,0,.098,.15,.098));if(x&&g>=16608&&g<17040&&g%12===0&&M<-.12&&!(_===1&&g%36===0)){let w=_*(p+.29);f("bar",Le,w,.44,0,.11,1.12,.11),f("bar",12723476,w,.79,0,.115,.19,.115)}if(_===-1&&g>=510&&g<810){let w=.5+.5*Math.sin(g*.073);for(let T=0;T<2;T++){let b=2.9+w*1.6+.45*Math.cos(g*3+T);f("leaf"+(2+(g/4+T)%2),T?8683368:9804658,-p-1.65-.54*T,-.63+w*.75,-T*1.95,b,2.25+w*1.25,1,0,1.34+.48*Math.sin(g+T))}}let v=w0(g,_,dr);if(v){let{x:w,y:T,z:b,kind:Q,width:N,height:U,turn:D,flip:O,light:G,warmth:z}=v;if(Wt.position.set(w,T,b),Wt.rotation.set(0,0,0),Wt.updateMatrix(),Ke["crown"+Q])ja.setRGB(G*(.78+.24*z),G,G*(.95-.23*z)),f("crown"+Q,ja.getHex(),0,0,0,N,U,N,0,D+(O<0?Math.PI:0));else for(let q of[D,D+Math.PI/2])ja.setRGB(G*(.78+.24*z),G,G*(.95-.23*z)),f("leaf"+Q,ja.getHex(),0,U*.5,0,N*O,U,1,0,q);o(g)}if(!x&&g>=910){if(M>.19&&!y&&I<2&&n()>.15){let w=Math.min(3.8,.6+M*5.4),T=Math.sin(g*.097+_)+.65*Math.sin(g*.253),b=li(.48+.42*T+.32*(n()-.5),.1,1),Q=Math.floor(n()*3),N=3.54+n()*.93,U=.83+n()*.82,D=1.31+n()*1.54,O=.52*(n()-.5),G=n()*.84-.42+(g%8?Uo:0),z=-_*(.08+n()*.23);b>.21&&d("scan"+Q,b>.65?14278886:12371379,_*(p+N),-.36,O*3.8,U*(.58+.42*b),Math.min(w*(.18+.67*b),U*1.17),D*(.46+.54*b),O,G,z)}if(!y&&n()<.46){let w=.18+n()*.64;d("scan"+Math.floor(n()*3),15000792,_*(p+w+.35+n()*1.2),-.14,n()*2,w,w*.78,w*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(g)){let _=g===64e3,E=_?13769778:GB,I=2*p+.4;for(let M of[-1,1]){let B=M*I/2;f("box",Sn,B,2.2,0,.56,4.5,.7),f("box",E,B,2.35,.36,.46,3,.04),f("banner",Le,B,2.35,.395,2.86,.45,1,0,0,M*Uo/2);for(let v=0;v<3;v++)f("box",Le,B,.24+v*.19,.37,.48,.09,.025)}if(f("box",Sn,0,4.4,0,I+.58,1.42,.73),f("gate"+g,Le,0,4.4,.38,I+.5,1.31,1),g===65e3){for(let M=0;M<36;M++){let B=(I+.5)/36;f("box",M%2?Le:Sn,(M-17.5)*B,3.66,.33,B,.15,.1)}for(let M of[-1,1]){let B=M*I*.5;f("box",Sn,B,5.31,0,.42,.49,.39),f("ball",16468022,B,5.34,.2,.11,.11,.06)}}if(_)for(let M=0;M<10;M++)f("box",E,0,3.65-M*.088,0,1-.096*M,.093,.08);else f("box",Le,0,.015,0,I-.55,.021,.48),f("box",Sn,0,.029,0,I-.55,.012,.06)}if(g%1e3===0&&(g>=1e3&&g<15e3||g>=29e3&&g<37e3||g>=49e3&&g<64e3)){let _=g<15e3?15e3:g<37e3?37e3:65e3,E=Za(g),I=M1(Ke,g,_,E,Za(g+1e3)-E),M=p+.18;f("bar",12435385,M,1.13,0,.048,2.38,.048),f("box",Sn,M,2.31,0,.8,1.06,.085),f(I,Le,M,2.31,.05,.765,1.02,1)}let C=(g<15e3?15e3:g<37e3?37e3:65e3)-g;if([5e3,3e3,1e3,500,300,200,100].includes(C)&&g!==64e3)for(let _ of[-1,1]){if(_===1&&C>=1e3)continue;let E=_*(p-.12);f("bar",Sn,E,1.23,0,.05,2.5,.05),f("box",Sn,E,2.55,0,1.05,.79,.1),f("sign"+C,Le,E,2.55,.062,1,.75,1)}}if(s===0){for(let[g,p]of DB.entries()){FA(p.s+.93,p.x);let m=g===0?16763426:15197142;f("box",m,0,.012,0,.83,.006,.075);for(let x of[-1,1])f("box",m,.38*x,.012,.21,.07,.006,.42)}FA(10.8),f("box",Le,0,.014,0,6.76,.006,.18)}for(let g of Ho.get(s)??[])Wt.position.set(g.x,g.y,g.z),Wt.rotation.set(0,g.yaw,0),Wt.updateMatrix(),cc(f,g.arrow);return s===16e3&&Wg(t,Wt,Bn,Mf??Yn,bt),yield t,t.road=t.children.find(g=>g.material===Bn),t.renderOrder=-2,t.finish(),t.updateVisibility=Mm(t,s,Qt,bt),t}async function NQ(i="auto",t=0,e){M0();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));bt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=bt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!bt,alpha:!bt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let l=new Kl({canvas:n,context:a});l.setClearAlpha(1),document.body.prepend(l.domElement);let A=new Oi,c=new En(58,1,.09,13400),h=new LA("riders");h.shape=h.shape.bind(h),h.rod=h.rod.bind(h),h.ball=h.shape.bind(null,"ball"),h.renderOrder=-4,A.fog=new sa(15787735,18e-5);let u=Promise.all([R1("grass_path_2"),R1("rocky_terrain_02"),xo("sky",bt)]).then(([S,Y,at])=>(Yn.map=S,ci.map=Y,at)),f=MI(A,bt,t),d=new Gn,g=new mi;d.renderOrder=0,A.add(d),A.add(new ma(13361151,16767930,1.49),h);let p=new xa(16769981,3.52);p.position.set(...vo),A.add(p),Ke.ball=new xn(1,bt?6:10,bt?3:7),Ke.bar=new bn(1,1,1,bt?5:7,1,bt),bt||(l.shadowMap.enabled=!0,l.shadowMap.type=Ys,p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.028,p.shadow.bias=-28e-5,A.add(p.target));let m=T0(),x=[$B(d,m,g),Sm(Ke,Qt,bt),tS(d,u,g),E1(l,Ke,Bn,bt),f.ready,m],y=0;e?.(y,x.length);let[C,,_,,,E]=await Promise.all(x.map(async S=>{let Y=await S;return e?.(++y,x.length),Y})),I=await u;I.wrapS=ze;let M=new Xt(new xn(11300,bt?32:64,bt?16:32),Kg(I,!bt));if(M.renderOrder=5,d.add(M),ts=R0(E?.bits,l.capabilities.maxTextureSize),bt){for(let S of[Qt.leaf0,Qt.wall,Qt.jersey,Qt.number])S.map.anisotropy=1;Bn.map.anisotropy=o?1:2,_f=ka(Bn.map,!0,!1,ts.map),Mf=ka(Yn.map,!1,ci.map)}Fp(Ke,Qt,bt),_1(Ke,bt),sI(Ke,Qt,bt,I,qe),Wp(Ke,Qt),rI(Ke,Qt,bt,Ss,Xa),oI(Ke,Qt,bt);let B=qm(bt),v=[],w=new Uint8Array(176),T={},b=new Float64Array(4*w.length),Q=new ei(new Rn,1.9),N=g0(),U=bt?4.35:9,D=Jg(B.rivals,U),O=Xg(),G=new re,z=ig(bt,2*(B.rivals+1));Bu(B.mesh,qe),Bu(z.mesh,qe),A.add(B.mesh,z.mesh),h.spokes=i0(bt,2),A.add(h.spokes.mesh),pI(Ke,Qt,bt),Vp(Qt,I,qe),mI(Ke,Qt,bt),ym(Ke,Qt,bt),bt||Kp(Ke);for(let S of[Qt.jersey,Qt.sleeve,Qt.bibPanel])eg(S,qe);for(let S of[Qt.fans,Qt.supporters,Qt.railfans])S&&(S.userData.cheerDepth=H0(S));Qt.grove=Qt.leaf0.clone(),Qt.grove.vertexColors=!0,q0(Qt.grove);let q=xI();og(Bn,Yn,ci,Qt,I,!0,q),E?.bits&&(h.lighting=Q0(ts.map,bt)),h.prepareRiderMaterial(B.mesh.material),h.prepareRiderMaterial(z.mesh.material);let Z=bt?Hg(vo):null;Z&&(Z.receive(_f),Z.receive(Bn));let ct=kg(bt);if(ct.receive(Bn),!bt)for(let S of[TA,Bn,Yn,ci,Qt.grove,Qt.leaf0,Qt.crown0,Qt.meadow,Qt.stone,Qt.wall,Qt.paving,Qt.slate])S&&wu(S);let H=hg(l,bt),k=-1,X=new Map,j=vm(bt,o);function K(S){for(let Y of S.children)Y.isInstancedMesh?Y.dispose():Y.geometry.dispose()}h.roadSections=X,h.surface=Ig(),h.spray=cg(A);let nt=Bm(nS,K),It=pg(bt);A.add(It.mesh);let ot=Yp(Ef,nc,_s);A.add(ot);let Bt;if(Qt.railfans){let S=K0(Qt.railfans,Ef,nc);for(let Y=-16;Y<_s;Y+=8){if(Y>=0&&!fr(Y))continue;let at=QA($i(Y+18)-$i(Y-10));for(let it of[-1,1])it*at>=-.38&&S.add(Y,it)}Bt=S.finish(),Bt&&(Bt.castShadow=!bt,A.add(Bt))}let St=bt?null:Ng(Ke.scree,Qt.scree,640);St&&A.add(St),A.updateMatrixWorld(!0),A.matrixWorldAutoUpdate=!1;let _t=-1,Dt=new Rn,Ut,qt,Gt;function ge(){Ut===innerWidth&&qt===innerHeight&&Gt===devicePixelRatio||(Ut=innerWidth,qt=innerHeight,Gt=devicePixelRatio,c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),l.setDrawingBufferSize(innerWidth,innerHeight,j.reset(innerWidth,innerHeight,devicePixelRatio)))}let he=c.fov,ye,$t,ae,V,xe,Lt,Kt,pt,le;function kt(){h.surface.reset(),ye=A0(),$t=l0(),ae=null,V=xe=Lt=Kt=$a=tc=0,pt=1,le=he,c.fov!==le&&(c.fov=le,c.updateProjectionMatrix())}kt(),F.resetRide=kt;let Ht=matchMedia("(prefers-reduced-motion: reduce)");return F.sampleSnow=q.update,F;function F(S,Y,at=!0,it=S.bridgeId,mt=S.support(),ht=S.group){ge(),q.update(S,ht),S.weather===2&&q.flush(l),So.value=S.p.s,rr.value=Ht.matches?0:1,qi.value=S.wind??0,Ht.matches||(Vn.value+=Math.min(.1,Y));let J=S.p,tt=RA=J.finishStation??J.s,ut=Math.floor(tt/160),Ct=!!S.rear,P=Ct?-1:1;Math.abs($a)<.01&&(pt=J.x<0?-1:1),$a+=((Ct?pt:0)-$a)*(1-Math.exp(-Y*11)),ts.update(ut),h.lighting?.update(tt,S.weather);let{x:st,z:lt}=v1(tt,T),ft=Q1(tt);C(st,lt),S.countdown>2.4&&tt<20&&!S.weather&&!Ct||(_.update(st,Y),_.valley.update(st,lt,Y));let yt=_t!==ut;if(yt){_t=ut;for(let[At,gt]of X)(At<ut-1||At>ut+2)&&(A.remove(gt),X.delete(At),K(gt));for(let At=Math.max(ut-1,0);At<=Math.min(ut+2,406);At++)if(!X.has(At)){let gt=nt.take(At);A.add(gt),X.set(At,gt)}nt.prepare(ut+3<=406?ut+3:-1)}St&&yt&&St.setSections(X.values()),Bt?.updateCrowd(tt),ot.updateRange(tt),h.reset(),h.spokes.reset(S.time),h.spray.reset(S),B.reset(),z.reset();let Et=Math.tan(c.fov*Uo/360)*c.aspect,Jt=$i(tt+1.4),dt=Math.sin(Jt),ie=Math.cos(Jt),zt=st+J.x*ie,wt=lt-J.x*dt,ce=J.id*4;Na(b,ce,tt,J.x,st,lt);let Pe=S.direct&&S.followId===null&&S.bridgeId===null&&S.lineTarget===null;if(Pe)tc=0;else{let At=li(-(J.crossSpeed||0)*.062,-.1,.1);tc+=(At-tc)*(1-Math.exp(-Y*8))}let wn=J.finishHeading??pu(J),ic=b[ce+3]+(Pe?li(wn,-.16,.16):0),pr=Pe?0:F1(tt,J.x,J.v,J.id),sc=Math.atan(pr*J.v*J.v/9.81),es=li(J.v/(10+J.v)*1.4,0,1);V+=(li(sc*.04,-.02,.02)-V)*(1-Math.exp(-Y*6));let Po=ae===null?1:1-Math.exp(-Y*5);xe+=((S.camera==="shoulder"?1:0)-xe)*Po,Kt+=((S.camera==="pack"?1:0)-Kt)*Po;let He=c.aspect<1,gr=S.camera==="track"||Ct||Ht.matches?0:1-xe-Kt,ws=gr*li(J.v/7,0,1);le+=((He?70:54)+es*(He?7:12)+Kt*4+ws*(He?6:10)-le)*(1-Math.exp(-Y*4)),Math.abs(c.fov-le)>.04&&(c.fov=le,c.updateProjectionMatrix()),ae=a0(ae,ic,Y);let Ti=Math.sin(ae),Wn=Math.cos(ae);Ua(Wt,b,ce,tt,0,ft);let Ai=(He?3.86:3.27)-xe*(He?.89:.82)+Kt*1.25-es*(1-xe-Kt)*(He?.3:.52)-ws*(He?.38:.49),Oo=xe>.01?km(J,ht):0;Lt+=(Oo-Lt)*(1-Math.exp(-Y*(Oo>Lt?9:3)));let Ri=xe*(1-.78*Lt)*Math.min(He?.61:1.28,Math.max(0,nc(tt)-J.x-.55)),mr=Ct||S.camera==="track"?Ri:PA(X,tt,Wt.position,Ti,Wn,Ai,Ri),rc=Math.atan2(mr,Ai)*(mr<0||Ri===0?1:He?.8:.55),Go=1.93-xe*(.49-.24*Lt)+Kt*.86-ws*(He?.29:.42)-(.32-.09*xe+.22*(1-xe-Kt))*es,ko=$t(S,ht,Y,gr)*(2.54-Go),NA=ko?Math.atan2(ko,Ai+.6):0;c.position.copy(Wt.position).add(Ce.set(Ti*Ai+Wn*mr,Go+ko-ft*Ai+.004*(J.drive??1)*Math.sin(J.phase*2),Wn*Ai-Ti*mr)),c.rotation.set(Math.atan(ft)-NA-(c.aspect<1?.284:.156)+.069*es+ws*(He?.024:.045)-Kt*.089-xe*(He?-.023:.031)-xe*Lt*.065,ae+rc+c0(sc,J.bank+(J.windLean||0),Ai),V,"YXZ");let ns=ye(c,S,Y);if(Ct){let At=He?4.25:3.18,gt=PA(X,tt,Wt.position,Ti,Wn,-At,-pt*(He?.81:1.43));c.position.copy(Wt.position).add(Ce.set(-Ti*At+Wn*gt,1.69+ft*At,-Wn*At-Ti*gt)),c.rotation.set(-Math.atan(ft)-(He?.187:.132),ae+Uo-Math.atan2(gt,At)*.62,-V,"YXZ")}bt||(p.target.position.copy(Wt.position),p.position.copy(Wt.position).add(Ce.set(...vo))),c.updateMatrixWorld(),g.setFromProjectionMatrix(G.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),It.update(X,tt,Ct,g);let bs=null;bt||(p.updateMatrixWorld(),p.target.updateMatrixWorld(),p.shadow.updateMatrices(p),bs=p.shadow.getFrustum());let R=S.weather||0,W=f(R?901:tt,c,Ct||!!ns);for(let At of X.values())At.updateVisibility(tt,Ct,W,g,bs),bt&&(yt||R!==k)&&(At.road.material=R?Bn:_f);St?.visible&&St.selectRocks(g,bs);let rt=VB(S,mt),$=null;if(v.length=0,rt){let At=rt.helper;Na(b,At.id*4,At.s,At.x),v.push(At),O.bike[At.id]=0,w[At.id]=1}for(let At=ht.length-1;At>=0;At--){let gt=ht[Ct?ht.length-1-At:At],Vt=P*(gt.s-tt);if(gt!==rt?.helper&&Vt>=(Ct?-.25:ns?-10:-_o)&&Vt<(Ct?155:170)&&gt.s>=(Ct?-29:0)&&(!gt.finish||gt===J)&&Fg(v,gt,J,P)){let Zt=gt.id*4;if(gt!==J){let{x:pe,z:Pt}=v1(gt.s,T);if(!ns||Vt>12){let fe=pe+gt.x*ie-zt,Oe=Pt-gt.x*dt-wt,be=4-P*(fe*dt+Oe*ie);if(be<-1||Math.abs(fe*ie-Oe*dt)>2+be*(Et+.16))continue}Na(b,Zt,gt.s,gt.x,pe,Pt)}if(Q.center.fromArray(b,Zt),Q.center.y+=.8,w[gt.id]=bs?.intersectsSphere(Q)?1:0,(Vt>16||ns&&Vt<-_o)&&!w[gt.id]&&!g.intersectsSphere(Q))continue;gt!==J&&Vt<U+.65&&O.project(gt.id,Q.center,G,c.projectionMatrix),Lg(v,gt,J,P,rt?.helper)}}let et=Ct?-pt:ns||(S.camera==="shoulder"?1:0),Mt=D(v,J,rt?.helper,et,c.aspect,P,O);h.closeBike=N(v,J,P,et,Mt,O),h.mirror=S.weather===1?ct.batch:null,h.mirror?.reset(c),Z&&Z.batch.reset(zt,b[ce+1],wt),h.impact=0;for(let At of v){At.id===it&&At!==rt?.helper&&($=At),h.inSun=w[At.id];let gt=Z&&Math.abs(At.s-tt)<16?Z.batch:null;ZB(h,At,S,B,z,rt,Mt[At.id],gt,pr,wn,b,Pe)}F.impact=h.impact,Z&&Z.render(l),h.mirror&&ct.render(l,c),h.finish(),h.spokes.finish(),B.finish(),z.finish(),R!==k&&(k=qe.value=R,p.color.set(R?15267327:16769981),p.intensity=[3.52,1.48,1.96][R],A.fog.density=[18e-5,.0016,.0032][R],A.fog.color.set(R?12372952:15787735),Bn.specular.set(R?10001824:3420206),Bn.shininess=R?52:11),h.spray.finish(),d.renderOrder=!Ct&&!R&&tt<900?-7:0,M.position.copy(c.position),M.updateMatrixWorld(),B.mesh.updateMatrixWorld(),z.mesh.updateMatrixWorld();let Nt=at&&j.sample(Y);if(Nt&&l.setDrawingBufferSize(innerWidth,innerHeight,Nt),l.render(A,c),H(es,ns?c:null,dt,ie,ft),$&&(Ua(Wt,b,$.id*4,$.s),Dt.copy(Wt.position),Dt.y+=1.86,Dt.project(c),Math.abs(Dt.z)<1&&Math.abs(Dt.x)<.93&&Math.abs(Dt.y)<.85))return Dt}}export{NQ as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
