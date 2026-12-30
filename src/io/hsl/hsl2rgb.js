import { unpack } from '../../utils/index.js';

/**
 * One RGB channel, 0 to 1, of an HSL color. The channel lies between t1 and t2.
 *
 * @param {number} t1
 * @param {number} t2
 * @param {number} t3 the hue in turns, shifted for the channel
 * @returns {number}
 * @requires 0 <= t1 && t1 <= t2 && t2 <= 1
 * @requires -1 <= t3 && t3 <= 2
 * @ensures peak: implies(t3 === 0.25 || t3 === -0.75 || t3 === 1.25, result === t2)
 * @ensures valley: implies(t3 === 0.75 || t3 === -0.25 || t3 === 1.75, result === t1)
 */
const hslChannel = (t1, t2, t3) => {
    if (t3 < 0) t3 += 1;
    if (t3 > 1) t3 -= 1;
    if (6 * t3 < 1) return t1 + (t2 - t1) * 6 * t3;
    if (2 * t3 < 1) return t2;
    if (3 * t3 < 2) return t1 + (t2 - t1) * (2 / 3 - t3) * 6;
    return t1;
};

const hsl2rgb = (...args) => {
    args = unpack(args, 'hsla');
    let [h, s, l] = args;
    // achromatic colors have a powerless (NaN) hue; treat it as 0
    if (Number.isNaN(h)) h = 0;
    let r, g, b;
    if (s === 0) {
        r = g = b = l * 255;
    } else {
        const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const t1 = 2 * l - t2;
        const h_ = h / 360;
        r = hslChannel(t1, t2, h_ + 1 / 3) * 255;
        g = hslChannel(t1, t2, h_) * 255;
        b = hslChannel(t1, t2, h_ - 1 / 3) * 255;
    }
    if (args.length > 3) {
        // keep alpha channel
        return [r, g, b, args[3]];
    }
    return [r, g, b, 1];
};

export default hsl2rgb;
