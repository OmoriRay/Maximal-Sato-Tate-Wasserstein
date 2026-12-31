import assert from 'node:assert/strict';

// Exponents of D, j, log j, log log j in units of 1/d.
// Write 1-a = n/d, so 4-s = d/n. Clear n and the fourth root
// before comparing costs. Constants such as log 2 play no role here.
const scales = {
  logSlope: 3n, coverLog: 2n, gridLog: 2n, boostPower: 4n, widthLog: 2n,
};
function exponents({ logSlope, coverLog, gridLog, boostPower, widthLog }) {
  let count = 0;
  for (let d = 4n; d <= 96n; d++) {
    for (let n = d / 4n + 1n; 3n * n < d; n++) {
      const sNum = 4n * n - d;
      assert.ok(0n < sNum && sNum < n);
      const D = [d, 0n, 0n, 0n];
      const j = [0n, d, 0n, 0n];
      const T = [d - n, logSlope * n - d, n, 0n];
      const b = [0n, 0n, 0n, n];
      const target = [0n, -d, -d, -d];
      // The upper cost is affine in q. Test equality and q = 1-a +/- 1.
      for (const step of [-1n, 0n, 1n]) {
        for (let i = 0; i < 4; i++) {
          const t = T[i] + (i === 2 ? step * d : 0n);
          const count = 3n * D[i] - coverLog * j[i] - 4n * t;
          const diameter = t + j[i] - D[i];
          const expected = [0n, -n * d, -(n + step * d) * d, 0n];
          assert.equal(n * count + sNum * diameter, expected[i], 'cover cost');
        }
      }
      const K = D.map((x, i) => 3n * x - gridLog * j[i] - 4n * T[i] - boostPower * b[i]);
      assert.ok(K[0] > 0n && 3n * K[0] < d);
      for (let i = 0; i < 4; i++) {
        const h4 = -D[i] + widthLog * j[i] - K[i];
        assert.equal(h4 + 4n * (D[i] - j[i]), 4n * (T[i] + b[i]), 'witness height');
        assert.equal(4n * n * K[i] + sNum * h4, 4n * n * target[i], 'enlarged mass');
      }
      count++;
    }
  }
  return count;
}

// One unit of length is 2^-20. At a=5/7 we have s=1/2.
// The phase period is a free length scale in this finite tiling test.
const grid = { radius: 1n, center: 3n, enlarged: 1024n, first: 1n, trim: 2n };
function geometry({ radius, center, enlarged, first, trim }) {
  const unit = 1n << 20n;
  const h = 16n;
  const spacing = 4096n;
  assert.equal(16n * radius, h, 'original radius');
  assert.equal(enlarged ** 2n, radius * unit, 'transformed radius');
  // Primitive of the quarter signs in the same integer units.
  const primitive = [0n];
  for (const sign of [1n, -1n, -1n, 1n]) {
    for (let i = 0; i < 4; i++) primitive.push(primitive.at(-1) + sign);
  }
  assert.equal(primitive.at(-1), 0n);
  for (let x = center - radius; x <= center + radius; x++) {
    assert.ok(8n * primitive[x] >= h, 'closed witness ball');
  }
  // Integrate the indicator over one phase by clipping each swept interval.
  // Its length is piecewise affine in t. Check every breakpoint, including
  // both ends of the safe interval and the cut at the phase wrap.
  let checks = 0;
  for (const K of [4n, 5n, 13n, 32n]) {
    for (const R of [radius, enlarged, spacing / 2n]) {
      assert.ok(2n * R <= spacing);
      const left = trim * spacing, right = (K - trim) * spacing;
      const points = new Set([left, right]);
      for (let k = first; k <= K - 1n; k++) {
        for (const edge of [-R, R]) {
          const t = k * spacing + center + edge;
          if (left <= t && t <= right) points.add(t);
        }
      }
      for (const t of points) {
        let length = 0n;
        for (let k = first; k <= K - 2n; k++) {
          const u = t - center - k * spacing;
          const lo = u - R > 0n ? u - R : 0n;
          const hi = u + R < spacing ? u + R : spacing;
          if (lo < hi) length += hi - lo;
        }
        assert.equal(length, 2n * R, 'phase length');
        checks++;
      }
    }
  }
  return checks;
}

const cases = exponents(scales);
const points = geometry(grid);
const mutations = [
  [exponents, scales, { logSlope: 2n }, /cover cost/],
  [exponents, scales, { coverLog: 1n }, /cover cost/],
  [exponents, scales, { gridLog: 1n }, /witness height/],
  [exponents, scales, { boostPower: 3n }, /witness height/],
  [exponents, scales, { gridLog: 1n, widthLog: 3n }, /enlarged mass/],
  [geometry, grid, { radius: 2n }, /original radius/],
  [geometry, grid, { center: 2n }, /closed witness ball/],
  [geometry, grid, { enlarged: 4096n }, /transformed radius/],
  [geometry, grid, { first: 2n }, /phase length/],
  [geometry, grid, { trim: 1n }, /phase length/],
];
for (const [test, base, change, reason] of mutations) {
  assert.throws(() => test({ ...base, ...change }), reason);
}
console.log('PASS critical measure', { cases, points, rejected: mutations.length });
