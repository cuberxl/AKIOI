#!/usr/bin/env node
/**
 * 合成 data/syllabus.js：
 *   - 知识点：tools/noi-outline.json（0-8 算法架构）
 *   - 题目：tools/node-problems.json（tools/collect-problems.mjs 按人工标签映射分配）
 *   - 依赖：tools/deps.cjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));

const outline = readJson(join(here, 'noi-outline.json')).items;
const meta = readJson(join(here, 'meta.json'));
const tagPool = readJson(join(here, 'tag-pool.json'));
const nodeProblems = readJson(join(here, 'node-problems.json'));

const poolMeta = {};
Object.values(tagPool).forEach((list) => list.forEach((p) => { poolMeta[p.pid] = p; }));
const lookup = (pid) => meta[pid] || poolMeta[pid];

const require_ = createRequire(import.meta.url);
const DEPS = require_(join(here, 'deps.cjs'));
const titleToId = {};
outline.forEach((i) => { titleToId[i.title] = i.id; });
const depMap = {};
const depsMissing = [];
DEPS.forEach(([child, parents]) => {
  const cid = titleToId[child];
  if (!cid) { depsMissing.push(child); return; }
  const ids = parents.map((t) => titleToId[t]).filter(Boolean);
  if (ids.length) depMap[cid] = ids;
});
if (depsMissing.length) console.warn('依赖表里找不到的条目: ' + depsMissing.join(' / '));

const PHASE = (lv) => (lv <= 4 ? 'B' : lv <= 7 ? 'P' : 'X');

const nodes = outline.map((it, idx) => {
  const pids = (nodeProblems[it.id] || []).filter((pid) => lookup(pid));
  const problems = pids
    .map((pid) => ({ pid, name: lookup(pid).name, difficulty: lookup(pid).difficulty }))
    .sort((a, b) => a.difficulty - b.difficulty);
  const sem = depMap[it.id];
  const prev = outline[idx - 1];
  const pre = sem && sem.length ? sem : (prev && prev.sub === it.sub ? [prev.id] : []);
  const preSem = !!(sem && sem.length);
  return {
    id: it.id, sec: it.sec, sub: it.sub, title: it.title, level: it.level, diff: it.diff,
    phase: it.phase || PHASE(it.level), pre: Array.isArray(pre) ? pre : [pre].filter(Boolean), preSem, problems
  };
});

const counters = {};
nodes.slice().sort((a, b) => a.level - b.level || a.id.localeCompare(b.id)).forEach((n) => {
  counters[n.phase] = (counters[n.phase] || 0) + 1;
  n.num = counters[n.phase];
});
nodes.forEach((n) => { n.label = '归属·' + n.phase + n.num + '-NOI' + n.level + '级'; });

const total = nodes.reduce((a, n) => a + n.problems.length, 0);
const withProblems = nodes.filter((n) => n.problems.length).length;
writeFileSync(join(root, 'data', 'syllabus.js'),
  `/* 由 tools/build-syllabus.mjs 生成：算法知识架构 + 洛谷标签归类 */\nwindow.AKIOI_SYLLABUS = ` +
  JSON.stringify({ updated: new Date().toISOString().slice(0, 10), totalProblems: total, nodes }, null, 2) + ';\n', 'utf8');

console.log(`节点=${nodes.length} 有题条目=${withProblems} 题位=${total}`);
const empty = nodes.filter((n) => !n.problems.length).map((n) => n.title);
if (empty.length) console.log('无题条目: ' + empty.join(' / '));
