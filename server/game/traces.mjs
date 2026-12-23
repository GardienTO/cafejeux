// Traces de connexion, pour repérer les doubles comptes.
import { isIPv4, isIPv6 } from 'node:net';
import { DAY, now } from '../core/clock.mjs';
import * as db from '../core/db.mjs';
import { findPlayers } from './players.mjs';

export const DAYS_KEPT = 90;
/** Au-delà, un réseau n'est plus détaillé. */
export const MANY_ACCOUNTS = 8;
const MAX_GROUPS = 100;

/** Adresse IPv4, ou préfixe /64 en IPv6 ; vide pour une adresse locale. */
export function networkOf(address) {
	const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(address)?.[1] ?? address;
	if (isIPv4(mapped)) return mapped.startsWith('127.') ? '' : mapped;
	if (!isIPv6(mapped) || mapped === '::1') return '';
	const [start, end] = mapped.split('%')[0].split('::').map(part => part === '' ? [] : part.split(':'));
	const groups = end === undefined ? start : [...start, ...Array(Math.max(0, 8 - start.length - end.length)).fill('0'), ...end];
	return `${groups.slice(0, 4).map(group => Number.parseInt(group, 16).toString(16)).join(':')}::/64`;
}

const BROWSERS = [[/Edg/, 'Edge'], [/OPR\//, 'Opera'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']];
const SYSTEMS = [[/Android/, 'Android'], [/iPhone|iPad/, 'iPhone ou iPad'], [/Windows/, 'Windows'], [/Mac OS X/, 'Mac'], [/Linux/, 'Linux']];
export function browserOf(agent = '') {
	const nameIn = list => list.find(([pattern]) => pattern.test(agent))?.[1];
	return [nameIn(BROWSERS), nameIn(SYSTEMS)].filter(Boolean).join(', ');
}

export async function keepTrace(playerId, { network, device, agent }) {
	await db.run(
		`INSERT INTO player_trace (player_id, network, device, browser, seen_at) VALUES (:playerId, :network, :device, :browser, :now)
		 ON CONFLICT (player_id, network, device) DO UPDATE SET browser = excluded.browser, seen_at = excluded.seen_at`,
		{ playerId, network, device, browser: browserOf(agent), now: now() },
	);
	await db.run('DELETE FROM player_trace WHERE seen_at < :old', { old: now() - DAYS_KEPT * DAY });
}

/** `kind` : device ou network. Rend [{ key, size, accounts: [{ player, browser, seenAt }] }]. */
export async function sharedBy(kind) {
	const column = { device: 'device', network: 'network' }[kind];
	const groups = await db.shapes(
		`SELECT ${column} AS key, COUNT(DISTINCT player_id) AS size FROM player_trace WHERE ${column} <> '' AND seen_at >= :old
		 GROUP BY ${column} HAVING COUNT(DISTINCT player_id) > 1 ORDER BY MAX(seen_at) DESC, key LIMIT :limit`,
		{ old: now() - DAYS_KEPT * DAY, limit: MAX_GROUPS },
	);
	const listed = groups.filter(group => kind === 'device' || group.size <= MANY_ACCOUNTS).map(group => group.key);
	const traces = await db.shapes(
		`SELECT DISTINCT ON (${column}, player_id) ${column} AS key, player_id, browser, seen_at FROM player_trace
		 WHERE ${column} = ANY(:listed) AND seen_at >= :old ORDER BY ${column}, player_id, seen_at DESC`, { listed, old: now() - DAYS_KEPT * DAY },
	);
	const players = await findPlayers(traces.map(trace => trace.playerId)), byKey = Object.groupBy(traces, trace => trace.key);
	return groups.map(group => ({
		...group,
		accounts: (byKey[group.key] ?? []).map(({ playerId, browser, seenAt }) => ({ player: players[playerId], browser, seenAt }))
			.sort((a, b) => a.player.number - b.player.number),
	}));
}
