window.__replayCheckRun = () => {
(async () => {
  const PID = 'kkReplayPanel';
  document.getElementById(PID)?.remove();
  const store = { get(k, d) { try { const v = localStorage.getItem('kkRC_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('kkRC_' + k, JSON.stringify(v)); } catch { } } };
  const h = (t, a = {}, kids = []) => { const e = document.createElement(t); Object.assign(e, a); kids.forEach(k => k != null && e.append(k)); return e; };

  const NAVY = '#1F3864';
  const css = `
#${PID}{position:fixed;top:12px;right:12px;width:min(1240px,97vw);max-height:92vh;display:flex;flex-direction:column;z-index:2147483647;background:#fff;color:#1b1b1b;font:12px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;border:1px solid #9aa5b8;box-shadow:0 8px 28px rgba(0,0,0,.28);border-radius:8px;overflow:hidden}
#${PID} .bar{display:flex;align-items:center;gap:8px;background:${NAVY};color:#fff;padding:7px 10px;cursor:move;user-select:none}
#${PID} .bar b{font-size:13px}
#${PID} .bar .sp{flex:1}
#${PID} .bar button{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:4px;padding:1px 8px;cursor:pointer;font:inherit}
#${PID} .ctl{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 10px;border-bottom:1px solid #e3e7ee;background:#f7f9fc}
#${PID} .ctl input[type=text]{width:120px;padding:3px 6px;border:1px solid #b9c2d0;border-radius:4px}
#${PID} .ctl button.go{background:${NAVY};color:#fff;border:0;border-radius:4px;padding:5px 14px;font-weight:600;cursor:pointer}
#${PID} .ctl button.go:disabled{opacity:.5;cursor:default}
#${PID} .ctl button.sec{background:#fff;border:1px solid #b9c2d0;border-radius:4px;padding:4px 10px;cursor:pointer}
#${PID} .prog{height:3px;background:#e3e7ee}#${PID} .prog i{display:block;height:3px;width:0;background:#3b6fd8;transition:width .2s}
#${PID} .body{display:flex;flex-direction:column;flex:1;min-height:0;padding:8px 10px 0}
#${PID} .tbl{flex:1;min-height:140px;overflow:auto;border-top:1px solid #e3e7ee}
#${PID} .status{color:#555;margin:2px 0 6px}
#${PID} .cards{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
#${PID} .card{flex:1 1 300px;border:1px solid #dde3ec;border-radius:6px;padding:8px 10px;background:#fbfcfe}
#${PID} .card h4{margin:0 0 4px;font-size:12px;color:#333}
#${PID} .chip{display:inline-block;border-radius:10px;padding:1px 8px;margin:2px 4px 2px 0;font-size:11px;border:1px solid}
#${PID} .chip.on{background:#ffe1de;border-color:#e0675c;color:#8a1c12}
#${PID} .chip.off{background:#f1f3f6;border-color:#d4d9e1;color:#8a93a3}
#${PID} .legend{color:#555;margin:0 0 6px}
#${PID} .legend span{padding:0 5px;border-radius:3px}
#${PID} table{border-collapse:separate;border-spacing:0;width:100%}
#${PID} thead{position:sticky;top:0;z-index:3;background:#fff}
#${PID} thead th{background:#fff;text-align:left;padding:3px 5px;border-bottom:1px solid #9aa5b8;vertical-align:bottom;cursor:pointer;white-space:nowrap}
#${PID} thead tr.grp th{font-size:10px;text-transform:uppercase;letter-spacing:.04em;color:#6b7686;border-bottom:1px solid #e3e7ee;cursor:default;text-align:center}
#${PID} thead tr.pin td{background:#e8eef8;font-weight:600;padding:2px 5px;border-bottom:1px solid #c9d3e6}
#${PID} tbody td{padding:2px 5px;border-bottom:1px solid #eef1f5;white-space:nowrap}
#${PID} tbody tr:hover td{background-color:#f4f7fc}
#${PID} tbody tr.hot td:first-child{box-shadow:inset 4px 0 0 #d9473c}
#${PID} tbody tr.cur td{font-weight:700;border-top:2px solid ${NAVY};border-bottom:2px solid ${NAVY}}
#${PID} td.g1,#${PID} th.g1{border-left:1px solid #e3e7ee}
#${PID} .score{display:inline-block;min-width:30px;text-align:center;border-radius:4px;padding:0 4px;font-weight:700}
#${PID} td.flags{white-space:normal;min-width:240px;color:#7a1d15}
#${PID} a.rp{color:${NAVY};text-decoration:none}#${PID} a.rp:hover{text-decoration:underline}
#${PID}.min .ctl,#${PID}.min .body,#${PID}.min .prog{display:none}
#${PID} .colpick{display:none;flex-wrap:wrap;gap:4px 14px;padding:8px 10px;border-bottom:1px solid #e3e7ee;background:#fff;max-height:30vh;overflow:auto}
#${PID} .colpick.open{display:flex}
#${PID} .colpick .grpbox{min-width:150px}
#${PID} .colpick .grpbox b{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.04em;color:#6b7686;margin-bottom:2px}
#${PID} .colpick label{display:block;white-space:nowrap}
#${PID} .colpick .presets{flex-basis:100%;display:flex;gap:8px;margin-top:4px}
#${PID} td.late{background:#e6dcff}
#${PID} .timepick{display:none;flex-direction:column;gap:6px;padding:8px 10px;border-bottom:1px solid #e3e7ee;background:#fff}
#${PID} .timepick.open{display:flex}
#${PID} .timepick .row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
#${PID} .timepick input[type=time]{padding:2px 4px;border:1px solid #b9c2d0;border-radius:4px}
#${PID} .timepick input.lbl{width:110px;padding:2px 6px;border:1px solid #b9c2d0;border-radius:4px}
#${PID} .timepick .hint{color:#666}
`;
  const panel = h('div', { id: PID });
  panel.append(h('style', { textContent: css }));
  document.body.appendChild(panel);

  const m = location.pathname.match(/code_replay\/section\/(\d+)(?:\/student\/(\d+))?/);
  const fail = msg => { panel.append(h('div', { style: 'padding:14px', textContent: msg })); };
  if (!m) return fail('Open CodeHS Academic Integrity > Code Replay, pick a section and student, then click Replay Check again.');
  const sels = [...document.querySelectorAll('select')];
  const aSel = sels.find(s => [...s.options].some(o => /\/assignment\/\d+/.test(o.value) && /^\d+\.\d+/.test(o.text)));
  const sSel = sels.find(s => s !== aSel && [...s.options].some(o => /\/student\/\d+/.test(o.value)));
  const sectionId = m[1];
  const studentId = m[2] || (sSel && (sSel.value.match(/student\/(\d+)/) || [])[1]);
  if (!aSel || !studentId) return fail('Pick a student in the Code Replay dropdowns first, then click Replay Check again.');
  const studentName = sSel ? ([...sSel.options].find(o => o.value.includes('/student/' + studentId + '/')) || sSel.selectedOptions[0]).text.trim() : studentId;
  const curAssign = (location.pathname.match(/assignment\/(\d+)/) || [])[1];
  const assigns = [...aSel.options].map(o => ({ id: o.value.split('/').pop(), name: o.text.trim(), url: o.value })).filter(a => /^\d+\.\d+/.test(a.name));

  // ---------- UI shell ----------
  const btnMin = h('button', { textContent: '–', title: 'Minimize' });
  const btnClose = h('button', { textContent: '×', title: 'Close' });
  const bar = h('div', { className: 'bar' }, [h('b', { textContent: 'Replay Check v3.2' }), h('span', { textContent: '· ' + studentName }), h('span', { className: 'sp' }), btnMin, btnClose]);
  const units = h('input', { type: 'text', placeholder: 'Units e.g. 5-10', value: store.get('units', '') });
  const runsBox = h('input', { type: 'checkbox', checked: store.get('runs', true) });
  const onlyFlag = h('input', { type: 'checkbox', checked: false });
  const btnCols = h('button', { className: 'sec', textContent: 'Columns \u25BE', title: 'Choose which columns to show' });
  const btnTimes = h('button', { className: 'sec', textContent: 'Flag times \u25BE', title: 'Set your school day and any extra time windows. A longest stint that starts outside school hours or inside a window turns purple.' });
  const btnScan = h('button', { className: 'go', textContent: 'Scan' });
  const btnCopy = h('button', { className: 'sec', textContent: 'Copy for Sheets', disabled: true, title: 'Copies the visible columns. Click a cell in Google Sheets and press Ctrl+V; each value lands in its own cell.' });
  const btnCsv = h('button', { className: 'sec', textContent: 'Download CSV', disabled: true, title: 'Saves the visible columns as a .csv file you can import into Google Sheets or Excel.' });
  const lab = (el, t, tip) => h('label', { title: tip || '' }, [el, ' ' + t]);
  const ctl = h('div', { className: 'ctl' }, [h('span', { textContent: 'Units' }), units, lab(runsBox, 'count runs', 'Reads Code History for each assignment. Slower, but needed for run-based signs.'), btnScan, h('span', { style: 'width:12px' }), lab(onlyFlag, 'flagged only'), btnCols, btnTimes, btnCopy, btnCsv]);
  const prog = h('div', { className: 'prog' }, [h('i')]);
  const status = h('div', { className: 'status', textContent: 'Pick a unit range (or leave blank for all) and press Scan.' });
  const cards = h('div', { className: 'cards' });
  const legend = h('div', { className: 'legend', innerHTML: 'Cells are compared with this student\'s own other assignments: <span style="background:#ffb3ad">red</span> unusual in the suspicious direction, <span style="background:#ffe9a8">yellow</span> unusual the other way; darker = further out. Hover any cell or header for detail. Click a header to sort.' });
  const tableBox = h('div', { className: 'tbl' });
  const bodyBox = h('div', { className: 'body' }, [status, cards, legend, tableBox]);
  panel.append(bar, ctl, prog, bodyBox);
  btnClose.onclick = () => panel.remove();
  btnMin.onclick = () => panel.classList.toggle('min');
  (() => { let sx, sy, ox, oy, drag = false; bar.addEventListener('mousedown', e => { if (e.target.tagName === 'BUTTON') return; drag = true; sx = e.clientX; sy = e.clientY; const r = panel.getBoundingClientRect(); ox = r.left; oy = r.top; e.preventDefault(); }); document.addEventListener('mousemove', e => { if (!drag) return; panel.style.left = (ox + e.clientX - sx) + 'px'; panel.style.top = Math.max(0, oy + e.clientY - sy) + 'px'; panel.style.right = 'auto'; }); document.addEventListener('mouseup', () => drag = false); })();

  // ---------- flag times (settings only; saved in this browser) ----------
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const T_DEFAULT = { school: { on: true, start: '08:00', end: '15:30', days: [1, 2, 3, 4, 5] }, windows: [{ label: 'Late night', start: '22:00', end: '05:00', days: [0, 1, 2, 3, 4, 5, 6] }] };
  let T = store.get('flagTimes', null) || JSON.parse(JSON.stringify(T_DEFAULT));
  const mins = t => { const [a, b] = String(t || '0:0').split(':').map(Number); return a * 60 + (b || 0); };
  const inRange = (m, a, b) => a <= b ? (m >= a && m < b) : (m >= a || m < b); // b < a crosses midnight
  const fmtT = t => { const m = mins(t), hh = Math.floor(m / 60) % 24, mm = m % 60; return ((hh + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + (hh < 12 ? ' AM' : ' PM'); };
  function offHours(ts) {
    if (ts == null) return null;
    const d = new Date(ts), m = d.getHours() * 60 + d.getMinutes(), day = d.getDay(), why = [];
    const sc = T.school;
    if (sc && sc.on) {
      if (!sc.days.includes(day)) why.push('not a school day (' + DAYS[day] + ')');
      else if (!inRange(m, mins(sc.start), mins(sc.end))) why.push('outside school hours (' + fmtT(sc.start) + '–' + fmtT(sc.end) + ')');
    }
    (T.windows || []).forEach(w => { if (w.days.includes(day) && inRange(m, mins(w.start), mins(w.end))) why.push((w.label || 'window') + ' (' + fmtT(w.start) + '–' + fmtT(w.end) + ')'); });
    return why.length ? why : null;
  }
  const timePick = h('div', { className: 'timepick' });
  function buildTimes() {
    const save = () => { store.set('flagTimes', T); rows.length && render(); };
    const dayBoxes = (obj) => h('span', {}, DAYS.map((d, i) => { const cb = h('input', { type: 'checkbox', checked: obj.days.includes(i) }); cb.onchange = () => { obj.days = cb.checked ? [...new Set(obj.days.concat(i))].sort() : obj.days.filter(x => x !== i); save(); }; return h('label', {}, [cb, d + ' ']); }));
    const timeIn = (obj, k) => { const t = h('input', { type: 'time', value: obj[k] }); t.onchange = () => { if (t.value) { obj[k] = t.value; save(); } }; return t; };
    const sc = T.school; const scOn = h('input', { type: 'checkbox', checked: sc.on }); scOn.onchange = () => { sc.on = scOn.checked; save(); };
    const kids = [h('div', { className: 'row' }, [h('b', { textContent: 'School day' }), h('label', {}, [scOn, ' flag stints outside it']), 'from', timeIn(sc, 'start'), 'to', timeIn(sc, 'end'), 'on', dayBoxes(sc)])];
    (T.windows || []).forEach((w, idx) => {
      const lbl = h('input', { className: 'lbl', type: 'text', value: w.label || '', placeholder: 'Label' }); lbl.onchange = () => { w.label = lbl.value.trim(); save(); };
      const del = h('button', { className: 'sec', textContent: 'Remove' }); del.onclick = () => { T.windows.splice(idx, 1); save(); buildTimes(); };
      kids.push(h('div', { className: 'row' }, [h('b', { textContent: 'Watch' }), lbl, 'from', timeIn(w, 'start'), 'to', timeIn(w, 'end'), 'on', dayBoxes(w), del]));
    });
    const add = h('button', { className: 'sec', textContent: '+ Add window' }); add.onclick = () => { T.windows.push({ label: '', start: '18:00', end: '22:00', days: [0, 1, 2, 3, 4, 5, 6] }); save(); buildTimes(); };
    const reset = h('button', { className: 'sec', textContent: 'Reset' }); reset.onclick = () => { T = JSON.parse(JSON.stringify(T_DEFAULT)); save(); buildTimes(); };
    kids.push(h('div', { className: 'row' }, [add, reset, h('span', { className: 'hint', textContent: 'A window can cross midnight (e.g. 10:00 PM to 5:00 AM). Purple = the longest stint started off-hours. Saved in this browser only.' })]));
    timePick.replaceChildren(...kids);
  }
  buildTimes();
  ctl.after(timePick);
  btnTimes.onclick = () => timePick.classList.toggle('open');

  // ---------- data ----------
  function extract(html) {
    const i = html.indexOf('"keystrokes": ['); if (i < 0) return null;
    const j = html.indexOf('[', i); let d = 0, inS = false, esc = false;
    for (let p = j; p < html.length; p++) {
      const c = html[p];
      if (inS) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inS = false; continue; }
      if (c === '"') inS = true; else if (c === '[') d++; else if (c === ']') { d--; if (d === 0) return JSON.parse(html.slice(j, p + 1)); }
    }
    return null;
  }
  const med = a => { a = a.filter(x => x != null && x !== '' && !isNaN(x)); if (!a.length) return null; const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[n >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const mean = a => { a = a.filter(x => x != null && x !== '' && !isNaN(x)); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null; };
  const cv = a => { if (a.length < 2) return null; const mu = mean(a); return +(Math.sqrt(a.reduce((x, y) => x + (y - mu) ** 2, 0) / a.length) / mu).toFixed(2); };
  const r1 = x => x == null ? null : Math.round(x * 10) / 10;
  const STINT_GAP = 90000; // a stint ends after 90 s with no keystrokes

  function metrics(k) {
    k = k.filter(Boolean);
    const ts = k.map(e => e.timestamp);
    const one = e => e.lines.length === 1 && e.lines[0].length === 1;
    const isBS = e => e.action === 'r' && one(e) && !/\s/.test(e.lines[0]);
    let active = 0, pauses = 0;
    for (let i = 1; i < ts.length; i++) { const d = ts[i] - ts[i - 1]; if (d < 60000) active += d; if (d >= 5000 && d < 60000) pauses++; }
    const chars = k.filter(e => e.action === 'i' && one(e)).length;
    const backspaces = k.filter(isBS).length;
    const fix = [], fixIdx = new Set();
    for (let i = 1; i < k.length; i++) { const a = k[i - 1], b = k[i]; if (a.action === 'i' && b.action === 'r' && one(a) && one(b) && !/\s/.test(b.lines[0])) { fix.push(b.timestamp - a.timestamp); fixIdx.add(i); } }
    const ll = [];
    for (let i = 1; i < k.length; i++) { const a = k[i - 1], b = k[i]; const dt = b.timestamp - a.timestamp; if (a.action === 'i' && b.action === 'i' && one(a) && one(b) && /^[a-z]$/i.test(a.lines[0]) && /^[a-z]$/i.test(b.lines[0]) && dt < 2000) ll.push(dt); }
    let maxIndent = 0; k.forEach(e => { if (e.action === 'i') e.lines.forEach(l => { const n = (l.match(/^ +/) || [''])[0].length; if (n > maxIndent) maxIndent = n; }); });
    let maxRow = 0; const revisit = k.map(e => { const r = e.start.row < maxRow - 2 && !/^\s*$/.test(e.lines.join('')); maxRow = Math.max(maxRow, e.start.row); return r; });
    const revisits = revisit.filter(Boolean).length;
    // longest stint by characters typed
    let best = null, s0 = 0;
    const closeStint = (a, b) => { let c = 0, bs = 0, ty = 0, rv = 0; for (let i = a; i <= b; i++) { const e = k[i]; if (e.action === 'i' && one(e)) c++; if (isBS(e)) bs++; if (fixIdx.has(i)) ty++; if (revisit[i]) rv++; } if (!best || c > best.chars) best = { chars: c, bs, typos: ty, rev: rv, start: ts[a], end: ts[b] }; };
    for (let i = 1; i <= k.length; i++) { if (i === k.length || ts[i] - ts[i - 1] > STINT_GAP) { closeStint(s0, i - 1); s0 = i; } }
    const pastes = k.filter(e => e.action === 'p');
    const wipes = k.filter(e => e.action === 'r' && e.lines.length > 3 && e.start.row <= 1).length;
    const per100 = (x, n) => n ? +(100 * x / n).toFixed(1) : null;
    const stMin = best ? Math.max(0.1, (best.end - best.start) / 60000) : 0;
    return {
      date: ts.length ? new Date(ts[0]).toLocaleDateString() : '', activeMin: +(active / 60000).toFixed(1),
      chars, lines: maxRow + 1, typos: fix.length, typoPer100: per100(fix.length, chars), bsPer100: per100(backspaces, chars),
      revisitPer100: per100(revisits, chars), pausePer100: per100(pauses, chars),
      fixMed: fix.length ? Math.round(med(fix)) : null, fixUnder300: fix.length ? Math.round(100 * fix.filter(x => x < 300).length / fix.length) : null,
      letterMed: ll.length ? Math.round(med(ll)) : null, letterCV: cv(ll), maxIndent, pastes: pastes.length, extPastes: pastes.filter(p => !p.fromCodeHS).length, wipes,
      stChars: best ? best.chars : 0, stMin: +stMin.toFixed(1), stPct: chars && best ? Math.round(100 * best.chars / chars) : 0,
      stBsPer100: best ? per100(best.bs, best.chars) : null, stRevPer100: best ? per100(best.rev, best.chars) : null,
      stCpm: best ? Math.round(best.chars / stMin) : null, stStart: best ? best.start : null, stEnd: best ? best.end : null,
      stWhen: best ? new Date(best.start).toLocaleString([], { weekday: 'short', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '',
      fix
    };
  }

  async function readHistory(assignId) {
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:-5000px;top:0;width:800px;height:600px';
    f.src = '/student/' + studentId + '/section/' + sectionId + '/assignment/' + assignId + '/history?grading_sidepeek=True';
    document.body.appendChild(f);
    try {
      await new Promise(r => { f.onload = r; setTimeout(r, 20000); });
      let prev = -1, stable = 0;
      for (let i = 0; i < 60; i++) {
        await new Promise(r => setTimeout(r, 300));
        const d = f.contentDocument; if (!d) continue;
        const n = d.querySelectorAll('.snapshot-version').length;
        const starter = !!d.querySelector('.snapshot-version:not([data-save-reason])');
        if (n === prev && n > 0) { stable++; if ((starter && stable >= 2) || stable >= 8) break; } else stable = 0;
        prev = n;
      }
      const vs = [...(f.contentDocument?.querySelectorAll('.snapshot-version') || [])];
      if (!vs.length) return null;
      const runTimes = vs.filter(v => v.dataset.saveReason === 'run').map(v => { const d = v.querySelector('.date'), t = v.querySelector('.time'); const x = d && t ? new Date(d.textContent.trim() + ' ' + t.textContent.trim()).getTime() : NaN; return isNaN(x) ? null : x; });
      return { runs: runTimes.length, runTimes };
    } catch (e) { return null; } finally { f.remove(); }
  }

  async function load(a, withRuns) {
    const page = await (await fetch(a.url, { credentials: 'include' })).text();
    const f = page.match(/editor\/code_replay\/\d+/); if (!f) return null;
    const ks = extract(await (await fetch('/' + f[0], { credentials: 'include' })).text());
    if (!ks || ks.filter(Boolean).length < 20) return null;
    const r = metrics(ks);
    r.runs = null; r.stRuns = null; r.charsPerRun = null;
    if (withRuns) {
      const hist = await readHistory(a.id);
      if (hist) {
        r.runs = hist.runs;
        r.charsPerRun = Math.round(r.chars / Math.max(1, r.runs));
        // run saves are stamped to the minute, so allow a minute either side of the stint
        if (r.stStart != null) r.stRuns = hist.runTimes.filter(t => t != null && t >= r.stStart - 60000 && t <= r.stEnd + 60000).length;
      }
    }
    return r;
  }

  // ---------- columns ----------
  // [key, label, group, dir, opts, tip, key column?]
  // dir: +1 high is suspicious, -1 low is suspicious, 0 = unusual only. opts: rate (needs 100+ chars), minTypos, floor (smallest spread), log scale.
  const COLS = [
    ['name', 'Assignment', 'Work', null, null, 'Click to open that assignment\'s replay in a new tab.', 1],
    ['date', 'Date', 'Work', null, null, 'Day typing started.', 1],
    ['activeMin', 'Active min', 'Work', 0, { floor: 1 }, 'Minutes of typing, ignoring gaps over 60 s.', 0],
    ['chars', 'Chars', 'Work', 0, {}, 'Characters typed one key at a time.', 1],
    ['lines', 'Lines', 'Work', 0, {}, 'Lines in the file.', 0],
    ['runs', 'Runs', 'Runs', -1, { floor: 2 }, 'Times the program was run (Code History).', 1],
    ['charsPerRun', 'Chars / run', 'Runs', 1, { rate: 1, log: 1, floor: 0.35 }, 'Characters typed per run. High = wrote a lot without testing.', 0],
    ['stChars', 'Chars', 'Longest stint', 0, {}, 'Most characters typed in one unbroken stretch (no gap over 90 s).', 1],
    ['stPct', '% of all', 'Longest stint', 1, { rate: 1, floor: 10 }, 'Share of all typing done in that one stretch.', 0],
    ['stWhen', 'Started', 'Longest stint', null, null, 'When the longest stretch began. Purple = started off-hours (set under Flag times).', 1],
    ['stMin', 'Min', 'Longest stint', 0, {}, 'Length of the stretch in minutes.', 1],
    ['stRuns', 'Runs', 'Longest stint', -1, { floor: 1 }, 'Runs during that stretch.', 1],
    ['stBsPer100', 'BS /100', 'Longest stint', -1, { rate: 1, floor: 2 }, 'Backspaces per 100 characters inside that stretch.', 1],
    ['stRevPer100', 'Revisits /100', 'Longest stint', -1, { rate: 1, floor: 2 }, 'Edits to earlier lines per 100 characters inside that stretch.', 0],
    ['bsPer100', 'BS /100', 'Editing', -1, { rate: 1, floor: 2 }, 'Backspaces per 100 characters, whole assignment.', 1],
    ['typoPer100', 'Typos /100', 'Editing', -1, { rate: 1, floor: 2 }, 'One wrong key fixed by one backspace, per 100 characters.', 0],
    ['revisitPer100', 'Revisits /100', 'Editing', -1, { rate: 1, floor: 2 }, 'Edits to earlier lines per 100 characters. Copying tends to run straight down.', 0],
    ['pausePer100', 'Pauses /100', 'Editing', 0, { rate: 1, floor: 2 }, '5–60 s pauses per 100 characters.', 0],
    ['fixMed', 'Fix ms', 'Typo timing', -1, { rate: 1, minTypos: 5, log: 1, floor: 0.25 }, 'Median time from a wrong key to its backspace. People usually take 400 ms+.', 1],
    ['fixUnder300', '% <300ms', 'Typo timing', 1, { rate: 1, minTypos: 8, floor: 15 }, 'Share of typo fixes under 300 ms.', 1],
    ['letterMed', 'Letter ms', 'Rhythm', 0, { rate: 1, log: 1, floor: 0.15 }, 'Median gap between letters.', 0],
    ['letterCV', 'CV', 'Rhythm', -1, { rate: 1, floor: 0.1 }, 'Rhythm variation. Lower = more machine-even.', 0],
    ['maxIndent', 'Indent', 'Drip marks', 1, { floor: 8 }, 'Deepest leading spaces. Auto-typers stack indentation on top of the editor\'s.', 1],
    ['wipes', 'Wipes', 'Drip marks', 1, { floor: 1 }, 'File cleared from line 1 and restarted.', 1],
    ['pastes', 'Pastes', 'Pastes', 0, { floor: 2 }, 'Paste events.', 0],
    ['extPastes', 'Outside', 'Pastes', 1, { floor: 1 }, 'Pastes from outside CodeHS.', 1],
    ['drip', 'Drip', 'Signs', null, null, 'Drip-typer signs present (of 4). Hover for which.', 1],
    ['copy', 'Copy', 'Signs', null, null, 'Hand-copied-from-another-screen signs present (of 4). Hover for which.', 1],
    ['flags', 'Flags', 'Signs', null, null, 'Everything notable about this row.', 1]
  ];
  const NUM = COLS.filter(c => c[3] != null);
  const Z_CUT = 3.5;
  let rows = [], sortKey = null, sortDir = 1;

  function judge(r) {
    const others = rows.filter(x => x !== r);
    r.cell = {}; const reds = [];
    for (const [key, label, group, dir, o] of NUM) {
      const v = r[key]; if (v == null || v === '') continue;
      if (o.rate && r.chars < 100) continue;
      if (o.minTypos && r.typos < o.minTypos) continue;
      const tf = o.log ? (x => Math.log(Math.max(1, x))) : (x => x);
      const pool = others.filter(x => (!o.rate || x.chars >= 100) && (!o.minTypos || x.typos >= o.minTypos)).map(x => x[key]).filter(x => x != null && x !== '');
      if (pool.length < 4) continue;
      const tp = pool.map(tf), mdv = med(tp), mad = med(tp.map(x => Math.abs(x - mdv)));
      const spread = Math.max(1.4826 * mad, o.log ? 0 : Math.abs(mdv) * 0.15, o.floor || 0.5);
      const z = (tf(v) - mdv) / spread;
      if (Math.abs(z) < Z_CUT) continue;
      const typical = o.log ? Math.round(Math.exp(mdv)) : r1(mdv);
      const bad = dir === 0 ? false : Math.sign(z) === dir;
      r.cell[key] = { bad, z, tip: group + ' · ' + label + ': ' + v + ' vs typical ' + typical + ' for this student (' + (z > 0 ? '+' : '') + z.toFixed(1) + ' spreads)' };
      if (bad) reds.push(group === 'Longest stint' ? 'stint ' + label : label);
    }
    const pool = others.filter(x => x.chars >= 100);
    const typBS = med(pool.map(x => x.bsPer100));
    const maxPrevChars = Math.max(0, ...others.map(x => x.chars));
    const maxPrevIndent = Math.max(0, ...others.map(x => x.maxIndent));
    // drip-typer signs
    const D = [
      ['fast typo fixes', r.typos >= 8 && r.fixUnder300 >= 50, 'Half or more of ' + r.typos + ' typos fixed in under 300 ms (median ' + r.fixMed + ' ms).'],
      ['runaway indent', r.maxIndent >= 24 && r.maxIndent > 2 * maxPrevIndent, 'Indent reached ' + r.maxIndent + ' spaces; this student\'s other work tops out at ' + maxPrevIndent + '.'],
      ['restarts', r.wipes >= 2, r.wipes + ' times the file was cleared from line 1 and retyped.'],
      ['machine-even rhythm', r.chars >= 300 && r.letterCV != null && r.letterCV < 0.6 && !!r.cell.letterCV?.bad, 'Rhythm CV ' + r.letterCV + ', well below this student\'s usual.']
    ];
    // hand-copied-from-another-screen signs. Only judged when the stint is big for this student:
    // 600+ chars AND at least twice the student's typical assignment, so a short program written in one go doesn't count.
    const typChars = med(others.map(x => x.chars)) || 0;
    const big = r.stChars >= 600 && r.stChars >= 2 * typChars;
    const C = [
      ['large stint', big && r.stPct >= 50, r.stChars + ' chars (' + r.stPct + '% of all typing) in one ' + r.stMin + '-minute stretch; this student\'s typical assignment is ' + Math.round(typChars) + ' chars.'],
      ['few errors in stint', big && r.stBsPer100 != null && typBS != null && r.stBsPer100 <= Math.max(2.5, 0.4 * typBS), 'Stint backspaces ' + r.stBsPer100 + '/100 vs this student\'s usual ' + r1(typBS) + '/100.'],
      ['no runs in stint', big && r.stRuns === 0 && r.stMin >= 5, 'Never ran the program during ' + r.stMin + ' minutes of typing.'],
      ['straight top-to-bottom', big && r.stRevPer100 != null && r.stRevPer100 <= 0.5, 'Almost no edits to earlier lines inside the stint (' + r.stRevPer100 + '/100).']
    ];
    r.dripSigns = D; r.copySigns = C;
    r.drip = D.filter(x => x[1]).length; r.copy = C.filter(x => x[1]).length;
    const hard = [];
    if (r.drip >= 2) hard.push('drip-type signs ' + r.drip + '/4');
    if (r.copy >= 3 && C[0][1]) hard.push('copied-from-another-screen signs ' + r.copy + '/4');
    if (r.extPastes) hard.push(r.extPastes + ' outside paste');
    if (others.length >= 3 && r.chars > 400 && r.chars > 3 * maxPrevChars) hard.push('size ' + (r.chars / Math.max(maxPrevChars, 1)).toFixed(1) + '× largest other');
    r.offWhy = offHours(r.stStart); r.stLate = !!r.offWhy;
    const notes = r.stLate && r.stChars >= 300 ? ['off-hours stint (' + r.stWhen + ': ' + r.offWhy.join(', ') + ')'] : [];
    r.flags = hard.concat(reds.length ? ['unusual: ' + reds.join(', ')] : [], notes).join('; ');
    r.hot = hard.length > 0 || reds.length >= 2;
  }

  function summaryRow(label, fn) {
    const s = { name: label, cell: {} };
    for (const [key, , , , o] of NUM) {
      const vals = rows.filter(x => (!o.rate || x.chars >= 100) && (!o.minTypos || x.typos >= o.minTypos)).map(x => x[key]);
      const v = fn(vals); s[key] = v == null ? '' : r1(v);
    }
    s.drip = r1(mean(rows.map(x => x.drip))); s.copy = r1(mean(rows.map(x => x.copy)));
    return s;
  }

  const defaultHidden = COLS.filter(c => !c[6]).map(c => c[0]);
  let hidden = new Set(store.get('hiddenCols', defaultHidden));
  const visCols = () => COLS.filter(c => c[0] === 'name' || !hidden.has(c[0]));
  const colPick = h('div', { className: 'colpick' });
  function buildPicker() {
    const groups = [];
    COLS.forEach(c => { if (c[0] === 'name') return; let g = groups.find(x => x.name === c[2]); if (!g) groups.push(g = { name: c[2], cols: [] }); g.cols.push(c); });
    const boxes = groups.map(g => h('div', { className: 'grpbox' }, [h('b', { textContent: g.name })].concat(g.cols.map(c => {
      const cb = h('input', { type: 'checkbox', checked: !hidden.has(c[0]) });
      cb.onchange = () => { cb.checked ? hidden.delete(c[0]) : hidden.add(c[0]); store.set('hiddenCols', [...hidden]); rows.length && renderTable(); };
      return h('label', { title: c[5] }, [cb, ' ' + c[1]]);
    }))));
    const preset = (t, fn) => { const b = h('button', { className: 'sec', textContent: t }); b.onclick = () => { hidden = new Set(fn()); store.set('hiddenCols', [...hidden]); buildPicker(); rows.length && renderTable(); }; return b; };
    colPick.replaceChildren(...boxes, h('div', { className: 'presets' }, [preset('Key columns', () => defaultHidden), preset('Show all', () => []), preset('Hide all', () => COLS.filter(c => c[0] !== 'name').map(c => c[0]))]));
  }
  buildPicker();
  ctl.after(colPick);
  btnCols.onclick = () => colPick.classList.toggle('open');
  const shade = (bad, z) => { const t = Math.min(1, (Math.abs(z) - Z_CUT) / 6); return bad ? `rgba(229,83,70,${0.28 + 0.5 * t})` : `rgba(240,190,40,${0.22 + 0.35 * t})`; };
  const scoreStyle = n => n >= 3 ? 'background:#d9473c;color:#fff' : n === 2 ? 'background:#f2a29a;color:#5a0d07' : n === 1 ? 'background:#f6e3e1;color:#7a1d15' : 'color:#9aa3b2';

  function signCard(title, r, list, n) {
    const card = h('div', { className: 'card' }, [h('h4', { innerHTML: title + ' <span class="score" style="' + scoreStyle(n) + '">' + n + '/4</span>' })]);
    list.forEach(([name, on, why]) => card.append(h('span', { className: 'chip ' + (on ? 'on' : 'off'), textContent: (on ? '● ' : '○ ') + name, title: why })));
    return card;
  }

  function renderCards() {
    const cur = rows.find(r => r.id === curAssign);
    const top = [...rows].sort((a, b) => (b.drip + b.copy) - (a.drip + a.copy)).filter(r => r.drip + r.copy >= 2).slice(0, 4);
    const kids = [];
    if (cur) {
      kids.push(signCard('Drip-typer signs · ' + cur.name.split(':')[0], cur, cur.dripSigns, cur.drip));
      kids.push(signCard('Copied-from-another-screen signs · ' + cur.name.split(':')[0], cur, cur.copySigns, cur.copy));
    }
    const tc = h('div', { className: 'card' }, [h('h4', { textContent: 'Highest combined signs (all scanned)' })]);
    if (!top.length) tc.append(h('div', { textContent: 'No assignment shows 2 or more signs.', style: 'color:#666' }));
    top.forEach(r => tc.append(h('div', {}, [h('span', { className: 'score', style: scoreStyle(r.drip), textContent: 'D' + r.drip }), ' ', h('span', { className: 'score', style: scoreStyle(r.copy), textContent: 'C' + r.copy }), ' ', h('a', { className: 'rp', href: r.url, target: '_blank', textContent: r.name })])));
    kids.push(tc);
    cards.replaceChildren(...kids);
  }

  function renderTable() {
    const cols = visCols();
    let list = onlyFlag.checked ? rows.filter(r => r.hot) : [...rows];
    if (sortKey) list.sort((a, b) => { const k = sortKey === 'stWhen' ? 'stStart' : sortKey; const x = a[k], y = b[k]; if (x === y) return 0; if (x == null || x === '') return 1; if (y == null || y === '') return -1; return (x > y ? 1 : -1) * sortDir; });
    const avg = summaryRow('Average', mean), mdn = summaryRow('Median', med);
    const tbl = h('table'); const thead = h('thead');
    // group header
    const grp = h('tr', { className: 'grp' }); let last = null, span = null;
    cols.forEach(c => { if (c[2] !== last) { span = h('th', { textContent: c[2] === 'Work' ? '' : c[2], colSpan: 1, className: 'g1' }); grp.append(span); last = c[2]; } else span.colSpan++; });
    const colRow = h('tr', { className: 'cols' });
    cols.forEach((c, i) => { const th = h('th', { textContent: c[1] + (sortKey === c[0] ? (sortDir > 0 ? ' ▲' : ' ▼') : ''), title: c[5], className: (i && cols[i - 1][2] !== c[2]) ? 'g1' : '' }); th.onclick = () => { if (sortKey === c[0]) sortDir = -sortDir; else { sortKey = c[0]; sortDir = c[0] === 'name' ? 1 : -1; } renderTable(); }; colRow.append(th); });
    thead.append(grp, colRow);
    [[avg, 'a'], [mdn, 'm']].forEach(([s, cls]) => { const tr = h('tr', { className: 'pin ' + cls }); cols.forEach((c, i) => tr.append(h('td', { textContent: c[0] === 'name' ? 'Student ' + s.name.toLowerCase() : (s[c[0]] ?? ''), className: (i && cols[i - 1][2] !== c[2]) ? 'g1' : '' }))); thead.append(tr); });
    tbl.append(thead);
    const tb = h('tbody');
    list.forEach(r => {
      const tr = h('tr', { className: (r.hot ? 'hot ' : '') + (r.id === curAssign ? 'cur' : '') });
      cols.forEach((c, i) => {
        const key = c[0]; const info = r.cell[key];
        const td = h('td', { className: ((i && cols[i - 1][2] !== c[2]) ? 'g1 ' : '') + (key === 'flags' ? 'flags' : '') });
        if (key === 'name') td.append(h('a', { className: 'rp', href: r.url, target: '_blank', textContent: r.name }));
        else if (key === 'drip' || key === 'copy') { const L = key === 'drip' ? r.dripSigns : r.copySigns; td.append(h('span', { className: 'score', style: scoreStyle(r[key]), textContent: r[key] + '/4' })); td.title = L.map(x => (x[1] ? '● ' : '○ ') + x[0] + (x[1] ? ': ' + x[2] : '')).join('\n'); }
        else td.textContent = r[key] ?? '';
        if (key === 'stWhen' && r.stLate) { td.classList.add('late'); td.title = 'Off-hours: ' + r.offWhy.join('; '); }
        if (info) { td.style.background = shade(info.bad, info.z); td.title = info.tip; }
        tr.append(td);
      });
      tb.append(tr);
    });
    tbl.append(tb);
    tableBox.replaceChildren(tbl);
  }

  function render() { rows.forEach(judge); renderCards(); renderTable(); btnCopy.disabled = btnCsv.disabled = !rows.length; window.__kkRows = rows; }
  onlyFlag.onchange = () => rows.length && renderTable();
  runsBox.onchange = () => store.set('runs', runsBox.checked);

  // ---------- export (visible columns only) ----------
  function exportGrid() {
    const cols = visCols();
    const head = ['Student'].concat(cols.map(c => (c[2] === 'Longest stint' ? 'Stint ' : '') + c[1]));
    const avg = summaryRow('Average', mean), mdn = summaryRow('Median', med);
    const line = r => [studentName].concat(cols.map(c => { const v = r[c[0]]; return v == null ? '' : (c[0] === 'drip' || c[0] === 'copy') && r !== avg && r !== mdn ? v + '/4' : String(v); }));
    return [head, line(avg), line(mdn)].concat(rows.map(line));
  }
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const csvCell = v => { v = String(v); const formula = /^[=+\-@]/.test(v) && isNaN(v); return formula || /[",\n\r]/.test(v) ? '"' + (formula ? "'" : '') + v.replace(/"/g, '""') + '"' : v; };

  btnCopy.onclick = async () => {
    const grid = exportGrid();
    const tsv = grid.map(r => r.map(v => String(v).replace(/[\t\n\r]+/g, ' ')).join('\t')).join('\n');
    const html = '<table>' + grid.map((r, i) => '<tr>' + r.map(v => (i ? '<td>' : '<th>') + esc(v) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table>';
    try {
      if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([tsv], { type: 'text/plain' }) })]);
      else await navigator.clipboard.writeText(tsv);
      status.textContent = 'Copied ' + rows.length + ' assignments (plus average and median) with the visible columns. Click a cell in Google Sheets and press Ctrl+V.';
    } catch {
      const ta = h('textarea', { value: tsv, style: 'width:100%;height:120px' }); tableBox.prepend(ta); ta.select();
      status.textContent = 'Clipboard blocked: the text is selected below, press Ctrl+C, then paste into Google Sheets.';
    }
  };

  btnCsv.onclick = () => {
    const csv = exportGrid().map(r => r.map(csvCell).join(',')).join('\r\n');
    const a = h('a', { href: URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })), download: 'ReplayCheck_' + studentName.replace(/[^A-Za-z0-9]+/g, '_') + '_' + new Date().toISOString().slice(0, 10) + '.csv' });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    status.textContent = 'Saved a CSV of the visible columns. In Google Sheets: File > Import > Upload.';
  };

  btnScan.onclick = async () => {
    btnScan.disabled = true; rows = []; store.set('units', units.value.trim());
    let list = assigns;
    const u = units.value.trim().match(/^(\d+)\s*(?:-\s*(\d+))?$/);
    if (u) { const lo = +u[1], hi = +(u[2] || u[1]); list = list.filter(a => { const n = parseInt(a.name); return n >= lo && n <= hi; }); }
    const withRuns = runsBox.checked;
    let done = 0; const q = [...list]; const bar = prog.firstChild;
    const worker = async () => { while (q.length) { const a = q.shift(); try { const r = await load(a, withRuns); if (r) rows.push(Object.assign({ id: a.id, name: a.name, url: a.url }, r)); } catch (e) { } done++; bar.style.width = (100 * done / list.length) + '%'; status.textContent = 'Scanning ' + done + ' of ' + list.length + (withRuns ? ' (with runs)' : '') + ' · ' + rows.length + ' with keystroke data so far'; } };
    await Promise.all([1, 2, 3].map(worker));
    const key = n => n.split(':')[0].split('.').map(Number);
    rows.sort((a, b) => { const x = key(a.name), y = key(b.name); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; });
    status.textContent = rows.length + ' coding assignments with keystroke data' + (withRuns ? '' : ' (runs not counted)') + '. Signs are reasons to watch the replay, not proof.';
    render(); btnScan.disabled = false; window.__kkDone = true;
  };
})();
};
