# hint · booking-v3 form prints MM/DD but reads tenant locale

**Reports:** 33

## Problem

On the **form** channel, tenants running **booking-v3** see a date hint of `MM/DD/YYYY`. People type what the hint shows (month first). The form then parses using the tenant locale (day first). That is a different bug from the shared parser (`parser` cause).

## Wrong merge

These 33 reports were merged into #4471 but **do not** share the parser cause. They need their own ticket.

## Fix direction

Align the v3 hint with tenant locale, or parse form input consistently with the hint (see `DATE_HINT` in `causes.ts`).