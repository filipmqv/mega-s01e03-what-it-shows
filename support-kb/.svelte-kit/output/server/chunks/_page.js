import { y as sanitize_props, z as spread_props } from "./index.js";
import { R as Runbook } from "./runbook.js";
const metadata = {
  "layout": "runbook",
  "title": "0001 · Duplicates share a subject line",
  "owner": "rune",
  "status": "accepted",
  "reviewed": "2024-06-11T00:00:00.000Z"
};
const { layout, title, owner, status, reviewed } = metadata;
function _page_svx($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  Runbook($$renderer, spread_props([
    $$sanitized_props,
    metadata,
    {
      children: ($$renderer2) => {
        $$renderer2.push(`<p><strong>Date:</strong> 11 June 2024 · <strong>Deciders:</strong> Rune (product), support desk</p> <h2>Context</h2> <p>Reports arrive faster than the desk can read them. During incidents the same problem comes in
hundreds of times, and engineering asks for one ticket per issue.</p> <h2>Decision</h2> <p>Two reports are the same issue when their subject lines match after lowercasing and stripping
punctuation. The desk merges on subject alone; nobody has to read the body.</p> <h2>Consequences</h2> <ul><li>Fast: one person can triage an incident morning.</li> <li>Reports with different subjects about the same bug end up in separate tickets. Accepted;
engineering merges them later.</li></ul>`);
      },
      $$slots: { default: true }
    }
  ]));
}
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _page_svx,
  metadata
}, Symbol.toStringTag, { value: "Module" }));
export {
  __vite_glob_0_0 as _,
  _page_svx as a,
  metadata as m
};
