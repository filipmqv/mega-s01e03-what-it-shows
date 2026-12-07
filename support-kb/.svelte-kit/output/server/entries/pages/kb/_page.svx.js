import { v as ensure_array_like, w as attr, x as attr_class, y as sanitize_props, z as spread_props } from "../../../chunks/index.js";
import { d as daysSince, S as STALE_AFTER_DAYS, i as isoDay, R as Runbook } from "../../../chunks/runbook.js";
import { _ as __vite_glob_0_0 } from "../../../chunks/_page.js";
import { _ as __vite_glob_0_1 } from "../../../chunks/_page2.js";
import { _ as __vite_glob_0_2 } from "../../../chunks/_page3.js";
import { _ as __vite_glob_0_3 } from "../../../chunks/_page4.js";
import { e as escape_html } from "../../../chunks/context.js";
function KbIndex($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const pages = /* @__PURE__ */ Object.assign({ "/src/routes/kb/decisions/0001-dedupe-by-subject/+page.svx": __vite_glob_0_0, "/src/routes/kb/incidents/4471-reassessment/+page.svx": __vite_glob_0_1, "/src/routes/kb/incidents/4471/+page.svx": __vite_glob_0_2, "/src/routes/kb/triage/dedupe/+page.svx": __vite_glob_0_3 });
    const rows = Object.entries(pages).map(([path, mod]) => ({
      href: path.replace("/src/routes", "").replace("/+page.svx", ""),
      ...mod.metadata
    })).sort((x, y) => x.href.localeCompare(y.href));
    $$renderer2.push(`<table><thead><tr><th>page</th><th>owner</th><th>status</th><th>reviewed</th></tr></thead><tbody><!--[-->`);
    const each_array = ensure_array_like(rows);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let r = each_array[$$index];
      $$renderer2.push(`<tr><td><a${attr("href", r.href)}>${escape_html(r.title)}</a></td><td>${escape_html(r.owner)}</td><td>${escape_html(r.status)}</td><td${attr_class("svelte-tbc1ha", void 0, { "stale": daysSince(r.reviewed) > STALE_AFTER_DAYS })}>${escape_html(isoDay(r.reviewed))}</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table>`);
  });
}
const metadata = {
  "layout": "runbook",
  "title": "Support knowledge base",
  "owner": "support desk",
  "status": "living",
  "reviewed": "2026-09-28T00:00:00.000Z"
};
const { layout, title, owner, status, reviewed } = metadata;
function _page_svx($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  Runbook($$renderer, spread_props([
    $$sanitized_props,
    metadata,
    {
      children: ($$renderer2) => {
        $$renderer2.push(`<p>What the support desk knows, kept next to the code that knows it. One desk, every product: <code>sched-prod</code> (calendar invites for about 300k people) and the rest. When something breaks, the reports land here first.</p> <p>Start with <a href="/kb/triage/dedupe">triage</a> if you are new on the desk.</p> <h2>Pages</h2> `);
        KbIndex($$renderer2);
        $$renderer2.push(`<!----> <h2>Writing a page</h2> <p>Keep the words here and the logic in <code>src/lib</code>. A number that can be computed should be
computed by a component, not typed into a paragraph.</p>`);
      },
      $$slots: { default: true }
    }
  ]));
}
export {
  _page_svx as default,
  metadata
};
