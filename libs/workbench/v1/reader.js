/*! Component versions and licenses: ./NOTICE.txt */
var H=`/* Kept in the panel's shadow tree so Matery input, grid and SVG rules stay intact. */
:host {
  display: block;
  --text: var(--ink);
  --accent: var(--green);
  --inverse: white;
  --drop: color-mix(in srgb, var(--green) 3%, var(--paper));
  --dash: color-mix(in srgb, var(--green) 34%, var(--paper));
  --warn: var(--danger);
  color: var(--ink);
  font: inherit;
  line-height: 1.62;
}
* {
  box-sizing: border-box;
}
[hidden],
.icons {
  display: none !important;
}
svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  width: 19px;
  height: 19px;
  flex: none;
}
button,
input,
select,
a {
  font: inherit;
  color: inherit;
  accent-color: var(--accent);
}
button,
a {
  border: 0;
  background: none;
  cursor: pointer;
  padding: 0;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  -webkit-tap-highlight-color: transparent;
}
button:disabled {
  cursor: default;
  opacity: 0.45;
}
:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}
a:hover,
button:hover:not(:disabled) {
  color: var(--accent);
}
.row,
.links,
.file,
.tools,
#result,
#feedback {
  display: flex;
  align-items: center;
  gap: 12px;
}
#total,
.size,
#pickdesc {
  color: var(--muted);
}
.icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: var(--muted);
  flex: none;
}
.icon:hover:not(:disabled),
.quiet:hover:not(:disabled) {
  background: var(--soft);
}
.quiet {
  color: var(--accent);
  border-radius: 8px;
  min-height: 40px;
  font-size: 14px;
  padding: 4px 9px;
  font-weight: 550;
}
#help {
  color: var(--muted);
}
#workspace,
dialog {
  padding: clamp(18px, 3.5vw, 32px);
  background: var(--paper);
  border-radius: 16px;
  border: 1px solid var(--edge);
  box-shadow: 0 5px 24px #14382e06;
  color: var(--text);
}
#workspace {
  padding: 24px 28px;
}
h2,
h3,
p,
ol {
  margin: 0;
}

h2 {
  font-size: 19px;
  font-weight: 600;
  line-height: 1.4;
}
h3 {
  font-size: 16px;
  margin-top: 18px;
}
.row,
#result,
#feedback {
  justify-content: space-between;
}
.row.head {
  margin-bottom: 16px;
}
.head slot {
  display: contents;
}
@media (max-width: 992px) {
  .row.head {
    margin: -4px 0 10px;
  }
}
#example {
  margin-right: -7px;
}
.drop {
  border: 1px solid var(--edge);
  border-radius: 13px;
}
.drop.empty {
  border: 1.5px dashed var(--dash);
  background: var(--drop);
}
@media (hover: hover) and (pointer: fine) {
  #picktitle::after {
    content: '\uFF0C\u6216\u62D6\u5230\u8FD9\u91CC';
  }
}
.drop.empty:hover,
.drop.dragging {
  background: var(--soft);
  border-color: var(--accent);
}
.upload {
  width: 100%;
  min-height: 226px;
  padding: 22px 12px 28px;
  flex-direction: column;
  gap: 3px;
  border-radius: 13px;
}
.art {
  width: 117px;
  height: 86px;
  color: var(--accent);
  margin-bottom: 7px;
  stroke: none;
}
#picktitle {
  font-weight: 600;
  font-size: 17px;
}
#pickdesc {
  font-size: 13px;
}
#options {
  margin-top: 24px;
}
fieldset,
legend {
  border: 0;
  padding: 0;
  margin: 0;
  min-width: 0;
}
legend,
.options label {
  font-weight: 600;
  font-size: 14px;
}
.choices,
.options {
  display: grid;
  gap: 12px;
  margin-top: 10px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.choices label {
  border: 1px solid var(--edge);
  display: flex;
  justify-content: center;
  column-gap: 6px;
  align-items: center;
  border-radius: 11px;
  padding: 12px 15px;
  cursor: pointer;
}
.choices label:has(:checked) {
  border-color: var(--accent);
  background: var(--soft);
  box-shadow: inset 0 0 0 0.4px var(--accent);
}
.choices input {
  width: 16px;
  height: 16px;
  margin: 0;
}
.choices label span {
  font-weight: 560;
}
.options label {
  display: grid;
  gap: 8px;
  min-width: 0;
}
select,
.range {
  display: block;
  border: 1px solid var(--edge);
  background: var(--paper);
  border-radius: 8px;
  min-height: 44px;
  padding: 5px 10px;
  min-width: 0;
  font-weight: 400;
  width: 100%;
  font-size: 16px;
}
input[type='range'] {
  margin: 0;
  min-height: 44px;
  width: 100%;
}
output {
  font-variant-numeric: tabular-nums;
  color: var(--accent);
  margin-left: 6px;
}
#paperbox {
  grid-template-columns: minmax(220px, 34%);
}
.actions {
  margin-top: 24px;
  justify-content: flex-end;
}
.primary {
  border-radius: 9px;
  background: #087b59;
  color: white;
  min-height: 46px;
  font-weight: 580;
  padding: 9px 26px;
  flex: none;
}
.primary:hover:not(:disabled) {
  color: white;
  filter: brightness(0.93);
}
#start {
  min-width: 136px;
}
ol {
  list-style: none;
  padding: 0;
}
.file {
  padding: 12px 15px;
  border-bottom: 1px solid var(--edge);
  position: relative;
}
.file .kind {
  color: var(--accent);
  background: var(--soft);
  display: grid;
  place-items: center;
  width: 43px;
  height: 50px;
  flex: none;
  border-radius: 7px;
}
.kind svg {
  width: 24px;
  height: 24px;
}
.meta {
  flex: 1;
  min-width: 0;
}
.filename {
  font-weight: 560;
  overflow-wrap: anywhere;
}
.size,
#total {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.range {
  width: 184px;
  max-width: 38%;
}
.tools {
  gap: 0;
}
.manage {
  justify-content: flex-start;
  padding: 5px 10px;
  gap: 7px;
}
#clear {
  margin-left: auto;
  color: var(--muted);
}
#feedback,
#result {
  border-radius: 12px;
  background: var(--soft);
  padding: 16px 18px;
  margin-top: 20px;
}
#feedback.error {
  color: var(--warn);
  background: transparent;
  border: 1px solid var(--warn);
}
#gain {
  font-size: 18px;
  color: var(--accent);
  margin-right: 13px;
  font-variant-numeric: tabular-nums;
}
#weight {
  font-size: 14px;
}
#result {
  scroll-margin: 18px;
}
#result:focus {
  outline: 0;
}
.links {
  flex: none;
  gap: 4px;
}
dialog {
  width: min(560px, 94%);
  max-height: 85dvh;
}
dialog::backdrop {
  background: #08191f77;
}
dialog p {
  margin-top: 8px;
  font-size: 14px;
  color: var(--muted);
}
dialog details {
  margin-top: 18px;
}
summary {
  cursor: pointer;
  color: var(--accent);
}
pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 12px;
}
@media (max-width: 720px) {
  #workspace {
    padding: 15px 13px;
    border-radius: 13px;
  }
  h2 {
    font-size: 17px;
  }
  .quiet {
    font-size: 14px;
    padding-inline: 5px;
  }
  .upload {
    min-height: 184px;
    padding: 16px 8px 22px;
  }
  .art {
    width: 96px;
    height: 76px;
    margin-bottom: 2px;
  }
  #picktitle {
    font-size: 16px;
  }
  #pickdesc {
    text-wrap: balance;
    font-size: 12px;
  }
  #options {
    margin-top: 18px;
  }
  .choices {
    gap: 7px;
  }
  .choices label {
    display: flex;
    justify-content: center;
    gap: 5px;
    flex-wrap: wrap;
    padding: 11px 2px;
    font-size: 13px;
  }
  .choices input {
    width: 14px;
    height: 14px;
  }
  .actions,
  #result {
    align-items: stretch;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;
  }
  .options {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  #qualitybox {
    grid-column: 1/-1;
  }
  #paperbox {
    grid-template-columns: 1fr;
  }
  #feedback,
  #result {
    padding: 13px 12px;
  }
  #gain,
  #weight {
    display: block;
  }
  .links {
    flex-wrap: wrap;
    justify-content: space-between;
  }
  .links a {
    flex: auto;
    padding-inline: 8px;
  }
  .file {
    padding: 9px 7px;
    flex-wrap: wrap;
    gap: 5px;
  }
  .file .kind {
    width: 30px;
    height: 38px;
  }
  .kind svg {
    width: 19px;
    height: 19px;
  }
  .filename {
    font-size: 14px;
  }
  .range {
    order: 5;
    width: 100%;
    max-width: 100%;
    margin-top: 4px;
  }
  .icon {
    width: 38px;
    height: 42px;
  }
}
@media (max-width: 370px) {
  #help svg,
  .file .kind,
  #total {
    display: none;
  }
  .choices label {
    flex-direction: column;
    font-size: 12px;
  }
  .file {
    padding: 7px;
  }
  .tools .icon {
    width: 34px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  button,
  a,
  .choices label {
    transition:
      color 0.12s,
      background-color 0.12s,
      border-color 0.12s;
  }
}

#example {
  margin-right: 0;
}
#help {
  color: var(--muted);
}
#help:hover {
  color: var(--accent);
}
#workspace,
#feedback,
#result,
#desk {
  scroll-margin-top: 76px;
}
#result {
  scroll-margin-bottom: 72px;
}
dialog {
  max-height: 85vh;
  max-height: 85dvh;
}
@media (max-width: 600px) {
  .row.head {
    gap: 3px;
  }
  .head .links {
    gap: 0;
  }
  .head .icon {
    width: 34px;
  }
  .primary {
    min-height: 44px;
  }
}
@media (max-width: 355px) {
  .choices label {
    flex-direction: column;
  }
}
@media (max-width: 370px) {
  #help svg {
    display: block;
  }
}

@media (min-height: 510px) {
  .row.head {
    position: sticky;
    top: var(--header, 64px);
    z-index: 3;
    background: var(--paper);
    box-shadow:
      0 -8px var(--paper),
      0 4px var(--paper);
    padding-block: 2px;
  }
  #feedback,
  #result,
  #desk,
  input,
  select,
  button,
  textarea {
    scroll-margin-top: calc(var(--header, 64px) + 60px);
  }
}
`;var Z=`<svg class="icons" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <symbol id="s-press" viewBox="0 0 24 24">
      <path d="M4 9h16M4 15h16M12 1v5m-3-3 3 3 3-3M12 23v-5m-3 3 3-3 3 3" />
    </symbol>
    <symbol id="s-stack" viewBox="0 0 24 24">
      <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />
    </symbol>
    <symbol id="s-img" viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8" cy="8" r="1.65" />
      <path d="m3 17 5-4 4 3 5-6 4 4" />
    </symbol>
    <symbol id="s-file" viewBox="0 0 24 24">
      <path d="M12 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zm0 0v7h8M8 14h8M8 18h5" />
    </symbol>
    <symbol id="s-up" viewBox="0 0 24 24"><path d="M12 20V4M5 11l7-7 7 7" /></symbol>
    <symbol id="s-down" viewBox="0 0 24 24"><path d="M12 4v16m-7-7 7 7 7-7" /></symbol>
    <symbol id="s-delete" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></symbol>
    <symbol id="s-add" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" /></symbol>
    <symbol id="s-save" viewBox="0 0 24 24">
      <path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4" />
    </symbol>
    <symbol id="s-moon" viewBox="0 0 24 24"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" /></symbol>
    <symbol id="s-sun" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </symbol>
    <symbol id="s-tip" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 9a3 3 0 0 1 6 0c0 2.5-3 2-3 5m0 3v.1" />
    </symbol>
  </defs>
</svg>
`;function X(a,e,i=""){let o=a.shadowRoot||a.attachShadow({mode:"open"});o.innerHTML="<style>"+H+i+"</style>"+Z+e;let r=p=>o.getElementById(p);return r("help").onclick=()=>r("guide").showModal(),r("close").onclick=()=>r("guide").close(),r}async function pe(a,e){let i=new URL("./"+a+".gz",import.meta.url),o=await fetch(i,{signal:e,credentials:"omit",mode:"same-origin"});if(!o.ok)throw Error("\u7EC4\u4EF6\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002");let r=await o.arrayBuffer(),p=new Uint8Array(r,0,Math.min(r.byteLength,2));if(p[0]!==31||p[1]!==139)return r;if(!globalThis.DecompressionStream)throw Error("\u8BF7\u4F7F\u7528\u652F\u6301\u89E3\u538B\u7684\u65B0\u7248\u6D4F\u89C8\u5668\u3002");let n=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(n).arrayBuffer()}async function C(a,e){e?.throwIfAborted();let i=new AbortController,o=()=>i.abort();e?.addEventListener("abort",o,{once:!0});let r=setTimeout(()=>i.abort(Error("\u7EC4\u4EF6\u4E0B\u8F7D\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002")),9e4);try{return await Promise.all(a.map(p=>pe(p,i.signal)))}finally{clearTimeout(r),e?.removeEventListener("abort",o),o()}}var b=null,A;async function K(a,e,i,o){if(!globalThis.OffscreenCanvas||!globalThis.WebAssembly||!globalThis.Worker)throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u8FD0\u884C\u672C\u5730 OCR\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u6216 Edge \u91CD\u8BD5\u3002");clearTimeout(A);try{return await ce(a,e,i,o)}finally{b&&(A=setTimeout(P,12e4))}}async function ce(a,e,i,o){let r=()=>new DOMException("\u5DF2\u53D6\u6D88","AbortError");if(o?.aborted)throw r();if(!b){i("\u6B63\u5728\u52A0\u8F7D OCR \xB7 \u9996\u6B21\u7EA6 9.6 MB");let[n,s,d,h]=await C(["ort.wasm","det.onnx","rec.onnx","labels.json"],o);if(o?.aborted)throw r();let x={wasm:n,det:s,rec:d,dict:JSON.parse(new TextDecoder().decode(h))};b={thread:new Worker(new URL("./ocr-worker.js",import.meta.url))},await Y({init:x},[n,s,d],i,o,9e4)}let p=await createImageBitmap(a);if(o?.aborted)throw p.close(),r();return Y({bitmap:p,detail:e},[p],i,o,15e4)}function P(){if(clearTimeout(A),b){let{thread:a}=b;a.terminate(),b=null}}function Y(a,e,i,o,r){return new Promise((p,n)=>{let s=b.thread,d=()=>{clearTimeout(f),o?.removeEventListener("abort",x),s.onmessage=s.onerror=null},h=l=>{d(),P(),n(l)},x=()=>h(new DOMException("\u5DF2\u53D6\u6D88","AbortError")),f=setTimeout(()=>h(Error("\u5904\u7406\u65F6\u95F4\u8FC7\u957F\uFF0C\u5EFA\u8BAE\u7F29\u5C0F\u56FE\u7247\u91CD\u8BD5\u3002")),r);o?.addEventListener("abort",x,{once:!0}),s.onerror=l=>h(Error(l.message||"\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8FD0\u884C\u672C\u5730\u63A8\u7406\u7EBF\u7A0B\u3002")),s.onmessage=({data:l})=>{if(l.note)return i(l.note);if(l.error)return h(new Error(l.error));d(),p(l.result||l.ready)};try{s.postMessage(a,e)}catch(l){h(l)}})}function he(a){let e=[],i=[],o="",r,p=()=>{o.trim()&&e.push(o.trim()),r=null,o=""};for(let n of a){if(!("str"in n))continue;let s=n.transform[4],d=n.transform[5],h=Math.max(1,n.height||Math.abs(n.transform[3]));r&&Math.abs(d-r.y)>Math.max(h,r.h)*.5&&p(),r&&o&&!/\s$/.test(o)&&!/^\s/.test(n.str)&&s-r.right>h*.32&&(o+=" "),o+=n.str,n.str.trim()&&i.push({text:n.str,x:s,y:d,width:n.width,height:h}),r={y:d,h,right:s+n.width},n.hasEOL&&p()}return p(),{text:e.join(`
`),blocks:i}}function L(a,e){return a==="text"||a==="auto"&&!!e?.text.replace(/[\s\u0000\ufffd]+/g,"")}async function k(a,e,i,o=2100,r,p="preview"){r?.throwIfAborted();let n=await a.getPage(e);try{let s=n.getViewport({scale:1});r?.throwIfAborted();let d=p==="ocr"?[]:(await n.getTextContent()).items,h={...he(d),width:s.width,height:s.height};if(r?.throwIfAborted(),L(p,h))return h;let x=Math.min(4,o/Math.max(s.width,s.height)),f=n.getViewport({scale:x});i.width=Math.ceil(f.width),i.height=Math.ceil(f.height);let l=n.render({canvas:i,viewport:f,background:"#fff"}),M=()=>l.cancel();r?.addEventListener("abort",M,{once:!0});try{await l.promise,r?.throwIfAborted()}finally{r?.removeEventListener("abort",M)}return h}finally{n.cleanup()}}var B,S,D,I=class{async fetch({filename:e}){B||(B=C(["pdf-resources"]).then(([o])=>JSON.parse(new TextDecoder().decode(o))).catch(o=>{throw B=null,o}));let i=(await B)[e];if(typeof i!="string")throw Error("\u65E0\u6CD5\u52A0\u8F7D\u8BE5\u6587\u4EF6\u7684\u5B57\u4F53\u6216\u56FE\u7247\u89E3\u7801\u5668\u3002");return Uint8Array.from(atob(i),o=>o.charCodeAt(0))}};async function xe(){D||(D=import(new URL("./pdf.js",import.meta.url).href).then(a=>{S=a}).catch(()=>{throw D=null,Error("PDF \u7EC4\u4EF6\u672A\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u3002")})),await D}async function Q(a){let[e]=await Promise.all([a.arrayBuffer(),xe()]),i=new Worker(new URL("./pdf-reader-worker.js",import.meta.url),{type:"module"}),o,r=async()=>{try{await o?.destroy()}catch{}finally{i.terminate()}};try{return S.GlobalWorkerOptions.workerPort=i,o=S.getDocument({data:new Uint8Array(e),useWorkerFetch:!1,BinaryDataFactory:I,enableXfa:!1,isEvalSupported:!1,disableWorkerRendering:!0,stopAtErrors:!0,maxImageSize:32e6}),{doc:await new Promise((n,s)=>{let d=setTimeout(()=>s(Error("\u8BFB\u53D6 PDF \u8D85\u65F6\uFF0C\u8BF7\u6362\u4E00\u4EFD\u8F83\u5C0F\u7684\u6587\u4EF6\u3002")),3e4);i.onerror=()=>{clearTimeout(d),s(Error("\u8BFB\u53D6 PDF \u65F6\u9047\u5230\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u548C\u6D4F\u89C8\u5668\u3002"))},o.onPassword=()=>{clearTimeout(d),s(Error("\u52A0\u5BC6 PDF \u6682\u4E0D\u652F\u6301\u3002"))},o.promise.then(h=>{clearTimeout(d),n(h)},h=>{clearTimeout(d),s(h)})}),close:r}}catch(p){throw await r(),p}}var _=`<section id="workspace" aria-labelledby="title">
  <div class="row head">
    <slot name="tool-switch"><h2 id="title">\u6587\u5B57\u8BC6\u522B</h2></slot>
    <div class="links">
      <button id="example" class="quiet">\u793A\u4F8B</button>
      <button id="help" class="icon" title="\u4F7F\u7528\u8BF4\u660E" aria-label="\u4F7F\u7528\u8BF4\u660E">
        <svg><use href="#s-tip" /></svg>
      </button>
    </div>
  </div>
  <input
    hidden
    type="file"
    id="picker"
    accept=".pdf,.jpg,.jpeg,.webp,.png,application/pdf,image/png,image/jpeg,image/webp"
  />
  <div class="drop empty" id="drop">
    <button class="upload" id="pick">
      <svg class="art" viewBox="0 0 130 92" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
          <rect
            x="39"
            y="10"
            width="54"
            height="69"
            rx="6"
            fill="currentColor"
            fill-opacity=".09"
            stroke-opacity=".4"
          />
          <path
            stroke-width="2.6"
            d="M28 22V11q0-6 6-6h12m39 0h12q6 0 6 6v11m0 47v11q0 6-6 6H85M46 86H34q-6 0-6-6V69"
          />
          <path stroke-width="3" d="M50 24h22m-22 9h32M50 56h31m-31 9h18" />
          <path d="M20 45h91" stroke-width="3" />
        </g>
      </svg>
      <span id="picktitle">\u9009\u62E9\u56FE\u7247\u6216 PDF</span>
      <span id="pickdesc">JPG\u3001PNG\u3001WebP\u3001PDF \xB7 \u6700\u5927 60 MB</span>
    </button>
    <div id="selection" hidden>
      <div class="file">
        <span class="kind"
          ><svg><use href="#s-file" /></svg
        ></span>
        <div class="meta">
          <div id="filename" class="filename"></div>
          <div class="size" id="fileinfo"></div>
        </div>
        <button id="replace" class="quiet">\u66F4\u6362\u6587\u4EF6</button>
        <button id="clear" class="icon" title="\u6E05\u7A7A" aria-label="\u6E05\u7A7A">
          <svg><use href="#s-delete" /></svg>
        </button>
      </div>
    </div>
  </div>
  <div class="runrow" id="controls" hidden>
    <div class="group">
      <select id="method" aria-label="\u63D0\u53D6\u6A21\u5F0F">
        <option value="auto">\u81EA\u52A8\u63D0\u53D6</option>
        <option value="ocr">\u6574\u9875 OCR</option>
        <option value="text">\u4EC5\u8BFB\u6587\u5B57\u5C42</option>
      </select>
      <small id="methodInfo"></small>
    </div>
    <div class="links">
      <button class="quiet" id="all">\u5904\u7406\u5168\u90E8\u9875</button>
      <button class="primary" id="start">\u8BC6\u522B\u672C\u9875</button>
    </div>
  </div>
  <div id="feedback" hidden>
    <span id="message" role="status" aria-live="polite"></span
    ><button id="cancel" class="quiet" hidden>\u53D6\u6D88</button>
  </div>
  <div class="desk" id="desk" hidden>
    <section class="view">
      <div class="toolbar">
        <span id="previewLabel">\u539F\u56FE</span>
        <div id="paging" hidden>
          <button class="quiet" id="prev" aria-label="\u4E0A\u4E00\u9875">\u2039</button>
          <input type="number" id="pageNo" aria-label="\u9875\u7801" min="1" step="1" value="1" />
          <span id="pageCount"></span>
          <button class="quiet" id="next" aria-label="\u4E0B\u4E00\u9875">\u203A</button>
        </div>
        <button id="png" class="quiet">\u5BFC\u51FA PNG</button>
      </div>
      <button class="surface" id="zoom" aria-label="\u653E\u5927\u67E5\u770B\u539F\u56FE"><canvas id="preview"></canvas></button>
    </section>
    <slot name="divider"></slot>
    <section class="view">
      <div class="toolbar">
        <strong id="methodLabel">\u672C\u9875\u6587\u5B57</strong>
        <div class="links">
          <small id="chars"></small><button class="quiet" id="copyText">\u590D\u5236</button>
        </div>
      </div>
      <textarea
        spellcheck="false"
        autocomplete="off"
        id="out"
        aria-label="\u672C\u9875\u63D0\u53D6\u6587\u5B57"
        placeholder="\u6587\u5B57\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6821\u5BF9\u4FEE\u6539\u3002"
      ></textarea>
    </section>
  </div>
  <div class="export" id="exportbar" hidden>
    <span id="saved"></span>
    <div class="links">
      <button id="json" class="quiet">\u5BFC\u51FA JSON</button>
      <button id="txt" class="quiet">\u5BFC\u51FA TXT</button>
    </div>
  </div>
</section>
<dialog id="guide" aria-labelledby="guideTitle">
  <div class="row">
    <h2 id="guideTitle">\u6587\u5B57\u8BC6\u522B\u8BF4\u660E</h2>
    <button class="icon" id="close" aria-label="\u5173\u95ED\u8BF4\u660E">
      <svg><use href="#s-delete" /></svg>
    </button>
  </div>
  <p>\u6587\u4EF6\u53EA\u5728\u672C\u673A\u5904\u7406\u3002\u56FE\u7247\u9650 2400 \u4E07\u50CF\u7D20\uFF0C\u52A0\u5BC6 PDF \u6682\u4E0D\u652F\u6301\u3002</p>
  <h3>\u8BC6\u522B</h3>
  <p>
    \u81EA\u52A8\u63D0\u53D6\u4F18\u5148\u8BFB\u53D6\u6587\u5B57\u5C42\uFF0C\u626B\u63CF\u9875\u624D\u52A0\u8F7D PP-OCRv6 Tiny\uFF0C\u9996\u6B21\u7EA6 9.6 MB\u3002\u56FE\u6587\u6DF7\u6392\u6216\u4E71\u7801\u53EF\u9009\u201C\u6574\u9875
    OCR\u201D\u3002\u201C\u4EC5\u8BFB\u6587\u5B57\u5C42\u201D\u4E0D\u52A0\u8F7D\u6A21\u578B\u3002
  </p>
  <p>\u6279\u91CF\u6700\u591A 50 \u9875\uFF0C\u8DF3\u8FC7\u5DF2\u7F16\u8F91\u9875\u3002\u5C0F\u5B57\u3001\u624B\u5199\u548C\u591A\u680F\u6392\u7248\u5EFA\u8BAE\u6838\u5BF9\u3002</p>
  <h3>\u5BFC\u51FA</h3>
  <p>
    PNG \u4FDD\u5B58\u5F53\u524D\u9884\u89C8\u3002TXT \u6C47\u603B\u5DF2\u5904\u7406\u9875\u3002JSON \u53E6\u542B\u539F\u59CB\u6587\u5B57\u5757\u548C\u4F4D\u7F6E\uFF0C\u624B\u52A8\u4FEE\u6539\u4E0D\u6539\u53D8\u5750\u6807\u3002OCR
    \u4EE5\u56FE\u7247\u5DE6\u4E0A\u89D2\u4E3A\u539F\u70B9\uFF0C\u6587\u5B57\u5C42\u4F7F\u7528 PDF \u539F\u59CB\u5750\u6807\u3002
  </p>
  <p>
    <a class="quiet" href="/libs/workbench/v1/NOTICE.txt" target="_blank" rel="noopener noreferrer"
      >\u6A21\u578B\u4E0E\u5F00\u6E90\u8BB8\u53EF \u2197</a
    >
  </p>
</dialog>
<dialog id="viewer" aria-label="\u653E\u5927\u9884\u89C8">
  <button id="exitZoom" class="icon" aria-label="\u5173\u95ED\u9884\u89C8">
    <svg><use href="#s-delete" /></svg></button
  ><canvas id="full"></canvas>
</dialog>
`;var ee=`.desk {
  scroll-margin-bottom: 64px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}
.view {
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 11px;
  border: 1px solid var(--edge);
}
.file {
  border: 0;
}
.toolbar,
.runrow,
.group,
.export,
#paging {
  display: flex;
  align-items: center;
  gap: 8px;
}
.toolbar,
.runrow,
.export {
  justify-content: space-between;
  flex-wrap: wrap;
}
.toolbar {
  padding: 5px 12px;
  border-bottom: 1px solid var(--edge);
  font-size: 14px;
  min-height: 52px;
}
.runrow {
  margin-top: 16px;
  gap: 12px;
}
.group select {
  font-size: 14px;
  width: auto;
  flex: none;
}
.group {
  gap: 12px;
  flex: 1;
}
small,
#saved {
  font-size: 13px;
  color: var(--muted);
}
#paging .quiet {
  font: 24px/1 system-ui;
  width: 36px;
}
#pageNo {
  width: 56px;
  border: 1px solid var(--edge);
  text-align: center;
  border-radius: 6px;
  background: var(--paper);
  font-size: 16px;
  min-height: 34px;
  appearance: textfield;
}
#pageNo::-webkit-inner-spin-button {
  display: none;
}
#paging {
  gap: 4px;
}
.surface,
textarea {
  width: 100%;
  border: 0;
  flex: 1 1 auto;
  min-height: 310px;
  height: clamp(310px, 46vh, 650px);
}
.surface {
  background: var(--surface);
  position: relative;
  cursor: zoom-in;
  display: grid;
  place-items: center;
}
#preview {
  position: absolute;
  max-width: calc(100% - 20px);
  max-height: calc(100% - 20px);
  box-shadow: 0 0 4px #0002;
  background: white;
}
textarea {
  display: block;
  resize: vertical;
  color: var(--text);
  font:
    15px/1.75 -apple-system,
    BlinkMacSystemFont,
    'PingFang SC',
    sans-serif;
  padding: 13px 15px;
  background: var(--paper);
  tab-size: 4;
}
textarea::placeholder {
  color: var(--muted);
}
textarea:focus-visible,
.surface:focus-visible {
  outline-offset: -3px;
}
.export {
  margin-top: 10px;
  font-size: 14px;
}
#message {
  overflow-wrap: anywhere;
}
#feedback {
  padding: 8px 12px;
  min-height: 40px;
  font-size: 14px;
  margin: 14px 0;
}
#feedback .quiet {
  min-height: 32px;
}
#viewer {
  padding: 0;
  max-width: 94vw;
  max-height: 92dvh;
  width: max-content;
  position: fixed;
  overflow: auto;
}
#full {
  display: block;
  max-width: none;
  background: white;
}
#exitZoom {
  position: sticky;
  top: 10px;
  left: 12px;
  z-index: 2;
  color: var(--text);
  background: var(--paper);
  box-shadow: 0 1px 7px #0002;
}
#full {
  margin-top: -40px;
}
@media (max-width: 900px) {
  .desk {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .surface {
    height: 200px;
    min-height: 180px;
  }
  .toolbar {
    min-height: 46px;
  }
  textarea {
    min-height: 195px;
    height: 30vh;
  }
  .group {
    flex: 1 1 100%;
  }
  .runrow .links {
    width: 100%;
    justify-content: end;
  }
  .export .links {
    margin-left: auto;
  }
}
@media (max-width: 480px) {
  .toolbar {
    padding: 3px 7px;
    gap: 3px;
  }
  textarea,
  .group select {
    font-size: 16px;
  }
  .group {
    gap: 8px;
  }
  #paging {
    gap: 2px;
  }
  #pageNo {
    width: 43px;
  }
  .runrow .links > * {
    flex: auto;
  }
  .view .quiet {
    padding-inline: 6px;
  }
  .desk {
    margin-top: 12px;
  }
  .group small {
    font-size: 12px;
  }
  .file .meta {
    max-width: calc(100% - 113px);
  }
  .export {
    gap: 0;
  }
  #methodLabel {
    font-size: 14px;
  }
  .toolbar #previewLabel:has(+ #paging:not([hidden])) {
    display: none;
  }
}
`;function ge(){let a=document.createElement("canvas");a.width=1180,a.height=640;let e=a.getContext("2d");return e.fillStyle="#fff",e.fillRect(0,0,a.width,a.height),e.fillStyle="#0b6551",e.fillRect(72,80,7,64),e.font='600 55px "PingFang SC","Microsoft Yahei",sans-serif',e.fillText("\u6587\u6863\u8BC6\u522B\u6D4B\u8BD5",108,132),e.fillStyle="#1b3039",e.font='42px "PingFang SC","Microsoft Yahei",sans-serif',["\u4F1A\u8BAE\u65E5\u671F 2026\u5E7412\u670831\u65E5","\u8D44\u6599\u7F16\u53F7 OCR 2026","\u672C\u9875\u5305\u542B\u4E2D\u6587\u3001\u82F1\u6587\u548C\u6570\u5B57\u3002","\u5BFC\u51FA\u524D\uFF0C\u8BF7\u6838\u5BF9\u8BC6\u522B\u7ED3\u679C\u3002"].forEach((i,o)=>e.fillText(i,75,245+o*91)),new Promise((i,o)=>a.toBlob(r=>r?i(new File([r],"\u6587\u5B57\u8BC6\u522B\u793A\u4F8B.png",{type:"image/png"})):o(Error("\u793A\u4F8B\u521B\u5EFA\u5931\u8D25\u3002")),"image/png"))}function te(a,e){let i=document.createElement("a"),o=URL.createObjectURL(a);i.href=o,i.download=e,i.click(),setTimeout(()=>URL.revokeObjectURL(o),3e4)}function oe(a,e){e.width=a.width,e.height=a.height,e.getContext("2d").drawImage(a,0,0)}async function fe(a,e){let i=await createImageBitmap(a,{imageOrientation:"from-image"});try{let{width:o,height:r}=i;if(o*r>24e6)throw Error("\u56FE\u7247\u8D85\u8FC7 2400 \u4E07\u50CF\u7D20\uFF0C\u8BF7\u5148\u7F29\u5C0F\u5C3A\u5BF8\u3002");let p=Math.min(1,4096/Math.max(o,r));e.width=Math.max(1,Math.round(o*p)),e.height=Math.max(1,Math.round(r*p));let n=e.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,e.width,e.height),n.imageSmoothingQuality="high",n.drawImage(i,0,0,e.width,e.height)}finally{i.close()}}function ie(a){let e=String(a?.message||"");return/[\u4e00-\u9fa5]/.test(e)?e:a?.name==="InvalidPDFException"?"PDF \u7ED3\u6784\u6709\u8BEF\uFF0C\u8BF7\u786E\u8BA4\u539F\u6587\u4EF6\u53EF\u4EE5\u6B63\u5E38\u6253\u5F00\u3002":/fetch|network|import|load|offline/i.test(e)?"\u52A0\u8F7D\u7EC4\u4EF6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u5E76\u91CD\u8BD5\u3002":"\u672A\u80FD\u5904\u7406\u8FD9\u4E2A\u6587\u4EF6\u3002\u8BF7\u786E\u8BA4\u6587\u4EF6\u5B8C\u6574\uFF0C\u6216\u4F7F\u7528\u65B0\u7248 Chrome \u6216 Edge \u91CD\u8BD5\u3002"}function Ae(a){let e=X(a,_,ee),i=new Map,o=e("preview"),r=e("out"),p,n,s=1,d=0,h,x,f=!1,l=(t,c=!1)=>{e("message").textContent=t,e("feedback").hidden=!t,e("feedback").classList.toggle("error",c)},M=()=>!a.closest("[hidden]"),re=()=>[...i.values()].some(t=>t.edited),N=()=>!re()||confirm("\u5F53\u524D\u6587\u6863\u6709\u624B\u52A8\u4FEE\u6539\u7684\u6587\u5B57\u3002\u786E\u8BA4\u653E\u5F03\u672A\u5BFC\u51FA\u7684\u4FEE\u6539\u5417\uFF1F");function v(){let t=i.get(s);e("chars").textContent=r.value.length+" \u5B57\u7B26",e("saved").textContent=d>1?"\u5DF2\u5904\u7406 "+i.size+" / "+d+" \u9875":"",e("copyText").disabled=!r.value,e("txt").disabled=e("json").disabled=!i.size,e("methodLabel").textContent=t?(t.method==="ocr"?"OCR \u7ED3\u679C":"\u539F\u59CB\u6587\u5B57\u5C42")+(t.edited?" \xB7 \u5DF2\u7F16\u8F91":""):"\u672C\u9875\u6587\u5B57",e("prev").disabled=s<=1,e("next").disabled=s>=d,e("pageNo").value=s,e("pageNo").max=d,e("pageCount").textContent="/ "+d,e("png").textContent="\u5BFC\u51FA PNG"}function w(){let t=!!p;for(let m of["controls","selection","desk","exportbar"])e(m).hidden=!t;e("pick").hidden=e("example").hidden=t,e("drop").classList.toggle("empty",!t),e("paging").hidden=d<=1,e("previewLabel").textContent=n?"\u9884\u89C8":"\u539F\u56FE",e("method").hidden=!n,e("all").hidden=d<=1||d>50,t&&(e("filename").textContent=p.name,e("fileinfo").textContent=(f?"\u5185\u7F6E\u793A\u4F8B \xB7 ":"")+(n?d+" \u9875 \xB7 ":"")+(p.size/1e6).toFixed(2)+" MB");let c=n?e("method").value:"ocr";e("start").textContent=c==="text"?"\u63D0\u53D6\u672C\u9875":n?"\u5904\u7406\u672C\u9875":"\u8BC6\u522B\u6587\u5B57",e("methodInfo").hidden=d<=50,e("methodInfo").textContent=d>50?"\u8D85\u8FC7 50 \u9875\uFF0C\u8BF7\u9010\u9875\u5904\u7406":"",r.value=i.get(s)?.text||"",r.readOnly=!i.has(s),v()}async function z(t=!1){let c=n;n=null,p=null,h=null,s=1,d=0,f=!1,i.clear(),o.width=o.height=1,t||P(),w(),c&&await c.close()}function U(t,c){for(let m of["drop","controls","example","desk","exportbar"])e(m).inert=t;e("cancel").hidden=!(c&&t),e("workspace").setAttribute("aria-busy",String(t))}async function T(t,c=!1){if(!x){x=new AbortController,U(!0,c);try{await t(x.signal)}catch(m){x.signal.aborted||m.name==="AbortError"?l("\u5DF2\u505C\u6B62\u5904\u7406\uFF0C\u5DF2\u5B8C\u6210\u7684\u9875\u4ECD\u53EF\u5BFC\u51FA\u3002"):l(ie(m),!0)}finally{U(!1),x=null,v()}}}function j(t,c=!1){if(!(!t||x)){if(!/\.(pdf|png|jpe?g|webp)$/i.test(t.name))return l("\u8BF7\u9009\u62E9 JPG\u3001PNG\u3001WebP \u6216 PDF\u3002",!0);if(!t.size||t.size>6e7)return l("\u6587\u4EF6\u4E0D\u80FD\u4E3A\u7A7A\u6216\u8D85\u8FC7 60 MB\u3002",!0);N()&&T(async m=>{await z(!0),l("\u6B63\u5728\u6253\u5F00\u6587\u4EF6\u2026");try{/\.pdf$/i.test(t.name)?(n=await Q(t),d=n.doc.numPages,h=await k(n.doc,1,o,2100,m)):(await fe(t,o),d=1),p=t,f=c,e("method").value="auto",l(""),w()}catch(g){throw await z(),g}})}}e("method").onchange=()=>{l(""),w()},e("cancel").onclick=()=>x?.abort(),e("clear").onclick=()=>{N()&&T(async()=>{await z(),l("")})},e("example").onclick=async()=>{try{j(await ge(),!0)}catch(t){l(ie(t),!0)}},e("replace").onclick=e("pick").onclick=()=>e("picker").click(),e("picker").onchange=t=>{j(t.target.files[0]),t.target.value=""},e("drop").ondragover=t=>{t.preventDefault(),e("drop").classList.add("dragging")},e("drop").ondragleave=()=>e("drop").classList.remove("dragging"),e("drop").ondrop=t=>{t.preventDefault(),e("drop").classList.remove("dragging"),t.dataTransfer.files.length!==1?l("\u4E00\u6B21\u8BF7\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6\u3002",!0):j(t.dataTransfer.files[0])};function F(t){if(!(!n||x)){if(!Number.isInteger(t)||t<1||t>d||t===s){v();return}T(async c=>{l("\u6B63\u5728\u8BFB\u53D6\u7B2C "+t+" \u9875\u2026");let m=document.createElement("canvas"),g=await k(n.doc,t,m,2100,c);oe(m,o),s=t,h=g,w(),l("")})}}e("prev").onclick=()=>F(s-1),e("next").onclick=()=>F(s+1),e("pageNo").onchange=t=>F(Number(t.target.value)),e("pageNo").onkeydown=t=>{t.key==="Enter"&&t.target.blur()},r.oninput=()=>{let t=i.get(s);t&&(t.text=r.value,t.edited=t.text!==t.original,v())};function G(t){!p||x||!t&&i.get(s)?.edited&&!confirm("\u91CD\u65B0\u5904\u7406\u4F1A\u6539\u5199\u672C\u9875\u624B\u52A8\u4FEE\u6539\u7684\u6587\u5B57\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F")||T(async c=>{let m=document.createElement("canvas"),g=n?e("method").value:"ocr",y=0,E=0,ae=t?1:s,ne=t?d:s;for(let u=ae;u<=ne;u++){if(t&&i.get(u)?.edited){y++;continue}c.throwIfAborted();let V=se=>l((t?"\u7B2C "+u+" / "+d+" \u9875 \xB7 ":"")+se);V("\u6B63\u5728\u63D0\u53D6\u6587\u5B57");let O=u===s,$=O?h:await k(n.doc,u,m,2100,c,g),R=L(g,$),q=R?$:await K(O?o:m,!0,V,c);c.throwIfAborted(),q.text||E++,i.set(u,{page:u,method:R?"text":"ocr",coordinates:R?"pdf-user-space":"image-pixels-top-left",...q,original:q.text,edited:!1}),O?w():v()}if(t){let u=[];y&&u.push(y+" \u9875\u4FDD\u7559\u624B\u52A8\u4FEE\u6539"),E&&u.push(E+" \u9875\u672A\u63D0\u53D6\u5230\u6587\u5B57"),l(u.join("\uFF0C"))}else l(E?g==="text"?"\u672C\u9875\u6CA1\u6709\u6587\u5B57\u5C42\uFF0C\u53EF\u8BD5\u8BD5\u6574\u9875 OCR\u3002":"\u672A\u8BC6\u522B\u5230\u6587\u5B57\uFF0C\u8BF7\u68C0\u67E5\u6E05\u6670\u5EA6\u548C\u65B9\u5411\u3002":"");M()&&e("desk").scrollIntoView({block:"nearest"})},!0)}e("start").onclick=()=>G(!1),e("all").onclick=()=>G(!0);let W=()=>p.name.replace(/\.[^.]+$/,"");e("png").onclick=()=>{let t=W()+"-"+s+".png";o.toBlob(c=>c?te(c,t):l("\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002",!0),"image/png")},e("zoom").onclick=()=>{oe(o,e("full")),e("viewer").showModal(),e("viewer").scrollTop=e("viewer").scrollLeft=0},e("exitZoom").onclick=()=>e("viewer").close(),e("viewer").onclick=t=>{t.target===e("viewer")&&e("viewer").close()},e("viewer").onclose=()=>{e("full").width=e("full").height=1};function J(t){let c=[...i.values()].sort((g,y)=>g.page-y.page);if(!c.length)return;let m=t?JSON.stringify({pages:c},null,2):c.map(g=>g.text).join(`

`);te(new Blob([m],{type:t?"application/json;charset=utf-8":"text/plain;charset=utf-8"}),W()+(t?".json":".txt"))}e("txt").onclick=()=>J(!1),e("json").onclick=()=>J(!0),e("copyText").onclick=async()=>{try{await navigator.clipboard.writeText(r.value),l("\u5DF2\u590D\u5236\u672C\u9875\u6587\u5B57\u3002")}catch{r.focus(),r.select(),l("\u65E0\u6CD5\u81EA\u52A8\u590D\u5236\u3002\u5DF2\u9009\u4E2D\u6587\u5B57\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\u3002",!0)}},window.addEventListener("pagehide",t=>{x?.abort(),t.persisted||z()}),w()}export{Ae as mount};
