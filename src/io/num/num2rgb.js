import { type } from '../../utils/index.js';

/**
 * Split a 24-bit number into its red, green and blue bytes.
 *
 * @param {number} u
 * @returns {readonly number[]}
 */
export const splitNum = (u) => [u >> 16, (u >> 8) & 0xff, u & 0xff, 1];

const num2rgb = (num) => {
    if (type(num) == 'number' && num >= 0 && num <= 0xffffff) {
        return splitNum(num);
    }
    throw new Error('unknown num color: ' + num);
};

export default num2rgb;
