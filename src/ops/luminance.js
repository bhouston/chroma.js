import Color from '../Color.js';
import { type } from '../utils/index.js';

const EPS = 1e-7;
const MAX_ITER = 20;

Color.prototype.luminance = function (lum, mode = 'rgb') {
    if (lum !== undefined && type(lum) === 'number') {
        if (lum === 0) {
            // return pure black
            return new Color([0, 0, 0, this._rgb[3]], 'rgb');
        }
        if (lum === 1) {
            // return pure white
            return new Color([255, 255, 255, this._rgb[3]], 'rgb');
        }
        // compute new color using...
        let cur_lum = this.luminance();
        let max_iter = MAX_ITER;

        const test = (low, high) => {
            const mid = low.interpolate(high, 0.5, mode);
            const lm = mid.luminance();
            if (Math.abs(lum - lm) < EPS || !max_iter--) {
                // close enough
                return mid;
            }
            return lm > lum ? test(low, mid) : test(mid, high);
        };

        const rgb = (
            cur_lum > lum
                ? test(new Color([0, 0, 0]), this)
                : test(this, new Color([255, 255, 255]))
        ).rgb(false);
        return new Color([...rgb, this._rgb[3]]);
    }
    return rgb2luminance(...this._rgb.slice(0, 3));
};

/**
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @returns {number}
 * @requires 0 <= r && r <= 255 && 0 <= g && g <= 255 && 0 <= b && b <= 255
 * @ensures black: implies(r === 0 && g === 0 && b === 0, result === 0)
 */
const rgb2luminance = (r, g, b) => {
    // relative luminance
    // see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
    r = luminance_x(r);
    g = luminance_x(g);
    b = luminance_x(b);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * The linear light, 0 to 1, of a channel from 0 to 255.
 *
 * @param {number} x
 * @returns {number}
 * @requires 0 <= x && x <= 255
 * @ensures result >= 0
 * @ensures implies(x === 0, result === 0)
 * @ensures dark: implies(x / 255 <= 0.03928, Object.is(result, x / 255 / 12.92))
 */
const luminance_x = (x) => {
    x /= 255;
    if (x <= 0.03928) return x / 12.92;
    return Math.pow((x + 0.055) / 1.055, 2.4);
};
