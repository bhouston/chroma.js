import { unpack } from '../../utils/index.js';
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
const joinNum = (r, g, b) => (r << 16) + (g << 8) + b;

const rgb2num = (...args) => {
    // channels are stored as floats, so round them like rgb2hex does
    const [r, g, b] = unpack(args, 'rgb').map(round);
    return joinNum(r, g, b);
};

export default rgb2num;
