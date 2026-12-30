import Color from '../Color.js';
import { lerp } from '../utils/index.js';
import interpolator from '../interpolator/index.js';

export default (col1, col2, f = 0.5, ...rest) => {
    let mode = rest[0] || 'lrgb';
    if (!interpolator[mode] && !rest.length) {
        // fall back to the first supported mode
        mode = Object.keys(interpolator)[0];
    }
    if (!interpolator[mode]) {
        throw new Error(`interpolation mode ${mode} is not defined`);
    }
    col1 = new Color(col1);
    col2 = new Color(col2);
    return interpolator[mode](col1, col2, f).alpha(
        lerp(col1.alpha(), col2.alpha(), f)
    );
};
