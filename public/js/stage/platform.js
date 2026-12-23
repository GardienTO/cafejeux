/** Ce que le moteur attend du navigateur. Les tests le remplacent. */
export const platform = {
	createCanvas(width, height) {
		const canvas = document.createElement('canvas');
		canvas.width = width;
		canvas.height = height;
		return canvas;
	},

	async loadImage(url) {
		const image = new Image();
		image.src = url;
		await image.decode();
		return image;
	},

	async loadJson(url) {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`${url} a répondu ${response.status}`);
		}
		return response.json();
	},

	loadModule: url => import(url),
};
