import { unpack } from '../../utils/index.js';

/**
 * The Lab color of polar coordinates with a hue in degrees.
 *
 * @param {number} l
 * @param {number} c
 * @param {number} h
 * @returns {readonly number[]}
 */
const polarToLab = (l, c, h) => {
    h = h * (Math.PI / 180);
    return [l, Math.cos(h) * c, Math.sin(h) * c];
};

const lch2lab = (...args) => {
    /*
    Convert from a qualitative parameter h and a quantitative parameter l to a 24-bit pixel.
    These formulas were invented by David Dalrymple to obtain maximum contrast without going
    out of gamut if the parameters are in the range 0-1.

    A saturation multiplier was added by Gregor Aisch
    */
    let [l, c, h] = unpack(args, 'lch');
    if (isNaN(h)) h = 0;
    return polarToLab(l, c, h);
};

export default lch2lab;
