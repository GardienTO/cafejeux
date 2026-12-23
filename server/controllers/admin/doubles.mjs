import { DAYS_KEPT, MANY_ACCOUNTS, sharedBy } from '../../game/traces.mjs';
import { showPanel } from './panel.mjs';

export async function show(req, res) {
	await showPanel(req, res, 'doubles', {
		devices: await sharedBy('device'), networks: await sharedBy('network'), days: DAYS_KEPT, many: MANY_ACCOUNTS,
	});
}
