import { unpack, wrapHue } from '../../utils/index.js';

/**
 * The RGB channels, 0 to 255, of a color with a hue in degrees.
 *
 * @param {number} h
 * @param {number} s
 * @param {number} v
 * @returns {readonly number[]}
 * @requires 0 <= h && h < 360 && 0 <= s && s <= 1 && 0 <= v && v <= 1
 * @ensures sector0: implies(Math.floor(h / 60) === 0, result.length === 3 && Object.is(result[0], v * 255) && Object.is(result[2], v * 255 * (1 - s)))
 * @ensures sector1: implies(Math.floor(h / 60) === 1, result.length === 3 && Object.is(result[1], v * 255) && Object.is(result[2], v * 255 * (1 - s)))
 * @ensures sector2: implies(Math.floor(h / 60) === 2, result.length === 3 && Object.is(result[1], v * 255) && Object.is(result[0], v * 255 * (1 - s)))
 * @ensures sector3: implies(Math.floor(h / 60) === 3, result.length === 3 && Object.is(result[2], v * 255) && Object.is(result[0], v * 255 * (1 - s)))
 * @ensures sector4: implies(Math.floor(h / 60) === 4, result.length === 3 && Object.is(result[2], v * 255) && Object.is(result[1], v * 255 * (1 - s)))
 * @ensures sector5: implies(Math.floor(h / 60) === 5, result.length === 3 && Object.is(result[0], v * 255) && Object.is(result[1], v * 255 * (1 - s)))
 */
const hsvToRgb = (h, s, v) => {
    v *= 255;
    h /= 60;
    const i = Math.floor(h);
    const f = h - i;
    const p = v * (1 - s);
    const q = v * (1 - s * f);
    const t = v * (1 - s * (1 - f));
    switch (i) {
        case 0:
            return [v, t, p];
        case 1:
            return [q, v, p];
        case 2:
            return [p, v, t];
        case 3:
            return [p, q, v];
        case 4:
            return [t, p, v];
        case 5:
            return [v, p, q];
    }
    return [];
};

const hsv2rgb = (...args) => {
    args = unpack(args, 'hsva');
    let [h, s, v] = args;
    // achromatic colors have a powerless (NaN) hue; treat it as 0
    if (Number.isNaN(h)) h = 0;
    let r, g, b;
    if (s === 0) {
        r = g = b = v * 255;
    } else {
        [r, g, b] = hsvToRgb(wrapHue(h), s, v);
    }
    return [r, g, b, args.length > 3 ? args[3] : 1];
};

export default hsv2rgb;
