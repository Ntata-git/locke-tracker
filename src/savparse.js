/* ===== Lectura de partidas de emulador (solo lectura) =====
   Devuelve { game, ot, badges, party:[mon], boxes:[{name, mons:[mon]}] }
   mon = { key, species, form, nick, level, shiny, egg, nature, ability, item, moves:[ids], met, metLevel } */
const SAVPARSE = (() => {
  const u16 = (d, o) => d[o] | (d[o + 1] << 8);
  const u32 = (d, o) => (d[o] | (d[o + 1] << 8) | (d[o + 2] << 16) | (d[o + 3] << 24)) >>> 0;
  const str16 = (d, o, n) => { let s = ''; for (let i = 0; i < n; i++) { const c = u16(d, o + i * 2); if (!c) break; s += String.fromCharCode(c); } return s; };

  /* ---------- Gen 8: Espada / Escudo (SwishCrypto) ---------- */
  const XP = [0xA0,0x92,0xD1,0x06,0x07,0xDB,0x32,0xA1,0xAE,0x01,0xF5,0xC5,0x1E,0x84,0x4F,0xE3,0x53,0xCA,0x37,0xF4,0xA7,0xB0,0x4D,0xA0,0x18,0xB7,0xC2,0x97,0xDA,0x5F,0x53,0x2B,0x75,0xFA,0x48,0x16,0xF8,0xD4,0x8A,0x6F,0x61,0x05,0xF4,0xE2,0xFD,0x04,0xB5,0xA3,0x0F,0xFC,0x44,0x92,0xCB,0x32,0xE6,0x1B,0xB9,0xB1,0x2E,0x01,0xB0,0x56,0x53,0x36,0xD2,0xD1,0x50,0x3D,0xDE,0x5B,0x2E,0x0E,0x52,0xFD,0xDF,0x2F,0x7B,0xCA,0x63,0x50,0xA4,0x67,0x5D,0x23,0x17,0xC0,0x52,0xE1,0xA6,0x30,0x7C,0x2B,0xB6,0x70,0x36,0x5B,0x2A,0x27,0x69,0x33,0xF5,0x63,0x7B,0x36,0x3F,0x26,0x9B,0xA3,0xED,0x7A,0x53,0x00,0xA4,0x48,0xB3,0x50,0x9E,0x14,0xA0,0x52,0xDE,0x7E,0x10,0x2B,0x1B,0x77,0x6E];
  const TSIZE = { 3: 1, 8: 1, 9: 2, 10: 4, 11: 8, 12: 1, 13: 2, 14: 4, 15: 8, 16: 4, 17: 8 };
  const xsAdv = x => { x = (x ^ (x << 2)) >>> 0; x = (x ^ (x >>> 15)) >>> 0; x = (x ^ (x << 13)) >>> 0; return x; };
  function XS(seed){
    let st = seed >>> 0, pc = 0; for (let v = st; v; v &= v - 1) pc++;
    for (let i = 0; i < pc; i++) st = xsAdv(st);
    let c = 0;
    const n = () => { const r = (st >>> (c * 8)) & 0xff; if (c === 3) { st = xsAdv(st); c = 0; } else c++; return r; };
    return { n, n32: () => (n() | (n() << 8) | (n() << 16) | (n() << 24)) >>> 0 };
  }
  const WANT = new Set([0x2985fe5d, 0x0d66012c, 0x19722c89, 0x1b882b09, 0xf25c070e]);
  function swshBlocks(raw){
    const len = raw.length - 0x20, p = new Uint8Array(len);
    for (let i = 0, j = 0; i < len; i++, j = j === 0x7E ? 0 : j + 1) p[i] = raw[i] ^ XP[j];
    const out = new Map(); let o = 0;
    while (o + 5 <= len) {
      const key = u32(p, o); o += 4; const x = XS(key);
      const t = p[o++] ^ x.n();
      if (t >= 1 && t <= 3) continue;
      let nb;
      if (t === 4) { nb = (u32(p, o) ^ x.n32()) >>> 0; o += 4; }
      else if (t === 5) { const cnt = (u32(p, o) ^ x.n32()) >>> 0; o += 4; const sub = p[o++] ^ x.n(); if (!TSIZE[sub]) throw new Error('bloque'); nb = cnt * TSIZE[sub]; }
      else if (TSIZE[t]) nb = TSIZE[t];
      else throw new Error('bloque');
      if (o + nb > len) throw new Error('bloque');
      if (WANT.has(key)) { const d = new Uint8Array(nb); for (let i = 0; i < nb; i++) d[i] = p[o + i] ^ x.n(); out.set(key, d); }
      else for (let i = 0; i < nb; i++) x.n();
      o += nb;
    }
    return out;
  }
  const BP = [0,1,2,3,0,1,3,2,0,2,1,3,0,3,1,2,0,2,3,1,0,3,2,1,1,0,2,3,1,0,3,2,2,0,1,3,3,0,1,2,2,0,3,1,3,0,2,1,1,2,0,3,1,3,0,2,2,1,0,3,3,1,0,2,2,3,0,1,3,2,0,1,1,2,3,0,1,3,2,0,2,1,3,0,3,1,2,0,2,3,1,0,3,2,1,0,0,1,2,3,0,1,3,2,0,2,1,3,0,3,1,2,0,2,3,1,0,3,2,1,1,0,2,3,1,0,3,2];
  function lcrypt(d, a, b, seed){
    for (let i = a; i + 1 < b; i += 2) {
      seed = (Math.imul(0x41C64E6D, seed) + 0x6073) >>> 0;
      const v = u16(d, i) ^ (seed >>> 16); d[i] = v & 0xff; d[i + 1] = v >>> 8;
    }
  }
  // PK8/PK7/PK6 (bloques de 0x50 / 0x38) con barajado y LCRNG
  function decryptPK(src, stored, block){
    const d = new Uint8Array(src); const pv = u32(d, 0), sv = (pv >>> 13) & 31;
    lcrypt(d, 8, stored, pv);
    if (d.length > stored) lcrypt(d, stored, d.length, pv);
    const out = new Uint8Array(d); for (let i = 0; i < 4; i++) { const s = BP[sv * 4 + i]; out.set(d.subarray(8 + s * block, 8 + (s + 1) * block), 8 + i * block); }
    return out;
  }
  function pk8(d){
    const sp = u16(d, 8); if (!sp || sp > 1025) return null;
    const pid = u32(d, 0x1C), tid = u32(d, 0x0C), iv = u32(d, 0x8C);
    const sx = ((pid >>> 16) ^ (pid & 0xffff) ^ (tid >>> 16) ^ (tid & 0xffff));
    return { key: 'g8-' + u32(d, 0).toString(16) + '-' + pid.toString(16), species: sp, form: d[0x24], nick: str16(d, 0x58, 12), nicked: !!((iv >>> 31) & 1),
      level: d.length > 0x148 ? d[0x148] : 0, shiny: sx < 16, egg: !!((iv >>> 30) & 1), nature: d[0x21], ability: u16(d, 0x14),
      item: u16(d, 0x0A), moves: [u16(d, 0x72), u16(d, 0x74), u16(d, 0x76), u16(d, 0x78)], met: met5(u16(d, 0x122)), metLevel: d[0x124] & 0x7f, exp: u32(d, 0x10) };
  }
  function swsh(raw){
    if (raw.length < 0x100000 || raw.length > 0x400000) return null;
    let B; try { B = swshBlocks(raw); } catch (e) { return null; }
    const party = B.get(0x2985fe5d), box = B.get(0x0d66012c), names = B.get(0x19722c89);
    if (!party || !box || box.length < 0x158 * 30) return null;
    const S = 0x158, res = { game: 'swsh', loc: 'loc8', party: [], boxes: [] };
    const count = Math.min(6, party[S * 6] || 6);
    for (let i = 0; i < count; i++) { const m = pk8(decryptPK(party.subarray(i * S, (i + 1) * S), 0x148, 0x50)); if (m) res.party.push(m); }
    const nb = Math.floor(box.length / (S * 30));
    for (let b = 0; b < nb; b++) {
      const mons = [];
      for (let s = 0; s < 30; s++) { const o = (b * 30 + s) * S; if (!u16(box, o + 8) && !u32(box, o)) continue; const m = pk8(decryptPK(box.subarray(o, o + S), 0x148, 0x50)); if (m) { m.level = m.level || levelFromExp(m.species, m.exp); mons.push(m); } }
      res.boxes.push({ name: names ? str16(names, b * 0x22, 16) : 'Caja ' + (b + 1), mons });
    }
    const misc = B.get(0x1b882b09); res.badges = misc ? countBits(misc[0]) : null;
    const my = B.get(0xf25c070e); res.ot = my ? str16(my, 0xB0, 12) : '';
    return res;
  }

  /* ---------- 3DS: X/Y, ROZA, Sol/Luna, Ultrasol/Ultraluna (archivo main de Citra / Lime3DS / Azahar) ---------- */
  const G67 = {
    0x65600: { game: 'xy',   loc: 'loc6', party: 0x14200, box: 0x22600, names: 0x04400, nbox: 31, my: 0x14000, ot: 0x48, misc: 0x04200 },
    0x76000: { game: 'oras', loc: 'loc6', party: 0x14200, box: 0x33000, names: 0x04400, nbox: 31, my: 0x14000, ot: 0x48, misc: 0x04200 },
    0x6BE00: { game: 'sm',   loc: 'loc7', party: 0x01400, box: 0x04E00, names: 0x04800, nbox: 32, my: 0x01200, ot: 0x38 },
    0x6CC00: { game: 'usum', loc: 'loc7', party: 0x01600, box: 0x05200, names: 0x04C00, nbox: 32, my: 0x01400, ot: 0x38 }
  };
  function pk6(d){
    const sp = u16(d, 8); if (!sp || sp > 809) return null;
    const pid = u32(d, 0x18), iv = u32(d, 0x74);
    const sx = (u16(d, 0x0C) ^ u16(d, 0x0E) ^ (pid >>> 16) ^ (pid & 0xffff));
    return { key: 'g6-' + u32(d, 0).toString(16) + '-' + pid.toString(16), species: sp, form: d[0x1D] >> 3, nick: str16(d, 0x40, 12), nicked: !!((iv >>> 31) & 1),
      level: d.length > 0xE8 ? d[0xEC] : 0, shiny: sx < 16, egg: !!((iv >>> 30) & 1), nature: d[0x1C], ability: d[0x14],
      item: u16(d, 0x0A), moves: [u16(d, 0x5A), u16(d, 0x5C), u16(d, 0x5E), u16(d, 0x60)], met: met5(u16(d, 0xDA)), metLevel: d[0xDD] & 0x7f, exp: u32(d, 0x10) };
  }
  function gen67(raw){
    const L = G67[raw.length]; if (!L) return null;
    const P = 0x104, B = 0xE8, res = { game: L.game, loc: L.loc, party: [], boxes: [] };
    const count = Math.min(6, raw[L.party + P * 6] || 0);
    for (let i = 0; i < count; i++) { const o = L.party + i * P; const m = pk6(decryptPK(raw.subarray(o, o + P), 0xE8, 0x38)); if (m) res.party.push(m); }
    for (let b = 0; b < L.nbox; b++) {
      const mons = [];
      for (let s = 0; s < 30; s++) { const o = L.box + (b * 30 + s) * B; if (!u32(raw, o) && !u16(raw, o + 8)) continue; const m = pk6(decryptPK(raw.subarray(o, o + B), 0xE8, 0x38)); if (m) { m.level = levelFromExp(m.species, m.exp); mons.push(m); } }
      res.boxes.push({ name: str16(raw, L.names + b * 0x22, 16) || 'Caja ' + (b + 1), mons });
    }
    res.badges = L.misc ? countBits(raw[L.misc + 0x0C]) : null;
    res.ot = str16(raw, L.my + L.ot, 12);
    if (!res.party.length && !res.boxes.some(b => b.mons.length)) return null;
    return res;
  }

  /* ---------- Switch: Diamante Brillante / Perla Reluciente (SaveData.bin, sin cifrado de archivo) ---------- */
  const BDSP_SIZES = new Set([0xE9828, 0xEDC20, 0xEED8C, 0xEF0A4]);
  function bdsp(raw){
    if (!BDSP_SIZES.has(raw.length)) return null;
    const S = 0x158, PARTY = 0x14098, BOX = 0x14EF4, NAMES = 0x148AA, res = { game: 'bdsp', loc: 'loc8b', party: [], boxes: [] };
    const count = Math.min(6, raw[PARTY + S * 6] || 0);
    for (let i = 0; i < count; i++) { const o = PARTY + i * S; const m = pk8(decryptPK(raw.subarray(o, o + S), 0x148, 0x50)); if (m) res.party.push(m); }
    for (let b = 0; b < 40; b++) {
      const mons = [];
      for (let s = 0; s < 30; s++) { const o = BOX + (b * 30 + s) * S; if (o + S > raw.length) break; if (!u32(raw, o) && !u16(raw, o + 8)) continue; const m = pk8(decryptPK(raw.subarray(o, o + S), 0x148, 0x50)); if (m) { m.level = m.level || levelFromExp(m.species, m.exp); mons.push(m); } }
      res.boxes.push({ name: str16(raw, NAMES + b * 0x22, 16) || 'Caja ' + (b + 1), mons });
    }
    // medallas: banderas de sistema 124-131 (int32 = 1), dentro de FlagWork (0x04 + 0x4650)
    let bd = 0; for (let i = 0; i < 8; i++) if (u32(raw, 0x4654 + (124 + i) * 4) === 1) bd++;
    res.badges = bd;
    res.ot = str16(raw, 0x79BB4, 12);
    if (!res.party.length && !res.boxes.some(b => b.mons.length)) return null;
    return res;
  }

  /* ---------- GBA: Rubí / Zafiro / Esmeralda / Rojo Fuego / Verde Hoja (.sav de mGBA, VBA-M…) ---------- */
  let SP3 = [], IT3 = [];
  const G3CH = " ÀÁÂÇÈÉÊËÌこÎÏÒÓÔŒÙÚÛÑßàáねçèéêëìまîïòóôœùúûñºª⑩&+あぃぅぇぉゃ=;がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽっ¿¡⒆⒇オカキクケÍ%()セソタチツテトナニヌâノハヒフヘホíミムメモヤユヨラリ↑↓←＋ヲンァィゥェォ⒅<>ガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポッ0123456789!?.-･⑬“”‘'♂♀$,⑧/ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz►:ÄÖÜäöü";
  const str3 = (d, o, n) => { let s = ''; for (let i = 0; i < n; i++) { const c = d[o + i]; if (c === 0xFF) break; s += G3CH[c] || ''; } return s.trim(); };
  const ORD3 = ['GAEM','GAME','GEAM','GEMA','GMAE','GMEA','AGEM','AGME','AEGM','AEMG','AMGE','AMEG','EGAM','EGMA','EAGM','EAMG','EMGA','EMAG','MGAE','MGEA','MAGE','MAEG','MEGA','MEAG'];
  const nat3 = raw => raw < 252 ? raw : (raw - 277 >= 0 && raw - 277 < SP3.length ? raw + SP3[raw - 277] : 0);
  function pk3(d, party){
    const pid = u32(d, 0), otid = u32(d, 4); if (!pid && !otid) return null;
    const key = (pid ^ otid) >>> 0, dec = new Uint8Array(48);
    for (let i = 0; i < 48; i += 4) { const v = (u32(d, 0x20 + i) ^ key) >>> 0; dec[i] = v & 255; dec[i + 1] = (v >>> 8) & 255; dec[i + 2] = (v >>> 16) & 255; dec[i + 3] = v >>> 24; }
    const ord = ORD3[pid % 24], at = c => ord.indexOf(c) * 12;
    const G = at('G'), A = at('A'), M = at('M');
    const sp = nat3(u16(dec, G)); if (!sp || sp > 386) return null;
    const iv = u32(dec, M + 4), sx = ((otid & 0xffff) ^ (otid >>> 16) ^ (pid & 0xffff) ^ (pid >>> 16));
    const it = u16(dec, G + 2);
    return { key: 'g3-' + pid.toString(16) + '-' + otid.toString(16), species: sp, form: 0, nick: str3(d, 8, 10), nicked: null,
      level: party ? d[0x54] : 0, shiny: sx < 8, egg: !!((iv >>> 30) & 1), nature: pid % 25, ability: 0, abilitySlot: (iv >>> 31) & 1,
      item: it ? (IT3[it] || 0) : 0, moves: [u16(dec, A), u16(dec, A + 2), u16(dec, A + 4), u16(dec, A + 6)], met: dec[M + 1], metLevel: u16(dec, M + 2) & 0x7f, exp: u32(dec, G + 4) };
  }
  function gen3(raw){
    if (raw.length < 0x20000 || raw.length > 0x20100) return null;
    let best = null;
    for (const base of [0, 0xE000]) {
      const sec = {}; let idx = -1, ok = true;
      for (let s = 0; s < 14; s++) {
        const o = base + s * 0x1000;
        if (u32(raw, o + 0xFF8) !== 0x08012025) { ok = false; break; }
        sec[u16(raw, o + 0xFF4)] = o; idx = u32(raw, o + 0xFFC);
      }
      if (ok && Object.keys(sec).length === 14 && (!best || idx > best.idx)) best = { sec, idx };
    }
    if (!best) return null;
    const S = best.sec, code = u32(raw, S[0] + 0xAC);
    const game = code === 1 ? 'frlg' : code === 0 ? 'rs' : 'e';
    const res = { game, loc: 'loc3', party: [], boxes: [] };
    const pc = game === 'frlg' ? 0x34 : 0x234;
    const count = Math.min(6, u32(raw, S[1] + pc));
    for (let i = 0; i < count; i++) { const o = S[1] + pc + 4 + i * 100; const m = pk3(raw.subarray(o, o + 100), true); if (m) res.party.push(m); }
    const pcb = new Uint8Array(0xF80 * 9);
    for (let s = 5; s <= 13; s++) pcb.set(raw.subarray(S[s], S[s] + 0xF80), (s - 5) * 0xF80);
    for (let b = 0; b < 14; b++) {
      const mons = [];
      for (let i = 0; i < 30; i++) { const o = 4 + (b * 30 + i) * 80; const m = pk3(pcb.subarray(o, o + 80), false); if (m) { m.level = levelFromExp(m.species, m.exp); mons.push(m); } }
      res.boxes.push({ name: str3(pcb, 0x8344 + b * 9, 9) || 'Caja ' + (b + 1), mons });
    }
    // medallas: banderas del juego (SaveBlock1, repartido en las secciones 1 a 4)
    const sb1 = off => raw[S[1 + Math.floor(off / 0xF80)] + (off % 0xF80)];
    const fl = game === 'frlg' ? [0xEE0, 0x820] : game === 'e' ? [0x1270, 0x867] : [0x1220, 0x807];
    let n = 0; for (let f = fl[1]; f < fl[1] + 8; f++) if ((sb1(fl[0] + (f >> 3)) >> (f & 7)) & 1) n++;
    res.badges = n;
    res.ot = str3(raw, S[0], 7);
    return res;
  }

  /* ---------- NDS Gen 5: Negro / Blanco / Negro 2 / Blanco 2 (.sav de melonDS, DeSmuME…) ---------- */
  // PK5: bloques de 0x20 cifrados con LCRNG (semilla = checksum) y barajados según el PID
  function decryptPK5(src){
    const d = new Uint8Array(src), pid = u32(d, 0);
    lcrypt(d, 8, 0x88, u16(d, 6));
    if (d.length > 0x88) lcrypt(d, 0x88, d.length, pid);
    const sv = ((pid & 0x3E000) >>> 13) % 24, out = new Uint8Array(d);
    for (let i = 0; i < 4; i++) { const s = BP[sv * 4 + i]; out.set(d.subarray(8 + s * 32, 8 + (s + 1) * 32), 8 + i * 32); }
    let cs = 0; for (let i = 8; i < 0x88; i += 2) cs = (cs + u16(out, i)) & 0xffff;
    return cs === u16(d, 6) ? out : null;
  }
  const str5 = (d, o, n) => { let s = ''; for (let i = 0; i < n; i++) { const c = u16(d, o + i * 2); if (!c || c === 0xFFFF) break; s += String.fromCharCode(c); } return s; };
  // lugares especiales (regalos, intercambios…) van detrás en la lista loc5
  const met5 = v => v >= 60000 ? 1300 + v - 60000 : v >= 40000 ? 1100 + v - 40000 : v >= 30000 ? 1000 + v - 30000 : v;
  function pk5(d, party){
    if (!d) return null;
    const sp = u16(d, 8); if (!sp || sp > 649) return null;
    const pid = u32(d, 0), iv = u32(d, 0x38);
    const sx = (u16(d, 0x0C) ^ u16(d, 0x0E) ^ (pid >>> 16) ^ (pid & 0xffff));
    const met = u16(d, 0x80);
    return { key: 'g5-' + pid.toString(16) + '-' + u16(d, 6).toString(16) + '-' + u16(d, 0x0C).toString(16), species: sp, form: d[0x40] >> 3,
      nick: str5(d, 0x48, 11), nicked: !!((iv >>> 31) & 1), level: party ? d[0x8C] : 0, shiny: sx < 8, egg: !!((iv >>> 30) & 1),
      nature: d[0x41], ability: d[0x15], item: u16(d, 0x0A), moves: [u16(d, 0x28), u16(d, 0x2A), u16(d, 0x2C), u16(d, 0x2E)],
      met: met5(met), metLevel: d[0x84] & 0x7f, exp: u32(d, 0x10) };
  }
  function gen5(raw){
    if (raw.length !== 0x80000) return null;
    const T = 0x19400, ver = raw[T + 0x1F];
    if (ver < 20 || ver > 23) return null;
    const PARTY = 0x18E00, count = u32(raw, PARTY + 4); if (count > 6) return null;
    const res = { game: ver >= 22 ? 'b2w2' : 'bw', loc: 'loc5', party: [], boxes: [] };
    for (let i = 0; i < count; i++) { const o = PARTY + 8 + i * 220; const m = pk5(decryptPK5(raw.subarray(o, o + 220)), true); if (m) res.party.push(m); }
    for (let b = 0; b < 24; b++) {
      const mons = [];
      for (let s = 0; s < 30; s++) { const o = 0x400 + b * 0x1000 + s * 136; const m = pk5(decryptPK5(raw.subarray(o, o + 136)), false); if (m) { m.level = levelFromExp(m.species, m.exp); mons.push(m); } }
      res.boxes.push({ name: str5(raw, 0x04 + b * 0x28, 20) || 'Caja ' + (b + 1), mons });
    }
    // medallas: Negro/Blanco en 0x21204, Negro 2/Blanco 2 en 0x21104
    res.badges = countBits(raw[ver < 22 ? 0x21204 : 0x21104]);
    res.ot = str5(raw, T + 4, 8);
    return res;
  }

  /* ---------- NDS Gen 4: Diamante / Perla / Platino / HeartGold / SoulSilver (.sav de melonDS, DeSmuME…) ---------- */
  let G4CH = [];
  const str4 = (d, o, n) => { let s = ''; for (let i = 0; i < n; i++) { const c = u16(d, o + i * 2); if (c === 0xFFFF) break; const ch = G4CH[c]; if (ch) s += String.fromCharCode(ch); } return s.trim(); };
  const crc16 = (d, a, b) => { let c = 0xFFFF; for (let i = a; i < b; i++) { c ^= d[i] << 8; for (let k = 0; k < 8; k++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff; } return c; };
  // tamaños de los bloques (general / cajas) y posiciones de cada juego
  const G4 = [
    { game: 'dppt', gs: 0xC100, ft: 0x14, ss: 0x121E0, st: 0xC100, party: 0x98, tr: 0x64, names: 0x11EE4, gap: 0 },
    { game: 'dppt', gs: 0xCF2C, ft: 0x14, ss: 0x121E4, st: 0xCF2C, party: 0xA0, tr: 0x68, names: 0x11EE8, gap: 0 },
    { game: 'hgss', gs: 0xF628, ft: 0x10, ss: 0x12310, st: 0xF700, party: 0x98, tr: 0x64, names: 0x12008, gap: 0x10 }
  ];
  // de las dos copias del archivo se queda con la más reciente que tenga el checksum bien
  function pick4(raw, off, size, ft){
    let best = null;
    for (const p of [0, 0x40000]) {
      const a = p + off, f = a + size - ft;
      if (f + ft > raw.length || crc16(raw, a, f) !== u16(raw, a + size - 2)) continue;
      const n = ft === 0x14 ? u32(raw, f) * 4294967296 + u32(raw, f + 4) : u32(raw, f);
      if (!best || n > best.n) best = { a, n };
    }
    return best && best.a;
  }
  const met4 = v => v >= 3000 ? 1100 + v - 3000 : v >= 2000 ? 1000 + v - 2000 : v;
  function pk4(d, party){
    if (!d) return null;
    const sp = u16(d, 8); if (!sp || sp > 493) return null;
    const pid = u32(d, 0), iv = u32(d, 0x38);
    const sx = (u16(d, 0x0C) ^ u16(d, 0x0E) ^ (pid >>> 16) ^ (pid & 0xffff));
    const met = u16(d, 0x46) || u16(d, 0x80);
    return { key: 'g4-' + pid.toString(16) + '-' + u16(d, 6).toString(16) + '-' + u16(d, 0x0C).toString(16), species: sp, form: d[0x40] >> 3,
      nick: str4(d, 0x48, 11), nicked: !!((iv >>> 31) & 1), level: party ? d[0x8C] : 0, shiny: sx < 8, egg: !!((iv >>> 30) & 1),
      nature: pid % 25, ability: d[0x15], item: u16(d, 0x0A), moves: [u16(d, 0x28), u16(d, 0x2A), u16(d, 0x2C), u16(d, 0x2E)],
      met: met4(met), metLevel: d[0x84] & 0x7f, exp: u32(d, 0x10) };
  }
  function gen4(raw){
    if (raw.length !== 0x80000 || !G4CH.length) return null;
    for (const L of G4) {
      const g = pick4(raw, 0, L.gs, L.ft); if (g === null) continue;
      const res = { game: L.game, loc: 'loc4', party: [], boxes: [] };
      const count = u32(raw, g + L.party - 4); if (count > 6) continue;
      for (let i = 0; i < count; i++) { const o = g + L.party + i * 236; const m = pk4(decryptPK5(raw.subarray(o, o + 236)), true); if (m) res.party.push(m); }
      const s = pick4(raw, L.st, L.ss, L.ft);
      if (s !== null) for (let b = 0; b < 18; b++) {
        const mons = [];
        for (let k = 0; k < 30; k++) { const o = s + 4 + b * (30 * 136 + L.gap) + k * 136; const m = pk4(decryptPK5(raw.subarray(o, o + 136)), false); if (m) { m.level = levelFromExp(m.species, m.exp); mons.push(m); } }
        res.boxes.push({ name: str4(raw, s + L.names + b * 0x28, 20) || 'Caja ' + (b + 1), mons });
      }
      // medallas de Sinnoh / Johto (+ Kanto en HGSS)
      res.badges = countBits(raw[g + L.tr + 0x1A]) + (L.game === 'hgss' ? countBits(raw[g + L.tr + 0x1F]) : 0);
      res.ot = str4(raw, g + L.tr, 8);
      return res;
    }
    return null;
  }
  const countBits = v => { let n = 0; for (; v; v &= v - 1) n++; return n; };
  // nivel desde la experiencia, con la curva de crecimiento de cada especie
  let GR = '';
  const expAt = (g, n) => {
    if (n <= 1) return 0;
    switch (g) {
      case '1': return Math.floor(5 * n ** 3 / 4);
      case '3': return Math.floor(4 * n ** 3 / 5);
      case '4': return Math.floor(6 / 5 * n ** 3 - 15 * n * n + 100 * n - 140);
      case '5': return n <= 50 ? Math.floor(n ** 3 * (100 - n) / 50) : n <= 68 ? Math.floor(n ** 3 * (150 - n) / 100) : n <= 98 ? Math.floor(n ** 3 * Math.floor((1911 - 10 * n) / 3) / 500) : Math.floor(n ** 3 * (160 - n) / 100);
      case '6': return n <= 15 ? Math.floor(n ** 3 * (Math.floor((n + 1) / 3) + 24) / 50) : n <= 36 ? Math.floor(n ** 3 * (n + 14) / 50) : Math.floor(n ** 3 * (Math.floor(n / 2) + 32) / 50);
      default: return n ** 3;
    }
  };
  function levelFromExp(sp, exp){ const g = GR[sp] || '2'; let l = 1; while (l < 100 && expAt(g, l + 1) <= exp) l++; return l; }

  function parse(bytes){
    const raw = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    return swsh(raw) || bdsp(raw) || gen67(raw) || gen5(raw) || gen4(raw) || gen3(raw);
  }
  return { parse, setGrowth: g => { GR = g || ''; }, setGen3: (sp, it) => { SP3 = sp || []; IT3 = it || []; }, setGen4: ch => { G4CH = ch || []; } };
})();
if (typeof module !== 'undefined') module.exports = SAVPARSE;
