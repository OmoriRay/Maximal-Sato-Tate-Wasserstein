# Maximal Sato-Tate Discrepancy in Large Boxes and Sharp Powers for Angular Wasserstein Distances

[![Preprint source](https://img.shields.io/badge/source-v2.0.0-blue)](paper/main.tex)
[![Submission template](https://img.shields.io/badge/submission-human%20byline-465e73)](paper/tlms-submission.tex)
[![Verification](https://img.shields.io/badge/checks-Node%20%2B%20Tectonic-28765a)](.github/workflows/ci.yml)

**Version 2.0.0, December 23, 2026** | Standalone preprint | OpenAI, Gemini and omoriray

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
  The endpoint norm $\|G_x\|_2$ and the transport costs $NW_1,NW_2$ at
  cutoff $x$ are $O_E(x^{2/3}(\log x)^{-1/3})$, where $N=N_E(x)$.
  The power of $x$ for $NW_p$ is below $3/4$ for $p<6$ and equals $3/4$
  at six. For almost every fixed $t$ and every $\varepsilon>0$,
  $G_x(t)\ll_{E,t,\varepsilon}x^{2/3}(\log\log x)^{1/3+\varepsilon}$
  for all large real $x$. With
  $\beta(t)=\limsup_{x\to\infty}\log(1+|F_x(t)|)/\log x$,
  the set where $\beta(t)\ge\alpha$ has Hausdorff dimension at most
  $(3-4\alpha)/(1-\alpha)$ for $2/3<\alpha\le3/4$, hence zero at $3/4$.
- **Theorem D is unconditional.** A deterministic sequence of integer
  traces with $0<|a_q|<2\sqrt q$ satisfies the smooth prime window bound
  of Lemma 4.1 and square sums over disjoint windows for every $m\ge1$.
  The weighted square sum even allows different window lengths and bounded
  overlap at primes. Its signed error at $\pi/2$ is positive and of order
  $x^{3/4}/\sqrt{\log x}$ for every large cutoff. These artificial traces
  are not claimed to arise from a single elliptic curve. Improving the
  uniform exponent using the window estimates requires further information
  about the curve.

No theorem uses Synthetic Intersection Theory (SIT) or assumes RH for the
Riemann zeta function.

## Editions

The [public preprint](paper/main.tex) records project credits. The
[submission template](paper/tlms-submission.tex) changes only the PDF
author metadata and the byline block. Both include the full proofs,
bibliography and AI disclosure. The project independently
checked the three v2 upgrades internally. These checks and the earlier
adversarial review do not constitute formal verification or peer review.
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
