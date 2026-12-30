import '../io/oklab/index.js';
import index from './index.js';
import Color from '../Color.js';
import { lerp } from '../utils/index.js';

const oklab = (col1, col2, f) => {
    const xyz0 = col1.oklab();
    const xyz1 = col2.oklab();
    return new Color(
        lerp(xyz0[0], xyz1[0], f),
        lerp(xyz0[1], xyz1[1], f),
        lerp(xyz0[2], xyz1[2], f),
        'oklab'
    );
};

// register interpolator
index.oklab = oklab;

export default oklab;
