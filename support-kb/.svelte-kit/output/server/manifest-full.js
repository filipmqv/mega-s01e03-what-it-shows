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
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/kb",
				pattern: /^\/kb\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/kb/decisions/0001-dedupe-by-subject",
				pattern: /^\/kb\/decisions\/0001-dedupe-by-subject\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/kb/incidents/4471-reassessment",
				pattern: /^\/kb\/incidents\/4471-reassessment\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/kb/incidents/4471",
				pattern: /^\/kb\/incidents\/4471\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/kb/triage/dedupe",
				pattern: /^\/kb\/triage\/dedupe\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
