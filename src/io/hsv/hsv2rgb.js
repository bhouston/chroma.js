import { unpack, wrapHue } from '../../utils/index.js';

/**
 * The RGB channels, 0 to 255, of a color with a hue in degrees.
 *
 * @param {number} h
 * @param {number} s
 * @param {number} v
 * @returns {readonly number[]}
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
