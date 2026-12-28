import { readFileSync, writeFileSync } from "node:fs";
const [before, after, dest] = process.argv.slice(2);
const src = (file) =>
  "data:image/jpeg;base64," + readFileSync(file).toString("base64");
writeFileSync(
  dest,
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Breakaway · Portet lighting</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#111716;color:#f3f4eb;font:16px system-ui;display:grid;min-height:100svh;place-items:center}
main{width:min(96vw,1280px,138vh);padding:16px 0}
h1{margin:8px 0;font-size:clamp(22px,3vw,36px);letter-spacing:-.04em}
p{margin:6px 0 16px;color:#bfc9c1}small{color:#ffdb38;text-transform:uppercase;letter-spacing:.16em;font-weight:700}
figure{position:relative;margin:0;--split:50%;overflow:hidden;border-radius:6px}
img{width:100%;display:block}img+img{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--split)) 0 0)}
i{position:absolute;top:0;bottom:0;left:var(--split);border-left:2px solid white;pointer-events:none}
i:after{content:"↔";position:absolute;top:50%;left:-1px;transform:translate(-50%,-50%);background:#ffdb38;color:#111716;border-radius:50%;padding:6px 9px;font:bold 20px system-ui}
input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;cursor:ew-resize;touch-action:pan-y}
figure:focus-within{outline:2px solid #ffdb38}
footer{display:flex;justify-content:space-between;margin-top:12px}button{cursor:pointer;font:inherit;font-weight:650;background:#22302e;color:white;border:1px solid #43504d;border-radius:6px;padding:8px 14px}button:last-child{color:#ffdb38}
</style>
<main><small>Breakaway &nbsp; / &nbsp; 61.3 km</small><h1>Col du Portet</h1>
<p>Drag across the ridge to compare the shadows. The updated lighting is on the right.</p>
<figure><img alt="Updated mountain lighting" src="${src(after)}"><img alt="Previous mountain lighting" src="${src(before)}"><i></i><input aria-label="Previous lighting coverage" type="range" value="50" oninput="split(this.value)"></figure>
<footer><button onclick="split(100)">Previous</button><button onclick="split(50)">Split</button><button onclick="split(0)">Updated</button></footer></main>
<script>function split(n){document.querySelector('figure').style.setProperty('--split',n+'%');document.querySelector('input').value=n}</script></html>`,
);
