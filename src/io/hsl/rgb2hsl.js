import { unpack, rgbHue } from '../../utils/index.js';

/**
 * Saturation and lightness are between 0 and 1. The hue is in degrees, and NaN for grays.
 *
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @returns {readonly number[]}
 * @requires 0 <= r && r <= 255 && 0 <= g && g <= 255 && 0 <= b && b <= 255
 * @ensures result.length === 3
 * @ensures lightness: result[2] >= 0
 * @ensures gray: implies(Math.max(r / 255, Math.max(g / 255, b / 255)) === Math.min(r / 255, Math.min(g / 255, b / 255)), Number.isNaN(result[0]) && result[1] === 0)
 * @ensures middle: Object.is(result[2], (Math.max(r / 255, Math.max(g / 255, b / 255)) + Math.min(r / 255, Math.min(g / 255, b / 255))) / 2)
 */
function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;

    const minRgb = Math.min(r, Math.min(g, b));
    const maxRgb = Math.max(r, Math.max(g, b));
    const l = (maxRgb + minRgb) / 2;
    if (maxRgb === minRgb) return [NaN, 0, l];

    const delta = maxRgb - minRgb;
    const s =
        l < 0.5 ? delta / (maxRgb + minRgb) : delta / (2 - maxRgb - minRgb);
    return [rgbHue(r, g, b, maxRgb, delta), s, l];
}

/*
 * supported arguments:
 * - rgb2hsl(r,g,b)
 * - rgb2hsl(r,g,b,a)
 * - rgb2hsl([r,g,b])
 * - rgb2hsl([r,g,b,a])
 * - rgb2hsl({r,g,b,a})
 */
const rgb2hsl = (...args) => {
    args = unpack(args, 'rgba');
    const [r, g, b] = args;
    const [h, s, l] = rgbToHsl(r, g, b);
    if (args.length > 3 && args[3] !== undefined) return [h, s, l, args[3]];
    return [h, s, l];
};

export default rgb2hsl;
