/**
 * Requêtes vers LiveController, ChatController et TableChatController. Les adresses partent de la page, qui peut être
 * dans un dossier.
 */
async function post(path, values) {
	const response = await fetch(path, { method: 'POST', body: new URLSearchParams(values) });
	if (!response.ok) {
		throw new Error(`Requête refusée : ${response.status}`);
	}
	return response.text();
}

/** « group_12 » est la table 12, « party_ab » la partie « ab ». */
function address(room) {
	const [, type, id] = /^(group|party)_(\w+)$/.exec(room);
	return `${type === 'group' ? 'group' : 'duel'}/${id}`;
}

export const server = {
	async news(after, party, standby) {
		const query = Object.entries({ after, party, standby }).filter(([, value]) => value !== null);
		const response = await fetch(`live?${query.map(pair => pair.join('=')).join(';')}`);
		if (!response.ok) {
			throw new Error(`Requête refusée : ${response.status}`);
		}
		// Pour qui n'est pas connecté, la réponse est un fragment.
		return response.headers.get('Content-Type') === 'application/json' ? response.json() : null;
	},
	/** La réponse n'est pas vide quand le joueur n'a pas le droit de parler. */
	say: (room, text, ink) => post(`${address(room)}/say`, { text, ink }),
	move: (room, seat) => post(`${address(room)}/seat`, { seat }),
	leaveQueue: () => post('game/queue?queue=0', {}),
};
