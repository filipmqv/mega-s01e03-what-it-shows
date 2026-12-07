import { y as sanitize_props, z as spread_props } from "./index.js";
import { R as Runbook } from "./runbook.js";
import { D as DedupeExplorer } from "./DedupeExplorer.js";
import { C as Callout } from "./Callout.js";
const metadata = {
  "layout": "runbook",
  "title": "Triage: duplicate reports",
  "owner": "support desk",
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
        $$renderer2.push(`<p>A busy morning brings hundreds of reports about the same thing. We keep one ticket per issue
and merge every duplicate into it, so engineering sees one thread with a count.</p> <h2>The rule</h2> <p>A report is a duplicate when its <strong>subject line matches</strong> the subject of an open ticket
(<a href="/kb/decisions/0001-dedupe-by-subject">decision 0001</a>):</p> <ol><li>lowercase the subject and strip punctuation;</li> <li>look for an open ticket with the same subject;</li> <li>found one: merge the report into it. None: open a new ticket.</li></ol> `);
        Callout($$renderer2, {
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->Matching on subject is fast and needs no reading. During an incident that matters more than
anything else.`);
          }
        });
        $$renderer2.push(`<!----> <h2>Try it</h2> `);
        DedupeExplorer($$renderer2);
        $$renderer2.push(`<!----> <h2>When you are unsure</h2> <p>Merge. Splitting a ticket later is cheaper than two engineers chasing the same bug.</p>`);
      },
      $$slots: { default: true }
    }
  ]));
}
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _page_svx,
  metadata
}, Symbol.toStringTag, { value: "Module" }));
export {
  __vite_glob_0_3 as _,
  _page_svx as a,
  metadata as m
};
