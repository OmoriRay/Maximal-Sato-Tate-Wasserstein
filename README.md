# Maximal Sato-Tate Discrepancy in Large Boxes and Sharp Powers for Angular Wasserstein Distances

[Read the v3.1.0 preprint (PDF)](paper/paper.pdf)

[![Preprint source](https://img.shields.io/badge/source-v3.1.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25564669.svg)](https://doi.org/10.5281/zenodo.25564669)
[![Submission template](https://img.shields.io/badge/submission-human%20byline-465e73)](paper/tlms-submission.tex)
[![Verification](https://img.shields.io/badge/checks-Node%20%2B%20Tectonic-28765a)](.github/workflows/ci.yml)

**Version 3.1.0, December 23, 2026** | Standalone preprint | OpenAI, Gemini and omoriray

## Results and assumptions

- **Theorem A is unconditional.** In translated boxes of integral Weierstrass
  models with both sides at least $x^2$, the root mean square of the maximal
  Sato-Tate error is $O_\xi(x^{1/2+\xi})$. Each model can choose both the
  prefix $y\le x$ and the angle interval before squaring. The general bound
  retains the box dimensions. Singular pairs contribute zero to the full-box
  average. Valid pairs include CM curves and use actual good reduction.
- **Theorem B is unconditional.** For probability laws with
  $|\lambda(\chi_m)|\le\eta(m+1)$ for every $m\ge1$, the sharp angular
  power is $\min(2/3,1/3+1/p)$ for all $1\le p\le\infty$. At order three
  the worst distance in both the angular and trace metrics is
  $\asymp\eta^{2/3}\log^{1/3}(1/\eta)$. A multiscale Rudin-Shapiro
  construction gives both lower bounds with the same equal-weight sample
  for every integer $N\ge C\eta^{-1}\log(2/\eta)$. This resolves both
  parts of [Rahimi, Section 9, Question (3)](https://arxiv.org/pdf/2610.16169v2#page=17)
  for the moment class. Sharpness for actual Kloosterman samples remains
  a separate question.
- **Theorem C assumes Hypothesis H.** For one non-CM elliptic curve
  over the rationals of arbitrary conductor, assume standard automorphic
  analytic properties and GRH for every positive symmetric power.
  Center the endpoint error $F_y(t)$ by the actual good prime count and
  put $G_x(t)=\sup_{2\le y\le x}|F_y(t)|$. The maximal tail satisfies
  $|\{t:G_x(t)>T\}|\ll_E x^2/(T^3\log x)$ for $T>0$.
  With $L=\log x$ and $N=N_E(x)$, the endpoint norm $\|G_x\|_2$ and
  $NW_p$ for $1\le p<3$ are $O_{E,p}(x^{2/3}L^{-1/3})$.
  At order three, $NW_3\ll_E x^{2/3}$. For $3<p\le\infty$,
  $NW_p\ll_{E,p}x^{5/6-1/(2p)}L^{-2/3+1/p}$ with $1/\infty=0$.
  In particular $NW_6\ll_E x^{3/4}/\sqrt L$.
  For almost every fixed $t$ and every $\varepsilon>0$,
  $G_x(t)\ll_{E,t,\varepsilon}x^{2/3}(\log\log x)^{1/3+\varepsilon}$
  for all large real $x$. With
  $\beta(t)=\limsup_{x\to\infty}\log(1+|F_x(t)|)/\log x$,
  the set where $\beta(t)\ge\alpha$ has Hausdorff dimension at most
  $(3-4\alpha)/(1-\alpha)$ for $2/3<\alpha\le3/4$, hence zero at $3/4$.
- **Theorem D is unconditional.** Two integer-trace sequences attain
  uniform discrepancy of order $x^{3/4}/\sqrt{\log x}$ at every large
  real cutoff. In (i) the signed error at $\pi/2$ has this order. In
  (ii) the peak moves, and **every** fixed $t\in[0,\pi]$ satisfies
  $G_x(t)\ll_t\sqrt x/\log x$, with $G_x(\pi/2)\le1$.
- **Theorem E is unconditional.** One further integer-trace sequence
  attains all of the following bounds simultaneously.
  - For every $\alpha\in[2/3,3/4]$, the sets where $\beta=\alpha$ and
    $\beta\ge\alpha$ both have Hausdorff dimension
    $s(\alpha)=(3-4\alpha)/(1-\alpha)$ in every open subinterval of
    $(0,\pi)$. At interior levels both have infinite Hausdorff measure
    of order $s(\alpha)$ there. The level $2/3$ has full Lebesgue
    measure. The level $3/4$ has dimension zero and contains a dense
    $G_\delta$ subset of the entire interval $(0,\pi)$.
  - For all large real $x$, $\|G_x\|_2\asymp x^{2/3}(\log x)^{-1/3}$.
    Both the power and the logarithm are sharp.
  - For almost every $t$, the limsup of
    $|F_x(t)|/(x^{2/3}(\log\log x)^{1/3})$ is infinite. Increasing the
    logarithmic exponent by any positive amount gives limit zero even
    for $G_x(t)$ in the numerator.

**Scope of sharpness.** Theorems D and E use deterministic quantiles
and sign-preserving rounding. All three sequences have integer traces
$0<|a_q|<2\sqrt q$ and satisfy the same square sums for every $m\ge1$.
Smooth windows allow mixed lengths and bounded overlap at retained
primes. Disjoint interval indicators also allow mixed lengths.
These examples establish sharpness within this class. By
[Elkies's theorem](https://doi.org/10.1007/BF01388985), every elliptic
curve over the rationals has infinitely many zero traces at good primes.
The three sequences therefore cannot come from a fixed curve. Inserting
sparse zeros preserves the window estimates and discrepancy conclusions.

## Editions

The [public preprint](paper/main.tex) records project credits. The
[submission template](paper/tlms-submission.tex) changes only the PDF
author metadata and the byline block. Both include the full proofs,
bibliography and AI disclosure. The project recorded independent
internal checks of the moving-peak and full-spectrum proofs. These
checks and the earlier adversarial review do not constitute formal
verification or peer review.
Before journal submission, human authors must verify the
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
