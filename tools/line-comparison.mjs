import { readFileSync, writeFileSync } from "node:fs";
const [before, after, out] = process.argv.slice(2);
const data = [before, after].map((file) => JSON.parse(readFileSync(file)));
writeFileSync(
  out,
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Breakaway · Racing lines</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#101717;color:#f7f8ed;font:16px system-ui}main{max-width:960px;margin:auto;padding:4vw 4%}
header,section,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header,section{justify-content:space-between}h1{font-size:clamp(28px,5vw,42px);margin:6px 0;letter-spacing:-.04em}small{font-weight:700;letter-spacing:.15em;color:#ffdb38}p{color:#c1ccc9;line-height:1.5}
button{padding:9px 15px;background:#243232;border:0;color:white;border-radius:18px;cursor:pointer;font-weight:bold}button[aria-pressed=true]{background:#ffdb38;color:#111}
article{background:#1a2525;border-radius:14px;margin:12px 0;padding:16px}strong{color:#ffdb38}svg{display:block;width:100%;height:clamp(140px,24vw,220px);margin-top:8px}
label{display:block;margin:20px 0 4px}input{width:100%;accent-color:#ffdb38;margin:0}output{font-variant-numeric:tabular-nums}
</style>
<main><small>BREAKAWAY &nbsp; / &nbsp; PEYRAGUDES</small>
<header><h1>Through the bend</h1><nav><button>Dry</button><button>Rain</button><button>Snow</button></nav></header>
<p>Six computer riders and your rider in yellow follow the same descent. Each line shows one bike’s position across the road, exaggerated to reveal small differences. The dashed line marks the road centre.</p>
<article></article><article></article>
<label for="pos">Compare paths at <output></output></label>
<input type="range" id="pos" min="0" max="129" value="67">
<p>Move the slider to inspect the spread between the leftmost and rightmost paths at one point. The average compares consecutive riders at each metre along the 130 m test section. This is a staged simulation at 60 updates per second.</p></main>
<script>
const data=${JSON.stringify(data, (_, v) => (typeof v === "number" ? +v.toFixed(5) : v))}, slider=document.querySelector('input'),buttons=document.querySelectorAll('button');
let weather=0;
function draw(){
let i=+slider.value;
document.querySelector('output').textContent=((16670+i)/1000).toFixed(3)+' km';
buttons.forEach((b,w)=>b.setAttribute('aria-pressed',w===weather));
document.querySelectorAll('article').forEach((a,j)=>{
const lines=data[j][weather],xs=lines.map(l=>l[i]),spread=Math.max(...xs)-Math.min(...xs);
let sum=0;
for(let k=1;k<7;k++)lines[k].forEach((v,m)=>sum+=Math.abs(v-lines[k-1][m]));
a.innerHTML='<section><b>'+(j?'Updated':'Previous')+'</b><strong>'+(100*sum/780).toFixed(1)+' cm average</strong><span>'+(100*spread).toFixed(1)+' cm spread</span></section><svg viewBox="0 0 774 280" preserveAspectRatio="none" aria-hidden="true"><path d="M0 140 H774" stroke="#91a5a2" stroke-dasharray="6 6"/>'+lines.map((l,k)=>'<polyline stroke="'+(k===6?'#ffdb38':'#73dece')+'" stroke-width="2" fill="none" points="'+l.map((x,m)=>m*6+','+(140-100*x)).join(' ')+'"/>').join('')+'<path d="M'+i*6+' 0 v280" stroke="white"/>'+xs.map((x,k)=>'<circle cx="'+6*i+'" cy="'+(140-100*x)+'" r="4" fill="'+(k===6?'#ffdb38':'white')+'"/>').join('')+'</svg>'
})}
buttons.forEach((b,w)=>b.onclick=()=>{weather=w;draw()});slider.oninput=draw;draw();
</script></html>`,
);
