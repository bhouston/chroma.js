/*
 * Based on implementation by Neil Bartlett
 * https://github.com/neilbartlett/color-temperature
 */

/**
 * The color of a black body.
 *
 * @param {number} kelvin
 * @returns {readonly number[]}
 * @requires 0 <= kelvin && kelvin <= 40000
 * @ensures result.length === 4 && result[3] === 1
 * @ensures implies(kelvin < 6600, result[0] === 255)
 * @ensures implies(kelvin >= 6600, result[2] === 255)
 */
const temperature2rgb = (kelvin) => {
    const temp = kelvin / 100;
    if (temp < 66) {
        const g =
            temp < 6
                ? 0
                : -155.25485562709179 -
                  0.44596950469579133 * (temp - 2) +
                  104.49216199393888 * Math.log(temp - 2);
        const b =
            temp < 20
                ? 0
                : -254.76935184120902 +
                  0.8274096064007395 * (temp - 10) +
                  115.67994401066147 * Math.log(temp - 10);
        return [255, g, b, 1];
    }
    const r =
        351.97690566805693 +
        0.114206453784165 * (temp - 55) -
        40.25366309332127 * Math.log(temp - 55);
    const g =
        325.4494125711974 +
        0.07943456536662342 * (temp - 50) -
        28.0852963507957 * Math.log(temp - 50);
    return [r, g, 255, 1];
};

export default temperature2rgb;
