import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.LtlpK6de.js","_app/immutable/chunks/CCK5Txk-.js","_app/immutable/chunks/DVzR591T.js","_app/immutable/chunks/CNaJMeAd.js","_app/immutable/chunks/DrJMf5sq.js"];
export const stylesheets = [];
export const fonts = [];
