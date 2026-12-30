# VerifyScript study

This branch adds [VerifyScript](https://verifyscript.org) contracts to chroma.js. Run them from the repository root:

```sh
npx verifyscript@0.0.22 check --isolated src/generator/average.js src/generator/bezier.js src/generator/blend.js src/generator/cubehelix.js src/generator/random.js src/generator/scale.js src/interpolator/_hsx.js src/io/cmyk/cmyk2rgb.js src/io/cmyk/rgb2cmyk.js src/io/css/css2rgb.js src/io/hcg/hcg2rgb.js src/io/hcg/rgb2hcg.js src/io/hex/hex2rgb.js src/io/hex/rgb2hex.js src/io/hsl/hsl2rgb.js src/io/hsl/rgb2hsl.js src/io/hsv/hsv2rgb.js src/io/hsv/rgb2hsv.js src/io/lab/lab2rgb.js src/io/lab/rgb2lab.js src/io/lch/lab2lch.js src/io/lch/lch2lab.js src/io/num/num2rgb.js src/io/num/rgb2num.js src/io/temp/temperature2rgb.js src/ops/luminance.js src/utils/analyze.js src/utils/contrast.js src/utils/contrastAPCA.js src/utils/delta-e.js src/utils/index.js src/utils/limit.js
```

The check verifies 62 functions without a diagnostic. It takes several minutes. The contracts cover

- the calculations behind the conversions to and from `cmyk`, `hcg`, `hsl`, `hsv`, `lab`, `lch`, `num` and `hex`,
- hues: the hue of the six pure colors, the way between two hues, their mean and their difference,
- the blend modes for black and white,
- linear interpolation at its start and between equal values,
- the WCAG contrast ratio, the APCA contrast and the relative luminance of black,
- color classes, breaks, padding and the range of indexes behind `chroma.scale`,
- numbers and percentages in CSS colors, and the rounding of channels,
- the position of a channel for `get` and `set`,
- the color of a temperature, random digits and the search for the closest cluster.

The contracts describe the current behavior. Where a function has a bug, a `@requires` clause names the limit. `wrapHue` leaves out negative hues above `-1e-13` and hues of more than one turn, and `channelIndex` leaves out the mode `gl`.
