import { J as head, x as attr_class, F as stringify } from "./index.js";
import { e as escape_html } from "./context.js";
const STALE_AFTER_DAYS = 180;
function isoDay(d) {
  return new Date(d).toISOString().slice(0, 10);
}
function daysSince(d, now = /* @__PURE__ */ new Date()) {
  return Math.floor((now.getTime() - new Date(d).getTime()) / 864e5);
}
function Runbook($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { title, owner, status, reviewed, children } = $$props;
    const age = daysSince(reviewed);
    const stale = age > STALE_AFTER_DAYS;
    head("e2jw2j", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(title)} · support kb</title>`);
      });
    });
    $$renderer2.push(`<div class="kb svelte-e2jw2j"><header><a class="crumb svelte-e2jw2j" href="/kb">support desk · kb</a> <h1 class="svelte-e2jw2j">${escape_html(title)}</h1> <p class="meta svelte-e2jw2j"><span>owner <b>${escape_html(owner)}</b></span> <span${attr_class(`status ${stringify(status)}`, "svelte-e2jw2j")}>${escape_html(status)}</span> <span${attr_class("svelte-e2jw2j", void 0, { "stale": stale })}>reviewed ${escape_html(isoDay(reviewed))} · ${escape_html(age)} days ago${escape_html(stale ? " · stale" : "")}</span></p></header> `);
    if (stale) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="banner svelte-e2jw2j">Nobody has re-read this page in ${escape_html(age)} days. Check it against the live views before you rely on it.</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <main>`);
    children($$renderer2);
    $$renderer2.push(`<!----></main> <footer class="svelte-e2jw2j">Pages are written by people. Tables and charts are built from data at render time.</footer></div>`);
  });
}
export {
  Runbook as R,
  STALE_AFTER_DAYS as S,
  daysSince as d,
  isoDay as i
};
