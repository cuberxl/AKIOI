const fs = require('fs');

/* ---------- 1) 去掉「下一步」按钮 ---------- */
let b = fs.readFileSync('tools/build.mjs', 'utf8').replace(/\r\n/g, '\n');
b = b.replace(/\n\s*<button type="button" class="dag-next" id="dag-next" hidden><\/button>/, '');
fs.writeFileSync('tools/build.mjs', b.replace(/\n/g, '\r\n'));

/* ---------- 2) 用新大纲重生成 source.json（题单同步） ---------- */
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const sylText = fs.readFileSync('data/syllabus.js', 'utf8');
const syl = JSON.parse(sylText.slice(sylText.indexOf('= ') + 2).replace(/;\s*$/, ''));
const meta = readJson('tools/meta.json');
const pool = readJson('tools/tag-pool.json');
let metaChanged = 0;
Object.values(pool).forEach((list) => list.forEach((p) => {
  if (!meta[p.pid]) { meta[p.pid] = { name: p.name, difficulty: p.difficulty }; metaChanged++; }
}));
fs.writeFileSync('tools/meta.json', JSON.stringify(meta, null, 2), 'utf8');

const chapters = [];
const chapterBySec = {};
syl.nodes.forEach((n) => {
  let ch = chapterBySec[n.sec];
  if (!ch) {
    const m = /^(\d+)\s+(.*)$/.exec(n.sec) || [null, '', n.sec];
    ch = { id: 'ch-' + (m[1] || chapters.length), code: m[1] || String(chapters.length), name: m[2], note: '', sections: [] };
    chapterBySec[n.sec] = ch;
    chapters.push(ch);
  }
  let sec = ch.sections.find((s) => s.name === n.sub);
  if (!sec) { sec = { id: 'sec-' + ch.sections.length, name: n.sub, topics: [] }; ch.sections.push(sec); }
});

const topicMap = {};
syl.nodes.forEach((n) => {
  const ch = chapterBySec[n.sec];
  const sec = ch.sections.find((s) => s.name === n.sub);
  const t = {
    id: n.id, name: n.title, desc: '难度 ' + (n.diff || n.phase), note: '', level: n.level, pre: n.pre || [],
    problems: (n.problems || []).map((p) => p.pid)
  };
  topicMap[n.id] = t;
  sec.topics.push(t);
});

fs.writeFileSync('tools/source.json', JSON.stringify({ chapters }, null, 2), 'utf8');
console.log('source chapters=' + chapters.length + ' topics=' + Object.keys(topicMap).length + ' metaAdded=' + metaChanged);
console.log(chapters.map((c) => c.code + ':' + c.name + '(' + c.sections.length + ')').join('  '));
