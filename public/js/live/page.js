/** Ce que la connexion en direct lit et change dans la page. Les tests le remplacent. */
import { playSound } from '../sound.js';
import { Refresh, isRefreshed } from './refresh.js';

const byId = id => document.getElementById(id);

export function createPage(js) {
	let quietIcon = '';
	const refresh = new Refresh({ document, storage: sessionStorage, reload: () => location.reload() });

	return {
		playSound,
		isHidden: () => document.hidden,
		isLoading: () => js.XmlHttp.lock !== null,
		reload: () => js.App.reboot(),
		refresh: version => refresh.update(version),

		/** Le joueur vient d'actualiser la page. */
		showRefreshWarning() {
			const [navigation] = performance.getEntriesByType('navigation');
			if (isRefreshed({ type: navigation?.type, wasDiscarded: document.wasDiscarded, storage: sessionStorage })) {
				byId('refreshWarning').className = '';
			}
		},

		showWindowWarning(html) {
			const warning = byId('multipleLoginWarning');
			warning.innerHTML = html;
			warning.className = '';
		},

		isPlaying: () => document.querySelector('duel-table')?.isPlaying === true,
		stopSearch: () => document.querySelector('duel-table')?.stopSearch(),
		isOnStandby: () => document.querySelector('duel-table')?.isOnStandby === true,
		showInvitation: id => document.querySelector('duel-table')?.showInvitation(id),
		currentGame: () => document.querySelector('duel-table')?.currentGame ?? null,

		addLine(html, isOld = false) {
			const history = byId('history');
			if (history === null) {
				return;
			}
			let target = history;
			if (isOld) {
				target = history.querySelector('.oldHistory');
				if (target === null) {
					target = document.createElement('div');
					target.className = 'oldHistory';
					history.prepend(target);
				}
			}
			target.insertAdjacentHTML('beforeend', html);
			history.scrollTop = history.scrollHeight;
		},

		showInk(ink) {
			const color = byId('currentColor');
			if (color !== null) {
				color.className = `color_${ink}`;
			}
		},

		showSmileys(link, input, room) {
			const path = `smileyTip?id=${link.id};input=${input};room=${room}`;
			js.XmlHttp.tipCache(path, `smileytip_${input}_${room}`, link);
		},

		forgetSmileys: room => js.XmlHttp.rmTipCache(`smileytip_chatInput_${room}`),

		showChallengeIcon(isShown) {
			const icon = byId('defy');
			if (icon === null || isShown === icon.hasAttribute('data-received')) {
				return;
			}
			icon.toggleAttribute('data-received', isShown);
			if (isShown) {
				quietIcon = icon.innerHTML;
				js.App.c.fill('defy', 'defy@icon', {});
			} else {
				icon.innerHTML = quietIcon;
			}
		},

		/** Pastilles de la page des jeux. */
		showWaitingPlayers(counts) {
			for (const badge of document.querySelectorAll('.waitingPlayer')) {
				const count = counts[badge.dataset.game] ?? 0;
				badge.hidden = count === 0;
				badge.textContent = `${count} en attente`;
			}
		},

		showNotice(html) {
			const notice = byId('notice');
			notice.className = html === null ? 'hidden' : '';
			notice.innerHTML = html ?? '';
		},

		showFragment: fragment => js.XmlHttp.onData(fragment),

		/** La place dans la file d'attente est au-dessus de chaque page, même après un rechargement. */
		showQueue() {
			const queue = byId('queue');
			if (byId('queuePos') === null) {
				queue.className = '';
				queue.innerHTML = '<div id="queuePos"></div>';
			}
		},

		hideQueue() {
			const queue = byId('queue');
			queue.className = 'hidden';
			queue.innerHTML = '';
		},
	};
}
