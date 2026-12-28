import{at as Xo,angle as Ix,direction as Yf,shoulder as xx,stationAfter as Cx}from"./race.js";import{at as Ax,direction as hx,length as ux,roundabout as fx,section as dx,shoulder as px,verge as gx}from"./race.js";import{spectatorZone as mx}from"./summit.js";var lx=[[-1,19822,19838],[-1,25660,25676],[-1,28424,28436],[-1,31694,31706],[1,35270,35286],[-1,41124,41136],[1,46974,46986],[-1,50324,50336],[-1,56924,56936],[1,57064,57078],[1,64444,64466]];function Kf(n,t,e,i,s){let r=new Map;for(let[h,u,d]of lx){let p=[];for(let g=u-2;g<=d+2;g+=2){let x=t(g),y=h*e(g);p.push(n(g,0)+y*Math.cos(x),n(g,1)-y*Math.sin(x))}let m=p.slice(),f=p.slice();for(let g=0;g<4;g++){for(let x=2;x<p.length-2;x++)f[x]=(m[x-2]+2*m[x]+m[x+2])*.25;[m,f]=[f,m]}for(let g=u;g<=d;g+=2){let x=g-u+2;r.set(h*g,{x:m[x]-p[x],z:m[x+1]-p[x+1]})}}let o=-1,a,l,A,c;for(let h=6;h<s-5;h+=2){if(!(h%5)||!i(h)||r.has(h)||r.has(-h))continue;let u=h-h%5;u!==o&&(a=u===o+5?A:gc(n,u,0),l=u===o+5?c:gc(n,u,1),A=gc(n,u+5,0),c=gc(n,u+5,1),o=u);let d=(h-u)/5,p=-.5*d*(1-d),m=p*(a+d*(A-a)),f=p*(l+d*(c-l)),g=m*m+f*f;if(g<1e-4)continue;let x=g>.04?.2/Math.sqrt(g):1,y={x:m*x,z:f*x,street:!0};r.set(h,y),r.set(-h,y)}return r}function gc(n,t,e){return n(t-5,e)-2*n(t,e)+n(t+5,e)}var Ls=n=>gx[dx(n+1)+5]===1&&!mx(n)&&!fx(n)&&(n<512||n>=816),Fi=Kf(Ax,hx,px,Ls,ux);import{corners as yx}from"./turn-guide.js";var Zo=new Map;for(let{start:n,end:t,side:e,hairpin:i}of yx){if(!i)continue;let s=e==="right"?1:-1,r=Yf(n),o=0;for(let a=n+2;a<t&&o<3;a+=2){let l=Yf(a);if(-s*Ix(l-r)<.65+o*.74)continue;let A=-s*(xx(a)+(Ls(a)?1.28:.83)),c=Fi.get(-s*a),h=Xo(a,0)+A*Math.cos(l)+(c?.x??0),u=Xo(a,1)-A*Math.sin(l)+(c?.z??0),d=Cx(a,-18),p=Math.atan2(Xo(d,0)-h,Xo(d,1)-u),m=a-a%160;Zo.has(m)||Zo.set(m,[]),Zo.get(m).push({s:a,x:h,y:Xo(a),z:u,yaw:p,arrow:s}),o++}}function mc(n,t,e=!1){let i=e?3.34:.74,s=e?1.42:1.49;for(let o of e?[-.88,.88]:[0])n("bar",7765119,o,.56,0,.045,1.65,.045);n("box",15066846,0,s,0,i,.87,.09),n("box",1133977,0,s,.053,i-.08,.78,.036);let r=e?2:0;for(let o=-r;o<=r;o++)for(let a of[-1,1])n("box",16184553,o*.63,s+a*.151,.083,.434,.137,.026,0,0,-t*a*.84)}function Wf(n){return 100*Math.round(n/100)}function qf(n,t,e,i,s,r,o,a){n.push(e/5,s),t.push(i-Math.abs(e),r,o,s-a)}function Jf({bends:n,roadDistances:t}){let e=Math.floor(t.at(-1)/13)+1,i=new Uint8Array(e);for(let s=0;s<n.length;s++){let r=Math.abs(n[s]);if(r<1/75)continue;let o=Math.floor(t[s]/13),a=r>=1/42,l=a?4:1;for(let A=Math.max(0,o-l);A<=Math.min(e-1,o+l);A++)a&&Math.abs(A-o)<=1?i[A]=2:i[A]||(i[A]=1)}return i}function Xf(n,t){let e=Math.floor(t/13);return n[Math.max(0,Math.min(e,n.length-1))]}import{carbonTyre as cS,raceTyre as lS}from"./bike-fit.js";function Zf(n,t){t?(n[266838]=945,n[266840]=898,n[269396]=970,n[269398]=878,n[269400]=883,n[271956]=862,n[271958]=868,n[274396]=2110,n[274432]=1896,n[274514]=951,n[276956]=2159,n[276958]=2133,n[276992]=1822,n[276994]=1847,n[277074]=839,n[277076]=835,n[279554]=1821,n[279556]=1805,n[279566]=1645,n[279568]=1621,n[282114]=1785,n[282116]=1778,n[282124]=1634,n[282126]=1598,n[282128]=1602,n[284684]=1572,n[284686]=1583,n[287244]=1546,n[287246]=1467,n[289804]=1466,n[289806]=1451,n[315472]=819,n[318032]=807,n[318034]=824,n[325756]=1096,n[325836]=974,n[325838]=946,n[328316]=1115,n[328318]=1119,n[328394]=976,n[328396]=959,n[328398]=978,n[328422]=1121,n[330952]=977,n[330954]=947,n[330956]=982,n[330982]=1132,n[330984]=1168,n[333514]=962,n[336070]=994,n[336072]=948,n[338632]=972,n[343750]=993,n[346310]=1057,n[346312]=1002,n[346410]=1492,n[346412]=1462,n[348872]=1014,n[348970]=1453,n[348972]=1446,n[351474]=1361,n[351516]=1552,n[351518]=1546,n[353974]=1409,n[353984]=1259,n[354034]=1368,n[354036]=1351,n[354078]=1561,n[356534]=1460,n[356536]=1418,n[356544]=1290,n[356546]=1254,n[361652]=1486,n[361654]=1421,n[364214]=1445):(n[266839]=948,n[266840]=898,n[268118]=952,n[268119]=886,n[268120]=894,n[269398]=876,n[269399]=879,n[283404]=1620,n[284684]=1572,n[284685]=1585,n[327035]=1089,n[327036]=1080,n[328316]=1116,n[347591]=1007,n[348871]=1046,n[348872]=1012)}var jo=[-3.7,0,3.7],_x=[0,-1,1,-2],Ex=[-2,-1,0,1];function YA(n,t,e,i){let s=t*3;function r(a,l,A,c,h,u){let d=c-n[a],p=h-n[a+2],m=n[l]-n[a],f=n[l+2]-n[a+2],g=n[A]-n[a],x=n[A+2]-n[a+2],y=m*x-f*g;if(Math.abs(y)<1e-8)return;let C=(d*x-p*g)/y,_=(m*p-f*d)/y;if(C>=-1e-6&&_>=-1e-6&&C+_<=1.000001){if(u&&i){let E=n[l+1]-n[a+1],I=n[A+1]-n[a+1];u.slopeX=(E*x-I*f)/y,u.slopeZ=(I*m-E*g)/y;let M=a/3*2,B=l/3*2,v=A/3*2;u.x=5*((1-C-_)*i[M]+C*i[B]+_*i[v]),u.metres=5*((1-C-_)*i[M+1]+C*i[B+1]+_*i[v+1])}return n[a+1]+C*(n[l+1]-n[a+1])+_*(n[A+1]-n[a+1])}}let o=t===jo.length?_x:Ex;return(a,l,A,c)=>{let h=(a-e)/2;for(let u=0;u<o.length;u++){let d=h+o[u];if(!(d<0||(d+1)*s>=n.length))for(let p=0;p<t-1;p++){let m=d*s+3*p,f=m+s,g=r(m,f,f+3,l,A,c)??r(m,f+3,m+3,l,A,c);if(g!==void 0)return g}}}}import{railProximity as Mx}from"./summit.js";function jf(n,t,e,i,s,r,o,a){let l=jo.length*3,A=o>0?l-3:0,c=r>0?-2:2,h=2*Math.round(t/2)-c*2,u,d,p,m,f=1/0;for(let g=0;g<10;g++){let x=h+g*c,y=Math.max(0,Math.floor(x/160));p!==y&&(p=y,m=n.get(y)?.road.geometry.attributes.position.array);let C=(x-(y*160||-32))*(l/2)+A;if(!m||C<0||C>=m.length)continue;let _=m[C]-e.x,E=m[C+2]-e.z,I=(_*i+E*s)/r,M=o*(_*s-E*i)-.29-a*I;if(I>=1&&u<1){let B=d+(M-d)*(1-u)/(I-u);return Math.min(f,B)}I>0&&I<1&&(f=Math.min(f,M/I)),u=I,d=M}return f}function WA(n,t,e,i,s,r,o){let a=Mx(t,r),l=.06+.3*a,A=jf(n,t,e,i,s,r,1,l),c=jf(n,t,e,i,s,r,-1,l),h=Math.abs(r)*(.22+.24*a),u=Math.max(-c,Math.min(A,o));return Math.max(Math.min(-h,o),Math.min(Math.max(h,o),u))}var Pd=0,bh=1,Od=2;var Zs=1,Gd=2,io=3,bn=0,$e=1,re=2,js=0,so=1,Th=2,Rh=3,Dh=4,ro=5;var $s=100,kd=101,zd=102,Hd=103,Sl=104,Vd=200,Ra=201,Kd=202,Yd=203,Da=204,Qa=205,Wd=206,qd=207,Jd=208,Xd=209,Zd=210,jd=211,$d=212,tp=213,ep=214,qc=0,Jc=1,Xc=2,kr=3,Zc=4,jc=5,$c=6,tl=7,Fa=0,np=1,ip=2,xi=0,Qh=1,Fh=2,Lh=3,Nh=4,Uh=5,Ph=6,Oh=7;var Gh=300,Ci=301,gs=302,La=303,Na=304,ze=1e3,ei=1001,el=1002,Te=1003,oo=1004;var kh=1005;var he=1006,sp=1007;var Ne=1008;var te=1009,zh=1010,Hh=1011,Wi=1012,wl=1013,ri=1014,Je=1015,tn=1016,bl=1017,Tl=1018,tr=1020,ao=35902,co=35899,Vh=1021,er=1022,en=1023,di=1026,yi=1027,Ve=1028,Rl=1029,ln=1030,Dl=1031;var Ql=1033,ms=33776,qi=33777,Ua=33778,Ji=33779,lo=35840,Fl=35841,Is=35842,nr=35843,Ao=36196,ir=37492,sr=37496,ho=37488,uo=37489,rr=37490,fo=37491,Xi=37808,Ll=37809,Nl=37810,Ul=37811,xs=37812,Pl=37813,Ol=37814,Gl=37815,kl=37816,zl=37817,Hl=37818,Vl=37819,Kl=37820,Yl=37821,Cs=36492,Wl=36494,po=36495,go=36283,mo=36284,or=36285,Io=36286;var la=2300,nl=2301,Yc=2302,xh=2303,Ch=2400,yh=2401,_h=2402;var rp=3200,Kh=3201;var xo=0,op=1,Hn="",me="srgb",ks="srgb-linear",zr="linear",Be="srgb";var Wc=7680;var ap=519,cp=512,lp=513,Ap=514,Yh=515,hp=516,up=517,Wh=518,qh=519,Jh=35044,We=35048;var Xh="300 es",Pn=2e3,Hr=2001;function vx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Bx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bx.Float16Array=Float16Array);function Sx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){let n=Vr("canvas");return n.style.display="block",n}var $f={},Kr=null;function Aa(...n){let t="THREE."+n.shift();Kr?Kr("log",t,...n):console.log(t,...n)}function dp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=dp(n);let t="THREE."+n.shift();if(Kr)Kr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=dp(n);let t="THREE."+n.shift();if(Kr)Kr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function On(...n){let t=n.join(" ");t in $f||($f[t]=!0,jt(...n))}function pp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gp={[qc]:qc,[Xc]:$c,[Zc]:Zc,[kr]:jc,[Jc]:Jc,[$c]:Xc,[tl]:tl,[jc]:kr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,ra=Math.PI/180,Yr=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function Zh(n,t){return(n%t+t)%t}function wx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bx(n,t,e){return n!==t?(e-n)/(t-n):0}function oa(n,t,e){return(1-e)*n+e*t}function Tx(n,t,e,i){return oa(n,t,1-Math.exp(-e*i))}function Rx(n,t=1){return t-Math.abs(Zh(n,t*2)-t)}function Dx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Lx(n,t){return n+Math.random()*(t-n)}function Nx(n){return n*(.5-Math.random())}function Ux(n){n!==void 0&&(td=n);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Px(n){return n*ra}function Ox(n){return n*Yr}function Gx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Pa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),A=r((t+i)/2),c=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*u,a*A);break;case"YZY":n.set(l*u,a*c,l*h,a*A);break;case"ZXZ":n.set(l*h,l*u,a*c,a*A);break;case"XZX":n.set(a*c,l*p,l*d,a*A);break;case"YXY":n.set(l*d,a*c,l*p,a*A);break;case"ZYZ":n.set(l*p,l*d,a*c,a*A);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $h(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var nn={DEG2RAD:ra,RAD2DEG:Yr,generateUUID:ys,clamp:fe,euclideanModulo:Zh,mapLinear:wx,inverseLerp:bx,lerp:oa,damp:Tx,pingpong:Rx,smoothstep:Dx,smootherstep:Qx,randInt:Fx,randFloat:Lx,randFloatSpread:Nx,seededRandom:Ux,degToRad:Px,radToDeg:Ox,isPowerOfTwo:Gx,ceilPowerOfTwo:kx,floorPowerOfTwo:Pa,setQuaternionFromProperEuler:zx,normalize:$h,denormalize:jh},Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],A=i[s+1],c=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==u||A!==d||c!==p){let f=l*u+A*d+c*p+h*m;f<0&&(u=-u,d=-d,p=-p,m=-m,f=-f);let g=1-a;if(f<.9995){let x=Math.acos(f),y=Math.sin(x);g=Math.sin(g*x)/y,a=Math.sin(a*x)/y,l=l*g+u*a,A=A*g+d*a,c=c*g+p*a,h=h*g+m*a}else{l=l*g+u*a,A=A*g+d*a,c=c*g+p*a,h=h*g+m*a;let x=1/Math.sqrt(l*l+A*A+c*c+h*h);l*=x,A*=x,c*=x,h*=x}}t[e]=l,t[e+1]=A,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],A=i[s+2],c=i[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*h+l*d-A*u,t[e+1]=l*p+c*u+A*h-a*d,t[e+2]=A*p+c*d+a*u-l*h,t[e+3]=c*p-a*h-l*u-A*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,A=a(i/2),c=a(s/2),h=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*c*h+A*d*p,this._y=A*d*h-u*c*p,this._z=A*c*p+u*d*h,this._w=A*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+A*d*p,this._y=A*d*h-u*c*p,this._z=A*c*p-u*d*h,this._w=A*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-A*d*p,this._y=A*d*h+u*c*p,this._z=A*c*p+u*d*h,this._w=A*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-A*d*p,this._y=A*d*h+u*c*p,this._z=A*c*p-u*d*h,this._w=A*c*h+u*d*p;break;case"YZX":this._x=u*c*h+A*d*p,this._y=A*d*h+u*c*p,this._z=A*c*p-u*d*h,this._w=A*c*h-u*d*p;break;case"XZY":this._x=u*c*h-A*d*p,this._y=A*d*h-u*c*p,this._z=A*c*p+u*d*h,this._w=A*c*h+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],A=e[2],c=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-A)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+A)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-A)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+A)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,A=e._z,c=e._w;return this._x=i*c+o*a+s*A-r*l,this._y=s*c+o*l+r*a-i*A,this._z=r*c+o*A+i*l-s*a,this._w=o*c-i*a-s*l-r*A,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let A=Math.acos(a),c=Math.sin(A);l=Math.sin(l*A)/c,e=Math.sin(e*A)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,A=2*(o*s-a*i),c=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*A+o*h-a*c,this.y=i+l*c+a*A-r*h,this.z=s+l*h+r*c-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qA.copy(this).projectOnVector(t),this.sub(qA)}reflect(t){return this.sub(qA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qA=new U,ed=new xe,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,A)}set(t,e,i,s,r,o,a,l,A){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],A=i[1],c=i[4],h=i[7],u=i[2],d=i[5],p=i[8],m=s[0],f=s[3],g=s[6],x=s[1],y=s[4],C=s[7],_=s[2],E=s[5],I=s[8];return r[0]=o*m+a*x+l*_,r[3]=o*f+a*y+l*E,r[6]=o*g+a*C+l*I,r[1]=A*m+c*x+h*_,r[4]=A*f+c*y+h*E,r[7]=A*g+c*C+h*I,r[2]=u*m+d*x+p*_,r[5]=u*f+d*y+p*E,r[8]=u*g+d*C+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8];return e*o*c-e*a*A-i*r*c+i*a*l+s*r*A-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=c*o-a*A,u=a*l-c*r,d=A*r-o*l,p=e*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*A-c*i)*m,t[2]=(a*i-s*o)*m,t[3]=u*m,t[4]=(c*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(i*l-A*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),A=Math.sin(r);return this.set(i*l,i*A,-i*(l*o+A*a)+o+t,-s*A,s*l,-s*(-A*o+l*a)+a+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(JA.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(JA.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(JA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},JA=new ie,nd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){let n={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ks]:{primaries:t,whitePoint:i,transfer:zr,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),n}var ge=Hx();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=Vr("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vx=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(XA(s[o].image)):r.push(XA(s[o]))}else r=XA(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function XA(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Kx=0,ZA=new U,Ye=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ei,s=ei,r=he,o=Ne,a=en,l=te,A=n.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=ys(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ZA).x}get height(){return this.source.getSize(ZA).y}get depth(){return this.source.getSize(ZA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Gh;Ye.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,A=l[0],c=l[4],h=l[8],u=l[1],d=l[5],p=l[9],m=l[2],f=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-f)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+f)<.1&&Math.abs(A+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(A+1)/2,C=(d+1)/2,_=(g+1)/2,E=(c+u)/4,I=(h+m)/4,M=(p+f)/4;return y>C&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=I/i):C>_?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=E/s,r=M/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=I/r,s=M/r),this.set(i,s,r,e),this}let x=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(f-p)/x,this.y=(h-m)/x,this.z=(u-c)/x,this.w=Math.acos((A+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:he,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:he,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ha=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,A,c,h,u,d,p,m,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,A,c,h,u,d,p,m,f)}set(t,e,i,s,r,o,a,l,A,c,h,u,d,p,m,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=A,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),A=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*c,d=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=-l*h,e[8]=A,e[1]=d+p*A,e[5]=u-m*A,e[9]=-a*l,e[2]=m-u*A,e[6]=p+d*A,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,d=l*h,p=A*c,m=A*h;e[0]=u+m*a,e[4]=p*a-d,e[8]=o*A,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=m+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,d=l*h,p=A*c,m=A*h;e[0]=u-m*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=m-u*a,e[2]=-o*A,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,d=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=p*A-d,e[8]=u*A+m,e[1]=l*h,e[5]=m*A+u,e[9]=d*A-p,e[2]=-A,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*A,p=a*l,m=a*A;e[0]=l*c,e[4]=m-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-A*c,e[6]=d*h+p,e[10]=u-m*h}else if(t.order==="XZY"){let u=o*l,d=o*A,p=a*l,m=a*A;e[0]=l*c,e[4]=-h,e[8]=A*c,e[1]=u*h+m,e[5]=o*c,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*c,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yx,t,Wx)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),as.crossVectors(i,Dn),as.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),as.crossVectors(i,Dn)),as.normalize(),Ic.crossVectors(Dn,as),s[0]=as.x,s[4]=Ic.x,s[8]=Dn.x,s[1]=as.y,s[5]=Ic.y,s[9]=Dn.y,s[2]=as.z,s[6]=Ic.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],A=i[12],c=i[1],h=i[5],u=i[9],d=i[13],p=i[2],m=i[6],f=i[10],g=i[14],x=i[3],y=i[7],C=i[11],_=i[15],E=s[0],I=s[4],M=s[8],B=s[12],v=s[1],S=s[5],b=s[9],w=s[13],D=s[2],L=s[6],F=s[10],Q=s[14],O=s[3],G=s[7],k=s[11],q=s[15];return r[0]=o*E+a*v+l*D+A*O,r[4]=o*I+a*S+l*L+A*G,r[8]=o*M+a*b+l*F+A*k,r[12]=o*B+a*w+l*Q+A*q,r[1]=c*E+h*v+u*D+d*O,r[5]=c*I+h*S+u*L+d*G,r[9]=c*M+h*b+u*F+d*k,r[13]=c*B+h*w+u*Q+d*q,r[2]=p*E+m*v+f*D+g*O,r[6]=p*I+m*S+f*L+g*G,r[10]=p*M+m*b+f*F+g*k,r[14]=p*B+m*w+f*Q+g*q,r[3]=x*E+y*v+C*D+_*O,r[7]=x*I+y*S+C*L+_*G,r[11]=x*M+y*b+C*F+_*k,r[15]=x*B+y*w+C*Q+_*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],A=t[13],c=t[2],h=t[6],u=t[10],d=t[14],p=t[3],m=t[7],f=t[11],g=t[15],x=l*d-A*u,y=a*d-A*h,C=a*u-l*h,_=o*d-A*c,E=o*u-l*c,I=o*h-a*c;return e*(m*x-f*y+g*C)-i*(p*x-f*_+g*E)+s*(p*y-m*_+g*I)-r*(p*C-m*E+f*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],A=t[6],c=t[10];return e*(o*c-a*A)-i*(r*c-a*l)+s*(r*A-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],x=e*a-i*o,y=e*l-s*o,C=e*A-r*o,_=i*l-s*a,E=i*A-r*a,I=s*A-r*l,M=c*m-h*p,B=c*f-u*p,v=c*g-d*p,S=h*f-u*m,b=h*g-d*m,w=u*g-d*f,D=x*w-y*b+C*S+_*v-E*B+I*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*w-l*b+A*S)*L,t[1]=(s*b-i*w-r*S)*L,t[2]=(m*I-f*E+g*_)*L,t[3]=(u*E-h*I-d*_)*L,t[4]=(l*v-o*w-A*B)*L,t[5]=(e*w-s*v+r*B)*L,t[6]=(f*C-p*I-g*y)*L,t[7]=(c*I-u*C+d*y)*L,t[8]=(o*b-a*v+A*M)*L,t[9]=(i*v-e*b-r*M)*L,t[10]=(p*E-m*C+g*x)*L,t[11]=(h*C-c*E-d*x)*L,t[12]=(a*B-o*S-l*M)*L,t[13]=(e*S-i*B+s*M)*L,t[14]=(m*y-p*_-f*x)*L,t[15]=(c*_-h*y+u*x)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,A=r*o,c=r*a;return this.set(A*o+i,A*a-s*l,A*l+s*a,0,A*a+s*l,c*a+i,c*l-s*o,0,A*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,A=r+r,c=o+o,h=a+a,u=r*A,d=r*c,p=r*h,m=o*c,f=o*h,g=a*h,x=l*A,y=l*c,C=l*h,_=i.x,E=i.y,I=i.z;return s[0]=(1-(m+g))*_,s[1]=(d+C)*_,s[2]=(p-y)*_,s[3]=0,s[4]=(d-C)*E,s[5]=(1-(u+g))*E,s[6]=(f+x)*E,s[7]=0,s[8]=(p+y)*I,s[9]=(f-x)*I,s[10]=(1-(u+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let A=1/o,c=1/a,h=1/l;return Xn.elements[0]*=A,Xn.elements[1]*=A,Xn.elements[2]*=A,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,e.setFromRotationMatrix(Xn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Pn,l=!1){let A=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Pn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=h,A[9]=d,A[13]=0,A[2]=0,A[6]=0,A[10]=p,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pn,l=!1){let A=this.elements,c=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Pn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=0,A[12]=u,A[1]=0,A[5]=h,A[9]=0,A[13]=d,A[2]=0,A[6]=0,A[10]=p,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vr=new U,Xn=new se,Yx=new U(0,0,0),Wx=new U(1,1,1),as=new U,Ic=new U,Dn=new U,sd=new se,rd=new xe,cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],A=s[5],c=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,A),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qx=0,od=new U,Br=new xe,Li=new se,xc=new U,$o=new U,Jx=new U,Xx=new xe,ad=new U(1,0,0),cd=new U(0,1,0),ld=new U(0,0,1),Ad={type:"added"},Zx={type:"removed"},Sr={type:"childadded",child:null},jA={type:"childremoved",child:null},$A=!0,th=!0,hn=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new cn,i=new xe,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ie}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=$A,this.matrixWorldAutoUpdate=th,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(cd,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(cd,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xc.copy(t):xc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt($o,xc,this.up):Li.lookAt(xc,$o,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Li),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zx),jA.child=t,this.dispatchEvent(jA),jA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,Jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,Xx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let A=0,c=l.length;A<c;A++){let h=l[A];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,A=this.material.length;l<A;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),A=o(t.textures),c=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),A.length>0&&(i.textures=A),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let A in a){let c=a[A];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$A}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$A=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th=t}};hn.DEFAULT_UP=new U(0,1,0);var Gn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let f=e.getJointPose(m,i),g=this._getHandJoint(A,m);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let c=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;A.inputState.pinching&&u>d+p?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&u<=d-p&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function eh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=Zh(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=eh(o,r,t+1/3),this.g=eh(o,r,t),this.b=eh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=me){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let i=mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return ge.workingToColorSpace(mn.copy(this),t),Math.round(fe(mn.r*255,0,255))*65536+Math.round(fe(mn.g*255,0,255))*256+Math.round(fe(mn.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,A,c=(a+o)/2;if(a===o)l=0,A=0;else{let h=o-a;switch(A=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=A,t.l=c,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=me){ge.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(Ns),Zn.s===0&&(Zn.h=Ns.h),Ns.s===0&&(Ns.h=Zn.h);let i=oa(Zn.h,Ns.h,e),s=oa(Zn.s,Ns.s,e),r=oa(Zn.l,Ns.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Mt;Mt.NAMES=mp;var ua=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zi=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new U,Ni=new U,nh=new U,Ui=new U,wr=new U,br=new U,hd=new U,ih=new U,sh=new U,rh=new U,oh=new De,ah=new De,ch=new De,fa=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){jn.subVectors(s,e),Ni.subVectors(i,e),nh.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ni),l=jn.dot(nh),A=Ni.dot(Ni),c=Ni.dot(nh),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(A*l-a*c)*u,p=(o*c-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return oh.setScalar(0),ah.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(t,e),ah.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oh,r.x),o.addScaledVector(ah,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),Ni.subVectors(t,e),jn.cross(Ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),jn.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,i),br.subVectors(r,i),ih.subVectors(t,i);let l=wr.dot(ih),A=br.dot(ih);if(l<=0&&A<=0)return e.copy(i);sh.subVectors(t,s);let c=wr.dot(sh),h=br.dot(sh);if(c>=0&&h<=c)return e.copy(s);let u=l*h-c*A;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(i).addScaledVector(wr,o);rh.subVectors(t,r);let d=wr.dot(rh),p=br.dot(rh);if(p>=0&&d<=p)return e.copy(r);let m=d*A-l*p;if(m<=0&&A>=0&&p<=0)return a=A/(A-p),e.copy(i).addScaledVector(br,a);let f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return hd.subVectors(r,s),a=(h-c)/(h-c+(d-p)),e.copy(s).addScaledVector(hd,a);let g=1/(f+m+u);return o=m*g,a=u*g,e.copy(i).addScaledVector(wr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cc.copy(i.boundingBox)),Cc.applyMatrix4(t.matrixWorld),this.union(Cc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ta),yc.subVectors(this.max,ta),Tr.subVectors(t.a,ta),Rr.subVectors(t.b,ta),Dr.subVectors(t.c,ta),!lh($x,Tr,Rr,Dr,yc)))return!1;cs.subVectors(Rr,Tr),ls.subVectors(Dr,Rr),Us.subVectors(Tr,Dr);let e=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Us.z,Us.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Us.z,0,-Us.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Us.y,Us.x,0];return lh(e,Tr,Rr,Dr,yc)?(_c.crossVectors(cs,ls),e=[_c.x,_c.y,_c.z],lh(e,Tr,Rr,Dr,yc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new U,new U,new U,new U,new U,new U,new U,new U],$n=new U,Cc=new gi,Tr=new U,Rr=new U,Dr=new U,cs=new U,ls=new U,Us=new U,ta=new U,yc=new U,_c=new U,Ps=new U,$x=[1,0,0,0,1,0,0,0,1];function lh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ps.fromArray(n,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),A=e.dot(Ps),c=i.dot(Ps);if(Math.max(-Math.max(l,A,c),Math.min(l,A,c))>a)return!1}return!0}var Xe=new U,Ec=new Tt,tC=0,Kt=class extends pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ec.fromBufferAttribute(this,e),Ec.applyMatrix3(t),this.setXY(e,Ec.x,Ec.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$h(t,this.array)}};var da=class extends Kt{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var hs=class extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var It=class extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},eC=new gi,ea=new U,Ah=new U,ni=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):eC.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(Ah)),this.expandByPoint(ea.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nC=0,Un=new se,hh=new hn,Qr=new U,Qn=new gi,na=new gi,ui=new U,Mc=new U,vc=new U,Lt=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nC++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vx(t)?Xr:hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return hh.lookAt(t),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mc.addVectors(this.boundingBox.min,Qn.min),vc.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Mc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(Mc.addVectors(Qn.min,na.min),vc.addVectors(Qn.max,na.max),Qn.expandByPoint(Mc),Qn.expandByPoint(vc)):(Qn.expandByPoint(na.min),Qn.expandByPoint(na.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let A=0,c=a.count;A<c;A++)ui.fromBufferAttribute(a,A),l&&(Qr.fromBufferAttribute(t,A),ui.add(Qr)),s=Math.max(s,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],A=new Uint8Array(i.count);for(let B=0;B<i.count;B++)a[B]=new U,l[B]=new U;let c=new U,h=new U,u=new U,d=new Tt,p=new Tt,m=new Tt,f=new U,g=new U;function x(B,v,S){A[B]=A[v]=A[S]=1,c.fromBufferAttribute(i,B),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,B),p.fromBufferAttribute(r,v),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let b=1/(p.x*m.y-m.x*p.y);isFinite(b)&&(f.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(b),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(b),a[B].add(f),a[v].add(f),a[S].add(f),l[B].add(g),l[v].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,v=y.length;B<v;++B){let S=y[B],b=S.start,w=S.count;for(let D=b,L=Math.min(t.count,b+w);D<L;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let C=new U,_=new U,E=new U,I=new U;function M(B){E.fromBufferAttribute(s,B),I.copy(E);let v=a[B];C.copy(v),C.sub(E.multiplyScalar(E.dot(v))).normalize(),C.lengthSq()===0&&(Math.abs(I.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(I,C).normalize()),_.crossVectors(I,v);let b=_.dot(l[B])<0?-1:1;o.setXYZW(B,C.x,C.y,C.z,b)}for(let B=0,v=i.count;B<v;++B)A[B]&&M(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,A=new U,c=new U,h=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),m=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,f),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),A.fromBufferAttribute(i,f),a.add(c),l.add(c),A.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(f,A.x,A.y,A.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,l){let A=a.array,c=a.itemSize,h=a.normalized,u=new A.constructor(l.length*c),d=0,p=0;for(let m=0,f=l.length;m<f;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let g=0;g<c;g++)u[p++]=A[d++]}return new Kt(u,c,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],A=t(l,i);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let l=[],A=r[a];for(let c=0,h=A.length;c<h;c++){let u=A[c],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let A in l)l[A]!==void 0&&(t[A]=l[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let A=i[l];t.data.attributes[l]=A.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let A=this.morphAttributes[l],c=[];for(let h=0,u=A.length;h<u;h++){let d=A[h];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let A in s){let c=s[A];this.setAttribute(A,c.clone(e))}let r=t.morphAttributes;for(let A in r){let c=[],h=r[A];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,c=o.length;A<c;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ud(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var En=new U,Fn=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$h(t,this.data.array)}},uh=new U,iC=new U,sC=new ie,ti=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uh.subVectors(i,e).cross(iC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sC.getNormalMatrix(t),s=this.coplanarPoint(uh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rC=0,ii=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rC++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=so,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Qa,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new U,fh=new U,Bc=new U,Sc=new U,Zr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fh.copy(t).add(e).multiplyScalar(.5),Bc.copy(e).sub(t).normalize(),Sc.copy(this.origin).sub(fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bc),a=Sc.dot(this.direction),l=-Sc.dot(Bc),A=Sc.lengthSq(),c=Math.abs(1-o*o),h,u,d,p;if(c>0)if(h=o*l-a,u=o*a-l,p=r*c,h>=0)if(u>=-p)if(u<=p){let m=1/c;h*=m,u*=m,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+A}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+A;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+A;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+A):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+A):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+A);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+A;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fh).addScaledVector(Bc,u),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,A=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return A>=0?(i=(t.min.x-u.x)*A,s=(t.max.x-u.x)*A):(i=(t.max.x-u.x)*A,s=(t.min.x-u.x)*A),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,A=a.y,c=a.z,h=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,f=e.z-o.z,g=i.x-o.x,x=i.y-o.y,y=i.z-o.z,C=Math.abs(l),_=Math.abs(A),E=Math.abs(c),I,M,B,v,S,b,w,D,L,F,Q,O;if(C>=_&&C>=E?(B=l,b=h,L=p,O=g,l>=0?(I=A,M=c,v=u,S=d,w=m,D=f,F=x,Q=y):(I=c,M=A,v=d,S=u,w=f,D=m,F=y,Q=x)):_>=E?(B=A,b=u,L=m,O=x,A>=0?(I=c,M=l,v=d,S=h,w=f,D=p,F=y,Q=g):(I=l,M=c,v=h,S=d,w=p,D=f,F=g,Q=y)):(B=c,b=d,L=f,O=y,c>=0?(I=l,M=A,v=h,S=u,w=p,D=m,F=g,Q=x):(I=A,M=l,v=u,S=h,w=m,D=p,F=x,Q=g)),B===0)return null;let G=I/B,k=M/B,q=1/B,j=v-G*b,at=S-k*b,K=w-G*L,z=D-k*L,J=F-G*O,Z=Q-k*O,Y=J*z-Z*K,$=j*Z-at*J,Ct=K*at-z*j;if(s){if(Y<0||$<0||Ct<0)return null}else if((Y<0||$<0||Ct<0)&&(Y>0||$>0||Ct>0))return null;let ct=Y+$+Ct;if(ct===0)return null;let Bt=q*(Y*b+$*L+Ct*O);return(ct>0?Bt<0:Bt>0)?null:this.at(Bt/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new se,Os=new Zr,wc=new ni,dd=new U,bc=new U,Tc=new U,Rc=new U,pd=new U,gd=new U,md=new U,Dc=new Tt,Qc=new Tt,Fc=new Tt,dh=new De,Lc=new De,Id=new U,Nc=new U,Xt=class extends hn{constructor(t=new Lt,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Lc.setScalar(0);for(let A=0,c=o.length;A<c;A++){let h=l[A];h!==0&&(dh.fromBufferAttribute(o[A],e),a?Lc.addScaledVector(dh,h):Lc.addScaledVector(dh.sub(i),h))}i.add(Lc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(wc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(wc,dd)===null||Os.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Os.copy(t.ray).applyMatrix4(fd),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,A=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let f=u[p],g=o[f.materialIndex],x=Math.max(f.start,d.start),y=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let C=x,_=y;C<_;C+=3){let E=a.getX(C),I=a.getX(C+1),M=a.getX(C+2);s=Uc(this,g,t,i,A,c,h,E,I,M),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let f=p,g=m;f<g;f+=3){let x=a.getX(f),y=a.getX(f+1),C=a.getX(f+2);s=Uc(this,o,t,i,A,c,h,x,y,C),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let f=u[p],g=o[f.materialIndex],x=Math.max(f.start,d.start),y=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let C=x,_=y;C<_;C+=3){let E=C,I=C+1,M=C+2;s=Uc(this,g,t,i,A,c,h,E,I,M),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let f=p,g=m;f<g;f+=3){let x=f,y=f+1,C=f+2;s=Uc(this,o,t,i,A,c,h,x,y,C),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function oC(n,t,e,i,s,r,o,a){let l;if(t.side===$e?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bn,a),l===null)return null;Nc.copy(a),Nc.applyMatrix4(n.matrixWorld);let A=e.ray.origin.distanceTo(Nc);return A<e.near||A>e.far?null:{distance:A,point:Nc.clone(),object:n}}function Uc(n,t,e,i,s,r,o,a,l,A){n.getVertexAttribute("position",a,bc),n.getVertexAttribute("position",l,Tc),n.getVertexAttribute("position",A,Rc);let c=oC(n,t,e,i,bc,Tc,Rc,Id);if(c){let h=new U;fa.getBarycoord(Id,bc,Tc,Rc,h),s&&(n.getVertexAttribute("uv",a,Dc),n.getVertexAttribute("uv",l,Qc),n.getVertexAttribute("uv",A,Fc),c.uv=new Tt().addScaledVector(Dc,h.x).addScaledVector(Qc,h.y).addScaledVector(Fc,h.z)),r&&(n.getVertexAttribute("uv1",a,Dc),n.getVertexAttribute("uv1",l,Qc),n.getVertexAttribute("uv1",A,Fc),c.uv1=new Tt().addScaledVector(Dc,h.x).addScaledVector(Qc,h.y).addScaledVector(Fc,h.z)),o&&(n.getVertexAttribute("normal",a,pd),n.getVertexAttribute("normal",l,gd),n.getVertexAttribute("normal",A,md),c.normal=new U().addScaledVector(pd,h.x).addScaledVector(gd,h.y).addScaledVector(md,h.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:A,normal:new U,materialIndex:0};fa.getNormal(bc,Tc,Rc,u.normal),c.face=u,c.barycoord=h}return c}var Qe=class extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,l,A=Te,c=Te,h,u){super(null,o,a,l,A,c,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends Kt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new se,xd=new se,Pc=[],Cd=new gi,aC=new se,ia=new Xt,sa=new ni,Hi=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,aC)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),Cd.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),sa.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),t.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),xd.multiplyMatrices(i,Fr),ia.matrixWorld=xd,ia.raycast(t,Pc);for(let o=0,a=Pc.length;o<a;o++){let l=Pc[o];l.instanceId=r,l.object=this,e.push(l)}Pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(s*this.count),s,this.count,Ve,Je));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<i.length;A++)o+=i[A];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new ni,cC=new Tt(.5,.5),Oc=new U,mi=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],A=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],f=r[10],g=r[11],x=r[12],y=r[13],C=r[14],_=r[15];if(s[0].setComponents(A-o,d-c,g-p,_-x).normalize(),s[1].setComponents(A+o,d+c,g+p,_+x).normalize(),s[2].setComponents(A+a,d+h,g+m,_+y).normalize(),s[3].setComponents(A-a,d-h,g-m,_-y).normalize(),i)s[4].setComponents(l,u,f,C).normalize(),s[5].setComponents(A-l,d-u,g-f,_-C).normalize();else if(s[4].setComponents(A-l,d-u,g-f,_-C).normalize(),e===Pn)s[5].setComponents(A+l,d+u,g+f,_+C).normalize();else if(e===Hr)s[5].setComponents(l,u,f,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=cC.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oc.x=s.normal.x>0?t.max.x:t.min.x,Oc.y=s.normal.y>0?t.max.y:t.min.y,Oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new se,rl=class n{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new mi),i[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var jr=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new se,Eh=new Zr,Gc=new ni,kc=new U,pa=class extends hn{constructor(t=new Lt,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,t.ray.intersectsSphere(Gc)===!1)return;_d.copy(s).invert(),Eh.copy(t.ray).applyMatrix4(_d);let a=r/s.getMaxScaleOnAxis(),l=a*a,A=i.index,h=i.attributes.position;if(A!==null){let u=Math.max(0,o.start),d=Math.min(A.count,o.start+o.count);for(let p=u,m=d;p<m;p++){let f=A.getX(p);kc.fromBufferAttribute(h,f),Ed(kc,f,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,m=d;p<m;p++)kc.fromBufferAttribute(h,p),Ed(kc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ed(n,t,e,i,s,r,o){let a=Eh.distanceSqToPoint(n);if(a<e){let l=new U;Eh.closestPointToPoint(n,l),l.applyMatrix4(i);let A=s.ray.origin.distanceTo(l);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ga=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Te,this.minFilter=Te,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this}},us=class extends Ye{constructor(t=[],e,i,s,r,o,a,l,A,c,h,u){super(null,o,a,l,A,c,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ma=class extends us{constructor(t,e,i,s,r,o){super(t,e,i,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ei,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$r=class extends us{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,Ci),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ia=class extends Ye{constructor(t=[],e=Ci,i,s,r,o,a,l,A,c){super(t,e,i,s,r,o,a,l,A,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},un=class extends Ye{constructor(t,e,i,s,r,o,a,l,A){super(t,e,i,s,r,o,a,l,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Ye{constructor(t,e,i=ri,s,r,o,a=Te,l=Te,A,c=di,h=1){if(c!==di&&c!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,l,c,i,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends Vi{constructor(t,e=ri,i=Ci,s,r,o=Te,a=Te,l,A=di){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,r,o,a,l,A),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ca=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class n extends Lt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],A=[],c=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(A,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2));function p(m,f,g,x,y,C,_,E,I,M,B){let v=C/I,S=_/M,b=C/2,w=_/2,D=E/2,L=I+1,F=M+1,Q=0,O=0,G=new U;for(let k=0;k<F;k++){let q=k*S-w;for(let j=0;j<L;j++){let at=j*v-b;G[m]=at*x,G[f]=q*y,G[g]=D,A.push(G.x,G.y,G.z),G[m]=0,G[f]=0,G[g]=E>0?1:-1,c.push(G.x,G.y,G.z),h.push(j/I),h.push(1-k/M),Q+=1}}for(let k=0;k<M;k++)for(let q=0;q<I;q++){let j=u+q+L*k,at=u+q+L*(k+1),K=u+(q+1)+L*(k+1),z=u+(q+1)+L*k;l.push(j,at,z),l.push(at,K,z),O+=6}a.addGroup(d,O,B),d+=O,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ya=class n extends Lt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],A=new U,c=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;A.x=t*Math.cos(d),A.y=t*Math.sin(d),o.push(A.x,A.y,A.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class n extends Lt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let A=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],u=[],d=[],p=0,m=[],f=i/2,g=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function x(){let C=new U,_=new U,E=0,I=(e-t)/i;for(let M=0;M<=r;M++){let B=[],v=M/r,S=v*(e-t)+t;for(let b=0;b<=s;b++){let w=b/s,D=w*l+a,L=Math.sin(D),F=Math.cos(D);_.x=S*L,_.y=-v*i+f,_.z=S*F,h.push(_.x,_.y,_.z),C.set(L,I,F).normalize(),u.push(C.x,C.y,C.z),d.push(w,1-v),B.push(p++)}m.push(B)}for(let M=0;M<s;M++)for(let B=0;B<r;B++){let v=m[B][M],S=m[B+1][M],b=m[B+1][M+1],w=m[B][M+1];(t>0||B!==0)&&(c.push(v,S,w),E+=3),(e>0||B!==r-1)&&(c.push(S,b,w),E+=3)}A.addGroup(g,E,0),g+=E}function y(C){let _=p,E=new Tt,I=new U,M=0,B=C===!0?t:e,v=C===!0?1:-1;for(let b=1;b<=s;b++)h.push(0,f*v,0),u.push(0,v,0),d.push(.5,.5),p++;let S=p;for(let b=0;b<=s;b++){let D=b/s*l+a,L=Math.cos(D),F=Math.sin(D);I.x=B*F,I.y=f*v,I.z=B*L,h.push(I.x,I.y,I.z),u.push(0,v,0),E.x=L*.5+.5,E.y=F*.5*v+.5,d.push(E.x,E.y),p++}for(let b=0;b<s;b++){let w=_+b,D=S+b;C===!0?c.push(D,D+1,w):c.push(D+1,D,w),M+=3}A.addGroup(g,M,C===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,A;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),A=i[s]-o,A<0)a=s+1;else if(A>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,d=(o-c)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new se;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let A=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=A&&(A=c,i.set(1,0,0)),h<=A&&(A=h,i.set(0,1,0)),u<=A&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_a=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=A-this.aY;l=u*c-d*h+this.aX,A=u*h+d*c+this.aY}return i.set(l,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends _a{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,A){s(o,a,A*(a-r),A*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,A,c,h){let u=(o-r)/A-(a-r)/(A+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+h)+(l-a)/h;u*=c,d*=c,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Md=new U,vd=new U,ph=new tu,gh=new tu,mh=new tu,zn=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let A,c;this.closed||a>0?A=s[(a-1)%r]:(vd.subVectors(s[0],s[1]).add(s[0]),A=vd);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Md.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Md),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(A.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),f<1e-4&&(f=m),ph.initNonuniformCatmullRom(A.x,h.x,u.x,c.x,p,m,f),gh.initNonuniformCatmullRom(A.y,h.y,u.y,c.y,p,m,f),mh.initNonuniformCatmullRom(A.z,h.z,u.z,c.z,p,m,f)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(A.x,h.x,u.x,c.x,this.tension),gh.initCatmullRom(A.y,h.y,u.y,c.y,this.tension),mh.initCatmullRom(A.z,h.z,u.z,c.z,this.tension));return i.set(ph.calc(l),gh.calc(l),mh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function lC(n,t){let e=1-n;return e*e*t}function AC(n,t){return 2*(1-n)*n*t}function hC(n,t){return n*n*t}function aa(n,t,e,i){return lC(n,t)+AC(n,e)+hC(n,i)}function uC(n,t){let e=1-n;return e*e*e*t}function fC(n,t){let e=1-n;return 3*e*e*n*t}function dC(n,t){return 3*(1-n)*n*n*t}function pC(n,t){return n*n*n*t}function ca(n,t,e,i,s){return uC(n,t)+fC(n,e)+dC(n,i)+pC(n,s)}var al=class extends kn{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends kn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y),ca(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends kn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends kn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends kn{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(aa(t,s.x,r.x,o.x),aa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends kn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(aa(t,s.x,r.x,o.x),aa(t,s.y,r.y,o.y),aa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],A=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Bd(a,l.x,A.x,c.x,h.x),Bd(a,l.y,A.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},gC=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:zn,CubicBezierCurve:al,CubicBezierCurve3:cl,EllipseCurve:_a,LineCurve:ll,LineCurve3:Al,QuadraticBezierCurve:hl,QuadraticBezierCurve3:Ea,SplineCurve:ul});var Vs=class n extends Lt{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],A=[],c=1/e,h=new U,u=new Tt,d=new U,p=new U,m=new U,f=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-f,d.z=g*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:f=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-f,d.z=g*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let x=0;x<=e;x++){let y=i+x*c*s,C=Math.sin(y),_=Math.cos(y);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*C,h.y=t[E].y,h.z=t[E].x*_,o.push(h.x,h.y,h.z),u.x=x/e,u.y=E/(t.length-1),a.push(u.x,u.y);let I=l[3*E+0]*C,M=l[3*E+1],B=l[3*E+0]*_;A.push(I,M,B)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let C=y+x*t.length,_=C,E=C+t.length,I=C+t.length+1,M=C+1;r.push(_,E,M),r.push(I,M,E)}this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("uv",new It(a,2)),this.setAttribute("normal",new It(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class n extends Lt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),A=a+1,c=l+1,h=t/a,u=e/l,d=[],p=[],m=[],f=[];for(let g=0;g<c;g++){let x=g*u-o;for(let y=0;y<A;y++){let C=y*h-r;p.push(C,-x,0),m.push(0,0,1),f.push(y/a),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let y=x+A*g,C=x+A*(g+1),_=x+1+A*(g+1),E=x+1+A*g;d.push(y,C,E),d.push(C,_,E)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(m,3)),this.setAttribute("uv",new It(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ii=class n extends Lt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],A=[],c=[],h=t,u=(e-t)/s,d=new U,p=new Tt;for(let m=0;m<=s;m++){for(let f=0;f<=i;f++){let g=r+f/i*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),A.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let m=0;m<s;m++){let f=m*(i+1);for(let g=0;g<i;g++){let x=g+f,y=x,C=x+i+1,_=x+i+2,E=x+1;a.push(y,C,E),a.push(C,_,E)}}this.setIndex(a),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(A,3)),this.setAttribute("uv",new It(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class n extends Lt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),A=0,c=[],h=new U,u=new U,d=[],p=[],m=[],f=[];for(let g=0;g<=i;g++){let x=[],y=g/i,C=o+y*a,_=t*Math.cos(C),E=Math.sqrt(t*t-_*_),I=0;g===0&&o===0?I=.5/e:g===i&&l===Math.PI&&(I=-.5/e);for(let M=0;M<=e;M++){let B=M/e,v=s+B*r;h.x=-E*Math.cos(v),h.y=_,h.z=E*Math.sin(v),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(B+I,1-y),x.push(A++)}c.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let y=c[g][x+1],C=c[g][x],_=c[g+1][x],E=c[g+1][x+1];(g!==0||o>0)&&d.push(y,C,E),(g!==i-1||l<Math.PI)&&d.push(C,_,E)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(m,3)),this.setAttribute("uv",new It(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ks=class n extends Lt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],A=[],c=[],h=[],u=new U,d=new U,p=new U;for(let m=0;m<=i;m++){let f=o+m/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),A.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(g/s),h.push(m/i)}}for(let m=1;m<=i;m++)for(let f=1;f<=s;f++){let g=(s+1)*m+f-1,x=(s+1)*(m-1)+f-1,y=(s+1)*(m-1)+f,C=(s+1)*m+f;l.push(g,x,C),l.push(x,y,C)}this.setIndex(l),this.setAttribute("position",new It(A,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var si=class n extends Lt{constructor(t=new Ea(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,A=new Tt,c=new U,h=[],u=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function m(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),x(),g()}function f(y){c=t.getPointAt(y/e,c);let C=o.normals[y],_=o.binormals[y];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,M=Math.sin(I),B=-Math.cos(I);l.x=B*C.x+M*_.x,l.y=B*C.y+M*_.y,l.z=B*C.z+M*_.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let C=1;C<=s;C++){let _=(s+1)*(y-1)+(C-1),E=(s+1)*y+(C-1),I=(s+1)*y+C,M=(s+1)*(y-1)+C;p.push(_,E,M),p.push(E,I,M)}}function x(){for(let y=0;y<=e;y++)for(let C=0;C<=s;C++)A.x=y/e,A.y=C/s,d.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new gC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Sd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Sd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mC(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Ip={clone:ar,merge:Cn},IC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IC,this.fragmentShader=xC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=mC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fl=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ys=class extends to{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Se=class extends ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var we=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},eo=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=t,a=2*e-i;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*i-e;break;case _h:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let A=(i-e)*.5,c=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,x=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,y=(-1-d)*f+(1.5+d)*m+.5*p,C=d*f-d*m;for(let _=0;_!==a;++_)r[_]=g*o[c+_]+x*o[A+_]+y*o[l+_]+C*o[h+_];return r}},gl=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=(i-e)/(s-e),h=1-c;for(let u=0;u!==a;++u)r[u]=o[A+u]*h+o[l+u]*c;return r}},ml=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends fs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-e)/(s-e),m=1-p;for(let f=0;f!==a;++f)r[f]=o[A+f]*m+o[l+f]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[A+p],f=o[l+p],g=d*u+p*2,x=h[g],y=h[g+1],C=t*u+p*2,_=c[C],E=c[C+1],I=yC(i,e,x,_,s);r[p]=xp(I,m,y,E,f)}return r}};function xp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function CC(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function yC(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=xp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=CC(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zc(t.settings)&&(i.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Yc:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Yc;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zc(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zc(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sx(s))for(let a=0,l=s.length;a!==l;++a){let A=s[a];if(isNaN(A)){$t("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,A=t[a],c=t[a+1];if(A!==c&&(a!==1||A!==t[0]))if(s)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=e[h+p];if(m!==e[u+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,A=0;A!==i;++A)e[l+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=nl;var ds=class extends Ln{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=la;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="color";var Cl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="number";var yl=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),A=t*a;for(let c=A+a;A!==c;A+=4)xe.slerpFlat(r,0,o,A-a,o,A,l);return r}},Ma=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Ln{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=la;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="vector";var Gr={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Td(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Td(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Td(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var El=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return A.push(c,h),this},this.removeHandler=function(c){let h=A.indexOf(c);return h!==-1&&A.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=A.length;h<u;h+=2){let d=A[h],p=A[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new El,Ki=class{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Mh=class extends Error{constructor(t,e){super(t),this.response=e}},Ws=class extends Ki{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Gr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Gi[t]!==void 0){Gi[t].push({onLoad:e,onProgress:i,onError:s});return}Gi[t]=[],Gi[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let c=Gi[t],h=A.body.getReader(),u=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,m=0,f=new ReadableStream({start(g){x();function x(){h.read().then(({done:y,value:C})=>{if(y)g.close();else{m+=C.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let E=0,I=c.length;E<I;E++){let M=c[E];M.onProgress&&M.onProgress(_)}g.enqueue(C),x()}},y=>{g.error(y)})}}});return new Response(f)}else throw new Mh(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(l){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return A.json();default:if(a==="")return A.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return A.arrayBuffer().then(p=>d.decode(p))}}}).then(A=>{Gr.add(`file:${t}`,A);let c=Gi[t];delete Gi[t];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onLoad&&d.onLoad(A)}}).catch(A=>{let c=Gi[t];if(c===void 0)throw this.manager.itemError(t),A;delete Gi[t];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onError&&d.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,Ml=class extends Ki{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Gr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Nr.get(o);h===void 0&&(h=[],Nr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Vr("img");function l(){c(),e&&e(this);let h=Nr.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function A(h){c(),s&&s(h),Gr.remove(`image:${t}`);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var qs=class extends Ki{constructor(t){super(t)}load(t,e,i,s){let r=new Ye,o=new Ml(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},va=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ba=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new se,Rd=new U,Dd=new U,vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=te,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hc=new U,Vc=new xe,fi=new U,Yi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hc,Vc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Vc,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Hc,Vc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Vc,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new U,Qd=new Tt,Fd=new Tt,Mn=class extends Yi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,Fd),e.subVectors(Fd,Qd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ra*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/A,s*=o.width/l,i*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends Yi{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends vl{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Xs=class extends Hs{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ur=-90,Pr=1,no=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ur,Pr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Ur,Pr,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Ur,Pr,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Ur,Pr,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Ur,Pr,t,e);l.layers=this.layers,this.add(l);let A=new Mn(Ur,Pr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let A of e)this.remove(A);if(t===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,A,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",_C=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",EC="[^"+nu.replace("\\.","")+"]",MC=/((?:WC+[\/:])*)/.source.replace("WC",iu),vC=/(WCOD+)?/.source.replace("WCOD",EC),BC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),SC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),wC=new RegExp("^"+MC+vC+BC+SC+"$"),bC=["material","materials","bones","map"],Kc=["__proto__","constructor","prototype"],Bh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_C,"")}static parseTrackName(t){let e=wC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bC.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kc.includes(i)||Kc.includes(e.objectIndex)||Kc.includes(s)||Kc.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let A=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(A!==void 0){if(t[A]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Bh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZS=new Float32Array(1);var Ld=new se,ba=class{constructor(t,e,i=0,s=1/0){this.ray=new Zr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(t,e=!0,i=[]){return Sh(t,this,i,e),i.sort(Nd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,i,e);return i.sort(Nd),i}};function Nd(n,t){return n.distance-t.distance}function Sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}var wh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},Ud=new Tt,Ta=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ud.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ud).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function su(n,t,e,i){let s=TC(i);switch(e){case Vh:return n*t;case Ve:return n*t/s.components*s.byteLength;case Rl:return n*t/s.components*s.byteLength;case ln:return n*t*2/s.components*s.byteLength;case Dl:return n*t*2/s.components*s.byteLength;case er:return n*t*3/s.components*s.byteLength;case en:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case ms:case qi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Ji:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:case nr:return Math.max(n,16)*Math.max(t,8)/4;case lo:case Is:return Math.max(n,8)*Math.max(t,8)/2;case Ao:case ir:case ho:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xs:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cs:case Wl:case po:return Math.ceil(n/4)*Math.ceil(t/4)*16;case go:case mo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case or:case Io:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function TC(n){switch(n){case te:case zh:return{byteLength:1,components:1};case Wi:case Hh:case tn:return{byteLength:2,components:1};case bl:case Tl:return{byteLength:2,components:4};case ri:case wl:case Je:return{byteLength:4,components:1};case ao:case co:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function LC(n){let t=new WeakMap;function e(l,A){let c=l.array,h=l.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(A,d),n.bufferData(A,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,A,c){let h=A.array,u=A.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,h);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let m=u[d],f=u[p];f.start<=m.start+m.count+1?m.count=Math.max(m.count,f.start+f.count-m.start):(++d,u[d]=f)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let f=u[p];n.bufferSubData(c,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(l,A){return l.start-A.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let A=t.get(l);A&&(n.deleteBuffer(A.buffer),t.delete(l))}function a(l,A){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,A));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,A),c.version=l.version}}return{get:r,remove:o,update:a}}var NC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UC=`#ifdef USE_ALPHAHASH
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
#endif`,PC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zC=`#ifdef USE_AOMAP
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
#endif`,HC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VC=`#ifdef USE_BATCHING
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
#endif`,KC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JC=`#ifdef USE_IRIDESCENCE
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
#endif`,XC=`#ifdef USE_BUMPMAP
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
#endif`,ZC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$C=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,oy=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,Ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sy=`#ifdef USE_ANISOTROPY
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Qy=`uniform sampler2D dfgLUT;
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
}`,Fy=`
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,Yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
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
}`,z_=`#if DEPTH_PACKING == 3200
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
}`,H_=`#define DISTANCE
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
}`,V_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,Z_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,tE=`#define MATCAP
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
}`,eE=`#define NORMAL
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
}`,nE=`#define NORMAL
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
}`,iE=`#define PHONG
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
}`,sE=`#define PHONG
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
}`,rE=`#define STANDARD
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
}`,oE=`#define STANDARD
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
}`,aE=`#define TOON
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
}`,cE=`#define TOON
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
}`,lE=`uniform float size;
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
}`,AE=`uniform vec3 diffuse;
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
}`,hE=`#include <common>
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
}`,uE=`uniform vec3 color;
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
}`,fE=`uniform float rotation;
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
}`,dE=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:NC,alphahash_pars_fragment:UC,alphamap_fragment:PC,alphamap_pars_fragment:OC,alphatest_fragment:GC,alphatest_pars_fragment:kC,aomap_fragment:zC,aomap_pars_fragment:HC,batching_pars_vertex:VC,batching_vertex:KC,begin_vertex:YC,beginnormal_vertex:WC,bsdfs:qC,iridescence_fragment:JC,bumpmap_pars_fragment:XC,clipping_planes_fragment:ZC,clipping_planes_pars_fragment:jC,clipping_planes_pars_vertex:$C,clipping_planes_vertex:ty,color_fragment:ey,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:sy,common:ry,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:cy,emissivemap_fragment:ly,emissivemap_pars_fragment:Ay,colorspace_fragment:hy,colorspace_pars_fragment:uy,envmap_fragment:fy,envmap_common_pars_fragment:dy,envmap_pars_fragment:py,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Sy,envmap_vertex:my,fog_vertex:Iy,fog_pars_vertex:xy,fog_fragment:Cy,fog_pars_fragment:yy,gradientmap_pars_fragment:_y,lightmap_pars_fragment:Ey,lights_lambert_fragment:My,lights_lambert_pars_fragment:vy,lights_pars_begin:By,lights_toon_fragment:wy,lights_toon_pars_fragment:by,lights_phong_fragment:Ty,lights_phong_pars_fragment:Ry,lights_physical_fragment:Dy,lights_physical_pars_fragment:Qy,lights_fragment_begin:Fy,lights_fragment_maps:Ly,lights_fragment_end:Ny,lightprobes_pars_fragment:Uy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Oy,logdepthbuf_pars_vertex:Gy,logdepthbuf_vertex:ky,map_fragment:zy,map_pars_fragment:Hy,map_particle_fragment:Vy,map_particle_pars_fragment:Ky,metalnessmap_fragment:Yy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:qy,morphcolor_vertex:Jy,morphnormal_vertex:Xy,morphtarget_pars_vertex:Zy,morphtarget_vertex:jy,normal_fragment_begin:$y,normal_fragment_maps:t_,normal_pars_fragment:e_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:c_,opaque_fragment:l_,packing:A_,premultiplied_alpha_fragment:h_,project_vertex:u_,dithering_fragment:f_,dithering_pars_fragment:d_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:g_,shadowmap_pars_fragment:m_,shadowmap_pars_vertex:I_,shadowmap_vertex:x_,shadowmask_pars_fragment:C_,skinbase_vertex:y_,skinning_pars_vertex:__,skinning_vertex:E_,skinnormal_vertex:M_,specularmap_fragment:v_,specularmap_pars_fragment:B_,tonemapping_fragment:S_,tonemapping_pars_fragment:w_,transmission_fragment:b_,transmission_pars_fragment:T_,uv_pars_fragment:R_,uv_pars_vertex:D_,uv_vertex:Q_,worldpos_vertex:F_,background_vert:L_,background_frag:N_,backgroundCube_vert:U_,backgroundCube_frag:P_,cube_vert:O_,cube_frag:G_,depth_vert:k_,depth_frag:z_,distance_vert:H_,distance_frag:V_,equirect_vert:K_,equirect_frag:Y_,linedashed_vert:W_,linedashed_frag:q_,meshbasic_vert:J_,meshbasic_frag:X_,meshlambert_vert:Z_,meshlambert_frag:j_,meshmatcap_vert:$_,meshmatcap_frag:tE,meshnormal_vert:eE,meshnormal_frag:nE,meshphong_vert:iE,meshphong_frag:sE,meshphysical_vert:rE,meshphysical_frag:oE,meshtoon_vert:aE,meshtoon_frag:cE,points_vert:lE,points_frag:AE,shadow_vert:hE,shadow_frag:uE,sprite_vert:fE,sprite_frag:dE},ka=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:js});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Ne&&(e.minFilter=he),new no(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new no(1,10,null),this._boxMesh=new Xt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ci||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(n,t,e){return new ka(n,{minFilter:Ne,generateMipmaps:t,type:tn,colorSpace:ks,depthBuffer:e})}function yo(n,t,e){return new Fe({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:$e,blending:js,depthTest:!1,depthWrite:!1})}function yp(n){return yo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _p(n){return yo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pE=256,Ep=256,gE=512,au=class{constructor(t){this._cubeMapGenerator=new Zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Pa(6/r),16),pE),a=Math.min(2*o,Ep),l=2/a,A=2/o,c=Math.max(Math.sqrt(Math.max(r*r-A*A/3-l*l/6,0)),.25*A);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=jl(o,!1,!1),i.texture.minFilter=he);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mE());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pa(s),Ep),gE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mE(){return yo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ei={basic:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Cn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Cn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Cn([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Cn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Cn([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Cn([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Cn([Rt.common,Rt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Cn([Rt.lights,Rt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ei.physical={uniforms:Cn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Jl={r:0,b:0,g:0},IE=new se,Hp=new ie;Hp.set(-1,0,0,0,1,0,0,0,1);function xE(n,t,e,i,s,r){let o=new Mt(0),a=s===!0?0:1,l,A,c=null,h=0,u=null,d=new WeakMap,p=null;function m(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let I=E.mapping;(I===Ci||I===gs||I===La||I===Na)&&_.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(_):E=t.get(E)}return E}function f(_){let E=_.background,I=d.get(_);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},d.set(_,I));let M=_.backgroundBlurriness;if(I.texture!==E||I.version!==E.pmremVersion||I.blurriness!==M){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new au(n)),I.renderTarget=p.fromTexture(E,M,I.renderTarget),I.texture!==E&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),E.addEventListener("dispose",I.onTextureDispose),I.texture=E),I.version=E.pmremVersion,I.blurriness=M}return I.renderTarget.texture}function g(_){let E=!1,I=m(_);I===null?y(o,a):I&&I.isColor&&(y(I,1),E=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,E){let I=m(E);I&&I.isCubeTexture?(A===void 0&&(A=new Xt(new vn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ar(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(M,B,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(IE.makeRotationFromEuler(E.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(Hp),A.material.toneMapped=ge.getTransfer(I.colorSpace)!==Be,(c!==I||h!==I.version||u!==n.toneMapping)&&(A.material.needsUpdate=!0,c=I,h=I.version,u=n.toneMapping),A.layers.enableAll(),_.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Xt(new fn(2,2),new Fe({name:"BackgroundMaterial",uniforms:ar(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ge.getTransfer(I.colorSpace)!==Be,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(c!==I||h!==I.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=I,h=I.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function y(_,E){_.getRGB(Jl,eu(n)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,E,r)}function C(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),a=E,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,y(o,a)},render:g,addToRenderList:x,dispose:C}}function CE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,b,w,D,L){let F=!1,Q=h(S,D,w,b);r!==Q&&(r=Q,A(r.object)),F=d(S,D,w,L),F&&p(S,D,w,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,C(S,b,w,D),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function A(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function h(S,b,w,D){let L=D.wireframe===!0,F=i[b.id];F===void 0&&(F={},i[b.id]=F);let Q=S.isInstancedMesh===!0?S.id:0,O=F[Q];O===void 0&&(O={},F[Q]=O);let G=O[w.id];G===void 0&&(G={},O[w.id]=G);let k=G[L];return k===void 0&&(k=u(l()),G[L]=k),k}function u(S){let b=[],w=[],D=[];for(let L=0;L<e;L++)b[L]=0,w[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:w,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,b,w,D){let L=r.attributes,F=b.attributes,Q=0,O=w.getAttributes();for(let G in O)if(O[G].location>=0){let q=L[G],j=F[G];if(j===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),q===void 0||q.attribute!==j||j&&q.data!==j.data)return!0;Q++}return r.attributesNum!==Q||r.index!==D}function p(S,b,w,D){let L={},F=b.attributes,Q=0,O=w.getAttributes();for(let G in O)if(O[G].location>=0){let q=F[G];q===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let j={};j.attribute=q,q&&q.data&&(j.data=q.data),L[G]=j,Q++}r.attributes=L,r.attributesNum=Q,r.index=D}function m(){let S=r.newAttributes;for(let b=0,w=S.length;b<w;b++)S[b]=0}function f(S){g(S,0)}function g(S,b){let w=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;w[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),L[S]!==b&&(n.vertexAttribDivisor(S,b),L[S]=b)}function x(){let S=r.newAttributes,b=r.enabledAttributes;for(let w=0,D=b.length;w<D;w++)b[w]!==S[w]&&(n.disableVertexAttribArray(w),b[w]=0)}function y(S,b,w,D,L,F,Q){Q===!0?n.vertexAttribIPointer(S,b,w,L,F):n.vertexAttribPointer(S,b,w,D,L,F)}function C(S,b,w,D){m();let L=D.attributes,F=w.getAttributes(),Q=b.defaultAttributeValues;for(let O in F){let G=F[O];if(G.location>=0){let k=L[O];if(k===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let q=k.normalized,j=k.itemSize,at=t.get(k);if(at===void 0)continue;let K=at.buffer,z=at.type,J=at.bytesPerElement,Z=z===n.INT||z===n.UNSIGNED_INT||k.gpuType===wl;if(k.isInterleavedBufferAttribute){let Y=k.data,$=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Ct=k.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct,Y.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<G.locationSize;ct++)f(G.location+ct);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ct=0;ct<G.locationSize;ct++)y(G.location+ct,j/G.locationSize,z,q,$*J,(Ct+j/G.locationSize*ct)*J,Z)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)g(G.location+Y,k.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<G.locationSize;Y++)f(G.location+Y);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Y=0;Y<G.locationSize;Y++)y(G.location+Y,j/G.locationSize,z,q,j*J,j/G.locationSize*Y*J,Z)}}else if(Q!==void 0){let q=Q[O];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(G.location,q);break;case 3:n.vertexAttrib3fv(G.location,q);break;case 4:n.vertexAttrib4fv(G.location,q);break;default:n.vertexAttrib1fv(G.location,q)}}}}x()}function _(){B();for(let S in i){let b=i[S];for(let w in b){let D=b[w];for(let L in D){let F=D[L];for(let Q in F)c(F[Q].object),delete F[Q];delete D[L]}}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let b=i[S.id];for(let w in b){let D=b[w];for(let L in D){let F=D[L];for(let Q in F)c(F[Q].object),delete F[Q];delete D[L]}}delete i[S.id]}function I(S){for(let b in i){let w=i[b];for(let D in w){let L=w[D];if(L[S.id]===void 0)continue;let F=L[S.id];for(let Q in F)c(F[Q].object),delete F[Q];delete L[S.id]}}}function M(S){for(let b in i){let w=i[b],D=S.isInstancedMesh===!0?S.id:0,L=w[D];if(L!==void 0){for(let F in L){let Q=L[F];for(let O in Q)c(Q[O].object),delete Q[O];delete L[F]}delete w[D],Object.keys(w).length===0&&delete i[b]}}}function B(){v(),o=!0,r!==s&&(r=s,A(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:v,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:f,disableUnusedAttributes:x}}function yE(n,t,e){let i;function s(l){i=l}function r(l,A){n.drawArrays(i,l,A),e.update(A,i,1)}function o(l,A,c){c!==0&&(n.drawArraysInstanced(i,l,A,c),e.update(A,i,c))}function a(l,A,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,A,0,c);let u=0;for(let d=0;d<c;d++)u+=A[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _E(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==en&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let M=I===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==te&&I!==Je&&!M&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",c=l(A);c!==A&&(jt("WebGLRenderer:",A,"not supported, using",c,"instead."),A=c);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:C,maxSamples:_,samples:E}}function EE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ti,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,f=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!f)r?c(null):A();else{let x=r?0:i,y=x*4,C=g.clippingState||null;l.value=C,C=c(p,u,y,d);for(let _=0;_!==y;++_)C[_]=e[_];g.clippingState=C,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function A(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,u,d,p){let m=h!==null?h.length:0,f=null;if(m!==0){if(f=l.value,p!==!0||f===null){let g=d+m*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,C=d;y!==m;++y,C+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(f,C),f[C+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,f}}var Mp=256,ME=3,vE=20,Vp=256,Kp=16,BE=3,SE=new U,wE=new Mt,$l=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=SE}=r,l=this._renderer;this._setSize(o);let A=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(wE));let f=new no(i,s,c);return f.position.copy(a),f.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mp,Pa(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===gs?this._setSize(t.image.length===0?Mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),i=Math.log2(t)-ME;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bE(),this._integrationMaterial=TE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-BE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=RE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function bE(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function TE(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function RE(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vE}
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
	`)}function DE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===La||d===Na)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let m=new ka(p.height);return m.fromEquirectangularTexture(n,u),t.set(u,m),u.addEventListener("dispose",A),a(m.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===La||d===Na,m=d===Ci||d===gs;if(p||m){let f=e.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new $l(n)),f=p?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let x=u.image;return p&&x&&x.height>0||m&&x&&l(x)?(i===null&&(i=new $l(n)),f=p?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",c),f.texture):null}}}return u}function a(u,d){return d===La?u.mapping=Ci:d===Na&&(u.mapping=gs),u}function l(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p}function A(u){let d=u.target;d.removeEventListener("dispose",A);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function QE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&On("WebGLRenderer: "+i+" extension not supported."),s}}}function FE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function A(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(p){let m=p.attributes;for(let f in m)t.update(m[f],n.ARRAY_BUFFER)}function h(p){let m=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let x=m!==null?m.count:f.count-1,y=f.count>=65535?Xr:hs,C=new y(Math.ceil(x/3)*6,1),_=C.array;if(m!==null){let I=m.array;g=m.version;for(let M=0,B=0;M<x;M+=3){let v=I[M+0],S=I[M+1],b=I[M+2];_[B++]=v,_[B++]=S,_[B++]=S,_[B++]=b,_[B++]=b,_[B++]=v}}else{g=f.version;for(let I=0,M=0;I<x;I+=3){let B=I+0,v=I+1,S=I+2;_[M++]=B,_[M++]=v,_[M++]=v,_[M++]=S,_[M++]=S,_[M++]=B}}C.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,C)}function u(p){let m=r.get(p);if(m){let f=p.index;f!==null&&m.version<f.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let m=s[p].deref();m!==void 0&&l(m)}}return{get:A,update:c,getWireframeAttribute:u,dispose:d}}function LE(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function A(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*o,d),e.update(u,i,d))}function c(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let m=0;for(let f=0;f<d;f++)m+=u[f];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=A,this.renderMultiDraw=c}function NE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function UE(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let A=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let B=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let C=a.attributes.position.count*y,_=1;C>t.maxTextureSize&&(_=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let E=new Float32Array(C*_*4*h),I=new ha(E,C,_,h);I.type=Je,I.needsUpdate=!0;let M=y*4;for(let v=0;v<h;v++){let S=f[v],b=g[v],w=x[v],D=C*_*4*v;for(let L=0;L<S.count;L++){let F=L*M;d===!0&&(s.fromBufferAttribute(S,L),E[D+F+0]=s.x,E[D+F+1]=s.y,E[D+F+2]=s.z,E[D+F+3]=0),p===!0&&(s.fromBufferAttribute(b,L),E[D+F+4]=s.x,E[D+F+5]=s.y,E[D+F+6]=s.z,E[D+F+7]=0),m===!0&&(s.fromBufferAttribute(w,L),E[D+F+8]=s.x,E[D+F+9]=s.y,E[D+F+10]=s.z,E[D+F+11]=w.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Tt(C,_)},i.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<A.length;m++)d+=A[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",A)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function PE(n,t,e,i,s){let r=new WeakMap;function o(A){let c=s.render.frame,h=A.geometry,u=t.get(A,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",l)===!1&&A.addEventListener("dispose",l),r.get(A)!==c&&(e.update(A.instanceMatrix,n.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,n.ARRAY_BUFFER),r.set(A,c))),A.isSkinnedMesh){let d=A.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function l(A){let c=A.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var OE={[Qh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function GE(n,t,e,i,s,r){let o=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,A=null,c=new Lt;c.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new It([0,2,0,0,2,0],2));let h=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(c,h),d=new Sa(-1,1,1,-1,0,1),p=null,m=null,f=!1,g,x=null,y=[],C=!1,_=performance.now();this.setSize=function(E,I){o.setSize(E,I),a!==null&&a.setSize(E,I),l!==null&&l.setSize(E,I);for(let M=0;M<y.length;M++){let B=y[M];B.setSize&&B.setSize(E,I)}},this.setEffects=function(E){y=E,C=y.length>0&&y[0].isRenderPass===!0;let I=o.width,M=o.height;y.length>0&&a===null&&(a=new An(I,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new An(I,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&y.some(v=>v.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&A===null&&(A=new Vi(I,M),r===!0&&(A.format=yi,A.type=tr)),o.dispose(),o.depthTexture=B?A:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let v=0;v<y.length;v++){let S=y[v];S.setSize&&S.setSize(I,M),B&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(A)}},this.begin=function(E,I){if(f||E.toneMapping===xi&&y.length===0)return!1;if(x=I,I!==null){let M=I.width,B=I.height;(o.width!==M||o.height!==B)&&this.setSize(M,B)}return C===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=xi,!0},this.hasRenderPass=function(){return C},this.end=function(E){E.toneMapping=g,f=!0;let I=performance.now(),M=(I-_)/1e3;_=I;let B=o,v=a;for(let S=0;S<y.length;S++){let b=y[S];b.enabled!==!1&&(b.render(E,v,B,M),b.needsSwap!==!1&&(B=v,v=v===a?l:a))}if(p!==E.outputColorSpace||m!==E.toneMapping){p=E.outputColorSpace,m=E.toneMapping,h.defines={},ge.getTransfer(p)===Be&&(h.defines.SRGB_TRANSFER="");let S=OE[m];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(x),E.render(u,d),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A!==null&&A.dispose(),c.dispose(),h.dispose()}}var Yp=new Ye,Wp=new Vi(1,1),qp=new xa(1),Jp=new ha,Xp=new Wr,Zp=new Ia,vp=[],Bp=[],Sp=new Float32Array(16),wp=new Float32Array(9),bp=new Float32Array(4);function _o(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eA(n,t){let e=Bp[t];e===void 0&&(e=new Int32Array(t),Bp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function HE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function VE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function KE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),rn(e,i)}}function YE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;wp.set(i),n.uniformMatrix3fv(this.addr,!1,wp),rn(e,i)}}function WE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Sp.set(i),n.uniformMatrix4fv(this.addr,!1,Sp),rn(e,i)}}function qE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function JE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function XE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function ZE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function jE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function tM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function nA(n){return n.version===0&&(n.compareFunction=qh,n.needsUpdate=!0),n}function nM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nA(Wp):r=Yp,e.setTexture2D(t||r,s)}function iM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xp,s)}function sM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nA(qp):r=Zp,e.setTextureCube(t||r,s)}function rM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jp,s)}function oM(n){switch(n){case 5126:return kE;case 35664:return zE;case 35665:return HE;case 35666:return VE;case 35674:return KE;case 35675:return YE;case 35676:return WE;case 5124:case 35670:return qE;case 35667:case 35671:return JE;case 35668:case 35672:return XE;case 35669:case 35673:return ZE;case 5125:return jE;case 36294:return $E;case 36295:return tM;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function aM(n,t){n.uniform1fv(this.addr,t)}function cM(n,t){let e=_o(t,this.size,2);n.uniform2fv(this.addr,e)}function lM(n,t){let e=_o(t,this.size,3);n.uniform3fv(this.addr,e)}function AM(n,t){let e=_o(t,this.size,4);n.uniform4fv(this.addr,e)}function hM(n,t){let e=_o(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uM(n,t){let e=_o(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fM(n,t){let e=_o(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dM(n,t){n.uniform1iv(this.addr,t)}function pM(n,t){n.uniform2iv(this.addr,t)}function gM(n,t){n.uniform3iv(this.addr,t)}function mM(n,t){n.uniform4iv(this.addr,t)}function IM(n,t){n.uniform1uiv(this.addr,t)}function xM(n,t){n.uniform2uiv(this.addr,t)}function CM(n,t){n.uniform3uiv(this.addr,t)}function yM(n,t){n.uniform4uiv(this.addr,t)}function _M(n,t,e){let i=this.cache,s=t.length,r=eA(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nA(Wp):o=Yp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function EM(n,t,e){let i=this.cache,s=t.length,r=eA(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xp,r[o])}function MM(n,t,e){let i=this.cache,s=t.length,r=eA(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nA(qp):o=Zp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function vM(n,t,e){let i=this.cache,s=t.length,r=eA(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jp,r[o])}function BM(n){switch(n){case 5126:return aM;case 35664:return cM;case 35665:return lM;case 35666:return AM;case 35674:return hM;case 35675:return uM;case 35676:return fM;case 5124:case 35670:return dM;case 35667:case 35671:return pM;case 35668:case 35672:return gM;case 35669:case 35673:return mM;case 5125:return IM;case 36294:return xM;case 36295:return CM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return vM}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=oM(e.type)}},lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BM(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Tp(n,t){n.seq.push(t),n.map[t.id]=t}function SM(n,t,e){let i=n.name,s=i.length;for(ru.lastIndex=0;;){let r=ru.exec(i),o=ru.lastIndex,a=r[1],l=r[2]==="]",A=r[3];if(l&&(a=a|0),A===void 0||A==="["&&o+2===s){Tp(e,A===void 0?new cu(a,n,t):new lu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Au(a),Tp(e,h)),e=h}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);SM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Rp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wM=37297,bM=0;function TM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Dp=new ie;function RM(n){ge._getMatrix(Dp,ge.workingColorSpace,n);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case zr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+TM(n.getShaderSource(t),a)}else return r}function DM(n,t){let e=RM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[Qh]:"Linear",[Fh]:"Reinhard",[Lh]:"Cineon",[Nh]:"ACESFilmic",[Ph]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};function FM(n,t){let e=QM[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new U;function LM(){ge.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function UM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function PM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ga(n){return n!==""}function Fp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(OM,GM)}function GM(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(e)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(n){return n.replace(kM,zM)}function zM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var HM={[Zs]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function VM(n){return HM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KM={[gs]:"ENVMAP_MODE_REFRACTION"};function YM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":KM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WM={[Fa]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function qM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":WM[n.combine]||"ENVMAP_BLENDING_NONE"}function JM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=VM(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=YM(e),h=qM(e),u=NM(e),d=UM(r),p=s.createProgram(),m,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ga).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ga).join(`
`),f.length>0&&(f+=`
`)):(m=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),f=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ce.tonemapping_pars_fragment:"",e.toneMapping!==xi?FM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,DM("linearToOutputTexel",e.outputColorSpace),LM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),o=hu(o),o=Fp(o,e),o=Lp(o,e),a=hu(a),a=Fp(a,e),a=Lp(a,e),o=Np(o),a=Np(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=g+m+o,y=g+f+a,C=Rp(s,s.VERTEX_SHADER,x),_=Rp(s,s.FRAGMENT_SHADER,y);s.attachShader(p,C),s.attachShader(p,_),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(v){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(p)||"",b=s.getShaderInfoLog(C)||"",w=s.getShaderInfoLog(_)||"",D=S.trim(),L=b.trim(),F=w.trim(),Q=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,C,_);else{let G=Qp(s,C,"vertex"),k=Qp(s,_,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+D+`
`+G+`
`+k)}else D!==""?jt("WebGLProgram: Program Info Log:",D):(L===""||F==="")&&(O=!1);O&&(v.diagnostics={runnable:Q,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(C),s.deleteShader(_),I=new Co(s,p),M=PM(s,p)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,wM)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=_,this}var XM=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fu(t),e.set(t,i)),i}},fu=class{constructor(t){this.id=XM++,this.code=t,this.usedTimes=0}};function ZM(n){return n===ln||n===rr||n===or}function jM(n,t,e,i,s,r){let o=new qr,a=new uu,l=new Set,A=[],c=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(I){return l.add(I),I===0?"uv":`uv${I}`}function p(I,M,B,v,S,b){let w=v.fog,D=S.geometry,L=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?v.environment:null,F=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Q=t.get(I.envMap||L,F),O=u[I.type],G=i.precision;I.precision!==null&&(G=i.getMaxPrecision(I.precision),G!==I.precision&&jt("WebGLProgram.getParameters:",I.precision,"not supported, using",G,"instead."));let k=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=k!==void 0?k.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let at,K,z,J;if(O){let wt=Ei[O];at=wt.vertexShader,K=wt.fragmentShader}else{at=I.vertexShader,K=I.fragmentShader;let wt=a.getVertexShaderStage(I),Ae=a.getFragmentShaderStage(I);a.update(I,wt,Ae),z=wt.id,J=Ae.id}let Z=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),$=S.isInstancedMesh===!0,Ct=S.isBatchedMesh===!0,ct=!!I.map,Bt=!!I.matcap,St=!!Q,Dt=St&&Q.isPMREMTexture===!0,vt=!!I.aoMap,Qt=!!I.lightMap,Yt=!!I.bumpMap&&I.wireframe===!1,Ht=!!I.normalMap,_e=!!I.displacementMap,le=!!I.emissiveMap,Ie=!!I.metalnessMap,Zt=!!I.roughnessMap,de=I.anisotropy>0,V=I.clearcoat>0,Me=I.diffuseRoughness>0,oe=I.dispersion>0,Ft=I.retroreflectivity>0,ut=I.iridescence>0,ae=I.sheen>0,Nt=I.transmission>0,qt=de&&!!I.anisotropyMap,N=V&&!!I.clearcoatMap,T=V&&!!I.clearcoatNormalMap,H=V&&!!I.clearcoatRoughnessMap,rt=Me&&!!I.diffuseRoughnessMap,ot=ut&&!!I.iridescenceMap,ft=ut&&!!I.iridescenceThicknessMap,mt=ae&&!!I.sheenColorMap,tt=ae&&!!I.sheenRoughnessMap,X=!!I.specularMap,lt=!!I.specularColorMap,yt=!!I.specularIntensityMap,P=Nt&&!!I.transmissionMap,it=Nt&&!!I.thicknessMap,At=!!I.gradientMap,gt=!!I.alphaMap,xt=I.alphaTest>0,_t=!!I.alphaHash,Wt=!!I.extensions,dt=xi;I.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(dt=n.toneMapping);let ne=Dt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Ot={shaderID:O,shaderType:I.type,shaderName:I.name,vertexShader:at,fragmentShader:K,defines:I.defines,customVertexShaderID:z,customFragmentShaderID:J,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:G,batching:Ct,batchingColor:Ct&&S._colorsTexture!==null,instancing:$,instancingColor:$&&S.instanceColor!==null,instancingMorph:$&&S.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:ct,matcap:Bt,envMap:St,envMapMode:St&&Q.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?ne.length-1:null,envMapSize:Dt?ne[0].width:null,aoMap:vt,lightMap:Qt,bumpMap:Yt,normalMap:Ht,displacementMap:_e,emissiveMap:le,normalMapObjectSpace:Ht&&I.normalMapType===op,normalMapTangentSpace:Ht&&I.normalMapType===xo,packedNormalMap:Ht&&I.normalMapType===xo&&ZM(I.normalMap.format),metalnessMap:Ie,roughnessMap:Zt,anisotropy:de,anisotropyMap:qt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Me,diffuseRoughnessMap:rt,dispersion:oe,retroreflection:Ft,iridescence:ut,iridescenceMap:ot,iridescenceThicknessMap:ft,sheen:ae,sheenColorMap:mt,sheenRoughnessMap:tt,specularMap:X,specularColorMap:lt,specularIntensityMap:yt,transmission:Nt,transmissionMap:P,thicknessMap:it,gradientMap:At,opaque:I.transparent===!1&&I.blending===so&&I.alphaToCoverage===!1,alphaMap:gt,alphaTest:xt,alphaHash:_t,combine:I.combine,mapUv:ct&&d(I.map.channel),aoMapUv:vt&&d(I.aoMap.channel),lightMapUv:Qt&&d(I.lightMap.channel),bumpMapUv:Yt&&d(I.bumpMap.channel),normalMapUv:Ht&&d(I.normalMap.channel),displacementMapUv:_e&&d(I.displacementMap.channel),emissiveMapUv:le&&d(I.emissiveMap.channel),metalnessMapUv:Ie&&d(I.metalnessMap.channel),roughnessMapUv:Zt&&d(I.roughnessMap.channel),anisotropyMapUv:qt&&d(I.anisotropyMap.channel),clearcoatMapUv:N&&d(I.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(I.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&d(I.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(I.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(I.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(I.sheenRoughnessMap.channel),specularMapUv:X&&d(I.specularMap.channel),specularColorMapUv:lt&&d(I.specularColorMap.channel),specularIntensityMapUv:yt&&d(I.specularIntensityMap.channel),transmissionMapUv:P&&d(I.transmissionMap.channel),thicknessMapUv:it&&d(I.thicknessMap.channel),alphaMapUv:gt&&d(I.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ht||de),vertexNormals:!!D.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!D.attributes.uv&&(ct||gt),fog:!!w,useFog:I.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||D.attributes.normal===void 0&&Ht===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:ct&&I.map.isVideoTexture===!0&&ge.getTransfer(I.map.colorSpace)===Be,decodeVideoTextureEmissive:le&&I.emissiveMap.isVideoTexture===!0&&ge.getTransfer(I.emissiveMap.colorSpace)===Be,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===re,flipSided:I.side===$e,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Wt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&I.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(I){let M=[];if(I.shaderID?M.push(I.shaderID):(M.push(I.customVertexShaderID),M.push(I.customFragmentShaderID)),I.defines!==void 0)for(let B in I.defines)M.push(B),M.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(f(M,I),g(M,I)),M.push(I.customProgramCacheKey),M.join()}function f(I,M){I.push(M.precision),I.push(M.outputColorSpace),I.push(M.envMapMode),I.push(M.envMapPMREM),I.push(M.envMapMaxLod),I.push(M.envMapSize),I.push(M.mapUv),I.push(M.alphaMapUv),I.push(M.lightMapUv),I.push(M.aoMapUv),I.push(M.bumpMapUv),I.push(M.normalMapUv),I.push(M.displacementMapUv),I.push(M.emissiveMapUv),I.push(M.metalnessMapUv),I.push(M.roughnessMapUv),I.push(M.anisotropyMapUv),I.push(M.clearcoatMapUv),I.push(M.clearcoatNormalMapUv),I.push(M.clearcoatRoughnessMapUv),I.push(M.diffuseRoughnessMapUv),I.push(M.iridescenceMapUv),I.push(M.iridescenceThicknessMapUv),I.push(M.sheenColorMapUv),I.push(M.sheenRoughnessMapUv),I.push(M.specularMapUv),I.push(M.specularColorMapUv),I.push(M.specularIntensityMapUv),I.push(M.transmissionMapUv),I.push(M.thicknessMapUv),I.push(M.combine),I.push(M.fogExp2),I.push(M.sizeAttenuation),I.push(M.morphTargetsCount),I.push(M.numSunLights),I.push(M.numDirLights),I.push(M.numPointLights),I.push(M.numSpotLights),I.push(M.numSpotLightMaps),I.push(M.numHemiLights),I.push(M.numRectAreaLights),I.push(M.numSunLightShadows),I.push(M.numDirLightShadows),I.push(M.numPointLightShadows),I.push(M.numSpotLightShadows),I.push(M.numSpotLightShadowsWithMaps),I.push(M.numLightProbeGrids),I.push(M.shadowMapType),I.push(M.toneMapping),I.push(M.numClippingPlanes),I.push(M.numClipIntersection),I.push(M.depthPacking)}function g(I,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function x(I){let M=u[I.type],B;if(M){let v=Ei[M];B=Ip.clone(v.uniforms)}else B=I.uniforms;return B}function y(I,M){let B=c.get(M);return B!==void 0?++B.usedTimes:(B=new JM(n,M,I,s),A.push(B),c.set(M,B)),B}function C(I){if(--I.usedTimes===0){let M=A.indexOf(I);A[M]=A[A.length-1],A.pop(),c.delete(I.cacheKey),I.destroy()}}function _(I){a.remove(I)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:y,releaseProgram:C,releaseShaderCache:_,programs:A,dispose:E}}function $M(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Pp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Op(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,m,f,g){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:m,renderOrder:u.renderOrder,z:f,group:g},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=o(u),x.groupOrder=m,x.renderOrder=u.renderOrder,x.z=f,x.group=g),t++,x}function l(u,d,p,m,f,g,x){x.reversedDepth===!0&&(f=-f);let y=a(u,d,p,m,f,g);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function A(u,d,p,m,f,g){let x=a(u,d,p,m,f,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function c(u,d){e.length>1&&e.sort(u||tv),i.length>1&&i.sort(d||Pp),s.length>1&&s.sort(d||Pp)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:A,finish:h,sort:c}}function ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Op,n.set(i,[o])):s>=r.length?(o=new Op,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Mt};break;case"SpotLight":e={position:new U,direction:new U,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sv=0;function rv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ov(n){let t=new nv,e=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new se,o=new se;function a(A){let c=0,h=0,u=0,d=0,p=0,m=0,f=0,g=0,x=0,y=0,C=0,_=0,E=0,I=0,M=0,B=0;A.sort(rv);for(let S=0,b=A.length;S<b;S++){let w=A[S],D=w.color,L=w.intensity,F=w.distance,Q=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ln?Q=w.shadow.map.texture:Q=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)c+=D.r*L,h+=D.g*L,u+=D.b*L;else if(w.isSunLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,k=e.get(w);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=k,i.sunShadowMap[p]=Q;let q=G.getViewportCount();for(let j=0;j<q;j++)i.sunShadowMatrix[m+j]=G.getMatrix(j),i.sunShadowCascade[m+j]=G._cascadeData[j];m+=q,p++}i.sun[d]=O,d++}else if(w.isDirectionalLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,k=e.get(w);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=w.shadow.matrix,_++}i.directional[f]=O,f++}else if(w.isSpotLight){let O=t.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(D).multiplyScalar(L),O.distance=F,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,i.spot[x]=O;let G=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,G.updateMatrices(w),w.castShadow&&B++),i.spotLightMatrix[x]=G.matrix,w.castShadow){let k=e.get(w);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=Q,I++}x++}else if(w.isRectAreaLight){let O=t.get(w);O.color.copy(D).multiplyScalar(L),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),i.rectArea[y]=O,y++}else if(w.isPointLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){let G=w.shadow,k=e.get(w);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=w.shadow.matrix,E++}i.point[g]=O,g++}else if(w.isHemisphereLight){let O=t.get(w);O.skyColor.copy(w.color).multiplyScalar(L),O.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[C]=O,C++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=u;let v=i.hash;(v.sunLength!==d||v.directionalLength!==f||v.pointLength!==g||v.spotLength!==x||v.rectAreaLength!==y||v.hemiLength!==C||v.numSunShadows!==p||v.numDirectionalShadows!==_||v.numPointShadows!==E||v.numSpotShadows!==I||v.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=f,i.spot.length=x,i.rectArea.length=y,i.point.length=g,i.hemi.length=C,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+M-B,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=B,v.sunLength=d,v.directionalLength=f,v.pointLength=g,v.spotLength=x,v.rectAreaLength=y,v.hemiLength=C,v.numSunShadows=p,v.numDirectionalShadows=_,v.numPointShadows=E,v.numSpotShadows=I,v.numSpotMaps=M,i.version=sv++)}function l(A,c){let h=0,u=0,d=0,p=0,m=0,f=0,g=c.matrixWorldInverse;for(let x=0,y=A.length;x<y;x++){let C=A[x];if(C.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(g),h++}else if(C.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(C.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(C.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(C.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(C.width*.5,0,0),_.halfHeight.set(0,C.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(C.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(C.matrixWorld),_.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){let _=i.hemi[f];_.direction.setFromMatrixPosition(C.matrixWorld),_.direction.transformDirection(g),f++}}}return{setup:a,setupView:l,state:i}}function Gp(n){let t=new ov(n),e=[],i=[],s=[];function r(h){c.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function A(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:A,pushLight:o,pushShadow:a}}function av(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gp(n),t.set(s,[a])):r>=o.length?(a=new Gp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,Av=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],hv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],kp=new se,Oa=new U,ou=new U;function uv(n,t,e){let i=new mi,s=new Tt,r=new Tt,o=new De,a=new eo,l=new dl,A={},c=e.maxTextureSize,h={[bn]:$e,[$e]:bn,[re]:re},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:cv,fragmentShader:lv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Xt(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(E,I,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Gd&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let B=n.getRenderTarget(),v=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),b=n.state;b.setBlending(js),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let w=g!==this.type;w&&I.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=E.length;D<L;D++){let F=E[D],Q=F.shadow;if(Q===void 0){jt("WebGLShadowMap:",F,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let O=Q.getFrameExtents();s.multiply(O),r.copy(Q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/O.x),s.x=r.x*O.x,Q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/O.y),s.y=r.y*O.y,Q.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=G,Q.map===null||w===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===io){if(F.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new An(s.x,s.y,{format:ln,type:tn,minFilter:he,magFilter:he,generateMipmaps:!1}),Q.map.texture.name=F.name+".shadowMap",Q.map.depthTexture=new Vi(s.x,s.y,Je),Q.map.depthTexture.name=F.name+".shadowMapDepth",Q.map.depthTexture.format=di,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Te,Q.map.depthTexture.magFilter=Te}else F.isPointLight?(Q.map=new ka(s.x),Q.map.depthTexture=new xa(s.x,ri)):(Q.map=new An(s.x,s.y),Q.map.depthTexture=new Vi(s.x,s.y,ri)),Q.map.depthTexture.name=F.name+".shadowMap",Q.map.depthTexture.format=di,this.type===Zs?(Q.map.depthTexture.compareFunction=G?Wh:Yh,Q.map.depthTexture.minFilter=he,Q.map.depthTexture.magFilter=he):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Te,Q.map.depthTexture.magFilter=Te);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let k=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();F.isPointLight!==!0&&Q.updateMatrices(F,M);let q=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:M.layers;for(let j=0;j<k;j++){let at=Q.getCamera(j);if(F.isPointLight){let K=Q.camera,z=Q.matrix,J=F.distance||K.far;J!==K.far&&(K.far=J,K.updateProjectionMatrix()),Oa.setFromMatrixPosition(F.matrixWorld),K.position.copy(Oa),ou.copy(K.position),ou.add(Av[j]),K.up.copy(hv[j]),K.lookAt(ou),K.updateMatrixWorld(),z.makeTranslation(-Oa.x,-Oa.y,-Oa.z),kp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(kp,K.coordinateSystem,K.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,j),n.clear();else{j===0&&(n.setRenderTarget(Q.map),n.clear());let K=Q.getViewport(j);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),b.viewport(o)}i=Q.getFrustum(j),C(I,M,at,F,q,this.type)}Q.isPointLightShadow!==!0&&this.type===io&&x(Q,M),Q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(B,v,S)};function x(E,I){let M=t.update(m);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new An(s.x,s.y,{format:ln,type:tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,M,u,m,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,M,d,m,null)}function y(E,I,M,B){let v=null,S=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)v=S;else if(v=M.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let b=v.uuid,w=I.uuid,D=A[b];D===void 0&&(D={},A[b]=D);let L=D[w];L===void 0&&(L=v.clone(),D[w]=L,I.addEventListener("dispose",_)),v=L}if(v.visible=I.visible,v.wireframe=I.wireframe,B===io?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:h[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let b=n.properties.get(v);b.light=M}return v}function C(E,I,M,B,v,S){if(E.visible===!1)return;if(E.layers.test(v)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===io)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let D=t.update(E),L=E.material;if(Array.isArray(L)){let F=D.groups;for(let Q=0,O=F.length;Q<O;Q++){let G=F[Q],k=L[G.materialIndex];if(k&&k.visible){let q=y(E,k,B,S);E.onBeforeShadow(n,E,I,M,D,q,G),n.renderBufferDirect(M,null,D,q,E,G),E.onAfterShadow(n,E,I,M,D,q,G)}}}else if(L.visible){let F=y(E,L,B,S);E.onBeforeShadow(n,E,I,M,D,F,null),n.renderBufferDirect(M,null,D,F,E,null),E.onAfterShadow(n,E,I,M,D,F,null)}}let w=E.children;for(let D=0,L=w.length;D<L;D++)C(w[D],I,M,B,v,S)}function _(E){E.target.removeEventListener("dispose",_);for(let M in A){let B=A[M],v=E.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}function fv(n,t){function e(){let P=!1,it=new De,At=null,gt=new De(0,0,0,0);return{setMask:function(xt){At!==xt&&!P&&(n.colorMask(xt,xt,xt,xt),At=xt)},setLocked:function(xt){P=xt},setClear:function(xt,_t,Wt,dt,ne){ne===!0&&(xt*=dt,_t*=dt,Wt*=dt),it.set(xt,_t,Wt,dt),gt.equals(it)===!1&&(n.clearColor(xt,_t,Wt,dt),gt.copy(it))},reset:function(){P=!1,At=null,gt.set(-1,0,0,0)}}}function i(){let P=!1,it=!1,At=null,gt=null,xt=null;return{setReversed:function(_t){if(it!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),it=_t;let dt=xt;xt=null,this.setClear(dt)}},getReversed:function(){return it},setTest:function(_t){_t?Y(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(_t){At!==_t&&!P&&(n.depthMask(_t),At=_t)},setFunc:function(_t){if(it&&(_t=gp[_t]),gt!==_t){switch(_t){case qc:n.depthFunc(n.NEVER);break;case Jc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Zc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=_t}},setLocked:function(_t){P=_t},setClear:function(_t){xt!==_t&&(xt=_t,it&&(_t=1-_t),n.clearDepth(_t))},reset:function(){P=!1,At=null,gt=null,xt=null,it=!1}}}function s(){let P=!1,it=null,At=null,gt=null,xt=null,_t=null,Wt=null,dt=null,ne=null;return{setTest:function(Ot){P||(Ot?Y(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Ot){it!==Ot&&!P&&(n.stencilMask(Ot),it=Ot)},setFunc:function(Ot,wt,Ae){(At!==Ot||gt!==wt||xt!==Ae)&&(n.stencilFunc(Ot,wt,Ae),At=Ot,gt=wt,xt=Ae)},setOp:function(Ot,wt,Ae){(_t!==Ot||Wt!==wt||dt!==Ae)&&(n.stencilOp(Ot,wt,Ae),_t=Ot,Wt=wt,dt=Ae)},setLocked:function(Ot){P=Ot},setClear:function(Ot){ne!==Ot&&(n.clearStencil(Ot),ne=Ot)},reset:function(){P=!1,it=null,At=null,gt=null,xt=null,_t=null,Wt=null,dt=null,ne=null}}}let r=new e,o=new i,a=new s,l={},A=new WeakMap,c={},h={},u={},d=new WeakMap,p=[],m=null,f=!1,g=null,x=null,y=null,C=null,_=null,E=null,I=null,M=new Mt(0,0,0),B=0,v=!1,S=null,b=null,w=null,D=null,L=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,O=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),Q=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Q=O>=2);let k=null,q={},j=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),K=new De().fromArray(j),z=new De().fromArray(at);function J(P,it,At,gt){let xt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(P,_t),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<At;Wt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(it+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return _t}let Z={};Z[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(kr),Ht(!1),_e(bh),Y(n.CULL_FACE),Qt(js);function Y(P){c[P]!==!0&&(n.enable(P),c[P]=!0)}function $(P){c[P]!==!1&&(n.disable(P),c[P]=!1)}function Ct(P,it){return P===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===it&&u[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),u[n.DRAW_FRAMEBUFFER]=it,u[n.READ_FRAMEBUFFER]=it,!0):u[P]===it?!1:(n.bindFramebuffer(P,it),u[P]=it,!0)}function ct(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),u[P]||null}function Bt(P,it){let At=p,gt=!1;if(P){At=d.get(it),At===void 0&&(At=[],d.set(it,At));let xt=P.textures;if(At.length!==xt.length||At[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Wt=xt.length;_t<Wt;_t++)At[_t]=n.COLOR_ATTACHMENT0+_t;At.length=xt.length,gt=!0}}else At[0]!==n.BACK&&(At[0]=n.BACK,gt=!0);gt&&n.drawBuffers(At)}function St(P){return m!==P?(n.useProgram(P),m=P,!0):!1}let Dt={[$s]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};Dt[Hd]=n.MIN,Dt[Sl]=n.MAX;let vt={[Vd]:n.ZERO,[Ra]:n.ONE,[Kd]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[Zd]:n.SRC_ALPHA_SATURATE,[Jd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Yd]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[Xd]:n.ONE_MINUS_DST_COLOR,[qd]:n.ONE_MINUS_DST_ALPHA,[jd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(P,it,At,gt,xt,_t,Wt,dt,ne,Ot){if(P===js){f===!0&&($(n.BLEND),f=!1);return}if(f===!1&&(Y(n.BLEND),f=!0),P!==ro){if(P!==g||Ot!==v){if((x!==$s||_!==$s)&&(n.blendEquation(n.FUNC_ADD),x=$s,_=$s),Ot)switch(P){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Th:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Th:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}y=null,C=null,E=null,I=null,M.set(0,0,0),B=0,g=P,v=Ot}return}xt=xt||it,_t=_t||At,Wt=Wt||gt,(it!==x||xt!==_)&&(n.blendEquationSeparate(Dt[it],Dt[xt]),x=it,_=xt),(At!==y||gt!==C||_t!==E||Wt!==I)&&(n.blendFuncSeparate(vt[At],vt[gt],vt[_t],vt[Wt]),y=At,C=gt,E=_t,I=Wt),(dt.equals(M)===!1||ne!==B)&&(n.blendColor(dt.r,dt.g,dt.b,ne),M.copy(dt),B=ne),g=P,v=!1}function Yt(P,it){P.side===re?$(n.CULL_FACE):Y(n.CULL_FACE);let At=P.side===$e;it&&(At=!At),Ht(At),P.blending===so&&P.transparent===!1?Qt(js):Qt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let gt=P.stencilWrite;a.setTest(gt),gt&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(P){S!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),S=P)}function _e(P){P!==Pd?(Y(n.CULL_FACE),P!==b&&(P===bh?n.cullFace(n.BACK):P===Od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),b=P}function le(P){P!==w&&(Q&&n.lineWidth(P),w=P)}function Ie(P,it,At){P?(Y(n.POLYGON_OFFSET_FILL),(D!==it||L!==At)&&(D=it,L=At,o.getReversed()&&(it=-it,At=-At),n.polygonOffset(it,At))):$(n.POLYGON_OFFSET_FILL)}function Zt(P){P?Y(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function de(P){P===void 0&&(P=n.TEXTURE0+F-1),k!==P&&(n.activeTexture(P),k=P)}function V(P,it,At){At===void 0&&(k===null?At=n.TEXTURE0+F-1:At=k);let gt=q[At];gt===void 0&&(gt={type:void 0,texture:void 0},q[At]=gt),(gt.type!==P||gt.texture!==it)&&(k!==At&&(n.activeTexture(At),k=At),n.bindTexture(P,it||Z[P]),gt.type=P,gt.texture=it)}function Me(){let P=q[k];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ut(){try{n.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function ae(){try{n.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function N(){try{n.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function T(){try{n.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function H(){try{n.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function rt(){try{n.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ot(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function ft(P,it){h[P]!==it&&(n.pixelStorei(P,it),h[P]=it)}function mt(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function tt(P){z.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),z.copy(P))}function X(P,it){let At=A.get(it);At===void 0&&(At=new WeakMap,A.set(it,At));let gt=At.get(P);gt===void 0&&(gt=n.getUniformBlockIndex(it,P.name),n.uniformBlockBinding(it,gt,gt),At.set(P,gt))}function lt(P,it,At){let xt=A.get(it).get(P);l[xt]!==At&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,At),l[xt]=At)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},k=null,q={},u={},l={},d=new WeakMap,p=[],m=null,f=!1,g=null,x=null,y=null,C=null,_=null,E=null,I=null,M=new Mt(0,0,0),B=0,v=!1,S=null,b=null,w=null,D=null,L=null,K.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:$,bindFramebuffer:Ct,getBoundFramebuffer:ct,drawBuffers:Bt,useProgram:St,setBlending:Qt,setMaterial:Yt,setFlipSided:Ht,setCullFace:_e,setLineWidth:le,setPolygonOffset:Ie,setScissorTest:Zt,activeTexture:de,bindTexture:V,unbindTexture:Me,compressedTexImage2D:oe,compressedTexImage3D:Ft,texImage2D:H,texImage3D:rt,pixelStorei:ft,getParameter:ot,updateUBOMapping:X,uniformBlockBinding:lt,texStorage2D:N,texStorage3D:T,texSubImage2D:ut,texSubImage3D:ae,compressedTexSubImage2D:Nt,compressedTexSubImage3D:qt,scissor:mt,viewport:tt,reset:yt}}function dv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Tt,c=new WeakMap,h=new Set,u,d=new WeakMap,p=new Set,m=new FinalizationRegistry(N=>p.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return f?new OffscreenCanvas(N,T):Vr("canvas")}function x(N,T,H){let rt=1,ot=qt(N);if((ot.width>H||ot.height>H)&&(rt=H/Math.max(ot.width,ot.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ft=Math.floor(rt*ot.width),mt=Math.floor(rt*ot.height);u===void 0&&(u=g(ft,mt));let tt=T?g(ft,mt):u;return tt.width=ft,tt.height=mt,tt.getContext("2d").drawImage(N,0,0,ft,mt),jt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+ft+"x"+mt+")."),tt}else return"data"in N&&jt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function y(N){return N.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function C(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(N,T,H,rt,ot,ft=!1){if(N!==null){if(n[N]!==void 0)return n[N];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let mt;rt&&(mt=t.get("EXT_texture_norm16"),mt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===n.RED&&(H===n.FLOAT&&(tt=n.R32F),H===n.HALF_FLOAT&&(tt=n.R16F),H===n.UNSIGNED_BYTE&&(tt=n.R8),H===n.UNSIGNED_SHORT&&mt&&(tt=mt.R16_EXT),H===n.SHORT&&mt&&(tt=mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.R8UI),H===n.UNSIGNED_SHORT&&(tt=n.R16UI),H===n.UNSIGNED_INT&&(tt=n.R32UI),H===n.BYTE&&(tt=n.R8I),H===n.SHORT&&(tt=n.R16I),H===n.INT&&(tt=n.R32I)),T===n.RG&&(H===n.FLOAT&&(tt=n.RG32F),H===n.HALF_FLOAT&&(tt=n.RG16F),H===n.UNSIGNED_BYTE&&(tt=n.RG8),H===n.UNSIGNED_SHORT&&mt&&(tt=mt.RG16_EXT),H===n.SHORT&&mt&&(tt=mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RG8UI),H===n.UNSIGNED_SHORT&&(tt=n.RG16UI),H===n.UNSIGNED_INT&&(tt=n.RG32UI),H===n.BYTE&&(tt=n.RG8I),H===n.SHORT&&(tt=n.RG16I),H===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),H===n.UNSIGNED_INT&&(tt=n.RGB32UI),H===n.BYTE&&(tt=n.RGB8I),H===n.SHORT&&(tt=n.RGB16I),H===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),H===n.UNSIGNED_INT&&(tt=n.RGBA32UI),H===n.BYTE&&(tt=n.RGBA8I),H===n.SHORT&&(tt=n.RGBA16I),H===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&mt&&(tt=mt.RGB16_EXT),H===n.SHORT&&mt&&(tt=mt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),T===n.RGBA){let X=ft?zr:ge.getTransfer(ot);H===n.FLOAT&&(tt=n.RGBA32F),H===n.HALF_FLOAT&&(tt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(tt=X===Be?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&mt&&(tt=mt.RGBA16_EXT),H===n.SHORT&&mt&&(tt=mt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function I(N,T){let H;return N?T===null||T===ri||T===tr?H=n.DEPTH24_STENCIL8:T===Je?H=n.DEPTH32F_STENCIL8:T===Wi&&(H=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ri||T===tr?H=n.DEPTH_COMPONENT24:T===Je?H=n.DEPTH_COMPONENT32F:T===Wi&&(H=n.DEPTH_COMPONENT16),H}function M(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Te&&N.minFilter!==he?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function B(N){let T=new WeakRef(N);i.get(N).__ref=T,p.add(T),m.register(N,T,T)}function v(N){let T=i.get(N).__ref;T!==void 0&&(p.delete(T),m.unregister(T))}function S(N){w(N.target)}function b(N){D(N.target)}function w(N){N.removeEventListener("dispose",S),v(N),F(N),N.isVideoTexture&&c.delete(N),N.isHTMLTexture&&h.delete(N)}function D(N){N.removeEventListener("dispose",b),v(N),O(N)}function L(){for(let N of p){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):w(T))}p.clear(),h.clear()}function F(N){let T=i.get(N);if(T.__webglInit===void 0)return;let H=N.source,rt=d.get(H);if(rt){let ot=rt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&Q(N),Object.keys(rt).length===0&&d.delete(H)}i.remove(N)}function Q(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let H=N.source,rt=d.get(H);delete rt[T.__cacheKey],o.memory.textures--}function O(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=N.depthTexture;if(H&&H.renderTarget===N&&w(H),N.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let ft=0;ft<T.__webglFramebuffer[ot].length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[ot][ft]);else n.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)n.deleteFramebuffer(T.__webglFramebuffer[ot]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=N.textures;for(let ot=0,ft=rt.length;ot<ft;ot++){let mt=i.get(rt[ot]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(rt[ot])}i.remove(N)}let G=0;function k(){G=0}function q(){return G}function j(N){G=N}function at(){let N=G;return N>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function K(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function z(N,T){let H=i.get(N);if(N.isVideoTexture&&ae(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){let rt=N.image;if(rt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(H,N,T);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function J(N,T){let H=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){Qt(H,N,T);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function Z(N,T){let H=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){Qt(H,N,T);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function Y(N,T){let H=i.get(N);if(N.version>0&&H.__version!==N.version){Yt(H,N,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let $={[ze]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},Ct={[Te]:n.NEAREST,[oo]:n.NEAREST_MIPMAP_NEAREST,[kh]:n.NEAREST_MIPMAP_LINEAR,[he]:n.LINEAR,[sp]:n.LINEAR_MIPMAP_NEAREST,[Ne]:n.LINEAR_MIPMAP_LINEAR},ct={[cp]:n.NEVER,[qh]:n.ALWAYS,[lp]:n.LESS,[Yh]:n.LEQUAL,[Ap]:n.EQUAL,[Wh]:n.GEQUAL,[hp]:n.GREATER,[up]:n.NOTEQUAL};function Bt(N,T){let H=T.magFilter,rt=T.minFilter;if(T.type===Je&&T.format!==di&&T.format!==yi&&t.has("OES_texture_float_linear")===!1&&((H!==Te||rt!==Te&&rt!==oo)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Te,rt=rt!==Te&&rt!==he&&T.mipmaps.length>0?oo:Te),n.texParameteri(N,n.TEXTURE_WRAP_S,$[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,$[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,$[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Ct[H]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Ct[rt]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Te||T.minFilter!==kh&&T.minFilter!==Ne||T.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function St(N,T){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",S),B(T));let rt=T.source,ot=d.get(rt);ot===void 0&&(ot={},d.set(rt,ot));let ft=K(T);if(ft!==N.__cacheKey){ot[ft]===void 0&&(ot[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ot[ft].usedTimes++;let mt=ot[N.__cacheKey];mt!==void 0&&(ot[N.__cacheKey].usedTimes--,mt.usedTimes===0&&Q(T)),N.__cacheKey=ft,N.__webglTexture=ot[ft].texture}return H}function Dt(N,T,H){return Math.floor(Math.floor(N/H)/T)}function vt(N,T,H,rt){let ft=N.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,rt,T.data);else{ft.sort((yt,P)=>yt.start-P.start);let mt=0;for(let yt=1;yt<ft.length;yt++){let P=ft[mt],it=ft[yt],At=P.start+P.count,gt=Dt(it.start,T.width,4),xt=Dt(P.start,T.width,4);it.start<=At+1&&gt===xt&&Dt(it.start+it.count-1,T.width,4)===gt?P.count=Math.max(P.count,it.start+it.count-P.start):(++mt,ft[mt]=it)}ft.length=mt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),X=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let yt=0,P=ft.length;yt<P;yt++){let it=ft[yt],At=Math.floor(it.start/4),gt=Math.ceil(it.count/4),xt=At%T.width,_t=Math.floor(At/T.width),Wt=gt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,xt,_t,Wt,dt,H,rt,T.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,X),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Qt(N,T,H){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);let ot=St(N,T),ft=T.source;e.bindTexture(rt,N.__webglTexture,n.TEXTURE0+H);let mt=i.get(ft);if(ft.version!==mt.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let dt=ge.getPrimaries(ge.workingColorSpace),ne=T.colorSpace===Hn?null:ge.getPrimaries(T.colorSpace),Ot=T.colorSpace===Hn||dt===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let X=x(T.image,!1,s.maxTextureSize);X=Nt(T,X);let lt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),P=E(T.internalFormat,lt,yt,T.normalized,T.colorSpace,T.isVideoTexture);Bt(rt,T);let it,At=T.mipmaps,gt=T.isVideoTexture!==!0,xt=mt.__version===void 0||ot===!0,_t=ft.dataReady,Wt=M(T,X);if(T.isDepthTexture)P=I(T.format===yi,T.type),xt&&(gt?e.texStorage2D(n.TEXTURE_2D,1,P,X.width,X.height):e.texImage2D(n.TEXTURE_2D,0,P,X.width,X.height,0,lt,yt,null));else if(T.isDataTexture)if(At.length>0){gt&&xt&&e.texStorage2D(n.TEXTURE_2D,Wt,P,At[0].width,At[0].height);for(let dt=0,ne=At.length;dt<ne;dt++)it=At[dt],gt?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,it.width,it.height,lt,yt,it.data):e.texImage2D(n.TEXTURE_2D,dt,P,it.width,it.height,0,lt,yt,it.data);T.generateMipmaps=!1}else gt?(xt&&e.texStorage2D(n.TEXTURE_2D,Wt,P,X.width,X.height),_t&&vt(T,X,lt,yt)):e.texImage2D(n.TEXTURE_2D,0,P,X.width,X.height,0,lt,yt,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){gt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,P,At[0].width,At[0].height,X.depth);for(let dt=0,ne=At.length;dt<ne;dt++)if(it=At[dt],T.format!==en)if(lt!==null)if(gt){if(_t)if(T.layerUpdates.size>0){let Ot=su(it.width,it.height,T.format,T.type);for(let wt of T.layerUpdates){let Ae=it.data.subarray(wt*Ot/it.data.BYTES_PER_ELEMENT,(wt+1)*Ot/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,wt,it.width,it.height,1,lt,Ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,it.width,it.height,X.depth,lt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,P,it.width,it.height,X.depth,0,it.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,it.width,it.height,X.depth,lt,yt,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,P,it.width,it.height,X.depth,0,lt,yt,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{gt&&xt&&e.texStorage2D(n.TEXTURE_2D,Wt,P,At[0].width,At[0].height);for(let dt=0,ne=At.length;dt<ne;dt++)it=At[dt],T.format!==en?lt!==null?gt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,it.width,it.height,lt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,P,it.width,it.height,0,it.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,it.width,it.height,lt,yt,it.data):e.texImage2D(n.TEXTURE_2D,dt,P,it.width,it.height,0,lt,yt,it.data)}else if(T.isDataArrayTexture)if(gt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,P,X.width,X.height,X.depth),_t)if(T.layerUpdates.size>0){let dt=su(X.width,X.height,T.format,T.type);for(let ne of T.layerUpdates){let Ot=X.data.subarray(ne*dt/X.data.BYTES_PER_ELEMENT,(ne+1)*dt/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,X.width,X.height,1,lt,yt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,lt,yt,X.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,X.width,X.height,X.depth,0,lt,yt,X.data);else if(T.isData3DTexture)gt?(xt&&e.texStorage3D(n.TEXTURE_3D,Wt,P,X.width,X.height,X.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,lt,yt,X.data)):e.texImage3D(n.TEXTURE_3D,0,P,X.width,X.height,X.depth,0,lt,yt,X.data);else if(T.isFramebufferTexture){if(xt)if(gt)e.texStorage2D(n.TEXTURE_2D,Wt,P,X.width,X.height);else{let dt=X.width,ne=X.height;for(let Ot=0;Ot<Wt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,P,dt,ne,0,lt,yt,null),dt>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==dt){dt.appendChild(X),h.add(T),dt.onpaint=Ae=>{let Pe=Ae.changedElements;for(let yn of h)Pe.includes(yn.image)&&(yn.needsUpdate=!0)},dt.requestPaint();return}let ne;try{ne=dt.getElementImageDefaultSize(X)}catch(Ae){if(Ae.name!=="InvalidStateError")throw Ae;dt.requestPaint();return}let Ot=Math.ceil(ne.width),wt=Math.ceil(ne.height);if(Ot===0||wt===0)return;(xt||N.__width!==Ot||N.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Ot,N.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,X,{width:Ot,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(At.length>0){if(gt&&xt){let dt=qt(At[0]);e.texStorage2D(n.TEXTURE_2D,Wt,P,dt.width,dt.height)}for(let dt=0,ne=At.length;dt<ne;dt++)it=At[dt],gt?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,lt,yt,it):e.texImage2D(n.TEXTURE_2D,dt,P,lt,yt,it);T.generateMipmaps=!1}else if(gt){if(xt){let dt=qt(X);e.texStorage2D(n.TEXTURE_2D,Wt,P,dt.width,dt.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,yt,X)}else e.texImage2D(n.TEXTURE_2D,0,P,lt,yt,X);y(T)&&T.mipmapsAutoUpdate===!0&&C(rt),mt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Yt(N,T,H){if(T.image.length!==6)return;let rt=St(N,T),ot=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+H);let ft=i.get(ot);if(ot.version!==ft.__version||rt===!0){e.activeTexture(n.TEXTURE0+H);let mt=ge.getPrimaries(ge.workingColorSpace),tt=T.colorSpace===Hn?null:ge.getPrimaries(T.colorSpace),X=T.colorSpace===Hn||mt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,yt=T.image[0]&&T.image[0].isDataTexture,P=[];for(let wt=0;wt<6;wt++)!lt&&!yt?P[wt]=x(T.image[wt],!0,s.maxCubemapSize):P[wt]=yt?T.image[wt].image:T.image[wt],P[wt]=Nt(T,P[wt]);let it=P[0],At=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),xt=E(T.internalFormat,At,gt,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Wt=ft.__version===void 0||rt===!0,dt=ot.dataReady,ne=M(T,it);Bt(n.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(xt=I(T.format===yi,T.type),Wt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,it.width,it.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,it.width,it.height,0,At,gt,null)}else if(lt){_t&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,xt,it.width,it.height);for(let wt=0;wt<6;wt++){Ot=P[wt].mipmaps;for(let Ae=0;Ae<Ot.length;Ae++){let Pe=Ot[Ae];T.format!==en?At!==null?_t?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae,0,0,Pe.width,Pe.height,At,Pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae,xt,Pe.width,Pe.height,0,Pe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae,0,0,Pe.width,Pe.height,At,gt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae,xt,Pe.width,Pe.height,0,At,gt,Pe.data)}}}else{if(Ot=T.mipmaps,_t&&Wt){Ot.length>0&&ne++;let wt=qt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,xt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(yt){_t?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,P[wt].width,P[wt].height,At,gt,P[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,P[wt].width,P[wt].height,0,At,gt,P[wt].data);for(let Ae=0;Ae<Ot.length;Ae++){let yn=Ot[Ae].image[wt].image;_t?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae+1,0,0,yn.width,yn.height,At,gt,yn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae+1,xt,yn.width,yn.height,0,At,gt,yn.data)}}else{_t?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,At,gt,P[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,At,gt,P[wt]);for(let Ae=0;Ae<Ot.length;Ae++){let Pe=Ot[Ae];_t?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae+1,0,0,At,gt,Pe.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ae+1,xt,At,gt,Pe.image[wt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),ft.__version=ot.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ht(N,T,H,rt,ot,ft){let mt=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),X=E(H.internalFormat,mt,tt,H.normalized,H.colorSpace),lt=i.get(T),yt=i.get(H);if(yt.__renderTarget=T,!lt.__hasExternalTextures){let P=Math.max(1,T.width>>ft),it=Math.max(1,T.height>>ft);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,ft,X,P,it,T.depth,0,mt,tt,null):e.texImage2D(ot,ft,X,P,it,0,mt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,ot,yt.__webglTexture,0,Ft(T)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,ot,yt.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(N,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let rt=T.depthTexture,ot=rt&&rt.isDepthTexture?rt.type:null,ft=I(T.stencilBuffer,ot),mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(T),ft,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(T),ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,N)}else{let rt=T.textures;for(let ot=0;ot<rt.length;ot++){let ft=rt[ot],mt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),X=E(ft.internalFormat,mt,tt,ft.normalized,ft.colorSpace);ut(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(T),X,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(T),X,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,X,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(N,T,H){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(T.depthTexture);ot.__renderTarget=T;let ft=rt?T.depthTexture.image[0]:T.depthTexture.image;(!ot.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),rt?Y(T.depthTexture,0):z(T.depthTexture,0);let mt=ot.__webglTexture,tt=Ft(T),X=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,lt=T.depthTexture.format===yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===di)ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,X,mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,lt,X,mt,0);else if(T.depthTexture.format===yi)ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,X,mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,lt,X,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(N){let T=i.get(N),H=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let rt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",ot)};rt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=rt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)le(T.__webglFramebuffer[rt],N,rt);else N.texture.mipmaps.length>0?le(T.__webglFramebuffer[0],N,0):le(T.__webglFramebuffer,N,0);else if(H){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),_e(T.__webglDepthbuffer[rt],N,!1);else{let ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,ft)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),_e(T.__webglDepthbuffer,N,!1);else{let ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(N,T,H){let rt=i.get(N);T!==void 0&&Ht(rt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ie(N)}function de(N){let T=N.texture,H=i.get(N),rt=i.get(T);N.addEventListener("dispose",b),B(N);let ot=N.textures,ft=N.isWebGLCubeRenderTarget===!0,mt=ot.length>1;if(mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,o.memory.textures++),ft){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let X=0;X<T.mipmaps.length;X++)H.__webglFramebuffer[tt][X]=n.createFramebuffer()}else H.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)H.__webglFramebuffer[tt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(mt)for(let tt=0,X=ot.length;tt<X;tt++){let lt=i.get(ot[tt]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ut(N)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<ot.length;tt++){let X=ot[tt];H.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);let lt=r.convert(X.format,X.colorSpace),yt=r.convert(X.type),P=E(X.internalFormat,lt,yt,X.normalized,X.colorSpace,N.isXRRenderTarget===!0),it=Ft(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,P,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(H.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Ht(H.__webglFramebuffer[tt][X],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,X);else Ht(H.__webglFramebuffer[tt],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);y(T)?C(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let tt=0,X=ot.length;tt<X;tt++){let lt=ot[tt],yt=i.get(lt),P=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(P=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,yt.__webglTexture),Bt(P,lt),Ht(H.__webglFramebuffer,N,lt,n.COLOR_ATTACHMENT0+tt,P,0),y(lt)&&C(P)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(tt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,rt.__webglTexture),Bt(tt,T),T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Ht(H.__webglFramebuffer[X],N,T,n.COLOR_ATTACHMENT0,tt,X);else Ht(H.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,tt,0);y(T)?C(tt):T.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ie(N)}function V(N){let T=N.textures;for(let H=0,rt=T.length;H<rt;H++){let ot=T[H];if(y(ot)&&ot.mipmapsAutoUpdate===!0){let ft=_(N),mt=i.get(ot).__webglTexture;e.bindTexture(ft,mt),C(ft),e.unbindTexture()}}}let Me=[];function oe(N){if(N.samples>0){if(ut(N)===!1){let T=N.textures,H=N.width,rt=N.height,ot=n.COLOR_BUFFER_BIT,ft=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(N),tt=T.length>1;if(tt)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[lt]);let yt=i.get(T[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,H,rt,0,0,H,rt,ot,n.NEAREST),l===!0&&(Me.length=0,Me.push(n.COLOR_ATTACHMENT0+lt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Me.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[lt]);let yt=i.get(T[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ft(N){return Math.min(s.maxSamples,N.samples)}function ut(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(N){let T=o.render.frame;c.get(N)!==T&&(c.set(N,T),N.update())}function Nt(N,T){let H=N.colorSpace,rt=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==ks&&H!==Hn&&(ge.getTransfer(H)===Be?(rt!==en||ot!==te)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",H)),T}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(A.width=N.naturalWidth||N.width,A.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(A.width=N.displayWidth,A.height=N.displayHeight):(A.width=N.width,A.height=N.height),A}this.allocateTextureUnit=at,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=j,this.setTexture2D=z,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=Zt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ut,this.dispose=L}function pv(n,t){function e(i,s=Hn){let r,o=ge.getTransfer(s);if(i===te)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ao)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===co)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===Wi)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===Je)return n.FLOAT;if(i===tn)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===er)return n.RGB;if(i===en)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===yi)return n.DEPTH_STENCIL;if(i===Ve)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===ln)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===ms||i===qi||i===Ua||i===Ji)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ms)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ji)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ms)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ji)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===Fl||i===Is||i===nr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Is)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===ir||i===sr||i===ho||i===uo||i===rr||i===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ao||i===ir)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sr)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ho)return r.COMPRESSED_R11_EAC;if(i===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rr)return r.COMPRESSED_RG11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xi||i===Ll||i===Nl||i===Ul||i===xs||i===Pl||i===Ol||i===Gl||i===kl||i===zl||i===Hl||i===Vl||i===Kl||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xi)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xs)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cs||i===Wl||i===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cs)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===go||i===mo||i===or||i===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fe({vertexShader:gv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,A=null,c=null,h=null,u=null,d=null,p=null,m=typeof XRWebGLBinding<"u",f=new du,g={},x=e.getContextAttributes(),y=null,C=null,_=[],E=[],I=new Tt,M=null,B=null,v=new Mn;v.viewport=new De;let S=new Mn;S.viewport=new De;let b=[v,S],w=new Bl,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=_[K];return z===void 0&&(z=new Jr,_[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=_[K];return z===void 0&&(z=new Jr,_[K]=z),z.getGripSpace()},this.getHand=function(K){let z=_[K];return z===void 0&&(z=new Jr,_[K]=z),z.getHandSpace()};function F(K){let z=E.indexOf(K.inputSource);if(z===-1)return;let J=_[z];J!==void 0&&(J.update(K.inputSource,K.frame,A||o),J.dispatchEvent({type:K.type,data:K.inputSource}))}function Q(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",O);for(let K=0;K<_.length;K++){let z=E[K];z!==null&&(E[K]=null,_[K].disconnect(z))}D=null,L=null,f.reset();for(let K in g)delete g[K];if(t.setRenderTarget(y),d=null,u=null,h=null,s=null,C=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(I.width,I.height,!1),B!==null){let K=B.camera;K.fov=B.fov,K.zoom=B.zoom,K.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(K){A=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Z=null,Y=null;x.depth&&(Y=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?yi:di,Z=x.stencil?tr:ri);let $={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer($),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new An(u.textureWidth,u.textureHeight,{format:en,type:te,depthTexture:new Vi(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new An(d.framebufferWidth,d.framebufferHeight,{format:en,type:te,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),A=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function O(K){for(let z=0;z<K.removed.length;z++){let J=K.removed[z],Z=E.indexOf(J);Z>=0&&(E[Z]=null,_[Z].disconnect(J))}for(let z=0;z<K.added.length;z++){let J=K.added[z],Z=E.indexOf(J);if(Z===-1){for(let $=0;$<_.length;$++)if($>=E.length){E.push(J),Z=$;break}else if(E[$]===null){E[$]=J,Z=$;break}if(Z===-1)break}let Y=_[Z];Y&&Y.connect(J)}}function G(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let z=K.near,J=K.far;f.texture!==null&&(f.depthNear>0&&(z=f.depthNear),f.depthFar>0&&(J=f.depthFar)),w.near=S.near=v.near=z,w.far=S.far=v.far=J,(D!==w.near||L!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,L=w.far),w.layers.mask=K.layers.mask|6,v.layers.mask=w.layers.mask&-5,S.layers.mask=w.layers.mask&-3;let Z=K.parent,Y=w.cameras;G(w,Z);for(let $=0;$<Y.length;$++)G(Y[$],Z);w.projectionMatrix.copy(v.projectionMatrix),w.projectionMatrixInverse.copy(v.projectionMatrixInverse),B===null&&K.isPerspectiveCamera&&(B={camera:K,fov:K.fov,zoom:K.zoom}),k(K,w,Z)};function k(K,z,J){J===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(J.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Yr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(w)},this.getCameraTexture=function(K){return g[K]};let q=null;function j(K,z){if(c=z.getViewerPose(A||o),p=z,c!==null){let J=c.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Z=!1;J.length!==w.cameras.length&&(w.cameras.length=0,Z=!0);for(let ct=0;ct<J.length;ct++){let Bt=J[ct],St=null;if(d!==null)St=d.getViewport(Bt);else{let vt=h.getViewSubImage(u,Bt);St=vt.viewport,ct===0&&(t.setRenderTargetTextures(C,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(C))}let Dt=b[ct];Dt===void 0&&(Dt=new Mn,Dt.layers.enable(ct),Dt.viewport=new De,b[ct]=Dt),Dt.matrix.fromArray(Bt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Bt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(St.x,St.y,St.width,St.height),ct===0&&(w.matrix.copy(Dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Z===!0&&w.cameras.push(Dt)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let ct=h.getDepthInformation(J[0]);ct&&ct.isValid&&ct.texture&&f.init(ct,s.renderState)}if(Y&&Y.includes("camera-access")&&m){t.state.unbindTexture(),h=i.getBinding();for(let ct=0;ct<J.length;ct++){let Bt=J[ct].camera;if(Bt){let St=g[Bt];St||(St=new Ca,g[Bt]=St);let Dt=h.getCameraImage(Bt);St.sourceTexture=Dt}}}}for(let J=0;J<_.length;J++){let Z=E[J],Y=_[J];Z!==null&&Y!==void 0&&Y.update(Z,z,A||o)}q&&q(K,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),p=null}let at=new zp;at.setAnimationLoop(j),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},Iv=new se,jp=new ie;jp.set(-1,0,0,0,1,0,0,0,1);function xv(n,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,eu(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,x,y,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),h(f,g)):g.isMeshPhongMaterial?(r(f,g),c(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&d(f,g,C)):g.isMeshMatcapMaterial?(r(f,g),p(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),m(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&a(f,g)):g.isPointsMaterial?l(f,g,x,y):g.isSpriteMaterial?A(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===$e&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===$e&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let x=t.get(g),y=x.envMap,C=x.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(C)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(jp),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,x,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*x,f.scale.value=y*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function A(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function h(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function d(f,g,x){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function m(f,g){let x=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cv(n,t,e,i){let s={},r={};function o(x,y){let C=y.program;i.uniformBlockBinding(x,C,s[x.id])}function a(x,y){let C=s[x.id];C===void 0&&(p(x),C=l(x),s[x.id]=C,x.addEventListener("dispose",f));let _=y.program;i.updateUBOMapping(x,_);let E=t.render.frame;r[x.id]!==E&&(A(x),r[x.id]=E)}function l(x){let y=n.createBuffer(),C=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function A(x){let y=s[x.id],C=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,I=C.length;E<I;E++){let M=C[E];if(Array.isArray(M))for(let B=0,v=M.length;B<v;B++)c(M[B],E,B,_);else c(M,E,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(x,y,C,_){if(u(x,y,C,_)===!0){let E=x.__offset,I=x.value;if(Array.isArray(I)){let M=0;for(let B=0;B<I.length;B++){let v=I[B],S=m(v,!0);h(v,x.__data,M),M+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(I,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function h(x,y,C){typeof x=="number"||typeof x=="boolean"?y[C]=x:x.isMatrix3?(y[C]=x.elements[0],y[C+1]=x.elements[1],y[C+2]=x.elements[2],y[C+3]=0,y[C+4]=x.elements[3],y[C+5]=x.elements[4],y[C+6]=x.elements[5],y[C+7]=0,y[C+8]=x.elements[6],y[C+9]=x.elements[7],y[C+10]=x.elements[8],y[C+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-C),C):x.toArray(y,C)}function u(x,y,C,_){let E=x.value,I=y+"_"+C;if(Array.isArray(E)){_[I]===void 0&&(_[I]=[]);let M=_[I],B=!1;for(let v=0;v<E.length;v++)d(E[v],M,v)===!0&&(B=!0);return B}return d(E,_,I)}function d(x,y,C){if(y[C]===void 0)return typeof x=="number"||typeof x=="boolean"?y[C]=x:ArrayBuffer.isView(x)?y[C]=x.slice():y[C]=x.clone(),!0;{let _=y[C];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return y[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function p(x){let y=x.uniforms,C=0,_=16;for(let I=0,M=y.length;I<M;I++){let B=Array.isArray(y[I])?y[I]:[y[I]];for(let v=0,S=B.length;v<S;v++){let b=B[v],w=Array.isArray(b.value)?b.value:[b.value],D=Array.isArray(y[I])||Array.isArray(b.value),L=C;for(let Q=0,O=w.length;Q<O;Q++){let G=w[Q],k=m(G,D),q=C%_,j=q%k.boundary,at=q+j;C+=j,at!==0&&_-at<k.storage&&(C+=_-at),Q===0&&(L=C),C+=k.storage}let F=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new F((C-L)/Float32Array.BYTES_PER_ELEMENT),b.__offset=L}}let E=C%_;return E>0&&(C+=_-E),x.__size=C,x.__cache={},this}function m(x,y){let C={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(C.boundary=4,C.storage=4):x.isVector2?(C.boundary=8,C.storage=8):x.isVector3||x.isColor?(C.boundary=16,C.storage=12):x.isVector4?(C.boundary=16,C.storage=16):x.isMatrix3?(C.boundary=16,C.storage=48):x.isMatrix4?(C.boundary=16,C.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(C.boundary=16,C.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function f(x){let y=x.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function _v(){return _i===null&&(_i=new Qe(yv,16,16,ln,tn),_i.name="DFG_LUT",_i.minFilter=he,_i.magFilter=he,_i.wrapS=ei,_i.wrapT=ei,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var tA=class{constructor(t={}){let{canvas:e=fp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:A=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=te}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=d,f=new Set([Ql,Dl,Rl]),g=new Set([te,ri,Wi,tr,bl,Tl]),x=new Uint32Array(4),y=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,I=[],M=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1,b=null,w=null,D=null,L=null;this._outputColorSpace=me;let F=0,Q=0,O=null,G=-1,k=null,q=new De,j=new De,at=null,K=new Mt(0),z=0,J=e.width,Z=e.height,Y=1,$=null,Ct=null,ct=new De(0,0,J,Z),Bt=new De(0,0,J,Z),St=!1,Dt=new mi,vt=new rl,Qt=!1,Yt=!1,Ht=new se,_e=new U,le=new De,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function de(){return O===null?Y:1}let V=i;function Me(R,W){return e.getContext(R,W)}let oe,Ft,ut,ae,Nt,qt,N,T,H,rt,ot,ft,mt,tt,X,lt,yt,P,it,At,gt,xt,_t;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:A,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){let W="webgl2";if(V=Me(W,R),V===null)throw Me(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),$t("WebGLRenderer: "+R.message),R}function Wt(){oe=new QE(V),oe.init(),gt=new pv(V,oe),Ft=new _E(V,oe,t,gt),ut=new fv(V,oe),Ft.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),w=V.createFramebuffer(),D=V.createFramebuffer(),L=V.createFramebuffer(),ae=new NE(V),Nt=new $M,qt=new dv(V,oe,ut,Nt,Ft,gt,ae),N=new DE(v),T=new LC(V),xt=new CE(V,T),H=new FE(V,T,ae,xt),rt=new PE(V,H,T,xt,ae),P=new UE(V,Ft,qt),X=new EE(Nt),ot=new jM(v,N,oe,Ft,xt,X),ft=new xv(v,Nt),mt=new ev,tt=new av(oe),yt=new xE(v,N,ut,rt,p,l),lt=new uv(v,rt,Ft),_t=new Cv(V,ae,Ft,ut),it=new yE(V,oe,ae),At=new LE(V,oe,ae),ae.programs=ot.programs,v.capabilities=Ft,v.extensions=oe,v.properties=Nt,v.renderLists=mt,v.shadowMap=lt,v.state=ut,v.info=ae}m!==te&&(B=new GE(m,e.width,e.height,a,s,r));let dt=new pu(v,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R===void 0||R===Y||(Y=R,this.setSize(J,Z,!1))},this.getSize=function(R){return R.set(J,Z)},this.setSize=function(R,W,st=!0){if(dt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,Z=W,e.width=Math.floor(R*Y),e.height=Math.floor(W*Y),st===!0&&(e.style.width=R+"px",e.style.height=W+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(J*Y,Z*Y).floor()},this.setDrawingBufferSize=function(R,W,st){J=R,Z=W,Y=st,e.width=Math.floor(R*st),e.height=Math.floor(W*st),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(m===te){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,W,st,et){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,W,st,et),ut.viewport(q.copy(ct).multiplyScalar(de()).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,W,st,et){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,W,st,et),ut.scissor(j.copy(Bt).multiplyScalar(de()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){ut.setScissorTest(St=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){Ct=R},this.getClearColor=function(R){return R.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,st=!0){let et=0;if(R){let nt=!1;if(O!==null){let Et=O.texture.format;nt=f.has(Et)}if(nt){let Et=O.texture.type,Pt=g.has(Et),ht=yt.getClearColor(),pt=yt.getClearAlpha(),Vt=ht.r,Jt=ht.g,pe=ht.b;Pt?(x[0]=Vt,x[1]=Jt,x[2]=pe,x[3]=pt,V.clearBufferuiv(V.COLOR,0,x)):(y[0]=Vt,y[1]=Jt,y[2]=pe,y[3]=pt,V.clearBufferiv(V.COLOR,0,y))}else et|=V.COLOR_BUFFER_BIT}W&&(et|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(et|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&V.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),b=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),B!==null&&B.dispose(),yt.dispose(),mt.dispose(),tt.dispose(),qt.dispose(),Nt.dispose(),N.dispose(),rt.dispose(),H.dispose(),xt.dispose(),_t.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ss),dt.removeEventListener("sessionend",Yo),He.stop()};function ne(R){R.preventDefault(),Aa("WebGLRenderer: Context Lost."),S=!0}function Ot(){Aa("WebGLRenderer: Context Restored."),S=!1;let R=ae.autoReset,W=lt.enabled,st=lt.autoUpdate,et=lt.needsUpdate,nt=lt.type;Wt(),ae.autoReset=R,lt.enabled=W,lt.autoUpdate=st,lt.needsUpdate=et,lt.type=nt}function wt(R){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ae(R){let W=R.target;W.removeEventListener("dispose",Ae),Pe(W)}function Pe(R){yn(R),Nt.remove(R)}function yn(R){let W=Nt.get(R).programs;W!==void 0&&(W.forEach(function(st){ot.releaseProgram(st)}),(R.isShaderMaterial||R.isNodeMaterial)&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,st,et,nt,Et){W===null&&(W=Ie);let Pt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,ht=Jo(R,W,st,et,nt);ut.setMaterial(et,Pt);let pt=st.index,Vt=1;if(et.wireframe===!0){if(pt=H.getWireframeAttribute(st),pt===void 0)return;Vt=2}let Jt=st.drawRange,pe=st.attributes.position,Gt=Jt.start*Vt,ue=(Jt.start+Jt.count)*Vt;Et!==null&&(Gt=Math.max(Gt,Et.start*Vt),ue=Math.min(ue,(Et.start+Et.count)*Vt)),pt!==null?(Gt=Math.max(Gt,0),ue=Math.min(ue,pt.count)):pe!=null&&(Gt=Math.max(Gt,0),ue=Math.min(ue,pe.count));let Oe=ue-Gt;if(Oe<0||Oe===1/0)return;xt.setup(nt,et,ht,st,pt);let be,Re=it;if(pt!==null&&(be=T.get(pt),Re=At,Re.setIndex(be)),nt.isMesh)et.wireframe===!0?(ut.setLineWidth(et.wireframeLinewidth*de()),Re.setMode(V.LINES)):Re.setMode(V.TRIANGLES);else if(nt.isLine){let dn=et.linewidth;dn===void 0&&(dn=1),ut.setLineWidth(dn*de()),nt.isLineSegments?Re.setMode(V.LINES):nt.isLineLoop?Re.setMode(V.LINE_LOOP):Re.setMode(V.LINE_STRIP)}else nt.isPoints?Re.setMode(V.POINTS):nt.isSprite&&Re.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Re.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let dn=nt._multiDrawStarts,kt=nt._multiDrawCounts,_n=nt._multiDrawCount,ve=pt?T.get(pt).bytesPerElement:1,Qs=Nt.get(et).currentProgram.getUniforms();for(let pn=0;pn<_n;pn++)Qs.setValue(V,"_gl_DrawID",pn),Re.render(dn[pn]/ve,kt[pn])}else if(nt.isInstancedMesh)Re.renderInstances(Gt,Oe,nt.count);else if(st.isInstancedBufferGeometry){let dn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,kt=Math.min(st.instanceCount,dn);Re.renderInstances(Gt,Oe,kt)}else Re.render(Gt,Oe)};function yr(R,W,st,et){b!==null&&R.isNodeMaterial&&b.setObject(et,R),Qt===!0&&X.setState(R,st,!1),R.transparent===!0&&R.side===re&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,Qi(R,W,et),R.side=bn,R.needsUpdate=!0,Qi(R,W,et),R.side=re):Qi(R,W,et)}this.compile=function(R,W,st=null){st===null&&(st=R),b!==null&&b.renderStart(R,W,st),E=tt.get(st),E.init(W),M.push(E),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),R!==st&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),E.setupLights(),b!==null&&b.updateLights(E.state.lightsArray),Yt=this.localClippingEnabled,Qt=X.init(this.clippingPlanes,Yt),Qt===!0&&X.setGlobalState(this.clippingPlanes,W),b!==null&&lt.render(E.state.shadowsArray,st,W);let et=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Et=nt.material;if(Et)if(Array.isArray(Et))for(let Pt=0;Pt<Et.length;Pt++){let ht=Et[Pt];yr(ht,st,W,nt),et.add(ht)}else yr(Et,st,W,nt),et.add(Et)}),E=M.pop(),b!==null&&b.renderEnd(),et},this.compileAsync=function(R,W,st=null){let et=this.compile(R,W,st);return new Promise(nt=>{function Et(){if(et.forEach(function(Pt){let pt=Nt.get(Pt).currentProgram;(pt===void 0||pt.isReady())&&et.delete(Pt)}),et.size===0){nt(R);return}setTimeout(Et,10)}oe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ko=null;function fc(R){Ko&&Ko(R)}function ss(){He.stop()}function Yo(){He.start()}let He=new zp;He.setAnimationLoop(fc),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(R){Ko=R,dt.setAnimationLoop(R),R===null?He.stop():He.start()},dt.addEventListener("sessionstart",ss),dt.addEventListener("sessionend",Yo),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b!==null&&b.renderStart(R,W);let st=dt.enabled===!0&&dt.isPresenting===!0,et=B!==null&&(O===null||st)&&B.begin(v,O);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,O),E=tt.get(R,M.length),E.init(W),E.state.textureUnits=qt.getTextureUnits(),M.push(E),Ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?vt.setFromArrayCamera(W):Dt.setFromProjectionMatrix(Ht,Pn,W.reversedDepth),Yt=this.localClippingEnabled,Qt=X.init(this.clippingPlanes,Yt),_=mt.get(R,I.length),_.init(),I.push(_),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Pt=v.xr.getDepthSensingMesh();Pt!==null&&_r(Pt,W,-1/0,v.sortObjects)}_r(R,W,0,v.sortObjects),_.finish(),b!==null&&b.updateLights(E.state.lightsArray),v.sortObjects===!0&&_.sort($,Ct),Zt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Zt&&yt.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&X.beginShadows();let nt=E.state.shadowsArray;if(lt.render(nt,R,W),Qt===!0&&X.endShadows(),(et&&B.hasRenderPass())===!1){let Pt=_.opaque,ht=_.transmissive;if(E.setupLights(),W.isArrayCamera){let pt=W.cameras;if(ht.length>0)for(let Vt=0,Jt=pt.length;Vt<Jt;Vt++){let pe=pt[Vt];Di(Pt,ht,R,pe)}Zt&&yt.render(R);for(let Vt=0,Jt=pt.length;Vt<Jt;Vt++){let pe=pt[Vt];Rs(_,R,pe,pe.viewport)}}else ht.length>0&&Di(Pt,ht,R,W),Zt&&yt.render(R),Rs(_,R,W)}O!==null&&Q===0&&(qt.updateMultisampleRenderTarget(O),qt.updateRenderTargetMipmap(O)),et&&B.end(v),R.isScene===!0&&R.onAfterRender(v,R,W),xt.resetDefaultState(),G=-1,k=null,M.pop(),M.length>0?(E=M[M.length-1],qt.setTextureUnits(E.state.textureUnits),Qt===!0&&X.setGlobalState(v.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?_=I[I.length-1]:_=null,b!==null&&b.renderEnd()};function _r(R,W,st,et){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Pt=W.isArrayCamera?vt:Dt;if(!R.frustumCulled||R.intersectsFrustum(Pt)){et&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);let ht=rt.update(R),pt=R.material;pt.visible&&_.push(R,ht,pt,st,le.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Pt=W.isArrayCamera?vt:Dt;if(!R.frustumCulled||R.intersectsFrustum(Pt)){let ht=rt.update(R),pt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),le.copy(ht.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(pt)){let Vt=ht.groups;for(let Jt=0,pe=Vt.length;Jt<pe;Jt++){let Gt=Vt[Jt],ue=pt[Gt.materialIndex];ue&&ue.visible&&_.push(R,ht,ue,st,le.z,Gt,W)}}else pt.visible&&_.push(R,ht,pt,st,le.z,null,W)}}}let Et=R.children;for(let Pt=0,ht=Et.length;Pt<ht;Pt++)_r(Et[Pt],W,st,et)}function Rs(R,W,st,et){let{opaque:nt,transmissive:Et,transparent:Pt}=R;E.setupLightsView(st),Qt===!0&&X.setGlobalState(v.clippingPlanes,st),et&&ut.viewport(q.copy(et)),nt.length>0&&qn(nt,W,st),Et.length>0&&qn(Et,W,st),Pt.length>0&&qn(Pt,W,st),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Di(R,W,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[et.id]===void 0){let Gt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[et.id]=new An(1,1,{generateMipmaps:!0,type:Gt?tn:te,minFilter:Ne,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Et=E.state.transmissionRenderTarget[et.id],Pt=et.viewport||q;Et.setSize(Pt.z*v.transmissionResolutionScale,Pt.w*v.transmissionResolutionScale);let ht=v.getRenderTarget(),pt=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(Et),v.getClearColor(K),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&yt.render(st);let Jt=v.toneMapping;v.toneMapping=xi;let pe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),E.setupLightsView(et),Qt===!0&&X.setGlobalState(v.clippingPlanes,et),qn(R,st,et),qt.updateMultisampleRenderTarget(Et),qt.updateRenderTargetMipmap(Et),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ue=0,Oe=W.length;ue<Oe;ue++){let be=W[ue],{object:Re,geometry:dn,material:kt,group:_n}=be;if(kt.side===re&&Re.layers.test(et.layers)){let ve=kt.side;kt.side=$e,kt.needsUpdate=!0,Ai(Re,st,et,dn,kt,_n),kt.side=ve,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(qt.updateMultisampleRenderTarget(Et),qt.updateRenderTargetMipmap(Et))}v.setRenderTarget(ht,pt,Vt),v.setClearColor(K,z),pe!==void 0&&(et.viewport=pe),v.toneMapping=Jt}function qn(R,W,st){let et=W.isScene===!0?W.overrideMaterial:null;for(let nt=0,Et=R.length;nt<Et;nt++){let Pt=R[nt],{object:ht,geometry:pt,group:Vt}=Pt,Jt=Pt.material;Jt.allowOverride===!0&&et!==null&&(Jt=et),ht.layers.test(st.layers)&&Ai(ht,W,st,pt,Jt,Vt)}}function Ai(R,W,st,et,nt,Et){b!==null&&nt.isNodeMaterial&&b.setObject(R,nt),R.onBeforeRender(v,W,st,et,nt,Et),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(v,W,st,et,R,Et),nt.transparent===!0&&nt.side===re&&nt.forceSinglePass===!1?(nt.side=$e,nt.needsUpdate=!0,v.renderBufferDirect(st,W,et,nt,R,Et),nt.side=bn,nt.needsUpdate=!0,v.renderBufferDirect(st,W,et,nt,R,Et),nt.side=re):v.renderBufferDirect(st,W,et,nt,R,Et),R.onAfterRender(v,W,st,et,nt,Et)}function Wo(R){let W=0;for(let st of R)st.texture!==null&&W++;return W}function Qi(R,W,st){W.isScene!==!0&&(W=Ie);let et=Nt.get(R),nt=E.state.lights,Et=E.state.shadowsArray,Pt=nt.state.version,ht=ot.getParameters(R,nt.state,Et,W,st,E.state.lightProbeGridArray),pt=ot.getProgramCacheKey(ht),Vt=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,et.fog=W.fog;let Jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=N.get(R.envMap||et.environment,Jt),et.envMapRotation=et.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",Ae),Vt=new Map,et.programs=Vt,et.programVariants=new Map);let pe=Vt.get(pt);if(pe!==void 0){if(et.currentProgram===pe&&et.lightsStateVersion===Pt)return qo(R,ht),pe}else ht.uniforms=ot.getUniforms(R),b!==null&&R.isNodeMaterial&&b.build(R,st,ht),R.onBeforeCompile(ht,v),pe=ot.acquireProgram(ht,pt),Vt.set(pt,pe),et.uniforms=ht.uniforms;let Gt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=X.uniform),qo(R,ht),et.needsLights=rs(R),et.lightsStateVersion=Pt,et.needsLights&&(Gt.ambientLightColor.value=nt.state.ambient,Gt.sunLights.value=nt.state.sun,Gt.sunLightShadows.value=nt.state.sunShadow,Gt.directionalLights.value=nt.state.directional,Gt.directionalLightShadows.value=nt.state.directionalShadow,Gt.spotLights.value=nt.state.spot,Gt.spotLightShadows.value=nt.state.spotShadow,Gt.rectAreaLights.value=nt.state.rectArea,Gt.ltc_1.value=nt.state.rectAreaLTC1,Gt.ltc_2.value=nt.state.rectAreaLTC2,Gt.pointLights.value=nt.state.point,Gt.pointLightShadows.value=nt.state.pointShadow,Gt.hemisphereLights.value=nt.state.hemi,Gt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Gt.sunShadowCascade.value=nt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=nt.state.spotLightMatrix,Gt.spotLightMap.value=nt.state.spotLightMap,Gt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Wo(E.state.lightProbeGridArray),et.currentProgram=pe,et.uniformsList=null,pe}function Er(R,W,st,et,nt){let Et=Nt.get(R),Pt=Et.currentProgram.id+","+et+","+nt,ht=Et.programVariants.get(Pt);return ht===void 0?(ht=Qi(R,W,st),Et.programVariants.set(Pt,ht)):(Et.currentProgram=ht,Et.uniformsList=null,Et.outputColorSpace=et,Et.toneMapping=nt),ht}function dc(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Co.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function qo(R,W){let st=Nt.get(R);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function Jo(R,W,st,et,nt){W.isScene!==!0&&(W=Ie),qt.resetTextureUnits();let Et=W.fog,Pt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?W.environment:null,ht=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ge.workingColorSpace,pt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Vt=N.get(et.envMap||Pt,pt),Jt=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pe=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!st.morphAttributes.position,ue=!!st.morphAttributes.normal,Oe=!!st.morphAttributes.color,be=xi;et.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(be=v.toneMapping);let Re=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,dn=Re!==void 0?Re.length:0,kt=Nt.get(et),_n=E.state.lights;if(Qt===!0&&(Yt===!0||R!==k)){let Ge=R===k&&et.id===G;X.setState(et,R,Ge)}let ve=!1,Qs=!1;et.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==_n.state.version||nt.isBatchedMesh&&kt.batching===!1||!nt.isBatchedMesh&&kt.batching===!0||nt.isBatchedMesh&&kt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&kt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&kt.instancing===!1||!nt.isInstancedMesh&&kt.instancing===!0||nt.isSkinnedMesh&&kt.skinning===!1||!nt.isSkinnedMesh&&kt.skinning===!0||nt.isInstancedMesh&&kt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&kt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&kt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&kt.instancingMorph===!1&&nt.morphTexture!==null||kt.envMap!==Vt||et.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==X.numPlanes||kt.numIntersection!==X.numIntersection)||kt.vertexAlphas!==Jt||kt.vertexTangents!==pe||kt.morphTargets!==Gt||kt.morphNormals!==ue||kt.morphColors!==Oe||kt.morphTargetsCount!==dn||kt.numLightProbeGrids!==Wo(E.state.lightProbeGridArray)?ve=!0:(kt.outputColorSpace!==ht||kt.toneMapping!==be)&&(Qs=!0):(ve=!0,kt.__version=et.version);let pn=kt.currentProgram;(ve===!0||Qs===!0)&&(pn=Qs===!0?Er(et,W,nt,ht,be):Qi(et,W,nt),b&&et.isNodeMaterial&&b.onUpdateProgram(et,pn,kt));let pc=!1,os=!1,Fs=!1,Ee=pn.getUniforms(),an=kt.uniforms;if(ut.useProgram(pn.program)&&(pc=!0,os=!0,Fs=!0),et.id!==G&&(G=et.id,os=!0),pc||k!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(V,"projectionMatrix",R.projectionMatrix),Ee.setValue(V,"viewMatrix",R.matrixWorldInverse);let Ze=Ee.map.cameraPosition;Ze!==void 0&&Ze.setValue(V,_e.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&Ee.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ee.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,os=!0,Fs=!0)}if(kt.needsLights&&(_n.state.sunShadowMap.length>0&&Ee.setValue(V,"sunShadowMap",_n.state.sunShadowMap,qt),_n.state.directionalShadowMap.length>0&&Ee.setValue(V,"directionalShadowMap",_n.state.directionalShadowMap,qt),_n.state.spotShadowMap.length>0&&Ee.setValue(V,"spotShadowMap",_n.state.spotShadowMap,qt),_n.state.pointShadowMap.length>0&&Ee.setValue(V,"pointShadowMap",_n.state.pointShadowMap,qt)),nt.isSkinnedMesh){Ee.setOptional(V,nt,"bindMatrix"),Ee.setOptional(V,nt,"bindMatrixInverse");let Ge=nt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(V,"boneTexture",Ge.boneTexture,qt))}nt.isBatchedMesh&&(Ee.setOptional(V,nt,"batchingTexture"),Ee.setValue(V,"batchingTexture",nt._matricesTexture,qt),Ee.setOptional(V,nt,"batchingIdTexture"),Ee.setValue(V,"batchingIdTexture",nt._indirectTexture,qt),Ee.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(V,"batchingColorTexture",nt._colorsTexture,qt));let Jn=st.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&P.update(nt,st,pn),(os||kt.receiveShadow!==nt.receiveShadow)&&(kt.receiveShadow=nt.receiveShadow,Ee.setValue(V,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=_v()),os){if(Ee.setValue(V,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&KA(an,Fs),Et&&et.fog===!0&&ft.refreshFogUniforms(an,Et),ft.refreshMaterialUniforms(an,et,Y,Z,E.state.transmissionRenderTarget[R.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ge=C,Ze=0;for(let hi of E.state.lightProbeGridArray)hi.texture!==null&&(Ge.textures[Ze]=hi.texture,Ge.min[Ze]=hi.boundingBox.min,Ge.max[Ze]=hi.boundingBox.max,Ge.resolution[Ze]=hi.resolution,Ge.intensity[Ze]=hi.intensity,Ze++);for(let hi in Ge)Ge[hi].length=Ze;an.probesSH.value=Ge.textures,an.probesMin.value=Ge.min,an.probesMax.value=Ge.max,an.probesResolution.value=Ge.resolution,an.probesIntensity.value=Ge.intensity}Co.upload(V,dc(kt),an,qt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Co.upload(V,dc(kt),an,qt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ee.setValue(V,"center",nt.center),Ee.setValue(V,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(V,"normalMatrix",nt.normalMatrix),Ee.setValue(V,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Ge=et.uniformsGroups;for(let Ze=0,hi=Ge.length;Ze<hi;Ze++){let Vf=Ge[Ze];_t.update(Vf,pn),_t.bind(Vf,pn)}}return pn}function KA(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function rs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,W,st){let et=Nt.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Nt.get(R.texture).__webglTexture=W,Nt.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let st=Nt.get(R);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,st=0){O=R,F=W,Q=st;let et=null,nt=!1,Et=!1;if(R){let ht=Nt.get(R);if(ht.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(V.FRAMEBUFFER,ht.__webglFramebuffer),q.copy(R.viewport),j.copy(R.scissor),at=R.scissorTest,ut.viewport(q),ut.scissor(j),ut.setScissorTest(at),G=-1;return}else if(ht.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(ht.__hasExternalTextures)qt.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Jt=R.depthTexture;if(ht.__boundDepthTexture!==Jt){if(Jt!==null&&Nt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}let pt=R.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Et=!0);let Vt=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[W])?et=Vt[W][st]:et=Vt[W],nt=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?et=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?et=Vt[st]:et=Vt,q.copy(R.viewport),j.copy(R.scissor),at=R.scissorTest}else q.copy(ct).multiplyScalar(Y).round(),j.copy(Bt).multiplyScalar(Y).round(),at=St;if(st!==0&&(et=w),ut.bindFramebuffer(V.FRAMEBUFFER,et)&&ut.drawBuffers(R,et),ut.viewport(q),ut.scissor(j),ut.setScissorTest(at),nt){let ht=Nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht.__webglTexture,st)}else if(Et){let ht=W;for(let pt=0;pt<R.textures.length;pt++){let Vt=Nt.get(R.textures[pt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+pt,Vt.__webglTexture,st,ht)}}else if(R!==null&&st!==0){let ht=Nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,st)}G=-1};function Ds(R){let W=Nt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=Ft.textureFormatReadable(R.format),W.__typeReadable=Ft.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,st,et,nt,Et,Pt,ht=0){if(!(R&&R.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(pt=pt[Pt]),Array.isArray(pt)&&(pt=pt[0]),pt){let Vt=ut.getBoundFramebuffer(V.READ_FRAMEBUFFER);ut.bindFramebuffer(V.READ_FRAMEBUFFER,pt);try{let Jt=R.textures[ht],pe=Jt.format,Gt=Jt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ht);let ue=Ds(Jt);if(ue.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-et&&st>=0&&st<=R.height-nt&&V.readPixels(W,st,et,nt,gt.convert(pe),gt.convert(Gt),Et)}finally{ut.bindFramebuffer(V.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,W,st,et,nt,Et,Pt,ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(pt=pt[Pt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(W>=0&&W<=R.width-et&&st>=0&&st<=R.height-nt){let Vt=ut.getBoundFramebuffer(V.READ_FRAMEBUFFER);ut.bindFramebuffer(V.READ_FRAMEBUFFER,pt);let Jt=R.textures[ht],pe=Jt.format,Gt=Jt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ht);let ue=Ds(Jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(W,st,et,nt,gt.convert(pe),gt.convert(Gt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(V.READ_FRAMEBUFFER,Vt);let be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await pp(V,be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Oe),V.deleteSync(be),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,st=0){let et=Math.pow(2,-st),nt=Math.floor(R.image.width*et),Et=Math.floor(R.image.height*et),Pt=W!==null?W.x:0,ht=W!==null?W.y:0;qt.setTexture2D(R,0),ut.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,st,0,0,Pt,ht,nt,Et),ut.unbindTexture()},this.copyTextureToTexture=function(R,W,st=null,et=null,nt=0,Et=0){let Pt,ht,pt,Vt,Jt,pe,Gt,ue,Oe,be=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(st!==null)Pt=st.max.x-st.min.x,ht=st.max.y-st.min.y,pt=st.isBox3?st.max.z-st.min.z:1,Vt=st.min.x,Jt=st.min.y,pe=st.isBox3?st.min.z:0;else{let Ee=Math.pow(2,-nt);Pt=Math.floor(R.width*Ee),ht=Math.floor(R.height*Ee),R.isDataArrayTexture?pt=be.depth:R.isData3DTexture?pt=Math.floor(be.depth*Ee):pt=1,Vt=0,Jt=0,pe=0}et!==null?(Gt=et.x,ue=et.y,Oe=et.z):(Gt=0,ue=0,Oe=0);let Re=gt.convert(W.format),dn=gt.convert(W.type),kt;W.isData3DTexture?(qt.setTexture3D(W,0),kt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qt.setTexture2DArray(W,0),kt=V.TEXTURE_2D_ARRAY):(qt.setTexture2D(W,0),kt=V.TEXTURE_2D),ut.activeTexture(V.TEXTURE0),ut.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),ut.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ut.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let _n=ut.getParameter(V.UNPACK_ROW_LENGTH),ve=ut.getParameter(V.UNPACK_IMAGE_HEIGHT),Qs=ut.getParameter(V.UNPACK_SKIP_PIXELS),pn=ut.getParameter(V.UNPACK_SKIP_ROWS),pc=ut.getParameter(V.UNPACK_SKIP_IMAGES);ut.pixelStorei(V.UNPACK_ROW_LENGTH,be.width),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be.height),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,Vt),ut.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,pe);let os=R.isDataArrayTexture||R.isData3DTexture,Fs=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Ee=Nt.get(R),an=Nt.get(W),Jn=Nt.get(Ee.__renderTarget),Ge=Nt.get(an.__renderTarget);ut.bindFramebuffer(V.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ze=0;Ze<pt;Ze++)os&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,nt,pe+Ze),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(W).__webglTexture,Et,Oe+Ze)),V.blitFramebuffer(Vt,Jt,Vt+Pt,Jt+ht,Gt,ue,Gt+Pt,ue+ht,V.DEPTH_BUFFER_BIT,V.NEAREST);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||Nt.has(R)){let Ee=Nt.get(R),an=Nt.get(W);ut.bindFramebuffer(V.READ_FRAMEBUFFER,D),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let Jn=0;Jn<pt;Jn++)os?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,pe+Jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,nt),Fs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,an.__webglTexture,Et,Oe+Jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,an.__webglTexture,Et),nt!==0?V.blitFramebuffer(Vt,Jt,Vt+Pt,Jt+ht,Gt,ue,Gt+Pt,ue+ht,V.COLOR_BUFFER_BIT,V.NEAREST):Fs?V.copyTexSubImage3D(kt,Et,Gt,ue,Oe+Jn,Vt,Jt,Pt,ht):V.copyTexSubImage2D(kt,Et,Gt,ue,Vt,Jt,Pt,ht);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(kt,Et,Gt,ue,Oe,Pt,ht,pt,Re,dn,be.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(kt,Et,Gt,ue,Oe,be.width,be.height,pt,Re,be.data):V.texSubImage3D(kt,Et,Gt,ue,Oe,Pt,ht,pt,Re,dn,be):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,Gt,ue,Pt,ht,Re,dn,be.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,Gt,ue,be.width,be.height,Re,be.data):V.texSubImage2D(V.TEXTURE_2D,Et,Gt,ue,Pt,ht,Re,dn,be);ut.pixelStorei(V.UNPACK_ROW_LENGTH,_n),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ve),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,Qs),ut.pixelStorei(V.UNPACK_SKIP_ROWS,pn),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,pc),Et===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(kt),ut.unbindTexture()},this.initRenderTarget=function(R){Nt.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){F=0,Q=0,O=null,ut.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Ev={sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]};function $p(n,t,e){for(let[r,o]of Object.entries(Ev)){let a=e&&o.length>4?o.filter((A,c)=>c%2===0||c===o.length-1):o,l=e?r==="sleeve"?10:6:12;n[r]=new Vs(a.map(([A,c])=>new Tt(c,A-.5)),l)}let i=n.arm.attributes.position,s=new Float32Array(i.count*3);for(let r=0;r<i.count;r++){let o=i.getY(r)+.5,a=.66+.4*Math.sin(Math.PI*(.12+.88*o));s.fill(a,r*3,r*3+3)}n.arm.setAttribute("color",new Kt(s,3)),t.arm=new we({vertexColors:!0})}import{at as t0,road as Eo,length as e0}from"./race.js";var _s=40,Mi=new Float32Array(e0/_s*4);for(let n=0;n<Mi.length;n+=4){let t=n/4*(_s/5)*3,e=Eo[t],i=e,s=Eo[t+1],r=s;for(let o=t+3;o<=t+_s/5*3;o+=3)e=Math.min(e,Eo[o]),i=Math.max(i,Eo[o]),s=Math.min(s,Eo[o+1]),r=Math.max(r,Eo[o+1]);Mi[n]=e,Mi[n+1]=s,Mi[n+2]=i,Mi[n+3]=r}function n0(n,t,e,i,s,r,o){let a=Math.floor(n/s)*s,l=Math.floor((a-320)/_s)*_s;for(let A=l;A<=a+320;A+=_s){let c=Math.max(0,Math.min(Mi.length-4,A/_s*4));if(t<Mi[c]-i||e<Mi[c+1]-i||t>Mi[c+2]+i||e>Mi[c+3]+i)continue;let h=Math.min(320,A-a+_s-s);for(let u=Math.max(-320,A-a);u<=h;u+=s){if(Math.abs(u)<r)continue;let d=n+u;if(o&&(d<0||d>e0))continue;let p=t-t0(d,0),m=e-t0(d,1);if(p*p+m*m<i*i)return!1}}return!0}function i0(n,t,e){return n0(n,t,e,7,5,15,!1)}function s0(n,t,e){return n0(n,t,e,11,10,20,!0)}function gu(n,t){let e=(n-1)**2*6,i=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<n;r++)for(let o=1;o<n;o++){let a=r*n+o;i[s++]=a-n-1,i[s++]=a-1,i[s++]=a,i[s++]=a-n-1,i[s++]=a,i[s++]=a-n}return t&&i.set(t,e),i}var iA=128*28.06,sA=5900;function Mv(n){let t=new Set;for(let e=0;e<=65e3;e+=500){let i=n(e,0),s=n(e,1),r=Math.ceil((i-sA)/iA-.5),o=Math.floor((i+sA)/iA-.5),a=Math.ceil((s-sA)/iA-.5),l=Math.floor((s+sA)/iA-.5);for(let A=a;A<=l;A++)for(let c=r;c<=o;c++)t.add(A*32+c)}return(e,i)=>t.has(i/128*32+e/128)}var vv=[3363633,7569482,9078900,11842474].map(n=>new Mt(n));function r0(n,t,e){let i=t?4:2,s=128/i+1,r=s*s,o=i/2,a=i*640,l=6*i*28.06,A=Mv(e),c=new Kt(gu(s),1),h=new Kt(new Int16Array(2*r),2),u=new Float32Array(r);function d(p,m){let f=new Lt,g=new Float32Array(r*3),x=new Float32Array(r*3),y=t?null:new Float32Array(r*2),C=t?null:new Float32Array(r*3),_=0;for(let I=0;I<=128;I+=i)for(let M=0;M<=128;M+=i){let B=(m+I)*640+(p+M)/2,v=n[B],S=n[B-o]-n[B+o],b=n[B-a]-n[B+a],w=n[B-a-o]-n[B+a+o],D=2*S+w-b,L=2*b+w-S,F=1/Math.sqrt(D*D+l*l+L*L);if(g[3*_]=D*F,g[3*_+1]=l*F,g[3*_+2]=L*F,u[_]=v,x[3*_]=(p+M)*28.06,x[3*_+1]=v,x[3*_+2]=(m+I)*28.06,!t){y[2*_]=(p+M-255.5)/2048,y[2*_+1]=1-(m+I+.5)/1024;let Q=vv[v>2520?3:v>2080?2:v>1660?1:0],O=Math.imul(B,2654435761),k=.74+.4*((Math.imul(O^O>>>16,2246822507)>>>0)/4294967296);C[3*_]=Q.r*k,C[3*_+1]=Q.g*k,C[3*_+2]=Q.b*k}_++}f.setAttribute("position",new Kt(x,3)),y&&f.setAttribute("uv",new Kt(y,2)),C&&f.setAttribute("color",new Kt(C,3));let E=A(p,m);return f.setIndex(E?c.clone():c),f.setAttribute("normal",new Kt(g,3)),E||f.setAttribute("ridgeDelta",h),{geometry:f,detailed:E}}return{cols:s,step:i,elevation:u,tile:d}}function za(n,t,e){for(let i=0;i<e.length;i++){let{normal:s,constant:r}=e[i];if(s.x*n[s.x<0?t:t+3]+s.y*n[s.y<0?t+1:t+4]+s.z*n[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function cr(n,t,e=0,i=t.count){let s=n.attributes.position.array,r=n.attributes.ridgeDelta?.array,o=t.array,a=3*(i>3e3?128:48),l=new Float32Array(6*Math.ceil(i/a)),A=e+i;for(let c=e,h=0;c<A;c+=a,h+=6){let u=1/0,d=1/0,p=1/0,m=-1/0,f=-1/0,g=-1/0,x=Math.min(A,c+a);for(let y=c;y<x;y++){let C=o[y],_=C*3,E=s[_],I=s[_+1],M=s[_+2];u=Math.min(u,E),m=Math.max(m,E),p=Math.min(p,M),g=Math.max(g,M);let B=r?r[C*2]/16:0,v=r?r[C*2+1]/16:0;d=Math.min(d,I+Math.min(0,B,v)),f=Math.max(f,I+Math.max(0,B,v))}l[h]=u,l[h+1]=d,l[h+2]=p,l[h+3]=m,l[h+4]=f,l[h+5]=g}return function({planes:h}){let u=0,d=l.length;for(;u<d&&za(l,u,h);)u+=6;for(;d>u+6&&za(l,d-6,h);)d-=6;let p=Math.min(i,u/6*a);n.setIndex(t),n.setDrawRange(e+p,Math.min(i,d/6*a)-p)}}import{wheelRadius as Ha}from"./gearing.js";function o0(n,t){let e=n.steerLoad??n.bank*9.81,i=(n.steerLoad==null?t:0)+e/Math.max(12,n.v*n.v);return Math.max(-.36,Math.min(.36,Math.atan(i*1.02)))}var vi=new U(0,Ha,-.51),mu=new U(0,.868,-.395).sub(vi).normalize();function a0(){let n=new xe,t=new U,e=new xe;function i(A,c=0,h=1){let u=Math.sin(A);n.setFromAxisAngle(mu,Math.atan2(u*h,mu.y*Math.cos(A)+mu.z*c*u)),t.copy(vi).applyQuaternion(n).negate().add(vi)}function s(A){return A.applyQuaternion(n).add(t)}function r(A,c=0){return c>=1?A:A.premultiply(c>0?e.identity().slerp(n,1-c):n)}let o=new U,a={x:0,z:0,yaw:0,rearX:0,rearZ:0,pitch:0,lift:0};function l(A,c,h){if(n.y===0)return a.x=a.rearX=-h*A,a.z=vi.z,a.rearZ=-vi.z,a.pitch=a.yaw=0,a.lift=h*(1-c),a;o.set(1,0,0).applyQuaternion(n);let u=c*o.x-A*o.y,d=A*o.x+c*o.y,p=o.z,m=Ha-h,f=Ha*c,g=Math.sqrt(u*u+p*p),x=h*(c-1),y=f-m*g-h,C=vi.z+m*d*p/g,_=(y-x)/(C+vi.z),E=1/Math.sqrt(1+_*_),I=_*E,M=E*d-I*p,B=I*d+E*p,v=m*M/Math.sqrt(u*u+B*B);a.x=v*u-Ha*A,a.z=vi.z*E+f*I+v*B,a.yaw=Math.atan2(-B,u);let S=Math.sqrt(c*c+A*A*I*I),b=m*A*E/S;return a.rearX=b*c-Ha*A,a.rearZ=-vi.z*E+f*I+b*A*I,a.pitch=Math.atan(_),a.lift=h-f*E-vi.z*I+m*S,a}return{rotation:n,offset:t,turn:i,point:s,orient:r,contact:l}}function Va(n,t,e,i){let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+i,n.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",i+`
#include <opaque_fragment>`)}}function Bv(){let n=document.createElement("canvas");n.width=512,n.height=64;let t=n.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let i=new un(n);return i.anisotropy=2,i}function c0(n,t,e){let i=Bv();for(let s of[n.carbonFrame,n.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,l){r.call(this,a,l),a.uniforms.bikeInk={value:i};let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)},Va(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function Mo(n,t){let e=new qs;if(t)try{return await e.loadAsync("compact/"+n+".webp")}catch{console.warn("Loading original texture",n)}return e.loadAsync(n+".jpg")}function Iu(n,t,e,i,s,r){let o=e+Number(r),a=n.attributes.position.count/(t*o),l=n.index.array,A=(i.length-1)*(e/s)*6,c=new l.constructor(l.length+a*A);c.set(l);let h=l.length;for(let u=0;u<a;u++)for(let d=1;d<i.length;d++){let p=(u*t+i[d-1])*o,m=(u*t+i[d])*o;for(let f=0;f<e;f+=s){let g=r?f+s:(f+s)%e;c.set(r?[p+f,p+g,m+f,m+f,p+g,m+g]:[p+f,m+f,m+g,m+g,p+g,p+f],h),h+=6}}n.setIndex(new Kt(c,1)),n.setDrawRange(0,l.length),n.userData.shadowStart=l.length,n.userData.shadowIndices=A}function l0(n){Iu(n.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Iu(n.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function rA(n,t,e,i){let s=n.geometry;Iu(s,t,e,i,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,l;n.onBeforeShadow=()=>{l=s.drawRange.count,s.setDrawRange(o,Math.round(l/r)*a)},n.onAfterShadow=()=>s.setDrawRange(0,l)}import{spectatorZone as Sv}from"./summit.js";function A0(n,t,e){let i=[],s=[],r=[],o=[],a=new Mt(11252149),l=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(y=>y.map(C=>new Mt(C))),A=new U;function c(y,C){return new U(C*(t(y)-.24),0,0).applyMatrix4(n(y))}function h(y,C,_,E,I,M,B){A.lerpVectors(y,C,_);let v=E/Math.hypot(C.z-y.z,C.x-y.x);i.push(A.x+(y.z-C.z)*v,A.y+I,A.z+(C.x-y.x)*v),s.push(M.r*B,M.g*B,M.b*B)}function u(y){let C=i.length/3-1;r.push(C-y-1,C-y,C,C-y-1,C,C-1)}let d=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function p(y,C,_){for(let E=0;E<=1;E++)for(let I=0;I<d.length;I++){let[M,B,v]=d[I];h(y,C,E,_*M,B,a,v),E&&I&&u(d.length)}}function m(y,C,_,E,I,M){let B=.65+.12*Math.sin(I);for(let v=0;v<3;v++)for(let S=0;S<=6;S++){let b=(v+S/6)/3,w=.19+b*1.62,D=Math.sin(b*27+I)+.45*Math.cos(b*48+I),L=.047*Math.sin(I*5)*(b-.5),F=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*D,.86+L,.88],[-.042+.013*D,1-B+.018*D+L,.81],[-.044+.013*D,.986-B+.018*D+L,.59]];for(let Q=0;Q<F.length;Q++){let[O,G,k]=F[Q];h(w<=1?y:C,w<=1?C:_,w<=1?w:w-1,E*O,G,M[E<0?v:2-v],k*(1-.09*D)),Q&&S&&u(F.length)}}}for(let y=-16;y<e;y+=4){if(y>=0&&!Sv(y))continue;let C=r.length;for(let _ of[-1,1]){let E=Array.from({length:5},(B,v)=>c(y+v,_));for(let B=0;B<4;B++)p(E[B],E[B+1],_);let I=Math.sin(y*39.71+_*7.6)*43831,M=I-Math.floor(I);M<.135&&m(E[1],E[2],E[3],_,y,l[M<.085?0:M<.115?1:2])}o.push({s:y,first:C,end:r.length})}let f=new Lt;f.setAttribute("position",new It(i,3)),f.setAttribute("color",new It(s,3)),f.setIndex(r),f.computeVertexNormals();let g=new Xt(f,new Se({side:re,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let x;return g.updateRange=y=>{let C=Math.floor(y/4)*4;if(C===x)return;x=C;let _=f.index.count,E=0;for(let I of o)Math.abs(I.s-C)<=48&&(_=Math.min(_,I.first),E=I.end);g.visible=E>_,f.setDrawRange(_,Math.max(0,E-_))},g}function h0(n,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],i=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[l,A,c,h]of e){let u=new Mt(h);for(let[d,[p,m]]of o.entries()){let f=i.length/3,g=d===7?f-7:f+1;i.push(A*p,l,c*m+85e-5*Math.sin(135*l+p*3)),s.push(u.r,u.g,u.b),f>=8&&r.push(f-8,f,g-8,g-8,f,g)}}let a=n.gelPacket=new Lt;a.setAttribute("position",new It(i,3)),a.setAttribute("color",new It(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new Se({vertexColors:!0,shininess:47,specular:5460057})}var lr=new cn,xu=new xe,Cu=new xe,u0=new xe,vo=new U,wv=[.55,.854,1.157],yu=[.036,.044,.039];function f0(n,t,e,i){let s=t+ +(n.nextFeed?.drink===!1);for(let r=0;r<s;r++)_u(i,r,0,e)}function _u(n,t,e,i){let s=wv[t];xu.setFromEuler(lr.set(n.pitch,n.twist,n.roll,"ZXY"));let r=yu[t]+e*(.108-yu[t]);return vo.set(.161*Math.sin(s),.17*n.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(xu),vo.x+=n.sway,vo.y+=1.063+n.lift,vo.z+=.166-n.shift,Cu.copy(xu).multiply(u0.setFromEuler(lr.set(.08,s,-.06*(t-1),"XYZ"))),i&&Eu(i,vo,0,0,r/.108),vo}function Eu(n,t,e,i,s){Cu.slerp(u0.setFromEuler(lr.set(1.42,0,0,"XYZ")),e),lr.setFromQuaternion(Cu,"XYZ"),n("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*i),1-.77*i,lr.x,lr.y,lr.z)}function d0(n,t){return t+(1-t)*yu[n]/.108}function p0(n,t){let e=new DataView(n),i=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),l=t(o,a);if(l==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);i.has(A)||i.set(A,[]);let c=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,h=e.getUint8(s+6)/10,u=Math.min(.92,.13*h);i.get(A).push({s:r,x:o,z:a,y:l-u,height:h+u,width:e.getUint8(s+7)/10,turn:c*Math.PI,flip:c<.5?-1:1,kind:2+Math.floor(c*157)%2,light:.78+.28*(c*33%1)})}return i}async function g0(){try{let n=await fetch("gardens.bin");if(!n.ok)throw Error(n.status);let t=await n.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(n){return console.warn("Village trees unavailable",n),new ArrayBuffer(0)}}function m0(n,t,e){let i=[],s=[];for(let[A,c]of n)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,i.length*12,c.length*12]),i.push(...c));if(!i.length)return()=>{};let r=e(i),o=r.geometry,a=o.index,l=a.array.slice();return r.frustumCulled=!1,(A,c)=>{let h=0;for(let[u,d,p,m]of s)Math.abs(u-A)>2||Math.abs(d-c)>2||(a.array.set(l.subarray(p,p+m),h),h+=m);r.visible=h>0,o.setDrawRange(0,h),h&&(a.clearUpdateRanges(),a.addUpdateRange(0,h),a.needsUpdate=!0)}}function bv(n){let t=new Map;for(let e of new Uint32Array(n)){let i=e&4095,s=e>>>12&4095,r=(i>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function I0(){try{let n=await fetch("crests.bin");if(!n.ok)throw Error(n.status);return bv(await n.arrayBuffer())}catch(n){return console.warn("Using regional grid for crests",n),new Map}}function x0(n,t,e,i){let s=t.get((e>>7)+32*(i>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=n.attributes,l=Object.entries(a).map(([m,f])=>{let g=new f.array.constructor((r+s.length)*f.itemSize);return g.set(f.array),n.setAttribute(m,new Kt(g,f.itemSize)),[g,f.itemSize]});for(let m=0;m<s.length;m++){let f=s[m],g=f&127,x=f>>>12&127,y=g&1,C=(x&1)*((g>>1)+(x>>1)&1?-1:1),_=(g-y+(x-C)*65)/2,E=(g+y+(x+C)*65)/2,I=r+m;o[g+129*x]=I;for(let[B,v]of l)for(let S=0;S<v;S++){let b=(B[v*_+S]+B[v*E+S])*.5;B[v*I+S]=B instanceof Int16Array?Math.round(b):b}let M=(f>>24)*.25;a.position.array[I*3+1]+=M,a.ridgeDelta.array[I*2]-=M*16}let A=n.index.array,c=new Uint16Array(A.length+6*s.length),h=0;function u(m,f,g){c[h++]=m,c[h++]=f,c[h++]=g}function d(m,f){return o[m+f+64*(Math.floor(m/65)+Math.floor(f/65))]}function p(m,f,g,x,y,C){if(!x&&!y&&!C)return u(m,f,g);if(!x||C&&!y)return p(f,g,m,y,C,x);u(m,x,C||g),C?(u(x,f,y),u(y,g,C),u(x,y,C)):y?(u(x,f,y),u(x,y,g)):u(x,f,g)}for(let m=0;m<A.length;m+=3){let f=A[m],g=A[m+1],x=A[m+2];p(f,g,x,d(f,g),d(g,x),d(x,f))}if(h!==c.length)throw Error("Inconsistent crest edges");n.setIndex(new Kt(c,1))}import{wheelRadius as Gf}from"./gearing.js";function on(n,t,e){let i=t*n.itemSize,s=e*n.itemSize,r=n.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(i,r.start),r.count=o-r.start}else{let o=n.instanceSpan??={start:0,count:0};o.start=i,o.count=s-i,n.updateRanges.push(o)}n.needsUpdate=!0}function Mu(n,t){n.instanceMatrix.count!==t&&(C0(n.instanceMatrix,t),C0(n.instanceColor,t))}function C0(n,t){let e=t*n.itemSize,i=new Float32Array(e);i.set(n.array.subarray(0,e)),n.array=i,n.count=t}import{wheelRadius as Tv}from"./gearing.js";function Rv(n,t,e){return Math.min(.5,Math.max(0,n*t*e/(2*Math.PI*Tv)))}function y0(n,t=1){let i=new Ii(.05,1,n?16:32).rotateY(Math.PI/2),s=new In(new Float32Array(128/t*3),3,!1,t).setUsage(We);i.setAttribute("spokeParams",s);let r=new Fe({transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Hi(i,r,128);o.instanceMatrix.setUsage(We),o.frustumCulled=!1,o.count=0;let a,l=1/60;function A(u){o.count=0,a==null||u<a?l=1/60:u>a&&(l=u-a),a=u}function c(u,d,p){if(o.count%t===0){let m=o.count/t,f=p?24:20,g=Math.fround(Rv(d,l,f));(s.getY(m)!==f||s.getZ(m)!==g)&&(s.setXYZ(m,p?.289:n?.317:.282,f,g),on(s,m,m+1))}o.setMatrixAt(o.count++,u)}function h(){o.visible=o.count>0,o.visible&&on(o.instanceMatrix,0,o.count)}return{mesh:o,reset:A,add:c,finish:h}}import{bikeHeading as Dv}from"./handling.js";import{riderWindow as Qv}from"./field-order.js";import{at as Bo,direction as oA,shoulder as _0,clamp as Bi,angle as M0,rollBend as Fv}from"./race.js";function vu(n){return Dv(n.crossSpeed,n.v,!!n.id)}function v0(n,t,e){return n===null?t:t+Bi(M0(n-t)*Math.exp(-e*16),-.024,.024)}function B0(n,t,e){let i=Bi(n,-.48,.48)+(t||0);return Bi(Math.atan2(.54*Math.sin(i),e),-.085,.085)}var Vn=n=>{let t=Bi(n,0,1);return t*t*(3-2*t)};function S0(){let n={offset:0,heading:0,curve:0,lean:0},t;return function(i,s,r,o){n.heading=i.finishHeading??vu(i);let a=r?Bi(n.heading,-.16,.16):0,l=r?0:1;if(t===void 0)n.offset=a,t=l;else{let A=1.1*o;n.offset+=Bi(a-n.offset,-A,A),t+=Bi(l-t,-4*o,4*o)}if(t>0){let A=Vn(t),c=Fv(s,i.x,i.v,i.id);n.curve=A*c,n.lean=A*Bi(Math.atan(c*i.v*i.v/9.81),-.48,.48)}else n.curve=n.lean=0;return n}}var So=1.35;function Lv(n,t){let e=t>0?Math.min(4-So,t*.4):0;return Vn((n+So+e)/(So-1+.35*e))}function w0(){let n={},t,e=0;return function(s,r,o,a){if(a<.001)return t=void 0,e=0,0;let l=s.p;Qv(s,r,-4,7,n);let A=0;for(let p=n.first;p<r.length;p++){let m=r[p];if(m.previous<n.back)break;if(m===l||m.finish)continue;let f=m.s-l.s;if(f<=-4||f>=7)continue;let g=Math.abs(m.x-l.x);if(g>=1.45)continue;let x=f<0?Lv(f,m.v-l.v):Vn((7-f)/3.5);if(!x)continue;let y=Vn((1.45-g)/.76);if(A=Math.max(A,x*y),A===1)break}if(t===void 0||Math.abs(t-A)<1e-4&&Math.abs(e)<.001)return e=0,t=A,t*a;let c=A>t?8:3,h=Math.exp(-c*o),u=t-A,d=e+c*u;return t=Bi(A+(u+o*d)*h,0,1),e=(e-c*o*d)*h,t*a}}function E0(n,t){return t<-.65||t>4?0:Vn((n+4.5)/2.5)*Vn((3-n)/2)*Vn((t+.18)/.7)*Vn((4-t)/1.35)}function b0(){let n=new U,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:l}=r,A=a.s,c=!t,h=0,u=0;for(let D of l){if(D===a||D.finish)continue;let L=D.s-A;if(L<-6||L>3)continue;let F=D.x-a.x;t<=0&&(h=Math.max(h,E0(L,-F))),t>=0&&(u=Math.max(u,E0(L,F)))}c&&(t=h-u>=a.x*.38?1:-1);let d=Math.max(0,_0(A)-.68-t*a.x),p=Math.abs(M0(oA(A+5)-oA(A-5))),m=Math.max(t===1?u:h,Vn((2.6-d)/2.2),Vn((p-.21)/.72)),f=c?1:1-Math.exp(-o*(m>e?10:2.4));if(e+=(m-e)*f,r.rear)return 0;let g=Vn((1.05-s.aspect)/.65),x=2.75+g*1.28+.82*e,y=t*Math.min(d,2.68)*(1-.89*e),C=Math.sqrt(x*x-y*y),_=Math.max(0,A-C),E=oA(_),I=_0(_)-.61,M=Bi(a.x+y,-I,I),B=C-(A-_);s.position.set(Bo(_,0)+M*Math.cos(E)+B*Math.sin(E),Bo(_)+1.23+1.64*e,Bo(_,1)-M*Math.sin(E)+B*Math.cos(E));let v=oA(A),S=.32*(1-g)*(1-e);n.set(Bo(A,0)+a.x*Math.cos(v)-S*Math.sin(v),Bo(A)+.91+.31*e,Bo(A,1)-a.x*Math.sin(v)-S*Math.cos(v));let b=Math.hypot(s.position.x-n.x,s.position.z-n.z),w=Vn((2.85-b)/1.9);return s.position.y+=2.65*w,n.y-=.36*w,s.lookAt(n),t}}import{at as Bu,direction as Nv,roadSlope as Uv}from"./race.js";function Ka(n,t,e,i,s=Bu(e,0),r=Bu(e,1)){let o=Nv(e);n[t]=s+i*Math.cos(o),n[t+1]=Bu(e),n[t+2]=r-i*Math.sin(o),n[t+3]=o}function Ya(n,t,e,i,s=0,r=Uv(i),o=0){n.position.fromArray(t,e),n.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),i<0&&n.translateZ(-i)}function T0(n,t,e,i){let s=n||-32,r=(n+160-s)/2+1,o=new Float64Array(r*17);function a(c){let h=(c-s)/2;return Number.isInteger(h)&&h>=0&&h<r?h*17:-1}function l(c){let h=a(c);if(h<0)return e(c);if(o[h+15])return t.fromArray(o,h);let u=e(c);return u.toArray(o,h),u}function A(c){let h=a(c);return h<0?i(c):o[h+16]||=i(c)}return{frame:l,edge:A}}import{at as Su,direction as Pv,roadSlope as Ov,rollBend as Gv}from"./race.js";import{advanceCranks as kv}from"./cycling-motion.js";import{wheelRadius as zv}from"./gearing.js";var Es=65040,aA=Pv(65e3),Ar=24,cA=(Math.PI+aA)*Ar,R0=Ov(65e3);function wu(n,t,e=0,i=0,s=0){let r=aA-Math.min(t,cA)/Ar,o=Math.max(0,t-cA),a=Math.max(0,t-22),l=R0*(t-t*t/48)-.0014*a*a,A=R0*(1-t/24)-.0028*a;n.position.set(Su(65e3,0)+Ar*(Math.cos(aA)-Math.cos(r))+e*Math.cos(r),Su(65e3)+l,Su(65e3,1)+Ar*(Math.sin(r)-Math.sin(aA))+o-e*Math.sin(r)),n.rotation.set(Math.atan(A),r+s,i,"YXZ"),n.updateMatrix()}function Q0(n,t,e){let i=Math.min(1,Math.max(0,(t-(Es-8))/8));n.y+=(e-n.y-.18)*i*i*(3-2*i)}var D0=new WeakMap;function F0(n,t){let e=Math.max(0,t-n.finish);if(!n.finishSpeed||e>10)return null;let i=Math.min(5,n.finishSpeed),s=n.finishSpeed-i,r=Math.exp(-.65*e),o=i*e+s*(1-r)/.65,a=.51+zv,l=o-a,A=Ar-n.x,c=l+Math.min(cA,l*Ar/A)*n.x/Ar;if(c>31)return null;let h=D0.get(n);if((!h||h.age>e||h.finishTime!==n.finish)&&(h={...n,finish:void 0,finishStation:void 0,finishHeading:void 0,finishTime:n.finish,watts:0,attacking:!1,age:0,travel:0,entryBend:Gv(n.finishStation,n.x,n.finishSpeed,n.id)},D0.set(n,h)),h.age===e&&h.coastBend!=null)return h;h.s=l<0?n.finishStation+(65e3-n.finishStation)*o/a:65e3+c,h.v=i+s*r;let u=Math.exp(-3*e);h.stand=(n.stand??0)*u,h.posture=(n.posture??0)*u,h.coastHeading=n.finishHeading*u;let d=Math.min(1,o/3),p=Math.max(0,Math.min(1,(cA+1.5-c)/3));h.coastBend=h.entryBend*(1-d)-d*p/A;let m=e-h.age;return m>0&&kv(h,m,0,h.coastBend,(o-h.travel)/m),h.age=e,h.travel=o,h}import{gears as bu}from"./gearing.js";function L0(){let n=-1;return(t,e,i,s,r,o)=>{let a=1/0,l=-1;for(let A of t){if(A===e||!r[A.id])continue;let c=(A.s-e.s)*i;if(c>3.3+(n===A.id?.4:0))continue;let h=A.x-e.x-s*.68,u=c+(o?o.bike[A.id]:.27*h*h)-(n===A.id?.62:0);u<a&&(a=u,l=A.id)}return n=l,l}}function N0(n,t,e,i,s){let r=n.carbonFrame,o=new Lt,a=bu.map((f,g)=>n.driveChain.userData.select(g));a.push(n.driveChain);let l=r.attributes.position.count,A=l+Math.max(...a.map(f=>f.attributes.position.count)),c=["position","normal"];for(let f of[...c,"color"]){let g=new Float32Array(A*3);g.set(r.attributes[f].array),o.setAttribute(f,new Kt(g,3))}let h=o.attributes.color,u=new Uint8Array(A);u.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Kt(u,1));for(let f=l;f<A;f++)h.setXYZ(f,.37,.4,.45);let d=r.index.count,p=new Uint16Array(d+Math.max(...a.map(f=>f.index.count)));p.set(r.index.array),o.setIndex(new Kt(p,1)),o.userData.shadowIndices=d;let m=-1;o.userData.setGear=f=>{let g=bu[f]?f:bu.length;if(m===g)return;m=g;let x=a[g],y=i[g]??s;for(let C=0;C<c.length;C++){let _=c[C],E=o.attributes[_];E.array.set(y[C],e*3),E.array.set(x.attributes[_].array,l*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(A-e)*3),E.needsUpdate=!0}for(let C=0;C<x.index.count;C++)p[d+C]=l+x.index.array[C];o.index.clearUpdateRanges(),o.index.addUpdateRange(d,x.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,d+x.index.count)},o.userData.setGear(),n.rivalFrame=o,t.rivalFrame=Wa(t.carbonFrame)}function Wa(n){let t=n.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var U0=new Map;function Si(n){let t=U0.get(n);return t||(t=new Mt(n),U0.set(n,t)),t}function P0(n,t,e){let i=t*3;return n[i]===Math.fround(e.r)&&n[i+1]===Math.fround(e.g)&&n[i+2]===Math.fround(e.b)}function O0(n,t,e){let i=Si(e);n.instanceColor&&P0(n.instanceColor.array,t,i)||(n.setColorAt(t,i),on(n.instanceColor,t,t+1))}function G0(n,t,e){let i=Si(e);P0(n.array,t,i)||(n.setXYZ(t,i.r,i.g,i.b),on(n,t,t+1))}function Tu(n,t,e){n.array[t]!==e&&(n.setX(t,e),on(n,t,t+1))}import{unpack as Wv}from"./packed.js";var Hv=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],k0=new Map;for(let[n,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((i,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(i),a=r===1||r===7?3.3:5.6;for(let l=-2;l<=2;l++)k0.set(n-i+2*l,{row:r,offset:o,width:a,j:l})});function z0(n,t,e){let i=k0.get(t);i?n.push(.5+(e-i.offset)/i.width,1-(i.row+.5-i.j*.25)/8,Math.abs(i.j)===2?0:1):n.push(0,0,0)}var Vv={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},wo={value:null};function H0(){if(wo.value)return;let n=document.createElement("canvas");n.width=512,n.height=1024;let t=n.getContext("2d"),e=1729,i=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",Hv.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],l=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,c)=>{t.save(),t.translate((c-(r.length-1)/2)*l,(i()-.5)*7),t.rotate((i()-.5)*.12);let h=Vv[A==="\xC9"?"E":A].split(" ");for(let u=0;u<5;u++){t.lineWidth=u===0?12:3+i()*6,t.globalAlpha=u===0?.68:.39,t.strokeStyle=a;for(let d of h){t.beginPath();for(let p=0;p<d.length;p+=2){let m=(+d[p]-1)*l*.315+(i()-.5)*6,f=(+d[p+1]-1.5)*22+(i()-.5)*5;t.lineTo(m,f)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+i()*.65,t.fillRect(i()*512,i()*1024,i()*3+.4,i()*1.7+.5);let s=new un(n);s.colorSpace=me,s.anisotropy=2,wo.value=s}var V0=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as Ru,direction as Kv,section as Yv,verge as K0}from"./race.js";var Y0=[0,.208,.472,.697,1],bo=[-20,15,14],Ms=96,vs=1024,Du=407,Bs=12;function W0(n,t,e){let i=Yv(n),s=K0[i+(t>0?2:0)];if(n<460||n>=65e3||s<2)return;let r=(Math.imul(n+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(K0[i+5]===1&&o()>.3)return;let a=n+(o()-.5)*3.1,l=Kv(a),A=t*(6.65+o()*7.5),c=Ru(a,0)+A*Math.cos(l),h=Ru(a,1)-A*Math.sin(l);if(!i0(a,c,h))return;let u=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),d=7.6+o()*10.5,p=d*((u<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:c,z:h,y:(e(c,h)??Ru(a))-.9,kind:u,height:d,width:p,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function q0(n,t=new Map){for(let e=0;e<n.length;e+=2403)t.set(n[e]*1e3+n[e+1],e+2);return(e,i)=>{let s=Math.floor(e/192),r=Math.floor(i/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,l=(i-r*192)/4;return o+=Math.floor(a)+49*Math.floor(l),a%=1,l%=1,((1-l)*((1-a)*n[o]+a*n[o+1])+l*((1-a)*n[o+49]+a*n[o+50]))/20}}var Qu=`
attribute vec4 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
varying float pavementMetres, markingStyle, edgeInset;
`,Fu=`
vChalk=chalkPlace;
pavementMetres=uv.y*5.;
markingStyle=roadPlace.z;
edgeInset=roadPlace.x;
canopyUV=vec2(uv.x*5.,roadPlace.y)*vec2(1./${Bs}.,1./640.)+vec2(.5,0.);
`,Lu=V0+`
varying vec2 canopyUV;
varying float pavementMetres, markingStyle, edgeInset;
uniform sampler2D forestShade;
float roadLateral(){ return (canopyUV.x-.5)*${Bs}.; }
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;async function J0(){try{let n=new Uint8Array(await Wv("canopy.bin")),t=Ms*vs*Du/8;if(n.length<=t||(n.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:n.subarray(0,t),ground:n.subarray(t)}}catch(n){return console.warn("Roadside shade unavailable",n),null}}function X0(n,t){let e=t>=4*vs?1:2,i=Ms*vs/e,s=new Uint8Array(i*4),r=new Qe(s,Ms,vs*4/e,Ve);r.wrapT=ze,r.generateMipmaps=!0,r.magFilter=he,r.minFilter=Ne,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(l,A){if(!n||Math.abs(A)>=Bs/2||l<1||l>=65e3)return 0;let c=Math.floor((A/Bs+.5)*Ms),h=Math.floor(l*vs/160),u=0;for(let d=-4;d<=4;d+=2){let p=(h+d)*Ms+c;u+=n[p>>3]>>(p&7)&1}return u*.2*Math.min(1,Bs/2-Math.abs(A))},update(l){if(!(!n||l===a)){a=l;for(let A=l-1;A<=l+2;A++){let c=A&3;if(o[c]===A)continue;o[c]=A;let h=c*i;if(A<0||A>=Du)s.fill(0,h,h+i);else for(let u=0;u<vs;u+=e){let d=(A*vs+u)*Ms/8;for(let p=0;p<Ms/8;p++){let m=n[d++];for(let f=0;f<8;f++)s[h++]=(m>>f&1)*255}}r.needsUpdate=!0}}}}}var Nu=ce.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function Z0(n,t){n.uniforms.chalkMap=wo,n.uniforms.forestShade={value:t},n.vertexShader=Qu+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Fu+`vMapUv=(mapTransform*vec3(uv.x,roadPlace.w,1.)).xy;
`),n.fragmentShader=Lu+n.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+Nu)}import{at as To,direction as qv,roadSlope as Jv}from"./race.js";function Xv(n,t=new se){let e=qv(n),i=Math.cos(e),s=Math.sin(e),[r,o,a]=bo;return t.set(i,-s,r,To(n,0),0,Jv(n),o,To(n),-s,-i,a,To(n,1),0,0,0,1).invert()}function j0(n,t){let e=new se,i=new U,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:n},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,c){if(Xv(A,e),r.leafCentre.value=A,r.leafStrength.value=c?.31:.89,!t)for(let h=0;h<9;h++){let u=(h-4)*4,d=A+u;if(d<0||d>65e3){s[h*2]=s[h*2+1]=0;continue}i.set(To(d,0),To(d),To(d,1)).applyMatrix4(e),s[h*2]=i.x,s[h*2+1]=i.y-u}}let a=new WeakSet;function l(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let c=A.onBeforeCompile,h=A.customProgramCacheKey();A.customProgramCacheKey=()=>h+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(u,d){c.call(this,u,d),Object.assign(u.uniforms,r),u.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${Bs}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),u.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+u.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${Nu}
      `)}}return{attach:l,update:o}}import{spectatorZone as Zv}from"./summit.js";var $0=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],qa={value:null},Ro={value:0},Ss={value:1};function tg(){if(qa.value)return;let n=document.createElement("canvas");n.width=512,n.height=576;let t=n.getContext("2d"),e=93,i=()=>(e=Math.imul(e,16807)>>>0)/4294967296;$0.forEach(([s,r,o,a,l],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let c=0;c<256;c+=3)t.fillStyle="rgba(69,45,17,"+i()*.085+")",t.fillRect(c,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[c,h]of[s,r].entries()){let u=Math.min(63,210/h.length);t.textAlign="center",t.fillStyle=c===0?a:l,t.font="italic 900 "+(c?83:74)+"px Arial";for(let[d,p]of[...h].entries())t.save(),t.translate(128+u*(d-(h.length-1)/2),78+c*78+i()*7),t.rotate((i()-.5)*.16),t.fillText(p,0,0,u*.98),t.restore()}t.restore()}),qa.value=new un(n),qa.value.colorSpace=me}function eg(n,t,e,i,s){let{pos:r,uv:o,wind:a,colors:l,indices:A}=n,c=new U;for(let h=t;h<e;h+=4){let u=Math.floor(h/32),d=u%2?-1:1;if(h%32!==20||!Zv(h)||h<14480||u%4===0)continue;let p=Math.min(...[15e3,37e3,65e3].map(C=>Math.abs(h-C)));if(p<8||[100,200,300,500].some(C=>Math.abs(C-p)<6))continue;let m=i(h),f=(u*5+Math.floor(u/5))%$0.length,g=2.31+.14*Math.sin(u*37),x=.15*Math.sin(u*11),y=d*(s(h)+.81);for(let C of[!1,!0]){let _=r.length/3;for(let E=0;E<4;E++){let I=E%2,M=Math.floor(E/2),B=(I-.5)*(C?1.08:.043),v=C?(M-.5)*.65:-1.19+M*.93,S=B*Math.cos(x)-v*Math.sin(x);c.set(y+.84*S,g+v*Math.cos(x)+B*Math.sin(x),d*.54*S+(C?.025:0)).applyMatrix4(m),r.push(...c.toArray()),l.push(...C?[.93,.91,.86]:[.26,.15,.07]),a.push(C?2:3,h,0,0),o.push((f%2+.017+.966*I)/2,(2-Math.floor(f/2)+.018+.964*M)/3)}A.push(_,_+1,_+2,_+2,_+1,_+3)}}}import{spectatorZone as jv}from"./summit.js";var Kn={value:0},Zi={value:0},ig=new je({side:re,vertexColors:!0});ig.onBeforeCompile=n=>{tg(),n.uniforms.signMap=qa,n.uniforms.passing=Ro,n.uniforms.motion=Ss,n.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+n.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),n.uniforms.flagTime=Kn,n.uniforms.courseWind=Zi,n.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var $v=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],ng=[0,1,0,2,0,3,0,0,4,2,0,5,0];function tB(n){return $v[ng[n%ng.length]]}function sg(n,t,e,i,s){let r=[],o=[],a=[],l=[],A=[],c=new U;for(let u=t;u<e;u+=4){let d=Math.floor(u/32);if(!jv(u)||u%32!==4*((d*7+3)%5))continue;let p=d%2?1:-1,m=i(u),f=p*(s(u)+.48),g=new U(f,0,0).applyMatrix4(m),x=3.61+.43*Math.sin(d*43),y=tB(d),C=y[0],_=C?2:4,E=C?12:6,I=y[4]||[0,1/3,2/3,1];n.shape("bar",12764871,f,x/2,0,.021,x,.021);for(let M=0;M<3;M++){let B=new Mt(y[1+M]);for(let v=0;v<=E;v++)for(let S=0;S<=_;S++){let b=C?v/E:(M+v/E)/3,w=C?I[M]+(I[M+1]-I[M])*S/_:S/_,D=r.length/3;c.set(f+p*b*1.47,x-.04-.96*w-.25*b*b,.36*b+.09*Math.sin(9*b)*b).applyMatrix4(m),r.push(c.x,c.y,c.z),o.push(b,w),a.push(p,d%19,g.x,g.z),l.push(B.r,B.g,B.b),v&&S&&A.push(D-_-2,D-1,D,D-_-2,D,D-_-1)}}}if(eg({pos:r,uv:o,wind:a,colors:l,indices:A},t,e,i,s),!r.length)return;let h=new Lt;for(let[u,d,p]of[["position",r,3],["uv",o,2],["wind",a,4],["color",l,3]])h.setAttribute(u,new It(d,p));h.setIndex(A),n.add(new Xt(h,ig))}var rg=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(n=>n.map(t=>t/900));function og(n){Object.assign(n.uniforms,{raceStation:Ro,cheersEnabled:Ss,cheerTime:Kn}),n.vertexShader=`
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
  `)}function cg(n){n.vertexColors=!0,n.onBeforeCompile=og,n.map.anisotropy=4;let t=new eo({depthPacking:Kh,map:n.map,alphaTest:n.alphaTest,side:re});return t.onBeforeCompile=og,t}var Nn=n=>{let t=Math.sin(n*128.51+2.3)*39471.35;return t-Math.floor(t)};function lg(n,t,e,i,s){let r=[],o=[],a=[],l=[],A=[],c=[],h=new U;function u(p,m,f,g,x,y){let C=r.length/3,_=rg[n],E=new Mt(16774893),I=_.length;for(let M=0;M<=2*I;M++){let B=M>>1,v=!(M%2),S=v?B===0?0:B===I?1:(_[B-1]+_[B])/2:_[B],b=p+8*(g?1-S:S),w=y*31+B,D=v?w-1:w,L=(Nn(w)+Nn(D))*.5,F=x?.022:.057,Q=x?-.095:.28+f*.66,O=(f?.24:0)+.1*L,G=i(b),k=s(b)+Q,q=6.28*Nn(w+152);for(let j of[0,.37,1]){let at=F*(v?.38:-(.52+L*.48)),K=m*at*(j===0?.45:1);A.push(G.elements[0]*K,G.elements[2]*K),h.set(m*k,0,0).applyMatrix4(G),r.push(h.x,h.y+.68+O+2.12*j,h.z),a.push(S,j);let z=(f?.63:.96)*(v?.91:1)*(j===0?.43:1)*(.88+.16*Nn(w+89));o.push(E.r*z,E.g*z,E.b*z),l.push(b,q,j===0?0:j===1?1.27:.75,6.28*Nn(D+152))}}c.push({first:C,s:p,columns:2*I})}function d(){if(!c.length)return;let p=new Lt;for(let[x,y,C]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",l,4],["relief",A,2]])p.setAttribute(x,new It(y,C));let m=new Kt(new Uint16Array(c.length*2*rg[n].length*12),1).setUsage(We);p.setIndex(m);let f=new Xt(p,t);f.customDepthMaterial=e,f.frustumCulled=!0;let g;return f.updateCrowd=x=>{let y=Math.floor(x/8);if(g===y)return;if(g!==void 0&&!c.some(({s:E})=>Math.abs(E/8-g)<=5!=Math.abs(E/8-y)<=5)){g=y;return}g=y;let C=0,_=m.array;for(let{first:E,s:I,columns:M}of c){let B=Math.abs(I/8-y)<=5,v=B?M:8;for(let S=0;S<v;S++){let b=E+3*Math.round(S*M/v),w=E+3*Math.round((S+1)*M/v),D=B?1:2;for(let L=0;L<2;L+=D)_[C++]=b+L,_[C++]=w+L,_[C++]=w+L+D,_[C++]=b+L,_[C++]=w+L+D,_[C++]=b+L+D}}p.setDrawRange(0,C),m.clearUpdateRanges(),m.addUpdateRange(0,C),m.needsUpdate=!0},f}return{add:u,finish:d}}var ag=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function Ag(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],A=[],c=new U;function h(d,p){let m=d/8+p*113,f=l.length,g=3+Math.floor(Nn(m)*3),x=ag.map((C,_)=>_);for(let C=x.length-1;C>0;C--){let _=Math.floor(Nn(d*3+C)*(C+1));[x[C],x[_]]=[x[_],x[C]]}let y=.65+Nn(m+159)*1.3;for(let C=0;C<g;C++){let _=x[(p<0?0:6)+C],[E,I,M,B]=ag[_],v=m*29+C,S=d+y+C*.78+(C>=2?1.32:0)+.11*Nn(v),b=t(S),w=e(S),D=.89+.17*Nn(v+99),L=D*(I-E)/(B-M),F=.42+.21*Nn(v+9),Q=6.28*Nn(v+88),O=p<0,G=i.length/3;for(let k=0;k<3;k++){let q=k*.5,j=(q-.5)*L;for(let at=0;at<3;at++){let K=at*.5,z=.07+p*j*F+(k===1?-.046:.042)-.037*K;c.set(p*(w+z),0,p*j*Math.sqrt(1-F*F)).applyMatrix4(b),i.push(c.x,c.y+.84+D*K,c.z),s.push((E+(I-E)*(O?1-q:q))/1254,1-(B-(B-M)*K)/1254);let J=[.35,.92,1.03][at]*(k===1?1:.85)*(.86+.14*Nn(v+75));r.push(J,J*.96,J*.91),o.push(0,0);let Z=[1,7,8].includes(_);if(a.push(S,Q,K*(Z?.23:1.05),Q+.4),k&&at){let Y=G+3*k+at;l.push(Y-4,Y-1,Y,Y-4,Y,Y-3)}}}}A.push({s:d,first:f,end:l.length})}function u(){if(!A.length)return;let d=new Lt;for(let[f,g,x]of[["position",i,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])d.setAttribute(f,new It(g,x));d.setIndex(l);let p=new Xt(d,n);p.customDepthMaterial=n.userData.cheerDepth;let m;return p.updateCrowd=f=>{let g=Math.floor(f/8)*8;if(m===g)return;m=g;let x=d.index.count,y=0;for(let C of A)Math.abs(C.s-g)<=64&&(x=Math.min(x,C.first),y=C.end);p.visible=y>x,d.setDrawRange(x,Math.max(0,y-x))},p}return{add:h,finish:u}}import{frontGrid as AS}from"./start-grid.js";function hg(n,t){let e=n<2,i=n===2,s=1359+733*n,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],l=[],A=[],c=(C,_,E)=>new U(C,_,E),h=(C,_,E)=>c(Math.cos(C)*_,E,Math.sin(C)*_);function u(C,_,E,I,M=1){o.push(C.x,C.y,C.z),l.push(_,1-E),a.push(I,I*M,I*(M===1?1.04:.85))}let d=i?.75:.5;function p(C,_,E,I,M){let B=_.clone().sub(C).normalize(),v=B.clone().cross(c(0,0,1)).normalize(),S=B.clone().cross(v);for(let b=0;b<=M;b++){let w=b/M*2*Math.PI,D=v.clone().multiplyScalar(Math.cos(w)).addScaledVector(S,Math.sin(w)),L=(i?.66:1.22)*(.56+.73*Math.max(0,D.x*.62-D.z*.78)),F=d+.011+.228*b/M,Q=o.length/3;u(C.clone().addScaledVector(D,E),F,.99,L*.71),u(_.clone().addScaledVector(D,I),F,.52,L),b&&A.push(Q-2,Q,Q-1,Q,Q+1,Q-1)}}let m=c(0,-.015,0),f=c(e?.012:.048,e?.975:.83,e?0:.014);p(m,f,i?.017:.024,.004,t?5:8);function g(C,_,E,I,M,B,v){let S=_.clone().sub(C).normalize(),b=h(I+Math.PI*.5,E,0).applyAxisAngle(S,M),w=B%2*.5+.008,D=w+.484,L=B===2?.508:.008,F=L+.484,Q=o.length/3,O=r()>.5;for(let[G,k,q,j]of[[C,-1,F,.56],[C,1,F,.64],[_,-1,L,1],[_,1,L,1.14]])u(G.clone().addScaledVector(b,k),O===(k===1)?w:D,q,v*j,e?1.04:.98);A.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3)}let x=e?t?36:55:t?30:46;for(let C=0;C<x;C++){let _=(C+r()*.77)/x,E=C*2.39996+r()*.52,I=e?(n===0?.135:.265)+_*(n===0?.82:.69):.23+_*.55,M=m.clone().lerp(f,I/f.y),B=(.8+.29*r())*(e?.5*(1-.91*_):.54*Math.sqrt(1-(_-.34)**2*1.7)),v=e?.015+.08*r()+.07*_:.055+.2*r()+.064*_,S=M.clone().add(h(E,B,Math.min(1.014-I,v))),b=M.distanceTo(S),w=1+.23*Math.sin(C*7.82+n),D=(e?.43:.39)*b*(t?1.18:1)*w,L=e?0:i?1:2,F=(e?1.52:1.12)*(.58+.6*_)*(.84+r()*.4);C%(t?5:3)===0&&p(M,M.clone().lerp(S,.67),e?.006:.011,.002,t?3:4);let Q=(r()-.5)*1.45;g(M,S,D,E,Q,L,F),(!t||C%3!==0)&&g(M,S,D*.9,E,Q+1.44,L,F*.9)}let y=new Lt;for(let[C,_,E]of[["position",o,3],["uv",l,2],["color",a,3]])y.setAttribute(C,new It(_,E));return y.setIndex(A),y.computeVertexNormals(),y.computeBoundingSphere(),y}function ug(n,t){let e=new je({map:n,vertexColors:!0,side:re,alphaTest:.245});return e.onBeforeCompile=i=>{i.vertexShader=`uniform float weather;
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
      float crownHeight = smoothstep(.18,.94,position.y);
      transformed.xz *= 1. + habit*.37*crownHeight;
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(i.uniforms.treeTime=Kn,i.uniforms.crosswind=Zi,i.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function fg(n){n.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function dg(){let e=new Float32Array(131072);function i(o,a,l,A,c,h,u){let d=Math.abs(l);for(let p=0;p<=d;p++){let m=p/d,f=o+Math.sign(l)*p,g=a+A*m+c*4*m*(1-m),x=h*(1-.53*m),y=u*Math.sin(Math.PI*m)**.7;for(let C=Math.max(0,Math.floor(g-x*3));C<=Math.min(255,g+x*3);C++){let _=(C-g)/x;e[C*512+f]+=y*(1-1.65*_*_)*Math.exp(-_*_)}}}for(let o of[-1,1]){let a=256+o*111;for(let[l,A,c,h,u,d]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])i(a,l+o*3,-o*A,c+o*6,h,u,d)}for(let o of[151,221,291])i(o,169,70,0,3,1.4,1.65),i(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),l=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,l);s[o*4]=128+a*A,s[o*4+1]=128+l*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Qe(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Ne,r.magFilter=he,r.needsUpdate=!0,r}function pg(n){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),i=s=>"#"+s.toString(16).padStart(6,"0");return n.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=i(r),e.fillRect(0,0,256,128),e.fillStyle=i(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=i(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let c=0;c<256;c+=4)e.fillRect(c,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let l=e.createLinearGradient(0,0,0,128);l.addColorStop(0,"#080d2544"),l.addColorStop(.17,"#00000000"),l.addColorStop(.48,"#ffffff14"),l.addColorStop(.8,"#11132516"),l.addColorStop(1,"#11132565"),e.fillStyle=l,e.fillRect(0,0,256,128),e.restore()}),t}var eB=new U(0,-1,0),nB=new xe(1,0,0,0);function gg(n,t){return n.setFromUnitVectors(eB,t).multiply(nB)}function Ig(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createImageData(512,256),s=i.data,r=n.image.data,o=493;for(let l=0;l<256;l++)for(let A=0;A<512;A++){let c=(l*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let h=((o>>>24)-128)/128,u=(r[c+1]-128)*.88+(r[c]-128)*.25-(255-r[c+2])*.55,p=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(l>>1&1))%3===0&&l%2===0,m=u+h*10+((A+l)%3===0?5:-2)-(p?35:0);s[c]=m>0?255:10,s[c+1]=m>0?253:16,s[c+2]=m>0?242:34,s[c+3]=Math.min(88,Math.abs(m))}e.putImageData(i,0,0);for(let l of[-1,1])for(let[A,c,h]of[[63,.42,45],[132,-.29,39],[153,-.19,56]]){e.save(),e.translate(256+l*99,A),e.rotate(l*c),e.scale(h,6);let u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,"#08132969"),u.addColorStop(.52,"#08132926"),u.addColorStop(1,"#08132900"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let l of[-1,1])e.beginPath(),e.moveTo(256+l*34,0),e.quadraticCurveTo(256+l*52,50,256+l*106,72),e.lineTo(256+l*106,255),a();for(let l of[151,221,291])e.beginPath(),e.moveTo(l,169),e.quadraticCurveTo(l+35,176,l+70,169),a();for(let l of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(l,185,64,46);e.shadowBlur=0;for(let l of[12,237,251])e.beginPath(),e.moveTo(0,l),e.lineTo(512,l),a();return t}var mg=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function xg(n,t,e,i,s){n.save(),n.fillStyle=e,n.textAlign="center",n.font="italic 900 17px Arial",n.fillText(mg[t%mg.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(n.fillStyle=r,n.translate(256,35),n.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;n.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){n.lineWidth=5,n.strokeStyle=r;for(let o of[-7,7])n.beginPath(),n.arc(o,0,8,0,2*Math.PI),n.stroke()}else n.beginPath(),n.moveTo(-21,8),n.lineTo(-6,-10),n.lineTo(1,-1),n.lineTo(9,-12),n.lineTo(21,8),n.lineTo(11,8),n.lineTo(7,0),n.lineTo(1,8),n.lineTo(-6,0),n.lineTo(-12,8),n.fill();n.restore(),n.save(),n.fillStyle=e,n.font="900 10px Arial",n.textAlign="center";for(let o of[-1,1]){let a=256+o*77;n.fillStyle=e,n.fillRect(a-13,64,26,2),t%4===3&&(n.fillStyle=s),n.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])n.fillStyle=i,n.fillRect(o-19,240,38,8),n.fillStyle="#ecf1f3",n.fillRect(o-16,242,32,3);n.restore()}function Cg(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+"-yarn",n.onBeforeCompile=(s,r)=>{e.call(n,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function Uu(n,t){let e=n.material,i=n.geometry.userData.bareBand,s=i?`int row=(gl_VertexID / ${i.sides}) % ${i.rows};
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
      `)}}function lA(n,t,e,i){let s=new Lt,r=n*t,o=e*r,a=(n-1)*t*6,l=o>65535?Uint32Array:Uint16Array,A=new l(e*a),c=0;for(let y=0;y<e;y++)for(let C=1;C<n;C++){let _=y*r+C*t;for(let E=0;E<t;E++){let I=_+E,M=_+(E+1)%t;A[c++]=I-t,A[c++]=I,A[c++]=M,A[c++]=M,A[c++]=M-t,A[c++]=I-t}}s.setIndex(new Kt(A,1));for(let y of["position","normal","color"]){let C=new Kt(new Float32Array(o*3),3);s.setAttribute(y,C.setUsage(We))}let{position:h,normal:u,color:d}=s.attributes,p=Array.from({length:e},()=>({})),m=0;function f(y,C,_){if(m===e)throw new RangeError("Limb capacity exceeded");let E=p[m],I=m++*r;return(E.skin!==y||E.kit!==C||E.side!==_)&&(i(d,I,y,C,_),E.skin=y,E.kit=C,E.side=_,on(d,I,I+r)),I}function g(){m=0}function x(){s.setDrawRange(0,m*a),m&&(on(h,0,m*r),on(u,0,m*r))}return{geometry:s,position:h,normal:u,next:f,reset:g,finish:x}}var yg=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function _g(n,t){let e=n?7:12,i=n?yg.filter((v,S)=>![2,4,6,9,12].includes(S)):yg,{geometry:s,position:r,normal:o,next:a,reset:l,finish:A}=lA(i.length,e,t,M),c=new Xt(s,new Se({vertexColors:!0,shininess:22,specular:1446673}));c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0,c.renderOrder=-4,n||rA(c,i.length,e,[0,1,3,5,7,8,11,13,14]);let h=Array.from({length:e},(v,S)=>{let b=S*Math.PI*2/e;return[Math.sin(b),Math.cos(b)]}),u=new Float64Array(i.length*e);for(let v=0;v<i.length;v++){let S=Math.max(0,1-2*Math.abs(i[v][0]-1.5));for(let b=0;b<e;b++)u[v*e+b]=Math.max(0,h[b][1])*S}let d=new U,p=new U,m=new U,f=new U,g=new U,x=new U,y=new U,C=new U,_=new U,E=new U,I=new U;function M(v,S,b){let w=Si(b),D=0;for(let[L,,,F]of i){let Q=Math.max(0,1-Math.abs(L-1.5)*1.6);for(let[,O]of h){let G=Math.max(0,-O)*Q,k=u[D++],q=F*(1-.38*G-.12*Math.max(0,-O));v.setXYZ(S++,w.r*q,w.g*q*(1-.08*k),w.b*q*(1-.1*k))}}}function B(v,S,b,w,D,L){let F=a(D);F||c.position.setFromMatrixPosition(v),d.subVectors(b,S).normalize(),p.subVectors(w,b);let Q=p.length();p.normalize(),m.crossVectors(d,p);let O=Math.atan2(m.length(),d.dot(p));m.lengthSq()<1e-10&&(m.set(1,0,0),Math.abs(d.x)>.88&&m.set(0,1,0),m.addScaledVector(d,-m.dot(d))),m.normalize(),f.crossVectors(d,m);let G=Math.tan(O*.5),k=nn.clamp(.052*G,.018,.091),q=k/Math.max(G,1e-6);y.copy(b).addScaledVector(d,-k);for(let j=0;j<i.length;j++){let[at,K,z]=i[j],J=O*Math.max(0,Math.min(at-1,1));g.copy(f).multiplyScalar(Math.cos(J)).addScaledVector(d,Math.sin(J)),at<=1?x.copy(y).addScaledVector(d,(at-1)*(.143-k)):at<2&&G<1e-6?x.copy(b).addScaledVector(d,2*(at-1.5)*k):at<2?x.copy(y).addScaledVector(g,q).addScaledVector(f,-q):x.copy(b).addScaledVector(p,k+(Q-.013-k)*(at-2));let Z=z*.001*L,Y=at>=1&&at<=2?Math.min(q*.85,Z):Z;for(let $=0;$<e;$++){let[Ct,ct]=h[$],Bt=ct<0?Y:Z,St=u[j*e+$];C.copy(x).addScaledVector(m,Ct*K*.001*L).addScaledVector(g,ct*Bt+.004*St*St).applyMatrix4(v).sub(c.position);let Dt=F+j*e+$;r.setXYZ(Dt,C.x,C.y,C.z)}}for(let j=0;j<i.length;j++)for(let at=0;at<e;at++){let K=F+j*e+at;E.fromBufferAttribute(r,j===i.length-1?K:K+e).sub(C.fromBufferAttribute(r,j===0?K:K-e)),I.fromBufferAttribute(r,at===e-1?K+1-e:K+1).sub(C.fromBufferAttribute(r,at===0?K+e-1:K-1)),_.crossVectors(E,I).normalize(),o.setXYZ(K,_.x,_.y,_.z)}}return{mesh:c,add:B,reset:l,finish:A}}var qe={value:0},Mg={value:null};function Pu(n,t,e="#include <map_fragment>"){let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.onBeforeCompile=function(r,o){i.call(this,r,o),r.uniforms.weather=qe,r.uniforms.environmentSky=Mg,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},n.customProgramCacheKey=()=>s+t}function vg(n,t,e,i,s,r=!1,o){if(Mg.value=s,Pu(n,`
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
 }`,"#include <envmap_fragment>"),o){let l=n.onBeforeCompile;n.onBeforeCompile=function(A,c){l.call(this,A,c),A.uniforms.tyreMarks=o.texture,A.uniforms.trackFocus=o.focus,A.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+A.fragmentShader}}let a=[i.slate,i.paving];r||a.push(t,e);for(let l of a)Pu(l,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let l of[i.leaf0,i.grove,i.crown0].filter(Boolean))Pu(l,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function Bg(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new je({map:new un(n),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function Sg(n){let t=new Kt(new Float32Array(1920),3).setUsage(We),e=new Lt;e.setAttribute("position",t);let i=new Kt(new Uint8Array(t.count),1,!0).setUsage(We);e.setAttribute("sprayStrength",i);let s=new jr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});s.onBeforeCompile=g=>{g.vertexShader=`attribute float sprayStrength; varying float mist;
`+g.vertexShader.replace("gl_PointSize = size;",`
        mist = sprayStrength;
        gl_PointSize = size * (.6 + .4 * mist);`),g.fragmentShader=`varying float mist;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=mist*(1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5)));
 #include <opaque_fragment>`)};let r=new pa(e,s);r.frustumCulled=!1,n.add(r);let o=Float32Array.from({length:1024},(g,x)=>Math.abs(Math.sin(29.351*x)*2187.113)%1),a=new WeakMap,l=0,A=0,c=0,h=1,u=0,d=0;function p(g){if(l=0,d++,u=g.weather,!u)return;let x=u===2;s.size=x?.038:.021,s.opacity=x?.72:.44,A=g.time*3,c=g.p.s,h=g.rear?-1:1}function m(g,x,y){if(!u||l===t.count||g.v<1.5||g.finish)return;let C=h*(g.s-c);if(C<-.6||C>18)return;let _=x.elements,E=y?.rearX??0,I=(y?.rearZ??.51)+.04,M=_[12]+E*_[0]+I*_[8],B=_[13]+E*_[1]+I*_[9],v=_[14]+E*_[2]+I*_[10],S=g.id?25:100,b=Math.min(S,Math.floor(g.v*(g.id?2.6:10)),t.count-l),w=a.get(g);w||(w={data:new Float32Array(S*7),frame:-1},a.set(g,w));let D=w.frame===d-1&&w.weather===u&&A>=w.phase&&A-w.phase<1&&Math.abs(g.s-w.station)<14,L=w.data,F=Math.min(g.v,18),Q=Math.min(1.95,F*.19),O=Math.min(1,F/10),G=g.id*29;for(let k=0;k<b;k++){let q=(k*7+G)%1020,j=A+o[q],at=Math.floor(j),K=(j-at)/3,z=k*7;if(!D||k>=w.count||L[z]!==at){let Z=g.v-F*(.08+.38*o[q+1]),Y=Q*(o[q+2]-.5),$=O*(1.7+o[q+3]*1.9),Ct=K*g.v;L[z]=at,L[z+1]=M+Ct*_[8],L[z+2]=B+Ct*_[9],L[z+3]=v+Ct*_[10],L[z+4]=Y*_[0]-Z*_[8],L[z+5]=$-Z*_[9],L[z+6]=Y*_[2]-Z*_[10]}t.setXYZ(l,L[z+1]+K*L[z+4],L[z+2]+K*(L[z+5]-4.905*K),L[z+3]+K*L[z+6]);let J=1-3*K;i.array[l++]=255*J*(2-J)*(.5+.5*o[q+4])}w.frame=d,w.weather=u,w.phase=A,w.station=g.s,w.count=b}function f(){r.visible=l>0,e.setDrawRange(0,l),l&&(on(t,0,l),on(i,0,l))}return{reset:p,add:m,finish:f}}function iB(n,t,e,i,s){if(!t)return n.set(0,0,1);n.set(-e,s,-i).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return n.set(-.5*r[0]*n.x,-.5*r[5]*n.y,-n.z)}var Eg=new WeakSet;function wg(n){bg(n,"rider","0.")}function Ou(n){bg(n,"scenery",".8+.2*clamp((9.*gl_FragCoord.w-.075)/.925,0.,1.)")}function bg(n,t,e){if(n.transparent||Eg.has(n))return;Eg.add(n);let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-"+t+"-mask",n.onBeforeCompile=function(r,o){i.call(this,r,o),r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=${e};`)}}function Tg(n,t){if(t)return n.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,i={frame:{value:null},texel:{value:new Tt},speed:{value:0},flow:{value:new U},weather:qe},s=new Fe({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 }`}),r=new Xt(new fn(2,2),s),o=new Yi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(l,A,c,h,u)=>{iB(i.flow.value,A,c,h,u);let{width:d,height:p}=n.domElement;(!e||e.image.width!==d||e.image.height!==p)&&(e?.dispose(),e=i.frame.value=new ga(d,p),e.magFilter=e.minFilter=he,i.texel.value.set(1/d,1/p)),i.speed.value=a.matches?0:l,n.copyFramebufferToTexture(e),n.render(r,o)}}var Rg=n=>n?14:32,sB=n=>n?12:20;function Dg(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Qg(n,t){let e=new Uint8Array(160),i=Rg(t),s,r;function o(l,A){e[l-n+(A>0?1:0)]=1}function a(l,A,c,h,u){let d=l>0?1:0;for(let p=n;p<n+160;p+=2){let m=p-n+d;if(!e[m])continue;let f=(p-A)/2*c;if((f+c+3)*3>=h.length)continue;s??=new Float32Array(160*i*8),r??=new Float32Array(960);let g=1/0,x=1/0,y=1/0,C=-1/0,_=-1/0,E=-1/0,I=Dg(Math.imul(p+d+43,1655298541)),M=.5+.5*Math.sin(p*.52+l*1.8);for(let v=0;v<i;v++){let S=I()<.48?0:I()<.7?1:2,b=S?I():.43+.57*I(),w=I(),D=f+S,L=D+(b>w?1:c),F=D+c+1,Q=1-Math.max(b,w),O=Math.abs(b-w),G=Math.min(b,w),k=(m*i+v)*8;for(let K=0;K<3;K++)s[k+K]=h[3*D+K]*Q+h[3*L+K]*O+h[3*F+K]*G;let q=(S===0?.085+.065*b:.16+.12*M)*(.56+I()*.96),j=I()*Math.PI*2,at=1.34*q;g=Math.min(g,s[k]-at),C=Math.max(C,s[k]+at),x=Math.min(x,s[k+1]-.095*q),_=Math.max(_,s[k+1]+1.09*q),y=Math.min(y,s[k+2]-1.03*q),E=Math.max(E,s[k+2]+1.03*q),s[k+3]=q,s[k+4]=Math.cos(j),s[k+5]=Math.sin(j),s[k+6]=(u[D*3+1]*Q+u[L*3+1]*O+u[F*3+1]*G)*(.76+.48*I()),s[k+7]=I()*.55+.26*M}let B=6*m;r[B]=g,r[B+1]=x,r[B+2]=y,r[B+3]=C,r[B+4]=_,r[B+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function Fg(n){let t=new Js,e=Dg(20975),i=[],s=[],r=[],o=n?7:13;for(let x=0;x<o;x++){let b=function(w,D){let L=E+(.1*w+.9*w*w)*M;for(let F of[-1,1])i.push(C*L-_*F*D,I*w,_*L+C*F*D),s.push(w,S*(F<0?.92:1.08))},y=x*2.39996,C=Math.cos(y),_=Math.sin(y),E=.49*Math.sqrt(e()),I=.54+.64*e(),M=.14+.39*e(),B=(n?.047:.035)*(.72+.55*e()),v=i.length/3,S=.69+.48*e();b(0,B),b(.55,B*.65),i.push(C*(E+M),I,_*(E+M)),s.push(1,S),r.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}t.setIndex(r),t.setAttribute("position",new It(i,3)),t.setAttribute("leaf",new It(s,2));let a=sB(n),l=2*Rg(n)*8,A=new Xs(new Float32Array(l*(a/2+6)),8);A.setUsage(We),t.setAttribute("root",new Fn(A,4,0)),t.setAttribute("aspect",new Fn(A,4,4));let c=new Fe({uniforms:{weather:qe,clock:Kn,wind:Zi},side:re,vertexShader:`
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
     }`}),h=new Xt(t,c);h.frustumCulled=!1;let u=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),d=l/2,p=-1,m,f=0;function g(x,y,C,_){let E=Math.floor(y/2),I=E!==p||m!==C;if(I){p=E,m=C;let B=E-(C?a/2:5),v=E+(C?5:a/2),S=f;f=0;for(let b=Math.max(0,B);b<=v;b++){let w=x.get(Math.floor(b/80)),D=w?.grassRows;if(D)for(let L=0;L<2;L++){let F=b%80*2+L,Q=F*d;if(!D[Q+3])continue;let O=u[f++];O.source=D,O.bounds=w.grassBounds,O.offset=Q,O.box=F*6}}for(let b=f;b<S;b++)u[b].source=u[b].bounds=null}for(let B=0;B<f;B++){let v=u[B],S=!_||!v.bounds||!za(v.bounds,v.box,_.planes);v.visible!==S&&(v.visible=S,I=!0)}if(!I)return;let M=0;for(let B=0;B<f;B++){let{visible:v,source:S,offset:b}=u[B];if(v)for(let w=b;w<b+d;w++)A.array[M++]=S[w]}h.visible=M>0,t.instanceCount=M/8,M&&(A.clearUpdateRanges(),A.addUpdateRange(0,M),A.needsUpdate=!0)}return{mesh:h,update:g}}function Lg(n,t,e,i){let s=(t+.208*Math.sin(e*.127))*32+127.5,r=e*32-.5,o=Math.floor(s),a=Math.floor(r),l=(o&255)*2,A=(o+1&255)*2,c=(a&2047)*512,h=(a+1&2047)*512,u=s-o,d=r-a;return((1-u)*AA(n,c+l,i)+u*AA(n,c+A,i))*(1-d)+((1-u)*AA(n,h+l,i)+u*AA(n,h+A,i))*d}function AA(n,t,e){return(n[t]*e-.42*n[t+1])/255}function Ng(){return{x:0,metres:0,slopeX:0,slopeZ:0,lastX:0,lastMetres:0,lastHeight:0,residual:0,pulse:0}}function Ug(n,t,e,i,s){let r=n.x-n.lastX,o=n.metres-n.lastMetres;if(n.lastX=n.x,n.lastMetres=n.metres,i)return n.lastHeight=Lg(t,n.x,n.metres,e),n.residual=0,0;let a=Math.sqrt(r*r+o*o),l=n.residual+a,A=Math.floor(l*16+1e-7);if(!A)return n.residual=l,0;let c=Math.min(32,A),h=A>32?a/c:1/16,u=A>32?0:Math.max(0,l-c*h);n.residual=u;let d=16*s/a,p=c>1?Math.exp(-d*h):1,m=0;for(let f=c-1;f>=0;f--){let g=(u+f*h)/a,x=Lg(t,n.x-r*g,n.metres-o*g,e);m=Math.max(m*p,Math.abs(x-n.lastHeight)-.045),n.lastHeight=x}return m&&u?m*Math.exp(-d*u):m}function Pg(n,t){let e=Math.max(n,Math.min(1,t));return e<.001?0:e}function Og(){let n=Ng(),t=Ng(),e;function i(){e=void 0,n.pulse=t.pulse=0}function s(r,o){let{s:a,v:l}=r.p,A=r.time-e;if(!o||o.length!==256*2048*2||!Number.isFinite(n.metres+t.metres))return i(),0;if(A===0)return Math.max(n.pulse,t.pulse);let c=!(A>0&&A<=.3)||Math.abs(n.metres-n.lastMetres)>8;e=r.time;let h=Math.min(1,Math.max(0,(Math.abs(a-16010)-26)/8)),u=h*h*(3-2*h),d=Ug(n,o,u,c,A),p=Ug(t,o,u,c,A),m=l<.5?0:Math.min(1,l/12)*(r.weather===2?.4:1),f=c||l<.5?0:Math.exp(-16*A);return n.pulse=Pg(n.pulse*f,m*d),t.pulse=Pg(t.pulse*f,m*.72*p),Math.max(n.pulse,t.pulse)}return{front:n,rear:t,update:s,reset:i}}function Gg(n,t,e,i,s,r,o){return e?.roadY(i,s,r,o)??n.get(t-1)?.roadY(i,s,r,o)??n.get(t+1)?.roadY(i,s,r,o)??e?.roadY(i-8,s,r,o)??e?.roadY(i+8,s,r,o)}function kg(n,t,e,i){i&&(i.front.metres=i.rear.metres=NaN);let s=Math.max(0,Math.floor(t/160)),r=e.get(s),o=2*Math.floor(t/2),{x:a,z:l}=n.position,A=Math.sin(n.rotation.y),c=Math.cos(n.rotation.y),h=n.rotation.x;for(let u=0;u<5;u++){let d=.51*Math.cos(h),p=d*A,m=d*c,f=Gg(e,s,r,o,a-p,l-m,i?.front),g=Gg(e,s,r,o,a+p,l+m,i?.rear);if(f==null||g==null)break;let x=Math.atan2(f-g,2*d);n.position.y=.5*(f+g);let y=Math.abs(x-h);if(h=x,y<5e-4)break}h!==n.rotation.x&&(n.rotation.x=h)}function Gu(n,t,e,i,s,r,o){let a=t.elements,l=s?Math.cos(s):1,A=s?Math.sin(s):0;if(n.set(.084*l,0,.235*A,e,0,1,0,.005,-.084*A,0,.235*l,i,0,0,0,1),n.premultiply(t),o&&Number.isFinite(o.metres)){let c=n.elements,{slopeX:h,slopeZ:u}=o,d=c[12]-a[12]-r*a[8],p=c[14]-a[14]-r*a[10],m=c[8]*h+c[10]*u,f=Math.abs(m-c[9]);if(c[13]=a[13]+r*a[9]+.005+d*h+p*u,c[1]=c[0]*h+c[2]*u,c[9]=m,f>.005){let g=Math.max(.35,.005/f);c[8]*=g,c[9]*=g,c[10]*=g}}return n}import{road as hS}from"./race.js";function zg(n,t,e,i){let s=new Int16Array(2*n.length);function r(o,a){for(let l=0;l<o.length;l+=3){let A=o[l],c=o[l+1],h=o[l+2],u=A%t,d=Math.floor(A/t),p=c%t,m=Math.floor(c/t),f=h%t,g=Math.floor(h/t),x=(m-d)*(f-u)-(p-u)*(g-d);if(x===1)continue;let y=Math.min(u,p,f),C=Math.max(u,p,f),_=Math.min(d,m,g),E=Math.max(d,m,g);for(let I=_;I<=E;I++)for(let M=y;M<=C;M++){let B=(I-d)*(f-u)-(M-u)*(g-d),v=(m-d)*(M-u)-(p-u)*(I-d);if(B<0||v<0||B+v>x)continue;let S=I*t+M,b=n[A]+(B*(n[c]-n[A])+v*(n[h]-n[A]))/x;s[2*S+a]=Math.round((b-n[S])*16)}}}return e&&(r(e,0),r(i,1)),s}var ku=2310,zu=5500,Hu=3850;function Vu(n){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${n?3300:2080}.,${n?Hu:ku}.,d);
  float farWeight=smoothstep(4640.,${zu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var Hg=Vu(!1);function Vg(n,t){let e=new Set,i=(s,r)=>2048*r+s;for(let s=0;s<n.length;s+=3){let r=Math.floor(n[s]/t),o=Math.floor(n[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let l=o-1;l<=o+1;l++)e.add(i(a,l))}return(s,r)=>e.has(i(s,r))}function Kg(n,t,e,i,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let l=t[a],A=t[a+1],c=t[a+2],h=Math.min(l%e,A%e,c%e),u=Math.floor(Math.min(l,A,c)/e);if(Math.max(l%e,A%e,c%e)-h!==1||Math.floor(Math.max(l,A,c)/e)-u!==1||!(h+u&1)||!r(h+i,u+s))continue;let d=h+u*e,p=o[d];p===-1?o[d]=a:(t[p]=d,t[p+1]=d+e,t[p+2]=d+e+1,t[a]=d,t[a+1]=d+e+1,t[a+2]=d+1)}for(let a=0;a<e-1;a++)for(let l=0;l<e-1;l++){if(!(l+a&1)||r(i+l,s+a))continue;let A=6*(a*(e-1)+l),c=a*e+l;n[A+2]=c+1,n[A+3]=c+e}}var hr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let i=0;i<this.numTriangles;i++){let s=i+2,r=0,o=0,a=0,l=0,A=0,c=0;for(s&1?a=l=A=e:r=o=c=e;(s>>=1)>1;){let u=r+a>>1,d=o+l>>1;s&1?(a=r,l=o,r=A,o=c):(r=a,o=l,a=A,l=c),A=u,c=d}let h=i*4;this.coords[h+0]=r,this.coords[h+1]=o,this.coords[h+2]=a,this.coords[h+3]=l}}createTile(t){return new Ku(t,this)}},Ku=class{constructor(t,e){let i=e.gridSize;if(t.length!==i*i)throw new Error(`Expected terrain data of length ${i*i} (${i} x ${i}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:i,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let l=a*4,A=i[l+0],c=i[l+1],h=i[l+2],u=i[l+3],d=A+h>>1,p=c+u>>1,m=d+p-c,f=p+A-d,g=(r[c*s+A]+r[u*s+h])/2,x=p*s+d,y=Math.abs(g-r[x]);if(o[x]=Math.max(o[x],y),a<e){let C=(c+f>>1)*s+(A+m>>1),_=(u+f>>1)*s+(h+m>>1);o[x]=Math.max(o[x],o[C],o[_])}}}getMesh(t=0){let{gridSize:e,indices:i}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;i.fill(0);function l(d,p,m,f,g,x){let y=d+m>>1,C=p+f>>1;Math.abs(d-g)+Math.abs(p-x)>1&&s[C*e+y]>t?(l(g,x,d,p,y,C),l(m,f,g,x,y,C)):(i[p*e+d]=i[p*e+d]||++r,i[f*e+m]=i[f*e+m]||++r,i[x*e+g]=i[x*e+g]||++r,o++)}l(0,0,a,a,a,0),l(a,a,0,0,0,a);let A=new Uint16Array(r*2),c=new Uint32Array(o*3),h=0;function u(d,p,m,f,g,x){let y=d+m>>1,C=p+f>>1;if(Math.abs(d-g)+Math.abs(p-x)>1&&s[C*e+y]>t)u(g,x,d,p,y,C),u(m,f,g,x,y,C);else{let _=i[p*e+d]-1,E=i[f*e+m]-1,I=i[x*e+g]-1;A[2*_]=d,A[2*_+1]=p,A[2*E]=m,A[2*E+1]=f,A[2*I]=g,A[2*I+1]=x,c[h++]=_,c[h++]=E,c[h++]=I}}return u(0,0,a,a,a,0),u(a,a,0,0,0,a),{vertices:A,triangles:c}}};var Yu=new Map;function Yg(n,t,e=t===65?55:90){Yu.has(t)||Yu.set(t,new hr(t));let i=Yu.get(t).createTile(n);Wu(i,e)&&i.update();let{vertices:s,triangles:r}=i.getMesh(e),o=[],a=c=>s[c*2]+t*s[c*2+1];function l(c,h){return c<t&&h<t||c>=t*(t-1)&&h>=t*(t-1)?Math.abs(c-h):c%t===h%t&&(c%t===0||c%t===t-1)?Math.abs(c-h)/t:0}function A(c,h,u){if(l(c,h)>1){let d=(c+h)/2;A(c,d,u),A(d,h,u)}else l(h,u)>1?A(h,u,c):l(u,c)>1?A(u,c,h):o.push(c,h,u)}for(let c=0;c<r.length;c+=3)A(a(r[c]),a(r[c+1]),a(r[c+2]));return new Uint16Array(o)}function Wu(n,t=n.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:i}}=n,s=0;for(let l=1;l<e.length;l++)e[l]>e[s]&&(s=l);let r=-1,o=t*.6,a=i===65?4:2;for(let l=a;l<i-a;l++)for(let A=a;A<i-a;A++){let c=l*i+A,h=e[c];if(h<1500||h<e[c+1]||h<=e[c-1]||h<e[c+i]||h<=e[c-i])continue;let u=h-Math.max(e[c-a],e[c+a],e[c-i*a],e[c+i*a]);u>o&&(o=u,r=c)}return s>=i&&s<i*(i-1)&&s%i&&s%i!==i-1&&(n.errors[s]=1/0),r>=0&&(n.errors[r]=1/0),r>=0||n.errors[s]===1/0}import{unpack as oB}from"./packed.js";var ur={value:null};async function qg(){if(ur.value)return;let n;try{if(n=new Uint8Array(await oB("pavement.pack")),n.length!==256*2048*2)throw Error("Incomplete road data")}catch{n=new Uint8Array([0,128])}let t=new Qe(n,n.length===2?1:256,n.length===2?1:2048,ln);t.wrapS=t.wrapT=ze,t.magFilter=he,t.minFilter=Ne,t.generateMipmaps=!0,t.needsUpdate=!0,ur.value=t}var Jg=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function hA(n,t,e){return`
    float station=canopyUV.y*640.;
    float x=abs(${t}.x*5.);
    float circular=1.-smoothstep(26.,34.,abs(station-16010.));
    float grain=texture2D(${n},${t}*.22).r;
    // Slowly shift the aggregate and longitudinal cracks across the lane.
    // Tap a second scale for broken stone and flecks in the old paint.
    vec2 pavement=${t}+vec2(.053*sin(.23*pavementMetres)+.021*sin(.51*pavementMetres),0.);
    vec3 scan=texture2D(${n},pavement,-.28).rgb;
    float stone=texture2D(${n},pavement.yx*1.73+.36,-.35).g;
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
  `}import{places as aB,at as Do,roadXZ as cB,direction as lB,section as AB,verge as qu,shoulder as Xg}from"./race.js";var uA=new Map;for(let n of Object.values(aB.homes))for(let[,t,e,,i,s,r]of n){let o=Math.cos(r),a=Math.sin(r),l={x:t,z:e,w:i/2,d:s/2,c:o,s:a},A=Math.abs(o)*i/2+Math.abs(a)*s/2+7,c=Math.abs(a)*i/2+Math.abs(o)*s/2+7;for(let h=Math.floor((t-A)/32);h<=Math.floor((t+A)/32);h++)for(let u=Math.floor((e-c)/32);u<=Math.floor((e+c)/32);u++){let d=h*65536+u;uA.has(d)||uA.set(d,[]),uA.get(d).push(l)}}function Zg(n,t,e){let i=uA.get(Math.floor(n/32)*65536+Math.floor(t/32));if(!i)return!0;for(let s of i){let r=n-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),l=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+l*l<(e+.8)**2)return!1}return!0}var Ja=new Map;for(let n=0;n<=65e3;n+=4){let t=Do(n,0),e=Do(n,1),i=Math.floor(t/16)*65536+Math.floor(e/16);Ja.has(i)||Ja.set(i,[]),Ja.get(i).push(t,e,n)}function Ju(n,t,e){if(!Zg(n,t,e))return!1;let i=Math.floor(n/16),s=Math.floor(t/16);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++){let a=Ja.get(r*65536+o);if(a)for(let l=0;l<a.length;l+=3){let A=n-a[l],c=t-a[l+1];if(A*A+c*c<(7+e)**2)return!1}}return!0}function jg(n){let t=n.elements,e=t[12],i=t[14];if(!Zg(e,i,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(i/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let l=Ja.get(o*65536+a);if(l)for(let A=0;A<l.length;A+=3){let c=e-l[A],h=i-l[A+1];if(!(c*c+h*h>225))for(let u=l[A+2];u<l[A+2]+4&&u<65e3;u+=2){let d=e-Do(u+2,0),p=i-Do(u+2,1),m=c-d,f=h-p,g=Math.min(1,Math.max(0,(c*m+h*f)/Math.max(1e-9,m*m+f*f))),x=c-g*m,y=h-g*f,C=Math.hypot(x,y),_=Math.abs(x*t[0]+y*t[2])+Math.abs(x*t[4]+y*t[6])+Math.abs(x*t[8]+y*t[10]);if(C*C<=_+C*(Math.max(Xg(u),Xg(u+2))+.05))return!1;c=d,h=p}}}return!0}function $g(n,t,e,i){if(Do(n)<1280)return;let s={};for(let r=n;r<Math.min(65e3,n+160);r+=8){let o=AB(r);if(qu[o+5]!==1)for(let a of[-1,1]){let l=o+(a>0?2:0);if(qu[l]>=2||qu[l+1]<15)continue;let A=Math.imul(r+a,2654435761)>>>0,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;if(c()>.61+.24*Math.sin(r*.073))continue;cB(r,s);let h=Do(r),u=lB(r),d=Math.cos(u),p=Math.sin(u),m=12+c()*22,f=.56+c()**2*1.7,g=u+.25+c()*.42;for(let x=0;x<(e?4:7);x++){let y=x===0?f:f*(.12+.66*c()**2),C=a*(m-(x===0?0:c()*6)),_=x===0?0:(c()-.5)*11,E=s.x+d*C+p*_,I=s.z-p*C+d*_,M=t(E,I);if(M==null||M<h-.5||!Ju(E,I,2.3*y))continue;let B=y*(.47+.55*c());i(E,M-B*.24,I,y*.81,B,y*(1.06+.49*c()),(c()-.5)*.52,g+c()*.41,a*(.1+.44*c()),c()>.5?14806001:12962754)}}}}var fA=`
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
`;function tm(n,t,e,i,s){let r=192/(i-1);function o(a,l){let A=t*192+a*r,c=e*192+l*r,h=s(A-r,c),u=s(A+r,c),d=s(A,c-r),p=s(A,c+r),m=h==null||u==null?0:h-u,f=d==null||p==null?0:d-p,g=1/Math.hypot(m,2*r,f);n.setXYZ(l*i+a,m*g,2*r*g,f*g)}for(let a=0;a<i;a++)o(a,0),o(a,i-1),a>0&&a<i-1&&(o(0,a),o(i-1,a))}var dA=`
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
}`;function Xu(n){let t,e,i,s=n.geometry.userData.shadowIndices;n.sunCount=0,n.onBeforeShadow=()=>{t=n.count,n.count=n.sunCount,s&&(e=n.geometry.drawRange.start,i=n.geometry.drawRange.count,n.geometry.setDrawRange(n.geometry.userData.shadowStart??0,s))},n.onAfterShadow=()=>{n.count=t,s&&n.geometry.setDrawRange(e,i)}}var Qo=64;function em(n,t,e,i){return n.length<Qo||t===e||i*(t.s-e.s)<i*(n[Qo-1].s-e.s)}function nm(n,t,e,i,s){let r=s?1:0,o=t===e?-1/0:i*(t.s-e.s),a=n.length;for(;a>r&&n[a-1]!==e&&i*(n[a-1].s-e.s)>o;)a<Qo&&(n[a]=n[a-1]),a--;a<Qo&&(n[a]=t)}function Zu(n){let t=n.count,e=n.instanceMatrix.array,i=n.instanceColor.array,s=e.slice(0,t*16),r=i.slice(0,t*3),o=n.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new se;return Array.from({length:t},(l,A)=>({sphere:o.boundingSphere.clone().applyMatrix4(a.fromArray(s,A*16)),original:s,colours:r,index:A}))}function im(n,t,e){let i=new Hi(n,t,e);i.instanceColor=new In(new Float32Array(e*3),3),i.receiveShadow=!0,i.frustumCulled=!1;let s=[];return i.selectRocks=ju(i,s),i.setSections=r=>{s.length=0;for(let{scree:o}of r)o&&s.push(...o);i.visible=s.length>0,i.visible||i.selectRocks(null,null)},i}function ju(n,t){let e=t??Zu(n),i=n.instanceMatrix.array,s=n.instanceColor.array,r=t?new Array(n.instanceMatrix.count):e.slice(),o=new Int16Array(n.instanceMatrix.count);return Xu(n),n.instanceMatrix.setUsage(We),n.instanceColor.setUsage(We),(a,l)=>{let A=e.length,c=0,h=A;for(let m=0;m<A;m++)l&&l.intersectsSphere(e[m].sphere)?o[c++]=m:a.intersectsSphere(e[m].sphere)&&(o[--h]=m);n.sunCount=c,n.castShadow=c>0;let u=c+A-h,d=u,p=-1;for(let m=0;m<u;m++){let f=m<c?o[m]:o[A-1-(m-c)],g=e[f];if(r[m]===g)continue;r[m]=g;let{original:x,colours:y,index:C}=g;m<d&&(d=m),p=m;for(let _=0;_<16;_++)i[m*16+_]=x[C*16+_];for(let _=0;_<3;_++)s[m*3+_]=y[C*3+_]}t&&u<n.count&&r.fill(null,u,n.count),n.count=u,p>=d&&(on(n.instanceMatrix,d,p+1),on(n.instanceColor,d,p+1))}}function pA(n){return new Xs(new Float32Array(3510*n),n).setUsage(We)}function gA(n,t){let e=new Js;e.setAttribute("position",new It([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[i,s,r]of t)e.setAttribute(i,new Fn(n,s,r));return e}function mA(n,t){let{data:e,count:i}=t;n.instanceCount=i,i&&(e.clearUpdateRanges(),e.addUpdateRange(0,i*e.stride),e.needsUpdate=!0)}var fr=Array.from({length:17},(n,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),rm=new U,om=new U;function sm(n,t,e,i,s,r,o,a,l){let A=n.point(rm.set(e,i,s)),c=n.point(om.set(r,o,a));t(A.x,A.y,A.z,c.x,c.y,c.z,l)}function IA(n,t,e){let i=t.point(rm.set(0,.344+fr[0][0],-.51+fr[0][1]));for(let s=1;s<fr.length;s++){let[r,o]=fr[s],a=t.point(om.set(0,.344+r,-.51+o));n(i.x,i.y,i.z,a.x,a.y,a.z,.024),i.copy(a)}for(let s=1;s<fr.length;s++){let[r,o]=fr[s-1],[a,l]=fr[s];n(0,.344+r,.51+o,0,.344+a,.51+l,.024)}n(0,.344,.51,0,.32,.03,.021),n(0,.344,.51,0,.79,.13,.018),n(0,.32,.03,0,.98,.17,.026),n(0,.32,.03,0,.78,-.4,.034),n(0,.79,.13,0,.79,-.4,.024),n(0,.344,-.51,0,.94,-.37,.026),sm(t,n,0,.94,-.37,0,.95,-.51,.019),sm(t,n,-.21,.95,-.51,.21,.95,-.51,.022),n(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),n(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var am=10,hB=new U(1,-1,1),uB=new Mt(1646634);function fB(){let n=pA(am),t=new se,e=new se,i=new se,s,r,o=0,a=0,l=null,A=1;function c(m){o=0,t.copy(m.matrixWorldInverse)}function h(m,f,g,x,y){a=m,A=1-nn.smoothstep(x,9,15),s=Si(f),r=Si(g),l=y}function u(m,f,g,x,y,C,_,E){l?.segment(m,f,g,x,y,C,_);let I=e.elements,M=n.array,B=I[2]*m+I[6]*f+I[10]*g+I[14],v=I[2]*x+I[6]*y+I[10]*C+I[14];if(B>-.25||v>-.25||o>=n.count)return;let S=o++*am;M[S++]=I[0]*m+I[4]*f+I[8]*g+I[12],M[S++]=I[1]*m+I[5]*f+I[9]*g+I[13],M[S++]=B,M[S++]=I[0]*x+I[4]*y+I[8]*C+I[12],M[S++]=I[1]*x+I[5]*y+I[9]*C+I[13],M[S++]=v;let b=E===!0?s:E===r?r:uB;M[S++]=_*A,M[S++]=b.r,M[S++]=b.g,M[S]=b.b}function d(m,f,g){l?.begin(m),i.makeRotationZ(-2*a).scale(hB),e.multiplyMatrices(t,m).multiply(i),IA(u,f,g)}function p(m,f,g,x=!1){u(m.x,m.y,m.z,f.x,f.y,f.z,g,x?r:!1)}return{reset:c,select:h,bike:d,limb:p,data:n,get count(){return o}}}function cm(n){let t=fB(),e=new zi,i=new An(n?320:512,n?192:320),s=gA(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new Fe({vertexShader:`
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
   }`}),o=new Xt(s,r);o.frustumCulled=!1,e.add(o);function a(A,c){c.aspect<1!=i.width<i.height&&i.setSize(i.height,i.width),mA(s,t);let h=A.getRenderTarget(),u=A.getClearAlpha();A.setRenderTarget(i),A.setClearAlpha(0),A.render(e,c),A.setRenderTarget(h),A.setClearAlpha(u)}function l(A){let c=A.onBeforeCompile;A.onBeforeCompile=function(h,u){c.call(this,h,u),h.uniforms.wetRiders={value:i.texture},h.vertexShader=`varying vec4 reflectionClip;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),h.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+h.fragmentShader}}return{batch:t,render:a,receive:l}}var $u=512,tf=16,lm=5;function dB(n){let t=new U(...n).normalize(),e=new U(t.z,0,-t.x).normalize(),i=t.clone().cross(e),s=new se().makeBasis(e,i,t).transpose(),r=pA(lm),o=new se,a=o.elements,l=0;function A(p,m,f){l=0;let g=tf/$u,x=y=>-g*Math.round((y.x*p+y.y*m+y.z*f)/g);s.setPosition(x(e),x(i),0)}function c(p,m,f,g,x,y,C){let _=r.array,E=l++*lm;_[E++]=a[0]*p+a[4]*m+a[8]*f+a[12],_[E++]=a[1]*p+a[5]*m+a[9]*f+a[13],_[E++]=a[0]*g+a[4]*x+a[8]*y+a[12],_[E++]=a[1]*g+a[5]*x+a[9]*y+a[13],_[E]=C}function h(p,m,f){c(p.x,p.y,p.z,m.x,m.y,m.z,f)}function u(p){o.multiplyMatrices(s,p)}function d(p,m,f){u(p),IA(c,m,f)}return{field:s,reset:A,data:r,begin:u,segment:c,bike:d,limb:h,get count(){return l}}}function Am(n){let t=dB(n),e=new An($u,$u,{format:Ve,depthBuffer:!1}),i=new zi,s=new Yi;i.background=new Mt(0);let r=gA(t.data,[["ends",4,0],["radius",1,4]]),o=new Fe({depthWrite:!1,depthTest:!1,blending:ro,blendEquation:Sl,blendSrc:Ra,blendDst:Ra,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/tf},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Xt(r,o);a.frustumCulled=!1,i.add(a);function l(c){mA(r,t),c.setRenderTarget(e),c.render(i,s),c.setRenderTarget(null)}function A(c){let h=c.onBeforeCompile,u=c.customProgramCacheKey();c.customProgramCacheKey=()=>u+"-peloton",c.onBeforeCompile=function(d,p){h.call(this,d,p),d.uniforms.riderMap={value:e.texture},d.uniforms.sunField={value:t.field},d.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+d.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+tf+".+vec2(.5);"),d.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+d.fragmentShader}}return{batch:t,render:l,receive:A}}var hm="vec3(188.,203.,216.)/255.";function Xa(n,t,e=null,i=null){return new Fe({side:re,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...n.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:ur,chalkMap:wo,forestShade:{value:i},surface:{value:n},stoneMap:{value:e},weather:qe},vertexShader:(t?Qu:"")+`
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
      st=${t?"vec2(uv.x,roadPlace.w)":"uv"};
      ${t?Fu:""}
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
    }`,fragmentShader:(t?Lu:"")+`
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
        ${t?hA("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${hm}:vec3(.92,.91,.9),haze),1.);
    }`})}function um(n,t=!1){return new Fe({uniforms:{clouds:{value:n},weather:qe},side:$e,depthWrite:!1,vertexShader:`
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
       overcast=mix(${hm},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),${t?".8":"1."});
     }`})}var xA={x:43313.4,z:16197.5,y:1607.4,r:9.8},fm;function dm(n,t,e,i,s){let{x:r,y:o,z:a,r:l}=xA,A=s?48:80;function c(u,d){let p=[],m=[],f=[],g=[];for(let C=0;C<A;C++){let _=2*Math.PI*C/A;for(let E=0;E<u.length;E++){let[I,M,B]=u[E],v=I*Math.cos(_),S=I*Math.sin(_);if(p.push(r+v,o+M-S*.003,a+S),m.push(v/5,S/5),f.push(B,B,B),E){let b=C*u.length+E,w=(C+1)%A*u.length+E;g.push(b-1,w-1,b,w-1,w,b)}}}let x=new Lt;for(let[C,_,E]of[["position",p,3],["uv",m,2],["color",f,3]])x.setAttribute(C,new It(_,E));x.setIndex(g),x.computeVertexNormals();let y=new Xt(x,d);y.receiveShadow=!0,n.add(y)}fm??=Xa(e.map,!1),c([[l-.45,.14,2.9],[l,.11,3.4],[l+.04,-.072,1.48],[l+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],fm),c([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[l-.4,.08,.69]],i),c([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],i),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let h=(...u)=>n.shape(...u);for(let u=0;u<13;u++){let d=u*2.4,p=1+Math.sqrt(u)*1.47,m=.9+.36*Math.cos(u*13.23);for(let f=0;f<2;f++)h("leaf"+(2+u%2),9998182,p*Math.cos(d),.86+m*.22,p*Math.sin(d),2.7,m,1,0,d+f*Math.PI*.5)}for(let u of[0,1.52,2.96,4.48])for(let d=0;d<2;d++)h("leaf3",9539432,2*Math.cos(u),2.98,2*Math.sin(u),3.8,5.7,1,0,u+d*Math.PI*.5);for(let[u,d,p,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]])t.position.set(d,m,p),t.rotation.set(0,u,0),t.updateMatrix(),mc(h,1,!0)}function pB(n,t,e,i,s){let r=1/0;for(let o of s){let a=(o.x-n)*o.c-(o.z-t)*o.t,l=(o.x-n)*o.t+(o.z-t)*o.c,A=e*o.c-i*o.t,c=e*o.t+i*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(c)<1e-8&&Math.abs(l)>o.d)continue;let h=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,u=Math.abs(c)<1e-8?-1/0:(l-Math.sign(c)*o.d)/c,d=Math.max(0,h,u);if(d>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(c)<1e-8?1/0:(l+Math.sign(c)*o.d)/c)>d&&(r=d)}return r}function pm({at:n,direction:t,shoulder:e,urban:i,edgeShift:s,homes:r,ground:o,shade:a}){function l(d,p,m){let f=d;for(let g=0;g<2;g++){let x=t(f);f-=(p-n(f,0))*Math.sin(x)+(m-n(f,1))*Math.cos(x)}return f}function A(d,p,m,f,g){let x=l(d,p,m);if(!i(x))return f;let y=n(x);return g-y<2.54||Math.abs(y-f)>2.35?f:Math.hypot(p-n(x,0),m-n(x,1))-e(x)<7.3?y+.075:f}function c(d,p,m,f,g,x){let y=l(d,f,g);if(!i(y)||x-n(y)<2.2||x-n(y)>4.8)return!1;let C=n(y,0)-f,_=n(y,1)-g,E=Math.hypot(C,_),I=E-e(y);return I<.45||I>7.4?!1:C*(f-p)+_*(g-m)>.64*E*Math.hypot(f-p,g-m)}let h=new Map;function u(d,p){let m=[];for(let y=d/160-1;y<=d/160+1;y++)for(let[C,_,E,,I,M,B]of r[y]??[])C<d-44||C>d+204||m.push({x:_,z:E,radius:Math.hypot(I,M)*.5+17,w:I/2,d:M/2,c:Math.cos(B),t:Math.sin(B)});if(!m.length)return;let f=[3,.014,.09,.235,.262],g=[3,.198,.569,.811,.597],x=14536634;for(let y of[-1,1]){let M=function(v){p([v.pt(1.68,-.43),v.pt(2.06,-.43),v.pt(2.06,v.top+.09),v.pt(1.68,v.top+.09)],x,f,[.22,.22,.74,.74])},B=function(){_&&M(_),_=null},C,_;for(let v=d;v<=d+160;v+=2){if(!i(v)){B(),C=null;continue}let S=s?.get(y*v),b=n(v,0)+(S?.x??0),w=n(v,1)+(S?.z??0),D=n(v),L=e(v),F=t(v),Q=y*Math.cos(F),O=-y*Math.sin(F),G=(Y,$)=>[b+Q*(L+Y),D+$,w+O*(L+Y)],k=pB(b,w,Q,O,m)-L,q=Y=>o(b+Q*(L+Y),w+O*(L+Y))??D,j=k<7.4&&q(k)<D+1.4,at=j?Math.max(1.48,k+.52):1.76,K=1-.46*a(v,y*(L+1.24)),z=q(12)-D,J=Math.min(1.96,.78+.34*Math.max(0,z));h.set(y*v,at);let Z={pt:G,dist:k,approach:j,light:K,top:J,bank:z};if(C){let Y=C,$=Z;if(!(Y.approach||$.approach)&&m.some(ct=>(ct.x-b)*Q+(ct.z-w)*O>0&&(ct.x-b)**2+(ct.z-w)**2<ct.radius*ct.radius)&&Math.min(Y.dist,$.dist)>2.5&&(Math.max(Y.bank,$.bank)>.12||Math.floor((v+y*4)/2)%12<9)){_||M(Y),_=$;let ct=(Dt,vt,Qt,Yt,Ht,_e,le)=>p([Y.pt(Dt,vt(Y)),$.pt(Dt,vt($)),$.pt(Qt,Yt($)),Y.pt(Qt,Yt(Y))],_e,Ht,le),Bt=Dt=>Dt.top,St=Dt=>Dt.top+.092;ct(1.68,()=>-.43,1.68,Bt,f,x,[.16,.16,$.light*.84,Y.light*.84]),ct(1.68-.042,Bt,1.68-.042,St,g,11839642,[.53,.53,.8,.8]),ct(1.68-.042,St,2.06,St,g,15655633,[Y.light,$.light,$.light,Y.light]),ct(2.06,St,2.06,()=>-1.4,f,9076334,[.85,.85,.28,.28])}else B()}C=Z}B()}}return{threshold:A,shopClear:c,build:u,width:(d,p)=>h.get(p*d)??(i(d)&&d>960?1.76:void 0)}}import{elbowCue as uS}from"./relay.js";import{unpack as gB}from"./packed.js";var nf={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},ef=8192;function mB(n,t){let e=new Uint16Array(n),i=0,s=new Uint8Array(n),r=new Uint8Array(ef);for(let o=0;o<e.length;o+=ef){let a=Math.min(ef,e.length-o),l=2*o+a;r.set(s.subarray(2*o,l));for(let A=0;A<a;A++){i=i+r[A]+(s[l+A]<<8)-128&65535;let c=o+A;e[c]=i+(c<t?0:e[c-t])}}}function IB(n,t){let{Type:e,stride:i,size:s}=nf[n];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+n);if(e.BYTES_PER_ELEMENT===2)mB(t,i);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<i?0:r[a-i])}return t}async function CA(n){if(typeof DecompressionStream=="function")try{return IB(n,await gB(nf[n].pack))}catch(r){console.warn("Using raw terrain for "+n,r)}let t=await fetch(n+".bin"),e=await t.arrayBuffer(),{Type:i,size:s}=nf[n];if(!t.ok||e.byteLength!==s*i.BYTES_PER_ELEMENT)throw Error("Missing survey "+n);return e}function gm(n,t){let e=new Float32Array(n),i=new Int16Array(n),s=new Uint8Array(176);return function(o,a,l,A,c,h=1,u){e.fill(1/0),i.fill(-1);for(let d=0;d<o.length;d++){let p=o[d];if(p===a)continue;let m=s[p.id],f=h*(p.s-a.s);if(p!==l&&f>=t+m*.65)continue;let g=p.x-a.x-A*.45,x=p===l?-1/0:f+(u?u.body[p.id]:g*g*(c<1?1.3:.56))-m*.85,y=n-1;if(!(x>=e[y])){for(;y>0&&x<e[y-1];)e[y]=e[y-1],i[y]=i[y-1],y--;e[y]=x,i[y]=p.id}}s.fill(0),s[a.id]=1;for(let d=0;d<n&&i[d]>=0;d++)s[i[d]]=1;return s}}function mm(){let n=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,l){if(o<=0)return 1/0;let A=Math.abs(s),c=Math.abs(r);if(A>=o+a||c>=o+l)return 1/0;let h=Math.max(0,(A+a-o)/(2*a)),u=Math.max(0,(c+l-o)/(2*l));return 1.35*(A/o)**2+6*(h+u)}function i(s,r,o,a){let l=o.elements,A=a.elements,c=l[0]*r.x+l[4]*r.y+l[8]*r.z+l[12],h=l[1]*r.x+l[5]*r.y+l[9]*r.z+l[13],u=l[3]*r.x+l[7]*r.y+l[11]*r.z+l[15];n[s]=e(c+.34*l[4],h+.34*l[5],u+.34*l[7],.32*A[0],.54*A[5]),t[s]=e(c-.32*l[4],h-.32*l[5],u-.32*l[7],.21*A[0],.49*A[5])}return{body:n,bike:t,project:i}}function Im(n,t,e){let i=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),l=t.get(o*1e3+a);if(l===void 0)return null;let A=(s-192*o)/(4*i),c=(r-192*a)/(4*i),h=l+i*(Math.floor(A)+49*Math.floor(c)),u=A%1,d=c%1;return((1-Math.max(u,d))*n[h]+Math.min(u,d)*n[h+50*i]+Math.max(0,u-d)*n[h+i]+Math.max(0,d-u)*n[h+49*i])/20}}function xm(){let n=[],t=[],e=[],i=[],s=[],r=0;function o(l,A,c,h){let u=n.length/3,d=Math.min(l.y-.18,c-1.5);r=Math.max(r,l.y-c),n.push(l.x,l.y,l.z,l.x,d,l.z);let p=l.x/9,m=l.z/9;t.push(p,m,p,m),e.push(h[0],0,h[2],h[0],0,h[2]),s.push(1,1,1,.57,.57,.57),A||i.push(u-2,u-1,u,u,u-1,u+1)}function a(l,A){if(r<.03)return;let c=new Lt;for(let[u,d,p]of[["position",n,3],["normal",e,3],["uv",t,2],["color",s,3]])c.setAttribute(u,new It(d,p));c.setIndex(i);let h=new Xt(c,A);h.receiveShadow=!0,l.add(h)}return{add:o,finish:a}}function Cm(n,t,e,i,s,r){let o=s(n,t,e),a=r(t,e),l=o==null?a:a==null?o:Math.max(o,a);return l==null?null:l-i*.24}async function yA(n,t,e,i,s){async function r(o,a={}){let l=await fetch(o,{signal:e});if(!l.ok)throw Error("Photo "+o+" returned "+l.status);let A=await l.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(n);try{return await r("compact/"+n)}catch(o){if(e.aborted)throw o;return r(n,{resizeWidth:i,resizeHeight:s,resizeQuality:"high"})}}function Za(n){n.dispose(),n.image.close()}function _A(n,t,e,i,s,r){let o={},a=Array.from({length:i},(c,h)=>({id:-1,request:null,map:o[e+"Map"+h]={value:n},rect:o[e+"Rect"+h]={value:new U}}));async function l(c,h,u,d,p){if(c.request?.abort(),c.request=null,c.map.value!==n&&Za(c.map.value),c.map.value=n,c.rect.value.set(0,0,0),c.id=h,h<0)return;let m=c.request=new AbortController;try{let f=await yA(u,t,m.signal,s,r);if(c.request!==m){f.close();return}let g=new Ye(f);g.flipY=!1,g.colorSpace=me,g.anisotropy=t?1:4,g.needsUpdate=!0,c.map.value=g,c.rect.value.set(d,p,0)}catch(f){m.signal.aborted||console.warn("Using regional imagery for "+u,f)}finally{c.request===m&&(c.request=null)}}function A(c,h){let u=c.rect.value;c.map.value!==n&&u.z<1&&(u.z=Math.min(1,u.z+h))}return{uniforms:o,slots:a,replace:l,fade:A}}var ym=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var xB=new Set(ym),wi=768;function _m(n,t){let{uniforms:e,slots:i,replace:s,fade:r}=_A(n,t,"valley",4,wi,wi);return{uniforms:e,update(o,a,l){let A=Math.floor(o/wi-.5),c=Math.floor(a/wi-.5);for(let h=A;h<A+2;h++)for(let u=c;u<c+2;u++){let d=i[(h&1)+2*(u&1)],p=h*1e3+u;if(r(d,l*2.5),d.id===p)continue;let m=Math.max(0,Math.abs(o-(h+.5)*wi)-wi/2),f=Math.max(0,Math.abs(a-(u+.5)*wi)-wi/2),x=m*m+f*f<=365*365&&xB.has(p)?p:d.id>=0&&Math.abs(Math.floor(d.id/1e3)-h)<=2&&Math.abs(d.id%1e3-u)<=2?d.id:-1;x!==d.id&&s(d,x,"valley/"+h+"-"+u+".jpg",h*wi,u*wi)}}}}var EA=`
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
}`;function Em(n,t,e,i,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let l=[],A=[],c=[],h=[],u=new U,d=r?6:12;for(let f=o;f<=a;f+=r?2:1){let g=e(f),x=i(f),C=1.1+nn.smoothstep(f,512,578)*(1-nn.smoothstep(f,757,816))*(9+1.5*Math.sin(f*.142)+.6*Math.cos(f*.61));for(let _=0;_<=d;_++){let E=_/d,I=-.76+C*E,M=f+.55*I,B=.38*Math.sin(M*1.18)+.6*Math.sin(M*.42)+.13*Math.cos(f*6.72+I*3),v=x+1.82+E*E*3.6+B*(.6+E*.3)+.21*Math.sin(f*.07);u.set(v,I,0).applyMatrix4(g);let S=l.length/3;l.push(u.x,u.y,u.z),c.push((f+.26*I)/6.7,I/6);let b=(.84+.24*Math.sin(M*1.18))*(.44+.56*nn.smoothstep(I,-.45,1.1));if(h.push(b*.37,b*(.64+E*.22),b*(1.19-.34*E)),f>o&&_){let w=S-d-1;A.push(w-1,w,S,S,S-1,w-1)}}}let p=new Lt;for(let[f,g,x]of[["position",l,3],["uv",c,2],["color",h,3]])p.setAttribute(f,new It(g,x));p.setIndex(A),p.computeVertexNormals(),s.cutting??=new we({map:s.stone.map,side:re,vertexColors:!0,flatShading:!0});let m=new Xt(p,s.cutting);m.receiveShadow=!0,m.castShadow=!r,n.add(m)}import{balance as fS,grip as dS,topGrip as pS}from"./cycling-motion.js";import{spectatorZone as xr}from"./summit.js";var CB=[[[238,334,188,249,332,372],[40,148,58,104,192,250,332,371]],[[249,331,323,374],[42,139,54,106,-217,279,324,373]],[[247,345,182,233,331,378],[36,140,49,98,332,379]],[[193,406,109,326],[37,97,58,104,-181,264,339,377]],[[231,319,183,244,326,359],[37,112,51,101,208,265,344,375]],[[237,319,198,254,330,377]],[[236,341,200,253,331,368],[34,150,57,111,-187,261,330,371]],[[227,341,-311,373],[36,153,-48,108,-183,249,-328,380]],[[41,138,-19,51,59,109,-117,148,199,248,-292,321,329,373,-380,410]]];function Mm(n,t,e,i,s,r,o,a){let[l,A,c,h,u]=o,d=A>h,p=y=>e+(i-e)*((y/418-A)/(h-A)),m=y=>s+(r-s)*((y-c)/(u-c)),f=y=>a[0]+(a[2]-a[0])*((y-c)/(u-c));function g(y,C,_,E,I=0){let M=p(y),B=p(C),v=m(_),S=m(E),b=f(_),w=f(E),D=t(M,v,I),L=t(B,v,I),F=t(B,S,I),Q=t(M,S,I),O=y/418,G=C/418;if(n([D,L,F,Q],[l,O,_,G,E],I<0?[b*.87,b*.87,w*.61,w*.61]:[b,b,w,w]),!I)return;let k=t(M,v),q=t(B,v),j=t(B,S),at=t(M,S),K=[.68,.68,.48,.48];n([k,D,Q,at],[l,O,_,O,E],K),n([L,q,j,F],[l,G,_,G,E],K),n([k,q,L,D],[l,O,_,G,_],I<0?null:K),n([Q,F,j,at],[l,O,E,G,E],I<0?K:null)}let x=c;for(let y of CB[l]){let C=1-y[1]/418,_=1-y[0]/418;if(C<c||_>u)continue;g(A*418,h*418,x,C);let E=A*418;for(let I=2;I<y.length;I+=2){let M=d?y.length-I:I,B=Math.abs(y[M]),v=y[M+1],S=d?v:B,b=d?B:v;g(E,S,C,_),g(S,b,C,_,y[M]<0?.085:-.18),E=b}g(E,h*418,C,_),x=_}g(A*418,h*418,x,u)}var MA=[2,.024,.512,.091,.571];function vm(n,t,e,i,s,r,o,a,l){let A=(i-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let c=(e+i)/2,h=Math.min(1.45,A*.22),u=s+r*1.075,d=u-h*.31,p=d-.17;for(let x of[-.5,0,.5]){let y=c+x*A;if(!l(t(y,p),t(y,p,h)))return!1}let m=2*Math.round(A/.88)+1,f=[2314059,9318443,3231344][a],g=16775390;for(let x=0;x<m;x++){let y=c+A*(x/m-.5),C=c+A*((x+1)/m-.5),_=x%2?g:f,E=t(y,d,h),I=t(C,d,h);n([E,I,t(C,u,.025),t(y,u,.025)],MA,[.92,1,.67,.61],_);let M=t(y,p+.032,h),B=t(C,p+.032,h);n([M,B,I,E],MA,[.77,.74,.62,.64],_),o||n([B,M,t((y+C)/2,p,h)],MA,[.74,.77,.82],_)}for(let x of[c-A/2,c+A/2])n([t(x,d,.02),t(x,d,h),t(x,u,.02)],MA,[.34,.58,.68],f);return!0}var Fo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],dr=2226.6;function Bm(n,t,e,i){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=dr-6.3,a=dr-13.7;for(let l=0;l<Fo.length;l++){let f=function(g,x,y,C,_,E=0,I=r,M=null){n([m(x,y,E),m(g,y,E),m(g,C,E),m(x,C,E)],I,M,_)},[A,c]=Fo[l],[h,u]=Fo[(l+1)%Fo.length],d=Math.hypot(h-A,u-c),p=Math.ceil(d/2.5),m=(g,x,y)=>[A+(h-A)*g+(u-c)*y/d,x,c+(u-c)*g-(h-A)*y/d];for(let g=0;g<p;g++){let x=g/p,y=(g+1)/p;f(x,y,e,o,11577242,0,s,[.29,.29,.75,.75]),f(x,y,o,dr,7830913,0,r,[.82,.82,.55,.55]),f(x,y,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),f(x,x+.135/d,o,dr,3553603,.12),i||(f(x,y,o+2.8,o+2.92,2436409,.1),f(x,y,o+4.16,o+4.34,2698806,.1),f(x,y,o+.2,o+.48,10367537,.1))}if(f(0,1,dr-.42,dr,2369077,.19),l===0||l===6)for(let g of[.12,.57])f(g,g+.28,a-.8,o-.46,3487283,.08),f(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[l,A,c,h]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([l,A,c].map(u=>[Fo[u][0],dr,Fo[u][1]]),h,[0,0,4,3])}function Qm(){let t=new Uint8Array(262144),e=1729,i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(256);for(let o=0;o<256;o++)s[o]=13*Math.sin(o*Math.PI/32)+15*i();for(let o=0;o<16;o++)for(let a=0;a<8;a++){let l=146+92*i(),A=i()<.16;for(let c=0;c<32;c++){let h=a*32+c+o%2*16&255,u=s[h]+17*i();for(let d=0;d<16;d++){let p=4*((o*16+d)*256+h),m=d===0?1.27:d>=13?.36:1.12-d*.026,f=Math.min(255,(l+u+22*i())*m*(c<2?.52:1));t[p]=A?f:f*.91,t[p+1]=f*.96,t[p+2]=A?f*.82:f,t[p+3]=255}}}let r=new Qe(t,256,256);return r.wrapS=r.wrapT=ze,r.generateMipmaps=!0,r.minFilter=Ne,r.magFilter=he,r.needsUpdate=!0,new we({map:r,vertexColors:!0,side:re})}var sf=[3,.012,.03,.165,.94],vA=[3,.012,.21,.158,.42],Sm=[3,.38,.63,.62,.91],wm=[0,1,2,4,5,6,7,8],bm=[16182754,14273977,14738394,16179659,13818590],Tm=[6449528,4673114,6580601,5463142,7760995,9916473];function Rm(){let n=[],t=[],e=[],i=[],s=new Mt,r,o,a,l;function A(u,d,p){r=u,o=d,a=Math.cos(p),l=Math.sin(p)}function c(u,d,p,m){let f=n.length/3;s.set(d);let[g,x,y,C]=p;for(let _=0;_<u.length;_++){let[E,I,M]=u[_];n.push(r+a*E+l*M,I,o+a*M-l*E);let B=m?.[_]??1;t.push(s.r*B,s.g*B,s.b*B),e.push(u.length===3&&_===2?(g+y)*.5:_===1||_===2?y:g,_<2?x:C)}i.push(f,f+1,f+2),u.length===4&&i.push(f,f+2,f+3)}function h(u,d){if(!i.length)return;let p=new Lt;for(let[f,g,x]of[["position",n,3],["uv",e,2],["color",t,3]])p.setAttribute(f,new It(g,x));p.setIndex(i),p.computeVertexNormals();let m=new Xt(p,d);m.castShadow=m.receiveShadow=!0,u.add(m)}return{origin:A,face:c,add:h}}function Dm([n,t,e,i,s]){let r=n%3,o=2-Math.floor(n/3);return[(r+t)/3,(o+e)/3,(r+i)/3,(o+s)/3]}function yB(n,t,e,i,s,r){let o=e>=7.5?2:1,a=1/Math.hypot(1,s);for(let l=0;l<o;l++){let c=function(h,u,d,p,m){let f=(g,x)=>{let y=i*.63-x*a;return[A+t*g,r-y*s+d,t*y]};n([f(-h,-u),f(h,-u),f(h,u),f(-h,u)],vA,m,p)},A=o===1?0:(l?1:-1)*e*.42;c(.63,.81,.045,3157547,[1.8,1.8,.7,.7]),c(.51,.68,.075,12113133,[.28,.38,1.4,1.1])}}function*Fm(n,t,e,i,s,r,o,a,l){if(!t?.length&&!a)return;let A=Rm(),c=Rm(),h=0;for(let[u,d,p,m,f,g,x,y]of t??[]){let J=function(Z,Y,$,Ct,ct,Bt){for(let St=0;St<4;St++){let Dt=(vt,Qt)=>[Z+$*[1,1,-1,-1][vt%4],Qt,Y+$*[1,-1,-1,1][vt%4]];if(k([Dt(St,Ct),Dt(St+1,Ct),Dt(St+1,ct),Dt(St,ct)],sf,null,Bt?E:11373429),Bt){let vt=Dt(St,ct),Qt=Dt(St+1,ct);c.face([vt,Qt,[Z,ct+$*2.75,Y]],4212308,[0,0,1,2])}}Bt||c.face([[Z-$,ct,Y+$],[Z+$,ct,Y+$],[Z+$,ct,Y-$],[Z-$,ct,Y-$]],3157289,[0,0,.25,.25])};++h%3===0&&(yield n);let C=e(),_=e(),E=bm[Math.floor(C*bm.length)],I=Tm[Math.floor(_*Tm.length)],M=Math.cos(x),B=Math.sin(x),v=(Z,Y)=>i(d+Z*M+Y*B,p-Z*B+Y*M)??s(u),S=f/2,b=g/2,w=[v(-S,-b),v(S,-b),v(S,b),v(-S,b)],D=v(0,0)-.14,L=Math.min(D-10,...w)-2.8,F=D+m,Q=y?.86:Math.min(.53+.34*C,5.5/b),O=F+b*Q,G=y?3:m<4.7?C<.6?3:7:wm[Math.floor(_*73+C*51)%wm.length];A.origin(d,p,x),c.origin(d,p,x);let k=(Z,Y,$,Ct=E)=>A.face(Z,Ct,Dm(Y),$);if(u===64860&&Math.abs(d-26526.97)<.1){Bm(k,c,L,o);continue}let q=o?0:s(u,0)-d,j=o?0:s(u,1)-p,at=q*M-j*B,K=q*B+j*M;for(let Z=0;Z<4;Z++){let Y=Z%2?g:f,$=(Qt,Yt,Ht=0)=>{switch(Z){case 0:return[Qt,Yt,b+Ht];case 1:return[S+Ht,Yt,-Qt];case 2:return[-Qt,Yt,-b-Ht];default:return[-S-Ht,Yt,Qt]}},Ct=(Qt,Yt,Ht,_e,le,Ie,Zt,de)=>k([$(Qt,Ht,de),$(Yt,Ht,de),$(Yt,_e,de),$(Qt,_e,de)],le,Ie,Zt),ct=(Z%2?at:K)*(Z<2?1:-1)-(Z%2?S:b),St=!o&&ct>3.5&&ct<13&&q*q+j*j<676?(...Qt)=>Mm(k,$,...Qt):Ct,Dt=Math.max(1,Math.round(Y/9.5)),vt=Y/Dt;for(let Qt=0;Qt<Dt;Qt++){let Yt=-Y/2+Qt*vt,Ht=Yt+vt,[_e,,le]=$((Yt+Ht)*.5,0),Ie=Math.min(D,Math.max(D-8,v(_e,le)-.18)),Zt=a&&!y?a.threshold(u,d+_e*M+le*B,p-_e*B+le*M,Ie,F):Ie,de=F-Zt,V=Math.max(1,Math.min(7,Math.round(de/3.05))),Me=y?3:Qt===0||G===5?G:(G+Qt*2)%9,Ft=(Z+Qt)%2?.987:.013,ut=1-Ft,ae=rt=>{let[ot,,ft]=$(rt,0);return v(ot,ft)},Nt=ae(Yt),qt=ae(Ht),N=v(_e,le),T=Zt-Math.min(Nt,N,qt),H=T>.38?Math.max(L,Zt-T-.65):Zt;if(H>L+.001&&Ct(Yt,Ht,L,H,sf,[.19,.19,.48,.48],11246477),T>.38){let rt=Math.ceil((Zt-H)/(o?2.6:1.6)),ot=Math.ceil(vt/(o?3.8:2.6)),ft=(mt,tt)=>.38+.49*nn.smoothstep(mt-tt,-.05,.84);for(let mt=0;mt<ot;mt++){let tt=Yt+vt*mt/ot,X=Yt+vt*(mt+1)/ot,lt=ae(tt),yt=ae(X);for(let P=0;P<rt;P++){let it=H+(Zt-H)*P/rt,At=H+(Zt-H)*(P+1)/rt,gt=.05+.105*((P+mt)%3);Ct(tt,X,it,At,[3,.012,gt,.232,gt+.16],[ft(it,lt),ft(it,yt),ft(At,yt),ft(At,lt)],14602947)}}!o&&T>.83&&Ct(Yt,Ht,Zt-.14,Zt,[3,.204,.57,.82,.6],null,12104358,.034)}if(y){Ct(Yt,Ht,Zt,F,sf,[.57,.57,.83,.83]);let rt=(Yt+Ht)/2;Ct(rt-.72,rt+.72,Zt+de*.28,F-1.12,Sm,null,7563106,.045)}else{let rt=V===1?F:Zt+de*2/V,ot=de/V,ft=Math.max(Nt,N,qt)-Zt,mt=ft>.78?Math.min(V,Math.ceil((ft-.65)/ot)):0;if(mt){let tt=Zt+mt*ot,X=Math.ceil(vt/(o?4.6:3.8));for(let lt=0;lt<X;lt++){let yt=Yt+lt*vt/X,P=Yt+(lt+1)*vt/X,it=ae(yt),At=ae(P),gt=(xt,_t)=>.32+.56*nn.smoothstep(xt-_t,-.08,.95);for(let xt=0;xt<mt;xt++){let _t=Zt+xt*ot,Wt=_t+ot,dt=.02+.052*((lt+xt)%3);Ct(yt,P,_t,Wt,[3,.012,dt,.235,dt+.335],[gt(_t,it),gt(_t,At),gt(Wt,At),gt(Wt,it)],14602947)}}mt<V&&!o&&Ct(Yt,Ht,tt-.115,tt,[3,.2,.57,.82,.6],null,12104358,.032)}else{let tt=!1;Me===8&&V>=2&&a?.shopClear&&(tt=vm(k,$,Yt,Ht,Zt,ot,o,Math.floor(C*3),([lt,yt,P],[it,,At])=>a.shopClear(u,d+lt*M+P*B,p-lt*B+P*M,d+it*M+At*B,p-it*B+At*M,yt)));let X=V>2?1:.76;if(tt){let lt=Zt+1.075*ot,yt=.012+.976*1.075/2;Ct(Yt,Ht,Zt,lt,[Me,Ft,.012,ut,yt],[.62,.62,.38,.38]),St(Yt,Ht,lt,rt,[Me,Ft,yt,ut,.988],[.89,.89,X,X])}else St(Yt,Ht,Zt,rt,[Me,Ft,.012,ut,V===1?.485:.988],[.63,.63,X,X])}for(let tt=mt||2;tt<V;tt++)Ct(Yt,Ht,Zt+de*tt/V,Zt+de*(tt+1)/V,[Me,Ft,.52,ut,.987],[1,1,.78,.78])}}Z%2&&(k([$(-b,F),$(b,F),$(0,O)],[0,.17,.51,.74,.596],[.71,.71,.52],G===4?14661797:G===1||G===3?11643553:E),O-F>1.65&&!o&&(Ct(-.51,.51,F+.12,F+1.24,vA,null,4602164,.035),Ct(-.43,.43,F+.18,F+1.17,Sm,null,11840163,.05))),!o&&!(Z%2)&&Ct(-S,S,F-.16,F,vA,null,4864304,.045)}let z=.31;for(let Z of[-1,1]){let Y=-Z*(S+z),$=-Y,Ct=Z*(b+z),ct=F-Q*z,Bt=(f+z*2)/3.2,St=Math.hypot(b+z,O-ct)/3.2;c.face([[Y,ct,Ct],[$,ct,Ct],[$,O,0],[Y,O,0]],I,[0,0,Bt,St],[.69,.69,1.22,1.22]),k([[Y,ct-.16,Ct],[$,ct-.16,Ct],[$,ct,Ct],[Y,ct,Ct]],vA,null,4667698)}if(!y&&f>=9&&g>=6&&m>=4&&_<.83){let Z=Math.max(0,u-24),Y=s(Z,0)-d,$=s(Z,1)-p,Ct=Y*B+$*M;Y*Y+$*$<2116&&Math.abs(Ct)>b+5&&yB(k,Math.sign(Ct),S,b,Q,O)}y&&t.some(([,Z,Y,,$,Ct,,ct])=>ct&&$*Ct>f*g&&Math.hypot(Z-d,Y-p)<26)||(y?J(S*.54,0,Math.min(.4*S,.65*b,2.4),D,O+3.2,!0):m>4.3&&J(f*(C-.5)*.74,.15*b,.32,F-.15,O+.45+_,!1))}a&&(yield n,A.origin(0,0,0),a.build(l,(u,d,p,m)=>A.face(u,d,Dm(p),m))),yield n,A.add(n,r.wall),c.add(n,r.slate)}var of=.78,ja=[.175,.108,.48],rf=[1.32,.145,.7],_B=ja[1]+(of-ja[0])*(rf[1]-ja[1])/(rf[0]-ja[0]);function BA(n){return n>=960&&n%36===0}function Lm(n,t,e,i){let s=t.elements,r=e+of,o=_B,a=s[12]+r*s[0]+o*s[4]+(i?.x??0),l=s[13]+o*s[5],A=s[14]+r*s[2]+o*s[6]+(i?.z??0);t.set(s[0],0,-s[2],a,0,1,0,l,s[2],0,s[0],A,0,0,0,1);let c=5265504;n("bar",3422524,0,.01,0,.148,.092,.148),n("bar",4410192,0,.36,0,.096,.64,.096),n("box",3160124,-.023,.36,.082,.094,.36,.024),n("bar",7897216,0,.68,0,.099,.044,.099),n("bar",c,0,3.05,0,.057,4.75,.057),n("bar",c,-.46,5.44,0,.038,1.02,.038,0,0,1.41),n("box",3160382,-1.07,5.54,0,.59,.112,.27),n("box",15656124,-1.07,5.475,0,.46,.034,.216)}function Nm(n,t,e,i,s,r,o,a,l){let A=[],c=[],h=[],u=[],d=[],p=new U,m=[[.006,-.12,.32],[.006,.09,.63],[.024,.11,1],[.158,.115,.84],ja,rf,[1.35,.135,.69],[1.36,-1.5,.21]];for(let x of[-1,1]){let y=!1;for(let C=t;C<=t+160;C+=2){let _=s(C);if(!y&&!_)continue;let E=x>0&&_&&BA(C)?0:2,I=e(C),M=i(C),B=1-.57*o(C,x*(M+.7)),v=a?.width(C,x)??1.35,S=l?.get(x*C);m[6][0]=v,m[6][2]=v>1.76?.43:.52,m[7][0]=v+.01;for(let b=0;b<m.length;b++){let[w,D,L]=m[b],F=A.length/3;if(p.set(x*(M+w),D,0).applyMatrix4(I),S&&(p.x+=S.x,p.z+=S.z),A.push(p.x,p.y,p.z),c.push(L*.72*B,L*.69*B,L*.63*B),u.push(b<2?D-.093:w,C/2),h.push(E),y&&b){let Q=F-m.length;d.push(Q-1,F-1,F,Q-1,F,Q)}}y=_}}if(!d.length)return;let f=new Lt;f.setAttribute("position",new It(A,3)),f.setAttribute("color",new It(c,3)),f.setAttribute("uv",new It(u,2)),f.setAttribute("lampDistance",new da(h,1)),f.setIndex(d),f.computeVertexNormals();let g=new Xt(f,r);g.receiveShadow=!0,n.add(g)}function Um(n){let t=new we({side:re,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:n},e.vertexShader=`attribute float lampDistance; varying vec3 pathUv;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
pathUv=vec3(uv,lampDistance);`),e.fragmentShader=`uniform sampler2D pavingGrain; varying vec3 pathUv;
`+e.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 st=pathUv.xy;
     vec2 fromPost=vec2(st.x-${of},pathUv.z);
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
   `)},t}var af=new Map;function Pm(n,t){af.has(t)||af.set(t,new hr(t));let e=af.get(t).createTile(n);for(let i=0;i<t;i++)e.errors[i]=e.errors[t*(t-1)+i]=e.errors[t*i]=e.errors[t*i+t-1]=1/0;return Wu(e),e.update(),i=>{let{vertices:s,triangles:r}=e.getMesh(i),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let l=r[a]*2;o[a]=s[l]+s[l+1]*t}return o}}var SA=`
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
}`,cf=new Map;function Om(n,t){let e=n*100+t;if(cf.has(e))return cf.get(e);let i=[];for(let r=0;r<n-1;r+=t)for(let o=0;o<n-1;o+=t){let a=r*n+o,l=a+t/2*(n+1),A=[];for(let c=0;c<t;c+=o===0?1:t)A.push(a+c*n);for(let c=0;c<t;c+=r+t===n-1?1:t)A.push(a+t*n+c);for(let c=t;c>0;c-=o+t===n-1?1:t)A.push(a+c*n+t);for(let c=t;c>0;c-=r===0?1:t)A.push(a+c);for(let c=0;c<A.length;c++)i.push(l,A[c],A[(c+1)%A.length])}let s=new hs(i,1);return cf.set(e,s),s}var Gm=()=>lf("woodlight",1,Ve),km=()=>lf("crags",1,Ve),zm=()=>lf("pasture",2,ln);async function lf(n,t,e){let i=[];try{let l=await fetch(n+".mip"),A=new Uint8Array(await l.arrayBuffer());if(!l.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+n+" map");let c=0;for(let h=512;h>=1;h/=2){let u=c+h*h*t;i.push({data:A.subarray(c,u),width:h,height:h}),c=u}}catch(l){console.warn("Using neutral lighting for "+n,l),i.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=i[0],a=new Qe(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=ze,a.magFilter=he,a.minFilter=Ne,a.mipmaps=i,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Hm(){let t=new Float32Array(16384),e=45173,i=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let l=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let c=A*o/128,h=Math.floor(c),u=i(c-h),d=h*o,p=(h+1)%o*o;for(let m=0;m<128;m++){let f=m*o/128,g=Math.floor(f),x=(g+1)%o,y=i(f-g),C=l[d+g]*(1-y)+l[d+x]*y,_=l[p+g]*(1-y)+l[p+x]*y;t[A*128+m]+=a*(C*(1-u)+_*u)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Qe(new Uint8Array(s.buffer),128,128,Ve);return r.wrapS=r.wrapT=ze,r.minFilter=r.magFilter=he,r.needsUpdate=!0,r}function Vm(n,t,e){let i=n.jersey,s=i.userData.segments+1,r=8,o=[],a=[],l=[];for(let m of[0,1,5,8,11,13,14])for(let f=0;f<=r;f++){let g=m*s+f*(s-1)/r,x=o.length/3;o.push(...i.attributes.position.array.subarray(3*g,3*g+3)),a.push(...i.attributes.uv.array.subarray(2*g,2*g+2)),f&&m&&l.push(x-r-2,x-r-1,x-1,x-1,x-r-1,x)}let A=n.bunchJersey=new Lt;A.setAttribute("position",new It(o,3)),A.setAttribute("uv",new It(a,2)),A.setAttribute("tile",i.attributes.tile.clone()),A.setIndex(l),A.computeVertexNormals();let c=t.bunchJersey=new we({map:t.jersey.map});c.onBeforeCompile=t.jersey.onBeforeCompile,c.customProgramCacheKey=t.jersey.customProgramCacheKey;let h=new we({vertexColors:!0});h.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let u=1645353,d=15527144;function p(m,f,g=e?5:6){let x=[],y=[],C=[];for(let[E,I,M]of f){let B=new Mt(M);for(let v=0;v<g;v++){let S=v*2*Math.PI/g,b=x.length/3,w=v===g-1?b-v:b+1;x.push(Math.sin(S)*I,E-.5,Math.cos(S)*I),y.push(B.r,B.g,B.b),b>=g&&C.push(b-g,w-g,b,b,w-g,w)}}let _=n[m]=new Lt;_.setAttribute("position",new It(x,3)),_.setAttribute("color",new It(y,3)),_.setIndex(C),_.computeVertexNormals(),t[m]=h}p("bunchThigh",[[-.14,.013,u],[-.04,.085,u],[.14,.1,u],[.64,.081,u],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),p("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,d],[.94,.033,d],[1.08,.036,d]]),p("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,u],[1.1,.044,u]],4),n.bunchSleeve=new wn(.052,.075,1,6,1,!0)}var Km=[7300,7900,9e3,9700,9800,10500,10400,10600];function Ym(n,t){let{uniforms:e,slots:i,replace:s,fade:r}=_A(n,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let l=Math.floor((o+14.03-26400)/4e3);for(let A=l;A<=l+1;A++){let c=i[A&1],h=A>=0&&A<Km.length?A:-1;c.id!==h&&s(c,h,"ridges/"+h+".jpg",22400+4e3*h,Km[h]),r(c,a*2)}}}}var wA=`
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
}`;function Af(){let n=[],t,e;function i(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of n)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:n,update:i}}function Wm(n,t,e,i){let s=Af(),r=Af(),o=Af(),a=[],l=[];for(let A of n.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?l.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,c,h,u,d)=>{let p=t-A,m=p<(i?95:210)&&-p<(c?320:170),f=p<29;s.update(m,f),r.update(p<(i?88:155)&&-p<(c?320:176)),o.update(p<(i?175:320)&&!(h&&t<960&&A<960),p<52&&-p<212),n.updatePlants?.(A,c);for(let g of l)g.updateCrowd(A);for(let g of a)g.visible=m,m&&g.selectRocks(u,f?d:null)}}function qm(n,t){let e,i,s,r=0,o=0,a=0,l=0,A=0;function c(u,d,p){let m=Math.min(p,1.45),f=n&&t?Math.sqrt(62e4/(u*d)):m;i=Math.min(m,f),e=Math.min(n?.55:.7,i);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(u*d)));return s=Math.max(e,Math.min(i,n?g:m)),r=A=o=l=0,a=5,s}function h(u){if(!(u>0)||u>.25){l=0;return}if(l=u>=.125?l+1:0,l>=4&&s>e)return r=A=o=l=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,u),++r<15)return;let d=o/r;o=r=0,A=d<.0175?A+1:0;let p=d>.045?Math.sqrt(.03/d):d>.026?.91:A>=6?1.055:1,m=Math.min(i,Math.max(e,s*p));if(m!==s)return A=0,a=3,s=m,s}return{reset:c,sample:h}}var EB=globalThis.requestIdleCallback?.bind(globalThis)??(n=>setTimeout(n,8));function Jm(n,t,e=EB,i=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function l(p){let m=n(p);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function A(p){let m=p.iterator.next();p.value=m.value,p.done=m.done}function c(){a||s<0||!e||r?.done||(a=!0,e(h,{timeout:65}))}function h(p){if(a=!1,s<0)return;let m=p&&!p.didTimeout?p.timeRemaining()-.5:2;if(m>=.25||i()-o>=65){let f=i()+Math.min(2,m);for(r??=l(s);!r.done&&(A(r),!(i()>=f)););o=i()}c()}function u(p){p!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=p,o=i(),c())}function d(p){let m=p===s&&r?r:l(p);for(p===s&&(s=-1,r=null);!m.done;)A(m);return m.value}return{prepare:u,take:d}}async function Xm(n,t,e){let[i,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),Mo("granite",e)]);s.colorSpace=me,s.anisotropy=e?1:4,s.wrapS=s.wrapT=ze,t.stone=new we({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=qe,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(i),o=0;for(let a=0;a<6;a++){let l=r[o++],A=r[o++];if(a>=3===e||a===4){let c=new Lt,h=new Hs(new Float32Array(i,o*4,l*8),8);c.setAttribute("position",new Fn(h,3,0)),c.setAttribute("normal",new Fn(h,3,3)),c.setAttribute("uv",new Fn(h,2,6)),c.setIndex(new Kt(new Uint16Array(new Uint32Array(i,(o+l*8)*4,A)),1)),a===4&&!e?(n.scree=c,t.scree=t.stone):n["scan"+a%3]=c,t["scan"+a%3]=t.stone}o+=l*8+A}}function Zm(n,t=!1){n.anisotropy=1;let e=new je({map:n,vertexColors:!0,side:re,alphaTest:.26});return e.onBeforeCompile=i=>{i.uniforms.weather=qe,i.vertexShader=`varying vec2 blade;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(i.uniforms.grassTime=Kn,i.uniforms.grassWind=Zi,i.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function jm(n,t,e){let i=n+47381,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],l=[],A=[],c=[],h=new U;function u(m,f,g,x,y,C,_,E){let I=t?5:10,M=.65+.25*Math.sin(.185*f+g)+.1*Math.sin(.047*f),B=_?Math.round(M*(t?5:11)):0,v=E&&C>.14?Math.round(M*(t?8:21)):0,S=9+5*(1+Math.sin(.17*f+g)),b;for(let w=0;w<I+B+v;w++){let D=w>=I+B;w===I+B&&(b=i,i=Math.imul(f+g,7585053));let L=w>=I,F=s()*2-1,Q=D?S+s()*7:L?3.12+s()*s()*5.8:w===0?.12+.18*s():.42+s()*s()*2.3,O=Q>.63&&(y>=2||L&&s()<.22),G=D?s()<.75?0:1:w===0?0:s()<.36?1:s()<.13?s()<.6?4:5:O?[2,3,6,7][Math.floor(s()*4)]:0,k=.5+.5*Math.sin(.41*f+1.7*g+.93*Q);(G===4||G===5)&&k<.57&&(G=0);let q=(L?1:(.66+.34*k)*Math.min(1,.56+.48*Q))*(G===4?.74:1)*(.41+s()*.58)*(w===0?.48:O?1.65:1)*(.52+M)*(D?.64:1),j=Math.min(1.34*q,.2+1.78*Q),at=-.05-.055*Math.max(0,Q-.36)**2-q*.1,K=s()*1.88-.94,z=Math.cos(K)*j*.5,J=Math.sin(K)*j*.5,Z,Y;if(L&&(h.set(g*(x+Q)-z,0,F-J).applyMatrix4(m),D&&!E(h.x,h.z,j)||(Z=_(h.x,h.z),h.set(g*(x+Q)+z,0,F+J).applyMatrix4(m),Y=_(h.x,h.z),Z==null||Y==null||Math.abs(Z-Y)>q*.85)))continue;let $=G%4*.25,Ct=G<4?.5:0,ct=(1.35+s()*.79)*(y>=2?.9:1.14)*(G===1?.53:G===4?.38:G===5?.76:1),Bt=g*(x+Q),St=e&&!L?e(f-F+J,Bt-z):0,Dt=e&&!L?e(f-F-J,Bt+z):0,vt=r.length/3;L||c.push(vt*3,g,f);for(let Qt=0;Qt<4;Qt++){let Yt=Qt%2?1:-1,Ht=Qt>=2?1:0;h.set(g*(x+Q)+Yt*z,at+Ht*q,F+Yt*J).applyMatrix4(m),L&&(h.y=(Yt<0?Z:Y)+(Ht-.19)*q),r.push(h.x,h.y,h.z);let _e=Yt<0?St:Dt,le=ct*(Ht?1.24:.46)*(t?1.22:1);o.push(le*(C>.2?1.1:1)*(1-.58*_e),le*(1-.49*_e),le*.96*(1-.32*_e)),a.push($+(Yt>0?.247:.003),Ct+(Ht?.493:.007))}l.push(vt,vt+1,vt+2,vt+2,vt+1,vt+3)}b!==void 0&&(i=b)}function d(m,f,g){let x=g&&new Float32Array(g.pos.length/3);for(let y=0;y<c.length;y+=3){if(c[y+1]!==m)continue;let C=c[y],_=c[y+2],E=r[C+7]-r[C+1];if(g){let{pos:I,columns:M,begin:B}=g,v=(r[C]+r[C+3])*.5,S=(r[C+2]+r[C+5])*.5,b=.62+Math.min(1.18,E)*.94,w=(_-B)/2,D=Math.min(.56,.68*E);for(let L=w-1;L<=w+1;L++)if(!(L<=0||(L+1)*M>=x.length))for(let F=L*M;F<(L+1)*M;F++){let Q=I[3*F]-v,O=I[3*F+2]-S,G=1-(Q*Q+O*O)/(b*b);G>0&&(x[F]=Math.max(x[F],D*G*G))}}for(let I=C;I<=C+3;I+=3){let M=f(_,r[I],r[I+2]);M!=null&&(r[I+1]=M-.18*E,r[I+7]=M+.82*E)}}if(g)for(let y=0;y<x.length;y++)g.colors[y*3]*=1-x[y],g.colors[y*3+1]*=1-.89*x[y],g.colors[y*3+2]*=1-.77*x[y]}function p(m,f){if(!l.length)return;let g=new Lt;g.setAttribute("position",new It(r,3)),g.setAttribute("color",new It(o,3)),g.setAttribute("uv",new It(a,2)),g.setIndex(l);let x=new Xt(g,f);A.push(l.length),m.updatePlants=(y,C=!1)=>{let _=t?40:66,E=Math.max(0,Math.floor((y-n-(C?_:7))/2)),I=Math.min(A.length-1,Math.ceil((y-n+(C?7:_))/2));x.visible=I>E&&A[I]>A[E],x.visible&&g.setDrawRange(A[E],A[I]-A[E])},m.add(x)}return{add:u,finish:p,groundRoots:d,mark:()=>A.push(l.length)}}var $m=new Se({side:re,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});$m.onBeforeCompile=n=>{n.uniforms.weather=qe,n.vertexShader=`varying vec2 panel;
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
  `)};var hf=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function tI(){let n=[],t=[],e=[],i=[],s=new U;function r(a,l,A,c,h){for(let u=0;u<hf.length;u++){let[d,p,m]=hf[u],f=n.length/3;if(s.set((c+d)*a,p,0).applyMatrix4(A),n.push(s.x,s.y,s.z),t.push(m,m,m),e.push(l,p),h&&u){let g=f-hf.length;i.push(g-1,g,f,f,f-1,g-1)}}}function o(a){if(!i.length)return;let l=new Lt;for(let[c,h,u]of[["position",n,3],["uv",e,2],["color",t,3]])l.setAttribute(c,new It(h,u));l.setIndex(i),l.computeVertexNormals();let A=new Xt(l,$m);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var ye=(n,t,e)=>{let i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)};function cI(n,t,e,i){let s=t-n.glanceAt;if(!n.glanceYaw||s<0||s>1)return 0;let r=.69+n.id*7%9*.026,o=s/r;return n.glanceYaw*ye(o,0,.32)*(1-ye(o,.48,1))*(1-ye(Math.abs(e),.08,.29))*(1-.58*i)*(1-.35*(n.stand||0))}function lI(n){let t=n.feed;if(!t)return null;let e=t.delay||0,i=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(ye(i,0,.18),1-ye(i,.82,1)),r=Math.min(ye(i,.3,.47),1-ye(i,.53,.7)),o=Math.min(ye(i,0,.16),1-ye(i,.2,.37))+Math.min(ye(i,.63,.8),1-ye(i,.84,1)),a=t.drink?o*pf(t.slot):0;return{u:i,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot,queuedBottle:n.nextFeed?.drink===!0}}var pf=n=>n?1.47:1.69,tc=[[0,.61,.042,.229],[0,.558,-.128,-.85]],uf=new U,eI=new U,nI=new U,MB=new U,vB=[.119,1.22,.17,0];function AI(n,t,e,i,s,r,o=0,a=0,l,A=-.09){let c=(at,K,z,J)=>i("bidon",16777215,at,K,z,1,1,1,J),h=e+ +!!t?.queuedBottle;for(let at=0;at<h;at++)c(...tc[at]);if(!t)return;let{u,drink:d,reach:p,sip:m,slot:f}=t,g=Math.min(ye(u,.18,.44),1-ye(u,.56,.82)),x=ye(u,.54,.72),y=ye(g,0,.32),C=!d&&l?_u(l,f,y):null,[_,E,I,M]=d?tc[f]:vB,B=M+(1.18-M)*g+.71*m,v=.065,S=v*(1-g),b=d?uf.set(_+.036,E+v*Math.cos(M),I+v*Math.sin(M)):C?uf.set(C.x+.012,C.y-.018,C.z):uf.set(_,E,I),w=A+.15*m,D=o+.075*Math.sin(a),L=-.075*Math.cos(a),F=s+.081+L*Math.cos(w)+.106*Math.sin(w),Q=r-.122+L*Math.sin(w)-.106*Math.cos(w),O=.012+.012*g,G=.018+.014*g,k=d?eI.set(D+.036,F-.105*Math.cos(B),Q-.105*Math.sin(B)):eI.set(D+O,F-G-.054*Math.cos(1.42),Q-.054*Math.sin(1.42)),q=1-g,j=b.multiplyScalar(q*q*q).addScaledVector(nI.set(d?.33:.39,d?.86:1.01,d?-.17:.08),3*q*q*g).addScaledVector(nI.set(.32,1.04,r-.43),3*q*g*g).addScaledVector(k,g**3);if(n.lerp(j,p),n.x+=(d?.095:.14+(2-f)*.024)*4*p*(1-p),d||(n.y-=(2-f)*.021*4*p*(1-p)),d)u<.18||u>.82?c(_,E,I,M):c(n.x-.036,n.y-S*Math.cos(B),n.z-S*Math.sin(B),B);else if(C&&u<.82){let at=u<.18?C:MB.set(n.x-O,n.y+G,n.z),K=1-ye(u,.757,.82);Eu(i,at,g,x,d0(f,y)*K)}}var BB=new U(0,0,1),$a=new U,iI=new xe,sI=new xe,ff=new cn;function hI(n,t,e,i,s,r,o=!1){if($a.subVectors(t,n).normalize(),o){let a=1-e;return ff.set(i*a+e*Math.atan2(-$a.y,$a.z),s*a+e*Math.asin(Math.max(-1,Math.min(1,$a.x))),r*a-e*Math.PI/2)}return iI.setFromUnitVectors(BB,$a),sI.setFromEuler(ff.set(i,s,r)).slerp(iI,e),ff.setFromQuaternion(sI)}var SB=new U,wB=new U;function uI(n,t,e,i,s=0,r=0,o=0,a=0){let l=SB.subVectors(t,n),A=l.length();l.divideScalar(A||1);let c=ye(o,0,.42)*(1-ye(t.y,1.13,1.36)),h=-e*a,u=h*(h>0?.68:.32)*(1-r),d=wB.set(e*(.52-.42*s+1.25*r+.58*o+u),-1+.86*c,.86-1.35*s-.8*c);d.addScaledVector(l,-d.dot(l)).normalize();let p=.304,m=.315,f=(A*A+p*p-m*m)/(2*Math.max(.01,A));i.copy(n).addScaledVector(l,f).addScaledVector(d,Math.sqrt(Math.max(0,p*p-f*f)))}function fI(n,t){let e=0;for(let i of t){if(i===n||i.finish)continue;let s=n.s-i.s,r=i.x-n.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=ye(s,-.3,.85)*(1-ye(s,2.3,4.25)),a=ye(r,0,.38)*(1-ye(r,.98,1.72));e=Math.max(e,o*a)}return e}var oi=new U,df=new U,rI=new U,Lo=new xe,oI=new xe,aI=new xe,ws=new cn;function dI(n,t,e,i,s,r,o,a=aI){let l=tc[r],A=i*.135,c=ye(e,.19,.45),h=ye(e,.55,.7),u=ye(e,.7,.87),d;if(s)d=ye(e,0,.19)*(1-ye(e,.55,.86)),oi.set(A,1.19,.185).lerp(t,c),Lo.identity().slerp(a,c);else if(d=ye(e,.16,.45)*(1-ye(e,.87,1)),oi.copy(t).lerp(df.set(i*.36,.96,.012),h),Lo.copy(a),l){let[g,x,y,C]=l;oI.setFromEuler(ws.set(C,0,0)),Lo.slerp(oI,ye(e,.55,.8));let _=.14*(1-ye(e,.8,.87));oi.lerp(df.set(g,x+_*Math.cos(C),y+_*Math.sin(C)),ye(e,.7,.8))}else oi.lerp(df.set(A,1.19,.185),u),Lo.slerp(aI,u);let p=l?.036:.023,m=l?s?-.046:.052+.013*h:s?-.033:.033,f=s?0:Math.PI*h;rI.set(-i*p*Math.cos(f),m,p*Math.sin(f)).applyQuaternion(Lo),n.lerp(rI.add(oi),d),!(s?e<.19||e>=.5:e<.5)&&(ws.setFromQuaternion(Lo),l?o("bidon",16777215,oi.x,oi.y,oi.z,1,1,1,ws.x,ws.y,ws.z):e<.87&&o("gelPacket",16777215,oi.x,oi.y,oi.z,1,1-ye(e,.81,.87),1,ws.x,ws.y,ws.z))}function pI(n){return ye(n,.59,.78)*(1-ye(n,.87,1))}var mI=.449,II=.439;function bA(){return{pedal:new U,ankle:new U,knee:new U,hip:new U,shoe:null,detached:new U,quad:0,calf:0,pitch:0}}var bB=new U,TB=new U,RB=new U;function xI(n,t,e,i,s=0,r=0,o=null,a=bA()){let l=n+(t>0?Math.PI:0),A=Math.cos(l),c=Math.sin(l),h=a.pedal.set(.095*t,.32+.169*A,.03-.169*c),d=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*c+.068*A+.062*c*A,p=-.055+(o?.ankleDrive??1)*(d+.055),m=t*(o?.footLoad||0);p+=.16*m*Math.max(0,m>0?-A:A);let f=o?.brakeBrace?o.brakeBrace*c*c*(.8+.2*c):0;p+=.17*f;let g=h;if(o?.support===t&&o.free>0){let{free:F,travel:Q,rock:O}=o,G=4*F*(1-F),k=t*(.242+.012*(1-t)),q=(.038-k*Math.sin(O))/Math.cos(O);g=a.detached.set(k,q,-.066+Math.min(Q,.21)),g.lerp(h,1-F),g.x+=t*.052*G,g.y+=.065*G,p+=(-.39-p)*F}let x=a.ankle.set(g.x,g.y+.063*Math.cos(p)-.065*Math.sin(p),g.z+.063*Math.sin(p)+.065*Math.cos(p)),y=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-i+t*(o?.hipZ??0)),C=bB.subVectors(y,x),_=C.length();C.normalize();let E=Math.max(0,-t*r)*Math.max(0,A),I=TB.set(t*(.045+.045*A+E),C.z,-C.y);I.addScaledVector(C,-I.dot(C)).normalize();let M=mI,B=II,v=(_*_+B*B-M*M)/(2*_),S=Math.sqrt(Math.max(0,B*B-v*v)),b=a.knee.copy(x).addScaledVector(C,v);if(t*(b.x+S*I.x)<.087&&S>1e-6){let F=RB.set(t,0,0);F.addScaledVector(C,-F.dot(C)).normalize();let Q=Math.min(1,(.087-t*b.x)/(S*Math.abs(F.x)));I.addScaledVector(F,-I.dot(F)).normalize().multiplyScalar(Math.sqrt(1-Q*Q)).addScaledVector(F,Q)}b.addScaledVector(I,S);let w=o?.tension??0,D=Math.max(0,.866*c+.5*A),L=Math.max(0,.766*c-.643*A);return a.quad=w*D*D+.52*f,a.calf=w*L*L+.36*f,a.shoe=g,a.pitch=p,a}var gI=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function CI(n){let t=n?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(C=>gI[C]):gI.slice(),e=t.findIndex(([C])=>C===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let i=n?8:14,s=n?8:22,{geometry:r,position:o,normal:a,next:l,reset:A,finish:c}=lA(t.length,i,s,x);r.userData.bareBand={sides:i,rows:t.length,first:t.findIndex(C=>C[4]===2),last:t.findLastIndex(C=>C[4]===2)};let h=new Se({vertexColors:!0,shininess:15,specular:1513252}),u=new Xt(r,h);n||rA(u,t.length,i,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.renderOrder=-4;let d=[new Mt(2435128),null,null,new Mt(15658737)],p=Array.from({length:i},(C,_)=>[Math.sin(2*Math.PI*_/i),Math.cos(2*Math.PI*_/i)]),m=[-1,1].map(C=>{let _=new Float32Array(t.length*i);for(let[E,[I,,,,M]]of t.entries())for(let[B,[v,S]]of p.entries()){let b=Math.max(0,-C*v),w=Math.max(0,S),D=Math.exp(-(((I-1)/.105)**2)),L=Math.exp(-(((I-1.32)/.21)**2)),F=Math.exp(-(((I-.655)/.052)**2)),Q=Math.exp(-(((I-1.56)/.048)**2)),O=M===0&&C*v>.55?1.52:1,G=M===2?.88-.3*D*w-.24*F-.15*Q+L*(.29*w-.17*b)+.14*w*w:1;_[E*i+B]=O*G*(1-.36*b)*(I<.15?.72:1)*(I>1.93?.76:1)}return _}),f=[-1,1].map(C=>{let _=v=>t.map(([S,b,w,D])=>p.map(([L,F])=>{let Q=C*L,O=Math.max(0,F),G=Math.max(0,-F),k=(Bt,St)=>Math.exp(-(((S-Bt)/St)**2)),q=k(1.36,.166)*Math.max(0,-Q),j=k(1.275,.135)*Math.max(0,Q),at=q+j,K=k(1.8,.123),z=k(.69,.184)*Math.max(0,-Q),J=L*(b+.004*at+.003*z-.004*K*O+.003*k(1.94-.033*Q,.05)),Z=D+F*w+O*(.018*at-.005*k(1.32,.17)+.004*K*O)-G*(.005*z+.004*k(.99,.064)*G),Y=S>1.06&&S<1.55?k(1.31-.036*Q,.129):0,$=S>.15&&S<.94?k(.58-.07*Q,.203):0,Ct=L*(Y*(.0027*O-.0012*G)+$*(.0027*G-.001*O)),ct=Y*O*(.002+.005*at)-$*G*(.003+.002*z);return new U(J+v*Ct,-.444*S,Z+v*ct)})),E=_(0),I=_(1);function M(v,S,b){let w=v[Math.min(S+1,v.length-1)][b].clone().sub(v[Math.max(0,S-1)][b]),D=v[S][(b+1)%i].clone().sub(v[S][(b+i-1)%i]);return w.cross(D).normalize()}let B=new Float32Array(E.length*i*12);for(let v=0;v<E.length;v++)for(let S=0;S<i;S++){let b=E[v][S],w=M(E,v,S),D=M(I,v,S).sub(w),L=Math.max(0,.142-Math.abs(t[v][0]-1))**2/(4*.142)*(1-nn.smoothstep(b.z,-.025,.047)),F=v*i+S;B.set([b.x,b.z,w.x,w.y,w.z,L,I[v][S].x-b.x,I[v][S].z-b.z,D.x,D.y,D.z,m[C>0?1:0][F]],12*F)}return B}),g=t.map(([C])=>nn.smoothstep(C,.56,1.44));function x(C,_,E,I,M){let B=f[M>0?1:0];d[1]=Si(I),d[2]=Si(E);let v=11;for(let S of t){let b=d[S[4]];for(let w=0;w<i;w++,v+=12){let D=B[v];C.setXYZ(_++,D*b.r,D*b.g,D*b.b)}}}function y(C,_,E,I,M){let{hip:B,knee:v,ankle:S}=_,b=Math.atan2(v.z-B.z,B.y-v.y),w=Math.atan2(S.z-v.z,v.y-S.y),D=B.x+S.x-2*v.x,L=B.y+S.y-2*v.y,F=B.z+S.z-2*v.z,Q=C.elements,O=f[E>0?1:0],G=(v.x-B.x)/mI,k=(S.x-v.x)/II,q=Q[0]*D+Q[4]*L+Q[8]*F,j=Q[1]*D+Q[5]*L+Q[9]*F,at=Q[2]*D+Q[6]*L+Q[10]*F,K=0,z=3*l(I,M,E),J=o.array,Z=a.array;z||u.position.set(Q[12],Q[13],Q[14]);let Y=Q[12]-u.position.x,$=Q[13]-u.position.y,Ct=Q[14]-u.position.z;for(let ct=0;ct<t.length;ct++){let Bt=t[ct][0],St=Bt<1?B:v,Dt=Bt<1?v:S,vt=Bt<1?Bt:Bt-1,Qt=St.x+(Dt.x-St.x)*vt,Yt=St.y+(Dt.y-St.y)*vt,Ht=St.z+(Dt.z-St.z)*vt,_e=g[ct],le=b+(w-b)*_e,Ie=Math.sin(le),Zt=Math.cos(le),de=G+(k-G)*_e,V=Math.sqrt(Math.max(0,1-de*de)),Me=Q[4]*Zt-Q[8]*Ie,oe=Q[5]*Zt-Q[9]*Ie,Ft=Q[6]*Zt-Q[10]*Ie,ut=Q[0]*V+Me*de,ae=Q[1]*V+oe*de,Nt=Q[2]*V+Ft*de,qt=Me*V-Q[0]*de,N=oe*V-Q[1]*de,T=Ft*V-Q[2]*de,H=Q[4]*Ie+Q[8]*Zt,rt=Q[5]*Ie+Q[9]*Zt,ot=Q[6]*Ie+Q[10]*Zt,ft=Q[0]*Qt+Q[4]*Yt+Q[8]*Ht+Y,mt=Q[1]*Qt+Q[5]*Yt+Q[9]*Ht+$,tt=Q[2]*Qt+Q[6]*Yt+Q[10]*Ht+Ct,X=Bt<1?_.quad:_.calf;for(let lt=0;lt<i;lt++,K+=12){let yt=O[K]+X*O[K+6],P=O[K+1]+X*O[K+7],it=O[K+2]+X*O[K+8],At=O[K+3]+X*O[K+9],gt=O[K+4]+X*O[K+10],xt=O[K+5];J[z]=ft+ut*yt+H*P+q*xt,J[z+1]=mt+ae*yt+rt*P+j*xt,J[z+2]=tt+Nt*yt+ot*P+at*xt,Z[z]=ut*it+qt*At+H*gt,Z[z+1]=ae*it+N*At+rt*gt,Z[z+2]=Nt*it+T*At+ot*gt,z+=3}}}return{mesh:u,add:y,finish:c,reset:A,rivals:s/2-1}}function bs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=a;let A=0;for(let c=0;c<n.length;++c){let h=n[c],u=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(A,p,c),A+=p}}if(e){let c=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+c);c+=n[u].attributes.position.count}l.setIndex(h)}for(let c in r){let h=TA(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<h;++u){let d=[];for(let m=0;m<o[c].length;++m)d.push(o[c][m][u]);let p=TA(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function TA(n){let t,e,i,s=-1,r=0;for(let A=0;A<n.length;++A){let c=n[A];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=c.isInterleavedBufferAttribute?Je:c.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Kt(o,e,i),l=0;for(let A=0;A<n.length;++A){let c=n[A];if(c.isInterleavedBufferAttribute){let h=l/e;for(let u=0,d=c.count;u<d;u++)for(let p=0;p<e;p++){let m=c.getComponent(u,p);a.setComponent(u+h,p,m)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var DB=new Float64Array(1),BR=new Int32Array(DB.buffer);var gf=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],ec=1514277,RA=3290435,QB=16119023,mf=10924734;function If(n,t=!1){let e=t||n,i=n&&t?[0,3,5,8,10,12,14,17].map(p=>gf[p]):e?[0,2,4,6,8,10,12,14,16,17].map(p=>gf[p]):gf,s=t&&n?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([p,m])=>[-p,m])),o=[],a=[],l=[],A=r.length;for(let[p,m,f,g]of i)for(let[x,[y,C]]of r.entries()){let _=o.length/3;o.push(y*m,f+(g-f)*C,p);let E=C<=.15?ec:C<.2||p>32&&p<117&&C>.85?RA:p>=128?ec:p>=117?mf:QB;if(new Mt(E).multiplyScalar(C<.25?.68:1).toArray(a,_*3),_>=A){let I=x===A-1?_-A+1:_+1;l.push(_-A,_,I,I,I-A,_-A)}}for(let p=1;p<A-1;p++){let m=o.length/3-A;l.push(0,p,p+1,m,m+p+1,m+p)}let c=new Lt;c.setIndex(l),c.setAttribute("position",new It(o,3)),c.setAttribute("color",new It(a,3)),c.computeVertexNormals();let h=[c];function u(p,m,f,g,x){p.translate(f,g,x),p.deleteAttribute("uv");let y=[],C=new Mt(m);for(let _=0;_<p.attributes.position.count;_++)C.toArray(y,_*3);p.setAttribute("color",new It(y,3)),h.push(p)}if(!t){u(new vn(44,7,45),RA,0,3,0),u(new vn(37,6,28),ec,0,8,99);for(let[f,g,x]of[[-34,73,51],[1,91,48]]){let y=new zn([-1,-.74,0,.74,1].map(C=>new U(C*x,g+2-21*C*C,f)));u(new si(y,n?4:8,3.4,5),mf,0,0,0);for(let C of[-1,1]){let _=new wn(10,11,7,n?7:12).rotateZ(Math.PI/2);u(_,ec,C*(x-1),g-20,f),n||u(new wn(6,6,1,10).rotateZ(Math.PI/2),mf,C*(x+2.5),g-20,f)}}let p=new Xt(c,null),m=new ba;m.ray.direction.set(0,-1,0),p.material={side:bn};for(let f of[-1,1])if(u(new vn(6,8,41).rotateX(.41),ec,f*40,52,77),!n)for(let g=0;g<5;g++)for(let x=0;x<2;x++){let y=-92+g*7,C=f*(18+x*9);m.ray.origin.set(C,120,y);let _=m.intersectObject(p,!1)[0],E=new ya(1.6,6);E.applyQuaternion(new xe().setFromUnitVectors(new U(0,0,1),_.face.normal)),u(E,RA,C,_.point.y+.45,y)}}let d=bs(h);for(let p of h)p.dispose();return d.scale(.001,.001,.001)}var xf=()=>new Se({vertexColors:!0,shininess:34,specular:2369072});function Cf(n,t){let e=[],i=[],s=[];function l(c,h){let u=e.length/3;for(let[p,[m,f,g,x,y,C]]of c.entries()){let _=C===null?new Mt(0):new Mt(C);for(let E=0;E<h;E++){let I=2*Math.PI*E/h;if(e.push(n*(m+x*Math.cos(I)),f+y*Math.sin(I),g),i.push(_.r,_.g,_.b),!p)continue;let M=u+p*h+E,B=u+p*h+(E+1)%h;s.push(M-h,B-h,M,M,B-h,B)}}let d=u+(c.length-1)*h;for(let p=1;p<h-1;p++)s.push(u,u+p+1,u+p,d,d+p,d+p+1)}l([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let c=0;c<4;c++){let h=.036-c*.017,u=-.062+.004*c;l([[h-.009,-.034,u-.004,.005,.006,null],[h-.003,-.021,u,.008,.014,null],[h,.001,u+.012,.009,.013,null],[h,.006,-.033,.009,.014,null]],t?4:5)}l([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),n<0&&s.reverse();let A=new Lt;return A.setAttribute("position",new It(e,3)),A.setAttribute("color",new It(i,3)),A.setIndex(s),A.computeVertexNormals(),A}function yI(){let n=new we({vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},n}var _I=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function EI(n,t){let e=n?t?16:24:36,i=new fn(1,1,e,_I.length-1),s=i.attributes.position,r=a=>Math.exp(-a*a);_I.forEach(([a,l,A,c],h)=>{for(let u=0;u<=e;u++){let d=2*u/e-1,p=Math.PI*d*(.41+.59*d*d),m=-Math.sin(p)*l,f=Math.cos(p),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),x=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),y=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),C=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(h*(e+1)+u,m,a,c-A*f-Math.max(0,f)*(g+x+y+C))}});let o=i.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return i.computeVertexNormals(),i.userData.region=1,i}function MI(n,t){let e=new Uint8Array(n.attributes.position.count),i=0;for(let r of t){let o=i+r.attributes.position.count;e.fill(r.userData.region||0,i,o),i=o}n.setAttribute("region",new Kt(e,1)),n.setAttribute("bib",new In(new Float32Array(160),1));let s=new Se({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var vI=`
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
`;var QA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],DA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function BI(n,t,e){let i=new Lt;return i.setAttribute("position",new It(n,3)),i.setAttribute("color",new It(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function SI(n){let t=[],e=[],i=[],s=[],r=n?2:4;for(let a=0;a<7;a++)for(let l=0;l<QA.length;l++){let[A,c,h,u]=QA[l],d=DA[l],p=a===0?0:d,m=a===6?0:d;for(let f=-1;f<=r+1;f++){let g=f<0||f>r,x=Math.min(1,Math.max(0,f/r)),y=(a+p+x*(1-p-m))/7,C=(y-.5)*Math.PI,_=g?.013:f===0||f===r?.002:0,E=t.length/3;t.push(Math.sin(C)*(c-_),h+Math.cos(C)*(u-_),A-(g&&l>=5?.009:0));let I=g?.024:l===8?.18:f===0||f===r?.76:1;if(e.push(I,I,I),s.push(y,l/8),l&&f>=0){let M=E-r-3;i.push(M-1,E-1,E,M-1,E,M)}}}let o=BI(t,e,i);return o.setAttribute("uv",new It(s,2)),o}function wI(n){let t=n?6:8,e=n?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],i=[],s=[],r=[],o=[];for(let c of e){let[h,u,d,p]=QA[c];for(let m=0;m<=t;m++){let f=m/t,g=Math.PI*(f-.5),x=i.length/3;i.push(u*Math.sin(g),d+p*Math.cos(g),h),o.push(f,c/8);let y=m===0||m===t?.38:1;s.push(y,y,y),c&&m&&r.push(x-t-2,x-1,x,x-t-2,x,x-t-1)}}let a=i.length/3;for(let c=0;c<e.length;c++){let[h,u,d]=QA[e[c]];for(let m of[-1,1])i.push(m*u,d,h),o.push(0,0),s.push(.025,.025,.025);let p=a+2*c;c&&r.push(p-2,p-1,p,p,p-1,p+1)}let l=(e.length-1)*(t+1);for(let c=1;c<t;c++)r.push(0,c,c+1,l,l+c+1,l+c);let A=BI(i,s,r);return A.setAttribute("uv",new It(o,2)),A}function bI(){let t=new Uint8Array(262144);for(let i=0;i<256;i++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(i+.5)/256,a=r*7,l=Math.abs(a-3.5),A=o*8,c=Math.floor(A),h=DA[c]+(A-c)*(DA[c+1]-DA[c]),u=Math.abs(a-Math.round(a)),d=a>.5&&a<6.5&&u<h,p=1,m=0,f=0;(l>2.55&&o>.22+.17*(l-2.55)||l<.44&&o>.47+l*.32||l>1.6&&o>.68&&o<.76)&&(p=0,m=1),(l>2.55&&l<2.72&&o>.33&&o<.71||l<.41&&o>.73&&o<.76)&&(p=0,m=0,f=1);let g=d?.017:u<h+.048&&l<3?.54:1,x=4*(i*256+s);t[x]=Math.round(p*g*255),t[x+1]=Math.round(m*g*255),t[x+2]=Math.round(f*g*255),t[x+3]=255}let e=new Qe(t,256,256);return e.generateMipmaps=!0,e.minFilter=Ne,e.magFilter=he,e.needsUpdate=!0,e}function yf(n,t,e,i){n.setAttribute("trim",new In(new Float32Array(480),3).setUsage(We));let s={vertexColors:!0,map:t,side:e?re:bn},r=e&&!i?new Ys({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new Se({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function TI(n,t,e,i,s){n.leftGlove=Cf(-1,e),n.rightGlove=Cf(1,e),t.leftGlove=t.rightGlove=yI();let r=e?8:16,o=1579814,a=790297,l=4408404,A=12813145,c=new Se({vertexColors:!0,shininess:20,specular:2236970}),h=[];function u(x,y){let C=new Mt(y),_=new Float32Array(x.attributes.position.count*3);for(let E=0;E<_.length;E+=3)C.toArray(_,E);x.setAttribute("color",new Kt(_,3)),h.push(x)}function d(x,y=c){n[x]=bs(h),t[x]=x==="head"||x==="packHead"?MI(n[x],h):y;for(let C of h)C.dispose();h.length=0}function p(x,y,C,_,E,I,M,B=0){u(new xn(1,r,Math.max(5,r/2)).scale(E,I,M).rotateX(B).translate(y,C,_),x)}function m(x,y,C){u(new si(new zn(y.map(_=>new U(..._))),e?4:9,C,e?3:5),x)}function f(x,y){u(EI(x,e),y);let C=x?10:22,_=[.033,.026,.014,.005,-.017,-.024],E=new fn(1,1,C,_.length-1),I=[];for(let[M,B]of _.entries())for(let v=0;v<=C;v++){let S=2.82*(v/C-.5),b=Math.abs(Math.sin(S)),w=M>2?.016*Math.pow(b,4)+.014*Math.max(0,1-b*5):0;E.attributes.position.setXYZ(M*(C+1)+v,-.096*Math.sin(S),B+w,-.007-.116*Math.cos(S)+.05*B+4.8*B*B),I.push(0,M===0||M===_.length-1?0:1,0)}E.computeVertexNormals(),E.setAttribute("color",new It(I,3)),E.userData.region=2,h.push(E)}f(!1,A),p(4139299,0,.015,.035,.092,.091,.085);for(let x of[-1,1]){let y=x*.087;p(A,y,-.021,.018,.016,.03,.019,-.2),m(o,[[y,.07,-.039],[y,-.022,-.009],[y*.77,-.071,.016],[y*.9,.069,.068]],.005),m(a,[[y*.77,-.071,.016],[y*.61,-.095,-.012],[y*.15,-.113,-.021]],.005),m(o,[[y,.019,-.065],[y*1.09,.019,-.026],[y*1.03,.005,.038]],.005)}p(a,0,.064,.012,.105,.086,.137,.18),p(o,0,.004,.115,.035,.015,.012),p(l,0,.004,.126,.015,.012,.005),d("head");{let x=(y,C,_,E,I,M,B)=>u(new xn(1,e?6:8,e?4:5).scale(E,I,M).translate(y,C,_),B);f(!0,16777215),x(0,.006,.043,.09,.088,.077,4730935),x(0,.065,.015,.104,.083,.135,2368821),x(0,.005,.123,.03,.014,.009,6711420);for(let y of[-1,1]){let C=.087*y;x(C,-.024,.013,.013,.027,.018,15128008),h.at(-1).userData.region=3;for(let[_,E]of[[new U(C,.05,-.05),new U(C*.88,-.081,.005)],[new U(C*.88,-.081,.005),new U(C,.05,.075)]]){let I=new wn(.005,.005,_.distanceTo(E),4,1,!0);I.applyQuaternion(new xe().setFromUnitVectors(new U(0,1,0),E.clone().sub(_).normalize())),u(I.translate(..._.lerp(E,.5).toArray()),2434097)}}d("packHead")}n.helmet=wI(e),n.shell=SI(e);let g=bI();if(t.helmet=yf(n.helmet,g,!1,e),t.shell=yf(n.shell,g,!0,e),i){for(let x of[t.head,t.packHead])Va(x,i,s,vI);e||Va(t.shell,i,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}n.shoe=If(e),t.shoe=xf()}function RI(n,t,e,i,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],l=[],A=e?14:28;for(let p=0;p<r.length;p++){let[m,f,g,x]=r[p];for(let y=0;y<=A;y++){let C=y/A,_=(C-.5)*Math.PI*2,E=Math.sin(_),I=Math.cos(_),M=.014*Math.exp(-E*E*35)*Math.max(0,I),B=o.length/3;o.push(E*f,m,x+g*I-M),a.push(C,(m+.108)/.232),p&&y&&l.push(B-A-2,B-A-1,B-1,B-1,B-A-1,B)}}let c=new Lt;c.setAttribute("position",new It(o,3)),c.setAttribute("uv",new It(a,2)),c.setIndex(l),c.computeVertexNormals();let h=document.createElement("canvas"),u=e?256:512;h.width=4*u,h.height=6*u/4;let d=h.getContext("2d");i.forEach(([p,m,f],g)=>{d.save(),d.translate(g%4*u,Math.floor(g/4)*u/4),d.scale(u/1024,u/1024),d.beginPath(),d.rect(0,0,1024,256),d.clip(),d.fillStyle="#242739",d.fillRect(0,0,1024,256);for(let y of[-1,1]){d.beginPath(),d.moveTo(512+y*62,256),d.bezierCurveTo(512+y*145,164,512+y*87,70,512+y*78,0),d.lineTo(512+y*222,0),d.lineTo(512+y*230,256),d.closePath(),d.fillStyle="#32374c",d.fill(),d.strokeStyle="#151928",d.lineWidth=6,d.stroke(),d.lineWidth=1,d.strokeStyle="#53576a",d.stroke();let C=512+y*124;d.fillStyle="#"+m.toString(16).padStart(6,"0"),d.fillRect(C-21,112,42,8),d.fillStyle="#dae2e7",d.fillRect(C-13,125,26,4),d.beginPath(),d.moveTo(512+y*165,0),d.quadraticCurveTo(512+y*213,98,512+y*178,250),d.lineWidth=9,d.strokeStyle="#"+f.toString(16).padStart(6,"0"),d.stroke();let _=d.createRadialGradient(512+y*59,130,4,512+y*59,130,103);_.addColorStop(0,"#c6d5ff18"),_.addColorStop(.6,"#a2acdc07"),_.addColorStop(1,"#0b102400"),d.fillStyle=_,d.fillRect(300,0,424,256)}d.strokeStyle="#121626",d.lineWidth=3,d.beginPath(),d.moveTo(512,136),d.lineTo(512,256),d.stroke(),d.textAlign="center",d.fillStyle="#efeff4",d.font="italic 900 36px Arial",d.fillText(p,512,109,158),d.fillStyle="#"+m.toString(16).padStart(6,"0"),d.fillRect(470,115,84,4);let x=d.createLinearGradient(0,0,0,256);x.addColorStop(0,"#0a0f27bd"),x.addColorStop(.32,"#00000000"),x.addColorStop(.63,"#00000000"),x.addColorStop(.93,"#070916bc"),d.fillStyle=x,d.fillRect(0,0,1024,256),d.restore()}),t.bibPanel=s(c,new Se({shininess:13,specular:1513504}),h,4,6),e&&(t.bibPanel.map.anisotropy=1),n.bibPanel=c}function DI(n,t,e=!1){n.packShoe=If(e,!0),t.packShoe=xf()}import{gears as FB,sprockets as LB}from"./gearing.js";var pr=Math.PI*2,No=.0127,nc=.057,_f=50,FI=23,LI=_f/FI,Ef=n=>.039+LB.indexOf(n)*.00348,Mf=n=>n===50?nc:.048;function NI({front:n,rear:t}){let e=Mf(n),i=Ef(t),s=[{x:e,y:.32,z:.03,r:n*No/pr},{x:i,y:.344,z:.51,r:t*No/pr},{x:i,y:0,z:.504,r:-11*No/pr},{x:i,y:0,z:0,r:12*No/pr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let l=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(l),s[3].z=s[2].z+.095*Math.sin(l),UI(!0,s).at(-1).distance<120*No?r=l:o=l}return s}var FA=NI({front:_f,rear:FI}),vf=FB.map(NI);function UI(n,t=FA){let e=t.map(({y:r,z:o,r:a},l)=>{let A=t[(l+1)%t.length],c=A.y-r,h=A.z-o;return Math.atan2(h,c)-Math.acos((a-A.r)/Math.hypot(c,h))}),i=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:l}=t[r],A=e[(r+3)%4],c=Math.sign(l),h=c*((c*(e[r]-A)+pr)%pr),u=t[r].x??nc,d=Math.ceil(Math.abs(h)*(n?4:8));for(let p=0;p<=d;p++){let m=A+h*p/d,f=Math.cos(m),g=Math.sin(m),x=o+f*l,y=a+g*l;p?s+=Math.abs(h*l)/d:r&&(s+=Math.hypot(x-i.at(-1).y,y-i.at(-1).z,u-i.at(-1).x)),i.push({x:u,y:x,z:y,ny:f,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(i[0].y-i.at(-1).y,i[0].z-i.at(-1).z,i[0].x-i.at(-1).x),i.push({...i[0],distance:s}),i}function NB(){let n=new Uint8Array(4096);for(let e=0;e<16;e++)for(let i=0;i<64;i++){let s=((i+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:i<32?182:145;n.set([a,a+2,a+5,255],(e*64+i)*4)}let t=new Qe(n,64,16);return t.colorSpace=me,t.wrapS=ze,t.magFilter=he,t.minFilter=Ne,t.generateMipmaps=!0,t.needsUpdate=!0,t}function PI(n,t,e){n.driveChain=QI(e,FA);let i=vf.map(s=>QI(e,s));n.driveChain.userData.select=s=>i[s]??n.driveChain,t.driveChain=new Se({map:NB(),shininess:42,specular:3685698})}function QI(n,t){let e=UI(n,t),i=e.at(-1).distance,s=Math.round(i/(No*2)),r=[],o=[],a=[],l=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:h,y:u,z:d,ny:p,nz:m,distance:f}of e)for(let g=0;g<4;g++){let x=A[g],y=A[(g+1)%4],C=(x[0]+y[0])*.5,_=(x[1]+y[1])*.5,E=r.length/3;for(let[I,M]of[x,y])r.push(h+I*.0031,u+p*M*.0042,d+m*M*.0042),o.push(C,_*p,_*m),a.push(f*s/i,M*.5+.5);E>=8&&l.push(E-8,E-7,E,E,E-7,E+1)}let c=new Lt;return c.setAttribute("position",new It(r,3)),c.setAttribute("normal",new It(o,3)),c.setAttribute("uv",new It(a,2)),c.setIndex(l),c}function OI(n){let t=n*_f/(2*pr);return t-Math.floor(t)}import{saddleRise as Uo,carbonTyre as GI}from"./bike-fit.js";import{sprockets as UB,wheelRadius as PB}from"./gearing.js";function LA(n){let t=new U(0,1,0),e=new U,i=new U,s=new xe,r={parts:[],frontParts:[],rotating:!1,paint:o,tube:a};function o(l,A){l.userData.tint=A,(r.rotating?r.frontParts:r.parts).push(l)}function a(l,A,c,h,u=c,d=n,p=!1){e.fromArray(A).sub(i.fromArray(l)),i.addScaledVector(e,.5);let m=new wn(u,c,e.length(),d,1,!p);m.applyQuaternion(s.setFromUnitVectors(t,e.normalize())),o(m.translate(i.x,i.y,i.z),h)}return r}function NA(n,t){let e=bs(n),i=e.attributes.position.count,s=new Float32Array(i*3),r=t==null?null:new Uint8Array(i),o=new Mt,a=0;for(let l of n){let A=a+l.attributes.position.count,c=l.userData.tint;r&&c===t&&r.fill(1,a,A),o.set(c);for(let h=a;h<A;h++)o.toArray(s,h*3);a=A,l.dispose()}return n.length=0,e.setAttribute("color",new Kt(s,3)),r&&e.setAttribute("teamPaint",new Kt(r,1)),e}function kI(n,t,e){let i=U,s=Math.PI,r=2*s,o=1382691,a=3290691,l=1053207,A=15987695,c=9804450,h=16763909,u=e?6:12,d=e?24:48,p=LA(u),{parts:m,frontParts:f,paint:g,tube:x}=p,y=e?new Se({vertexColors:!0,shininess:50}):new Ys({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),C=new Se({vertexColors:!0,shininess:21,specular:3684410});function _(z,J=C,Z=m){let Y=z==="carbonFork"||z==="carbonFrame"||z==="carbonWheel";n[z]=NA(Z,Y?h:null),t[z]=J}function E(z,J,Z,Y,$=d){x([z-Z/2,0,0],[z+Z/2,0,0],J,Y,J,$,!0)}function I(z,J,Z,Y=10){let $=new zn(z.map(Ct=>new i(...Ct)));g(new si($,e?Math.ceil(Y*.65):Y,J,u),Z)}function M(z,J,Z,Y,$,Ct,ct,Bt=0){g(new xn(1,u+2,e?5:8).scale(Y,$,Ct).rotateX(Bt).translate(z,J,Z),ct)}let B=[0,.32,.03],v=[0,.795,.147],S=[0,.712,-.442],b=[0,.868,-.395];x(B,v,.035,h,.022),x(v,[0,.93+Uo,.185],.017,o,.014),x(B,S,.039,h,.031),x(S,b,.03,o,.024),x(v,b,.019,o,.025),p.rotating=!0,x(b,[0,.91,-.382],.018,a),x([0,.91,-.382],[0,.93,-.528],.021,a,.016),x([-.185,.93,-.528],[.185,.93,-.528],.015,a),p.rotating=!1,x([-.065,.32,.03],[.065,.32,.03],.036,o,.036,u,!0);for(let z of[-1,1]){let J=[z*.074,.344,.51],Z=[z*.045,.344,-.51],Y=z*.207;x(J,[z*.019,.728,.132],.009,h,.014),x(J,[z*.039,.32,.03],.01,o,.019),p.rotating=!0,x(Z,[z*.02,.712,-.442],.012,h,.021),p.rotating=!1,x([z*.019,.728,.132],v,.014,h,.017),x([z*.055,.344,.51],[z*.074,.344,.51],.015,c,.011,u,!0),p.rotating=!0,I([[z*.164,.93,-.528],[Y,.93,-.557],[Y,.914,-.607],[Y,.84,-.612],[Y,.789,-.535],[Y,.785,-.438]],.015,l,15),x([Y,.898,-.59],[Y,.96,-.617],.021,a,.014),M(Y,.952,-.613,.017,.016,.018,l),M(Y,.917,-.602,.021,.023,.031,a,.3),x([Y,.785,-.442],[Y,.785,-.436],.015,a,.015,u,!0),x([Y,.916,-.618],[Y,.812,-.637],.009,c,.005),e||(I([[Y,.923,-.56],[z*.149,.86,-.54],[z*.072,.829,-.34],[0,.755,-.415]],.002,l),p.rotating=!1,x([z*.023,.93+Uo,.264],[z*.022,.944+Uo,.106],.004,c)),p.rotating=!1}M(0,.95+Uo,.208,.082,.021,.112,o,-.035),M(0,.945+Uo,.113,.034,.017,.089,l),M(0,.949+Uo,.278,.06,.008,.029,h);for(let[,z,J,Z]of tc){let Y=Math.cos(Z),$=Math.sin(Z),Ct=Math.sign(Z),ct=(St,Dt,vt=0)=>[vt,z+St*Y-Ct*Dt*$,J+St*$+Ct*Dt*Y],Bt=(St,Dt,vt=.004,Qt=a)=>x(St,Dt,vt,Qt,vt,e?4:6);Bt(ct(-.135,.044),ct(.005,.044),.006),Bt(ct(-.136,.044),ct(-.136,-.012));for(let St of[-.105,-.041])Bt(ct(St,.04),ct(St,.068),.006,c);for(let St of[-1,1]){let Dt=ct(-.116,0,St*.041),vt=ct(-.012,0,St*.041);Bt(ct(-.127,.044),Dt),Bt(Dt,vt),Bt(vt,ct(.002,.044))}}let w=[.085,.302,.535];x([.078,.344,.51],w,.009,a,.013),x([.076,.344,.51],[.087,.344,.51],.011,c,.011,u,!0);for(let[z,J,Z]of[[-.51,.18,-.04],[.51,-.79,-.066]]){p.rotating=z<0;let Y=.344+.072*Math.cos(J),$=z+.072*Math.sin(J),Ct=(Z-.034)/2;g(new vn(.028+Math.abs(Z+.034),.026,.053).rotateX(J).translate(Ct,Y,$),o),e||g(new vn(.004,.012,.032).rotateX(J).translate(Z-.014,Y,$),c)}p.rotating=!1;let D=m.reduce((z,J)=>z+J.attributes.position.count,0);function L(z){let J=z[2].x??.057,Z=[J+.016,z[2].y,z[2].z];for(let Y of[-.011,.011])x([w[0],w[1],w[2]+Y],[Z[0],Z[1],Z[2]+Y],.007,o);x([J+.008,z[2].y,z[2].z],Z,.014,a,.017,u,!0);for(let Y of[-1,1]){let $=J+Y*.007;x([$,z[2].y,z[2].z],[$,z[3].y,z[3].z],.006,a,.005)}for(let{y:Y,z:$,r:Ct}of z.slice(2)){let ct=Math.abs(Ct)-.003;x([J-.002,Y,$],[J+.002,Y,$],ct,l,ct,e?10:18,!0),x([J-.009,Y,$],[J+.009,Y,$],.007,c,.007,u,!0),x([J+.009,Y,$],[J+.011,Y,$],.004,l,.004,6,!0)}}L(FA),_("carbonFrame",y);let F=n.carbonFrame,Q=["position","normal"],O=Q.map(z=>F.attributes[z].array.slice(D*3)),G=vf.map(z=>{L(z);let J=Q.map(Z=>TA(m.map(Y=>Y.attributes[Z])).array);for(let Z of m)Z.dispose();return m.length=0,J}),k;F.userData.setGear=z=>{if(k===z)return;k=z;let J=G[z]??O;for(let Z=0;Z<Q.length;Z++){let Y=F.attributes[Q[Z]];Y.array.set(J[Z],D*3),Y.clearUpdateRanges(),Y.addUpdateRange(D*3,J[Z].length),Y.needsUpdate=!0}},PI(n,t,e),N0(n,t,D,G,O),_("carbonFork",t.rivalFrame,f);let q=z=>[0,z,0];x(q(-.134),q(.035),.037,A,.038,u,!0),x(q(-.102),q(-.045),.039,o),x(q(.014),q(.036),.039,h),x(q(.035),q(.067),.038,A,.029),x(q(.067),q(.085),.029,o,.016,u,!0),x(q(.085),q(.105),.009,h,.01,u,!0),_("bidon"),g(new Ks(PB-GI,GI,e?5:8,d).rotateY(s/2),l);let j=new Vs([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([z,J])=>new Tt(z,J)),d).rotateZ(s/2);g(j,a),E(0,.015,.085,c,u);for(let z of[-1,1]){let Y=function($,Ct){if(z>0){let ct=$.index.array;for(let Bt=0;Bt<ct.length;Bt+=3)[ct[Bt],ct[Bt+1]]=[ct[Bt+1],ct[Bt]];$.computeVertexNormals()}g($,Ct)},J=-.034+z*9e-4,Z=($,Ct,ct,Bt=0,St=r)=>new Ii($,Ct,ct,1,Bt,St).rotateY(-s/2).translate(J,0,0);Y(Z(.063,.08,e?18:36),11383477),Y(Z(.013,.027,e?12:24),a);for(let $=0;$<6;$++){let Ct=r*$/6;Y(Z(.026,.064,3,Ct,.17),5856868)}}for(let z=0;z<3;z++)for(let J of[-1,1]){let Z=r*z/3;g(new Ii(.296,.307,e?4:8,1,Z,.39).rotateY(J*s/2).translate(J*.012,0,0),A),g(new Ii(.296,.307,3,1,Z+.42,.105).rotateY(J*s/2).translate(J*.012,0,0),h)}let at=m[0].index.count;_("carbonWheel",Wa(C)),n.carbonWheel.userData.shadowIndices=at;for(let[z,J]of UB.entries())E(Ef(J),J*.0127/r-.0016,.0016,z%2?c:7830918,e?10:20);E(.056,.016,.038,o,u);for(let z=0;z<5;z++){let J=r*z/5;x([.074,.013*Math.cos(J),.013*Math.sin(J)],[.076,.013*Math.cos(J),.013*Math.sin(J)],.003,c,.003,5,!0)}_("cassette");function K(z,J,Z,Y){for(let $ of[-1,1])g(new Ii(z,J,d).rotateY($*s/2).translate(Z+$*.002,0,0),Y);x([Z-.002,0,0],[Z+.002,0,0],J,Y,J,d)}K(.073,.096,nc,l),K(.096,.1,nc,c),K(.056,.067,Mf(34),a),E(.06,.037,.022,a,u);for(let z=0;z<5;z++){let J=r*z/5,Z=(Y,$)=>[Y,$*Math.cos(J),$*Math.sin(J)];x(Z(.063,.025),Z(.06,.081),.014,a,.009),x(Z(.051,.078),Z(.07,.078),.004,c,.004,6,!0)}for(let z of[-1,1])x([z*.077,0,0],[z*.078,z*.169,0],.018,o,.012),x([z*.078,z*.169,0],[z*.114,z*.169,0],.007,c);_("crankset")}import{wheelRadius as gr}from"./gearing.js";import{saddleRise as Bf,raceTyre as Sf}from"./bike-fit.js";function OB(n){let t=[],e=[],i=[];for(let r=0;r<n;r++){let o=r*2*Math.PI/n,a=-Math.cos(o),l=-Math.sin(o),A=(r+1)%n;for(let c=0;c<3;c++){let h=c-1,u=gr-(h?.042:0);t.push(h*Sf,u*a,u*l),h?e.push(h,0,0):e.push(0,a,l);let d=(c+1)%3,p=r*3,m=A*3;i.push(p+c,m+c,p+d,p+d,m+c,m+d)}}let s=new Lt;return s.setAttribute("position",new It(t,3)),s.setAttribute("normal",new It(e,3)),s.setAttribute("uv",new Kt(new Float32Array(n*6),2)),s.setIndex(i),s}function zI(n,t,e){let a=new Se({vertexColors:!0,shininess:39,specular:5133148}),l=LA(e?4:6),{parts:A,frontParts:c,paint:h,tube:u}=l;function d(_,E,I=A){n[_]=NA(I,E?16777215:null),t[_]=E?Wa(E):a}let p=[0,.32,.03],m=[0,.79,.15],f=[0,.86,-.39],g=[0,.945,-.533];for(let _ of[-1,1]){let E=[_*.062,.344,.51],I=[_*.046,.344,-.51];if(u(E,m,.009,16777215,.015),u(E,p,.012,2106411,.023),l.rotating=!0,u(I,f,.011,16777215,.024),u(g,[_*.208,.945,-.533],.017,1315606),!e){let M=_*.208,B=new zn([new U(M,.945,-.533),new U(M,.922,-.603),new U(M,.85,-.613),new U(M,.795,-.54),new U(M,.79,-.435)]);h(new si(B,7,.015,4),1315606),u([M,.911,-.599],[M,.962,-.62],.022,2106411,.014,5),u([M,.923,-.617],[M,.825,-.641],.008,8949396,.004,4)}l.rotating=!1}u(p,m,.033,16777215,.024),u(m,[0,.93+Bf,.19],.018,2106411),u(m,f,.02,2106411,.026),l.rotating=!0,u(f,g,.018,2106411),l.rotating=!1,d("raceFork",a,c),h(new xn(1,8,4).scale(.085,.026,.14).translate(0,.947+Bf,.16),1315606),e||(u([.053,.344,.51],[.075,.344,.51],.063,8949396,.029,14),u([.063,.32,.03],[.078,.32,.03],.097,2106411,.097,20),u([.072,.416,.03],[.064,.399,.51],.004,8949396),u([.072,.224,.03],[.064,.234,.5],.004,8949396),u([.064,.234,.5],[.064,.344,.51],.014,2106411)),u(p,f,.039,16777215,.029),u([0,.666,-.176],[0,.674,-.182],.018,16777215),d("frameset",a);let x=OB(e?10:12);for(let _ of[-.51,.51]){h(x.clone().translate(0,gr,_),1315606);let E=_<0?.046:.062;u([-E,gr,_],[E,gr,_],.017,8949396,.017,3)}for(let _ of[-1,1]){let E=[_*.062,gr,.51];u(E,[_*.014,m[1],m[2]],.01,16777215,.014,3),u(E,[_*.024,p[1],p[2]],.012,2106411,.017,3),u([_*.046,gr,-.51],[_*.021,f[1],f[2]],.011,16777215,.018,3)}for(let[_,E,I,M=2106411]of[[m,f,.023],[m,p,.025,16777215],[p,f,.031,16777215],[m,[0,.95+Bf,.19],.02],[f,g,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])u(_,E,I,M,I,3);d("bunchFrame",new we({vertexColors:!0}));let y=e?16:28;h(new Ks(gr-Sf,Sf,e?4:6,y).rotateY(Math.PI/2),1315606);let C=A[0].index.count;if(!e)for(let _ of[-1,1]){u([_*.008,0,0],[_*.013,0,0],.278,3356483,.316,y);let E=A.at(-1),I=E.index.array;for(let M=0;M<I.length;M+=3){let B=I[M];I[M]=I[M+1],I[M+1]=B}E.computeVertexNormals()}u([-.05,0,0],[.05,0,0],.017,8949396),d("raceWheel"),n.raceWheel.userData.shadowIndices=C,n.distantBall=new xn(1,e?5:6,e?3:4)}function UA(n,t,e,i){return new Fe({side:bn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:n},stoneMap:{value:i?.map},surfaceMap:{value:e?.map},weather:qe},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":Hg)+`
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
  }`,fragmentShader:wA+(e?EA:"")+SA+(e?fA+dA:"")+`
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
  }`})}import{firstAtOrBehind as GB}from"./field-order.js";var ji=256,ai=512,HI=4,kB=48;function VI(){let n={value:null},t={value:0},e,i,s,r,o,a,l,A=0,c,h,u,d,p=!1;function m(y,C,_){h.min.x=Math.min(h.min.x,C),h.max.x=Math.max(h.max.x,_),h.min.y=Math.min(h.min.y,y),h.max.y=Math.max(h.max.y,y+1)}function f(y){if(!e)return;let C=n.value;if(p)C.needsUpdate=!0,y.initTexture(C),p=!1;else if(!h.isEmpty())y.copyTextureToTexture(c,C,h,h.min);else return;h.makeEmpty()}function g(){r=new Uint8Array(ji*ai),o=new Float64Array(176),a=new Float32Array(176),l=new Uint32Array(176),u=new Uint16Array(ai),d=new Uint16Array(ai),h=new Ta,c=new Qe(r,ji,ai,Ve);let y=new Qe(r,ji,ai,Ve);y.wrapT=ze,y.magFilter=y.minFilter=he,n.value=y}function x(y,C=y.group){if(y.weather!==2){e=null;return}r||g();let _=Math.floor((y.p.s-kB)*HI),E=e!==y||y.time<i||_<s||_>=s+ai;if(!E&&y.time===i&&_===s)return;if(E)p=!0,r.fill(0),u.fill(ji),d.fill(0),l.fill(0),A=1;else for(let b=s;b<_;b++){let w=b&ai-1,D=u[w],L=d[w];if(D>=L)continue;let F=w*ji;r.fill(0,F+D,F+L),m(w,D,L),u[w]=ji,d[w]=0}s=_,t.value=y.p.s,e=y,i=y.time,A++;let I=t.value-50,M=t.value+84,B=!E&&y.maxAdvance!=null,v=B?GB(C,M):0,S=B?I-y.maxAdvance-.001:-1/0;for(let b=v;b<C.length;b++){let w=C[b];if(w.previous<S)break;if(w.s<I||w.s>M)continue;let D=w.id,L=Math.max(-.26,Math.min(.26,Math.atan2(w.crossSpeed||0,Math.max(3,w.v)))),F=(w.s-.51*Math.cos(L))*HI-.5,Q=(w.x-.51*Math.sin(L))*32+ji/2-.5,O=l[D]===A-1?o[D]:NaN,G=a[D];if(l[D]=A,o[D]=F,a[D]=Q,!(F>O)||O>=_+ai||F<_||F-O>ai)continue;let k=Math.min(Math.floor(F),_+ai-1);for(let q=Math.max(_,Math.floor(O)+1);q<=k;q++){let j=G+(Q-G)*((q-O)/(F-O)),at=q&ai-1,K=at*ji,z=Math.max(0,Math.ceil(j-1.6)),J=Math.min(ji,Math.floor(j+1.6)+1);if(!(z>=J)){for(let Z=z;Z<J;Z++){let Y=(Z-j)/1.6,$=K+Z;r[$]=Math.min(255,r[$]+Math.round((1-Y*Y)*137))}u[at]=Math.min(u[at],z),d[at]=Math.max(d[at],J),m(at,z,J)}}}}return{texture:n,focus:t,update:x,flush:f}}import{direction as zB}from"./race.js";var Yn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],HB=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],KI=Yn.map((n,t)=>zB(n)+HB[t]*Math.PI/180),WI=Yn.at(-1);function qI(n){return n<0||n>=WI}function YI(n){if(qI(n))return-1;let t=0;for(;Yn[t+1]<=n;)t++;return t}function VB(n){let t=new Map;function e(i){for(let[s,r]of t)i>=0&&s>=i&&s<i+3||(r.controller.abort(),r.texture&&Za(r.texture),t.delete(s));if(!(i<0)){for(let s=i;s<Math.min(i+3,Yn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=n(Yn[s],r.controller.signal).then(o=>{t.get(s)!==r?Za(o):r.texture=o}).catch(()=>{})}return t.get(i)?.ready}}return{move:e,get:i=>t.get(i)?.texture,count:()=>t.size}}function JI(n,t,e){let i=VB(async(c,h)=>{let u=await yA("d618/"+c+".webp",t,h,1280,736),d=new Ye(u);return d.flipY=!1,d.generateMipmaps=!1,d.minFilter=he,d.needsUpdate=!0,d}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new Tt},travel:{value:new Tt}},r=new Xt(new xn(450,32,18),new Fe({side:$e,uniforms:s,depthWrite:!1,depthTest:!1,blending:ro,blendSrc:Da,blendDst:Qa,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new Gn;o.renderOrder=-5,o.add(r),n.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let l=YI(e);a.hidden=!0,r.visible=!1;let A=(c,h,u=!1)=>{if(l<0&&qI(c))return!1;(l<0||c<Yn[l]||c>=Yn[l+1])&&(l=YI(c),i.move(l));let d=i.get(l),p=i.get(l+1),m=!u&&l>=0&&!!(d||p);if(m!==r.visible&&(r.visible=m,a.hidden=!m),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(h.position),r.updateMatrixWorld();let f=(c-Yn[l])/(Yn[l+1]-Yn[l]),g=d&&p?nn.smoothstep(f,.28,.72):0,x=!d||g===1,y=x?l+1:l;return s.first.value=x?p:d,s.second.value=p||null,s.blend.value=x?0:g,s.axis.value.set(KI[y],KI[l+1]),s.travel.value.set(c-Yn[y],c-Yn[l+1]),s.alpha.value=1-nn.smoothstep(c,817,WI),c<817};return A.ready=i.move(l),A}var PA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=i,this.workers[s].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var mr=class{constructor(t,e,i,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,s)}},mD=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function XI(n){return new TextDecoder().decode(n)}function ZI(n){let t=new Uint8Array(n.buffer,n.byteOffset,Bn.length);if(t[0]!==Bn[0]||t[1]!==Bn[1]||t[2]!==Bn[2]||t[3]!==Bn[3]||t[4]!==Bn[4]||t[5]!==Bn[5]||t[6]!==Bn[6]||t[7]!==Bn[7]||t[8]!==Bn[8]||t[9]!==Bn[9]||t[10]!==Bn[10]||t[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,s=new mr(n,Bn.length,i,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),l=s._nextUint32(),A=s._nextUint64(),c=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new mr(n,Bn.length+i,h,!0);for(let q=0,j=Math.max(e.levelCount,1);q<j;q++)e.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let d=new mr(n,r,o,!0);d._skip(4);let p=d._nextUint16(),m=d._nextUint16(),f=d._nextUint16(),g=d._nextUint16(),x={vendorId:p,descriptorType:m,versionNumber:f,colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},y=(g/4-6)/4;for(let q=0;q<y;q++){let j={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&j.channelType?(j.sampleLower=d._nextInt32(),j.sampleUpper=d._nextInt32()):(j.sampleLower=d._nextUint32(),j.sampleUpper=d._nextUint32()),x.samples[q]=j}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(x);let C=new mr(n,a,l,!0);for(;C._offset<l;){let q=C._nextUint32(),j=C._scan(q),at=XI(j);if(e.keyValue[at]=C._nextUint8Array(q-j.byteLength-1),at.match(/^ktx/i)){let K=XI(e.keyValue[at]);e.keyValue[at]=K.substring(0,K.lastIndexOf("\0"))}C._skip(q%4?4-q%4:0)}if(c<=0)return e;let _=new mr(n,A,c,!0),E=_._nextUint16(),I=_._nextUint16(),M=_._nextUint32(),B=_._nextUint32(),v=_._nextUint32(),S=_._nextUint32(),b=[];for(let q=0,j=Math.max(e.levelCount,1);q<j;q++)b.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let w=A+_._offset,D=w+M,L=D+B,F=L+v,Q=new Uint8Array(n.buffer,n.byteOffset+w,M),O=new Uint8Array(n.buffer,n.byteOffset+D,B),G=new Uint8Array(n.buffer,n.byteOffset+L,v),k=new Uint8Array(n.buffer,n.byteOffset+F,S);return e.globalData={endpointCount:E,selectorCount:I,imageDescs:b,endpointsData:Q,selectorsData:O,tablesData:G,extendedData:k},e}var ic,Ue,Po,bi,wf={env:{emscripten_notify_memory_growth:n=>{Po=new Uint8Array(Ue.exports.memory.buffer),bi=new DataView(Po.buffer)}}},$I=class{init(){return ic||(typeof fetch<"u"?ic=fetch(`data:application/wasm;base64,${jI}`).then(n=>n.arrayBuffer()).then(n=>WebAssembly.instantiate(n,wf)).then(this._init):ic=WebAssembly.instantiate(Buffer.from(jI,"base64"),wf).then(this._init),ic)}_init(n){Ue=n.instance,wf.env.emscripten_notify_memory_growth(0)}decode(n,t=0){if(!Ue)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=n.byteLength,i=Ue.exports.malloc(e);if(Po.set(n,i),t===0&&(t=Number(Ue.exports.ZSTD_findDecompressedSize(i,e))),t===-1){Ue.exports.free(i);let a=[];for(let h of this.decodeStreaming([n]))a.push(h);if(a.length===1)return a[0];let l=a.reduce((h,u)=>h+u.byteLength,0),A=new Uint8Array(l),c=0;for(let h of a)A.set(h,c),c+=h.byteLength;return A}let s=Ue.exports.malloc(t),r=Ue.exports.ZSTD_decompress(s,t,i,e),o=Po.slice(s,s+r);return Ue.exports.free(i),Ue.exports.free(s),o}*decodeStreaming(n){if(!Ue)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Ue.exports.ZSTD_DStreamInSize(),e=Ue.exports.malloc(t),i=Ue.exports.ZSTD_DStreamOutSize(),s=Ue.exports.malloc(i),r=Ue.exports.ZSTD_createDCtx(),o=4,a=4,l=Ue.exports.malloc(12),A=Ue.exports.malloc(12),c=0;for(let h of n){let u=Ue.exports.malloc(h.byteLength);for(Po.set(h,u),bi.setInt32(l,u,!0),bi.setInt32(l+o,h.byteLength,!0),bi.setInt32(l+o+a,0,!0);bi.getUint32(l+o+a,!0)<bi.getUint32(l+o,!0);){bi.setInt32(A,s,!0),bi.setInt32(A+o,i,!0),bi.setInt32(A+o+a,0,!0),c=Ue.exports.ZSTD_decompressStream(r,A,l);let d=bi.getUint32(A+o+a,!0);yield Po.slice(s,s+d)}Ue.exports.free(u)}if(Ue.exports.ZSTD_freeDCtx(r),Ue.exports.free(e),Ue.exports.free(s),Ue.exports.free(l),Ue.exports.free(A),c!==0)throw new Error("Incomplete stream, more data expected.")}},jI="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var t1="display-p3",e1="display-p3-linear";var _D={...ge.spaces[me],outputColorSpaceConfig:{drawingBufferColorSpace:me,toneMappingMode:"extended"}};var ZB=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),jB=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),bf=new WeakMap,Tf=0,Rf,$i=class n extends Ki{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new PA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Ws(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Ws(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,s;this.transcoderPath===""?(i=t.loadAsync(jB),s=e.loadAsync(ZB)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,s]).then(([r,o])=>{let a=n.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(n.EngineFormat),"let _EngineType = "+JSON.stringify(n.EngineType),"let _TranscoderFormat = "+JSON.stringify(n.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(n.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),A})}),Tf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Tf++}return this.transcoderPending}load(t,e,i,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ws(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},i,s)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(bf.has(t))return bf.get(t).promise.then(e).catch(i);this._createTexture(t).then(s=>e?e(s):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:s,data:{faces:r,width:o,height:a,format:l,type:A,dfdFlags:c}}=t;if(i==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new $r(r,l,A);else{let u=r[0].mipmaps;h=e.layerCount>1?new ma(u,o,a,e.layerCount,l,A):new us(u,o,a,l,A)}return h.minFilter=r[0].mipmaps.length===1?he:Ne,h.magFilter=he,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=K1(e),h.premultiplyAlpha=!!(c&1),h}async _createTexture(t,e={}){let i=ZI(new Uint8Array(t)),s=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return eS(i);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(l=>this._createTextureFrom(l.data,i));return bf.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Tf--}};$i.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};$i.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};$i.EngineFormat={RGBAFormat:en,RGBA_ASTC_4x4_Format:Xi,RGB_BPTC_UNSIGNED_Format:po,RGBA_BPTC_Format:Cs,RGBA_ETC2_EAC_Format:sr,RGBA_PVRTC_4BPPV1_Format:Is,RGBA_S3TC_DXT5_Format:Ji,RGB_ETC1_Format:Ao,RGB_ETC2_Format:ir,RGB_PVRTC_4BPPV1_Format:lo,RGBA_S3TC_DXT1_Format:qi};$i.EngineType={UnsignedByteType:te,HalfFloatType:tn,FloatType:Je};$i.BasisWorker=function(){let n,t,e,i=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let m=p.data;switch(m.type){case"init":n=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:f,buffers:g,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}=l(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:f,width:x,height:y,hasAlpha:C,format:_,type:E,dfdFlags:I}},g)}catch(f){console.error(f),self.postMessage({type:"error",id:m.id,error:f.message})}});break}});function a(p){t=new Promise(m=>{e={wasmBinary:p,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(p){let m=new e.KTX2File(new Uint8Array(p));function f(){m.close(),m.delete()}if(!m.isValid())throw f(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let x=m.getWidth(),y=m.getHeight(),C=m.getLayers()||1,_=m.getLevels(),E=m.getFaces(),I=m.getHasAlpha(),M=m.getDFDFlags(),{transcoderFormat:B,engineFormat:v,engineType:S}=h(g,x,y,I);if(!x||!y||!_)throw f(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw f(),new Error("THREE.KTX2Loader: .startTranscoding failed");let b=[],w=[];for(let D=0;D<E;D++){let L=[];for(let F=0;F<_;F++){let Q=[],O,G;for(let q=0;q<C;q++){let j=m.getImageLevelInfo(F,q,D);D===0&&F===0&&q===0&&(j.origWidth%4!==0||j.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(O=j.origWidth,G=j.origHeight):(O=j.width,G=j.height);let at=new Uint8Array(m.getImageTranscodedSizeInBytes(F,q,0,B)),K=m.transcodeImage(at,F,q,D,B,0,-1,-1);if(S===s.HalfFloatType&&(at=new Uint16Array(at.buffer,at.byteOffset,at.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!K)throw f(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(at)}let k=d(Q);L.push({data:k,width:O,height:G}),w.push(k.buffer)}b.push({mipmaps:L,width:x,height:y,format:v,type:S})}return f(),{faces:b,buffers:w,width:x,height:y,hasAlpha:I,dfdFlags:M,format:v,type:S}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:A.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,m)=>p.priorityETC1S-m.priorityETC1S),[o.UASTC]:A.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,m)=>p.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:A.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,m)=>p.priorityHDR-m.priorityHDR)};function h(p,m,f,g){let x=c[p];for(let y=0;y<x.length;y++){let C=x[y];if(C.if&&!n[C.if]||!C.basisFormat.includes(p)||g&&C.transcoderFormat.length<2||C.needsPowerOfTwo&&!(u(m)&&u(f)))continue;let _=C.transcoderFormat[g?1:0],E=C.engineFormat[g?1:0],I=C.engineType[0];return{transcoderFormat:_,engineFormat:E,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(p){return p<=2?!0:(p&p-1)===0&&p!==0}function d(p){if(p.length===1)return p[0];let m=0;for(let x=0;x<p.length;x++){let y=p[x];m+=y.byteLength}let f=new Uint8Array(m),g=0;for(let x=0;x<p.length;x++){let y=p[x];f.set(y,g),g+=y.byteLength}return f}};var $B=new Set([en,er,ln,Ve]),tS=new Set([91]),Df={109:en,103:ln,100:Ve,97:en,83:ln,76:Ve,91:en,43:en,37:en,22:ln,16:ln,15:Ve,9:Ve,123:er,122:er,152:sr,148:ir,153:ho,154:uo,155:rr,156:fo,1000066e3:Xi,158:Xi,157:Xi,1000066004:xs,166:xs,165:xs,134:qi,133:qi,132:ms,131:ms,138:Ji,137:Ji,140:mo,139:go,142:Io,141:or,146:Cs,145:Cs,1000054005:Is,1000054001:Is,1000054004:nr,1000054e3:nr},Ir={109:Je,103:Je,100:Je,97:tn,83:tn,76:tn,91:Wi,43:te,37:te,22:te,16:te,15:te,9:te,123:ao,122:co,152:te,148:te,153:te,154:te,155:te,156:te,1000066e3:tn,158:te,157:te,1000066004:tn,166:te,165:te,134:te,133:te,132:te,131:te,138:te,137:te,140:te,139:te,142:te,141:te,146:te,145:te,1000054005:te,1000054001:te,1000054004:te,1000054e3:te};async function eS(n){let{vkFormat:t}=n;if(Df[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);Ir[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;n.supercompressionScheme===2&&(Rf||(Rf=new Promise((o,a)=>{let l=new $I;l.init().then(()=>o(l),a)})),e=await Rf);let i=[];for(let o=0;o<n.levels.length;o++){let a=Math.max(1,n.pixelWidth>>o),l=Math.max(1,n.pixelHeight>>o),A=n.pixelDepth?Math.max(1,n.pixelDepth>>o):0,c=n.levels[o],h;if(n.supercompressionScheme===0)h=c.levelData;else if(n.supercompressionScheme===2)h=e.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;Ir[t]===Je?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Ir[t]===tn||Ir[t]===Wi?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ir[t]===ao||Ir[t]===co?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,i.push({data:u,width:a,height:l,depth:A})}let s=n.levelCount===0||i.length>1,r;if($B.has(Df[t]))r=n.pixelDepth===0?new Qe(i[0].data,n.pixelWidth,n.pixelHeight):new Wr(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth),r.mipmaps=i,r.minFilter=s?oo:Te,r.magFilter=Te,r.generateMipmaps=n.levelCount===0,r.normalized=tS.has(t);else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(n.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let A of i){let c=A.data.length/6;l.push({data:A.data.subarray(a*c,(a+1)*c),width:A.width,height:A.height})}o.push({mipmaps:l,width:n.pixelWidth,height:n.pixelHeight})}r=new $r(o)}else r=new us(i,n.pixelWidth,n.pixelHeight);r.minFilter=s?Ne:he,r.magFilter=he}return r.type=Ir[t],r.format=Df[t],r.colorSpace=K1(n),r.needsUpdate=!0,r}function K1(n){let t=n.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?me:ks:t.colorPrimaries===10?t.transferFunction===2?t1:e1:t.colorPrimaries===0?Hn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Hn)}import{bib as nS}from"./teams.js";var sc=16,Lf=11,Oo=128,rc=88;function iS(){let n=document.createElement("canvas");n.width=Oo,n.height=rc;let t=n.getContext("2d");t.fillStyle="#faf8ee",t.fillRect(0,0,Oo,rc),t.fillStyle="#cd301b",t.fillRect(0,0,Oo,13),t.textAlign="center",t.fillStyle="white",t.font="900 10px Arial",t.fillText("PYR\xC9N\xC9ES",64,11);for(let i of[7,121])for(let s of[6,81])t.fillStyle="#333746",t.beginPath(),t.arc(i,s,3,0,2*Math.PI),t.fill(),t.fillStyle="#ffffff",t.fillRect(i-1.5,s-1.5,3,1.5);let e=t.createLinearGradient(0,0,65,32);return e.addColorStop(0,"#20202938"),e.addColorStop(.39,"#00000000"),e.addColorStop(.47,"#21243a22"),e.addColorStop(.6,"#00000000"),t.fillStyle=e,t.fillRect(0,0,Oo,rc),n}function sS(){let n=document.createElement("canvas");n.width=sc*Oo,n.height=Lf*rc;let t=n.getContext("2d");t.fillStyle=t.createPattern(iS(),"repeat"),t.fillRect(0,0,n.width,n.height),t.fillStyle="#101421",t.textAlign="center",t.font="900 72px Arial";for(let e=0;e<sc*Lf;e++){let i=e%sc*Oo,s=Math.floor(e/sc)*rc;t.fillText(String(nS(e)),i+64,s+78,114)}return n}function Y1(n,t,e,i,s){let r=[-1,1].map(o=>{let a=new fn(1,1,e?5:8,e?3:6),l=a.attributes.position;for(let A=0;A<l.count;A++){let c=.101+l.getY(A)*.095+o*l.getX(A)*.008,h=o*.475+l.getX(A)*.81,u=i.findIndex(([y])=>y>=c),d=i[u-1],p=i[u],m=(c-d[0])/(p[0]-d[0]),f=d[1]+m*(p[1]-d[1]),g=d[2]+m*(p[2]-d[2]),x=.0045*Math.cos(l.getX(A)*Math.PI)*(.6+.4*Math.sin(12*l.getX(A)+5*l.getY(A)));l.setXYZ(A,(f+.006+x)*Math.sin(h),c,(g+.007+x)*Math.cos(h)+.027*Math.sin(c*6))}return a.computeVertexNormals(),a});n.number=bs(r),t.number=s(n.number,new we,sS(),sc,Lf)}import{teams as Ts}from"./teams.js";var Ut={};function oc(n,t,e,i=0,s=1){let r=new fn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,i+(s-i)*o.getX(a));n[t]=r,Ut[t]=e}function ac(n,t,e,i,s){return n.setAttribute("tile",new In(new Float32Array(160),1)),t.map=new un(e),t.map.colorSpace=me,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+i+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${i}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function W1(n,t){let{uv:e,position:i}=n.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(i.getY(r)+.76)/1.26);let s=ac(n.sleeve,new we,pg(Ts),4,6);t&&(s.map.anisotropy=1),Ut.sleeve=s}function rS(n,t){let e=dg(),i=Ig(e),s=t?24:40,r=[],o=[],a=[],l=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];l.forEach(([u,d,p],m)=>{for(let f=0;f<=s;f++){let g=(f/s-.5)*Math.PI*2,x=r.length/3,y=Math.max(0,Math.cos(g)),C=Math.abs(g)<1.32?Math.cos(g*Math.PI/.88)**2:0,_=m===5?1:m===4?.36:0,E=C*(m===5||m===6?.006:m===4?.002:0),I=C*(.007*_+.0025*Math.max(0,1-Math.abs(u-.098)/.065)),M=.002*Math.cos(g*7.14)*Math.max(0,1-u/.18),B=-.012*Math.exp(-g*g*7)*Math.exp(-((u-.39)**2)*90),v=.004*Math.sin(53*u+Math.abs(g)*5)*Math.sin(u*6);r.push(Math.sin(g)*(d+I),u-E,(p+I)*Math.cos(g)+.027*Math.sin(u*6)+y*(M+B+v)),a.push(f/s,u/.52),m&&f&&o.push(x-s-2,x-s-1,x-1,x-1,x-s-1,x)}}),n.jersey=new Lt,n.jersey.userData.segments=s,n.jersey.setAttribute("position",new It(r,3)),n.jersey.setAttribute("uv",new It(a,2)),n.jersey.setIndex(o),n.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let c=A.getContext("2d"),h=u=>"#"+u.toString(16).padStart(6,"0");Ts.forEach(([u,d,p],m)=>{c.save(),c.translate(m%4*512,Math.floor(m/4)*256),c.beginPath(),c.rect(0,0,512,256),c.clip(),c.fillStyle=h(d),c.fillRect(0,0,512,256),c.fillStyle=h(p),c.fillRect(0,0,512,11),c.save();for(let y of[-1,1])c.save(),c.translate(256,0),c.scale(y,1),c.beginPath(),c.moveTo(107,256),c.bezierCurveTo(81,173,155,95,37,0),c.lineTo(169,0),c.lineTo(214,256),c.closePath(),c.fill(),c.lineWidth=2,c.strokeStyle="rgba(250,252,255,.65)",c.stroke(),c.restore();if(m%4===1)for(let y=0;y<5;y++)c.beginPath(),c.moveTo(123+y*17,0),c.lineTo(218+y*9,74),c.lineTo(132+y*17,0),c.fill();else if(m%4===2)c.fillRect(0,24,512,26),c.fillRect(0,54,512,5);else if(m%4===3){c.globalAlpha=.17;for(let y=14;y<236;y+=17)for(let C=151;C<386;C+=15)c.beginPath(),c.arc(C+Math.sin(y)*5,y,2+y*.008,0,2*Math.PI),c.fill()}c.restore(),c.fillRect(0,236,512,20),c.save(),m%4===1&&c.transform(1,-.17,0,1,0,46),m%4===2&&c.transform(1,.12,0,1,0,-30),c.fillRect(0,148,512,9+m%3*6),c.fillRect(0,141,512,3),m%4===3&&(c.fillRect(0,8,512,51),c.fillRect(0,60,512,2)),c.restore();let f=c.createLinearGradient(161,0,351,0);f.addColorStop(0,"rgba(0,0,18,.28)"),f.addColorStop(.5,"rgba(3,3,3,0)"),f.addColorStop(1,"rgba(0,0,18,.28)"),c.fillStyle=f,c.fillRect(0,0,512,256);let g=y=>(y>>16)*.3+(y>>8&255)*.59+(y&255)*.11>143?"#111423":"#fffdf7";c.fillStyle=g(d),c.textAlign="center",c.font="italic 900 38px Arial",c.save(),c.translate(256,112),c.scale(153/c.measureText(u).width,1),c.fillText(u,0,0),c.restore(),c.font="bold 10px Arial",c.fillText("R A C I N G",256,125);for(let y of[6,506])c.save(),c.translate(y,0),c.font="italic 900 29px Arial",c.fillText(u,0,107,124),c.font="bold 10px Arial",c.fillText("C Y C L I S M E",0,121,80),c.fillRect(-58,70,25,4),c.fillRect(33,70,25,4),c.fillStyle="rgba(9,15,30,.43)",c.fillRect(-1.5,11,3,226),c.fillStyle="rgba(255,255,255,.36)",c.fillRect(1.5,11,1.5,226),c.fillRect(-3,22,6,11),c.restore();xg(c,m,c.fillStyle,h(p),g(p));let x=c.createLinearGradient(0,163,0,241);x.addColorStop(0,"#050d2600"),x.addColorStop(.07,"#05102666"),x.addColorStop(.13,"#ffffff24"),x.addColorStop(1,"#080c292e"),c.fillStyle=x,c.fillRect(147,163,218,78),c.fillStyle="rgba(0,0,0,.16)",c.fillRect(150,168,212,3);for(let y of[221,291])c.fillRect(y,168,2,70);c.fillStyle="rgba(255,255,255,.2)",c.fillRect(150,171,212,2),c.drawImage(i,0,0),c.restore()}),Ut.jersey=ac(n.jersey,new to({roughness:.8,side:re}),A,4,6),t||(Ut.jersey.normalMap=e,Ut.jersey.normalScale.set(.85,.85)),Y1(n,Ut,t,l,ac)}async function q1(n,t,e,i){let s=new $i().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(n);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(x){return console.warn(x),new qs().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),qg()]);rS(t,i),oS(t),aS(t);let[a,l,A,c,h,u,d,p]=await o;s.dispose();for(let g of[a,l,A,c,h,u,d,p])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=me,g.anisotropy=4);u.wrapS=u.wrapT=ze,e.map=u,Ut.meadow=Zm(d,i);let m=new je({map:a,alphaTest:.33,side:re,vertexColors:!0});if(l){l.anisotropy=i?1:4;let g=ug(l,i);for(let x=0;x<4;x++)t["crown"+x]=hg(x,i),Ut["crown"+x]=g}let f=Y0;for(let g=0;g<4;g++)oc(t,"leaf"+g,m,f[g]+.009,f[g+1]-.009),t["leaf"+g].setAttribute("color",new It([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));oc(t,"fans",new je({map:A,alphaTest:.35,side:re})),Ut.supporters=Ut.fans.clone(),Ut.supporters.map=c,Ut.railfans=p&&Ut.fans.clone(),p&&(Ut.railfans.map=p),Ut.wall=new we({map:h,side:re,vertexColors:!0}),Ut.slate=Qm(),Ut.paving=Um(u)}function oS(n){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let i=new un(t);i.colorSpace=me,i.anisotropy=4,oc(n,"banner",new we({map:i}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,l,A])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=l,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let c=r.createLinearGradient(0,0,0,256);for(let[h,u]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])c.addColorStop(h,"rgba(10,13,27,"+u+")");r.fillStyle=c,r.fillRect(0,0,1024,256);for(let h of[17,256,512,768,1007])for(let u of[18,238]){r.save(),r.translate(h,u),r.scale(1,u===18?1:-1);for(let d of[-1,1]){let p=d*68,m=r.createLinearGradient(0,0,p,78);m.addColorStop(0,"#11152945"),m.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(p*.15,39,p,78),r.quadraticCurveTo(p*.32,33,0,0),r.fillStyle=m,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[d,p]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,d,0,2*Math.PI),r.fillStyle=p,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new un(s);o.colorSpace=me,o.anisotropy=4,Ut.sponsor=new we({map:o,side:re,vertexColors:!0}),Ut.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function aS(n){for(let[t,e,i]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,l=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,l),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,l*.66,a,l*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(i,a/2,l-14);let c=new un(r);c.colorSpace=me,c.anisotropy=4,oc(n,t,new je({map:c}))}}function J1(n,t,e,i,s){let r="borne"+t;if(n[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(i)+" m",96,242);let l=new un(o);return l.colorSpace=me,l.anisotropy=4,oc(n,r,new je({map:l})),r}import{at as cc,roadXZ as X1,courseMetres as gS,finishStage as mS,roundabout as Z1,roadSlope as ox,rollBend as IS,direction as ns,angle as zA,clamp as Ri,places as j1,verge as ci,section as Nf,shoulder as uc}from"./race.js";var Rn=U,Vo=Math.PI,Tn=1382439,Le=16119278,xS=16764672,$1=Ts.map(n=>n[1]),zt=new hn,ts=new Rn,ko=new Rn,es=new xe,Uf=new xe,ax=new cn,tx=new se,Ho=new se,lc=new Mt,CS=new Rn(0,1,0),Ce=new Rn,ex=new Float64Array(4);function HA(n,t=0,e=0,i=0){if(n>65e3)return wu(zt,n-65e3,t,e,i);Ka(ex,0,n,t),Ya(zt,ex,0,n,i,ox(n),e),zt.updateMatrix()}function kf(n){return HA(n),zt.matrix}var Ke={box:new vn,shadow:new fn(2,2).rotateX(-Vo/2)},GA=new we,yS=Bg(),_S={bunchFrame:1,number:1,bar:7,ball:6,distantBall:5,shadow:5,bidon:4},VA=class extends Gn{constructor(t){super(),this.riders=t==="riders",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){if(!this.riders){Mu(t,t.count),t.computeBoundingSphere(),(t.material===Ut.stone||t.material===Ut.crown0)&&(t.selectRocks=ju(t)),t.frustumCulled=!0;continue}on(t.instanceMatrix,0,t.count)}}prepareRiderMaterial(t){this.lighting?.attach(t),bt||wg(t)}transform(){return tx.compose(ts,es,ko),Ho.multiplyMatrices(zt.matrix,tx)}addPart(t,e,i=this.transform()){let s=this.parts[t];if(s)!this.riders&&s.count===s.instanceMatrix.count&&Mu(s,s.count*2);else{let A=this.riders?Qo*(_S[t]??2):16;s=this.parts[t]=new Hi(Ke[t],Ut[t]||(t==="shadow"?yS:GA),A),this.riders&&t!=="shadow"&&(s.material===GA&&(s.material=this.riderPaint??=GA.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number";let c=s.geometry.userData.shadowIndices;!bt&&this.riders&&s.castShadow?Xu(s):c&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,c),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,i);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&G0(r,s.count,this.helmetTrim),o&&Tu(o,s.count,this.riderId),a&&Tu(a,s.count,e);let l=a?Le:e;return this.riders?O0(s,s.count++,l):s.setColorAt(s.count++,lc.set(l)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),i}wheels(t,e,i){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/Gf);Uf.set(Math.sin(r),0,0,Math.cos(r)),ko.setScalar(1),ts.set(0,Gf,-.51),Ti.orient(es.copy(Uf)),this.spokes.add(this.addPart(s,i),t.v,e),ts.z=.51,es.copy(Uf),this.spokes.add(this.addPart(s,i),t.v,e)}shape(t,e,i,s,r,o,a,l,A=0,c=0,h=0,u=0){if(ko.set(o,a,l),t==="carbonFork"||t==="raceFork")ts.copy(Ti.offset),es.copy(Ti.rotation);else{ts.set(i,s,r);let d=t==="leftGlove"||t==="rightGlove";if(A===0&&c===0&&h===0&&!d)return ts.applyMatrix4(zt.matrix),Ho.copy(zt.matrix).scale(ko).setPosition(ts),this.addPart(t,e,Ho);let p=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";es.setFromEuler(ax.set(A,c,h,p)),d&&Ti.orient(es,u)}return this.addPart(t,e)}rod(t,e,i,s,r="bar"){Ce.subVectors(i,e);let o=Ce.length();ts.lerpVectors(e,i,.5),ko.set(s,o,s),Ce.divideScalar(o||1),r==="sleeve"?gg(es,Ce):es.setFromUnitVectors(CS,Ce),this.addPart(r,t)}},Go={point:new Rn,orientation:new xe},nx=new xe;function ES(n,{mission:t,helper:e}){if(!t?.elapsed||!e||n.p.feed)return null;let{p:i}=n;return HA((e.s+i.s)*.5,(e.x+i.x)*.5),Go.point.set(0,1.294,.018).applyMatrix4(zt.matrix),Go.orientation.copy(zt.quaternion),Go.helper=e,Go.side=t.side,Go.u=t.elapsed/t.duration,Go}var Ti=a0(),MS=bA(),vS=bA(),ix=new Rn(0,.32,.03),OA=new Rn,Pf=new Rn,BS=new Rn,SS=new Rn,wS=new Rn,bS=new Rn;function TS(n,t,e,i,s,r,o,a,l,A,c){let h=c&&t===e.p;n.riderId=t.id;let u=t.finishStation??t.s,d=t.phase,p=$1[t.team%$1.length],m=[12813145,15838849,9721139,14259559][t.id%4],f=Ts[t.team][t.id%2?1:2],g=t===e.p?l.curve:t.coastBend??IS(u,t.x,t.v,t.id),x=t===e.p?l.heading:t.coastHeading??vu(t),y=t===r?.helper,C=r&&(y||!t.id)?r.side*(y?-1:1):0,_=C?Math.sin(Math.PI*r.u):0,E=lI(t),I=E?.reach||0,M=t.id?.925+t.id*37%15*.01:1,B=t.id?.955+t.id*11%10*.01:1,v=C&&!y&&e.bottles<2?pI(r.u):0,S=(t.posture??(t.tuck?1:0))*(1-I)*(1-v)+pf(e.bottles)*v+(E?.lean??0),b=t===e.p?l.lean:Ri(Math.atan(g*t.v*t.v/9.81),-.48,.48),w=t.id?C||E?0:cI(t,e.time,b,S):Ac*(1-I)*(1-_)*(1-.55*S),D=t.id*4;Ya(zt,A,D,u,x);let L=t===e.p?n.surface:null;kg(zt,u,n.roadSections,L),L&&(n.impact=L.update(e,ur.value?.image.data));let F=fS(t,S,Math.max(I,v,_),B,e.time,w,b,L&&Ss.value?L.front.pulse:0,h,L&&Ss.value?L.rear.pulse:0),{sway:Q,lift:O,shift:G,pitch:k,roll:q,twist:j,torso:at,headX:K}=F,z=F.sy+.036,J=F.sz,Z=b+F.rock+(t.bank||0)+(t.windLean||0),Y=Math.sin(Z),$=Math.abs(u-kA)>(bt?5:23);zt.updateMatrix();let Ct=t.id===n.closeBike,ct=n.mirror&&Math.abs(t.s-e.p.s)<15,Bt=!$||a||ct,St=Bt?Math.cos(Z):1;Bt&&Ti.turn(o0(t,g),Y,St);let Dt=(F.sx+Q)*.5-1.08*Y;if(n.shape("shadow",Le,Dt,.03,(J+F.z)*.5,.49,1,1.1),!$){n.shape("shadow",Le,-.34*Y,.016,0,.17,1,.89);let Ft=!t.id||Ct?cS:lS,ut=Ti.contact(Y,St,Ft);e.weather&&n.spray.add(t,zt.matrix,ut),n.addPart("shadow",Le,Gu(Ho,zt.matrix,ut.x,ut.z,ut.yaw,-.51,L?.front)),n.addPart("shadow",Le,Gu(Ho,zt.matrix,ut.rearX,ut.rearZ,0,.51,L?.rear));let ae=zt.matrix.elements;zt.position.x+=ae[4]*ut.lift,zt.position.y+=ae[5]*ut.lift,zt.position.z+=ae[6]*ut.lift,zt.rotation.set(zt.rotation.x+ut.pitch,zt.rotation.y,Z)}if(F.free>0&&!$){let Ft=.098*F.free*F.free;n.shape("shadow",Le,.25*F.support,.036,-.14+Math.min(F.travel,.21),Ft,1,1.55*Ft)}$&&(e.weather&&n.spray.add(t,zt.matrix),zt.rotation.z=Z),zt.updateMatrix();let{shape:vt,rod:Qt,ball:Yt}=n;t.id||f0(t,e.gels,vt,F),ct&&(n.mirror.select(zt.rotation.z,p,m,Math.abs(t.s-e.p.s),a),a=n.mirror),a&&a.bike(zt.matrix,Ti,F),$||vt(!t.id||Ct?"carbonFork":"raceFork",t.id?f:16763909,0,0,0,1,1,1),$?n.addPart("bunchFrame",f,zt.matrix):!t.id||Ct?(Ct?(Ke.rivalFrame.userData.setGear(t.gear),n.addPart("rivalFrame",f,zt.matrix)):(Ke.carbonFrame.userData.setGear(t.gear),n.addPart("carbonFrame",Le,zt.matrix),Ut.driveChain.map.offset.x=t.links==null?OI(d):t.links/2,n.addPart("driveChain",Le,zt.matrix),n.parts.driveChain.geometry=Ke.driveChain.userData.select(t.gear)),vt("cassette",Le,0,Gf,.51,1,1,1,-(t.cassetteAngle??d*LI)),vt("crankset",Le,0,.32,.03,1,1,1,Vo-d),n.wheels(t,!0,Ct?f:16763909)):(n.addPart("frameset",f,zt.matrix),n.wheels(t,!1,Le)),$?vt("distantBall",Tn,Q,1.024+O,.158-G,.176,.125,.14):vt("bibPanel",t.team,Q,1.034+O,.158-G,1,1,1,F.hipPitch,F.hipYaw,F.hipRoll);let Ht=vt($||bt&&!o?"bunchJersey":"jersey",t.team,Q,1.063+O,.166-G,M,at,1,k,j,q);Math.abs(u-kA)<15&&n.addPart("number",t.id,Ht);for(let Ft of[-1,1]){let ut=xI(d,Ft,O,G,Q,F.kneeOpen,F,Ft<0?MS:vS),{hip:ae,knee:Nt,ankle:qt,pedal:N,shoe:T,pitch:H}=ut;a&&(a.limb(ae,Nt,.081),a.limb(Nt,qt,.053,!0),a.limb(qt,T,.052),a.limb(ix,N,.019)),o?i.add(zt.matrix,ut,Ft,m,p):(Qt(m,ae,Nt,1,"bunchThigh"),Qt(m,Nt,qt,1,"bunchCalf"),$||Qt(p,OA.lerpVectors(ae,Nt,.59),Pf.lerpVectors(ae,Nt,.65),1,"cuff")),$?vt("distantBall",Le,T.x,T.y+.025,T.z+.021,.052,.049,.137,H):vt(t.id?"packShoe":"shoe",Le,T.x,T.y,T.z,1,1,1,H),T!==N&&!$&&vt("box",Tn,N.x,N.y,N.z,.067,.016,.083),t.id&&!Ct&&!$&&Qt(Tn,ix,N,.017);let rt=Ft*.175*M,ot=BS.set(F.sx+F.rightX*rt,F.sy+F.rightY*rt,F.sz+F.rightZ*rt),ft=SS,mt=t.tops||0,tt=dS(wS,Ft,mt?-mt:(t.posture??(t.tuck?1:0))*(1-I)*(1-_)),X=o&&!mt?Ri((.958-tt.y)/.117,0,1):0;if($||Ti.point(tt),Ft===1&&(!t.id||E)&&AI(tt,E,t.id?0:e.bottles,vt,t.id?z-.018:z,J,K,F.headRoll,F,t.id?-.11:-.09),Ft===1&&t.id&&!$&&!E?.drink&&vt("bidon",Le,0,.558,-.128,1,1,1,-.85),C===Ft){let P=bS.copy(r.point).applyMatrix4(Ho.copy(zt.matrix).invert());nx.copy(zt.quaternion).invert().multiply(r.orientation),dI(tt,P,r.u,Ft,y,e.bottles,vt,nx)}let lt=uS(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Ft,e.time);if(uI(ot,tt,Ft,ft,C===Ft?_:0,lt,Ft===1?I:0,F.footLoad),a&&(a.limb(ot,ft,.052),a.limb(ft,tt,.041,!0)),$){Qt(p,ot,ft,M,"bunchSleeve"),Qt(m,ft,tt,1,"bunchArm");continue}let yt=OA.lerpVectors(ot,ft,.74);if(Qt(t.team,ot,yt,M,"sleeve"),o?s.add(zt.matrix,ot,ft,tt,m,M):(Qt(m,ot,ft,.048),Yt(m,ft.x,ft.y,ft.z,.047,.047,.047),Qt(m,ft,tt,1,"arm")),o){let P=C===Ft?_:Ft===1?I:0,it=pS(Ft,mt)*(1-P),At=X*(1-P),gt=E?.drink?0:P,xt=-.32*At-.28*it,_t=Ft*(.2*gt+.24*it),Wt=Ft*(.18*At+1.14*gt),dt=Ft===1&&I?hI(tt,ft,I,xt,_t,Wt,E.drink):null;vt(Ft===1?"rightGlove":"leftGlove",m,tt.x,tt.y,tt.z,1,1,1,dt?.x??xt,dt?.y??_t,dt?.z??Wt,P)}else Yt(Tn,tt.x,tt.y,tt.z,.05,.047,.065);t.id&&!Ct&&bt&&Qt(Tn,Ti.point(OA.set(Ft*.208,.958,-.579)),Ti.point(Pf.set(Ft*.208,.82,-.51)),.019)}let _e=-.14*S+.42*F.rise+.15*(E?.sip||0),le=z+.081,Ie=J-.122,Zt=t.team%5===2?Le:t.team%5===4?f:p;if(n.helmetTrim=Zt===Ts[t.team][2]?p:Ts[t.team][2],$){vt("distantBall",m,K,le-.05,Ie+.031,.094,.122,.121,-.53),e.rear&&vt("distantBall",1717326,K,le-.023,Ie-.063,.098,.034,.061,-.14),vt("helmet",Zt,K,le-.018,Ie,1,1,1,-.11+_e,0,F.headRoll);return}let de=F.turnYaw;if(!h){let Ft=Ri(zA(ns(u+8)-A[D+3])*.62,-.39,.39),ut=t.id?.027*Math.sin(d*.47+t.id):hc*1.8;de=(Ft*(1-Math.abs(w))+ut)*(1-I)}de+=(1.3*w-.52*C*_)*(1-I),Qt(m,OA.set(F.sx,z-.064,J+.02),Pf.set(K,le-.03,Ie+.046),.067);let V=o?"shell":"helmet",Me=t.id?o||E||e.rear&&Math.abs(u-kA)<10?"packHead":null:"head";Me||(Yt(m,K,le-.035,Ie,.092,.103,.106,-.35),e.rear&&Yt(1717326,K,le-.023,Ie-.063,.098,.034,.061,-.14));let oe=vt(Me??V,Me?t.id?m:Le:Zt,K,le-(t.id?.018:0),Ie,1,1,1,(t.id?-.11:-.09)+_e,de,F.headRoll);Me&&n.addPart(V,Zt,oe)}var kA=0,Ac=0,bt=!1,hc=0,sx=async n=>{let t=await Mo(n,bt);return t.wrapS=t.wrapT=ze,t.colorSpace=me,t.anisotropy=bt?1:4,t},is,RS=Jf(mS.profiles),Sn=new Se({specular:3420206,shininess:11,color:11775917,side:re});Sn.onBeforeCompile=n=>{Z0(n,is.map),n.uniforms.pavementField=ur,n.fragmentShader=`uniform sampler2D pavementField;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",Jg),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",hA("map","vMapUv","diffuseColor.rgb"))};var Wn=new we({vertexColors:!0,color:12241025,side:re}),li=new we({vertexColors:!0,side:re});function Hf(n,t,e,i,s){let r=new Lt;for(let[a,l,A]of[["position",n,3],["uv",e,2],["color",s,3]])l&&r.setAttribute(a,new It(l,A));r.setIndex(t),r.computeVertexNormals();let o=new Xt(r,i);return o.receiveShadow=i===Sn||i===Wn||i===li,o}var zo,Cr,cx,Of,zf;function rx(n=[],t,e,i=[]){let s=[],r=[],o=[],a=[];for(let l=0;l<n.length;l+=bt?6:3){let A=t+n[l],c=e+n[l+1],h=((A*73856093^c*19349663)>>>0)%997/997,u=Cr(A,c)-2.6,d=n[l+2],p=Math.floor(h*(d===0?4:2))+(d===2?2:0),m=h*73.63%1,f=11+m*10,g=f*((p<2?.235:.31)+.1*(h*149.73%1)),x=Ke["leaf"+p].attributes.uv;for(let y of[h*3,h*3+1.571]){let C=g*Math.cos(y),_=g*Math.sin(y),E=s.length/3;for(let I=0;I<4;I++){let M=I%2?1:-1;s.push(A+C*M,u+(I<2?f:0),c+_*M),o.push(x.getX(m<.5?I^1:I),x.getY(I));let B=(I<2?.84:.23)*(.73+h*.27);a.push(.85*B,B,.88*B)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let l of i){let A=Ke["leaf"+l.kind].attributes.uv;for(let c of[l.turn,l.turn+Math.PI/2]){let h=Math.cos(c)*l.width*.5,u=-Math.sin(c)*l.width*.5,d=s.length/3;for(let p=0;p<4;p++){let m=p%2?1:-1;s.push(l.x+h*m,l.y+(p<2?l.height:0),l.z+u*m),o.push(A.getX(l.flip<0?p^1:p),A.getY(p));let f=l.light*(p<2?1:.27);a.push(.98*f,1.06*f,.84*f)}r.push(d,d+2,d+1,d+1,d+2,d+3)}}return Hf(s,r,o,Ut.grove,a)}async function DS(n,t,e){let[i,s,r]=await Promise.all([fetch("groves.bin").then(_=>_.arrayBuffer()),CA("near"),g0()]),o=new DataView(i),a=new Map;for(let _=0;_<o.byteLength;){let E=o.getUint16(_+4,!0);E&&a.set(o.getUint16(_,!0)*1e3+o.getUint16(_+2,!0),new Uint8Array(o.buffer,_+6,E*3)),_+=6+E*3}let l=new Uint16Array(s),A=new Map,c=new Map;Cr=q0(l,A);let h=p0(r,Cr);zo=Im(l,A,bt);let u=(await t)?.ground,d=bt?2:1,p=48/d+1,m=Om(p,bt?4:2),f=(p-1)**2*6,g=gu(p,m.array),x,y,C;return function(E,I){let M=Math.floor(E/192),B=Math.floor(I/192);if(!(x===M&&y===B)){x=M,y=B,C??=m0(h,a,v=>{let S=rx([],0,0,v);return S.geometry.index.setUsage(We),n.add(S),S}),C(M,B);for(let[v,S]of c)if(Math.abs(Math.floor(v/1e3)-M)>2||Math.abs(v%1e3-B)>2){c.delete(v),n.remove(S),S.geometry.dispose();for(let b of S.children)b.geometry.dispose()}for(let v=M-2;v<=M+2;v++)for(let S=B-2;S<=B+2;S++){let b=v*1e3+S,w=A.get(b);if(!w||c.has(b))continue;let D=new Float32Array(p*p*3),L=new Float32Array(p*p*2),F=new Uint8Array(p*p*3),Q=0;for(let j=0;j<49;j+=d)for(let at=0;at<49;at+=d){let K=v*192+at*4,z=S*192+j*4;D[Q*3]=K,D[Q*3+1]=l[w+j*49+at]/20,D[Q*3+2]=z;let J=(u?.[w+j*49+at]||0)/255;F[Q*3]=255-180*J,F[Q*3+1]=255-160*J,F[Q*3+2]=255-121*J,L[Q*2]=K/9,L[Q*2+1]=z/9,Q++}let O=new Lt;O.setAttribute("position",new Kt(D,3)),O.setAttribute("uv",new Kt(L,2)),O.setAttribute("color",new Kt(F,3,!0)),O.setIndex(new Kt(g.subarray(0,f),1)),O.computeVertexNormals(),tm(O.attributes.normal,v,S,p,Cr),O.setIndex(new Kt(g,1));let G=cr(O,O.index,0,f),k=cr(O,O.index,f,m.count),q=new Xt(O,cx??Wn);q.receiveShadow=!bt,q.onBeforeRender=(j,at,K)=>{Math.max(Math.abs(K.position.x-(v+.5)*192),Math.abs(K.position.z-(S+.5)*192))>(bt?212:272)?k(e):G(e)},q.renderOrder=-3,a.has(b)&&q.add(rx(a.get(b),v*192,S*192,h.get(b))),n.add(q),c.set(b,q)}}}}async function QS(n,t,e){let[i,s,r,o,a,l,A]=await Promise.all([Mo("france",bt),CA("relief"),CA("terrain"),km(),zm(),Gm(),bt?null:I0(),t]),c=new Qe(new Uint8Array(s),2048,1024,Ve);c.magFilter=he,c.minFilter=Ne,c.generateMipmaps=!0,c.needsUpdate=!0,i.colorSpace=me,i.anisotropy=bt?1:4;let h=Ym(i,bt),u=_m(i,bt);Object.assign(h.uniforms,u.uniforms),h.valley=u,h.uniforms.cloudMap={value:Hm()},h.uniforms.cloudTime=Kn,h.uniforms.woodMap={value:l},h.uniforms.pastureMap={value:a},h.uniforms.cragMap={value:o},h.uniforms.reliefMap={value:c};let d=bt?UA(i,h,null,li):null;bt&&(cx=UA(i,h,Wn,li),Ut.bank=UA(i,h,Wn,li),Ut.bank.side=re);let p=wA+SA+`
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
  `,m=ce.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of bt?[]:[li,Wn])I.onBeforeCompile=M=>{Object.assign(M.uniforms,h.uniforms,{mountainWeather:qe}),M.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),M.uniforms.outcrop={value:li.map},M.uniforms.aerial={value:i},M.vertexShader=`varying vec2 photoUv; varying float altitude;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),M.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+M.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",p+EA+fA+dA+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let f=new Int16Array(r);Zf(f,bt);let g=new je({vertexColors:!0,map:i,side:re});g.onBeforeCompile=I=>{Object.assign(I.uniforms,h.uniforms,{mountainWeather:qe}),I.vertexShader=Vu(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:li.map},I.fragmentShader=I.fragmentShader.replace("void main() {",p+"void main() {").replace("#include <fog_fragment>",`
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
 `)},bt||Ou(g);let{cols:x,step:y,elevation:C,tile:_}=r0(f,bt,cc),E=Vg(hS,y*28.06);for(let I=128;I<=896;I+=128)for(let M=384;M<=2176;M+=128){let{geometry:B,detailed:v}=_(M,I),S=new Xt(B,d??g),b=new Kt(Yg(C,x),1);if(v){let w=new Kt(Pm(C,x)(bt?28:12),1);Kg(B.index.array,w.array,x,M/y,I/y,E);let D=zg(C,x,w.array,b.array);B.setAttribute("ridgeDelta",new Kt(D,2)),A&&x0(B,A,M,I);let L=cr(B,B.index),F=cr(B,w),Q=cr(B,b),O=(M+64)*28.06,G=(I+64)*28.06;S.onBeforeRender=(k,q,j)=>{let at=Math.max(Math.abs(O-j.position.x),Math.abs(G-j.position.z));at<(bt?ku:Hu)?L(e):at<zu?F(e):Q(e)}}else{B.setIndex(b);let w=cr(B,b);S.onBeforeRender=()=>w(e)}S.renderOrder=2,n.add(S)}return h}function*FS(n,t,e,i){let s=Math.min(t+160,Es);if(!(!xr(t)&&!xr(s))){sg(n,t,s,e,i);for(let r of[0,1,2]){yield n;let o=r!==0,a=[],l=[],A=[],c=[],h=o?8:4,u=Ut[["sponsor","fans","supporters"][r]],d=o&&lg(r-1,u,u.userData.cheerDepth,e,i);for(let m of[-1,1])for(let f=t||-16;f<s;f+=h)for(let g=0;g<=(o&&!bt?1:0);g++){let x=f;if(x>=0&&!xr(x))continue;let y=Math.floor(x/h)+m*17+g*213,C=.5+.5*Math.sin(y*107.14),_=(2+f/8+g+(m>0?1:0))%2;if(o&&r!==1+_)continue;let E=zA(ns(x+h)-ns(x)),I=m*zA(ns(x+h+10)-ns(x-10))<-.38;if(g&&I||o&&(E*m<-.61||g&&(C<.37||Math.abs(E)>.32)))continue;let M=o?C>.5:m>0;if(o){d.add(x,m,g,M,I,y);continue}let B=-.05,v=1.08,S=new Mt(Le).multiplyScalar(.86+.14*C),b=(Math.floor(x/12)+3)%3;for(let w=0;w<=h;w++){let D=x+w;e(D);let L=a.length/3;Ce.set((i(D)-.24)*m,0,0).applyMatrix4(zt.matrix);for(let F of[0,1]){a.push(Ce.x,Ce.y+B+F*v,Ce.z);let Q=M?1-w/h:w/h;l.push(Q,(2-b+.007+.986*F)/3),c.push(S.r,S.g,S.b)}if(w){let F=L-2,Q=L,O=L+1,G=L-1;m>0?A.push(F,O,Q,F,G,O):A.push(F,Q,O,F,O,G)}}}if(!o&&!a.length)continue;u.vertexColors=!0;let p=o?d.finish():Hf(a,A,l,u,c);p&&(p.castShadow=!bt,p.receiveShadow=!o,n.add(p))}}}function*LS(n){let t=new VA("section"),e=n+814,i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=n*160,r=s<960?null:pm({at:cc,direction:ns,shoulder:uc,urban:Ls,edgeShift:Fi,homes:j1.homes,ground:Cr,shade:is.verge});yield*Fm(t,j1.homes[n],i,Cr,cc,Ut,bt,r,s),yield t;let{frame:o,edge:a}=T0(s,zt.matrix,kf,uc);Nm(t,s,o,a,Ls,Ut.paving,is.verge,r,Fi),Em(t,s,o,a,Ut,bt),yield t,yield*FS(t,s,o,a),yield t;let l=tI();for(let f of[-1,1]){let g=!1;for(let x=s;x<Math.min(s+160,65e3);x+=4){let y=Nf(x);if(xr(x)||ci[y+5]===1&&!(x>=460&&x<904&&f===-1)||ci[y+(f>0?3:1)]>=-17){g=!1;continue}for(let C=g?2:0;C<=4;C+=2)l.add(f,x+C,o(x+C),a(x+C),C!==0);g=!0}}l.finish(t);let A=Qg(s,bt),c=jm(s,bt,is.verge);for(let f=s;f<Math.min(s+160,65e3);f+=2){(f-s)%16===0&&(yield t),c.mark();let g=Nf(f);if(xr(f)||Z1(f))continue;let x=o(f),y=a(f),C=ci[g+5]===1&&(f<512||f>=816);for(let _ of[-1,1]){let E=g+(_>0?2:0),I=Fi.get(_*f);if(I&&!I.street||r?.width(f,_)>1.76||C&&ci[E]<2&&(Math.cos(f*.146+_)<-.08||(f+_*4)%26<6))continue;let M=!C&&f>910&&ci[E]<2;M&&(Ce.set(_*(y+6),0,0).applyMatrix4(x),M=s0(f,Ce.x,Ce.z)),!C&&f>910&&A.allow(f,_),c.add(x,f,_,y+(C?1.83:0),C?Math.max(2,ci[E]):ci[E],ci[E+1]*.01,M?zo:null,M&&x.elements[13]>1350?Ju:null)}}let h=xm(),u=[];for(let f of[0,-1,1]){yield t;let g=[],x=[],y=[],C=[],_=[],E=f?[]:null,I=f?[3.65,4.15,4.82,5.48,6.05,6.57]:jo,M=s||-32,B;for(let S=M;S<=Math.min(s+160,Es);S+=2){o(S);let b=a(S),w=f?0:gS(S),D=w/5;!f&&S===M&&(B=Wf(D));let L=f?0:Xf(RS,w),F=f&&.47+.53*Ri((S-770)/120,0,1),Q=f&&.065*Math.cos(S/41),O=f&&Z1(S),G=f&&Fi.get(f*S);for(let k=0;k<I.length;k++){let q=f?(b+(I[k]-3.7)*F)*f:b*Math.sign(I[k]),j=g.length/3,at=Math.max(0,Math.abs(q)-b-.36),K=f?-.035+at*(Q+.04*i())-at**2*.053:0;Ce.set(q,K,0).applyMatrix4(zt.matrix);let z=f?G:Fi.get(Math.sign(q)*S);if(z){let J=f?Math.max(0,1-at*.5):1;Ce.x+=J*z.x,Ce.z+=J*z.z}if(S>Es-8&&Q0(Ce,S,zo(Ce.x,Ce.z)??Ce.y),f&&k>=3){let J=zo(Ce.x,Ce.z)??Ce.y-1,Z=(k-2)/3,Y=Ri(J-.28-Ce.y,-1.25,.18);Ce.y+=Y*Z*Z,k===I.length-1&&h.add(Ce,S===M,J,zt.matrix.elements)}if(O&&Math.hypot(Ce.x-xA.x,Ce.z-xA.z)<20&&(Ce.y-=.36),g.push(Ce.x,Ce.y,Ce.z),!f)qf(x,C,q,b,D,S,L,B),z0(_,S,q);else{x.push(Ce.x/9,Ce.z/9);let J=is.verge(S,q);E.push(1-.52*J,1-.46*J,1-.33*J)}if(k&&S>M){let J=j-I.length;y.push(J-1,j-1,j,J-1,j,J)}}}if(yield t,f){let S=YA(g,I.length,M);u[f>0?1:0]=S,c.groundRoots(f,S,{pos:g,columns:I.length,begin:M,colors:E}),yield t,A.scatter(f,M,I.length,g,E),t.grassRows=A.rows,t.grassBounds=A.bounds}let v=Hf(g,y,x,f?zf??Wn:Sn,E);f||v.geometry.setAttribute("roadPlace",new It(C,4)),f||v.geometry.setAttribute("chalkPlace",new It(_,3)),f||(t.roadY=YA(v.geometry.attributes.position.array,I.length,M,v.geometry.attributes.uv.array)),t.add(v)}yield t,c.finish(t,Ut.meadow),h.finish(t,bt?Ut.bank:Wn),yield t,zt.position.set(0,0,0),zt.rotation.set(0,0,0),zt.updateMatrix();let d=bt?"scan1":"scree";if($g(s,zo,bt,(f,g,x,y,C,_,E,I,M,B)=>t.shape(d,B,f,g,x,y,C,_,E,I,M)),t.parts.scree){let f=t.parts.scree;t.scree=Zu(f),t.remove(f),delete t.parts.scree}let p=(...f)=>t.shape(...f);function m(f,g,x,y,C,_,E,I,M,B,v=0){ts.set(y,0,C),ko.set(_,E,I),es.setFromEuler(ax.set(M,B,v,"XYZ"));let S=t.transform();if(!jg(S))return;let b=S.elements,w=Cm(f,b[12],b[14],E,u[y>0?1:0],zo);w!=null&&(b[13]=w,t.addPart(g,x,S))}for(let f=s;f<Math.min(s+160,Es);f+=4){(f-s)%32===0&&(yield t),o(f);let g=a(f),x=Nf(f),y=ci[x+5]===1&&(f<512||f>=816),C=xr(f);for(let E of[-1,1]){let I=x+(E>0?2:0),M=ci[I],B=ci[I+1]*.01,v=E*(g-.24);if(C?p("box",Tn,v,.51,0,.08,1.04,.065):E===1&&BA(f)&&Ls(f)?(Lm(p,zt.matrix,g,Fi.get(f)),o(f)):(!y||E===-1&&f>=460&&f<904)&&B<-.17?(p("box",8817032,E*(g+.265),.3,-.065,.099,.93,.128),f%12===0&&(p("box",2633010,E*(g+.113),.731,-.05,.095,.19,.035),p("box",E===1?16774621:14848322,E*(g+.113),.739,-.027,.062,.125,.015))):!y&&f%40===0&&B<.08&&(p("bar",Le,v+E*.81,.43,0,.095,.94,.095),p("bar",12723476,v+E*.81,.75,0,.098,.15,.098)),y&&f>=16608&&f<17040&&f%12===0&&B<-.12&&!(E===1&&BA(f))){let b=E*(g+.29);p("bar",Le,b,.44,0,.11,1.12,.11),p("bar",12723476,b,.79,0,.115,.19,.115)}if(E===-1&&f>=510&&f<810){let b=.5+.5*Math.sin(f*.073);for(let w=0;w<2;w++){let D=2.9+b*1.6+.45*Math.cos(f*3+w);p("leaf"+(2+(f/4+w)%2),w?8683368:9804658,-g-1.65-.54*w,-.63+b*.75,-w*1.95,D,2.25+b*1.25,1,0,1.34+.48*Math.sin(f+w))}}let S=W0(f,E,Cr);if(S){let{x:b,y:w,z:D,kind:L,width:F,height:Q,turn:O,flip:G,light:k,warmth:q}=S;if(zt.position.set(b,w,D),zt.rotation.set(0,0,0),zt.updateMatrix(),Ke["crown"+L])lc.setRGB(k*(.78+.24*q),k,k*(.95-.23*q)),p("crown"+L,lc.getHex(),0,0,0,F,Q,F,0,O+(G<0?Math.PI:0));else for(let j of[O,O+Math.PI/2])lc.setRGB(k*(.78+.24*q),k,k*(.95-.23*q)),p("leaf"+L,lc.getHex(),0,Q*.5,0,F*G,Q,1,0,j);o(f)}if(!y&&f>=910){if(B>.19&&!C&&M<2&&i()>.15){let b=Math.min(3.8,.6+B*5.4),w=Math.sin(f*.097+E)+.65*Math.sin(f*.253),D=Ri(.48+.42*w+.32*(i()-.5),.1,1),L=Math.floor(i()*3),F=3.54+i()*.93,Q=.83+i()*.82,O=1.31+i()*1.54,G=.52*(i()-.5),k=i()*.84-.42+(f%8?Vo:0),q=-E*(.08+i()*.23);D>.21&&m(f,"scan"+L,D>.65?14278886:12371379,E*(g+F),G*3.8,Q*(.58+.42*D),Math.min(b*(.18+.67*D),Q*1.17),O*(.46+.54*D),G,k,q)}if(!C&&i()<.46){let b=.18+i()*.64;m(f,"scan"+Math.floor(i()*3),15000792,E*(g+b+.35+i()*1.2),i()*2,b,b*.78,b*1.24,i()*.24,i()*3)}}}if([15e3,37e3,64e3,65e3].includes(f)){let E=f===64e3,I=E?13769778:xS,M=2*g+.4;for(let B of[-1,1]){let v=B*M/2;p("box",Tn,v,2.2,0,.56,4.5,.7),p("box",I,v,2.35,.36,.46,3,.04),p("banner",Le,v,2.35,.395,2.86,.45,1,0,0,B*Vo/2);for(let S=0;S<3;S++)p("box",Le,v,.24+S*.19,.37,.48,.09,.025)}if(p("box",Tn,0,4.4,0,M+.58,1.42,.73),p("gate"+f,Le,0,4.4,.38,M+.5,1.31,1),f===65e3){for(let B=0;B<36;B++){let v=(M+.5)/36;p("box",B%2?Le:Tn,(B-17.5)*v,3.66,.33,v,.15,.1)}for(let B of[-1,1]){let v=B*M*.5;p("box",Tn,v,5.31,0,.42,.49,.39),p("ball",16468022,v,5.34,.2,.11,.11,.06)}}if(E)for(let B=0;B<10;B++)p("box",I,0,3.65-B*.088,0,1-.096*B,.093,.08);else p("box",Le,0,.015,0,M-.55,.021,.48),p("box",Tn,0,.029,0,M-.55,.012,.06)}if(f%1e3===0&&(f>=1e3&&f<15e3||f>=29e3&&f<37e3||f>=49e3&&f<64e3)){let E=f<15e3?15e3:f<37e3?37e3:65e3,I=cc(f),M=J1(Ke,f,E,I,cc(f+1e3)-I),B=g+.18;p("bar",12435385,B,1.13,0,.048,2.38,.048),p("box",Tn,B,2.31,0,.8,1.06,.085),p(M,Le,B,2.31,.05,.765,1.02,1)}let _=(f<15e3?15e3:f<37e3?37e3:65e3)-f;if([5e3,3e3,1e3,500,300,200,100].includes(_)&&f!==64e3)for(let E of[-1,1]){if(E===1&&_>=1e3)continue;let I=E*(g-.12);p("bar",Tn,I,1.23,0,.05,2.5,.05),p("box",Tn,I,2.55,0,1.05,.79,.1),p("sign"+_,Le,I,2.55,.062,1,.75,1)}}if(s===0){for(let[f,g]of AS.entries()){HA(g.s+.93,g.x);let x=f===0?16763426:15197142;p("box",x,0,.012,0,.83,.006,.075);for(let y of[-1,1])p("box",x,.38*y,.012,.21,.07,.006,.42)}HA(10.8),p("box",Le,0,.014,0,6.76,.006,.18)}for(let f of Zo.get(s)??[])zt.position.set(f.x,f.y,f.z),zt.rotation.set(0,f.yaw,0),zt.updateMatrix(),mc(p,f.arrow);return s===16e3&&dm(t,zt,Sn,zf??Wn,bt),yield t,t.road=t.children.find(f=>f.material===Sn),t.renderOrder=-2,t.finish(),t.updateVisibility=Wm(t,s,Ut,bt),t}async function gF(n="auto",t=0,e){H0();let i=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));bt=n==="performance"||n!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),i.dataset.quality=bt?"Performance":"High detail";let a=i.getContext("webgl2",{antialias:!bt,alpha:!bt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let l=new tA({canvas:i,context:a});l.setClearAlpha(1),document.body.prepend(l.domElement);let A=new zi,c=new Mn(58,1,.09,13400),h=new VA("riders");h.shape=h.shape.bind(h),h.rod=h.rod.bind(h),h.ball=h.shape.bind(null,"ball"),h.renderOrder=-4,A.fog=new ua(15787735,18e-5);let u=Promise.all([sx("grass_path_2"),sx("rocky_terrain_02"),Mo("sky",bt)]).then(([H,rt,ot])=>(Wn.map=H,li.map=rt,ot)),d=JI(A,bt,t),p=new Gn,m=new mi;p.renderOrder=0,A.add(p),A.add(new Ba(13361151,16767930,1.49),h);let f=new wa(16769981,3.52);f.position.set(...bo),A.add(f),Ke.ball=new xn(1,bt?6:10,bt?3:7),Ke.bar=new wn(1,1,1,bt?5:7,1,bt),bt||(l.shadowMap.enabled=!0,l.shadowMap.type=Zs,f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),f.shadow.camera.updateProjectionMatrix(),f.shadow.normalBias=.028,f.shadow.bias=-28e-5,A.add(f.target));let g=J0(),x=[DS(p,g,m),Xm(Ke,Ut,bt),QS(p,u,m),q1(l,Ke,Sn,bt),d.ready,g],y=0;e?.(y,x.length);let[C,,_,,,E]=await Promise.all(x.map(async H=>{let rt=await H;return e?.(++y,x.length),rt})),I=await u;I.wrapS=ze;let M=new Xt(new xn(11300,bt?32:64,bt?16:32),um(I,!bt));if(M.renderOrder=5,p.add(M),is=X0(E?.bits,l.capabilities.maxTextureSize),bt){for(let H of[Ut.leaf0,Ut.wall,Ut.jersey,Ut.number])H.map.anisotropy=1;Sn.map.anisotropy=o?1:2,Of=Xa(Sn.map,!0,!1,is.map),zf=Xa(Wn.map,!1,li.map)}$p(Ke,Ut,bt),W1(Ke,bt),TI(Ke,Ut,bt,I,qe),h0(Ke,Ut),RI(Ke,Ut,bt,Ts,ac),DI(Ke,Ut,bt);let B=CI(bt),v=[],S=new Uint8Array(176),b={},w=new Float64Array(4*S.length),D=new ni(new Rn,1.9),L=L0(),F=bt?4.35:9,Q=gm(B.rivals,F),O=mm(),G=new se,k=_g(bt,2*(B.rivals+1));Uu(B.mesh,qe),Uu(k.mesh,qe),A.add(B.mesh,k.mesh),h.spokes=y0(bt,2),A.add(h.spokes.mesh),kI(Ke,Ut,bt),c0(Ut,I,qe),zI(Ke,Ut,bt),Vm(Ke,Ut,bt),bt||l0(Ke);for(let H of[Ut.jersey,Ut.sleeve,Ut.bibPanel])Cg(H,qe);for(let H of[Ut.fans,Ut.supporters,Ut.railfans])H&&(H.userData.cheerDepth=cg(H));Ut.grove=Ut.leaf0.clone(),Ut.grove.vertexColors=!0,fg(Ut.grove);let q=VI();vg(Sn,Wn,li,Ut,I,!0,q),E?.bits&&(h.lighting=j0(is.map,bt)),h.prepareRiderMaterial(B.mesh.material),h.prepareRiderMaterial(k.mesh.material);let j=bt?Am(bo):null;j&&(j.receive(Of),j.receive(Sn));let at=cm(bt);if(at.receive(Sn),!bt)for(let H of[GA,Sn,Wn,li,Ut.grove,Ut.leaf0,Ut.crown0,Ut.meadow,Ut.stone,Ut.wall,Ut.paving,Ut.slate])H&&Ou(H);let K=Tg(l,bt),z=-1,J=new Map,Z=qm(bt,o);function Y(H){for(let rt of H.children)rt.isInstancedMesh?rt.dispose():rt.geometry.dispose()}h.roadSections=J,h.surface=Og(),h.spray=Sg(A);let $=Jm(LS,Y),Ct=Fg(bt);A.add(Ct.mesh);let ct=A0(kf,uc,Es);A.add(ct);let Bt;if(Ut.railfans){let H=Ag(Ut.railfans,kf,uc);for(let rt=-16;rt<Es;rt+=8){if(rt>=0&&!xr(rt))continue;let ot=zA(ns(rt+18)-ns(rt-10));for(let ft of[-1,1])ft*ot>=-.38&&H.add(rt,ft)}Bt=H.finish(),Bt&&(Bt.castShadow=!bt,A.add(Bt))}let St=bt?null:im(Ke.scree,Ut.scree,640);St&&A.add(St),A.updateMatrixWorld(!0),A.matrixWorldAutoUpdate=!1;let Dt=-1,vt=new Rn,Qt,Yt,Ht;function _e(){Qt===innerWidth&&Yt===innerHeight&&Ht===devicePixelRatio||(Qt=innerWidth,Yt=innerHeight,Ht=devicePixelRatio,c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),l.setDrawingBufferSize(innerWidth,innerHeight,Z.reset(innerWidth,innerHeight,devicePixelRatio)))}let le=c.fov,Ie,Zt,de,V,Me,oe,Ft,ut,ae,Nt;function qt(){h.surface.reset(),Ie=b0(),Zt=w0(),de=S0(),V=null,Me=oe=Ft=ut=Ac=hc=0,ae=1,Nt=le,c.fov!==Nt&&(c.fov=Nt,c.updateProjectionMatrix())}qt(),T.resetRide=qt;let N=matchMedia("(prefers-reduced-motion: reduce)");return T.sampleSnow=q.update,T;function T(H,rt,ot=!0,ft=H.bridgeId,mt=H.support(),tt=H.group){_e(),q.update(H,tt),H.weather===2&&q.flush(l),Ro.value=H.p.s,Ss.value=N.matches?0:1,Zi.value=H.wind??0,N.matches||(Kn.value+=Math.min(.1,rt));let X=H.p,lt=kA=X.finishStation??X.s,yt=Math.floor(lt/160),P=!!H.rear,it=P?-1:1;Math.abs(Ac)<.01&&(ae=X.x<0?-1:1),Ac+=((P?ae:0)-Ac)*(1-Math.exp(-rt*11)),is.update(yt),h.lighting?.update(lt,H.weather);let{x:At,z:gt}=X1(lt,b),xt=ox(lt);C(At,gt),H.countdown>2.4&&lt<20&&!H.weather&&!P||(_.update(At,rt),_.valley.update(At,gt,rt));let _t=Dt!==yt;if(_t){Dt=yt;for(let[ht,pt]of J)(ht<yt-1||ht>yt+2)&&(A.remove(pt),J.delete(ht),Y(pt));for(let ht=Math.max(yt-1,0);ht<=Math.min(yt+2,406);ht++)if(!J.has(ht)){let pt=$.take(ht);A.add(pt),J.set(ht,pt)}$.prepare(yt+3<=406?yt+3:-1)}St&&_t&&St.setSections(J.values()),Bt?.updateCrowd(lt),ct.updateRange(lt),h.reset(),h.spokes.reset(H.time),h.spray.reset(H),B.reset(),k.reset();let Wt=Math.tan(c.fov*Vo/360)*c.aspect,dt=ns(lt+1.4),ne=Math.sin(dt),Ot=Math.cos(dt),wt=At+X.x*Ot,Ae=gt-X.x*ne,Pe=X.id*4;Ka(w,Pe,lt,X.x,At,gt);let yn=H.direct&&H.followId===null&&H.bridgeId===null&&H.lineTarget===null;if(yn)hc=0;else{let ht=Ri(-(X.crossSpeed||0)*.062,-.1,.1);hc+=(ht-hc)*(1-Math.exp(-rt*8))}let yr=de(X,lt,yn,rt),Ko=w[Pe+3]+yr.offset,fc=yr.lean,ss=Ri(X.v/(10+X.v)*1.4,0,1);Me+=(Ri(fc*.04,-.02,.02)-Me)*(1-Math.exp(-rt*6));let Yo=V===null?1:1-Math.exp(-rt*5);oe+=((H.camera==="shoulder"?1:0)-oe)*Yo,ut+=((H.camera==="pack"?1:0)-ut)*Yo;let He=c.aspect<1,_r=H.camera==="track"||P||N.matches?0:1-oe-ut,Rs=_r*Ri(X.v/7,0,1);Nt+=((He?70:54)+ss*(He?7:12)+ut*4+Rs*(He?6:10)-Nt)*(1-Math.exp(-rt*4)),Math.abs(c.fov-Nt)>.04&&(c.fov=Nt,c.updateProjectionMatrix()),V=v0(V,Ko,rt);let Di=Math.sin(V),qn=Math.cos(V);Ya(zt,w,Pe,lt,0,xt);let Ai=(He?3.86:3.27)-oe*(He?.89:.82)+ut*1.25-ss*(1-oe-ut)*(He?.3:.52)-Rs*(He?.38:.49),Wo=oe>.01?fI(X,tt):0;Ft+=(Wo-Ft)*(1-Math.exp(-rt*(Wo>Ft?9:3)));let Qi=oe*(1-.78*Ft)*Math.min(He?.61:1.28,Math.max(0,uc(lt)-X.x-.55)),Er=P||H.camera==="track"?Qi:WA(J,lt,zt.position,Di,qn,Ai,Qi),dc=Math.atan2(Er,Ai)*(Er<0||Qi===0?1:He?.8:.55),qo=1.93-oe*(.49-.24*Ft)+ut*.86-Rs*(He?.29:.42)-(.32-.09*oe+.22*(1-oe-ut))*ss,Jo=Zt(H,tt,rt,_r)*(2.54-qo),KA=Jo?Math.atan2(Jo,Ai+.6):0;c.position.copy(zt.position).add(Ce.set(Di*Ai+qn*Er,qo+Jo-xt*Ai+.004*(X.drive??1)*Math.sin(X.phase*2),qn*Ai-Di*Er)),c.rotation.set(Math.atan(xt)-KA-(c.aspect<1?.284:.156)+.069*ss+Rs*(He?.024:.045)-ut*.089-oe*(He?-.023:.031)-oe*Ft*.065,V+dc+B0(fc,X.bank+(X.windLean||0),Ai),Me,"YXZ");let rs=Ie(c,H,rt);if(P){let ht=He?4.25:3.18,pt=WA(J,lt,zt.position,Di,qn,-ht,-ae*(He?.81:1.43));c.position.copy(zt.position).add(Ce.set(-Di*ht+qn*pt,1.69+xt*ht,-qn*ht-Di*pt)),c.rotation.set(-Math.atan(xt)-(He?.187:.132),V+Vo-Math.atan2(pt,ht)*.62,-Me,"YXZ")}bt||(f.target.position.copy(zt.position),f.position.copy(zt.position).add(Ce.set(...bo))),c.updateMatrixWorld(),m.setFromProjectionMatrix(G.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),Ct.update(J,lt,P,m);let Ds=null;bt||(f.updateMatrixWorld(),f.target.updateMatrixWorld(),f.shadow.updateMatrices(f),Ds=f.shadow.getFrustum());let R=H.weather||0,W=d(R?901:lt,c,P||!!rs);for(let ht of J.values())ht.updateVisibility(lt,P,W,m,Ds),bt&&(_t||R!==z)&&(ht.road.material=R?Sn:Of);St?.visible&&St.selectRocks(m,Ds);let st=ES(H,mt),et=null;if(v.length=0,st){let ht=st.helper;Ka(w,ht.id*4,ht.s,ht.x),v.push(ht),O.bike[ht.id]=0,S[ht.id]=1}for(let ht=tt.length-1;ht>=0;ht--){let pt=tt[P?tt.length-1-ht:ht];if(pt===st?.helper||pt.finish&&pt!==X&&(P||lt<64830||(pt=F0(pt,X.finish||H.time),!pt)))continue;let Vt=it*(pt.s-lt);if(Vt>=(P?-.25:rs?-10:-So)&&Vt<(P?155:170)&&pt.s>=(P?-29:0)&&em(v,pt,X,it)){let Jt=pt.id*4;if(pt.s>65e3)wu(zt,pt.s-65e3,pt.x),zt.position.toArray(w,Jt),w[Jt+3]=zt.rotation.y;else if(pt!==X){let{x:pe,z:Gt}=X1(pt.s,b);if(!rs||Vt>12){let ue=pe+pt.x*Ot-wt,Oe=Gt-pt.x*ne-Ae,be=4-it*(ue*ne+Oe*Ot);if(be<-1||Math.abs(ue*Ot-Oe*ne)>2+be*(Wt+.16))continue}Ka(w,Jt,pt.s,pt.x,pe,Gt)}if(D.center.fromArray(w,Jt),D.center.y+=.8,S[pt.id]=Ds?.intersectsSphere(D)?1:0,(Vt>16||rs&&Vt<-So)&&!S[pt.id]&&!m.intersectsSphere(D))continue;pt!==X&&Vt<F+.65&&O.project(pt.id,D.center,G,c.projectionMatrix),nm(v,pt,X,it,st?.helper)}}let nt=P?-ae:rs||(H.camera==="shoulder"?1:0),Et=Q(v,X,st?.helper,nt,c.aspect,it,O);h.closeBike=L(v,X,it,nt,Et,O),h.mirror=H.weather===1?at.batch:null,h.mirror?.reset(c),j&&j.batch.reset(wt,w[Pe+1],Ae),h.impact=0;for(let ht of v){ht.id===ft&&ht!==st?.helper&&(et=ht),h.inSun=S[ht.id];let pt=j&&Math.abs(ht.s-lt)<16?j.batch:null;TS(h,ht,H,B,k,st,Et[ht.id],pt,yr,w,yn)}T.impact=h.impact,j&&j.render(l),h.mirror&&at.render(l,c),h.finish(),h.spokes.finish(),B.finish(),k.finish(),R!==z&&(z=qe.value=R,f.color.set(R?15267327:16769981),f.intensity=[3.52,1.48,1.96][R],A.fog.density=[18e-5,.0016,.0032][R],A.fog.color.set(R?12372952:15787735),Sn.specular.set(R?10001824:3420206),Sn.shininess=R?52:11),h.spray.finish(),p.renderOrder=!P&&!R&&lt<900?-7:0,M.position.copy(c.position),M.updateMatrixWorld(),B.mesh.updateMatrixWorld(),k.mesh.updateMatrixWorld();let Pt=ot&&Z.sample(rt);if(Pt&&l.setDrawingBufferSize(innerWidth,innerHeight,Pt),l.render(A,c),K(ss,rs?c:null,ne,Ot,xt),et&&(Ya(zt,w,et.id*4,et.s),vt.copy(zt.position),vt.y+=1.86,vt.project(c),Math.abs(vt.z)<1&&Math.abs(vt.x)<.93&&Math.abs(vt.y)<.85))return vt}}export{gF as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
