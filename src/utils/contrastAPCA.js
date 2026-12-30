import Color from '../Color.js';
import mix from '../generator/mix.js';

/**
 * @license
 *
 * The APCA contrast prediction algorithm is based of the formulas published
 * in the APCA-1.0.98G specification by Myndex. The specification is available at:
 * https://raw.githubusercontent.com/Myndex/apca-w3/master/images/APCAw3_0.1.17_APCA0.0.98G.svg
 *
 * Note that the APCA implementation is still beta, so please update to
 * future versions of chroma.js when they become available.
 *
 * You can read more about the APCA Readability Criterion at
 * https://readtech.org/ARC/
 */

// constants
const W_offset = 0.027;
const P_in = 0.0005;
const P_out = 0.1;
const R_scale = 1.14;
const B_threshold = 0.022;
const B_exp = 1.414;

/**
 * Soft clamp for black levels.
 *
 * @param {number} l
 * @returns {number}
 * @requires 0 <= l && l <= 1.01
 * @ensures result >= l
 * @ensures implies(l >= 0.022, result === l)
 */
const clampBlack = (l) =>
    l >= B_threshold ? l : l + Math.pow(B_threshold - l, B_exp);

/**
 * Remove noise and the offset from a raw contrast, and scale it to 100.
 *
 * @param {number} C
 * @returns {number}
 * @ensures noise: implies(-0.1 < C && C < 0.1, result === 0)
 * @ensures sign1: implies(0.1 <= C && C <= 2, result > 7)
 * @ensures sign2: implies(-2 <= C && C <= -0.1, result < -7)
 */
const scaleContrast = (C) => {
    // clamp minimum contrast then offset
    const S_apc = Math.abs(C) < P_out ? 0 : C > 0 ? C - W_offset : C + W_offset;
    // scale to 100
    return S_apc * 100;
};

/**
 * The contrast between two luminances. It is positive for dark text.
 *
 * @param {number} l_text
 * @param {number} l_bg
 * @returns {number}
 * @requires 0 <= l_text && l_text <= 1.01 && 0 <= l_bg && l_bg <= 1.01
 * @ensures same: implies(l_text === l_bg && l_bg >= 0.022, result === 0)
 */
const apcaContrast = (l_text, l_bg) => {
    // soft clamp black levels
    const Y_text = clampBlack(l_text);
    const Y_bg = clampBlack(l_bg);

    // normal polarity (dark text on light background)
    const S_norm = Math.pow(Y_bg, 0.56) - Math.pow(Y_text, 0.57);
    // reverse polarity (light text on dark background)
    const S_rev = Math.pow(Y_bg, 0.65) - Math.pow(Y_text, 0.62);
    // clamp noise then scale
    const C =
        Math.abs(Y_bg - Y_text) < P_in
            ? 0
            : Y_text < Y_bg
              ? S_norm * R_scale
              : S_rev * R_scale;
    return scaleContrast(C);
};

export default (text, bg) => {
    // parse input colors
    text = new Color(text);
    bg = new Color(bg);
    // if text color has alpha, blend against background
    if (text.alpha() < 1) {
        text = mix(bg, text, text.alpha(), 'rgb');
    }
    const l_text = lum(...text.rgb());
    const l_bg = lum(...bg.rgb());

    return apcaContrast(l_text, l_bg);
};

/**
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @returns {number}
 * @requires 0 <= r && r <= 255 && 0 <= g && g <= 255 && 0 <= b && b <= 255
 * @ensures black: implies(r === 0 && g === 0 && b === 0, result === 0)
 */
function lum(r, g, b) {
    r = Math.pow(r / 255, 2.4);
    g = Math.pow(g / 255, 2.4);
    b = Math.pow(b / 255, 2.4);
    return 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
}
