import { x as attr_class, G as clsx } from "./index.js";
const DATE_HINT = {
  "booking-v2": "DD/MM/YYYY",
  "booking-v3": "MM/DD/YYYY"
};
function dayFirst(locale2) {
  const order = new Intl.DateTimeFormat(locale2, { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(Date.UTC(2026, 0, 2, 12))).map((p) => p.type);
  return order.indexOf("day") < order.indexOf("month");
}
function causeOf(r, t) {
  if (!t || !dayFirst(t.locale)) return null;
  return r.channel === "form" && DATE_HINT[t.form].startsWith("MM") ? "hint" : "parser";
}
function sameCause(a, ta, b, tb) {
  const ca = causeOf(a, ta);
  return ca !== null && ca === causeOf(b, tb);
}
function uniqueById(reports) {
  return [...new Map(reports.map((r) => [r.id, r])).values()];
}
function groupByCause(reports, tenantOf2) {
  const byCause = /* @__PURE__ */ new Map();
  for (const r of reports) {
    const cause = causeOf(r, tenantOf2(r)) ?? "unplaced";
    byCause.set(cause, [...byCause.get(cause) ?? [], r]);
  }
  return [...byCause.entries()].map(([cause, rs]) => {
    const days = rs.map((r) => r.receivedAt.slice(0, 10)).sort();
    return {
      cause,
      reports: rs,
      taggedAs: rs.reduce((n, r) => ({ ...n, [r.meta.intakeTag]: (n[r.meta.intakeTag] ?? 0) + 1 }), {}),
      tenants: new Set(rs.map((r) => r.tenant)).size,
      firstSeen: days[0],
      lastSeen: days[days.length - 1],
      mergedInto: [...new Set(rs.flatMap((r) => r.mergedInto ? [r.mergedInto] : []))]
    };
  }).sort((a, b) => b.reports.length - a.reports.length);
}
function ticketCause(groups, ticket) {
  return groups.find((g) => g.mergedInto.includes(ticket))?.cause ?? null;
}
function readAs(g, ids) {
  return g.reports.filter((r) => ids.includes(r.id)).length;
}
const handle$a = "alder.physio";
const name$a = "Alder Physio";
const locale$a = "de-DE";
const form$a = "booking-v3";
const __vite_glob_0_0 = {
  handle: handle$a,
  name: name$a,
  locale: locale$a,
  form: form$a
};
const handle$9 = "copper.studio";
const name$9 = "Copper Studio";
const locale$9 = "es-ES";
const form$9 = "booking-v3";
const __vite_glob_0_1 = {
  handle: handle$9,
  name: name$9,
  locale: locale$9,
  form: form$9
};
const handle$8 = "harbour.dental";
const name$8 = "Harbour Dental";
const locale$8 = "en-GB";
const form$8 = "booking-v2";
const __vite_glob_0_2 = {
  handle: handle$8,
  name: name$8,
  locale: locale$8,
  form: form$8
};
const handle$7 = "kettle.books";
const name$7 = "Kettle Books";
const locale$7 = "nl-NL";
const form$7 = "booking-v2";
const __vite_glob_0_3 = {
  handle: handle$7,
  name: name$7,
  locale: locale$7,
  form: form$7
};
const handle$6 = "lantern.row";
const name$6 = "Lantern Row";
const locale$6 = "cs-CZ";
const form$6 = "booking-v2";
const __vite_glob_0_4 = {
  handle: handle$6,
  name: name$6,
  locale: locale$6,
  form: form$6
};
const handle$5 = "long.table";
const name$5 = "Long Table";
const locale$5 = "it-IT";
const form$5 = "booking-v2";
const __vite_glob_0_5 = {
  handle: handle$5,
  name: name$5,
  locale: locale$5,
  form: form$5
};
const handle$4 = "morrow.tax";
const name$4 = "Morrow Tax";
const locale$4 = "fr-FR";
const form$4 = "booking-v2";
const __vite_glob_0_6 = {
  handle: handle$4,
  name: name$4,
  locale: locale$4,
  form: form$4
};
const handle$3 = "nine.lanterns";
const name$3 = "Nine Lanterns";
const locale$3 = "pl-PL";
const form$3 = "booking-v2";
const __vite_glob_0_7 = {
  handle: handle$3,
  name: name$3,
  locale: locale$3,
  form: form$3
};
const handle$2 = "pale.harbour";
const name$2 = "Pale Harbour";
const locale$2 = "pt-PT";
const form$2 = "booking-v3";
const __vite_glob_0_8 = {
  handle: handle$2,
  name: name$2,
  locale: locale$2,
  form: form$2
};
const handle$1 = "ridge.clinic";
const name$1 = "Ridge Clinic";
const locale$1 = "da-DK";
const form$1 = "booking-v2";
const __vite_glob_0_9 = {
  handle: handle$1,
  name: name$1,
  locale: locale$1,
  form: form$1
};
const handle = "stone.and.sons";
const name = "Stone and Sons";
const locale = "en-IE";
const form = "booking-v2";
const __vite_glob_0_10 = {
  handle,
  name,
  locale,
  form
};
const tenants = Object.values([__vite_glob_0_0, __vite_glob_0_1, __vite_glob_0_2, __vite_glob_0_3, __vite_glob_0_4, __vite_glob_0_5, __vite_glob_0_6, __vite_glob_0_7, __vite_glob_0_8, __vite_glob_0_9, __vite_glob_0_10]);
const byHandle = new Map(tenants.map((t) => [t.handle, t]));
function tenantOf(r) {
  return byHandle.get(r.tenant);
}
const tenantHandles = () => [...byHandle.keys()].sort();
function Callout($$renderer, $$props) {
  let { kind = "note", children } = $$props;
  $$renderer.push(`<aside${attr_class(clsx(kind), "svelte-17bri61")}>`);
  children($$renderer);
  $$renderer.push(`<!----></aside>`);
}
export {
  Callout as C,
  ticketCause as a,
  tenantHandles as b,
  causeOf as c,
  groupByCause as g,
  readAs as r,
  sameCause as s,
  tenantOf as t,
  uniqueById as u
};
