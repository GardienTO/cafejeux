// Fil du juge, ouvert par game/judge.mjs. Il ne garde rien et peut s'arrêter à tout moment.
import { parentPort } from 'node:worker_threads';
import { Court } from './court.js';

const court = new Court({ log: text => console.log(text) });

parentPort.on('message', async ({ id, action, question }) => {
	let answer = null;
	try {
		answer = await court[action](question);
	} catch (error) {
		console.error('Juge :', error);
	}
	parentPort.postMessage({ id, answer });
});
