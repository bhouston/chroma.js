import { unpack, rgbHue } from '../../utils/index.js';

/**
 * Saturation and value are between 0 and 1. The hue is in degrees, and NaN for grays.
 *
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @returns {readonly number[]}
 * @requires 0 <= r && r <= 255 && 0 <= g && g <= 255 && 0 <= b && b <= 255
 * @ensures result.length === 3
 * @ensures value: Object.is(result[2], Math.max(r, Math.max(g, b)) / 255)
 * @ensures gray: implies(Math.max(r, Math.max(g, b)) === Math.min(r, Math.min(g, b)), Number.isNaN(result[0]) && result[1] === 0)
 * @ensures saturation: implies(Math.max(r, Math.max(g, b)) !== Math.min(r, Math.min(g, b)), Object.is(result[1], (Math.max(r, Math.max(g, b)) - Math.min(r, Math.min(g, b))) / Math.max(r, Math.max(g, b))))
 */
function rgbToHsv(r, g, b) {
    const min_ = Math.min(r, Math.min(g, b));
    const max_ = Math.max(r, Math.max(g, b));
    const v = max_ / 255;
    if (max_ === min_) return [NaN, 0, v];
    const delta = max_ - min_;
    return [rgbHue(r, g, b, max_, delta), delta / max_, v];
}

/*
 * supported arguments:
 * - rgb2hsv(r,g,b)
 * - rgb2hsv([r,g,b])
 * - rgb2hsv({r,g,b})
 */
const rgb2hsv = (...args) => {
    args = unpack(args, 'rgb');
    const [r, g, b] = args;
    return rgbToHsv(r, g, b);
};

export default rgb2hsv;
