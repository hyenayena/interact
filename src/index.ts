import type {ModulePlugin} from '../../../src/api.js';
import {createCommand} from './commands.js';
import {postToChat} from './deps/chat.js';
import {registerRoute, webLink, webStatus} from './deps/web.js';
import {createGraphRoutes} from './graph/routes.js';
import {createGraphStore} from './graph/store.js';
import {noopLog} from './deps/host.js';

let unregister: (() => void) | undefined;

const plugin: ModulePlugin = host => {
	const log = (host.log ?? noopLog).child('interact');
	const store = createGraphStore({dataDir: host.dataDir, log});
	const routes = createGraphRoutes({store, log, post: text => postToChat({owner: 'interact', text})});
	unregister?.();
	const offs = routes.map(registerRoute);
	unregister = () => offs.forEach(off => off());
	// A reload (mod reload): the routes leave web, so the new copy registers its own.
	host.onDispose?.(() => {
		unregister?.();
		unregister = undefined;
	});
	log.debug('plugin loaded', {routes: routes.length});
	return [createCommand({store, log, web: {link: webLink, status: webStatus}})];
};

export default plugin;
