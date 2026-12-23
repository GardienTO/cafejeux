export function readValue(name) {
	try {
		return localStorage.getItem(name);
	} catch {
		// Le navigateur ne garde rien : le joueur choisit à chaque fois.
		return null;
	}
}

export function keepValue(name, value) {
	try {
		localStorage.setItem(name, value);
	} catch {
		// Le choix dure autant que la page.
	}
}

export const readChoice = name => readValue(name) === '1';
export const keepChoice = (name, isChosen) => keepValue(name, isChosen ? '1' : '0');
