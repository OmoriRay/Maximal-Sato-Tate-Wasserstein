# Maximal Sato-Tate Discrepancy in Large Boxes and Sharp Powers for Angular Wasserstein Distances

[Read the v4.0.0 preprint (PDF)](paper/paper.pdf)

[![Preprint source](https://img.shields.io/badge/source-v4.0.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25841875.svg)](https://doi.org/10.5281/zenodo.25841875)
[![Submission template](https://img.shields.io/badge/submission-human%20byline-465e73)](paper/tlms-submission.tex)
[![Verification](https://img.shields.io/badge/checks-Node%20%2B%20Tectonic-28765a)](.github/workflows/ci.yml)

**Version 4.0.0, January 1, 2027** | Standalone preprint | OpenAI, Gemini and omoriray

**Independent review of the v4.0.0 additions is pending.** The DOI identifies
the [archived v3.2.0 release](https://github.com/OmoriRay/Maximal-Sato-Tate-Wasserstein/releases/tag/v3.2.0).
Independent AI review of the v3.2.0 additions passed. This edition retains
the corrected links on main.

## Joint transport at sharp prime cutoffs

**Theorem F is conditional.** Fix non-CM elliptic curves over a number
field, with $k$ geometric isogeny classes. Omit the bad and ramified
places and filter by a fixed nonempty conjugacy union in a finite
Galois quotient carrying the isogeny signs. Give the retained places
equal weights. The comparison law draws one independent Sato-Tate
angle per class, then copies or reflects it using one uniform element
of the filter. Repeated curves and quadratic twists need this common draw.

For $X<Nv\le X+H$ with $H\le X$, or $Nv\le X$ with $H=X$, put
$e=\sqrt X\log X/H=o(1)$ and $d=3k$. One coupling of the full angle
vectors satisfies $\Pr(Z>Cr)\le Ce^2/r^d$ for every $r>0$ and
$Z\le Ce^{1/d}$ almost surely. Consequently

$$
W_p\ll
\begin{cases}
 e^{2/d} & 1\le p<d,\\
 e^{2/d}\log^{1/d}(2/e) & p=d,\\
 e^{1/d+1/p} & d<p\le\infty.
\end{cases}
$$

Constants allow the fixed data and the transport order. Section 3
proves the positive-layer coupling and the correction of mixture
weights through the shared midpoint. Section 4 supplies the arithmetic
reduction. Only the scalar counts accumulate the extra logarithm from
summing all layers. The correction costs $O((e\log(2/e))^{1/k})$,
which fits inside $O(e^{2/d})$. A separated discrete label would
obstruct that correction.

The joint analytic hypothesis J includes the exact poles, full local
factors, functional equations, order bound and critical line, including
scalar and finite twists. The stated smooth estimates for the
representatives also suffice directly. Hypothesis H alone does not
supply those inputs. We give a conditional route from the written
December 30 preprints at commit
`a2bbc6fd79ca59f967fa6599169d1e688ca75185`.

- [I, Theorem 24.1 and Propositions 24.2-3](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/I/paper.pdf)
  treats rational curves and describes invariants and twist inertia.
- [VIII, Theorem 1.3, Corollary 16.4 and Theorem 18.1](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/VIII/paper.pdf)
  supplies the assumed reciprocity and functoriality statements.
- [VII, Theorems 1.1-2 and Section 5.1](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/VII/paper.pdf)
  supplies the assumed analytic and local statements. We checked the
  cited statements and conventions without verifying the preprint proofs.

For context see [Chen, Section 13](https://hexagonmath.org/pdf/2612.04694v2#page=52),
[Gao on finite twists](https://hexagonmath.org/2612.09498v1),
[Shunia, Lemma 3.1 and Section 4](https://hexagonmath.org/pdf/2612.12203v1#page=5)
and [Borda and Cuenin, Theorem 4](https://arxiv.org/pdf/2510.21380#page=5).
We claim no priority for joint equidistribution or uniform smooth
estimates and no sharpness for the joint rates. The argument gives
no sub-$3/4$ interval exponent or improved supersingular bound.

## Critical Hausdorff measure

For $2/3<a<3/4$ put

$$
s=\frac{3-4a}{1-a},\qquad
T_{a,q}(x)=x^a(\log x)^{2-3a}(\log\log x)^q.
$$

- **Theorem C under H.** For every $q>1-a$ the endpoints with
  $G_x(t)>T_{a,q}(x)$ for arbitrarily large real $x$ have zero
  $\mathcal H^s$ measure. The dyadic cost is bounded by a constant
  times $1/(j(\log j)^{q(4-s)})$. The same conclusion holds from
  the window estimates alone.
- **Proposition 5.1 in the window class.** For each fixed $a$, a
  deterministic integer-trace sequence gives infinite $\mathcal H^s$
  measure in every open subinterval of $(0,\pi)$ on the exact level
  $\beta=a$ where $\limsup |F_x(t)|/T_{a,1-a}(x)=\infty$.
  This also gives infinite measure for the maximal limsup at every
  $q\le 1-a$. The sequence may depend on $a$. The simultaneous
  spectrum in Theorem E uses its own sequence.

Sharpness here is confined to the window class. The uniform interval
exponent for the curve remains $3/4$ in this argument.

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

**Scope of sharpness.** Theorems D and E and Proposition 5.1 use
deterministic quantiles and sign-preserving rounding. All examples have integer traces
$0<|a_q|<2\sqrt q$ and satisfy the same square sums for every $m\ge1$.
Smooth windows allow mixed lengths and bounded overlap at retained
primes. Disjoint interval indicators also allow mixed lengths.
These examples establish sharpness within this class. By
[Elkies's theorem](https://doi.org/10.1007/BF01388985), every elliptic
curve over the rationals has infinitely many zero traces at good primes.
These sequences therefore cannot come from a fixed curve. Inserting
sparse zeros preserves the window estimates and discrepancy conclusions.

## Written preprints and Hypothesis H

The following links pin the written sources at OpenAI Math commit
25d68c071b4859f800ddbe07a3d51f37830104d2. Theorem C remains conditional on H.
We checked the statements and their compatibility with H. Independent
verification of the preprint proofs is outside this comparison.

- The [December 19 definition and Theorem 1.3](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L275-L321)
  use $u=v-m/2$ for arithmetic variable $v$. For every integer $m\ge1$
  the asserted line $\Re v=(m+1)/2$ becomes $\Re u=1/2$.
  The source label is *st:1.2*. The CM pole exception does not apply.
  With the usual automorphic input this would supply H.
- The [unitary normalization and non-CM argument](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L47263-L47285)
  and [local root bounds](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L47299-L47301)
  use degree $m+1$, the inertia invariants in the monodromy kernel
  and the Artin conductor with the monodromy correction. The unramified
  shift preserves that conductor. Section 4 derives the uniform
  $\log N_m^{\rm cond}\ll_E m+1$ bound and checks the bad factors,
  paired real gamma shifts and even middle shift $m/2\bmod 2$.
- [December 11, Theorem 1.1](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L104-L107)
  states the critical line for open-strip zeros of Dedekind zeta
  functions of all number fields. The December 19 argument describes
  [its use for auxiliary fields](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L1438-L1441)
  and [the lemma on Dedekind zeros](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L10226-L10243).
  The deduction from H counts the scalar term exactly and needs
  neither separate zeta RH nor character twists.

For interval comparisons see [Chen, Section 13, p. 56](https://hexagonmath.org/pdf/2612.04694v2#page=56)
and [Pham, Theorem 1.2(a)](https://hexagonmath.org/pdf/2612.04869v2#page=3).
The lower construction uses [Beresnevich and Velani, Theorem 2](https://doi.org/10.4007/annals.2006.164.971)
on balls enlarged from radius $h/16$ to $(h/16)^s$.

## Editions

The [public preprint](paper/main.tex) records project credits. The
[submission template](paper/tlms-submission.tex) ([PDF](paper/tlms-submission.pdf)) changes only the PDF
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

This also runs the [finite certificate](scripts/critical-measure.mjs).
Run it alone with `node scripts/critical-measure.mjs`. It uses exact
integer arithmetic to check exponent identities, grid geometry and phase
lengths and tests that incorrect variants fail. It cannot certify the
infinite limsup, mass transference or analytic hypotheses.

The [joint certificate](scripts/joint-transport.mjs) also runs with
`node scripts/joint-transport.mjs`. It checks finite character and
monodromy decompositions, complex twists, dyadic tail sums, critical
logs, quantile cells and decreasing radial weights. Thirteen mutations
must fail for their specified reasons. These tests do not prove the
continuous coupling or the arithmetic inputs.

The checker validates ASCII sources, references, bibliography order,
environments, release metadata and the exact two allowed header changes.
To build both PDFs with Tectonic, start at the repository root.

```sh
cd paper
tectonic --keep-logs main.tex
tectonic --keep-logs tlms-submission.tex
```

[CI](.github/workflows/ci.yml) runs the checks and both builds on pushes
and pull requests. The tracked PDF is a copy of `paper/main.pdf` at `paper/paper.pdf`.
The submission PDF is tracked separately. The main compiler output and TeX intermediates stay local.
Static checks do not certify the mathematical results.
