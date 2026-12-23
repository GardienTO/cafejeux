/** Copie sûre du HTML fait par les jeux : leurs données viennent de l'adversaire, qui a pu les changer. */
const TAGS = ['B', 'BR', 'DIV', 'EM', 'I', 'P', 'SPAN', 'STRONG'];
const CLASSES = ['score0', 'score1', 'help'];

export function sanitize(html) {
	const result = document.createDocumentFragment();
	copy(new DOMParser().parseFromString(html, 'text/html').body, result);
	return result;
}

function copy(source, target) {
	for (const node of source.childNodes) {
		if (node.nodeType === Node.TEXT_NODE) {
			target.append(node.data);
		} else if (TAGS.includes(node.nodeName)) {
			const element = document.createElement(node.nodeName);
			if (CLASSES.includes(node.className)) {
				element.className = node.className;
			}
			copy(node, element);
			target.append(element);
		}
	}
}
