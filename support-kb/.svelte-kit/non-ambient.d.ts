
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/kb" | "/kb/decisions" | "/kb/decisions/0001-dedupe-by-subject" | "/kb/incidents" | "/kb/incidents/4471-problems" | "/kb/incidents/4471-reassessment" | "/kb/incidents/4471" | "/kb/triage" | "/kb/triage/dedupe";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/kb": Record<string, never>;
			"/kb/decisions": Record<string, never>;
			"/kb/decisions/0001-dedupe-by-subject": Record<string, never>;
			"/kb/incidents": Record<string, never>;
			"/kb/incidents/4471-problems": Record<string, never>;
			"/kb/incidents/4471-reassessment": Record<string, never>;
			"/kb/incidents/4471": Record<string, never>;
			"/kb/triage": Record<string, never>;
			"/kb/triage/dedupe": Record<string, never>
		};
		Pathname(): "/" | "/kb" | "/kb/" | "/kb/decisions" | "/kb/decisions/" | "/kb/decisions/0001-dedupe-by-subject" | "/kb/decisions/0001-dedupe-by-subject/" | "/kb/incidents" | "/kb/incidents/" | "/kb/incidents/4471-problems" | "/kb/incidents/4471-problems/" | "/kb/incidents/4471-reassessment" | "/kb/incidents/4471-reassessment/" | "/kb/incidents/4471" | "/kb/incidents/4471/" | "/kb/triage" | "/kb/triage/" | "/kb/triage/dedupe" | "/kb/triage/dedupe/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}