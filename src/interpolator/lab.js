import '../io/lab/index.js';
import index from './index.js';
import Color from '../Color.js';
import { lerp } from '../utils/index.js';

const lab = (col1, col2, f) => {
    const xyz0 = col1.lab();
    const xyz1 = col2.lab();
    return new Color(
        lerp(xyz0[0], xyz1[0], f),
        lerp(xyz0[1], xyz1[1], f),
        lerp(xyz0[2], xyz1[2], f),
        'lab'
    );
};

// register interpolator
index.lab = lab;

export default lab;
