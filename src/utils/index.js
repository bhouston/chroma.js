const { PI, min, max } = Math;

/**
 * Round to two decimals.
 *
 * @param {number} a
 * @returns {number}
 */
const rnd2 = (a) => Math.round(a * 100) / 100;
/**
 * Round to three decimals.
 *
 * @param {number} a
 * @returns {number}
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
