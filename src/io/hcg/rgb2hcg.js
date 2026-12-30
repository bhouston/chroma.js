import { unpack, rgbHue } from '../../utils/index.js';

/**
 * Chroma and grayness are between 0 and 1. The hue is in degrees, and NaN for grays.
 *
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @returns {readonly number[]}
 * @requires 0 <= r && r <= 255 && 0 <= g && g <= 255 && 0 <= b && b <= 255
 * @ensures result.length === 3
 * @ensures chroma: implies(result[1] !== 0, Object.is(result[1], Math.max(r / 255, Math.max(g / 255, b / 255)) - Math.min(r / 255, Math.min(g / 255, b / 255))))
 */
function rgbToHcg(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const minRgb = Math.min(r, Math.min(g, b));
    const maxRgb = Math.max(r, Math.max(g, b));
    const delta = maxRgb - minRgb;
    const _g = delta < 1 ? minRgb / (1 - delta) : 0;
    if (delta === 0) return [NaN, 0, _g];
    return [rgbHue(r, g, b, maxRgb, delta), delta, _g];
}

const rgb2hcg = (...args) => {
    const [r, g, b] = unpack(args, 'rgb');
    return rgbToHcg(r, g, b);
};

export default rgb2hcg;
