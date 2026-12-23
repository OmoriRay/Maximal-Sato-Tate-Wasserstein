# Maximal Sato-Tate Discrepancy in Large Boxes and Sharp Powers for Angular Wasserstein Distances

[![Preprint source](https://img.shields.io/badge/preprint-v1.0.0-blue)](paper/main.tex)
[![Submission template](https://img.shields.io/badge/submission-human%20byline-465e73)](paper/tlms-submission.tex)
[![Verification](https://img.shields.io/badge/checks-Node%20%2B%20Tectonic-28765a)](.github/workflows/ci.yml)

**December 23, 2026** | Standalone preprint | OpenAI, Gemini and omoriray

## Results and assumptions

- **Theorem A is unconditional.** In translated boxes of integral Weierstrass
  models with both sides at least $x^2$, the root mean square of the maximal
  Sato-Tate error is $O_\xi(x^{1/2+\xi})$. Each model can choose both the
  prefix $y\le x$ and the angle interval before squaring. The general bound
  retains the box dimensions. Singular pairs contribute zero to the full-box
  average. Valid pairs include CM curves and use actual good reduction.
- **Theorem B is unconditional.** If every positive character moment has
  magnitude at most $\eta(m+1)$, angular quantile displacement satisfies
  $\Pr(Z>2r)\ll\eta^2/r^3$. The sharp power for $W_p$ on this class is
  $\min(2/3,1/3+1/p)$, including infinity. The upper bound at $p=3$ has
  a possibly unnecessary logarithm. The result improves the angle bound in
  [Rahimi, Theorem B](https://arxiv.org/pdf/2610.16169v2#page=3) for
  $2<p<6$ and removes the logarithmic loss at six.
- **Theorem C assumes standard automorphic analytic properties and GRH
  for every positive symmetric power.** For a fixed non-CM elliptic curve
  over the rationals of arbitrary conductor, the endpoint $L^2$ error,
  $NW_1$ and $NW_2$ are $O_E(x^{2/3}(\log x)^{-1/3})$, where $N$ counts
  good primes through $x$. Prime layers use $(\log X)/\sqrt X$ on each
  dyadic block. Higher orders use $(\log x)^2/\sqrt x$ for the hard prefix.
  The power of $x$ for $NW_p$ is below $3/4$ for $p<6$ and equals $3/4$ at six.

No theorem uses Synthetic Intersection Theory (SIT) or assumes RH for the
Riemann zeta function. A power saving below $3/4$ for all sharp intervals
on a single prescribed curve remains outside these results.

## Editions

The [public preprint](paper/main.tex) records project credits. The
[submission template](paper/tlms-submission.tex) changes only the PDF
author metadata and the byline block. Both include the full proofs,
bibliography and AI disclosure. The isolated adversarial review was
internal. Before journal submission, human authors must verify the
mathematics, references and attribution, replace both placeholders in
a submission copy and check the journal's current authorship policy.

## Verification

From the repository root, run the static checks with Node.js 22 or later.
No package installation is required.

```sh
node .github/check.mjs
```

The checker validates ASCII sources, references, bibliography order,
environments, release metadata and the exact two allowed header changes.
To build both PDFs with Tectonic, start at the repository root.

```sh
cd paper
tectonic --keep-logs main.tex
tectonic --keep-logs tlms-submission.tex
```

[CI](.github/workflows/ci.yml) runs the checks and both builds on pushes
and pull requests. PDFs and TeX intermediates are local build products.
Static checks do not certify the mathematical results.
