import { Bitmap } from '../../stage/bitmaps.js';
import { IDENTITY, SAME_COLORS } from '../../stage/geometry.js';
import { ImageNode } from '../../stage/nodes.js';

const SIZE = 300;
const CENTER = SIZE / 2;
const BLACK = 0xff000000;
const TWENTIETHS = 20;
const GRAY = [...[1, 2, 3].flatMap(() => [1 / 3, 1 / 3, 1 / 3, 0, 0]), 0, 0, 0, 1, 0];

/**
 * Fin d'une partie, comme dans le fichier d'origine : le titre tombe sur la dernière image du jeu, qui ondule, puis le
 * texte apparaît. Une étape par image.
 */
export class EndScreen {
	#clip;
	#picture;
	/** Déplacement de chaque pixel par la vague, de -0,5 à 0,5. */
	#strengths;
	#shown;
	#title;
	#text;
	#step = this.#fall;
	#scale = 50;
	#wave = 0;
	#speed = 80;
	#blur = 200;

	/**
	 * @param {Clip} clip clip vide, de la bibliothèque de l'écran de fin
	 * @param {number} screen image du titre
	 */
	constructor(clip, game, screen, text) {
		this.#clip = clip;
		this.#shown = this.#paint(game);
		this.#shown.filter(this.#shown, [0, 0, SIZE, SIZE], [0, 0], { type: 'ColorMatrix', matrix: GRAY });
		this.#picture = readPixels(this.#shown);
		// Plus ce dessin est rouge, plus les pixels viennent de bas.
		const map = this.#add('mcMap', 1);
		this.#strengths = Float32Array.from(readPixels(this.#paint(map)), pixel => ((pixel & 255) - 128) / 256);
		clip.remove(map);

		clip.add(new ImageNode(clip.stage, this.#shown, true), 0);
		this.#title = this.#add('mcMsg', 1);
		this.#title.go(screen, false);
		this.#title.setPosition(CENTER * TWENTIETHS, 1000 * TWENTIETHS);
		this.#text = text.toLowerCase();
	}

	update() {
		this.#step?.();
	}

	#fall() {
		const top = CENTER + (this.#scale - 1) * 10;
		this.#title.setPosition(CENTER * TWENTIETHS, top * TWENTIETHS);
		this.#scale = this.#scale * 0.5 - 0.1;
		if (this.#scale < 1) {
			this.#scale = 1;
			this.#title.filters = [
				{
					type: 'Glow',
					color: 0,
					alpha: 1,
					blurX: 4,
					blurY: 4,
					strength: 4,
					quality: 1,
					inner: false,
					knockout: false,
				},
			];
			this.#step = this.#shake;
		}
		this.#title.setTurn({ scaleX: this.#scale, scaleY: this.#scale });
	}

	#shake() {
		this.#speed = (this.#speed - this.#wave * 0.5) * 0.7;
		this.#wave += this.#speed;
		this.#drawWave();
		const shift = -this.#wave * 0.5;
		this.#title.setPosition(CENTER * TWENTIETHS, (CENTER + shift) * TWENTIETHS);
		if (Math.abs(shift) + Math.abs(this.#speed) < 1) {
			this.#step = this.#reveal;
		}
	}

	#drawWave() {
		const image = this.#shown.context.createImageData(SIZE, SIZE);
		const pixels = new Uint32Array(image.data.buffer);
		for (let i = 0; i < pixels.length; i++) {
			const y = Math.round(Math.floor(i / SIZE) + this.#strengths[i] * this.#wave);
			pixels[i] = this.#picture[Math.max(0, Math.min(SIZE - 1, y)) * SIZE + (i % SIZE)];
		}
		this.#shown.replace(image);
	}

	#reveal() {
		let node = this.#clip.at(2);
		if (node === null) {
			node = this.#add('mcText', 2);
			node.setPosition(CENTER * TWENTIETHS, CENTER * TWENTIETHS);
			node.children[0].text = this.#text;
		}
		const blurX = Math.max(0, this.#blur);
		node.filters = blurX === 0 ? [] : [{ type: 'Blur', blurX, blurY: 0, quality: 1 }];
		this.#clip.touch();
		if (blurX === 0) {
			this.#step = null;
		}
		this.#blur = this.#blur * 0.5 - 1;
	}

	#add(symbol, depth) {
		const { stage, library } = this.#clip;
		const node = library.create(stage, library.find(symbol));
		this.#clip.add(node, depth);
		return stage.start(node, symbol, { isByProgram: true });
	}

	#paint(node) {
		const bitmap = new Bitmap(SIZE, SIZE, false, BLACK);
		bitmap.draw(node, IDENTITY, SAME_COLORS, null, null, false);
		return bitmap;
	}
}

/** @return {Uint32Array} un nombre par pixel, dont le dernier octet est son rouge */
function readPixels({ context }) {
	return new Uint32Array(context.getImageData(0, 0, SIZE, SIZE).data.buffer);
}
