const fs = require('fs');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const meta = readJson('tools/meta.json');
const re = /\[(CSP-[JS]|NOIP)\s*(\d{4})([^\]]*)\]/;
const groups = {};
for (const [pid, v] of Object.entries(meta)) {
  const m = re.exec(v.name || '');
  if (!m) continue;
  const contest = m[1];
  const year = Number(m[2]);
  const group = (m[3] || '').trim();
  const key = contest + '|' + group + '|' + year;
  if (!groups[key]) groups[key] = { contest, group, year, tag: '[' + contest + ' ' + year + (group ? ' ' + group : '') + ']', problems: [] };
  groups[key].problems.push(pid);
}

const sets = Object.values(groups)
  .filter((g) => g.problems.length >= 3)
  .map((g) => {
    const gid = (g.contest + (g.group ? '-' + (g.group === '提高组' ? 'p' : g.group === '普及组' ? 'j' : g.group) : '') + '-' + g.year)
      .toLowerCase().replace(/[^a-z0-9-]/g, '');
    const isS = g.contest === 'CSP-S';
    const isNOIPp = g.contest === 'NOIP' && /提高/.test(g.group);
    const duration = isS ? 210 : isNOIPp ? 180 : 180;
    return {
      id: gid,
      name: (g.contest + ' ' + g.year + (g.group ? ' ' + g.group : '')).trim(),
      group: g.contest,
      year: g.year,
      duration,
      tag: g.tag,
      problems: g.problems
    };
  })
  .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));

fs.writeFileSync('tools/exams-src.json', JSON.stringify({ sets }, null, 2), 'utf8');
console.log('sets=' + sets.length + ' problems=' + sets.reduce((n, s) => n + s.problems.length, 0));
const by = {};
sets.forEach((s) => { by[s.group] = (by[s.group] || 0) + 1; });
console.log(Object.entries(by).map(([k, v]) => k + ':' + v).join(' '));
