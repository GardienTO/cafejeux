const INTERVAL_MS = 200;

let lastSoundAt = 0;

export function playSound(name) {
	const isEnabled = document.querySelector('#siteSound a')?.classList.contains('on');
	if (isEnabled && Date.now() - lastSoundAt >= INTERVAL_MS) {
		lastSoundAt = Date.now();
		new Audio(`sound/${name}.mp3`).play().catch(() => {});
	}
}
