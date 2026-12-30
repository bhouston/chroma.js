import Color from '../Color.js';
import { lerp } from '../utils/index.js';
import index from './index.js';

const rgb = (col1, col2, f) => {
    const xyz0 = col1._rgb;
    const xyz1 = col2._rgb;
    return new Color(
        lerp(xyz0[0], xyz1[0], f),
        lerp(xyz0[1], xyz1[1], f),
        lerp(xyz0[2], xyz1[2], f),
        'rgb'
    );
};

// register interpolator
index.rgb = rgb;

export default rgb;
