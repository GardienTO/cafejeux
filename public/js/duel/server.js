/**
 * Requêtes vers DuelController, RobotController et RecordingController. Les adresses partent de la page, qui peut être
 * dans un dossier.
 */
class RequestError extends Error {
	/** 401 quand le joueur est déconnecté, 402 quand il n'a pas de sucre. */
	constructor(status) {
		super(`Request failed: ${status}`);
		this.status = status;
	}

	get isTemporary() {
		return this.status >= 500;
	}
}

async function request(path, method = 'POST', body = undefined, options = {}) {
	const response = await fetch(path, { method, body, headers: { 'Content-Type': 'application/json' }, ...options });
	if (!response.ok) {
		throw new RequestError(response.status);
	}
	if (response.headers.get('Content-Type') !== 'application/json') {
		// Le serveur répond par un fragment quand le joueur doit d'abord faire autre chose, comme se connecter.
		throw new RequestError(401);
	}
	return response.json();
}

export const server = {
	search: game => request(`duel/search/${game}`),
	cancelSearch: () => navigator.sendBeacon('duel/search/cancel'),
	acceptInvitation: () => request('duel/invitation/accept'),
	declineInvitation: () => navigator.sendBeacon('duel/invitation/decline'),
	/** `from` : nombre de messages déjà reçus. */
	news: (id, from) => request(`duel/${id}?from=${from}`, 'GET'),
	send: (id, position, payload) => request(`duel/${id}/messages/${position}`, 'POST', payload),
	claim: (id, won) => request(`duel/${id}/claim/${won ? 'won' : 'not-won'}`),
	dispute: id => request(`duel/${id}/claim/broken`),
	/** Marche même pendant la fermeture de la page. */
	leave: id => navigator.sendBeacon(`duel/${id}/leave`),
	/** Rendent les caps d'une victoire contre un robot, et la limite du jour. */
	startRobot: (level, game) => request(`robot/start?level=${level};game=${game}`),
	beatRobot: () => request('robot/win', 'POST', undefined, { keepalive: true }),
	recording: (id, from) => request(`party/${id}/messages?from=${from}`, 'GET'),
};
