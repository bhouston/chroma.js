import { unpack } from '../../utils/index.js';
/**
 * Each ink is between 0 and 1. Black uses only the black ink.
 *
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @returns {readonly number[]}
 */
const rgbToCmyk = (r, g, b) => {
    r = r / 255;
    g = g / 255;
    b = b / 255;
    const k = 1 - Math.max(r, Math.max(g, b));
    const f = k < 1 ? 1 / (1 - k) : 0;
    const c = (1 - r - k) * f;
    const m = (1 - g - k) * f;
    const y = (1 - b - k) * f;
    return [c, m, y, k];
};

const rgb2cmyk = (...args) => {
    const [r, g, b] = unpack(args, 'rgb');
    return rgbToCmyk(r, g, b);
};

export default rgb2cmyk;
