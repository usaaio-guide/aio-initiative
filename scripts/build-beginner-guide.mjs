// Builds the standalone reading copy from docs/beginner-guide/README.md.
// Usage: MARKED_MODULE=/path/to/marked KATEX_MODULE=/path/to/katex node scripts/build-beginner-guide.mjs
// The output embeds native MathML and SVG, so reading it requires no network or JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { marked } = require(process.env.MARKED_MODULE || 'marked');
const katex = require(process.env.KATEX_MODULE || 'katex');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'docs/beginner-guide');
let md = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const modules = [...md.matchAll(/^## (\d+\.\d+) · (.+)$/gm)];
if (modules.length !== 55 || new Set(modules.map(m => m[1])).size !== 55) throw Error('Expected 55 distinct companion modules');
const equations = [];
function math(tex, displayMode) {
  const rendered = katex.renderToString(tex, { displayMode, output: 'mathml', throwOnError: true, strict: 'error' });
  equations.push(displayMode ? `<div class="display-math">${rendered}</div>` : rendered);
  return `AIOMATHTOKEN${equations.length - 1}END`;
}
md = md.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (_,tex) => math(tex,true));
md = md.replace(/\$([^$\n]+)\$/g, (_,tex) => math(tex,false));
let body = marked.parse(md);
body = body.replace(/AIOMATHTOKEN(\d+)END/g, (_,i) => equations[Number(i)]);
body = body.replace(/<p>(<div class="display-math">[\s\S]*?<\/div>)<\/p>/g, '$1');
body = body.replace(/<img src="(figures\/[^\"]+\.svg)" alt="([^\"]*)">/g, (_,src,alt) => {
  const svg = fs.readFileSync(path.join(dir,src),'utf8');
  return `<figure>${svg}<figcaption>${alt}</figcaption></figure>`;
});
body = body.replace(/<p>(<figure>[\s\S]*?<\/figure>)<\/p>/g, '$1');
// Give the check's answer a deliberate reveal in the reading copy.
body = body.replace(/<p><strong>Check\.<\/strong> ([\s\S]*?) <strong>Answer:<\/strong> ([\s\S]*?)<\/p>/g,
  (_,question,answer) => `<aside class="check"><p><strong>Try it.</strong> ${question}</p><details><summary>Show answer</summary><p>${answer}</p></details></aside>`);
body = body.replace(/<h2>(\d+\.\d+) · ([\s\S]*?)<\/h2>/g, '<h2><span class="module-number">$1</span>$2</h2>');
let nav = '';
for (const [stage,label] of [['1','Round 1'],['2','Round 2'],['3','Camp'],['4','Advanced']]) {
 nav += `<details ${stage === '1' ? 'open' : ''}><summary>${label}</summary><ol>`;
 for (const m of modules.filter(m=>m[1].startsWith(stage+'.'))) nav += `<li><a href="#m${m[1].replace('.','-')}"><span>${m[1]}</span>${escape(m[2].split(' — ').slice(1).join(' — '))}</a></li>`;
 nav += '</ol></details>';
}
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI, one idea at a time — Beginner’s Companion</title>
<style>
:root{--ink:#253344;--muted:#657386;--blue:#225ec5;--paper:#fffefb;--line:#e1e6ec}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:30px}body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.75 Georgia,'Times New Roman',serif}a{color:var(--blue);text-decoration-thickness:1px;text-underline-offset:3px}a:hover{color:#123e8e}.skip{position:absolute;top:-80px;left:20px}.skip:focus{top:10px;background:white;padding:10px;z-index:5}
nav{position:fixed;width:285px;inset:0 auto 0 0;overflow:auto;background:#f3f6fa;border-right:1px solid var(--line);padding:30px 20px;font:13px/1.45 system-ui,sans-serif}nav .brand{font-size:17px;font-weight:750;display:block;margin-bottom:6px;text-decoration:none;color:var(--ink)}nav .subtitle{font-size:12px;color:var(--muted);margin-bottom:24px}nav details{margin:12px 0}nav summary{font-weight:700;padding:8px 0;cursor:pointer}nav ol{list-style:none;padding:0;margin:0}nav li a{display:flex;gap:8px;padding:6px 4px;text-decoration:none;color:#465469;border-radius:4px}nav li a:hover{background:#e3ebf8}nav li span{min-width:31px;color:var(--muted);font-variant-numeric:tabular-nums}
main{max-width:970px;margin-left:285px;padding:60px 70px 110px}h1,h2,h3{font-family:system-ui,sans-serif;color:#182535;line-height:1.22;letter-spacing:-.025em}h1{font-size:38px;margin:100px 0 30px;border-top:1px solid var(--line);padding-top:32px}h1:first-child{font-size:52px;margin-top:0;border:0;padding-top:0;max-width:650px}h2{font-size:29px;margin-top:70px;padding-top:18px}h3{font-size:22px;margin-top:40px}.module-number{display:block;color:var(--blue);font-size:14px;letter-spacing:.08em;margin-bottom:9px}p{margin:20px 0}h2+p a{font:13px system-ui,sans-serif;color:var(--muted)}strong{font-weight:700}ul,ol{padding-left:25px}li{margin:8px 0}table{display:block;overflow:auto;border-collapse:collapse;width:100%;font:14px/1.6 system-ui,sans-serif;margin:26px 0}th,td{text-align:left;padding:11px 13px;border-bottom:1px solid var(--line);vertical-align:top}th{background:#edf2f8;font-weight:650}pre{padding:20px;background:#f0f3f7;border:1px solid var(--line);border-radius:8px;overflow:auto;font:13px/1.7 ui-monospace,monospace}code{font-size:.86em;background:#f0f3f7;border-radius:3px;padding:2px 4px}pre code{padding:0}math{font-size:1.06em}math[display="block"]{margin:0}.display-math{overflow:auto;padding:20px 12px;margin:24px 0;background:#f6f8fc;border-left:3px solid #a8c2ed;border-radius:0 6px 6px 0}annotation{display:none}.check{border:1px solid #ccd9eb;background:#f6f9fe;padding:0 22px 16px;border-radius:9px;margin:30px 0}.check summary{cursor:pointer;font:14px system-ui,sans-serif;color:var(--blue)}.check details p{margin-bottom:0}figure{margin:30px 0}figure svg{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:8px}figcaption{font:13px/1.6 system-ui,sans-serif;color:var(--muted);margin-top:9px}footer{border-top:1px solid var(--line);padding-top:24px;font:13px/1.6 system-ui,sans-serif;color:var(--muted)}
@media(min-width:1450px){main{margin-left:calc(285px + (100vw - 1450px)/2)}}
@media(max-width:850px){nav{position:relative;width:auto;max-height:270px;border-right:0;border-bottom:1px solid var(--line);padding:18px 24px}nav .subtitle{margin-bottom:10px}main{margin:0;padding:35px 24px 70px;max-width:800px}h1:first-child{font-size:40px}h1{font-size:31px}h2{font-size:26px}body{font-size:17px}.display-math{font-size:.92em}}
@media print{nav,.skip{display:none}body{font-size:11pt;background:white;line-height:1.55}main{margin:0;padding:0;max-width:none}h1{break-before:page;font-size:26pt;margin:0 0 24px}h1:first-child{break-before:auto;font-size:36pt}h2{font-size:19pt;margin-top:30px}h3{font-size:15pt}h1,h2,h3{break-after:avoid}figure,table,.display-math,.check{break-inside:avoid}a{color:inherit}table{font-size:9pt;display:table}details::details-content{content-visibility:visible!important}details>summary{display:none}details:not([open])>*:not(summary){display:block!important}.display-math{overflow:visible;background:white}footer{margin-top:30px}@page{size:A4;margin:19mm}}
</style></head><body><a class="skip" href="#reading">Skip contents</a><nav aria-label="Table of contents"><a class="brand" href="#reading">AI, one idea at a time</a><div class="subtitle">55 modules · A beginner’s companion<br>Examples first. Equations with a reason.</div><a href="#m1-14">Start with the learning story →</a>${nav}<p><a href="#notes">Clarifications for your notes</a></p><p><a href="README.md">Markdown source</a></p></nav><main id="reading">${body}<footer>Prepared as a separate companion to the AIO Initiative source guide. Equations and illustrations are embedded; this reading copy works offline in a modern browser.</footer></main></body></html>`;
fs.writeFileSync(path.join(dir,'index.html'),html);
console.log(`Built offline reading copy: ${modules.length} modules, ${equations.length} equations, ${Buffer.byteLength(html)} bytes.`);
