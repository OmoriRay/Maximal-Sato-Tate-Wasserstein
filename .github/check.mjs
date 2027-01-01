import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import '../scripts/critical-measure.mjs';
import '../scripts/joint-transport.mjs';

function read(file) {
  const raw = readFileSync(file, 'latin1');
  assert.doesNotMatch(raw, /[^\t\n\r\x20-\x7e]/, file + ' contains non-ASCII or control bytes');
  return raw.replaceAll('\r\n', '\n');
}

function checkTree(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) checkTree(path);
    else if (!/\.(?:aux|log|out|toc|synctex\.gz|fls|fdb_latexmk)$/.test(path)
        && !(dir === 'paper' && path.endsWith('.pdf'))) read(path);
  }
}

function checkPaper(file, metadata) {
  const source = read(file);
  const tex = source.replace(/(?<!\\)%.*/g, '');
  const matches = pattern => Array.from(tex.matchAll(pattern), m => m[1]);
  const labels = matches(/\\label\{([^}]+)\}/g);
  const refs = matches(/\\(?:ref|eqref|pageref|autoref)\*?\{([^}]+)\}/g);
  const keys = matches(/\\bibitem(?:\[[^\]]*\])?\{([^}]+)\}/g);
  const cites = matches(/\\cite(?:\[[^\]]*\])?\{([^}]+)\}/g)
    .flatMap(group => group.split(',').map(key => key.trim()));
  assert.equal(new Set(labels).size, labels.length, 'duplicate label in ' + file);
  assert.equal(new Set(keys).size, keys.length, 'duplicate citation key in ' + file);
  assert.deepEqual(refs.filter(key => !labels.includes(key)), [], 'unresolved references in ' + file);
  assert.deepEqual(cites.filter(key => !keys.includes(key)), [], 'unresolved citations in ' + file);
  assert.deepEqual(keys.filter(key => !cites.includes(key)), [], 'uncited entries in ' + file);
  const names = keys.map(key => key.toLowerCase());
  assert.deepEqual(names, [...names].sort(), 'bibliography out of order in ' + file);
  const authors = matches(/\\bibitem\{[^}]+\}\s+(?:(?:[A-Z]\. )+|(?=OpenAI,))([A-Za-z-]+)/g);
  assert.equal(authors.length, keys.length, 'expected surname-based entries');
  authors.forEach((name, i) => assert.ok(keys[i].startsWith(name.replaceAll('-', '')), keys[i]));
  const stack = [];
  for (const [, token, name] of tex.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
    if (token === 'begin') stack.push(name);
    else assert.equal(stack.pop(), name, 'unmatched environment ' + name + ' in ' + file);
  }
  assert.deepEqual(stack, [], 'unclosed environments in ' + file);
  const pairs = { '}': '{', '\\)': '\\(', '\\]': '\\[' };
  for (const [token] of tex.matchAll(/\\[()[\]]|(?<!\\)[{}]/g)) {
    if (token in pairs) assert.equal(stack.pop(), pairs[token], 'unmatched ' + token + ' in ' + file);
    else stack.push(token);
  }
  assert.deepEqual(stack, [], 'unclosed groups in ' + file);
  assert.deepEqual(matches(/\\begin\{theorem\}\[[^\]]+\]\\label\{([^}]+)\}/g),
    ['thm:A', 'thm:B', 'thm:C', 'thm:F', 'thm:D', 'thm:E']);
  for (const label of ['eq:artificial', 'eq:bias', 'eq:everypoint', 'eq:moving',
    'eq:spectrum', 'eq:sharpnorm', 'eq:sharpae', 'eq:threshold',
    'eq:criticalnull', 'eq:criticalcost', 'prop:critical', 'eq:criticalsharp',
    'eq:criticalgrid', 'eq:criticalmass', 'prop:flow', 'eq:productlayers',
    'eq:productmodes', 'eq:producttail', 'eq:flux', 'eq:excess', 'lem:midpoint',
    'eq:shared', 'eq:radial', 'eq:jointmean', 'eq:jointwp', 'eq:jointcond',
    'eq:jointmode', 'eq:jointzeros', 'eq:jointlayer', 'eq:patterns']) {
    assert.ok(labels.includes(label), 'missing ' + label + ' in ' + file);
  }
  assert.ok(tex.includes('\\cite[Theorem 2]{BeresnevichVelani}'));
  assert.ok(tex.includes('https://doi.org/10.4007/annals.2006.164.971'));
  for (const part of ['I', 'VII', 'VIII']) {
    const url = 'https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/' + part + '/paper.pdf';
    assert.ok(tex.includes(url) && readme.includes(url), 'missing pin ' + part);
  }
  for (const range of ['104-L107', '275-L321']) {
    assert.ok(tex.includes('main.tex\\#L' + range) && readme.includes('main.tex#L' + range));
  }
  const compact = tex.replaceAll(/\s/g, '');
  for (const formula of [
    'T_{a,q}(x)=x^a(\\logx)^{2-3a}(\\log\\logx)^q',
    '\\frac{1}{j(\\logj)^{q(4-s)}}',
    'b_j=(\\log\\logj)^{1/(4-s)}',
    'P_j=\\frac{D^3}{j^2T(D)^4b_j^4}',
    'B(z_k+3h/16,h/16)', 'R_j=r_j^s', '\\xi_j=2KR_j/\\pi',
    '\\PP(Z>Cr)\\leCe^2r^{-d}', 'Z\\leCr_1', 'er^{1-d/2}',
    'F(s)=(F(r)-a)_+/(1-a)', '\\int_s^rg(v)\\ddv\\lea(1-F(s))',
    '\\dim\\operatorname{Hom}_\\Gamma(\\epsilon,\\tau)', '\\logQ\\leDB',
    'e^{2/d}\\log^{1/d}(2/e)', 'e^{1/d+1/p}', 'Pe=\\sqrtX',
    '\\setcounter{theorem}{5}', '\\setcounter{theorem}{3}',
  ]) assert.ok(compact.includes(formula), file + ' missing ' + formula);
  assert.ok(tex.includes('pdftitle={' + metadata.title + '}'));
  assert.ok(tex.includes('\\date{January 1, 2027 (v' + metadata.version + ')}'));
  const summary = tex.match(/\\maketitle.*?Dependencies(.*?)\\tableofcontents/s);
  assert.ok(summary, 'missing dependency summary in ' + file);
  assert.deepEqual(summary[1].match(/Theorem [A-Z] \((?:un)?conditional\)/g), [
    'Theorem A (unconditional)', 'Theorem B (unconditional)',
    'Theorem C (conditional)', 'Theorem F (conditional)', 'Theorem D (unconditional)',
    'Theorem E (unconditional)',
  ]);
  assert.doesNotMatch(tex, /\\(?:input|include|bibliography)\s*\{/);
  console.log(file, { labels: labels.length, refs: refs.length, cites: cites.length, entries: keys.length });
  return source;
}

checkTree('.');
for (const file of ['.github/workflows/ci.yml', '.gitignore']) read(file);
const metadata = JSON.parse(read('.zenodo.json'));
assert.match(metadata.version, /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/);
assert.equal(metadata.version, '4.0.0');
assert.equal(metadata.publication_date, '2027-01-01');
assert.deepEqual(metadata.creators.map(author => author.name), ['OpenAI', 'Gemini', 'omoriray']);
const readme = read('README.md');
assert.ok(readme.startsWith('# ' + metadata.title + '\n'));
assert.ok(readme.includes('source-v' + metadata.version + '-'));
assert.ok(readme.includes('Version ' + metadata.version + ', January 1, 2027'));
assert.ok(readme.includes('Independent review of the v4.0.0 additions is pending.'));
assert.ok(readme.includes('Independent AI review of the v3.2.0 additions passed.'));
const main = checkPaper('paper/main.tex', metadata);
const submission = checkPaper('paper/tlms-submission.tex', metadata);
const byline = '\\author{OpenAI}\n\\author{Gemini}\n\\author{omoriray}';
const placeholder = [
  '\\author{[Human Author(s)]}',
  '% \\address{[Institution and postal address]}',
  "% \\email{[Corresponding author's email]}",
].join('\n');
const pdf = 'pdfauthor={OpenAI, Gemini, and omoriray}';
assert.equal(main.split(pdf).length, 2);
assert.ok(main.includes(byline + '\n\\date{'));
assert.ok(main.indexOf(pdf) < main.indexOf(byline) && main.indexOf(byline) < main.indexOf('\\begin{document}'));
const expected = main.replace(pdf, 'pdfauthor={[Human Author(s)]}').replace(byline, placeholder);
assert.ok(expected === submission, 'editions differ outside the two prescribed author blocks');
console.log('PASS v' + metadata.version + ' (ASCII, Theorems A-F, references, bibliography, environments, metadata, two header hunks)');
