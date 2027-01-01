import assert from 'node:assert/strict';

// Compare the Laurent constant-term formula to independent tensor decompositions.
// Each length a+1 is Sym^a. For monodromy the number of summands counts
// kernel lines before inertia, including blocks below the highest weight.
function tensors({ independent, highestOnly, geometricSign, twistSign }) {
  let cases = 0;
  for (let a = 0; a <= 6; a++) {
    for (let b = 0; b <= 6; b++) {
      for (let c = 0; c <= 6; c++) {
        const coeff = new Map();
        for (let i = -a; i <= a; i += 2) {
          for (let j = -b; j <= b; j += 2) {
            for (let k = -c; k <= c; k += 2) {
              const w = i + j + k;
              coeff.set(w, (coeff.get(w) ?? 0n) + 1n);
            }
          }
        }
        const blocks = [];
        for (let u = Math.abs(a - b); u <= a + b; u += 2) {
          for (let v = Math.abs(u - c); v <= u + c; v += 2) blocks.push(v);
        }
        const lines = BigInt(blocks.filter(n => n === 0).length);
        const ct = (coeff.get(0) ?? 0n) - (coeff.get(-2) ?? 0n);
        const dim = BigInt((a + 1) * (b + 1) * (c + 1));
        assert.equal(blocks.reduce((sum, n) => sum + BigInt(n + 1), 0n), dim);
        const kernel = highestOnly ? 1n : BigInt(blocks.length);
        assert.equal(kernel, coeff.get((a + b + c) % 2), 'full monodromy kernel');

        // Cyclic group of order four. Only the middle curve is reflected.
        // Encode i^r by the integer pair (real, imaginary).
        const roots = [[1n, 0n], [0n, 1n], [-1n, 0n], [0n, -1n]];
        for (let tau = 0; tau < 4; tau++) {
          let real = 0n;
          let imag = 0n;
          for (let g = 0; g < 4; g++) {
            const ar = roots[tau * g % 4];
            const transfer = roots[(16 + geometricSign * tau * g) % 4];
            assert.deepEqual(transfer, ar, 'dual at geometric Frobenius');
            const sign = (g * b) % 2 ? -1n : 1n;
            real += ar[0] * sign * lines;
            imag += ar[1] * sign * lines;
          }
          const multiplicity = independent ? BigInt(a + b + c === 0) : ct;
          const match = tau === (twistSign ? 2 * b % 4 : 0);
          assert.deepEqual([real, imag], [match ? 4n * multiplicity : 0n, 0n],
            'filtered invariant multiplicity');
          cases++;
        }
      }
    }
  }
  return cases;
}

// e = 2^(-dh). All distances in units r0 = 2^(-2h).
// A single atomic displacement law has tail 2^(-di) at 2^i, through i=h.
function scales({ slope, cap, tailPower, criticalLog, dimension }) {
  let cases = 0;
  for (let k = 1; k <= 8; k++) {
    const d = dimension * k;
    assert.equal(d, 3 * k, 'group dimension');
    for (let h = 1; h <= 12; h++) {
      const J = d * h;
      const layers = i => Number((BigInt(slope * i) + 2n) / 3n);
      const top = layers(2 * h);
      assert.ok(slope > 3 && top <= J, 'integrable layer budget');
      for (let i = 0; i <= 2 * h; i++) {
        const j = layers(i);
        assert.ok(3 * (j - 1) < 4 * i && 4 * i <= 3 * j, 'layer rounding');
      }
      const one = 1n << BigInt(J);
      const R = 1n << BigInt(cap * h);
      assert.equal(R ** BigInt(d), one, 'supremum cap');
      assert.ok(BigInt(1 + J) <= 4n * (1n << BigInt(k * h)), 'pattern log absorption');
      const tail = i => one >> BigInt(tailPower * d * i);
      const atoms = Array.from({ length: h + 1 }, (_, i) => ({
        distance: 1n << BigInt(i),
        mass: tail(i) - tail(i + 1),
      }));
      assert.equal(atoms.reduce((s, a) => s + a.mass, 0n), one, 'conserved mass');
      for (const p of [1, d - 1, d, d + 1, 2 * d]) {
        const moment = atoms.reduce((s, a) => s + a.mass * a.distance ** BigInt(p), 0n);
        let sum = 0n;
        for (let i = 0; i < h; i++) sum += tail(i) << BigInt(p * i);
        const last = R ** BigInt(p);
        const step = (1n << BigInt(p)) - 1n;
        if (p === d) {
          const shell = one - (one >> BigInt(d));
          const predicted = one + (criticalLog ? BigInt(h) : 1n) * shell;
          assert.equal(moment, predicted, 'critical logarithm');
          assert.equal(sum, BigInt(h) * one, 'critical shell sum');
        } else {
          // Exact geometric sum, multiplied by 2^d and the common denominator.
          const ratioNum = 1n << BigInt(p);
          const ratioDen = 1n << BigInt(d);
          assert.equal(sum * (ratioNum - ratioDen), (last - one) * ratioDen,
            'shell moment');
          const scale = p < d ? one : last;
          assert.ok(sum <= 2n * scale, 'endpoint scale');
        }
        // Summation by parts for the same atoms at every order.
        assert.equal((moment - one) * (step + 1n),
          step * (sum + last * tail(h) - one), 'tail integral');
        cases++;
      }
    }
  }
  return cases;
}

// Couple integer quantile cells through one midpoint, using a single
// common denominator for both margins. Test all three-pattern weight pairs.
function midpoint({ shared, renormalize, shift }) {
  const vectors = [];
  const total = 10;
  for (let i = 1; i < total - 1; i++) {
    for (let j = 1; j < total - i; j++) vectors.push([i, j, total - i - j]);
  }
  let cases = 0;
  for (const p of vectors) {
    for (const q of vectors) {
      const common = p.map((x, b) => Math.min(x, q[b]));
      function push(weights) {
        const result = Array(7).fill(0);
        for (const [b, x] of weights.entries()) {
          const keep = common[b];
          const drop = x - keep;
          // Each input cell has rank u/(2x), its midpoint.
          for (let u = 1; u < 2 * x; u += 2) {
            if (u <= 2 * drop) {
              result[shared ? 3 : 4 + b]++;
              continue;
            }
            const v = u - 2 * drop;
            const den = 2 * (renormalize ? keep : x);
            assert.equal((den - v) * keep, (2 * x - u) * den / 2,
              'radial survival');
            assert.equal(v % 2, 1);
            result[b]++;
          }
        }
        return result;
      }
      const expected = [...common, total - common.reduce((a, b) => a + b), 0, 0, 0];
      assert.deepEqual(push(p), expected, 'shared midpoint');
      assert.deepEqual(push(q), expected, 'shared midpoint');
      cases++;
    }
  }
  // Outer radii. Decreasing weights model a cosine product vanishing
  // at the endpoint. A constant CDF shift can violate the tail inequality.
  for (let n = 2n; n <= 24n; n++) {
    const mass = j => (n - j) ** 4n;
    const tail = [0n];
    for (let j = n - 1n; j >= 0n; j--) tail.unshift(tail[0] + mass(j));
    for (let s = 0n; s < n; s++) {
      for (let r = s + 1n; r <= n; r++) {
        const moved = tail[s] - tail[r];
        assert.ok(moved * (n - s) >= (r - s) * tail[s], 'decreasing radial averages');
        const denominator = shift ? tail[0] : tail[s];
        assert.ok((r - s) * denominator <= moved * (n - s), 'outer displacement');
        cases++;
      }
    }
  }
  return cases;
}

const arithmetic = { independent: false, highestOnly: false, geometricSign: 1, twistSign: true };
const powers = { slope: 4, cap: 1, tailPower: 1, criticalLog: true, dimension: 3 };
const radial = { shared: true, renormalize: true, shift: false };
const counts = [tensors(arithmetic), scales(powers), midpoint(radial)];
const mutations = [
  [tensors, arithmetic, { independent: true }, /invariant multiplicity/],
  [tensors, arithmetic, { highestOnly: true }, /monodromy kernel/],
  [tensors, arithmetic, { geometricSign: -1 }, /geometric Frobenius/],
  [tensors, arithmetic, { twistSign: false }, /invariant multiplicity/],
  [scales, powers, { slope: 3 }, /layer budget/],
  [scales, powers, { slope: 5 }, /layer budget|layer rounding/],
  [scales, powers, { cap: 2 }, /supremum cap/],
  [scales, powers, { tailPower: 2 }, /critical logarithm/],
  [scales, powers, { criticalLog: false }, /critical logarithm/],
  [scales, powers, { dimension: 2 }, /group dimension/],
  [midpoint, radial, { shared: false }, /shared midpoint/],
  [midpoint, radial, { renormalize: false }, /radial survival/],
  [midpoint, radial, { shift: true }, /outer displacement/],
];
for (const [test, base, change, reason] of mutations) {
  assert.throws(() => test({ ...base, ...change }), reason);
}
console.log('PASS joint transport', { counts, rejected: mutations.length });
