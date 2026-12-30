import Color from '../Color.js';
const digits = '0123456789abcdef';

const { random } = Math;

/**
 * @param {number} u from 0 up to but not including 1
 * @returns {int}
 * @requires 0 <= u && u < 1
 * @ensures 0 <= result && result <= 15
 * @ensures below: result <= u * 16
 */
const digitIndex = (u) => Math.floor(u * 16);

/**
 * Generates a random color.
 * @param {() => number} rng - A random number generator function.
 */
export default (rng = random) => {
    let code = '#';
    for (let i = 0; i < 6; i++) {
        code += digits.charAt(digitIndex(rng()));
    }
    return new Color(code, 'hex');
};
