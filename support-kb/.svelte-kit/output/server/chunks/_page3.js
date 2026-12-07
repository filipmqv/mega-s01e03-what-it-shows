import { y as sanitize_props, z as spread_props } from "./index.js";
import { R as Runbook } from "./runbook.js";
import { C as CauseTable, Q as QueueTimeline } from "./QueueTimeline.js";
import { C as Callout } from "./Callout.js";
const metadata = {
  "layout": "runbook",
  "title": "#4471 · dates parse mm/dd in eu locales",
  "owner": "support desk",
  "status": "known",
  "reviewed": "2026-09-30T00:00:00.000Z"
};
const { layout, title, owner, status, reviewed } = metadata;
function _page_svx($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  Runbook($$renderer, spread_props([
    $$sanitized_props,
    metadata,
    {
      children: ($$renderer2) => {
        $$renderer2.push(`<p>Since April, people have told us their bookings land on the wrong day: a month flipped. By
4 October the desk had <strong>412 reports</strong>.</p> <p><strong>Merged as one issue.</strong> The parser reads dates month first, and our tenants write the day
first. The fix is queued.</p> `);
        Callout($$renderer2, {
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->Known. One issue, one fix queued.`);
          }
        });
        $$renderer2.push(`<!----> <h2>What was merged</h2> `);
        CauseTable($$renderer2, { ticket: 4471 });
        $$renderer2.push(`<!----> <h2>Since April</h2> `);
        QueueTimeline($$renderer2, { ticket: 4471 });
        $$renderer2.push(`<!----> <h2>Lessons</h2> <ul><li>A big ticket is mostly one bug reported many times. Merge early, count once.</li> <li>Write the page while the queue is still in your head.</li></ul>`);
      },
      $$slots: { default: true }
    }
  ]));
}
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _page_svx,
  metadata
}, Symbol.toStringTag, { value: "Module" }));
export {
  __vite_glob_0_2 as _,
  _page_svx as a,
  metadata as m
};
