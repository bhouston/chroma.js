const { PI, min, max } = Math;

/**
 * Round to two decimals.
 *
 * @param {number} a
 * @returns {number}
 * @ensures implies(a >= 0, result >= 0)
 * @ensures implies(a <= 0, result <= 0)
 * @ensures implies(a === 0.125, result === 0.13)
 */
const rnd2 = (a) => Math.round(a * 100) / 100;
/**
 * Round to three decimals.
 *
 * @param {number} a
 * @returns {number}
 * @ensures implies(a >= 0, result >= 0)
 * @ensures implies(a <= 0, result <= 0)
 * @ensures implies(a === 0.0005, result === 0.001)
 */
const rnd3 = (a) => Math.round(a * 1000) / 1000;

export { default as clip_rgb } from './clip_rgb.js';
export { default as limit } from './limit.js';
export { default as type } from './type.js';
export { default as unpack } from './unpack.js';
export { default as last } from './last.js';

const TWOPI = PI * 2;
const PITHIRD = PI / 3;
const DEG2RAD = PI / 180;
const RAD2DEG = 180 / PI;

/**
 * Interpolate linearly from a to b.
 *
 * @param {number} a
 * @param {number} b
 * @param {number} f
 * @returns {number}
 * @requires Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(f)
 * @ensures implies(f === 0 && Number.isFinite(b - a), result === a)
 * @ensures implies(b - a === 0, result === a)
 * @ensures implies(a === 0 && f === 1, result === b)
 */
function lerp(a, b, f) {
    return a + f * (b - a);
}

/**
 * Move a hue in degrees that is less than one turn off into [0, 360). A
 * negative hue so close to 0 that adding 360 rounds to 360 is excluded.
 *
 * @param {number} h
 * @returns {number}
 * @requires -360 < h && h < 720 && (h >= 0 || h <= -1e-13)
 * @ensures 0 <= result && result < 360
 * @ensures implies(0 <= h && h < 360, result === h)
 */
function wrapHue(h) {
    if (h === 360) h = 0;
    if (h > 360) h -= 360;
    if (h < 0) h += 360;
    return h;
}

/**
 * The hue in degrees of an RGB color with at least two different channels.
 *
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @param {number} max the largest channel
 * @param {number} delta the largest minus the smallest channel
 * @returns {number}
 * @ensures implies(r === 255 && g === 0 && b === 0 && max === 255 && delta === 255, result === 0)
 * @ensures implies(r === 255 && g === 255 && b === 0 && max === 255 && delta === 255, result === 60)
 * @ensures implies(r === 0 && g === 255 && b === 0 && max === 255 && delta === 255, result === 120)
 * @ensures implies(r === 0 && g === 255 && b === 255 && max === 255 && delta === 255, result === 180)
 * @ensures implies(r === 0 && g === 0 && b === 255 && max === 255 && delta === 255, result === 240)
 * @ensures implies(r === 255 && g === 0 && b === 255 && max === 255 && delta === 255, result === 300)
 */
function rgbHue(r, g, b, max, delta) {
    let h = NaN;
    if (r === max) h = (g - b) / delta;
    if (g === max) h = 2 + (b - r) / delta;
    if (b === max) h = 4 + (r - g) / delta;
    h *= 60;
    if (h < 0) h += 360;
    return h;
}

/**
 * The position of a channel letter in the values of a color mode, or a
 * negative number. The letters come from the name of the mode, without ok. The
 * name gl does not list its channels, which are red, green and blue.
 *
 * @param {string} mode
 * @param {string} channel
 * @returns {int}
 * @requires mode !== 'gl' && channel.length === 1 && mode.length <= 100
 * @ensures implies(result >= 0 && mode.startsWith('ok'), mode.charAt(result + 2) === channel)
 * @ensures implies(result >= 0 && !mode.startsWith('ok'), mode.charAt(result) === channel)
 * @ensures implies(!mode.includes(channel), result < 0)
 */
function channelIndex(mode, channel) {
    return mode.indexOf(channel) - (mode.startsWith('ok') ? 2 : 0);
}

/**
 * Reverse the first three elements of an array
 *
 * @param {any[]} arr
 * @returns {any[]}
 */
function reverse3(arr) {
    return [...arr.slice(0, 3).reverse(), ...arr.slice(3)];
}

export {
    PI,
    TWOPI,
    PITHIRD,
    DEG2RAD,
    RAD2DEG,
    min,
    max,
    rnd2,
    rnd3,
    reverse3,
    lerp,
    wrapHue,
    rgbHue,
    channelIndex
};
