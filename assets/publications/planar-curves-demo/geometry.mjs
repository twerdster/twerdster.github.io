const POINT_COUNT = 500;
const DENSE_COUNT = 2500;
const NOISE_SEED = 0xa5e9b37f;

const shapes = {
  lobed(angle) {
    const radius = 1 + .25 * Math.cos(3 * angle + .35) + .10 * Math.sin(5 * angle);
    return [1.12 * radius * Math.cos(angle), .87 * radius * Math.sin(angle)];
  },
  rounded(angle) {
    const x = Math.cos(angle);
    const y = Math.sin(angle);
    return [1.25 * Math.sign(x) * Math.abs(x) ** .52, Math.sign(y) * Math.abs(y) ** .52];
  },
  asymmetric(angle) {
    const radius = 1 + .34 * Math.cos(angle) + .17 * Math.sin(2 * angle + .1);
    return [
      radius * Math.cos(angle) + .16 * Math.cos(2 * angle),
      .87 * radius * Math.sin(angle) + .20 * Math.sin(2 * angle),
    ];
  },
};

function normalizeContour(points) {
  let meanX = 0;
  let meanY = 0;
  for (const [x, y] of points) {
    meanX += x;
    meanY += y;
  }
  meanX /= points.length;
  meanY /= points.length;
  let energy = 0;
  for (const [x, y] of points) {
    energy += (x - meanX) ** 2 + (y - meanY) ** 2;
  }
  const rms = Math.sqrt(energy / (2 * points.length));
  return points.map(([x, y]) => [(x - meanX) / rms, (y - meanY) / rms]);
}

export function makeContour(shape) {
  if (!Object.hasOwn(shapes, shape)) {
    throw new RangeError("Unknown contour");
  }
  const source = Array.from({length: DENSE_COUNT}, (_, i) =>
    shapes[shape](2 * Math.PI * i / DENSE_COUNT)
  );
  source.push(source[0]);
  const distance = new Float64Array(source.length);
  for (let i = 1; i < source.length; i++) {
    distance[i] = distance[i - 1] + Math.hypot(
      source[i][0] - source[i - 1][0], source[i][1] - source[i - 1][1]
    );
  }
  const circumference = distance[DENSE_COUNT];
  let right = 1;
  const sampled = [];
  for (let i = 0; i < POINT_COUNT; i++) {
    const position = circumference * i / POINT_COUNT;
    while (distance[right] < position) right++;
    const fraction = (position - distance[right - 1]) / (distance[right] - distance[right - 1]);
    const [x1, y1] = source[right - 1];
    const [x2, y2] = source[right];
    sampled.push([x1 + fraction * (x2 - x1), y1 + fraction * (y2 - y1)]);
  }
  return normalizeContour(sampled);
}

function uniformNoise() {
  let state = NOISE_SEED;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return ((state >>> 0) + 1) / 4294967297;
  };
}

export function perturbContour(points, {rotation, noise, reflect}) {
  const angle = rotation * Math.PI / 180;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const uniform = uniformNoise();
  const perturbed = points.map(([originalX, y]) => {
    const x = reflect ? -originalX : originalX;
    const amplitude = noise * Math.sqrt(-2 * Math.log(uniform()));
    const direction = 2 * Math.PI * uniform();
    return [
      cosine * x - sine * y + amplitude * Math.cos(direction),
      sine * x + cosine * y + amplitude * Math.sin(direction),
    ];
  });
  return normalizeContour(perturbed);
}

export function standardizeSignature(values) {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
  const scale = Math.max(Math.sqrt(variance), 1e-10);
  return Float64Array.from(values, value => (value - mean) / scale);
}

export function signatureDifference(a, b) {
  let squared = 0;
  for (let i = 0; i < a.length; i++) squared += (a[i] - b[i]) ** 2;
  return Math.sqrt(squared / a.length);
}
