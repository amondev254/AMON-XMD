import fs from 'fs';
import path from 'path';

const REPO = 'amondev254/AMON-XMD';

export async function getChangelogText(root = process.cwd()) {
  try {
    const local = path.join(root, 'CHANGELOG.md');
    const text = fs.readFileSync(local, 'utf8');
    if (text && text.trim()) return text;
  } catch {}
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${REPO}/main/CHANGELOG.md`, {
      headers: { 'User-Agent': 'AMON-XMD' },
      signal: AbortSignal.timeout(20000)
    });
    if (res.ok) return await res.text();
  } catch {}
  return '';
}

export function parseChangelog(text, max = 8) {
  const sections = [];
  let cur = null;
  for (const line of String(text || '').split(/\r?\n/)) {
    const m = line.match(/^##\s+v?([0-9][^\s]*)/);
    if (m) {
      cur = { version: m[1], items: [] };
      sections.push(cur);
      continue;
    }
    if (cur) {
      const b = line.match(/^\s*[-*]\s+(.+)/);
      if (b) cur.items.push(b[1].trim());
    }
  }
  return sections.filter(s => s.items.length).slice(0, max);
}

export function notesForVersion(text, version) {
  if (!version) return '';
  const secs = parseChangelog(text, 100);
  const sec = secs.find(s => s.version === String(version));
  if (!sec) return '';
  return sec.items.map(i => '• ' + i).join('\n');
}
