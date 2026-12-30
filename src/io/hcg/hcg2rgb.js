import { unpack, wrapHue } from '../../utils/index.js';

/*
 * this is basically just HSV with some minor tweaks
 *
 * hue.. [0..360]
 * chroma .. [0..1]
 * grayness .. [0..1]
 */

/**
 * The RGB channels, 0 to 255, of a color with a hue in degrees.
 *
 * @param {number} h
 * @param {number} c
 * @param {number} _g
 * @returns {readonly number[]}
 * @requires 0 <= h && h < 360 && 0 <= c && c <= 1 && 0 <= _g && _g <= 1
 * @ensures dark0: implies(Math.floor(h / 60) === 0, result.length === 3 && Object.is(result[2], _g * 255 * (1 - c)))
 * @ensures dark1: implies(Math.floor(h / 60) === 1, result.length === 3 && Object.is(result[2], _g * 255 * (1 - c)))
 * @ensures dark2: implies(Math.floor(h / 60) === 2, result.length === 3 && Object.is(result[0], _g * 255 * (1 - c)))
 * @ensures dark3: implies(Math.floor(h / 60) === 3, result.length === 3 && Object.is(result[0], _g * 255 * (1 - c)))
 * @ensures dark4: implies(Math.floor(h / 60) === 4, result.length === 3 && Object.is(result[1], _g * 255 * (1 - c)))
 * @ensures dark5: implies(Math.floor(h / 60) === 5, result.length === 3 && Object.is(result[1], _g * 255 * (1 - c)))
 * @ensures bright0: implies(Math.floor(h / 60) === 0, Object.is(result[0], _g * 255 * (1 - c) + c * 255))
 * @ensures bright1: implies(Math.floor(h / 60) === 1, Object.is(result[1], _g * 255 * (1 - c) + c * 255))
 * @ensures bright2: implies(Math.floor(h / 60) === 2, Object.is(result[1], _g * 255 * (1 - c) + c * 255))
 * @ensures bright3: implies(Math.floor(h / 60) === 3, Object.is(result[2], _g * 255 * (1 - c) + c * 255))
 * @ensures bright4: implies(Math.floor(h / 60) === 4, Object.is(result[2], _g * 255 * (1 - c) + c * 255))
 * @ensures bright5: implies(Math.floor(h / 60) === 5, Object.is(result[0], _g * 255 * (1 - c) + c * 255))
 */
const hcgToRgb = (h, c, _g) => {
    _g = _g * 255;
    const _c = c * 255;
    h /= 60;
    const i = Math.floor(h);
    const f = h - i;
    const p = _g * (1 - c);
    const q = p + _c * (1 - f);
    const t = p + _c * f;
    const v = p + _c;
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

const hcg2rgb = (...args) => {
    args = unpack(args, 'hcga');
    let [h, c, _g] = args;
    // achromatic colors have a powerless (NaN) hue; treat it as 0
    if (Number.isNaN(h)) h = 0;
    let r, g, b;
    if (c === 0) {
        r = g = b = _g * 255;
    } else {
        [r, g, b] = hcgToRgb(wrapHue(h), c, _g);
    }
    return [r, g, b, args.length > 3 ? args[3] : 1];
};

export default hcg2rgb;
