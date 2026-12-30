import Color from '../Color.js';
import { lerp } from '../utils/index.js';

/**
 * The way from one hue to another along the shorter arc, in degrees.
 *
 * @param {number} hue0
 * @param {number} hue1
 * @returns {number}
 * @requires 0 <= hue0 && hue0 <= 360 && 0 <= hue1 && hue1 <= 360
 * @ensures up: implies(hue1 >= hue0 && hue1 - hue0 <= 180, result === hue1 - hue0)
 * @ensures down: implies(hue1 <= hue0 && hue0 - hue1 <= 180, result === hue1 - hue0)
 * @ensures upAcrossZero: implies(hue1 - hue0 > 180, result <= 0)
 * @ensures downAcrossZero: implies(hue0 - hue1 > 180, result >= 0)
 */
const hueStep = (hue0, hue1) => {
    if (hue1 > hue0 && hue1 - hue0 > 180) return hue1 - (hue0 + 360);
    if (hue1 < hue0 && hue0 - hue1 > 180) return hue1 + 360 - hue0;
    return hue1 - hue0;
};

export default (col1, col2, f, m) => {
    let xyz0, xyz1;
    if (m === 'hsl') {
        xyz0 = col1.hsl();
        xyz1 = col2.hsl();
    } else if (m === 'hsv') {
        xyz0 = col1.hsv();
        xyz1 = col2.hsv();
    } else if (m === 'hcg') {
        xyz0 = col1.hcg();
        xyz1 = col2.hcg();
    } else if (m === 'hsi') {
        xyz0 = col1.hsi();
        xyz1 = col2.hsi();
    } else if (m === 'lch' || m === 'hcl') {
        m = 'hcl';
        xyz0 = col1.hcl();
        xyz1 = col2.hcl();
    } else if (m === 'oklch') {
        // only the first three values, colors with alpha have a fourth one
        xyz0 = col1.oklch().slice(0, 3).reverse();
        xyz1 = col2.oklch().slice(0, 3).reverse();
    }

    let hue0, hue1, sat0, sat1, lbv0, lbv1;
    if (m.substr(0, 1) === 'h' || m === 'oklch') {
        [hue0, sat0, lbv0] = xyz0;
        [hue1, sat1, lbv1] = xyz1;
    }

    let sat, hue;

    if (!isNaN(hue0) && !isNaN(hue1)) {
        // both colors have hue
        hue = hue0 + f * hueStep(hue0, hue1);
    } else if (!isNaN(hue0)) {
        hue = hue0;
        // Freezing saturation at sat0 keeps colors looking vivid while
        // shading/tinting toward an achromatic endpoint (e.g. shade(0.5)).
        // But once f fully reaches that endpoint (f === 1), the result must
        // equal it exactly, so the freeze has to stop there and fall through
        // to the normal interpolation, which resolves to sat1 (see #310).
        if (f < 1 && (lbv1 == 1 || lbv1 == 0) && m != 'hsv') sat = sat0;
    } else if (!isNaN(hue1)) {
        hue = hue1;
        if (f > 0 && (lbv0 == 1 || lbv0 == 0) && m != 'hsv') sat = sat1;
    } else {
        hue = Number.NaN;
    }

    if (sat === undefined) sat = lerp(sat0, sat1, f);
    const lbv = lerp(lbv0, lbv1, f);
    return m === 'oklch'
        ? new Color([lbv, sat, hue], m)
        : new Color([hue, sat, lbv], m);
};
