import { unpack, RAD2DEG } from '../../utils/index.js';
const { atan2, round } = Math;

/**
 * The distance of a Lab color from the gray axis.
 *
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
const chromaOf = (a, b) => Math.sqrt(a * a + b * b);

const lab2lch = (...args) => {
    const [l, a, b] = unpack(args, 'lab');
    const c = chromaOf(a, b);
    let h = (atan2(b, a) * RAD2DEG + 360) % 360;
    if (round(c * 10000) === 0) h = Number.NaN;
    return [l, c, h];
};

export default lab2lch;
