import '../io/num/index.js';
import index from './index.js';

import Color from '../Color.js';
import { lerp } from '../utils/index.js';

const num = (col1, col2, f) => {
    const c1 = col1.num();
    const c2 = col2.num();
    return new Color(lerp(c1, c2, f), 'num');
};

// register interpolator
index.num = num;

export default num;
