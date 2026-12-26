#!/usr/bin/env node
/**
 *   node tools/collect-problems.mjs --tags   -> tools/node-tags.json（用人工映射表 node-tag-map.json）
 *   （PowerShell 抓取 tag 题池 -> tools/tag-pool.json）
 *   node tools/collect-problems.mjs --assign -> tools/node-problems.json（每条最多 10 题，只用本条的标签）
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const mode = process.argv[2] || '--assign';

const outline = readJson(join(here, 'noi-outline.json')).items;
const tagDict = readJson(join(here, 'tags.json'));
const nameToId = {};
Object.entries(tagDict).forEach(([id, name]) => { nameToId[name] = Number(id); });

if (mode === '--tags') {
  const map = readJson(join(here, 'node-tag-map.json'));
  const out = {};
  const unknownNames = [];
  outline.forEach((it) => {
    const names = map[it.title] || [];
    const ids = [];
    names.forEach((nm) => {
      const id = nameToId[nm];
      if (id === undefined) { unknownNames.push(it.title + ' -> ' + nm); return; }
      if (!ids.includes(id)) ids.push(id);
    });
    out[it.id] = ids;
  });
  writeFileSync(join(here, 'node-tags.json'), JSON.stringify(out), 'utf8');
  if (unknownNames.length) console.log('未知标签名:\n  ' + unknownNames.join('\n  '));
  console.log('nodes=' + outline.length + ' withTags=' + Object.values(out).filter((a) => a.length).length);
  process.exit(0);
}

// ---- assign ----
const nodeTags = readJson(join(here, 'node-tags.json'));
const pool = existsSync(join(here, 'tag-pool.json')) ? readJson(join(here, 'tag-pool.json')) : {};
const used = new Set();
const result = {};
const QUOTA = 20;

function candidatesFor(item) {
  const seen = new Map();
  (nodeTags[item.id] || []).forEach((tid) => {
    (pool[String(tid)] || []).forEach((p) => { if (!seen.has(p.pid)) seen.set(p.pid, p); });
  });
  // 从易到难排序（暂无评定的排最后）
  return [...seen.values()].sort((a, b) => (a.difficulty || 99) - (b.difficulty || 99));
}

// 在排序好的候选里均匀取样，保证难度跨度（从易到难都覆盖）
function spread(list, n) {
  if (list.length <= n) return list.slice();
  const out = [];
  for (let i = 0; i < n; i++) {
    const idx = Math.round(i * (list.length - 1) / (n - 1));
    const p = list[idx];
    if (!out.some((x) => x.pid === p.pid)) out.push(p);
  }
  return out;
}

// 第一轮：全局唯一，每条最多 QUOTA 题
outline.forEach((item) => {
  const avail = candidatesFor(item).filter((p) => !used.has(p.pid));
  const picked = spread(avail, QUOTA);
  picked.forEach((p) => used.add(p.pid));
  if (picked.length) result[item.id] = picked.map((p) => p.pid);
});

// 第二轮：本条的标签池不够 QUOTA 的，允许复用（只复用自己的标签题）
outline.forEach((item) => {
  const have = new Set(result[item.id] || []);
  if (have.size >= QUOTA) return;
  const picked = result[item.id] || [];
  for (const p of candidatesFor(item)) {
    if (picked.length >= QUOTA) break;
    if (have.has(p.pid)) continue;
    picked.push(p.pid);
    have.add(p.pid);
  }
  if (picked.length) result[item.id] = picked;
});

writeFileSync(join(here, 'node-problems.json'), JSON.stringify(result), 'utf8');
const counts = Object.values(result).map((a) => a.length);
console.log(`nodes=${outline.length} withProblems=${Object.keys(result).length} >=20:${counts.filter((c) => c >= 20).length} >=10:${counts.filter((c) => c >= 10).length}`);
const empty = outline.filter((i) => !result[i.id]).map((i) => i.title);
if (empty.length) console.log('无题节点: ' + empty.join(' / '));
