# VerifyScript study

This branch adds [VerifyScript](https://verifyscript.org) contracts to chroma.js. Run them from the repository root:

```sh
pnpm verify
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
