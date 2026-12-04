/* Dependency-free inference for the Figure 3 curve signature model. */

const FORMAT = 'planar-curves-figure3-v1';
const FILTERS = 15;
const WIDTH = 5;
const MIN_FLOAT32_NORMAL = 2 ** -126;
const INPUT_WIDTHS = [2, FILTERS, 1, FILTERS, 1, FILTERS];

function loadLayer(layer, inputs, outputs, width) {
    const { weight, bias } = layer ?? {};
    if (!Array.isArray(weight) || weight.length !== outputs * inputs * width ||
        !Array.isArray(bias) || bias.length !== outputs ||
        !weight.every(Number.isFinite) || !bias.every(Number.isFinite)) {
        throw new TypeError('Invalid curve model weights.');
    }
    return { weight: Float32Array.from(weight), bias: Float32Array.from(bias), inputs };
}

function normalize(points) {
    const length = points.length;
    const features = new Float64Array(2 * length);
    let sumX = 0;
    let sumY = 0;
    for (let i = 0; i < length; i += 1) {
        const pair = points[i];
        if (pair?.length !== 2 || !Number.isFinite(pair[0]) || !Number.isFinite(pair[1])) {
            throw new TypeError('Expected finite XY coordinates.');
        }
        sumX += pair[0];
        sumY += pair[1];
    }
    const meanX = sumX / length;
    const meanY = sumY / length;
    let sumSquares = 0;
    for (let i = 0; i < length; i += 1) {
        const dx = points[i][0] - meanX;
        const dy = points[i][1] - meanY;
        features[i] = dx;
        features[length + i] = dy;
        sumSquares += dx * dx + dy * dy;
    }
    if (!Number.isFinite(sumSquares)) throw new RangeError('Curve scale exceeds the supported range.');
    const scale = Math.sqrt(Math.max(sumSquares / (2 * length), MIN_FLOAT32_NORMAL));
    for (let i = 0; i < features.length; i += 1) features[i] /= scale;
    return features;
}

function convolve(features, layer, length, neighbors) {
    const output = new Float64Array(FILTERS * length);
    const { weight, bias, inputs } = layer;
    for (let channel = 0; channel < FILTERS; channel += 1) {
        const kernel = channel * inputs * WIDTH;
        const row = channel * length;
        for (let i = 0; i < length; i += 1) {
            let value = bias[channel];
            for (let input = 0; input < inputs; input += 1) {
                const offset = input * length;
                const weights = kernel + input * WIDTH;
                for (let tap = 0; tap < WIDTH; tap += 1) {
                    value += weight[weights + tap] * features[offset + neighbors[i * WIDTH + tap]];
                }
            }
            output[row + i] = Math.max(0, value);
        }
    }
    return output;
}

function maxAcrossFilters(features, length) {
    const max = features.slice(0, length);
    for (let channel = 1; channel < FILTERS; channel += 1) {
        const offset = channel * length;
        for (let i = 0; i < length; i += 1) max[i] = Math.max(max[i], features[offset + i]);
    }
    return max;
}

/** Load exported weights and return a per-point predictor for closed contours. */
export function createCurveModel(weights) {
    if (weights?.format !== FORMAT || !Array.isArray(weights.convolutions) ||
        weights.convolutions.length !== INPUT_WIDTHS.length) {
        throw new TypeError('Unrecognized curve model format.');
    }
    const layers = weights.convolutions.map((layer, i) => loadLayer(layer, INPUT_WIDTHS[i], FILTERS, WIDTH));
    const readout = loadLayer(weights.readout, FILTERS, 1, 1);

    return function predict(points) {
        if (!Array.isArray(points) || points.length < 5 || points.length > 4096) {
            throw new RangeError('Expected a closed contour with 5 to 4096 ordered points.');
        }
        const length = points.length;
        let features = normalize(points);
        const neighbors = new Int32Array(length * WIDTH);
        for (let i = 0; i < length; i += 1) {
            for (let tap = 0; tap < WIDTH; tap += 1) {
                neighbors[i * WIDTH + tap] = (i + tap - 2 + length) % length;
            }
        }

        // Reduce the filter axis after the first two stages and retain every point.
        for (let stage = 0; stage < 3; stage += 1) {
            features = convolve(features, layers[2 * stage], length, neighbors);
            features = convolve(features, layers[2 * stage + 1], length, neighbors);
            if (stage < 2) features = maxAcrossFilters(features, length);
        }

        const output = new Float64Array(length).fill(readout.bias[0]);
        for (let channel = 0; channel < FILTERS; channel += 1) {
            for (let i = 0; i < length; i += 1) {
                output[i] += readout.weight[channel] * features[channel * length + i];
            }
        }
        return output;
    };
}
