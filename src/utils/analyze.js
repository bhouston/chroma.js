import type from './type.js';
import { lerp } from './index.js';

const { log, pow, floor } = Math;

export function analyze(data, key = null) {
    const r = {
        min: Number.MAX_VALUE,
        max: Number.MAX_VALUE * -1,
        sum: 0,
        values: [],
        count: 0
    };
    if (type(data) === 'object') {
        data = Object.values(data);
    }
    data.forEach((val) => {
        if (key && type(val) === 'object') val = val[key];
        if (val !== undefined && val !== null && !isNaN(val)) {
            val = Number(val);
            r.values.push(val);
            r.sum += val;
            if (val < r.min) r.min = val;
            if (val > r.max) r.max = val;
            r.count += 1;
        }
    });

    r.domain = [r.min, r.max];

    r.limits = (mode, num) => limits(r, mode, num);

    return r;
}

/**
 * Order numbers from small to large, for sort().
 *
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures implies(a < b, result < 0)
 * @ensures implies(a > b, result > 0)
 * @ensures implies(a === b, result === 0)
 */
const ascending = (a, b) => a - b;

/**
 * The index of the centroid that is closest to a value, or -1 when every
 * distance is NaN or too large.
 *
 * @param {readonly number[]} centroids
 * @param {int} num
 * @param {number} value
 * @returns {int}
 * @requires 1 <= num && num <= centroids.length
 * @ensures -1 <= result && result < num
 */
const closestCentroid = (centroids, num, value) => {
    let mindist = Number.MAX_VALUE;
    let best = -1;
    /**
     * @invariant 0 <= j
     * @invariant j <= num
     * @invariant -1 <= best
     * @invariant best < j
     */
    for (let j = 0; j < num; j++) {
        const dist = Math.abs(centroids[j] - value);
        if (dist < mindist) {
            mindist = dist;
            best = j;
        }
    }
    return best;
};

export function limits(data, mode = 'equal', num = 7) {
    const fromArray = type(data) === 'array';
    if (fromArray) {
        data = analyze(data);
    }
    const { min, max } = data;

    if (num === 1) {
        return [min, max];
    }

    const method = mode.substr(0, 1);
    let values;
    if (method === 'q' || method === 'k') {
        // Only an analysis created here has a private values array.
        values = fromArray ? data.values : data.values.slice();
        values.sort(ascending);
    }

    const limits = [];

    if (method === 'c') {
        // continuous
        limits.push(min);
        limits.push(max);
    }

    if (method === 'e') {
        // equal interval
        limits.push(min);
        for (let i = 1; i < num; i++) {
            limits.push(lerp(min, max, i / num));
        }
        limits.push(max);
    } else if (method === 'l') {
        // log scale
        if (min <= 0) {
            throw new Error(
                'Logarithmic scales are only possible for values > 0'
            );
        }
        const min_log = Math.LOG10E * log(min);
        const max_log = Math.LOG10E * log(max);
        limits.push(min);
        for (let i = 1; i < num; i++) {
            limits.push(pow(10, lerp(min_log, max_log, i / num)));
        }
        limits.push(max);
    } else if (method === 'q') {
        // quantile scale
        limits.push(min);
        for (let i = 1; i < num; i++) {
            const p = ((values.length - 1) * i) / num;
            const pb = floor(p);
            if (pb === p) {
                limits.push(values[pb]);
            } else {
                // p > pb
                const pr = p - pb;
                limits.push(values[pb] * (1 - pr) + values[pb + 1] * pr);
            }
        }
        limits.push(max);
    } else if (method === 'k') {
        // k-means clustering
        /*
        implementation based on
        http://code.google.com/p/figue/source/browse/trunk/figue.js#336
        simplified for 1-d input values
        */
        let cluster;
        const n = values.length;
        const assignments = new Array(n);
        const clusterSizes = new Array(num);
        let repeat = true;
        let nb_iters = 0;
        let centroids = null;

        // get seed values
        centroids = [];
        centroids.push(min);
        for (let i = 1; i < num; i++) {
            centroids.push(lerp(min, max, i / num));
        }
        centroids.push(max);

        while (repeat) {
            // assignment step
            for (let j = 0; j < num; j++) {
                clusterSizes[j] = 0;
            }
            for (let i = 0; i < n; i++) {
                const best = closestCentroid(centroids, num, values[i]);
                // tally the winning cluster once per point, after the argmin
                // over j; incrementing inside the loop corrupted clusterSizes
                clusterSizes[best]++;
                assignments[i] = best;
            }

            // update centroids step
            const newCentroids = new Array(num);
            for (let j = 0; j < num; j++) {
                newCentroids[j] = null;
            }
            for (let i = 0; i < n; i++) {
                cluster = assignments[i];
                if (newCentroids[cluster] === null) {
                    newCentroids[cluster] = values[i];
                } else {
                    newCentroids[cluster] += values[i];
                }
            }
            for (let j = 0; j < num; j++) {
                newCentroids[j] *= 1 / clusterSizes[j];
            }

            // check convergence
            repeat = false;
            for (let j = 0; j < num; j++) {
                if (newCentroids[j] !== centroids[j]) {
                    repeat = true;
                    break;
                }
            }

            centroids = newCentroids;
            nb_iters++;

            if (nb_iters > 200) {
                repeat = false;
            }
        }

        // finished k-means clustering
        // the next part is borrowed from gabrielflor.it
        const kClusters = {};
        for (let j = 0; j < num; j++) {
            kClusters[j] = [];
        }
        for (let i = 0; i < n; i++) {
            cluster = assignments[i];
            kClusters[cluster].push(values[i]);
        }
        let tmpKMeansBreaks = [];
        for (let j = 0; j < num; j++) {
            tmpKMeansBreaks.push(kClusters[j][0]);
            tmpKMeansBreaks.push(kClusters[j][kClusters[j].length - 1]);
        }
        tmpKMeansBreaks = tmpKMeansBreaks.sort(ascending);
        limits.push(tmpKMeansBreaks[0]);
        for (let i = 1; i < tmpKMeansBreaks.length; i += 2) {
            const v = tmpKMeansBreaks[i];
            if (!isNaN(v) && limits.indexOf(v) === -1) {
                limits.push(v);
            }
        }
    }
    return limits;
}
