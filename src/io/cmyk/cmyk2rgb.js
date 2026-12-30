import { unpack } from '../../utils/index.js';

/**
 * The amount of light, 0 to 255, that one ink and black leave.
 *
 * @param {number} ink
 * @param {number} k
 * @returns {number}
 * @requires 0 <= ink && ink <= 1 && 0 <= k && k <= 1
 * @ensures full: implies(ink === 1 || k === 1, result === 0)
 * @ensures none: implies(ink === 0 && k === 0, result === 255)
 */
const inkToChannel = (ink, k) => (ink >= 1 ? 0 : 255 * (1 - ink) * (1 - k));

const cmyk2rgb = (...args) => {
    args = unpack(args, 'cmyka');
    const [c, m, y, k] = args;
    const alpha = args.length > 4 ? args[4] : 1;
    if (k === 1) return [0, 0, 0, alpha];
    return [
        inkToChannel(c, k), // r
        inkToChannel(m, k), // g
        inkToChannel(y, k), // b
        alpha
    ];
};

export default cmyk2rgb;
