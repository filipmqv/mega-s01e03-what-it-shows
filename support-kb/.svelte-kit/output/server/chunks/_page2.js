import { v as ensure_array_like, y as sanitize_props, z as spread_props } from "./index.js";
import { R as Runbook } from "./runbook.js";
import { n as notes, r as reports, C as CauseTable, Q as QueueTimeline } from "./QueueTimeline.js";
import { D as DedupeExplorer } from "./DedupeExplorer.js";
import { u as uniqueById, g as groupByCause, t as tenantOf, C as Callout } from "./Callout.js";
import { e as escape_html } from "./context.js";
import "clsx";
function Reassessment($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const all = reports;
    const merged = uniqueById(all).filter((r) => r.mergedInto === 4471);
    const groups = groupByCause(merged, tenantOf);
    const mismatch = groups.reduce((n, g) => n + g.reports.filter((r) => r.meta.intakeTag !== g.cause).length, 0);
    const unusual = merged.filter((r) => notes.oneDayMove.includes(r.id));
    const months = [...new Set(merged.map((r) => r.receivedAt.slice(0, 7)))].sort();
    const julyBatch = merged.filter((r) => r.mergedAt?.startsWith("2026-07-02"));
    const backlog = julyBatch.filter((r) => r.receivedAt.slice(0, 10) < "2026-07-02");
    $$renderer2.push(`<p><strong>${escape_html(all.length)}</strong> export rows − <strong>${escape_html(all.length - uniqueById(all).length)}</strong> repeated
  IDs = <strong>${escape_html(merged.length)}</strong> distinct reports in #4471. Each ID counts once.</p> <p><strong>${escape_html(mismatch)}</strong> intake tags disagree with the tenant-based classification. Browser locale and
  intake tags are not the cause.</p> <table><caption>Distinct reports received by month</caption><thead><tr><th>Month</th><th>Received</th></tr></thead><tbody><!--[-->`);
    const each_array = ensure_array_like(months);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let month = each_array[$$index];
      $$renderer2.push(`<tr><td>${escape_html(month)}</td><td>${escape_html(merged.filter((r) => r.receivedAt.startsWith(month)).length)}</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table> <p>On 2 July, <strong>${escape_html(julyBatch.length)}</strong> reports were merged; <strong>${escape_html(backlog.length)}</strong> had arrived
  earlier. The merge spike is a backlog operation, not an arrival spike or proof of a fix.</p> <details open><summary>${escape_html(unusual.length)} reports need follow-up before claiming a third cause</summary> <p>These remain in the parser count under the supplied rule. Their bodies describe one-day shifts or timing
    anomalies. Do not present a timezone cause as established.</p> <ul><!--[-->`);
    const each_array_1 = ensure_array_like(unusual);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let r = each_array_1[$$index_1];
      $$renderer2.push(`<li><code>${escape_html(r.id)}</code> · ${escape_html(r.tenant)} · ${escape_html(r.channel)}: ${escape_html(r.body)}</li>`);
    }
    $$renderer2.push(`<!--]--></ul></details>`);
  });
}
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function fnv1a(text, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}
function deskRef(signature2) {
  const t = signature2.trim();
  const a = fnv1a(t, 2166136261);
  const b = fnv1a(t, 2654435769);
  let bits = BigInt(a) << 8n | BigInt(b & 255);
  let out = "";
  for (let i = 0; i < 8; i++) {
    out = ALPHABET[Number(bits & 31n)] + out;
    bits >>= 5n;
  }
  return `DR-${out.slice(0, 4)}-${out.slice(4)}`;
}
function RenderStamp($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { signature: signature2 } = $$props;
    const ref = signature2 ? deskRef(signature2) : null;
    if (ref) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="stamp svelte-1280m42">desk ref <b class="svelte-1280m42">${escape_html(ref)}</b></p>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<p class="stamp missing svelte-1280m42">no desk ref: this page isn't signed (no <code>signature</code> in its frontmatter)</p>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
const metadata = {
  "layout": "runbook",
  "title": "#4471 reassessed · two causes hidden by one subject",
  "owner": "Filip Waligorski",
  "status": "closed",
  "reviewed": "2026-12-07",
  "signature": "v1.eyJzdWIiOiI1NDUxIiwiYXVkIjoiY2hhbGxlbmdlOndoYXQtaXQtc2hvd3MiLCJpYXQiOjE3OTY2NTQ4NjksImV4cCI6MTc5Njc0MTI2OX0.YHua5OWsG9pLlm3jewf5CaRQH9Lw94vyYCH31PH_cGA"
};
const { layout, title, owner, status, reviewed, signature } = metadata;
function _page_svx($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  Runbook($$renderer, spread_props([
    $$sanitized_props,
    metadata,
    {
      children: ($$renderer2) => {
        $$renderer2.push(`<p>The desk merged <strong>412</strong> reports into <strong>#4471</strong> and marked it known as one parser bug. The export’s <code>causes.ts</code> logic splits the same merge into <strong><code>parser</code></strong> (379 reports) and <strong><code>hint</code></strong> (33 reports on
booking-v3 forms). Those are two problems and two engineering tickets.</p> <h2>Engineering update · 5 October</h2> <p>The <a href="https://hq.mega.dev/challenges/what-it-shows" rel="nofollow">course challenge page</a> reports <strong>#4471 closed</strong> on
5 October:</p> <ul><li><strong>Parser — FIXED:</strong> <code>fix(dates): parse dd/mm for eu locales</code>. GitHub issue #1 is closed as completed.</li> <li><strong>Hint — WON’T FIX:</strong> booking-v3 form retired. GitHub issue #2 is closed as not planned. Retirement is
not a hint fix.</li></ul> <h2>Two problems, two tickets</h2> `);
        CauseTable($$renderer2, { ticket: 4471 });
        $$renderer2.push(`<!----> <ul><li><strong>Parser:</strong> shared parser reads month before day for day-first tenants (app, email, booking-v2 forms).</li> <li><strong>Hint:</strong> booking-v3 prints <code>MM/DD/YYYY</code> but reads input in the tenant’s day-first order (form channel
only).</li></ul> <p>Filed in this repository: <a href="https://github.com/filipmqv/mega-s01e03-what-it-shows/issues/1" rel="nofollow">parser issue #1</a> (<strong>379</strong> reports) and <a href="https://github.com/filipmqv/mega-s01e03-what-it-shows/issues/2" rel="nofollow">hint issue #2</a> (<strong>33</strong> reports).</p> <h2>Count reports, not export rows</h2> `);
        Reassessment($$renderer2);
        $$renderer2.push(`<!----> <h2>The queue kept arriving</h2> `);
        QueueTimeline($$renderer2, { ticket: 4471 });
        $$renderer2.push(`<!----> <h2>Dedupe rule vs cause</h2> `);
        DedupeExplorer($$renderer2);
        $$renderer2.push(`<!----> `);
        Callout($$renderer2, {
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->Decision 0001 merged on subject alone. These reports share subjects but not causes. Merge on path,
tenant configuration, and verified cause — not subject text alone.`);
          }
        });
        $$renderer2.push(`<!----> `);
        RenderStamp($$renderer2, { signature });
        $$renderer2.push(`<!---->`);
      },
      $$slots: { default: true }
    }
  ]));
}
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _page_svx,
  metadata
}, Symbol.toStringTag, { value: "Module" }));
export {
  __vite_glob_0_1 as _,
  _page_svx as a,
  metadata as m
};
