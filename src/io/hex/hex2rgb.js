import { splitNum } from '../num/num2rgb.js';

const RE_HEX = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
const RE_HEXA = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/;

/**
 * Split a 32-bit number into red, green, blue and an alpha from 0 to 1.
 *
 * @param {uint32} u
 * @returns {readonly number[]}
 * @ensures result.length === 4
 * @ensures bytes: 0 <= result[0] && result[0] <= 255 && 0 <= result[1] && result[1] <= 255 && 0 <= result[2] && result[2] <= 255
 * @ensures alpha: Object.is(result[3], (u & 0xff) / 255)
 * @ensures opaque: implies((u & 0xff) === 0xff, result[3] === 1)
 */
const splitRgba = (u) => [
    (u >> 24) & 0xff,
    (u >> 16) & 0xff,
    (u >> 8) & 0xff,
    (u & 0xff) / 0xff
];

const hex2rgb = (hex) => {
    if (hex.match(RE_HEX)) {
        // remove optional leading #
        if (hex.length === 4 || hex.length === 7) {
            hex = hex.substr(1);
        }
        // expand short-notation to full six-digit
        if (hex.length === 3) {
            hex = hex.split('');
            hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
        }
        return splitNum(parseInt(hex, 16));
    }

    // match rgba hex format, eg #FF000077
    if (hex.match(RE_HEXA)) {
        if (hex.length === 5 || hex.length === 9) {
            // remove optional leading #
            hex = hex.substr(1);
        }
        // expand short-notation to full eight-digit
        if (hex.length === 4) {
            hex = hex.split('');
            hex =
                hex[0] +
                hex[0] +
                hex[1] +
                hex[1] +
                hex[2] +
                hex[2] +
                hex[3] +
                hex[3];
        }
        return splitRgba(parseInt(hex, 16));
    }

    // we used to check for css colors here
    // if _input.css? and rgb = _input.css hex
    //     return rgb

    throw new Error(`unknown hex color: ${hex}`);
};

export default hex2rgb;
