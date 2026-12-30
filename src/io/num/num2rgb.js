import { type } from '../../utils/index.js';

/**
 * Split a 24-bit number into its red, green and blue bytes.
 *
 * @param {number} u
 * @returns {readonly number[]}
 * @requires 0 <= u && u <= 0xffffff
 * @ensures result.length === 4 && result[3] === 1
 * @ensures bytes: 0 <= result[0] && result[0] <= 255 && 0 <= result[1] && result[1] <= 255 && 0 <= result[2] && result[2] <= 255
 * @ensures nothingLost: ((result[0] << 16) | (result[1] << 8) | result[2]) === (u | 0)
 */
export const splitNum = (u) => [u >> 16, (u >> 8) & 0xff, u & 0xff, 1];

const num2rgb = (num) => {
    if (type(num) == 'number' && num >= 0 && num <= 0xffffff) {
        return splitNum(num);
    }
    throw new Error('unknown num color: ' + num);
};

export default num2rgb;
