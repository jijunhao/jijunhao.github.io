/*! Component versions and licenses: ./NOTICE.txt */
var S=`<section id="workspace" aria-labelledby="title">
  <div class="row head">
    <slot name="tool-switch"></slot>
    <h2 id="title">PDF \u538B\u7F29</h2>
    <div class="links">
      <button id="example" class="quiet">\u793A\u4F8B</button
      ><button id="help" class="icon" title="\u4F7F\u7528\u8BF4\u660E" aria-label="\u4F7F\u7528\u8BF4\u660E">
        <svg><use href="#s-tip" /></svg>
      </button>
    </div>
  </div>
  <input hidden type="file" id="picker" />
  <div id="drop" class="drop">
    <button id="pick" class="upload">
      <svg class="art" viewBox="0 0 130 92" aria-hidden="true" fill="none">
        <ellipse cx="63" cy="83" rx="44" ry="4" fill="currentColor" opacity=".10" />
        <g transform="rotate(-12 60 46)">
          <rect
            x="34"
            y="12"
            width="56"
            height="65"
            rx="6"
            fill="currentColor"
            fill-opacity=".15"
            stroke="currentColor"
            stroke-opacity=".48"
          />
        </g>
        <path
          d="M51 7h27l16 16v47q0 6-6 6H51q-6 0-6-6V13q0-6 6-6Z"
          fill="var(--surface)"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="M78 7v11q0 5 5 5h11M56 35h26m-26 9h18M56 53h8"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="91" cy="65" r="17" fill="var(--accent)" stroke="var(--surface)" stroke-width="3" />
        <path d="M84 65h14m-7-7v14" stroke="var(--inverse)" stroke-linecap="round" stroke-width="2.4" />
      </svg>
      <span id="picktitle"></span><span id="pickdesc"></span>
    </button>
    <div id="selection" hidden>
      <ol id="files"></ol>
      <div class="row manage">
        <button id="more" class="quiet">
          <svg><use href="#s-add" /></svg><span id="moretext">\u6DFB\u52A0\u6587\u4EF6</span></button
        ><span id="total"></span><button id="clear" class="quiet">\u6E05\u7A7A</button>
      </div>
    </div>
  </div>
  <form id="options">
    <fieldset id="levels">
      <legend>\u538B\u7F29\u65B9\u5F0F</legend>
      <div class="choices">
        <label><input type="radio" name="mode" value="safe" /><span>\u4EC5\u4F18\u5316\u7ED3\u6784</span></label>
        <label><input type="radio" name="mode" value="balanced" checked /><span>\u5747\u8861</span></label>
        <label><input type="radio" name="mode" value="small" /><span>\u66F4\u5C0F\u4F53\u79EF</span></label>
      </div>
    </fieldset>
    <div class="options" id="conversion" hidden>
      <label
        >\u8F93\u51FA\u683C\u5F0F<select id="format">
          <option value="jpeg">JPG</option>
          <option value="png">PNG</option>
          <option value="webp">WebP</option>
        </select></label
      >
      <label
        >\u6700\u957F\u8FB9<select id="long">
          <option value="0">\u4FDD\u6301\u539F\u5C3A\u5BF8</option>
          <option>2560</option>
          <option>1920</option>
          <option>1280</option>
          <option>800</option>
          <option>480</option>
        </select></label
      >
      <label id="qualitybox"
        ><span>\u8D28\u91CF <output id="qout">85%</output></span
        ><input id="quality" type="range" min="35" max="100" value="85"
      /></label>
    </div>
    <div class="options" id="paperbox" hidden>
      <label
        >\u9875\u9762\u5C3A\u5BF8<select id="paper">
          <option value="a4">A4 \xB7 \u81EA\u52A8\u6A2A\u7AD6\u6392</option>
          <option value="original">\u9002\u5E94\u56FE\u7247\u6BD4\u4F8B</option>
        </select></label
      >
    </div>
    <div class="row actions" id="submitRow">
      <button type="submit" id="start" class="primary">\u5F00\u59CB\u538B\u7F29</button>
    </div>
  </form>
  <div role="status" aria-live="polite" id="feedback" hidden>
    <span id="message"></span><button id="cancel" class="quiet" hidden>\u53D6\u6D88</button>
  </div>
  <div id="result" tabindex="-1" hidden>
    <div><strong id="gain"></strong><span id="weight"></span></div>
    <div class="links">
      <a id="source" class="quiet" hidden>\u4E0B\u8F7D\u793A\u4F8B\u539F\u4EF6</a
      ><a class="primary" id="download" download
        ><svg><use href="#s-save" /></svg><span>\u4E0B\u8F7D\u6587\u4EF6</span></a
      >
    </div>
  </div>
</section>
<dialog id="guide" aria-labelledby="helpTitle">
  <div class="row">
    <h2 id="helpTitle">\u4F7F\u7528\u8BF4\u660E</h2>
    <button id="close" class="icon" aria-label="\u5173\u95ED\u8BF4\u660E">
      <svg><use href="#s-delete" /></svg>
    </button>
  </div>
  <p>\u6587\u4EF6\u53EA\u5728\u672C\u673A\u5904\u7406\u3002\u6BCF\u6B21\u6700\u591A 20 \u4EFD\uFF0C\u5171 60 MB\u3002</p>
  <section data-topic="compress">
    <h3>PDF \u538B\u7F29</h3>
    <p>
      \u4EC5\u4F18\u5316\u7ED3\u6784\u4F1A\u4FDD\u7559\u56FE\u7247\u3002\u5747\u8861\u548C\u66F4\u5C0F\u4F53\u79EF\u4F1A\u5C1D\u8BD5\u91CD\u538B RGB \u56FE\u7247\uFF0C\u6700\u957F\u8FB9\u5206\u522B\u4E3A 2200 \u548C 1500
      \u50CF\u7D20\u3002\u900F\u660E\u8499\u7248\u7B49\u7279\u6B8A\u56FE\u7247\u4F1A\u8DF3\u8FC7\u3002\u6587\u4EF6\u6CA1\u6709\u53D8\u5C0F\u65F6\u4FDD\u7559\u539F\u4EF6\u3002
    </p>
  </section>
  <section data-topic="merge">
    <h3>\u5408\u5E76\u4E0E\u63D0\u53D6</h3>
    <p>
      \u7559\u7A7A\u9009\u5168\u90E8\u9875\uFF0C\u586B 3,1-2
      \u53EF\u4EE5\u8C03\u6574\u987A\u5E8F\u3002\u7528\u7BAD\u5934\u8C03\u6574\u6587\u4EF6\u987A\u5E8F\u3002\u4E66\u7B7E\u548C\u5185\u90E8\u8DF3\u8F6C\u53EF\u80FD\u4E22\u5931\uFF0C\u63D0\u53D6\u9875\u9762\u4E0D\u80FD\u7528\u4E8E\u8131\u654F\u3002
    </p>
  </section>
  <p data-topic="compress merge">\u6BCF\u4EFD PDF \u548C\u6700\u7EC8\u6587\u4EF6\u6700\u591A 300 \u9875\u3002\u52A0\u5BC6\u3001\u7B7E\u540D\u548C\u4EA4\u4E92\u8868\u5355\u6682\u4E0D\u652F\u6301\u3002</p>
  <p data-topic="image album">
    \u652F\u6301\u9759\u6001 JPG\u3001PNG \u548C WebP\uFF0C\u5355\u56FE\u6700\u591A 2400 \u4E07\u50CF\u7D20\u3002JPG \u900F\u660E\u533A\u57DF\u4F1A\u8F6C\u4E3A\u767D\u5E95\u3002
  </p>
  <p data-topic="image">\u53EA\u7F29\u5C0F\uFF0C\u4E0D\u653E\u5927\u3002\u5BFC\u51FA\u4E0D\u4FDD\u7559\u539F\u59CB\u5143\u6570\u636E\u3002</p>
  <p data-topic="album">\u6BCF\u5F20\u56FE\u7247\u5355\u72EC\u4E00\u9875\uFF0C\u6309\u767D\u5E95 JPG \u5D4C\u5165\uFF0C\u6700\u957F\u8FB9\u4E0D\u8D85\u8FC7 3200 \u50CF\u7D20\u3002</p>
  <p>
    <a class="quiet" href="/libs/workbench/v1/NOTICE.txt" target="_blank" rel="noopener noreferrer"
      >\u5F00\u6E90\u8BB8\u53EF \u2197</a
    >
  </p>
</dialog>
`;var T=`/* Kept in the panel's shadow tree so Matery input, grid and SVG rules stay intact. */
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
  :host([data-ready]) #title {
    display: none;
  }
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
@media (max-width: 370px) {
  #help svg {
    display: block;
  }
}

@media (max-width: 992px) and (min-height: 510px) {
  .row.head {
    position: sticky;
    top: var(--header, 56px);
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
    scroll-margin-top: calc(var(--header, 56px) + 60px);
  }
}
`;var U=`<svg class="icons" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
`;function A(x,k,e=""){let g=x.shadowRoot||x.attachShadow({mode:"open"});g.innerHTML="<style>"+T+e+"</style>"+U+k;let a=u=>g.getElementById(u);return a("help").onclick=()=>a("guide").showModal(),a("close").onclick=()=>a("guide").close(),a}function ee(x,k){let e=A(x,S),g={compress:{title:"PDF \u538B\u7F29",label:"\u5F00\u59CB\u538B\u7F29"},merge:{title:"\u5408\u5E76\u4E0E\u63D0\u53D6 PDF",label:"\u751F\u6210 PDF",many:!0},album:{title:"\u56FE\u7247\u8F6C PDF",label:"\u751F\u6210 PDF",many:!0,images:!0},image:{title:"\u56FE\u7247\u8F6C\u6362",label:"\u8F6C\u6362\u56FE\u7247",images:!0}},a=k==="pdf"?"compress":k,u=null,B,y,M,P=[],d=()=>P,v=t=>t<1e3?t+" B":t<1e6?+(t/1e3).toFixed(2)+" KB":+(t/1e6).toFixed(2)+" MB",L=()=>d().reduce((t,i)=>t+i.file.size,0),E=()=>e("options").elements.mode.value,F=t=>'<svg aria-hidden="true"><use href="#s-'+t+'"/></svg>';function c(t="",i=!1){e("feedback").hidden=!t,e("message").textContent=t,e("feedback").classList.toggle("error",i)}function h(){for(let t of[y,M])t&&URL.revokeObjectURL(t);y=M=null,e("source").removeAttribute("href"),e("download").removeAttribute("href"),e("result").hidden=!0,c()}function D(t){for(let i of[e("options"),e("selection"),e("pick"),e("example")])i.inert=t;e("cancel").hidden=!t,e("workspace").setAttribute("aria-busy",String(t)),e("start").disabled=t||!d().length}function z(){clearTimeout(B),u&&u.terminate(),u=null,D(!1)}function w(t){z(),c(t,!0),x.closest("[hidden]")||e("feedback").scrollIntoView({block:"nearest"})}e("cancel").onclick=()=>{z(),c("\u5DF2\u53D6\u6D88\uFF0C\u539F\u6587\u4EF6\u6CA1\u6709\u6539\u52A8\u3002")};function G(){e("qualitybox").hidden=e("format").value==="png",e("qout").textContent=e("quality").value+"%"}function m(t,i,n){let o=document.createElement(t);return i&&(o.className=i),n&&(o.textContent=n),o}function N(t,i){let n=m("div","tools");for(let[o,s,r]of[["up","\u4E0A\u79FB",-1],["down","\u4E0B\u79FB",1],["delete","\u79FB\u9664",0]]){if(r&&!g[a].many)continue;let p=m("button","icon");p.innerHTML=F(o),p.title=s,p.setAttribute("aria-label",s+" "+t.file.name),p.type="button",p.dataset.act=o,p.disabled=!!r&&(i+r<0||i+r>=d().length),p.onclick=()=>{let l=d();if(r?[l[i],l[i+r]]=[l[i+r],l[i]]:l.splice(i,1),h(),q(),!l.length){e("pick").focus();return}let b=e("files").children[Math.min(l.length-1,i+r)];(b.querySelector('[data-act="'+o+'"]:enabled')||b.querySelector("button:enabled"))?.focus({preventScroll:!0})},n.append(p)}return n}function q(){let t=g[a],i=d();e("files").replaceChildren(),e("pick").hidden=!!i.length,e("selection").hidden=!i.length,e("drop").classList.toggle("empty",!i.length),e("moretext").textContent=t.many?"\u7EE7\u7EED\u6DFB\u52A0":"\u66F4\u6362\u6587\u4EF6",e("example").hidden=!!i.length,e("start").disabled=!i.length,e("submitRow").hidden=!i.length&&a==="merge",e("total").textContent=t.many?i.length+" \u4EFD \xB7 "+v(L()):"";for(let[n,o]of i.entries()){let s=m("li","file"),r=m("span","kind"),p=m("div","meta");if(r.innerHTML=F(t.images?"img":"file"),p.append(m("div","filename",o.file.name),m("div","size",(o.sample?"\u5185\u7F6E\u793A\u4F8B \xB7 ":"")+v(o.file.size))),s.append(r,p),a==="merge"){let l=m("input","range");l.placeholder="\u5168\u90E8\u9875\uFF0C\u4F8B 1,3-5",l.value=o.range,l.setAttribute("aria-label","\u7B2C "+(n+1)+" \u4EFD PDF \u7684\u9875\u7801"),l.maxLength=1200,l.autocomplete="off",l.oninput=()=>{o.range=l.value,h()},s.append(l)}s.append(N(o,n)),e("files").append(s)}G()}function J(){let t=g[a];e("levels").hidden=a!=="compress",e("conversion").hidden=a!=="image",e("paperbox").hidden=a!=="album",e("title").textContent=t.title,e("start").textContent=t.label;for(let i of e("guide").querySelectorAll("[data-topic]"))i.hidden=!i.dataset.topic.split(" ").includes(a);e("picker").multiple=!!t.many,e("picker").accept=t.images?".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp":".pdf,application/pdf",e("picktitle").textContent=t.images?"\u9009\u62E9\u56FE\u7247":"\u9009\u62E9 PDF",e("pickdesc").textContent=(t.images?"JPG\u3001PNG\u3001WebP \xB7 ":"")+(t.many?"\u6700\u591A 20 \u4EFD \xB7 \u5171 60 MB":"\u6700\u5927 60 MB"),q()}e("options").oninput=()=>{h(),G()},e("clear").onclick=()=>{P=[],h(),q(),e("pick").focus()},e("more").onclick=e("pick").onclick=()=>e("picker").click();function C(t,i=!1){if(!t.length||u)return;let{many:n,images:o}=g[a],s=n?[...d()]:[];if(!n&&t.length!==1)return c("\u6B64\u5DE5\u5177\u4E00\u6B21\u5904\u7406\u4E00\u4EFD\u6587\u4EF6\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002",!0);if(s.length+t.length>20)return c("\u6700\u591A\u540C\u65F6\u5904\u7406 20 \u4EFD\u6587\u4EF6\u3002",!0);for(let r of t){if(!r.size)return c("\u4E0D\u80FD\u5904\u7406\u7A7A\u6587\u4EF6\u3002",!0);if(!(o?/\.(png|jpe?g|webp)$/i:/\.pdf$/i).test(r.name))return c(o?"\u8BF7\u9009\u62E9 JPG\u3001PNG \u6216 WebP \u6587\u4EF6\u3002":"\u8BF7\u53EA\u9009\u62E9 PDF \u6587\u4EF6\u3002",!0);s.push({file:r,sample:i,range:""})}if(s.reduce((r,p)=>r+p.file.size,0)>6e7)return c("\u6587\u4EF6\u603B\u5927\u5C0F\u8D85\u8FC7 60 MB\uFF0C\u8BF7\u51CF\u5C11\u6587\u4EF6\u6570\u91CF\u6216\u6362\u7528\u8F83\u5C0F\u7684\u6587\u4EF6\u3002",!0);h(),P=s,q()}e("picker").onchange=t=>{C([...t.target.files]),t.target.value=""};let f=e("drop");f.ondragover=t=>{t.preventDefault(),f.classList.add("dragging")},f.ondragleave=()=>f.classList.remove("dragging"),f.ondrop=t=>{t.preventDefault(),f.classList.remove("dragging"),C([...t.dataTransfer.files])};function O(t){let i=L(),n=t.blob.size,o=d()[0],s=o.file.name,r=s.replace(/\.[^.]+$/,""),p=e("format").value==="jpeg"?"jpg":e("format").value,l={compress:r+"-\u538B\u7F29.pdf",merge:d().length>1?"\u5408\u5E76\u6587\u6863.pdf":r+"-\u63D0\u53D6.pdf",album:"\u56FE\u7247\u5408\u96C6.pdf",image:r+"-\u8F6C\u6362."+p}[a];y=URL.createObjectURL(t.blob),e("download").href=y,e("download").download=t.same?s:l,e("download").querySelector("span").textContent=t.same?"\u4E0B\u8F7D\u539F\u4EF6":"\u4E0B\u8F7D"+(a==="image"?"\u56FE\u7247":" PDF"),e("source").hidden=!o.sample||t.same||d().length!==1,e("source").hidden||(M=URL.createObjectURL(o.file),e("source").href=M,e("source").download=s);let b=a==="image"?t.shape+" \u50CF\u7D20":t.count+" \u9875";if(a==="compress"){let j=(1-n/i)*100;b=t.same?"\u4F53\u79EF\u672A\u51CF\u5C0F":j<.1?"\u8282\u7701\u4E0D\u8DB3 0.1%":"\u51CF\u5C0F "+Number(j.toFixed(1))+"%",b+=" \xB7 "+t.count+" \u9875"}e("gain").textContent=b,e("weight").textContent=t.same?v(i):v(i)+" \u2192 "+v(n),e("result").hidden=!1,x.closest("[hidden]")||(e("result").focus({preventScroll:!0}),e("result").scrollIntoView({block:"nearest"}))}function R(t=!1){if(u||!t&&!d().length)return;if(h(),typeof Worker>"u"||(g[a].images||t)&&typeof OffscreenCanvas>"u")return w("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u6216 Edge \u91CD\u8BD5\u3002");let i={tool:a,example:t,files:d().map(n=>n.file),ranges:d().map(n=>n.range),mode:E(),format:e("format").value,quality:+e("quality").value,longSide:+e("long").value,paper:e("paper").value};D(!0),c(t?"\u6B63\u5728\u751F\u6210\u793A\u4F8B\u2026":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026");try{let n=u=new Worker(new URL(a==="image"?"./image-worker.js":"./pdf-worker.js",import.meta.url));B=setTimeout(()=>w("\u5904\u7406\u65F6\u95F4\u8D85\u8FC7\u4E24\u5206\u949F\uFF0C\u5DF2\u505C\u6B62\u3002\u8BF7\u5C1D\u8BD5\u8F83\u5C0F\u7684\u6587\u4EF6\u3002"),12e4),n.onmessage=({data:o})=>{if(n===u){if(o.note)return c(o.note);if(o.error)return w(o.error);if(z(),c(),o.example)return C([new File([o.blob],o.name,{type:o.blob.type})],!0);O(o)}},n.onerror=o=>{n===u&&w("\u7EC4\u4EF6\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\uFF0C\u6216\u7528\u65B0\u7248 Chrome \u6216 Edge \u91CD\u8BD5\u3002")},n.postMessage(i)}catch{w("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8\u672C\u5730\u5904\u7406\uFF0C\u8BF7\u4F7F\u7528\u8FD1\u671F\u7248\u672C\u7684 Chrome \u6216 Edge\u3002")}}e("example").onclick=()=>R(!0),e("options").onsubmit=t=>{t.preventDefault(),R()},window.addEventListener("pagehide",()=>{z(),h()}),J()}export{ee as mount};
