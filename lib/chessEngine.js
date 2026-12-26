// Server-side chess rules for two-player games played in chat.
// This is the same rule set the mini-app uses, moved into a module so the bot
// can check moves and keep the game state for both players.

const START = 'rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR';
const FILES = 'abcdefgh';
const GLYPH = {
  P: '♙', N: '♘', B: '♗', R: '♖', Q: '♕', K: '♔',
  p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚'
};

function isW(c) { return c !== '.' && c === c.toUpperCase(); }
function side(c) { return c === '.' ? null : (isW(c) ? 'w' : 'b'); }
function clone(s) { return { b: s.b.slice(), t: s.t, c: { K: s.c.K, Q: s.c.Q, k: s.c.k, q: s.c.q }, ep: s.ep, hm: s.hm, fm: s.fm }; }

export function newGame() {
  return { b: START.split(''), t: 'w', c: { K: true, Q: true, k: true, q: true }, ep: -1, hm: 0, fm: 1 };
}

function findKing(s, t) {
  const k = t === 'w' ? 'K' : 'k';
  for (let i = 0; i < 64; i++) if (s.b[i] === k) return i;
  return -1;
}

function attacked(s, sq, by) {
  const b = s.b, r = sq >> 3, f = sq & 7;
  const pd = by === 'w' ? 1 : -1;
  for (let df = -1; df <= 1; df += 2) {
    const rr = r + pd, ff = f + df;
    if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
      const pc = b[rr * 8 + ff];
      if (pc === (by === 'w' ? 'P' : 'p')) return true;
    }
  }
  const nd = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  for (let i = 0; i < 8; i++) {
    const rr = r + nd[i][0], ff = f + nd[i][1];
    if (rr < 0 || rr > 7 || ff < 0 || ff > 7) continue;
    if (b[rr * 8 + ff] === (by === 'w' ? 'N' : 'n')) return true;
  }
  const kd = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  for (let i = 0; i < 8; i++) {
    const rr = r + kd[i][0], ff = f + kd[i][1];
    if (rr < 0 || rr > 7 || ff < 0 || ff > 7) continue;
    if (b[rr * 8 + ff] === (by === 'w' ? 'K' : 'k')) return true;
  }
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (let i = 0; i < 8; i++) {
    const dr = dirs[i][0], dfx = dirs[i][1], diag = dr !== 0 && dfx !== 0;
    let rr = r + dr, ff = f + dfx;
    while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
      const p = b[rr * 8 + ff];
      if (p !== '.') {
        if (side(p) === by) {
          const lp = p.toLowerCase();
          if (lp === 'q') return true;
          if (diag && lp === 'b') return true;
          if (!diag && lp === 'r') return true;
        }
        break;
      }
      rr += dr; ff += dfx;
    }
  }
  return false;
}

export function inCheck(s, t) {
  const k = findKing(s, t);
  if (k < 0) return false;
  return attacked(s, k, t === 'w' ? 'b' : 'w');
}

function push(list, from, to, pr, flag) {
  list.push({ f: from, t: to, p: pr || '', x: flag || '' });
}

function pseudo(s) {
  const out = [], b = s.b, t = s.t;
  for (let i = 0; i < 64; i++) {
    const pc = b[i];
    if (pc === '.' || side(pc) !== t) continue;
    const r = i >> 3, f = i & 7, lp = pc.toLowerCase();

    if (lp === 'p') {
      const d = t === 'w' ? -1 : 1, st1 = t === 'w' ? 6 : 1, last = t === 'w' ? 0 : 7;
      const one = (r + d) * 8 + f;
      if (r + d >= 0 && r + d < 8 && b[one] === '.') {
        if (r + d === last) {
          push(out, i, one, 'q'); push(out, i, one, 'r'); push(out, i, one, 'b'); push(out, i, one, 'n');
        } else push(out, i, one);
        const two = (r + 2 * d) * 8 + f;
        if (r === st1 && b[two] === '.') push(out, i, two, '', 'dp');
      }
      for (let dd = -1; dd <= 1; dd += 2) {
        const cf = f + dd, cr = r + d;
        if (cf < 0 || cf > 7 || cr < 0 || cr > 7) continue;
        const ci = cr * 8 + cf, tp = b[ci];
        if (tp !== '.' && side(tp) !== t) {
          if (cr === last) {
            push(out, i, ci, 'q'); push(out, i, ci, 'r'); push(out, i, ci, 'b'); push(out, i, ci, 'n');
          } else push(out, i, ci);
        } else if (ci === s.ep && s.ep >= 0) push(out, i, ci, '', 'ep');
      }
      continue;
    }

    if (lp === 'n') {
      const nd2 = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      for (let j = 0; j < 8; j++) {
        const nr = r + nd2[j][0], nf = f + nd2[j][1];
        if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
        const ni = nr * 8 + nf;
        if (b[ni] === '.' || side(b[ni]) !== t) push(out, i, ni);
      }
      continue;
    }

    if (lp === 'k') {
      const kd2 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
      for (let k2 = 0; k2 < 8; k2++) {
        const kr = r + kd2[k2][0], kf = f + kd2[k2][1];
        if (kr < 0 || kr > 7 || kf < 0 || kf > 7) continue;
        const ki = kr * 8 + kf;
        if (b[ki] === '.' || side(b[ki]) !== t) push(out, i, ki);
      }
      if (t === 'w' && i === 60) {
        if (s.c.K && b[61] === '.' && b[62] === '.' && b[63] === 'R' && !attacked(s, 60, 'b') && !attacked(s, 61, 'b') && !attacked(s, 62, 'b')) push(out, 60, 62, '', 'ck');
        if (s.c.Q && b[59] === '.' && b[58] === '.' && b[57] === '.' && b[56] === 'R' && !attacked(s, 60, 'b') && !attacked(s, 59, 'b') && !attacked(s, 58, 'b')) push(out, 60, 58, '', 'cq');
      }
      if (t === 'b' && i === 4) {
        if (s.c.k && b[5] === '.' && b[6] === '.' && b[7] === 'r' && !attacked(s, 4, 'w') && !attacked(s, 5, 'w') && !attacked(s, 6, 'w')) push(out, 4, 6, '', 'ck');
        if (s.c.q && b[3] === '.' && b[2] === '.' && b[1] === '.' && b[0] === 'r' && !attacked(s, 4, 'w') && !attacked(s, 3, 'w') && !attacked(s, 2, 'w')) push(out, 4, 2, '', 'cq');
      }
      continue;
    }

    const rays = lp === 'b' ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
      : lp === 'r' ? [[-1, 0], [1, 0], [0, -1], [0, 1]]
        : [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let q = 0; q < rays.length; q++) {
      let rr2 = r + rays[q][0], ff2 = f + rays[q][1];
      while (rr2 >= 0 && rr2 < 8 && ff2 >= 0 && ff2 < 8) {
        const idx2 = rr2 * 8 + ff2, tp2 = b[idx2];
        if (tp2 === '.') push(out, i, idx2);
        else { if (side(tp2) !== t) push(out, i, idx2); break; }
        rr2 += rays[q][0]; ff2 += rays[q][1];
      }
    }
  }
  return out;
}

export function applyMove(s, mv) {
  const n = clone(s), b = n.b, pc = b[mv.f], lp = pc.toLowerCase(), t = n.t;
  n.ep = -1;
  if (lp === 'p' || b[mv.t] !== '.') n.hm = 0; else n.hm = n.hm + 1;
  b[mv.t] = pc; b[mv.f] = '.';
  if (mv.x === 'ep') { const cap = t === 'w' ? mv.t + 8 : mv.t - 8; b[cap] = '.'; }
  if (mv.x === 'dp') n.ep = t === 'w' ? mv.f - 8 : mv.f + 8;
  if (mv.p) b[mv.t] = t === 'w' ? mv.p.toUpperCase() : mv.p;
  if (mv.x === 'ck') { if (t === 'w') { b[61] = 'R'; b[63] = '.'; } else { b[5] = 'r'; b[7] = '.'; } }
  if (mv.x === 'cq') { if (t === 'w') { b[59] = 'R'; b[56] = '.'; } else { b[3] = 'r'; b[0] = '.'; } }
  if (pc === 'K') { n.c.K = false; n.c.Q = false; }
  if (pc === 'k') { n.c.k = false; n.c.q = false; }
  if (mv.f === 63 || mv.t === 63) n.c.K = false;
  if (mv.f === 56 || mv.t === 56) n.c.Q = false;
  if (mv.f === 7 || mv.t === 7) n.c.k = false;
  if (mv.f === 0 || mv.t === 0) n.c.q = false;
  n.t = t === 'w' ? 'b' : 'w';
  if (t === 'b') n.fm = n.fm + 1;
  return n;
}

export function legalMoves(s) {
  const out = [], ps = pseudo(s);
  for (let i = 0; i < ps.length; i++) {
    const nx = applyMove(s, ps[i]);
    if (!inCheck(nx, s.t)) out.push(ps[i]);
  }
  return out;
}

export function squareName(i) {
  return FILES[i & 7] + (8 - (i >> 3));
}

export function squareIndex(name) {
  const m = /^([a-h])([1-8])$/.exec(String(name || '').toLowerCase());
  if (!m) return -1;
  const f = FILES.indexOf(m[1]);
  const r = 8 - Number(m[2]);
  return r * 8 + f;
}

export function moveText(mv) {
  return squareName(mv.f) + squareName(mv.t) + (mv.p || '');
}

// Find a legal move for "e2e4" / "e2-e4" / "e2 e4" / "e7e8q".
export function findMove(s, from, to, promo) {
  const f = squareIndex(from), t = squareIndex(to);
  if (f < 0 || t < 0) return null;
  const want = (promo || 'q').toLowerCase();
  const cands = legalMoves(s).filter(m => m.f === f && m.t === t);
  if (!cands.length) return null;
  const promoMove = cands.find(m => m.p === want);
  if (promoMove) return promoMove;
  return cands.find(m => !m.p) || null;
}

export function statusOf(s) {
  const ms = legalMoves(s);
  if (!ms.length) {
    if (inCheck(s, s.t)) return { over: true, reason: 'checkmate', winner: s.t === 'w' ? 'b' : 'w', legal: ms };
    return { over: true, reason: 'stalemate', winner: null, legal: ms };
  }
  if (s.hm >= 100) return { over: true, reason: 'fifty', winner: null, legal: ms };
  return { over: false, reason: null, winner: null, check: inCheck(s, s.t), legal: ms };
}

// Text board that reads well in a WhatsApp code block.
export function renderBoard(s, flip = false) {
  const rows = [];
  for (let vr = 0; vr < 8; vr++) {
    const r = flip ? 7 - vr : vr;
    const rank = 8 - r;
    const cells = [];
    for (let vf = 0; vf < 8; vf++) {
      const f = flip ? 7 - vf : vf;
      const pc = s.b[r * 8 + f];
      cells.push(pc === '.' ? '·' : (GLYPH[pc] || pc));
    }
    rows.push(`${rank} ${cells.join(' ')}`);
  }
  const files = flip ? 'h g f e d c b a' : 'a b c d e f g h';
  return `${rows.join('\n')}\n  ${files}`;
}
