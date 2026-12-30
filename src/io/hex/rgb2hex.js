import { unpack, last } from '../../utils/index.js';
const { round } = Math;

/**
 * Join three bytes to a 24-bit number.
 *
 * @param {uint8} r
 * @param {uint8} g
 * @param {uint8} b
 * @returns {number}
 * @ensures 0 <= result && result <= 0xffffff
 * @ensures red: result >> 16 === r
 * @ensures green: ((result >> 8) & 0xff) === g
 * @ensures blue: (result & 0xff) === b
 */
const joinBytes = (r, g, b) => (r << 16) | (g << 8) | b;

/**
 * The alpha channel as a byte.
 *
 * @param {number} a
 * @returns {number}
 * @requires !Number.isNaN(a)
 * @ensures result >= 0
 * @ensures result <= 255
 * @ensures Number.isInteger(result)
 * @ensures ends: implies(a <= 0, result === 0) && implies(a >= 1, result === 255)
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
