import Color from '../Color.js';
import '../ops/luminance.js';

/**
 * @param {number} l1 relative luminance of the first color
 * @param {number} l2 relative luminance of the second color
 * @returns {number}
 * @requires 0 <= l1 && l1 <= 1 && 0 <= l2 && l2 <= 1
 * @ensures lighterFirst: implies(l1 > l2, Object.is(result, (l1 + 0.05) / (l2 + 0.05)))
 * @ensures darkerFirst: implies(l1 <= l2, Object.is(result, (l2 + 0.05) / (l1 + 0.05)))
 * @ensures maximum: implies(l1 === 1 && l2 === 0 || l1 === 0 && l2 === 1, 20.99 < result && result < 21.01)
 */
const contrastRatio = (l1, l2) =>
    l1 > l2 ? (l1 + 0.05) / (l2 + 0.05) : (l2 + 0.05) / (l1 + 0.05);

export default (a, b) => {
    // WCAG contrast ratio
    // see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#contrast-ratiodef
    a = new Color(a);
    b = new Color(b);
    const l1 = a.luminance();
    const l2 = b.luminance();
    return contrastRatio(l1, l2);
};
