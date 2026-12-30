import { unpack, last } from '../../utils/index.js';
const { round } = Math;

/**
 * Join three bytes to a 24-bit number.
 *
 * @param {uint8} r
 * @param {uint8} g
 * @param {uint8} b
 * @returns {number}
 */
const joinBytes = (r, g, b) => (r << 16) | (g << 8) | b;

/**
 * The alpha channel as a byte.
 *
 * @param {number} a
 * @returns {number}
 */
const alphaByte = (a) => Math.round(Math.min(Math.max(0, a), 1) * 255);

const rgb2hex = (...args) => {
    let [r, g, b, a] = unpack(args, 'rgba');
    let mode = last(args) || 'auto';
    if (a === undefined) a = 1;
    if (mode === 'auto') {
        mode = a < 1 ? 'rgba' : 'rgb';
    }
    r = round(r);
    g = round(g);
    b = round(b);
    const u = joinBytes(r, g, b);
    let str = '000000' + u.toString(16); //#.toUpperCase();
    str = str.substr(str.length - 6);
    let hxa = '0' + alphaByte(a).toString(16);
    hxa = hxa.substr(hxa.length - 2);
    switch (mode.toLowerCase()) {
        case 'rgba':
            return `#${str}${hxa}`;
        case 'argb':
            return `#${hxa}${str}`;
        default:
            return `#${str}`;
    }
};

export default rgb2hex;
