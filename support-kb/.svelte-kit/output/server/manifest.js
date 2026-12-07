export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.DY-e-RA0.js",app:"_app/immutable/entry/app.DE2YbeZJ.js",imports:["_app/immutable/entry/start.DY-e-RA0.js","_app/immutable/chunks/dpd3nZyR.js","_app/immutable/chunks/DVzR591T.js","_app/immutable/chunks/C7m_iLjH.js","_app/immutable/entry/app.DE2YbeZJ.js","_app/immutable/chunks/DVzR591T.js","_app/immutable/chunks/D2ZCZaUR.js","_app/immutable/chunks/CCK5Txk-.js","_app/immutable/chunks/C7m_iLjH.js","_app/immutable/chunks/CakERPOh.js","_app/immutable/chunks/DrJMf5sq.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/kb","/kb/decisions/0001-dedupe-by-subject","/kb/incidents/4471-reassessment","/kb/incidents/4471","/kb/triage/dedupe"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
