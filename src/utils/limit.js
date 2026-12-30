/**
 * Clamp a number to a closed range.
 *
 * @param {number} x
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
const limit = (x, low = 0, high = 1) => {
    return Math.min(Math.max(low, x), high);
};

export default limit;
