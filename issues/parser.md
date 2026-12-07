# parser · month-first date parser flips day-first EU dates

**Reports:** 379

## Problem

The shared date parser reads month before day. Tenants in day-first locales (all EU tenants in the export) see bookings and invites land on the wrong day through app and email channels, and through booking-v2 forms.

## Belongs in #4471

This is the cause that owns the original merge (379 of 412 reports).

## Fix direction

Teach the parser the tenant locale order (see `src/lib/kb/causes.ts` and `locales.ts`).