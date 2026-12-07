
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * Environment variables [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env`. Like [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), this module cannot be imported into client-side code. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured).
 * 
 * _Unlike_ [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), the values exported from this module are statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * ```ts
 * import { API_KEY } from '$env/static/private';
 * ```
 * 
 * Note that all environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * 
 * ```
 * MY_FEATURE_FLAG=""
 * ```
 * 
 * You can override `.env` values from the command line like so:
 * 
 * ```sh
 * MY_FEATURE_FLAG="enabled" npm run dev
 * ```
 */
declare module '$env/static/private' {
	export const GJS_DEBUG_TOPICS: string;
	export const npm_config_devdir: string;
	export const EGL_PLATFORM: string;
	export const LESSOPEN: string;
	export const VSCODE_CWD: string;
	export const VSCODE_ESM_ENTRYPOINT: string;
	export const PUPPETEER_CACHE_DIR: string;
	export const LANGUAGE: string;
	export const USER: string;
	export const LC_TIME: string;
	export const VSCODE_NLS_CONFIG: string;
	export const npm_config_user_agent: string;
	export const CARGO_TARGET_DIR: string;
	export const CCACHE_DIR: string;
	export const VSCODE_HANDLES_UNCAUGHT_ERRORS: string;
	export const XDG_SESSION_TYPE: string;
	export const CURSOR_RIPGREP_PATH: string;
	export const PIP_CACHE_DIR: string;
	export const NUGET_PACKAGES: string;
	export const HOMEBREW_CACHE: string;
	export const npm_node_execpath: string;
	export const CLUTTER_DISABLE_MIPMAPPED_TEXT: string;
	export const SHLVL: string;
	export const npm_config_noproxy: string;
	export const HOME: string;
	export const CHROME_DESKTOP: string;
	export const GIT_CONFIG_COUNT: string;
	export const OLDPWD: string;
	export const DESKTOP_SESSION: string;
	export const CURSOR_AGENT_STORE_SHARED_PATHS: string;
	export const npm_package_json: string;
	export const VSCODE_IPC_HOOK: string;
	export const GIO_LAUNCHED_DESKTOP_FILE: string;
	export const GNOME_SHELL_SESSION_MODE: string;
	export const GTK_MODULES: string;
	export const CURSOR_ORIG_UID: string;
	export const LC_MONETARY: string;
	export const CURSOR_WORKSPACE_LABEL: string;
	export const MANAGERPID: string;
	export const npm_config_userconfig: string;
	export const npm_config_local_prefix: string;
	export const SYSTEMD_EXEC_PID: string;
	export const IM_CONFIG_CHECK_ENV: string;
	export const GSM_SKIP_SSH_AGENT_WORKAROUND: string;
	export const NO_COLOR: string;
	export const CONDA_PKGS_DIRS: string;
	export const DBUS_SESSION_BUS_ADDRESS: string;
	export const CURSOR_AGENT_STORE_FILES_DIR: string;
	export const GIO_LAUNCHED_DESKTOP_FILE_PID: string;
	export const COLOR: string;
	export const VSCODE_CRASH_REPORTER_PROCESS_TYPE: string;
	export const DEBUGINFOD_URLS: string;
	export const COMPOSER_HOME: string;
	export const IM_CONFIG_PHASE: string;
	export const WAYLAND_DISPLAY: string;
	export const LOGNAME: string;
	export const FORCE_COLOR: string;
	export const CURSOR_REQUEST_ID: string;
	export const JOURNAL_STREAM: string;
	export const BUN_INSTALL_CACHE_DIR: string;
	export const _: string;
	export const npm_config_prefix: string;
	export const npm_config_npm_version: string;
	export const MEMORY_PRESSURE_WATCH: string;
	export const CURSOR_LAYOUT: string;
	export const GOMODCACHE: string;
	export const XDG_SESSION_CLASS: string;
	export const USERNAME: string;
	export const CP_HOME_DIR: string;
	export const TERM: string;
	export const GNOME_DESKTOP_SESSION_ID: string;
	export const FC_FONTATIONS: string;
	export const POETRY_CACHE_DIR: string;
	export const GIT_CONFIG_VALUE_0: string;
	export const npm_config_node_gyp: string;
	export const PATH: string;
	export const SESSION_MANAGER: string;
	export const YARN_CACHE_FOLDER: string;
	export const INVOCATION_ID: string;
	export const PAPERSIZE: string;
	export const NODE: string;
	export const npm_package_name: string;
	export const UV_CACHE_DIR: string;
	export const XDG_MENU_PREFIX: string;
	export const LC_ADDRESS: string;
	export const VSCODE_PROCESS_TITLE: string;
	export const PLAYWRIGHT_BROWSERS_PATH: string;
	export const GNOME_SETUP_DISPLAY: string;
	export const XDG_RUNTIME_DIR: string;
	export const AGENT_TRANSCRIPTS: string;
	export const CURSOR_AGENT: string;
	export const DISPLAY: string;
	export const LANG: string;
	export const XDG_CURRENT_DESKTOP: string;
	export const NX_CACHE_DIRECTORY: string;
	export const LC_TELEPHONE: string;
	export const XMODIFIERS: string;
	export const XDG_SESSION_DESKTOP: string;
	export const XAUTHORITY: string;
	export const LS_COLORS: string;
	export const SBX_CHROME_API_RQ: string;
	export const CYPRESS_CACHE_FOLDER: string;
	export const npm_lifecycle_script: string;
	export const SSH_AUTH_SOCK: string;
	export const PNPM_STORE_PATH: string;
	export const SHELL: string;
	export const LC_NAME: string;
	export const GOCACHE: string;
	export const npm_lifecycle_event: string;
	export const QT_ACCESSIBILITY: string;
	export const GDMSESSION: string;
	export const GIT_CONFIG_KEY_0: string;
	export const NODE_DISABLE_COMPILE_CACHE: string;
	export const LESSCLOSE: string;
	export const LC_MEASUREMENT: string;
	export const GJS_DEBUG_OUTPUT: string;
	export const LC_IDENTIFICATION: string;
	export const QT_IM_MODULE: string;
	export const npm_config_globalconfig: string;
	export const npm_config_init_module: string;
	export const NPM_CONFIG_CACHE: string;
	export const PWD: string;
	export const GRADLE_USER_HOME: string;
	export const npm_execpath: string;
	export const XDG_CONFIG_DIRS: string;
	export const VSCODE_CODE_CACHE_PATH: string;
	export const CURSOR_ORIG_GID: string;
	export const XDG_DATA_DIRS: string;
	export const npm_config_global_prefix: string;
	export const CURSOR_CONVERSATION_ID: string;
	export const LC_NUMERIC: string;
	export const npm_command: string;
	export const TURBO_CACHE_DIR: string;
	export const LC_PAPER: string;
	export const __CURSOR_SANDBOX_ENV_RESTORE: string;
	export const _ZO_DOCTOR: string;
	export const MEMORY_PRESSURE_WRITE: string;
	export const GEM_SPEC_CACHE: string;
	export const VSCODE_PID: string;
	export const INIT_CWD: string;
	export const EDITOR: string;
	export const NODE_ENV: string;
}

/**
 * Similar to [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private), except that it only includes environment variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Values are replaced statically at build time.
 * 
 * ```ts
 * import { PUBLIC_BASE_URL } from '$env/static/public';
 * ```
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to runtime environment variables, as defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured).
 * 
 * This module cannot be imported into client-side code.
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * console.log(env.DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` always includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 */
declare module '$env/dynamic/private' {
	export const env: {
		GJS_DEBUG_TOPICS: string;
		npm_config_devdir: string;
		EGL_PLATFORM: string;
		LESSOPEN: string;
		VSCODE_CWD: string;
		VSCODE_ESM_ENTRYPOINT: string;
		PUPPETEER_CACHE_DIR: string;
		LANGUAGE: string;
		USER: string;
		LC_TIME: string;
		VSCODE_NLS_CONFIG: string;
		npm_config_user_agent: string;
		CARGO_TARGET_DIR: string;
		CCACHE_DIR: string;
		VSCODE_HANDLES_UNCAUGHT_ERRORS: string;
		XDG_SESSION_TYPE: string;
		CURSOR_RIPGREP_PATH: string;
		PIP_CACHE_DIR: string;
		NUGET_PACKAGES: string;
		HOMEBREW_CACHE: string;
		npm_node_execpath: string;
		CLUTTER_DISABLE_MIPMAPPED_TEXT: string;
		SHLVL: string;
		npm_config_noproxy: string;
		HOME: string;
		CHROME_DESKTOP: string;
		GIT_CONFIG_COUNT: string;
		OLDPWD: string;
		DESKTOP_SESSION: string;
		CURSOR_AGENT_STORE_SHARED_PATHS: string;
		npm_package_json: string;
		VSCODE_IPC_HOOK: string;
		GIO_LAUNCHED_DESKTOP_FILE: string;
		GNOME_SHELL_SESSION_MODE: string;
		GTK_MODULES: string;
		CURSOR_ORIG_UID: string;
		LC_MONETARY: string;
		CURSOR_WORKSPACE_LABEL: string;
		MANAGERPID: string;
		npm_config_userconfig: string;
		npm_config_local_prefix: string;
		SYSTEMD_EXEC_PID: string;
		IM_CONFIG_CHECK_ENV: string;
		GSM_SKIP_SSH_AGENT_WORKAROUND: string;
		NO_COLOR: string;
		CONDA_PKGS_DIRS: string;
		DBUS_SESSION_BUS_ADDRESS: string;
		CURSOR_AGENT_STORE_FILES_DIR: string;
		GIO_LAUNCHED_DESKTOP_FILE_PID: string;
		COLOR: string;
		VSCODE_CRASH_REPORTER_PROCESS_TYPE: string;
		DEBUGINFOD_URLS: string;
		COMPOSER_HOME: string;
		IM_CONFIG_PHASE: string;
		WAYLAND_DISPLAY: string;
		LOGNAME: string;
		FORCE_COLOR: string;
		CURSOR_REQUEST_ID: string;
		JOURNAL_STREAM: string;
		BUN_INSTALL_CACHE_DIR: string;
		_: string;
		npm_config_prefix: string;
		npm_config_npm_version: string;
		MEMORY_PRESSURE_WATCH: string;
		CURSOR_LAYOUT: string;
		GOMODCACHE: string;
		XDG_SESSION_CLASS: string;
		USERNAME: string;
		CP_HOME_DIR: string;
		TERM: string;
		GNOME_DESKTOP_SESSION_ID: string;
		FC_FONTATIONS: string;
		POETRY_CACHE_DIR: string;
		GIT_CONFIG_VALUE_0: string;
		npm_config_node_gyp: string;
		PATH: string;
		SESSION_MANAGER: string;
		YARN_CACHE_FOLDER: string;
		INVOCATION_ID: string;
		PAPERSIZE: string;
		NODE: string;
		npm_package_name: string;
		UV_CACHE_DIR: string;
		XDG_MENU_PREFIX: string;
		LC_ADDRESS: string;
		VSCODE_PROCESS_TITLE: string;
		PLAYWRIGHT_BROWSERS_PATH: string;
		GNOME_SETUP_DISPLAY: string;
		XDG_RUNTIME_DIR: string;
		AGENT_TRANSCRIPTS: string;
		CURSOR_AGENT: string;
		DISPLAY: string;
		LANG: string;
		XDG_CURRENT_DESKTOP: string;
		NX_CACHE_DIRECTORY: string;
		LC_TELEPHONE: string;
		XMODIFIERS: string;
		XDG_SESSION_DESKTOP: string;
		XAUTHORITY: string;
		LS_COLORS: string;
		SBX_CHROME_API_RQ: string;
		CYPRESS_CACHE_FOLDER: string;
		npm_lifecycle_script: string;
		SSH_AUTH_SOCK: string;
		PNPM_STORE_PATH: string;
		SHELL: string;
		LC_NAME: string;
		GOCACHE: string;
		npm_lifecycle_event: string;
		QT_ACCESSIBILITY: string;
		GDMSESSION: string;
		GIT_CONFIG_KEY_0: string;
		NODE_DISABLE_COMPILE_CACHE: string;
		LESSCLOSE: string;
		LC_MEASUREMENT: string;
		GJS_DEBUG_OUTPUT: string;
		LC_IDENTIFICATION: string;
		QT_IM_MODULE: string;
		npm_config_globalconfig: string;
		npm_config_init_module: string;
		NPM_CONFIG_CACHE: string;
		PWD: string;
		GRADLE_USER_HOME: string;
		npm_execpath: string;
		XDG_CONFIG_DIRS: string;
		VSCODE_CODE_CACHE_PATH: string;
		CURSOR_ORIG_GID: string;
		XDG_DATA_DIRS: string;
		npm_config_global_prefix: string;
		CURSOR_CONVERSATION_ID: string;
		LC_NUMERIC: string;
		npm_command: string;
		TURBO_CACHE_DIR: string;
		LC_PAPER: string;
		__CURSOR_SANDBOX_ENV_RESTORE: string;
		_ZO_DOCTOR: string;
		MEMORY_PRESSURE_WRITE: string;
		GEM_SPEC_CACHE: string;
		VSCODE_PID: string;
		INIT_CWD: string;
		EDITOR: string;
		NODE_ENV: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * Similar to [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), but only includes variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Note that public dynamic environment variables must all be sent from the server to the client, causing larger network requests — when possible, use `$env/static/public` instead.
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.PUBLIC_DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
