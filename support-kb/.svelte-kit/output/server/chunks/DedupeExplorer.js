import { v as ensure_array_like, w as attr, x as attr_class } from "./index.js";
import { b as tenantHandles, c as causeOf, t as tenantOf, s as sameCause } from "./Callout.js";
import { e as escape_html } from "./context.js";
const DEDUPE_CASES = [
  {
    why: "app vs email, same tenant",
    a: { tenant: "kettle.books", channel: "app", subject: "Wrong day on the invite" },
    b: { tenant: "kettle.books", channel: "email", subject: "Client turned up on the wrong day" }
  },
  {
    why: "same subject, same tenant, different channel",
    a: { tenant: "alder.physio", channel: "form", subject: "Booking on the wrong date" },
    b: { tenant: "alder.physio", channel: "app", subject: "Booking on the wrong date" }
  },
  {
    why: "same subject, same channel, different tenant",
    a: { tenant: "copper.studio", channel: "form", subject: "Date is wrong" },
    b: { tenant: "morrow.tax", channel: "form", subject: "Date is wrong" }
  },
  {
    why: "different subject, same way in",
    a: { tenant: "pale.harbour", channel: "form", subject: "Month and day swapped?" },
    b: { tenant: "alder.physio", channel: "form", subject: "Appointment moved by itself" }
  },
  {
    why: "no tenant on file",
    a: { tenant: "unknown.sender", channel: "email", subject: "Dates mixed up" },
    b: { tenant: "unknown.sender", channel: "email", subject: "Dates mixed up" }
  }
];
function DedupeExplorer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const CHANNELS = ["app", "email", "form"];
    let a = {
      tenant: "alder.physio",
      channel: "form",
      subject: "Booking on the wrong date"
    };
    let b = {
      tenant: "kettle.books",
      channel: "form",
      subject: "Booking on the wrong date"
    };
    const same = (x, y) => sameCause(x, tenantOf(x), y, tenantOf(y));
    $$renderer2.push(`<div class="try svelte-gq0h2h"><!--[-->`);
    const each_array = ensure_array_like([a, b]);
    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
      let side = each_array[i];
      $$renderer2.push(`<fieldset class="svelte-gq0h2h"><legend>report ${escape_html(i === 0 ? "A" : "B")}</legend> `);
      $$renderer2.select({ value: side.tenant, "aria-label": "tenant" }, ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(tenantHandles());
        for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
          let handle = each_array_1[$$index];
          $$renderer3.option({}, handle);
        }
        $$renderer3.push(`<!--]-->`);
      });
      $$renderer2.push(` `);
      $$renderer2.select({ value: side.channel, "aria-label": "channel" }, ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(CHANNELS);
        for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
          let channel = each_array_2[$$index_1];
          $$renderer3.option({}, channel);
        }
        $$renderer3.push(`<!--]-->`);
      });
      $$renderer2.push(` <input${attr("value", side.subject)} aria-label="subject"/> <code>${escape_html(causeOf(side, tenantOf(side)) ?? "no cause")}</code></fieldset>`);
    }
    $$renderer2.push(`<!--]--> <p${attr_class("verdict svelte-gq0h2h", void 0, { "dup": same(a, b) })}>${escape_html(same(a, b) ? "same cause — merge" : "different causes — keep apart")}</p></div> <table><thead><tr><th>case</th><th>same subject</th><th>same cause</th></tr></thead><tbody><!--[-->`);
    const each_array_3 = ensure_array_like(DEDUPE_CASES);
    for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
      let c = each_array_3[$$index_3];
      $$renderer2.push(`<tr><td>${escape_html(c.why)}</td><td>${escape_html(c.a.subject === c.b.subject ? "yes" : "no")}</td><td${attr_class("svelte-gq0h2h", void 0, { "dup": same(c.a, c.b) })}>${escape_html(same(c.a, c.b) ? "yes" : "no")}</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table>`);
  });
}
export {
  DedupeExplorer as D
};
